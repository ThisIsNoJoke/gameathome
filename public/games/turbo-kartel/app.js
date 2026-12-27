var iu="188";var su=0,ll=1,ru=2;var Gi=1,au=2,Cs=3,Is=0,tn=1,Mt=2,si=0,Mr=1,Zt=2,cl=3,hl=4,ou=5;var Ps=100,lu=101,cu=102,hu=103,uu=104,du=200,fu=201,pu=202,mu=203,gu=204,_u=205,xu=206,vu=207,yu=208,Mu=209,Su=210,bu=211,Eu=212,Tu=213,wu=214,Au=0,Ru=1,Cu=2,ul=3,Iu=4,Pu=5,Lu=6,Nu=7,Du=0,Uu=1,Fu=2,Wn=0,Sr=1,br=2,Er=3,ki=4,Tr=5,wr=6,Ar=7;var Wi=301,Si=302,Rr=303,Cr=304,Ou=1000,Ha=1001,Bu=1002,un=1003,Ga=1004;var dl=1005;var _n=1006,zu=1007;var Ls=1008;var Ln=1009,Hu=1010,Gu=1011,Ir=1012,fl=1013,bi=1014,xn=1015,Xt=1016,pl=1017,ml=1018,Vi=1020,ku=35902,Wu=35899,Vu=1021,Xu=1022,ri=1023,Xi=1026,ai=1027,qu=1028,gl=1029,qi=1030,_l=1031;var xl=1033,ka=33776,Wa=33777,Va=33778,Xa=33779,vl=35840,yl=35841,Ml=35842,Sl=35843,bl=36196,El=37492,Tl=37496,wl=37488,Al=37489,qa=37490,Rl=37491,Cl=37808,Il=37809,Pl=37810,Ll=37811,Nl=37812,Dl=37813,Ul=37814,Fl=37815,Ol=37816,Bl=37817,zl=37818,Hl=37819,Gl=37820,kl=37821,Wl=36492,Vl=36494,Xl=36495,ql=36283,Yl=36284,Ya=36285,Zl=36286;var Jl=0,Yu=1,Yi="",Ns="srgb",$l="srgb-linear",Kl="linear",gt="srgb";var Zu=512,Ju=513,$u=514,Ql=515,Ku=516,Qu=517,jl=518,ec=519;var Pr=35048;var tc="300 es",nc=2000;function zf(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Hf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Hf.Float16Array=Float16Array;function Gf(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function mr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ju(){let e=mr("canvas");return e.style.display="block",e}var _h={},Ts=null;function gr(...e){let t="THREE."+e.shift();if(Ts)Ts("log",t,...e);else console.log(t,...e)}function ed(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ve(...e){e=ed(e);let t="THREE."+e.shift();if(Ts)Ts("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function ke(...e){e=ed(e);let t="THREE."+e.shift();if(Ts)Ts("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function gn(...e){let t=e.join(" ");if(t in _h)return;_h[t]=!0,Ve(...e)}function td(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var nd={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class oi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xh=1234567,ur=Math.PI/180,ws=180/Math.PI;function li(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(jt[e&255]+jt[e>>8&255]+jt[e>>16&255]+jt[e>>24&255]+"-"+jt[t&255]+jt[t>>8&255]+"-"+jt[t>>16&15|64]+jt[t>>24&255]+"-"+jt[n&63|128]+jt[n>>8&255]+"-"+jt[n>>16&255]+jt[n>>24&255]+jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]).toLowerCase()}function et(e,t,n){return Math.max(t,Math.min(n,e))}function ic(e,t){return(e%t+t)%t}function kf(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Wf(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function dr(e,t,n){return(1-n)*e+n*t}function Vf(e,t,n,i){return dr(e,t,1-Math.exp(-n*i))}function Xf(e,t=1){return t-Math.abs(ic(e,t*2)-t)}function qf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Yf(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Zf(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Jf(e,t){return e+Math.random()*(t-e)}function $f(e){return e*(0.5-Math.random())}function Kf(e){if(e!==void 0)xh=e;let t=xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Qf(e){return e*ur}function jf(e){return e*ws}function ep(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function tp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Lr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function np(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),_=r((i-t)/2),m=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*m,l*_,o*c);break;case"YXY":e.set(l*_,o*h,l*m,o*c);break;case"ZYZ":e.set(l*m,l*_,o*h,o*c);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Za(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Za(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function rc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Za(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var ci={DEG2RAD:ur,RAD2DEG:ws,generateUUID:li,clamp:et,euclideanModulo:ic,mapLinear:kf,inverseLerp:Wf,lerp:dr,damp:Vf,pingpong:Xf,smoothstep:qf,smootherstep:Yf,randInt:Zf,randFloat:Jf,randFloatSpread:$f,seededRandom:Kf,degToRad:Qf,radToDeg:jf,isPowerOfTwo:ep,ceilPowerOfTwo:tp,floorPowerOfTwo:Lr,setQuaternionFromProperEuler:np,normalize:rc,denormalize:sc};class se{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ln{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],_=s[r+2],m=s[r+3];if(h!==m||o!==d||l!==u||c!==_){let x=o*d+l*u+c*_+h*m;if(x<0)d=-d,u=-u,_=-_,m=-m,x=-x;let f=1-a;if(x<0.9995){let p=Math.acos(x),b=Math.sin(p);f=Math.sin(f*p)/b,a=Math.sin(a*p)/b,o=o*f+d*a,l=l*f+u*a,c=c*f+_*a,h=h*f+m*a}else{o=o*f+d*a,l=l*f+u*a,c=c*f+_*a,h=h*f+m*a;let p=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=p,l*=p,c*=p,h*=p}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],_=s[r+3];return e[t]=a*_+c*h+o*u-l*d,e[t+1]=o*_+c*d+l*h-a*u,e[t+2]=l*_+c*u+a*d-o*h,e[t+3]=c*_-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),_=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"YXZ":this._x=d*c*h+l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"ZXY":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h-d*u*_;break;case"ZYX":this._x=d*c*h-l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h+d*u*_;break;case"YZX":this._x=d*c*h+l*u*_,this._y=l*u*h+d*c*_,this._z=l*c*_-d*u*h,this._w=l*c*h-d*u*_;break;case"XZY":this._x=d*c*h-l*u*_,this._y=l*u*h-d*c*_,this._z=l*c*_+d*u*h,this._w=l*c*h+d*u*_;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lo.copy(this).projectOnVector(e),this.sub(Lo)}reflect(e){return this.sub(Lo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Lo=new I,vh=new ln;class Je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],_=n[8],m=i[0],x=i[3],f=i[6],p=i[1],b=i[4],S=i[7],E=i[2],T=i[5],w=i[8];return s[0]=r*m+a*p+o*E,s[3]=r*x+a*b+o*T,s[6]=r*f+a*S+o*w,s[1]=l*m+c*p+h*E,s[4]=l*x+c*b+h*T,s[7]=l*f+c*S+h*w,s[2]=d*m+u*p+_*E,s[5]=d*x+u*b+_*T,s[8]=d*f+u*S+_*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,_=t*h+n*d+i*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/_;return e[0]=h*m,e[1]=(i*l-c*n)*m,e[2]=(a*n-i*r)*m,e[3]=d*m,e[4]=(c*t-i*o)*m,e[5]=(i*s-a*t)*m,e[6]=u*m,e[7]=(n*o-l*t)*m,e[8]=(r*t-n*s)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(e,t)),this}rotate(e){return gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-e)),this}translate(e,t){return gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var No=new Je,yh=new Je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Mh=new Je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function ip(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:yh,fromXYZ:Mh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var rt=ip();function ni(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Es(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var as;class ac{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(as===void 0)as=mr("canvas");as.width=e.width,as.height=e.height;let i=as.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=as}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ni(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(ni(t[n]/255)*255);else t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var sp=0;class Nr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Do(i[r].image));else s.push(Do(i[r]))}else s=Do(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Do(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return ac.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ve("Texture: Unable to serialize Texture."),{}}var rp=0,Uo=new I;class Yt extends oi{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Yt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=li(),this.name="",this.source=new Nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uo).x}get height(){return this.source.getSize(Uo).y}get depth(){return this.source.getSize(Uo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=300;Yt.DEFAULT_ANISOTROPY=1;class vt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],_=o[9],m=o[2],x=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-m)<0.01&&Math.abs(_-x)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+m)<0.1&&Math.abs(_+x)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(l+1)/2,S=(u+1)/2,E=(f+1)/2,T=(c+d)/4,w=(h+m)/4,g=(_+x)/4;if(b>S&&b>E)if(b<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(b),i=T/n,s=w/n;else if(S>E)if(S<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(S),n=T/i,s=g/i;else if(E<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(E),n=w/s,i=g/s;return this.set(n,i,s,t),this}let p=Math.sqrt((x-_)*(x-_)+(h-m)*(h-m)+(d-c)*(d-c));if(Math.abs(p)<0.001)p=1;return this.x=(x-_)/p,this.y=(h-m)/p,this.z=(d-c)/p,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oc extends oi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Yt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ft extends oc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class Ja extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class lc extends Yt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ut{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,_,m,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,_,m,x)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,_,m,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=u,f[7]=_,f[11]=m,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/os.setFromMatrixColumn(e,0).length(),s=1/os.setFromMatrixColumn(e,1).length(),r=1/os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,_=a*c,m=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+_*l,t[5]=d-m*l,t[9]=-a*o,t[2]=m-d*l,t[6]=_+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,_=l*c,m=l*h;t[0]=d+m*a,t[4]=_*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-_,t[6]=m+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,_=l*c,m=l*h;t[0]=d-m*a,t[4]=-r*h,t[8]=_+u*a,t[1]=u+_*a,t[5]=r*c,t[9]=m-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,_=a*c,m=a*h;t[0]=o*c,t[4]=_*l-u,t[8]=d*l+m,t[1]=o*h,t[5]=m*l+d,t[9]=u*l-_,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,_=a*o,m=a*l;t[0]=o*c,t[4]=m-d*h,t[8]=_*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+_,t[10]=d-m*h}else if(e.order==="XZY"){let d=r*o,u=r*l,_=a*o,m=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+m,t[5]=r*c,t[9]=u*h-_,t[2]=_*h-u,t[6]=a*c,t[10]=m*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ap,e,op)}lookAt(e,t,n){let i=this.elements;if(cn.subVectors(e,t),cn.lengthSq()===0)cn.z=1;if(cn.normalize(),xi.crossVectors(n,cn),xi.lengthSq()===0){if(Math.abs(n.z)===1)cn.x+=0.0001;else cn.z+=0.0001;cn.normalize(),xi.crossVectors(n,cn)}return xi.normalize(),aa.crossVectors(cn,xi),i[0]=xi.x,i[4]=aa.x,i[8]=cn.x,i[1]=xi.y,i[5]=aa.y,i[9]=cn.y,i[2]=xi.z,i[6]=aa.z,i[10]=cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],_=n[2],m=n[6],x=n[10],f=n[14],p=n[3],b=n[7],S=n[11],E=n[15],T=i[0],w=i[4],g=i[8],y=i[12],R=i[1],D=i[5],P=i[9],G=i[13],O=i[2],F=i[6],q=i[10],j=i[14],B=i[3],ne=i[7],Y=i[11],te=i[15];return s[0]=r*T+a*R+o*O+l*B,s[4]=r*w+a*D+o*F+l*ne,s[8]=r*g+a*P+o*q+l*Y,s[12]=r*y+a*G+o*j+l*te,s[1]=c*T+h*R+d*O+u*B,s[5]=c*w+h*D+d*F+u*ne,s[9]=c*g+h*P+d*q+u*Y,s[13]=c*y+h*G+d*j+u*te,s[2]=_*T+m*R+x*O+f*B,s[6]=_*w+m*D+x*F+f*ne,s[10]=_*g+m*P+x*q+f*Y,s[14]=_*y+m*G+x*j+f*te,s[3]=p*T+b*R+S*O+E*B,s[7]=p*w+b*D+S*F+E*ne,s[11]=p*g+b*P+S*q+E*Y,s[15]=p*y+b*G+S*j+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],_=e[3],m=e[7],x=e[11],f=e[15],p=o*u-l*d,b=a*u-l*h,S=a*d-o*h,E=r*u-l*c,T=r*d-o*c,w=r*h-a*c;return t*(m*p-x*b+f*S)-n*(_*p-x*E+f*T)+i*(_*b-m*E+f*w)-s*(_*S-m*T+x*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],_=e[12],m=e[13],x=e[14],f=e[15],p=t*a-n*r,b=t*o-i*r,S=t*l-s*r,E=n*o-i*a,T=n*l-s*a,w=i*l-s*o,g=c*m-h*_,y=c*x-d*_,R=c*f-u*_,D=h*x-d*m,P=h*f-u*m,G=d*f-u*x,O=p*G-b*P+S*D+E*R-T*y+w*g;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/O;return e[0]=(a*G-o*P+l*D)*F,e[1]=(i*P-n*G-s*D)*F,e[2]=(m*w-x*T+f*E)*F,e[3]=(d*T-h*w-u*E)*F,e[4]=(o*R-r*G-l*y)*F,e[5]=(t*G-i*R+s*y)*F,e[6]=(x*S-_*w-f*b)*F,e[7]=(c*w-d*S+u*b)*F,e[8]=(r*P-a*R+l*g)*F,e[9]=(n*R-t*P-s*g)*F,e[10]=(_*T-m*S+f*p)*F,e[11]=(h*S-c*T-u*p)*F,e[12]=(a*y-r*D-o*g)*F,e[13]=(t*D-n*y+i*g)*F,e[14]=(m*b-_*E-x*p)*F,e[15]=(c*E-h*b+d*p)*F,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,_=s*h,m=r*c,x=r*h,f=a*h,p=o*l,b=o*c,S=o*h,{x:E,y:T,z:w}=n;return i[0]=(1-(m+f))*E,i[1]=(u+S)*E,i[2]=(_-b)*E,i[3]=0,i[4]=(u-S)*T,i[5]=(1-(d+f))*T,i[6]=(x+p)*T,i[7]=0,i[8]=(_+b)*w,i[9]=(x-p)*w,i[10]=(1-(d+m))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=os.set(i[0],i[1],i[2]).length(),a=os.set(i[4],i[5],i[6]).length(),o=os.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Rn.copy(this);let l=1/r,c=1/a,h=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=c,Rn.elements[5]*=c,Rn.elements[6]*=c,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,t.setFromRotationMatrix(Rn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),_,m;if(o)_=s/(r-s),m=r*s/(r-s);else if(a===2000)_=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(a===2001)_=-r/(r-s),m=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),_,m;if(o)_=1/(r-s),m=r/(r-s);else if(a===2000)_=-2/(r-s),m=-(r+s)/(r-s);else if(a===2001)_=-1/(r-s),m=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=_,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var os=new I,Rn=new ut,ap=new I(0,0,0),op=new I(1,1,1),xi=new I,aa=new I,cn=new I,Sh=new ut,bh=new ln;class ii{constructor(e=0,t=0,n=0,i=ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(et(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-et(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(et(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(et(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-et(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return Sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bh.setFromEuler(this),this.setFromQuaternion(bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ii.DEFAULT_ORDER="XYZ";class $a{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var lp=0,Eh=new I,ls=new ln,Kn=new ut,oa=new I,tr=new I,cp=new I,hp=new ln,Th=new I(1,0,0),wh=new I(0,1,0),Ah=new I(0,0,1),Rh={type:"added"},up={type:"removed"},cs={type:"childadded",child:null},Fo={type:"childremoved",child:null},Oo=!0,Bo=!0;class It extends oi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();let e=new I,t=new ii,n=new ln,i=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Je}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Oo,this.matrixWorldAutoUpdate=Bo,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(wh,e)}rotateZ(e){return this.rotateOnAxis(Ah,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(wh,e)}translateZ(e){return this.translateOnAxis(Ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)oa.copy(e);else oa.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Kn.lookAt(tr,oa,this.up);else Kn.lookAt(oa,tr,this.up);if(this.quaternion.setFromRotationMatrix(Kn),i)Kn.extractRotation(i.matrixWorld),ls.setFromRotationMatrix(Kn),this.quaternion.premultiply(ls.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return ke("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rh),cs.child=e,this.dispatchEvent(cs),cs.child=null;else ke("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(up),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld);return e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rh),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,e,cp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tr,hp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),_=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(_.length>0)n.nodes=_}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bo=e}}It.DEFAULT_UP=new I(0,1,0);class Tt extends It{constructor(){super();this.isGroup=!0,this.type="Group"}}var dp={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let m of e.hand.values()){let x=t.getJointPose(m,n),f=this._getHandJoint(l,m);if(x!==null)f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius;f.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,_=0.005;if(l.inputState.pinching&&d>u+_)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-_)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(dp)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function zo(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=rt.workingColorSpace){if(e=ic(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=zo(r,s,e+0.3333333333333333),this.g=zo(r,s,e),this.b=zo(r,s,e-0.3333333333333333)}return rt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ve("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=id[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ve("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return rt.workingToColorSpace(en.copy(this),e),Math.round(et(en.r*255,0,255))*65536+Math.round(et(en.g*255,0,255))*256+Math.round(et(en.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(en.copy(this),t);let{r:n,g:i,b:s}=en,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e="srgb"){rt.workingToColorSpace(en.copy(this),e);let{r:t,g:n,b:i}=en;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(Cn),e.getHSL(Ni),Cn.s===0)Cn.h=Ni.h;if(Ni.s===0)Ni.h=Cn.h;let n=dr(Cn.h,Ni.h,t),i=dr(Cn.s,Ni.s,t),s=dr(Cn.l,Ni.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var en=new De;De.NAMES=id;class Ur{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Ur(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fr extends It{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var In=new I,Qn=new I,Ho=new I,jn=new I,hs=new I,us=new I,Ch=new I,Go=new I,ko=new I,Wo=new I,Vo=new vt,Xo=new vt,qo=new vt;class kn{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),In.subVectors(e,t),i.cross(In);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){In.subVectors(i,t),Qn.subVectors(n,t),Ho.subVectors(e,t);let r=In.dot(In),a=In.dot(Qn),o=In.dot(Ho),l=Qn.dot(Qn),c=Qn.dot(Ho),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,_=(r*c-a*o)*d;return s.set(1-u-_,_,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,jn)===null)return!1;return jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,jn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,jn.x),o.addScaledVector(r,jn.y),o.addScaledVector(a,jn.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Vo.setScalar(0),Xo.setScalar(0),qo.setScalar(0),Vo.fromBufferAttribute(e,t),Xo.fromBufferAttribute(e,n),qo.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Vo,s.x),r.addScaledVector(Xo,s.y),r.addScaledVector(qo,s.z),r}static isFrontFacing(e,t,n,i){return In.subVectors(n,t),Qn.subVectors(e,t),In.cross(Qn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Qn.subVectors(this.a,this.b),In.cross(Qn).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return kn.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;hs.subVectors(i,n),us.subVectors(s,n),Go.subVectors(e,n);let o=hs.dot(Go),l=us.dot(Go);if(o<=0&&l<=0)return t.copy(n);ko.subVectors(e,i);let c=hs.dot(ko),h=us.dot(ko);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(hs,r);Wo.subVectors(e,s);let u=hs.dot(Wo),_=us.dot(Wo);if(_>=0&&u<=_)return t.copy(s);let m=u*l-o*_;if(m<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(us,a);let x=c*_-u*h;if(x<=0&&h-c>=0&&u-_>=0)return Ch.subVectors(s,i),a=(h-c)/(h-c+(u-_)),t.copy(i).addScaledVector(Ch,a);let f=1/(x+m+d);return r=m*f,a=d*f,t.copy(n).addScaledVector(hs,r).addScaledVector(us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class hi{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Pn);else Pn.fromBufferAttribute(s,r);Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();la.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();la.copy(n.boundingBox)}la.applyMatrix4(e.matrixWorld),this.union(la)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(nr),ca.subVectors(this.max,nr),ds.subVectors(e.a,nr),fs.subVectors(e.b,nr),ps.subVectors(e.c,nr),!Yo(fp,ds,fs,ps,ca))return!1;vi.subVectors(fs,ds),yi.subVectors(ps,fs),Di.subVectors(ds,ps);let t=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Di.z,Di.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Di.z,0,-Di.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Di.y,Di.x,0];if(!Yo(t,ds,fs,ps,ca))return!1;return ha.crossVectors(vi,yi),t=[ha.x,ha.y,ha.z],Yo(t,ds,fs,ps,ca)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Pn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ei),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var ei=[new I,new I,new I,new I,new I,new I,new I,new I],Pn=new I,la=new hi,ds=new I,fs=new I,ps=new I,vi=new I,yi=new I,Di=new I,nr=new I,ca=new I,ha=new I,Ui=new I,fp=[1,0,0,0,1,0,0,0,1];function Yo(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Ui.fromArray(e,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=n.dot(Ui),h=i.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ut=new I,ua=new se,pp=0;class wt extends oi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Za(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rc(e,this.array)}}class Or extends wt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Br extends wt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ze extends wt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var mp=new hi,ir=new I,Zo=new I;class Ei{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else mp.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ir.subVectors(e,this.center);let t=ir.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(ir,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Zo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ir.copy(e.center).add(Zo)),this.expandByPoint(ir.copy(e.center).sub(Zo));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var gp=0,mn=new ut,Jo=new It,ms=new I,hn=new hi,sr=new hi,zn=new I,da=new I,fa=new I;class ct extends oi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((zf(e))?Br:Or)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,n){return mn.makeTranslation(e,t,n),this.applyMatrix4(mn),this}scale(e,t,n){return mn.makeScale(e,t,n),this.applyMatrix4(mn),this}lookAt(e){return Jo.lookAt(e),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ms).negate(),this.translate(ms.x,ms.y,ms.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new hi;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(hn.setFromBufferAttribute(s),this.morphTargetsRelative)da.addVectors(this.boundingBox.min,hn.min),fa.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa);else this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ei;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(sr.setFromBufferAttribute(a),this.morphTargetsRelative)da.addVectors(hn.min,sr.min),fa.addVectors(hn.max,sr.max),hn.expandByPoint(da),hn.expandByPoint(fa);else hn.expandByPoint(sr.min),hn.expandByPoint(sr.max)}hn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)zn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(zn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(zn.fromBufferAttribute(a,l),o)ms.fromBufferAttribute(e,l),zn.add(ms);i=Math.max(i,n.distanceToSquared(zn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new wt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new I,o[y]=new I;let c=new I,h=new I,d=new I,u=new se,_=new se,m=new se,x=new I,f=new I;function p(y,R,D){l[y]=l[R]=l[D]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),u.fromBufferAttribute(s,y),_.fromBufferAttribute(s,R),m.fromBufferAttribute(s,D),h.sub(c),d.sub(c),_.sub(u),m.sub(u);let P=1/(_.x*m.y-m.x*_.y);if(!isFinite(P))return;x.copy(h).multiplyScalar(m.y).addScaledVector(d,-_.y).multiplyScalar(P),f.copy(d).multiplyScalar(_.x).addScaledVector(h,-m.x).multiplyScalar(P),a[y].add(x),a[R].add(x),a[D].add(x),o[y].add(f),o[R].add(f),o[D].add(f)}let b=this.groups;if(b.length===0)b=[{start:0,count:e.count}];for(let y=0,R=b.length;y<R;++y){let D=b[y],{start:P,count:G}=D;for(let O=P,F=Math.min(e.count,P+G);O<F;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new I,E=new I,T=new I,w=new I;function g(y){T.fromBufferAttribute(i,y),w.copy(T);let R=a[y];if(S.copy(R),S.sub(T.multiplyScalar(T.dot(R))).normalize(),S.lengthSq()===0){if(Math.abs(w.x)<0.9)S.set(1,0,0);else S.set(0,1,0);S.crossVectors(w,S).normalize()}E.crossVectors(w,R);let P=E.dot(o[y])<0?-1:1;r.setXYZW(y,S.x,S.y,S.z,P)}for(let y=0,R=n.count;y<R;++y)if(l[y])g(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new I,s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I;if(e)for(let d=0,u=e.count;d<u;d+=3){let _=e.getX(d+0),m=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,_),s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,_),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),a.add(c),o.add(c),l.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zn.fromBufferAttribute(e,t),zn.normalize(),e.setXYZ(t,zn.x,zn.y,zn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,_=0;for(let m=0,x=o.length;m<x;m++){if(a.isInterleavedBufferAttribute)u=o[m]*a.data.stride+a.offset;else u=o[m]*c;for(let f=0;f<c;f++)d[_++]=l[u++]}return new wt(d,c,h)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ct,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ka{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=li()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Ih(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=Ih(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Ih(e){if(e.buffer._uuid===void 0)e.buffer._uuid=li();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var an=new I;class As{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Za(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new wt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new As(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):rc(e,this.data.array)}}var $o=new I,_p=new I,xp=new Je;class Gn{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$o.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta($o),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xp.getNormalMatrix(e),i=this.coplanarPoint($o).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var vp=0;class ui extends oi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=li(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new De().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new Gn().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new se().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class zr extends ui{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var gs,rr=new I,_s=new I,xs=new I,vs=new se,ar=new se,sd=new ut,pa=new I,or=new I,ma=new I,Ph=new se,Ko=new se,Lh=new se;class Qa extends It{constructor(e=new zr){super();if(this.isSprite=!0,this.type="Sprite",gs===void 0){gs=new ct;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new Ka(t,5);gs.setIndex([0,1,2,0,2,3]),gs.setAttribute("position",new As(n,3,0,!1)),gs.setAttribute("uv",new As(n,2,3,!1))}this.geometry=gs,this.material=e,this.center=new se(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(_s.setFromMatrixScale(this.matrixWorld),sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)_s.multiplyScalar(-xs.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;ga(pa.set(-0.5,-0.5,0),xs,r,_s,i,s),ga(or.set(0.5,-0.5,0),xs,r,_s,i,s),ga(ma.set(0.5,0.5,0),xs,r,_s,i,s),Ph.set(0,0),Ko.set(1,0),Lh.set(1,1);let a=e.ray.intersectTriangle(pa,or,ma,!1,rr);if(a===null){if(ga(or.set(-0.5,0.5,0),xs,r,_s,i,s),Ko.set(0,1),a=e.ray.intersectTriangle(pa,ma,or,!1,rr),a===null)return}let o=e.ray.origin.distanceTo(rr);if(o<e.near||o>e.far)return;t.push({distance:o,point:rr.clone(),uv:kn.getInterpolation(rr,pa,or,ma,Ph,Ko,Lh,new se),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function ga(e,t,n,i,s,r){if(vs.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)ar.x=r*vs.x-s*vs.y,ar.y=s*vs.x+r*vs.y;else ar.copy(vs);e.copy(t),e.x+=ar.x,e.y+=ar.y,e.applyMatrix4(sd)}var ti=new I,Qo=new I,_a=new I,xa=new I;class ja{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ti.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return ti.copy(this.origin).addScaledVector(this.direction,t),ti.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Qo.copy(e).add(t).multiplyScalar(0.5),_a.copy(t).sub(e).normalize(),xa.copy(this.origin).sub(Qo);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(_a),a=xa.dot(this.direction),o=-xa.dot(_a),l=xa.lengthSq(),c=Math.abs(1-r*r),h,d,u,_;if(c>0)if(h=r*o-a,d=r*a-o,_=s*c,h>=0)if(d>=-_)if(d<=_){let m=1/c;h*=m,d*=m,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-_)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=_)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Qo).addScaledVector(_a,d);return u}intersectSphere(e,t){if(e.radius<0)return null;ti.subVectors(e.center,this.origin);let n=ti.dot(this.direction),i=ti.dot(ti)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ti)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,_=t.x-r.x,m=t.y-r.y,x=t.z-r.z,f=n.x-r.x,p=n.y-r.y,b=n.z-r.z,S=Math.abs(o),E=Math.abs(l),T=Math.abs(c),w,g,y,R,D,P,G,O,F,q,j,B;if(S>=E&&S>=T)if(y=o,P=h,F=_,B=f,o>=0)w=l,g=c,R=d,D=u,G=m,O=x,q=p,j=b;else w=c,g=l,R=u,D=d,G=x,O=m,q=b,j=p;else if(E>=T)if(y=l,P=d,F=m,B=p,l>=0)w=c,g=o,R=u,D=h,G=x,O=_,q=b,j=f;else w=o,g=c,R=h,D=u,G=_,O=x,q=f,j=b;else if(y=c,P=u,F=x,B=b,c>=0)w=o,g=l,R=h,D=d,G=_,O=m,q=f,j=p;else w=l,g=o,R=d,D=h,G=m,O=_,q=p,j=f;if(y===0)return null;let ne=w/y,Y=g/y,te=1/y,Re=R-ne*P,_e=D-Y*P,U=G-ne*F,Q=O-Y*F,ae=q-ne*B,ce=j-Y*B,xe=ae*Q-ce*U,fe=Re*ce-_e*ae,Ye=U*_e-Q*Re;if(i){if(xe<0||fe<0||Ye<0)return null}else if((xe<0||fe<0||Ye<0)&&(xe>0||fe>0||Ye>0))return null;let he=xe+fe+Ye;if(he===0)return null;let ve=te*(xe*P+fe*F+Ye*B);if(he>0?ve<0:ve>0)return null;return this.at(ve/he,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qt extends ui{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var Nh=new ut,Fi=new ja,va=new Ei,Dh=new I,ya=new I,Ma=new I,Sa=new I,Uh=new I,Fh=new I,Oh=new I,ba=new se,Ea=new se,Ta=new se,jo=new vt,wa=new vt,Bh=new I,Aa=new I;class at extends It{constructor(e=new ct,t=new qt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wa.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(jo.fromBufferAttribute(r[l],t),a)wa.addScaledVector(jo,h);else wa.addScaledVector(jo.sub(n),h)}n.add(wa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(va.copy(n.boundingSphere),va.applyMatrix4(s),Fi.copy(e.ray).recast(e.near),va.containsPoint(Fi.origin)===!1){if(Fi.intersectSphere(va,Dh)===null)return;if(Fi.origin.distanceToSquared(Dh)>(e.far-e.near)**2)return}if(Nh.copy(s).invert(),Fi.copy(e.ray).applyMatrix4(Nh),n.boundingBox!==null){if(Fi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Fi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let _=0,m=d.length;_<m;_++){let x=d[_],f=r[x.materialIndex],p=Math.max(x.start,u.start),b=Math.min(a.count,Math.min(x.start+x.count,u.start+u.count));for(let S=p,E=b;S<E;S+=3){let T=a.getX(S),w=a.getX(S+1),g=a.getX(S+2);if(i=Ra(this,f,e,n,l,c,h,T,w,g),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let x=_,f=m;x<f;x+=3){let p=a.getX(x),b=a.getX(x+1),S=a.getX(x+2);if(i=Ra(this,r,e,n,l,c,h,p,b,S),i)i.faceIndex=Math.floor(x/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let _=0,m=d.length;_<m;_++){let x=d[_],f=r[x.materialIndex],p=Math.max(x.start,u.start),b=Math.min(o.count,Math.min(x.start+x.count,u.start+u.count));for(let S=p,E=b;S<E;S+=3){let T=S,w=S+1,g=S+2;if(i=Ra(this,f,e,n,l,c,h,T,w,g),i)i.faceIndex=Math.floor(S/3),i.face.materialIndex=x.materialIndex,t.push(i)}}else{let _=Math.max(0,u.start),m=Math.min(o.count,u.start+u.count);for(let x=_,f=m;x<f;x+=3){let p=x,b=x+1,S=x+2;if(i=Ra(this,r,e,n,l,c,h,p,b,S),i)i.faceIndex=Math.floor(x/3),t.push(i)}}}}function yp(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Aa.copy(o),Aa.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Aa);if(c<n.near||c>n.far)return null;return{distance:c,point:Aa.clone(),object:e}}function Ra(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,ya),e.getVertexAttribute("position",l,Ma),e.getVertexAttribute("position",c,Sa);let h=yp(e,t,n,i,ya,Ma,Sa,Bh);if(h){let d=new I;if(kn.getBarycoord(Bh,ya,Ma,Sa,d),s)e.getVertexAttribute("uv",o,ba),e.getVertexAttribute("uv",l,Ea),e.getVertexAttribute("uv",c,Ta),h.uv=new se().addScaledVector(ba,d.x).addScaledVector(Ea,d.y).addScaledVector(Ta,d.z);if(r)e.getVertexAttribute("uv1",o,ba),e.getVertexAttribute("uv1",l,Ea),e.getVertexAttribute("uv1",c,Ta),h.uv1=new se().addScaledVector(ba,d.x).addScaledVector(Ea,d.y).addScaledVector(Ta,d.z);if(a){if(e.getVertexAttribute("normal",o,Uh),e.getVertexAttribute("normal",l,Fh),e.getVertexAttribute("normal",c,Oh),h.normal=new I().addScaledVector(Uh,d.x).addScaledVector(Fh,d.y).addScaledVector(Oh,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new I,materialIndex:0};kn.getNormal(ya,Ma,Sa,u.normal),h.face=u,h.barycoord=d}return h}class eo extends Yt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _r extends wt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var ys=new ut,zh=new ut,Ca=[],Hh=new hi,Mp=new ut,lr=new at,cr=new Ei;class Ti extends at{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new _r(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Mp)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new hi;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),Hh.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(Hh)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ei;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),cr.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(cr.copy(this.boundingSphere),cr.applyMatrix4(n),e.ray.intersectsSphere(cr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ys),zh.multiplyMatrices(n,ys),lr.matrixWorld=zh,lr.raycast(e,Ca);for(let r=0,a=Ca.length;r<a;r++){let o=Ca[r];o.instanceId=s,o.object=this,t.push(o)}Ca.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new _r(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new eo(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Oi=new Ei,Sp=new se(0.5,0.5),Ia=new I;class zi{constructor(e=new Gn,t=new Gn,n=new Gn,i=new Gn,s=new Gn,r=new Gn){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],_=s[8],m=s[9],x=s[10],f=s[11],p=s[12],b=s[13],S=s[14],E=s[15];if(i[0].setComponents(l-r,u-c,f-_,E-p).normalize(),i[1].setComponents(l+r,u+c,f+_,E+p).normalize(),i[2].setComponents(l+a,u+h,f+m,E+b).normalize(),i[3].setComponents(l-a,u-h,f-m,E-b).normalize(),n)i[4].setComponents(o,d,x,S).normalize(),i[5].setComponents(l-o,u-d,f-x,E-S).normalize();else if(i[4].setComponents(l-o,u-d,f-x,E-S).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+x,E+S).normalize();else if(t===2001)i[5].setComponents(o,d,x,S).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Sp.distanceTo(e.center);return Oi.radius=0.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Ia.x=i.normal.x>0?e.max.x:e.min.x,Ia.y=i.normal.y>0?e.max.y:e.min.y,Ia.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Gh=new ut;class to{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Gh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new zi;n[i].setFromProjectionMatrix(Gh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new zi;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new to().copy(this)}}class cc extends ui{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var kh=new ut,sl=new ja,Pa=new Ei,La=new I;class Ds extends It{constructor(e=new ct,t=new cc){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Pa.copy(n.boundingSphere),Pa.applyMatrix4(i),Pa.radius+=s,e.ray.intersectsSphere(Pa)===!1)return;kh.copy(i).invert(),sl.copy(e.ray).applyMatrix4(kh);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let _=d,m=u;_<m;_++){let x=l.getX(_);La.fromBufferAttribute(h,x),Wh(La,x,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let _=d,m=u;_<m;_++)La.fromBufferAttribute(h,_),Wh(La,_,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Wh(e,t,n,i,s,r,a){let o=sl.distanceSqToPoint(e);if(o<n){let l=new I;sl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class no extends Yt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Us extends Yt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class wi extends Yt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class io extends wi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class so extends Yt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class it extends ct{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;_("z","y","x",-1,-1,n,t,e,r,s,0),_("z","y","x",1,-1,n,t,-e,r,s,1),_("x","z","y",1,1,e,n,t,i,r,2),_("x","z","y",1,-1,e,n,-t,i,r,3),_("x","y","z",1,-1,e,t,n,i,s,4),_("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2));function _(m,x,f,p,b,S,E,T,w,g,y){let R=S/w,D=E/g,P=S/2,G=E/2,O=T/2,F=w+1,q=g+1,j=0,B=0,ne=new I;for(let Y=0;Y<q;Y++){let te=Y*D-G;for(let Re=0;Re<F;Re++){let _e=Re*R-P;ne[m]=_e*p,ne[x]=te*b,ne[f]=O,l.push(ne.x,ne.y,ne.z),ne[m]=0,ne[x]=0,ne[f]=T>0?1:-1,c.push(ne.x,ne.y,ne.z),h.push(Re/w),h.push(1-Y/g),j+=1}}for(let Y=0;Y<g;Y++)for(let te=0;te<w;te++){let Re=d+te+F*Y,_e=d+te+F*(Y+1),U=d+(te+1)+F*(Y+1),Q=d+(te+1)+F*Y;o.push(Re,_e,Q),o.push(_e,U,Q),B+=6}a.addGroup(u,B,y),u+=B,d+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new it(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fs extends ct{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,_=n*2+s,m=i+1,x=new I,f=new I;for(let p=0;p<=_;p++){let b=0,S=0,E=0,T=0;if(p<=n){let y=p/n,R=y*Math.PI/2;S=-c-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),b=y*h}else if(p<=n+s){let y=(p-n)/s;S=-c+y*t,E=e,T=0,b=h+y*d}else{let y=(p-n-s)/n,R=y*Math.PI/2;S=c+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),b=h+d+y*h}let w=Math.max(0,Math.min(1,b/u)),g=0;if(p===0)g=-0.5/i;else if(p===_)g=0.5/i;for(let y=0;y<=i;y++){let R=y/i,D=R*Math.PI*2,P=Math.sin(D),G=Math.cos(D);f.x=-E*G,f.y=S,f.z=E*P,a.push(f.x,f.y,f.z),x.set(-E*G,T,E*P),x.normalize(),o.push(x.x,x.y,x.z),l.push(R+g,w)}if(p>0){let y=(p-1)*m;for(let R=0;R<i;R++){let D=y+R,P=y+R+1,G=p*m+R,O=p*m+R+1;r.push(D,P,G),r.push(P,O,G)}}}this.setIndex(r),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(o,3)),this.setAttribute("uv",new ze(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Zi extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new I,c=new se;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class St extends ct{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],_=0,m=[],x=n/2,f=0;if(p(),r===!1){if(e>0)b(!0);if(t>0)b(!1)}this.setIndex(c),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(u,2));function p(){let S=new I,E=new I,T=0,w=(t-e)/n;for(let g=0;g<=s;g++){let y=[],R=g/s,D=R*(t-e)+e;for(let P=0;P<=i;P++){let G=P/i,O=G*o+a,F=Math.sin(O),q=Math.cos(O);E.x=D*F,E.y=-R*n+x,E.z=D*q,h.push(E.x,E.y,E.z),S.set(F,w,q).normalize(),d.push(S.x,S.y,S.z),u.push(G,1-R),y.push(_++)}m.push(y)}for(let g=0;g<i;g++)for(let y=0;y<s;y++){let R=m[y][g],D=m[y+1][g],P=m[y+1][g+1],G=m[y][g+1];if(e>0||y!==0)c.push(R,D,G),T+=3;if(t>0||y!==s-1)c.push(D,P,G),T+=3}l.addGroup(f,T,0),f+=T}function b(S){let E=_,T=new se,w=new I,g=0,y=S===!0?e:t,R=S===!0?1:-1;for(let P=1;P<=i;P++)h.push(0,x*R,0),d.push(0,R,0),u.push(0.5,0.5),_++;let D=_;for(let P=0;P<=i;P++){let O=P/i*o+a,F=Math.cos(O),q=Math.sin(O);w.x=y*q,w.y=x*R,w.z=y*F,h.push(w.x,w.y,w.z),d.push(0,R,0),T.x=F*0.5+0.5,T.y=q*0.5*R+0.5,u.push(T.x,T.y),_++}for(let P=0;P<i;P++){let G=E+P,O=D+P;if(S===!0)c.push(O,O+1,G);else c.push(O+1,O,G);g+=3}l.addGroup(f,g,S===!0?1:2),f+=g}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class vn extends St{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new vn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Os extends ct{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(s.slice(),3)),this.setAttribute("uv",new ze(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(p){let b=new I,S=new I,E=new I;for(let T=0;T<t.length;T+=3)u(t[T+0],b),u(t[T+1],S),u(t[T+2],E),o(b,S,E,p)}function o(p,b,S,E){let T=E+1,w=[];for(let g=0;g<=T;g++){w[g]=[];let y=p.clone().lerp(S,g/T),R=b.clone().lerp(S,g/T),D=T-g;for(let P=0;P<=D;P++)if(P===0&&g===T)w[g][P]=y;else w[g][P]=y.clone().lerp(R,P/D)}for(let g=0;g<T;g++)for(let y=0;y<2*(T-g)-1;y++){let R=Math.floor(y/2);if(y%2===0)d(w[g][R+1]),d(w[g+1][R]),d(w[g][R]);else d(w[g][R+1]),d(w[g+1][R+1]),d(w[g+1][R])}}function l(p){let b=new I;for(let S=0;S<s.length;S+=3)b.x=s[S+0],b.y=s[S+1],b.z=s[S+2],b.normalize().multiplyScalar(p),s[S+0]=b.x,s[S+1]=b.y,s[S+2]=b.z}function c(){let p=new I;for(let b=0;b<s.length;b+=3){p.x=s[b+0],p.y=s[b+1],p.z=s[b+2];let S=x(p)/2/Math.PI+0.5,E=f(p)/Math.PI+0.5;r.push(S,1-E)}_(),h()}function h(){for(let p=0;p<r.length;p+=6){let b=r[p+0],S=r[p+2],E=r[p+4],T=Math.max(b,S,E),w=Math.min(b,S,E);if(T>0.9&&w<0.1){if(b<0.2)r[p+0]+=1;if(S<0.2)r[p+2]+=1;if(E<0.2)r[p+4]+=1}}}function d(p){s.push(p.x,p.y,p.z)}function u(p,b){let S=p*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function _(){let p=new I,b=new I,S=new I,E=new I,T=new se,w=new se,g=new se;for(let y=0,R=0;y<s.length;y+=9,R+=6){p.set(s[y+0],s[y+1],s[y+2]),b.set(s[y+3],s[y+4],s[y+5]),S.set(s[y+6],s[y+7],s[y+8]),T.set(r[R+0],r[R+1]),w.set(r[R+2],r[R+3]),g.set(r[R+4],r[R+5]),E.copy(p).add(b).add(S).divideScalar(3);let D=x(E);m(T,R+0,p,D),m(w,R+2,b,D),m(g,R+4,S,D)}}function m(p,b,S,E){if(E<0&&p.x===1)r[b]=p.x-1;if(S.x===0&&S.z===0)r[b]=E/2/Math.PI+0.5}function x(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Os(e.vertices,e.indices,e.radius,e.detail)}}class di extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new di(e.radius,e.detail)}}class yn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new se:new I);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,i=[],s=[],r=[],a=new I,o=new ut;for(let u=0;u<=e;u++){let _=u/e;i[u]=this.getTangentAt(_,new I)}s[0]=new I,r[0]=new I;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let _=Math.acos(et(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,_))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(et(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let _=1;_<=e;_++)s[_].applyMatrix4(o.makeRotationAxis(i[_],u*_)),r[_].crossVectors(i[_],s[_])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Hr extends yn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new se){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hc extends Hr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function uc(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,_=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,_*=h,s(a,o,u,_)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Vh=new I,Xh=new I,el=new uc,tl=new uc,nl=new uc;class dc extends yn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new I){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Xh.subVectors(i[0],i[1]).add(i[0]),l=Xh;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Vh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Vh;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,_=Math.pow(l.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u),x=Math.pow(d.distanceToSquared(c),u);if(m<0.0001)m=1;if(_<0.0001)_=m;if(x<0.0001)x=m;el.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,_,m,x),tl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,_,m,x),nl.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,_,m,x)}else if(this.curveType==="catmullrom")el.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),tl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),nl.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(el.calc(o),tl.calc(o),nl.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new I().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function qh(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function bp(e,t){let n=1-e;return n*n*t}function Ep(e,t){return 2*(1-e)*e*t}function Tp(e,t){return e*e*t}function fr(e,t,n,i){return bp(e,t)+Ep(e,n)+Tp(e,i)}function wp(e,t){let n=1-e;return n*n*n*t}function Ap(e,t){let n=1-e;return 3*n*n*e*t}function Rp(e,t){return 3*(1-e)*e*e*t}function Cp(e,t){return e*e*e*t}function pr(e,t,n,i,s){return wp(e,t)+Ap(e,n)+Rp(e,i)+Cp(e,s)}class ro extends yn{constructor(e=new se,t=new se,n=new se,i=new se){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(pr(e,i.x,s.x,r.x,a.x),pr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fc extends yn{constructor(e=new I,t=new I,n=new I,i=new I){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(pr(e,i.x,s.x,r.x,a.x),pr(e,i.y,s.y,r.y,a.y),pr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ao extends yn{constructor(e=new se,t=new se){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pc extends yn{constructor(e=new I,t=new I){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class oo extends yn{constructor(e=new se,t=new se,n=new se){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(fr(e,i.x,s.x,r.x),fr(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mc extends yn{constructor(e=new I,t=new I,n=new I){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(fr(e,i.x,s.x,r.x),fr(e,i.y,s.y,r.y),fr(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lo extends yn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(qh(a,o.x,l.x,c.x,h.x),qh(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}}var rl=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:dc,CubicBezierCurve:ro,CubicBezierCurve3:fc,EllipseCurve:Hr,LineCurve:ao,LineCurve3:pc,QuadraticBezierCurve:oo,QuadraticBezierCurve3:mc,SplineCurve:lo});class gc extends yn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new rl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class za extends gc{constructor(e){super();if(this.type="Path",this.currentPoint=new se,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ao(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new oo(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new ro(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new lo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Hr(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Bs extends za{constructor(e){super(e);this.uuid=li(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new za().fromJSON(i))}return this}}function Ip(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=rd(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Up(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let _=e[u],m=e[u+1];if(_<o)o=_;if(m<l)l=m;if(_>h)h=_;if(m>d)d=m}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return xr(r,a,n,o,l,c,0),a}function rd(e,t,n,i,s){let r;if(s===qp(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Yh(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Yh(a/i|0,e[a],e[a+1],r);if(r&&Rs(r,r.next))yr(r),r=r.next;return r}function Hi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Rs(n,n.next)||Et(n.prev,n,n.next)===0)){if(yr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function xr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Hp(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?Lp(e,i,s,r):Pp(e)){t.push(l.i,e.i,c.i),yr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)xr(Hi(e),t,n,i,s,r,1);else if(a===1)e=Np(Hi(e),t),xr(e,t,n,i,s,r,2);else if(a===2)Dp(e,t,n,i,s,r);break}}}function Pp(e){let t=e.prev,n=e,i=e.next;if(Et(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),_=Math.max(o,l,c),m=i.next;while(m!==t){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=_&&hr(s,o,r,l,a,c,m.x,m.y)&&Et(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lp(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Et(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,_=Math.min(o,l,c),m=Math.min(h,d,u),x=Math.max(o,l,c),f=Math.max(h,d,u),p=al(_,m,t,n,i),b=al(x,f,t,n,i),{prevZ:S,nextZ:E}=e;while(S&&S.z>=p&&E&&E.z<=b){if(S.x>=_&&S.x<=x&&S.y>=m&&S.y<=f&&S!==s&&S!==a&&hr(o,h,l,d,c,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;if(S=S.prevZ,E.x>=_&&E.x<=x&&E.y>=m&&E.y<=f&&E!==s&&E!==a&&hr(o,h,l,d,c,u,E.x,E.y)&&Et(E.prev,E,E.next)>=0)return!1;E=E.nextZ}while(S&&S.z>=p){if(S.x>=_&&S.x<=x&&S.y>=m&&S.y<=f&&S!==s&&S!==a&&hr(o,h,l,d,c,u,S.x,S.y)&&Et(S.prev,S,S.next)>=0)return!1;S=S.prevZ}while(E&&E.z<=b){if(E.x>=_&&E.x<=x&&E.y>=m&&E.y<=f&&E!==s&&E!==a&&hr(o,h,l,d,c,u,E.x,E.y)&&Et(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function Np(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Rs(i,s)&&od(i,n,n.next,s)&&vr(i,s)&&vr(s,i))t.push(i.i,n.i,s.i),yr(n),yr(n.next),n=e=s;n=n.next}while(n!==e);return Hi(n)}function Dp(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Wp(a,o)){let l=ld(a,o);a=Hi(a,a.next),l=Hi(l,l.next),xr(a,t,n,i,s,r,0),xr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Up(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=rd(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(kp(c))}s.sort(Fp);for(let r=0;r<s.length;r++)n=Op(s[r],n);return n}function Fp(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Op(e,t){let n=Bp(e,t);if(!n)return t;let i=ld(n,e);return Hi(i,i.next),Hi(n,n.next)}function Bp(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Rs(e,n))return n;do{if(Rs(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&ad(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(vr(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&zp(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function zp(e,t){return Et(e.prev,e,t.prev)<0&&Et(t.next,e,e.next)<0}function Hp(e,t,n,i){let s=e;do{if(s.z===0)s.z=al(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Gp(s)}function Gp(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function al(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function kp(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function ad(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function hr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&ad(e,t,n,i,s,r,a,o)}function Wp(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Vp(e,t)&&(vr(e,t)&&vr(t,e)&&Xp(e,t)&&(Et(e.prev,e,t.prev)||Et(e,t.prev,t))||Rs(e,t)&&Et(e.prev,e,e.next)>0&&Et(t.prev,t,t.next)>0)}function Et(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Rs(e,t){return e.x===t.x&&e.y===t.y}function od(e,t,n,i){let s=Da(Et(e,t,n)),r=Da(Et(e,t,i)),a=Da(Et(n,i,e)),o=Da(Et(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&Na(e,n,t))return!0;if(r===0&&Na(e,i,t))return!0;if(a===0&&Na(n,e,i))return!0;if(o===0&&Na(n,t,i))return!0;return!1}function Na(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Da(e){return e>0?1:e<0?-1:0}function Vp(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&od(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function vr(e,t){return Et(e.prev,e,e.next)<0?Et(e,t,e.next)>=0&&Et(e,e.prev,t)>=0:Et(e,t,e.prev)<0||Et(e,e.next,t)<0}function Xp(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function ld(e,t){let n=ol(e.i,e.x,e.y),i=ol(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Yh(e,t,n,i){let s=ol(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function yr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ol(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qp(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class cd{static triangulate(e,t,n=2){return Ip(e,t,n)}}class Bi{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Bi.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Zh(e),Jh(n,e);let r=e.length;t.forEach(Zh);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Jh(n,t[o]);let a=cd.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Zh(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Jh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class zs extends ct{constructor(e=new Bs([new se(0.5,0.5),new se(-0.5,0.5),new se(-0.5,-0.5),new se(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new ze(i,3)),this.setAttribute("uv",new ze(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,_=t.bevelSize!==void 0?t.bevelSize:u-0.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,p=t.UVGenerator!==void 0?t.UVGenerator:Yp,b,S=!1,E,T,w,g;if(f){b=f.getSpacedPoints(c),S=!0,d=!1;let W=f.isCatmullRomCurve3?f.closed:!1;E=f.computeFrenetFrames(c,W),T=new I,w=new I,g=new I}if(!d)x=0,u=0,_=0,m=0;let y=a.extractPoints(l),{shape:R,holes:D}=y;if(!Bi.isClockWise(R))R=R.reverse();for(let W=0,X=D.length;W<X;W++){let J=D[W];if(Bi.isClockWise(J))D[W]=J.reverse()}function G(W){let oe=W[0];for(let de=1;de<=W.length;de++){let Pe=de%W.length,Ne=W[Pe],Qe=Ne.x-oe.x,$e=Ne.y-oe.y,lt=Qe*Qe+$e*$e,N=Math.max(Math.abs(Ne.x),Math.abs(Ne.y),Math.abs(oe.x),Math.abs(oe.y)),Bt=0.000000000000000000010000000000000001*N*N;if(lt<=Bt){W.splice(Pe,1),de--;continue}oe=Ne}}G(R),D.forEach(G);let O=D.length,F=R;for(let W=0;W<O;W++){let X=D[W];R=R.concat(X)}function q(W,X,J){if(!X)ke("ExtrudeGeometry: vec does not exist");return W.clone().addScaledVector(X,J)}let j=R.length;function B(W,X,J){let oe,de,Pe,Ne=W.x-X.x,Qe=W.y-X.y,$e=J.x-W.x,lt=J.y-W.y,N=Ne*Ne+Qe*Qe,Bt=Ne*lt-Qe*$e;if(Math.abs(Bt)>Number.EPSILON){let Ke=Math.sqrt(N),Ct=Math.sqrt($e*$e+lt*lt),ye=X.x-Qe/Ke,pt=X.y+Ne/Ke,We=J.x-lt/Ct,Ze=J.y+$e/Ct,zt=((We-ye)*lt-(Ze-pt)*$e)/(Ne*lt-Qe*$e);oe=ye+Ne*zt-W.x,de=pt+Qe*zt-W.y;let A=oe*oe+de*de;if(A<=2)return new se(oe,de);else Pe=Math.sqrt(A/2)}else{let Ke=!1;if(Ne>Number.EPSILON){if($e>Number.EPSILON)Ke=!0}else if(Ne<-Number.EPSILON){if($e<-Number.EPSILON)Ke=!0}else if(Math.sign(Qe)===Math.sign(lt))Ke=!0;if(Ke)oe=-Qe,de=Ne,Pe=Math.sqrt(N);else oe=Ne,de=Qe,Pe=Math.sqrt(N/2)}return new se(oe/Pe,de/Pe)}let ne=[];for(let W=0,X=F.length,J=X-1,oe=W+1;W<X;W++,J++,oe++){if(J===X)J=0;if(oe===X)oe=0;ne[W]=B(F[W],F[J],F[oe])}let Y=[],te,Re=ne.concat();for(let W=0,X=O;W<X;W++){let J=D[W];te=[];for(let oe=0,de=J.length,Pe=de-1,Ne=oe+1;oe<de;oe++,Pe++,Ne++){if(Pe===de)Pe=0;if(Ne===de)Ne=0;te[oe]=B(J[oe],J[Pe],J[Ne])}Y.push(te),Re=Re.concat(te)}let _e;if(x===0)_e=Bi.triangulateShape(F,D);else{let W=[],X=[];for(let J=0;J<x;J++){let oe=J/x,de=u*Math.cos(oe*Math.PI/2),Pe=_*Math.sin(oe*Math.PI/2)+m;for(let Ne=0,Qe=F.length;Ne<Qe;Ne++){let $e=q(F[Ne],ne[Ne],Pe);if(fe($e.x,$e.y,-de),oe===0)W.push($e)}for(let Ne=0,Qe=O;Ne<Qe;Ne++){let $e=D[Ne];te=Y[Ne];let lt=[];for(let N=0,Bt=$e.length;N<Bt;N++){let Ke=q($e[N],te[N],Pe);if(fe(Ke.x,Ke.y,-de),oe===0)lt.push(Ke)}if(oe===0)X.push(lt)}}_e=Bi.triangulateShape(W,X)}let U=_e.length,Q=_+m;for(let W=0;W<j;W++){let X=d?q(R[W],Re[W],Q):R[W];if(!S)fe(X.x,X.y,0);else w.copy(E.normals[0]).multiplyScalar(X.x),T.copy(E.binormals[0]).multiplyScalar(X.y),g.copy(b[0]).add(w).add(T),fe(g.x,g.y,g.z)}for(let W=1;W<=c;W++)for(let X=0;X<j;X++){let J=d?q(R[X],Re[X],Q):R[X];if(!S)fe(J.x,J.y,h/c*W);else w.copy(E.normals[W]).multiplyScalar(J.x),T.copy(E.binormals[W]).multiplyScalar(J.y),g.copy(b[W]).add(w).add(T),fe(g.x,g.y,g.z)}for(let W=x-1;W>=0;W--){let X=W/x,J=u*Math.cos(X*Math.PI/2),oe=_*Math.sin(X*Math.PI/2)+m;for(let de=0,Pe=F.length;de<Pe;de++){let Ne=q(F[de],ne[de],oe);fe(Ne.x,Ne.y,h+J)}for(let de=0,Pe=D.length;de<Pe;de++){let Ne=D[de];te=Y[de];for(let Qe=0,$e=Ne.length;Qe<$e;Qe++){let lt=q(Ne[Qe],te[Qe],oe);if(!S)fe(lt.x,lt.y,h+J);else fe(lt.x,lt.y+b[c-1].y,b[c-1].x+J)}}}ae(),ce();function ae(){let W=i.length/3;if(d){let X=0,J=j*X;for(let oe=0;oe<U;oe++){let de=_e[oe];Ye(de[2]+J,de[1]+J,de[0]+J)}X=c+x*2,J=j*X;for(let oe=0;oe<U;oe++){let de=_e[oe];Ye(de[0]+J,de[1]+J,de[2]+J)}}else{for(let X=0;X<U;X++){let J=_e[X];Ye(J[2],J[1],J[0])}for(let X=0;X<U;X++){let J=_e[X];Ye(J[0]+j*c,J[1]+j*c,J[2]+j*c)}}n.addGroup(W,i.length/3-W,0)}function ce(){let W=i.length/3,X=0;xe(F,X),X+=F.length;for(let J=0,oe=D.length;J<oe;J++){let de=D[J];xe(de,X),X+=de.length}n.addGroup(W,i.length/3-W,1)}function xe(W,X){let J=W.length;while(--J>=0){let oe=J,de=J-1;if(de<0)de=W.length-1;for(let Pe=0,Ne=c+x*2;Pe<Ne;Pe++){let Qe=j*Pe,$e=j*(Pe+1),lt=X+oe+Qe,N=X+de+Qe,Bt=X+de+$e,Ke=X+oe+$e;he(lt,N,Bt,Ke)}}}function fe(W,X,J){o.push(W),o.push(X),o.push(J)}function Ye(W,X,J){ve(W),ve(X),ve(J);let oe=i.length/3,de=p.generateTopUV(n,i,oe-3,oe-2,oe-1);Ee(de[0]),Ee(de[1]),Ee(de[2])}function he(W,X,J,oe){ve(W),ve(X),ve(oe),ve(X),ve(J),ve(oe);let de=i.length/3,Pe=p.generateSideWallUV(n,i,de-6,de-3,de-2,de-1);Ee(Pe[0]),Ee(Pe[1]),Ee(Pe[3]),Ee(Pe[1]),Ee(Pe[2]),Ee(Pe[3])}function ve(W){i.push(o[W*3+0]),i.push(o[W*3+1]),i.push(o[W*3+2])}function Ee(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Zp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new rl[i.type]().fromJSON(i);return new zs(n,e.options)}}var Yp={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new se(r,a),new se(o,l),new se(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],_=t[s*3+1],m=t[s*3+2],x=t[r*3],f=t[r*3+1],p=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new se(a,1-l),new se(c,1-d),new se(u,1-m),new se(x,1-p)];else return[new se(o,1-l),new se(h,1-d),new se(_,1-m),new se(f,1-p)]}};function Zp(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Mn extends Os{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Mn(e.radius,e.detail)}}class Gr extends ct{constructor(e=[new se(0,-0.5),new se(0.5,0),new se(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=et(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new I,d=new se,u=new I,_=new I,m=new I,x=0,f=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:x=e[p+1].x-e[p].x,f=e[p+1].y-e[p].y,u.x=f*1,u.y=-x,u.z=f*0,m.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:m.normalize(),o.push(m.x,m.y,m.z);break;default:x=e[p+1].x-e[p].x,f=e[p+1].y-e[p].y,u.x=f*1,u.y=-x,u.z=f*0,_.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),o.push(u.x,u.y,u.z),m.copy(_)}for(let p=0;p<=t;p++){let b=n+p*c*i,S=Math.sin(b),E=Math.cos(b);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*S,h.y=e[T].y,h.z=e[T].x*E,r.push(h.x,h.y,h.z),d.x=p/t,d.y=T/(e.length-1),a.push(d.x,d.y);let w=o[3*T+0]*S,g=o[3*T+1],y=o[3*T+0]*E;l.push(w,g,y)}}for(let p=0;p<t;p++)for(let b=0;b<e.length-1;b++){let S=b+p*e.length,E=S,T=S+e.length,w=S+e.length+1,g=S+1;s.push(E,T,g),s.push(w,g,T)}this.setIndex(s),this.setAttribute("position",new ze(r,3)),this.setAttribute("uv",new ze(a,2)),this.setAttribute("normal",new ze(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gr(e.points,e.segments,e.phiStart,e.phiLength)}}class Ji extends Os{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ji(e.radius,e.detail)}}class Nn extends ct{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],_=[],m=[],x=[];for(let f=0;f<c;f++){let p=f*d-r;for(let b=0;b<l;b++){let S=b*h-s;_.push(S,-p,0),m.push(0,0,1),x.push(b/a),x.push(1-f/o)}}for(let f=0;f<o;f++)for(let p=0;p<a;p++){let b=p+l*f,S=p+l*(f+1),E=p+1+l*(f+1),T=p+1+l*f;u.push(b,S,T),u.push(S,E,T)}this.setIndex(u),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nn(e.width,e.height,e.widthSegments,e.heightSegments)}}class kr extends ct{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,d=(t-e)/i,u=new I,_=new se;for(let m=0;m<=i;m++){for(let x=0;x<=n;x++){let f=s+x/n*r;u.x=h*Math.cos(f),u.y=h*Math.sin(f),o.push(u.x,u.y,u.z),l.push(0,0,1),_.x=(u.x/t+1)/2,_.y=(u.y/t+1)/2,c.push(_.x,_.y)}h+=d}for(let m=0;m<i;m++){let x=m*(n+1);for(let f=0;f<n;f++){let p=f+x,b=p,S=p+n+1,E=p+n+2,T=p+1;a.push(b,S,T),a.push(S,E,T)}}this.setIndex(a),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ot extends ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new I,d=new I,u=[],_=[],m=[],x=[];for(let f=0;f<=n;f++){let p=[],b=f/n,S=r+b*a,E=e*Math.cos(S),T=Math.sqrt(e*e-E*E),w=0;if(f===0&&r===0)w=0.5/t;else if(f===n&&o===Math.PI)w=-0.5/t;for(let g=0;g<=t;g++){let y=g/t,R=i+y*s;h.x=-T*Math.cos(R),h.y=E,h.z=T*Math.sin(R),_.push(h.x,h.y,h.z),d.copy(h).normalize(),m.push(d.x,d.y,d.z),x.push(y+w,1-b),p.push(l++)}c.push(p)}for(let f=0;f<n;f++)for(let p=0;p<t;p++){let b=c[f][p+1],S=c[f][p],E=c[f+1][p],T=c[f+1][p+1];if(f!==0||r>0)u.push(b,S,T);if(f!==n-1||o<Math.PI)u.push(S,E,T)}this.setIndex(u),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Dn extends ct{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new I,u=new I,_=new I;for(let m=0;m<=n;m++){let x=r+m/n*a;for(let f=0;f<=i;f++){let p=f/i*s;u.x=(e+t*Math.cos(x))*Math.cos(p),u.y=(e+t*Math.cos(x))*Math.sin(p),u.z=t*Math.sin(x),l.push(u.x,u.y,u.z),d.x=e*Math.cos(p),d.y=e*Math.sin(p),_.subVectors(u,d).normalize(),c.push(_.x,_.y,_.z),h.push(f/i),h.push(m/n)}}for(let m=1;m<=n;m++)for(let x=1;x<=i;x++){let f=(i+1)*m+x-1,p=(i+1)*(m-1)+x-1,b=(i+1)*(m-1)+x,S=(i+1)*m+x;o.push(f,p,S),o.push(p,b,S)}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function $i(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if($h(s))if(s.isRenderTargetTexture)Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if($h(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function nn(e){let t={};for(let n=0;n<e.length;n++){let i=$i(e[n]);for(let s in i)t[s]=i[s]}return t}function $h(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jp(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function _c(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return rt.workingColorSpace}var fi={clone:$i,merge:nn},$p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ft extends ui{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Kp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$i(e.uniforms),this.uniformsGroups=Jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(i.value);break;case"v2":this.uniforms[n].value=new se().fromArray(i.value);break;case"v3":this.uniforms[n].value=new I().fromArray(i.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class Wr extends ft{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class bt extends ui{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Un extends bt{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){gn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class xc extends ui{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vc extends ui{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ms(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Ua(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ki{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class yc extends Ki{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,_=(n-t)/(i-t),m=_*_,x=m*_,f=-d*x+2*d*m-d*_,p=(1+d)*x+(-1.5-2*d)*m+(-0.5+d)*_+1,b=(-1-u)*x+(1.5+u)*m+0.5*_,S=u*x-u*m;for(let E=0;E!==a;++E)s[E]=f*r[c+E]+p*r[l+E]+b*r[o+E]+S*r[h+E];return s}}class Mc extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Sc extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class bc extends Ki{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let _=(n-t)/(i-t),m=1-_;for(let x=0;x!==a;++x)s[x]=r[l+x]*m+r[o+x]*_;return s}let d=a*2,u=e-1;for(let _=0;_!==a;++_){let m=r[l+_],x=r[o+_],f=u*d+_*2,p=h[f],b=h[f+1],S=e*d+_*2,E=c[S],T=c[S+1],w=jp(n,t,p,E,i);s[_]=hd(w,m,b,T,x)}return s}}function hd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Qp(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function jp(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=hd(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Qp(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Sn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Ua(e.settings))n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ve("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Ua(this.settings))Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Ua(this.settings))Qh(this.settings.inTangents,e),Qh(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)ke("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)ke("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){ke("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){ke("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Gf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){ke("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let _=0;_!==n;++_){let m=t[h+_];if(m!==t[d+_]||m!==t[u+_]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Ua(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Kh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Qh(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Sn.prototype.ValueTypeName="";Sn.prototype.TimeBufferType=Float32Array;Sn.prototype.ValueBufferType=Float32Array;Sn.prototype.DefaultInterpolation=2301;class Qi extends Sn{constructor(e,t,n){super(e,t,n)}}Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=2300;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;class Ec extends Sn{constructor(e,t,n,i){super(e,t,n,i)}}Ec.prototype.ValueTypeName="color";class Tc extends Sn{constructor(e,t,n,i){super(e,t,n,i)}}Tc.prototype.ValueTypeName="number";class wc extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)ln.slerpFlat(s,0,r,l-a,r,l,o);return s}}class co extends Sn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}}co.prototype.ValueTypeName="quaternion";co.prototype.InterpolantFactoryMethodSmooth=void 0;class ji extends Sn{constructor(e,t,n){super(e,t,n)}}ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=2300;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;class Ac extends Sn{constructor(e,t,n,i){super(e,t,n,i)}}Ac.prototype.ValueTypeName="vector";class Rc{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],_=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var ud=new Rc;class Cc{constructor(e){if(this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";class ho extends It{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class uo extends ho{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var il=new ut,jh=new I,eu=new I;class Ic{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),eu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(il,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(il)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var Fa=new I,Oa=new ln,Hn=new I;class fo extends It{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(Fa,Oa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Oa,Hn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(Fa,Oa,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Fa,Oa,Hn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Mi=new I,tu=new se,nu=new se;class on extends fo{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=ws*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ur*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return ws*2*Math.atan(Math.tan(ur*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Mi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z),Mi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-e/Mi.z)}getViewSize(e,t){return this.getViewBounds(e,tu,nu),t.subVectors(nu,tu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ur*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hs extends fo{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class dd extends Ic{constructor(){super(new Hs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class po extends ho{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Ss=-90,bs=1;class Vr extends It{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new on(Ss,bs,e,t);i.layers=this.layers,this.add(i);let s=new on(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new on(Ss,bs,e,t);r.layers=this.layers,this.add(r);let a=new on(Ss,bs,e,t);a.layers=this.layers,this.add(a);let o=new on(Ss,bs,e,t);o.layers=this.layers,this.add(o);let l=new on(Ss,bs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(e.isWebGLRenderer===!0)x=e.state.buffers.depth.getReversed();else x=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),x&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,i),x&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Pc extends on{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class mo{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=em.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function em(){if(this._document.hidden===!1)this.reset()}var Lc="\\[\\]\\.:\\/",tm=new RegExp("["+Lc+"]","g"),Nc="[^"+Lc+"]",nm="[^"+Lc.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Nc),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),om=new RegExp("^"+im+sm+rm+am+"$"),lm=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"];class fd{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class mt{constructor(e,t,n){this.path=t,this.parsedPath=n||mt.parseTrackName(t),this.node=mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new mt(e,t,n);else return new mt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(e){let t=om.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(lm.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=mt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(n)||Ba.includes(t.objectIndex)||Ba.includes(i)||Ba.includes(s)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}mt.Composite=fd;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);class pd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Dc(e,t,n,i){let s=cm(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function cm(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ve("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Fd(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function fm(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,_=e.createBuffer();e.bindBuffer(c,_),e.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=e.HALF_FLOAT;else if(h instanceof Uint16Array)m=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=e.SHORT;else if(h instanceof Uint32Array)m=e.UNSIGNED_INT;else if(h instanceof Int32Array)m=e.INT;else if(h instanceof Int8Array)m=e.BYTE;else if(h instanceof Uint8Array)m=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let _=0;for(let m=1;m<u.length;m++){let x=u[_],f=u[m];if(f.start<=x.start+x.count+1)x.count=Math.max(x.count,f.start+f.count-x.start);else++_,u[_]=f}u.length=_+1;for(let m=0,x=u.length;m<x;m++){let f=u[m];e.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var pm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mm=`#ifdef USE_ALPHAHASH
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
#endif`,gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ym=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Om=`#define PI 3.141592653589793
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
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,rg=`#ifdef USE_ANISOTROPY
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`uniform sampler2D dfgLUT;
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
}`,dg=`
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
#endif`,fg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ag=`#if defined( USE_MORPHCOLORS )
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
#endif`,Rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cg=`#ifdef USE_MORPHTARGETS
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
#endif`,Ig=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fg=`#ifdef USE_NORMALMAP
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
#endif`,Og=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p0=`uniform sampler2D t2D;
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
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,b0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`uniform float scale;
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
}`,w0=`uniform vec3 diffuse;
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
}`,A0=`#include <common>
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,O0=`#define STANDARD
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
}`,B0=`#define STANDARD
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
}`,z0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,k0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,X0=`uniform float rotation;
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
}`,q0=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:pm,alphahash_pars_fragment:mm,alphamap_fragment:gm,alphamap_pars_fragment:_m,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:ym,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Im,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Nm,color_pars_fragment:Dm,color_pars_vertex:Um,color_vertex:Fm,common:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:Hm,emissivemap_fragment:Gm,emissivemap_pars_fragment:km,colorspace_fragment:Wm,colorspace_pars_fragment:Vm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:rg,envmap_vertex:Jm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:Qm,fog_pars_fragment:jm,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:dg,lights_fragment_maps:fg,lights_fragment_end:pg,lightprobes_pars_fragment:mg,logdepthbuf_fragment:gg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:xg,logdepthbuf_vertex:vg,map_fragment:yg,map_pars_fragment:Mg,map_particle_fragment:Sg,map_particle_pars_fragment:bg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Tg,morphinstance_vertex:wg,morphcolor_vertex:Ag,morphnormal_vertex:Rg,morphtarget_pars_vertex:Cg,morphtarget_vertex:Ig,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Ng,normal_pars_vertex:Dg,normal_vertex:Ug,normalmap_pars_fragment:Fg,clearcoat_normal_fragment_begin:Og,clearcoat_normal_fragment_maps:Bg,clearcoat_pars_fragment:zg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:kg,premultiplied_alpha_fragment:Wg,project_vertex:Vg,dithering_fragment:Xg,dithering_pars_fragment:qg,roughnessmap_fragment:Yg,roughnessmap_pars_fragment:Zg,shadowmap_pars_fragment:Jg,shadowmap_pars_vertex:$g,shadowmap_vertex:Kg,shadowmask_pars_fragment:Qg,skinbase_vertex:jg,skinning_pars_vertex:e0,skinning_vertex:t0,skinnormal_vertex:n0,specularmap_fragment:i0,specularmap_pars_fragment:s0,tonemapping_fragment:r0,tonemapping_pars_fragment:a0,transmission_fragment:o0,transmission_pars_fragment:l0,uv_pars_fragment:c0,uv_pars_vertex:h0,uv_vertex:u0,worldpos_vertex:d0,background_vert:f0,background_frag:p0,backgroundCube_vert:m0,backgroundCube_frag:g0,cube_vert:_0,cube_frag:x0,depth_vert:v0,depth_frag:y0,distance_vert:M0,distance_frag:S0,equirect_vert:b0,equirect_frag:E0,linedashed_vert:T0,linedashed_frag:w0,meshbasic_vert:A0,meshbasic_frag:R0,meshlambert_vert:C0,meshlambert_frag:I0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:N0,meshnormal_frag:D0,meshphong_vert:U0,meshphong_frag:F0,meshphysical_vert:O0,meshphysical_frag:B0,meshtoon_vert:z0,meshtoon_frag:H0,points_vert:G0,points_frag:k0,shadow_vert:W0,shadow_frag:V0,sprite_vert:X0,sprite_frag:q0};class vo extends Ft{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new no(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new it(5,5,5),s=new ft({name:"CubemapFromEquirect",uniforms:$i(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:si});s.uniforms.tEquirect.value=t;let r=new at(i,s),a=t.minFilter;if(t.minFilter===Ls)t.minFilter=_n;return new Vr(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Bc{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new at(new it(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===Wi||e.mapping===Si){if(this._cubemapMaterial===null)this._cubemapMaterial=gd(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=md(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=gd(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=md(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function xo(e,t,n){return new vo(e,{minFilter:Ls,generateMipmaps:t,type:Xt,colorSpace:$l,depthBuffer:n})}function ks(e,t,n){return new ft({name:e,uniforms:t,vertexShader:tt.cube_vert,fragmentShader:n,side:tn,blending:si,depthTest:!1,depthWrite:!1})}function md(e){return ks(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gd(e){return ks(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Y0=256,_d=256,Z0=512;class Od{constructor(e){this._cubeMapGenerator=new Bc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Lr(6/s),16),Y0),a=Math.min(2*r,_d),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=xo(r,!1,!1),n.texture.minFilter=_n;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=J0();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Wi||e.mapping===Si?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Lr(i),_d),Z0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=xo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function J0(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new se(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Xn={basic:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:nn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:nn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:nn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new De(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:nn([Ae.points,Ae.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:nn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:nn([Ae.common,Ae.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:nn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:nn([Ae.sprite,Ae.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:nn([Ae.common,Ae.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:nn([Ae.lights,Ae.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Xn.physical={uniforms:nn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};var go={r:0,b:0,g:0},$0=new ut,Bd=new Je;Bd.set(-1,0,0,0,1,0,0,0,1);function K0(e,t,n,i,s,r){let a=new De(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,_=new WeakMap,m=null;function x(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let g=w.mapping;if((g===Wi||g===Si||g===Rr||g===Cr)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=f(T);else w=t.get(w)}return w}function f(T){let w=T.background,g=_.get(T);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},_.set(T,g);let y=T.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==y){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;if(m===null)m=new Od(e);if(g.renderTarget=m.fromTexture(w,y,g.renderTarget),g.texture!==w){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);w.addEventListener("dispose",g.onTextureDispose),g.texture=w}g.version=w.pmremVersion,g.blurriness=y}return g.renderTarget.texture}function p(T){let w=!1,g=x(T);if(g===null)S(a,o);else if(g&&g.isColor)S(g,1),w=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function b(T,w){let g=x(w);if(g&&g.isCubeTexture){if(c===void 0)c=new at(new it(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:$i(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4($0.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(Bd);if(c.material.toneMapped=rt.getTransfer(g.colorSpace)!==gt,h!==g||d!==g.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new at(new Nn(2,2),new ft({name:"BackgroundMaterial",uniforms:$i(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=rt.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||d!==g.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=g,d=g.version,u=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function S(T,w){T.getRGB(go,_c(e)),n.buffers.color.setClear(go.r,go.g,go.b,w,r)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(_=new WeakMap,m!==null)m.dispose(),m=null}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:p,addToRenderList:b,dispose:E}}function Q0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(P,G,O,F,q){let j=!1,B=d(P,F,O,G);if(r!==B)r=B,c(r.object);if(j=_(P,F,O,q),j)m(P,F,O,q);if(q!==null)t.update(q,e.ELEMENT_ARRAY_BUFFER);if(j||a){if(a=!1,E(P,G,O,F),q!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer)}}function l(){return e.createVertexArray()}function c(P){return e.bindVertexArray(P)}function h(P){return e.deleteVertexArray(P)}function d(P,G,O,F){let q=F.wireframe===!0,j=i[G.id];if(j===void 0)j={},i[G.id]=j;let B=P.isInstancedMesh===!0?P.id:0,ne=j[B];if(ne===void 0)ne={},j[B]=ne;let Y=ne[O.id];if(Y===void 0)Y={},ne[O.id]=Y;let te=Y[q];if(te===void 0)te=u(l()),Y[q]=te;return te}function u(P){let G=[],O=[],F=[];for(let q=0;q<n;q++)G[q]=0,O[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:F,object:P,attributes:{},index:null}}function _(P,G,O,F){let q=r.attributes,j=G.attributes,B=0,ne=O.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let Re=q[Y],_e=j[Y];if(_e===void 0){if(Y==="instanceMatrix"&&P.instanceMatrix)_e=P.instanceMatrix;if(Y==="instanceColor"&&P.instanceColor)_e=P.instanceColor}if(Re===void 0)return!0;if(Re.attribute!==_e)return!0;if(_e&&Re.data!==_e.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==F)return!0;return!1}function m(P,G,O,F){let q={},j=G.attributes,B=0,ne=O.getAttributes();for(let Y in ne)if(ne[Y].location>=0){let Re=j[Y];if(Re===void 0){if(Y==="instanceMatrix"&&P.instanceMatrix)Re=P.instanceMatrix;if(Y==="instanceColor"&&P.instanceColor)Re=P.instanceColor}let _e={};if(_e.attribute=Re,Re&&Re.data)_e.data=Re.data;q[Y]=_e,B++}r.attributes=q,r.attributesNum=B,r.index=F}function x(){let P=r.newAttributes;for(let G=0,O=P.length;G<O;G++)P[G]=0}function f(P){p(P,0)}function p(P,G){let O=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;if(O[P]=1,F[P]===0)e.enableVertexAttribArray(P),F[P]=1;if(q[P]!==G)e.vertexAttribDivisor(P,G),q[P]=G}function b(){let P=r.newAttributes,G=r.enabledAttributes;for(let O=0,F=G.length;O<F;O++)if(G[O]!==P[O])e.disableVertexAttribArray(O),G[O]=0}function S(P,G,O,F,q,j,B){if(B===!0)e.vertexAttribIPointer(P,G,O,q,j);else e.vertexAttribPointer(P,G,O,F,q,j)}function E(P,G,O,F){x();let q=F.attributes,j=O.getAttributes(),B=G.defaultAttributeValues;for(let ne in j){let Y=j[ne];if(Y.location>=0){let te=q[ne];if(te===void 0){if(ne==="instanceMatrix"&&P.instanceMatrix)te=P.instanceMatrix;if(ne==="instanceColor"&&P.instanceColor)te=P.instanceColor}if(te!==void 0){let Re=te.normalized,_e=te.itemSize,U=t.get(te);if(U===void 0)continue;let{buffer:Q,type:ae,bytesPerElement:ce}=U,xe=ae===e.INT||ae===e.UNSIGNED_INT||te.gpuType===fl;if(te.isInterleavedBufferAttribute){let fe=te.data,Ye=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,he=te.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let ve=0;ve<Y.locationSize;ve++)p(Y.location+ve,fe.meshPerAttribute);if(P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=fe.meshPerAttribute*fe.count}else for(let ve=0;ve<Y.locationSize;ve++)f(Y.location+ve);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let ve=0;ve<Y.locationSize;ve++)S(Y.location+ve,_e/Y.locationSize,ae,Re,Ye*ce,(he+_e/Y.locationSize*ve)*ce,xe)}else{if(te.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)p(Y.location+fe,te.meshPerAttribute);if(P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0)F._maxInstanceCount=te.meshPerAttribute*te.count}else for(let fe=0;fe<Y.locationSize;fe++)f(Y.location+fe);e.bindBuffer(e.ARRAY_BUFFER,Q);for(let fe=0;fe<Y.locationSize;fe++)S(Y.location+fe,_e/Y.locationSize,ae,Re,_e*ce,_e/Y.locationSize*fe*ce,xe)}}else if(B!==void 0){let Re=B[ne];if(Re!==void 0)switch(Re.length){case 2:e.vertexAttrib2fv(Y.location,Re);break;case 3:e.vertexAttrib3fv(Y.location,Re);break;case 4:e.vertexAttrib4fv(Y.location,Re);break;default:e.vertexAttrib1fv(Y.location,Re)}}}}b()}function T(){R();for(let P in i){let G=i[P];for(let O in G){let F=G[O];for(let q in F){let j=F[q];for(let B in j)h(j[B].object),delete j[B];delete F[q]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;let G=i[P.id];for(let O in G){let F=G[O];for(let q in F){let j=F[q];for(let B in j)h(j[B].object),delete j[B];delete F[q]}}delete i[P.id]}function g(P){for(let G in i){let O=i[G];for(let F in O){let q=O[F];if(q[P.id]===void 0)continue;let j=q[P.id];for(let B in j)h(j[B].object),delete j[B];delete q[P.id]}}}function y(P){for(let G in i){let O=i[G],F=P.isInstancedMesh===!0?P.id:0,q=O[F];if(q===void 0)continue;for(let j in q){let B=q[j];for(let ne in B)h(B[ne].object),delete B[ne];delete q[j]}if(delete O[F],Object.keys(O).length===0)delete i[G]}}function R(){if(D(),a=!0,r===s)return;r=s,c(r.object)}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:g,initAttributes:x,enableAttribute:f,disableUnusedAttributes:b}}function j0(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let _=0;_<h;_++)u+=c[_];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function e_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==ri&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let y=g===Xt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(g!==Ln&&g!==xn&&!y&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ve("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),b=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),S=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:_,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:b,maxVaryings:S,maxFragmentUniforms:E,maxSamples:T,samples:w}}function t_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new Gn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let _=d.length!==0||u||i!==0||s;return s=u,i=d.length,_},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,_){let{clippingPlanes:m,clipIntersection:x,clipShadows:f}=d,p=e.get(d);if(!s||m===null||m.length===0||r&&!f)if(r)h(null);else c();else{let b=r?0:i,S=b*4,E=p.clippingState||null;l.value=E,E=h(m,u,S,_);for(let T=0;T!==S;++T)E[T]=n[T];p.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,_,m){let x=d!==null?d.length:0,f=null;if(x!==0){if(f=l.value,m!==!0||f===null){let p=_+x*4,b=u.matrixWorldInverse;if(o.getNormalMatrix(b),f===null||f.length<p)f=new Float32Array(p);for(let S=0,E=_;S!==x;++S,E+=4)a.copy(d[S]).applyMatrix4(b,o),a.normal.toArray(f,E),f[E+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,f}}var xd=256,n_=3,i_=20,zd=256,Hd=16,s_=3,r_=new I,a_=new De;class Gs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=r_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:_}=o,m=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,m===null)e.background=o.getClearColor(a_);let x=new Vr(n,i,c);if(x.position.copy(a),x.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=_,e.background=m,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xd,Lr(e))}_fromTexture(e,t){if(e.mapping===Wi||e.mapping===Si)this._setSize(e.image.length===0?xd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xo(e,!1,!1),n=Math.log2(e)-n_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=xo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=o_(),this._integrationMaterial=l_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Hd);for(let r=0;r<=n;r++){let a=Gs.lodToRoughness(r,n);if(r>n-s_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(zd*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=c_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function o_(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zd}u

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
	`)}function l_(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hd}},`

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
	`)}function c_(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${i_}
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
	`)}function h_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,_=!1){if(u===null||u===void 0)return null;if(_)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let _=u.mapping;if(_===Rr||_===Cr)if(t.has(u)){let m=t.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new vo(m.height);return x.fromEquirectangularTexture(e,u),t.set(u,x),u.addEventListener("dispose",c),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let _=u.mapping,m=_===Rr||_===Cr,x=_===Wi||_===Si;if(m||x){let f=n.get(u),p=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p){if(i===null)i=new Gs(e);return f=m?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),f.texture}else if(f!==void 0)return f.texture;else{let b=u.image;if(m&&b&&b.height>0||x&&b&&l(b)){if(i===null)i=new Gs(e);return f=m?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),u.addEventListener("dispose",h),f.texture}else return null}}}return u}function o(u,_){if(_===Rr)u.mapping=Wi;else if(_===Cr)u.mapping=Si;return u}function l(u){let _=0,m=6;for(let x=0;x<m;x++)if(u[x]!==void 0)_++;return _===m}function c(u){let _=u.target;_.removeEventListener("dispose",c);let m=t.get(_);if(m!==void 0)t.delete(_),m.dispose()}function h(u){let _=u.target;_.removeEventListener("dispose",h);let m=n.get(_);if(m!==void 0)n.delete(_),m.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function u_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)gn("WebGLRenderer: "+i+" extension not supported.");return s}}}function d_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((m)=>delete s[m]);function o(m){l(m.target)}function l(m){if(m.index!==null)t.remove(m.index);for(let f in m.attributes)t.remove(m.attributes[f]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);if(x)t.remove(x),r.delete(m);if(i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0)delete m._maxInstanceCount;n.memory.geometries--}function c(m,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),n.memory.geometries++,x}function h(m){let x=m.attributes;for(let f in x)t.update(x[f],e.ARRAY_BUFFER)}function d(m){let x=m.index,f=m.attributes.position,p=0;if(f===void 0)return;let b=x!==null?x.count:f.count-1,E=new(f.count>=65535?Br:Or)(Math.ceil(b/3)*6,1),T=E.array;if(x!==null){let g=x.array;p=x.version;for(let y=0,R=0;y<b;y+=3){let D=g[y+0],P=g[y+1],G=g[y+2];T[R++]=D,T[R++]=P,T[R++]=P,T[R++]=G,T[R++]=G,T[R++]=D}}else{p=f.version;for(let g=0,y=0;g<b;g+=3){let R=g+0,D=g+1,P=g+2;T[y++]=R,T[y++]=D,T[y++]=D,T[y++]=P,T[y++]=P,T[y++]=R}}E.version=p;let w=r.get(m);if(w)t.remove(w);r.set(m,E)}function u(m){let x=r.get(m);if(x){let f=m.index;if(f!==null){if(x.version<f.version)d(m)}}else d(m);return r.get(m)}function _(){for(let m in s){let x=s[m].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:u,dispose:_}}function f_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,_){if(_===0)return;e.drawElementsInstanced(i,u,r,d*a,_),n.update(u,i,_)}function h(d,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,_);let x=0;for(let f=0;f<_;f++)x+=u[f];n.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function p_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:ke("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function m_(e,t,n){let i=new WeakMap,s=new vt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};if(u!==void 0)u.texture.dispose();let _=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],S=0;if(_===!0)S=1;if(m===!0)S=2;if(x===!0)S=3;let E=o.attributes.position.count*S,T=1;if(E>t.maxTextureSize)T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize;let w=new Float32Array(E*T*4*d),g=new Ja(w,E,T,d);g.type=xn,g.needsUpdate=!0;let y=S*4;for(let D=0;D<d;D++){let P=f[D],G=p[D],O=b[D],F=E*T*4*D;for(let q=0;q<P.count;q++){let j=q*y;if(_===!0)s.fromBufferAttribute(P,q),w[F+j+0]=s.x,w[F+j+1]=s.y,w[F+j+2]=s.z,w[F+j+3]=0;if(m===!0)s.fromBufferAttribute(G,q),w[F+j+4]=s.x,w[F+j+5]=s.y,w[F+j+6]=s.z,w[F+j+7]=0;if(x===!0)s.fromBufferAttribute(O,q),w[F+j+8]=s.x,w[F+j+9]=s.y,w[F+j+10]=s.z,w[F+j+11]=O.itemSize===4?s.w:1}}u={count:d,texture:g,size:new se(E,T)},i.set(o,u),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let _=0;for(let x=0;x<c.length;x++)_+=c[x];let m=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(e,"morphTargetBaseInfluence",m),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function g_(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let _=c.skeleton;if(r.get(_)!==h)_.update(),r.set(_,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var __={[Sr]:"LINEAR_TONE_MAPPING",[br]:"REINHARD_TONE_MAPPING",[Er]:"CINEON_TONE_MAPPING",[ki]:"ACES_FILMIC_TONE_MAPPING",[wr]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[Tr]:"CUSTOM_TONE_MAPPING"};function x_(e,t,n,i,s,r){let a=new Ft(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ct;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let d=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new at(h,d),_=new Hs(-1,1,1,-1,0,1),m=null,x=null,f=!1,p,b=null,S=[],E=!1,T=performance.now();this.setSize=function(w,g){if(a.setSize(w,g),o!==null)o.setSize(w,g);if(l!==null)l.setSize(w,g);for(let y=0;y<S.length;y++){let R=S[y];if(R.setSize)R.setSize(w,g)}},this.setEffects=function(w){S=w,E=S.length>0&&S[0].isRenderPass===!0;let{width:g,height:y}=a;if(S.length>0&&o===null)o=new Ft(g,y,{type:Xt,depthBuffer:!1,stencilBuffer:!1}),l=new Ft(g,y,{type:Xt,depthBuffer:!1,stencilBuffer:!1});let R=s===!0&&S.some((D)=>D.needsDepthTexture===!0);if(R!==(a.depthTexture!==null)){if(R===!0&&c===null){if(c=new wi(g,y),r===!0)c.format=ai,c.type=Vi}a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R}for(let D=0;D<S.length;D++){let P=S[D];if(P.setSize)P.setSize(g,y);if(R&&P.needsDepthTexture===!0&&P.setDepthTexture)P.setDepthTexture(c)}},this.begin=function(w,g){if(f)return!1;if(w.toneMapping===Wn&&S.length===0)return!1;if(b=g,g!==null){let{width:y,height:R}=g;if(a.width!==y||a.height!==R)this.setSize(y,R)}if(E===!1)w.setRenderTarget(a);return p=w.toneMapping,w.toneMapping=Wn,!0},this.hasRenderPass=function(){return E},this.end=function(w){w.toneMapping=p,f=!0;let g=performance.now(),y=(g-T)/1000;T=g;let R=a,D=o;for(let P=0;P<S.length;P++){let G=S[P];if(G.enabled===!1)continue;if(G.render(w,D,R,y),G.needsSwap!==!1)R=D,D=D===o?l:o}if(m!==w.outputColorSpace||x!==w.toneMapping){if(m=w.outputColorSpace,x=w.toneMapping,d.defines={},rt.getTransfer(m)===gt)d.defines.SRGB_TRANSFER="";let P=__[x];if(P)d.defines[P]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(b),w.render(u,_),b=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Gd=new Yt,kd=new wi(1,1),Wd=new io(1),Vd=new Ja,Xd=new lc,qd=new no,vd=[],yd=[],Md=new Float32Array(16),Sd=new Float32Array(9),bd=new Float32Array(4);function Ws(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=vd[s];if(r===void 0)r=new Float32Array(s),vd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Gt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function kt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function yo(e,t){let n=yd[t];if(n===void 0)n=new Int32Array(t),yd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function v_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function y_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2fv(this.addr,t),kt(n,t)}}function M_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Gt(n,t))return;e.uniform3fv(this.addr,t),kt(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4fv(this.addr,t),kt(n,t)}}function b_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),kt(n,t)}else{if(Gt(n,i))return;bd.set(i),e.uniformMatrix2fv(this.addr,!1,bd),kt(n,i)}}function E_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),kt(n,t)}else{if(Gt(n,i))return;Sd.set(i),e.uniformMatrix3fv(this.addr,!1,Sd),kt(n,i)}}function T_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Gt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),kt(n,t)}else{if(Gt(n,i))return;Md.set(i),e.uniformMatrix4fv(this.addr,!1,Md),kt(n,i)}}function w_(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function A_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2iv(this.addr,t),kt(n,t)}}function R_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3iv(this.addr,t),kt(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4iv(this.addr,t),kt(n,t)}}function I_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function P_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Gt(n,t))return;e.uniform2uiv(this.addr,t),kt(n,t)}}function L_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Gt(n,t))return;e.uniform3uiv(this.addr,t),kt(n,t)}}function N_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Gt(n,t))return;e.uniform4uiv(this.addr,t),kt(n,t)}}function Mo(e){if(e.version===0)e.compareFunction=ec,e.needsUpdate=!0;return e}function D_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Mo(kd);else r=Gd;n.setTexture2D(t||r,s)}function U_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Xd,s)}function F_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Mo(Wd);else r=qd;n.setTextureCube(t||r,s)}function O_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Vd,s)}function B_(e){switch(e){case 5126:return v_;case 35664:return y_;case 35665:return M_;case 35666:return S_;case 35674:return b_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return w_;case 35667:case 35671:return A_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return I_;case 36294:return P_;case 36295:return L_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}function z_(e,t){e.uniform1fv(this.addr,t)}function H_(e,t){let n=Ws(t,this.size,2);e.uniform2fv(this.addr,n)}function G_(e,t){let n=Ws(t,this.size,3);e.uniform3fv(this.addr,n)}function k_(e,t){let n=Ws(t,this.size,4);e.uniform4fv(this.addr,n)}function W_(e,t){let n=Ws(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function V_(e,t){let n=Ws(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function X_(e,t){let n=Ws(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function q_(e,t){e.uniform1iv(this.addr,t)}function Y_(e,t){e.uniform2iv(this.addr,t)}function Z_(e,t){e.uniform3iv(this.addr,t)}function J_(e,t){e.uniform4iv(this.addr,t)}function $_(e,t){e.uniform1uiv(this.addr,t)}function K_(e,t){e.uniform2uiv(this.addr,t)}function Q_(e,t){e.uniform3uiv(this.addr,t)}function j_(e,t){e.uniform4uiv(this.addr,t)}function ex(e,t,n){let i=this.cache,s=t.length,r=yo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),kt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Mo(kd);else a=Gd;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function tx(e,t,n){let i=this.cache,s=t.length,r=yo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),kt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Xd,r[a])}function nx(e,t,n){let i=this.cache,s=t.length,r=yo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),kt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Mo(Wd);else a=qd;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function ix(e,t,n){let i=this.cache,s=t.length,r=yo(n,s);if(!Gt(i,r))e.uniform1iv(this.addr,r),kt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Vd,r[a])}function sx(e){switch(e){case 5126:return z_;case 35664:return H_;case 35665:return G_;case 35666:return k_;case 35674:return W_;case 35675:return V_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return J_;case 5125:return $_;case 36294:return K_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class Yd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=B_(t.type)}}class Zd{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sx(t.type)}}class Jd{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Uc=/(\w+)(\])?(\[|\.)?/g;function Ed(e,t){e.seq.push(t),e.map[t.id]=t}function rx(e,t,n){let i=e.name,s=i.length;Uc.lastIndex=0;while(!0){let r=Uc.exec(i),a=Uc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Ed(n,c===void 0?new Yd(o,e,t):new Zd(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Jd(o),Ed(n,d);n=d}}}class Yr{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);rx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Td(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var ax=37297,ox=0;function lx(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var wd=new Je;function cx(e){rt._getMatrix(wd,rt.workingColorSpace,e);let t=`mat3( ${wd.elements.map((n)=>n.toFixed(4))} )`;switch(rt.getTransfer(e)){case Kl:return[t,"LinearTransferOETF"];case gt:return[t,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Ad(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+lx(e.getShaderSource(t),o)}else return r}function hx(e,t){let n=cx(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ux={[Sr]:"Linear",[br]:"Reinhard",[Er]:"Cineon",[ki]:"ACESFilmic",[wr]:"AgX",[Ar]:"Neutral",[Tr]:"Custom"};function dx(e,t){let n=ux[t];if(n===void 0)return Ve("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var _o=new I;function fx(){rt.getLuminanceCoefficients(_o);let e=_o.x.toFixed(4),t=_o.y.toFixed(4),n=_o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function px(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qr).join(`
`)}function mx(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function gx(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function qr(e){return e!==""}function Rd(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(e){return e.replace(_x,xx)}function xx(e,t){let n=tt[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Oc(n)}var vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Id(e){return e.replace(vx,yx)}function yx(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var Mx={[Gi]:"SHADOWMAP_TYPE_PCF",[Cs]:"SHADOWMAP_TYPE_VSM"};function Sx(e){return Mx[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var bx={[Si]:"ENVMAP_MODE_REFRACTION"};function Ex(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return bx[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Du]:"ENVMAP_BLENDING_MULTIPLY",[Uu]:"ENVMAP_BLENDING_MIX",[Fu]:"ENVMAP_BLENDING_ADD"};function wx(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return Tx[e.combine]||"ENVMAP_BLENDING_NONE"}function Ax(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Sx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ex(n),d=wx(n),u=px(n),_=mx(r),m=s.createProgram(),x,f,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(qr).join(`
`),x.length>0)x+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(qr).join(`
`),f.length>0)f+=`
`}else x=[Pd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(qr).join(`
`),f=[Pd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wn?"#define TONE_MAPPING":"",n.toneMapping!==Wn?tt.tonemapping_pars_fragment:"",n.toneMapping!==Wn?dx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,hx("linearToOutputTexel",n.outputColorSpace),fx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(qr).join(`
`);if(a=Oc(a),a=Rd(a,n),a=Cd(a,n),o=Oc(o),o=Rd(o,n),o=Cd(o,n),a=Id(a),o=Id(o),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",n.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let b=p+x+a,S=p+f+o,E=Td(s,s.VERTEX_SHADER,b),T=Td(s,s.FRAGMENT_SHADER,S);if(s.attachShader(m,E),s.attachShader(m,T),n.index0AttributeName!==void 0)s.bindAttribLocation(m,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(m,0,"position");s.linkProgram(m);function w(D){if(e.debug.checkShaderErrors){let P=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(E)||"",O=s.getShaderInfoLog(T)||"",F=P.trim(),q=G.trim(),j=O.trim(),B=!0,ne=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,m,E,T);else{let Y=Ad(s,E,"vertex"),te=Ad(s,T,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+Y+`
`+te)}else if(F!=="")Ve("WebGLProgram: Program Info Log:",F);else if(q===""||j==="")ne=!1;if(ne)D.diagnostics={runnable:B,programLog:F,vertexShader:{log:q,prefix:x},fragmentShader:{log:j,prefix:f}}}s.deleteShader(E),s.deleteShader(T),g=new Yr(s,m),y=gx(s,m)}let g;this.getUniforms=function(){if(g===void 0)w(this);return g};let y;this.getAttributes=function(){if(y===void 0)w(this);return y};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(R===!1)R=s.getProgramParameter(m,ax);return R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ox++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var Rx=0;class $d{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Kd(e),t.set(e,n);return n}}class Kd{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}}function Cx(e){return e===qi||e===qa||e===Ya}function Ix(e,t,n,i,s,r){let a=new $a,o=new $d,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function m(g,y,R,D,P,G){let O=D.fog,F=P.geometry,q=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,j=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||q,j),ne=u[g.type],Y=i.precision;if(g.precision!==null){if(Y=i.getMaxPrecision(g.precision),Y!==g.precision)Ve("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead.")}let te=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Re=te!==void 0?te.length:0,_e=0;if(F.morphAttributes.position!==void 0)_e=1;if(F.morphAttributes.normal!==void 0)_e=2;if(F.morphAttributes.color!==void 0)_e=3;let U,Q,ae,ce;if(ne){let we=Xn[ne];U=we.vertexShader,Q=we.fragmentShader}else{U=g.vertexShader,Q=g.fragmentShader;let we=o.getVertexShaderStage(g),nt=o.getFragmentShaderStage(g);o.update(g,we,nt),ae=we.id,ce=nt.id}let xe=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),Ye=P.isInstancedMesh===!0,he=P.isBatchedMesh===!0,ve=!!g.map,Ee=!!g.matcap,W=!!B,X=W&&B.isPMREMTexture===!0,J=!!g.aoMap,oe=!!g.lightMap,de=!!g.bumpMap&&g.wireframe===!1,Pe=!!g.normalMap,Ne=!!g.displacementMap,Qe=!!g.emissiveMap,$e=!!g.metalnessMap,lt=!!g.roughnessMap,N=g.anisotropy>0,Bt=g.clearcoat>0,Ke=g.diffuseRoughness>0,Ct=g.dispersion>0,ye=g.retroreflectivity>0,pt=g.iridescence>0,We=g.sheen>0,Ze=g.transmission>0,zt=N&&!!g.anisotropyMap,A=Bt&&!!g.clearcoatMap,v=Bt&&!!g.clearcoatNormalMap,z=Bt&&!!g.clearcoatRoughnessMap,le=Ke&&!!g.diffuseRoughnessMap,ie=pt&&!!g.iridescenceMap,pe=pt&&!!g.iridescenceThicknessMap,Me=We&&!!g.sheenColorMap,Z=We&&!!g.sheenRoughnessMap,ee=!!g.specularMap,ge=!!g.specularColorMap,He=!!g.specularIntensityMap,C=Ze&&!!g.transmissionMap,K=Ze&&!!g.thicknessMap,re=!!g.gradientMap,ue=!!g.alphaMap,Te=g.alphaTest>0,Ce=!!g.alphaHash,Le=!!g.extensions,me=Wn;if(g.toneMapped){if(xe===null||xe.isXRRenderTarget===!0)me=e.toneMapping}let je=X?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Be={shaderID:ne,shaderType:g.type,shaderName:g.name,vertexShader:U,fragmentShader:Q,defines:g.defines,customVertexShaderID:ae,customFragmentShaderID:ce,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:he,batchingColor:he&&P._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&P.instanceColor!==null,instancingMorph:Ye&&P.morphTexture!==null,outputColorSpace:xe===null?e.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:ve,matcap:Ee,envMap:W,envMapMode:W&&B.mapping,envMapPMREM:X,envMapMaxLod:X?je.length-1:null,envMapSize:X?je[0].width:null,aoMap:J,lightMap:oe,bumpMap:de,normalMap:Pe,displacementMap:Ne,emissiveMap:Qe,normalMapObjectSpace:Pe&&g.normalMapType===Yu,normalMapTangentSpace:Pe&&g.normalMapType===Jl,packedNormalMap:Pe&&g.normalMapType===Jl&&Cx(g.normalMap.format),metalnessMap:$e,roughnessMap:lt,anisotropy:N,anisotropyMap:zt,clearcoat:Bt,clearcoatMap:A,clearcoatNormalMap:v,clearcoatRoughnessMap:z,diffuseRoughness:Ke,diffuseRoughnessMap:le,dispersion:Ct,retroreflection:ye,iridescence:pt,iridescenceMap:ie,iridescenceThicknessMap:pe,sheen:We,sheenColorMap:Me,sheenRoughnessMap:Z,specularMap:ee,specularColorMap:ge,specularIntensityMap:He,transmission:Ze,transmissionMap:C,thicknessMap:K,gradientMap:re,opaque:g.transparent===!1&&g.blending===Mr&&g.alphaToCoverage===!1,alphaMap:ue,alphaTest:Te,alphaHash:Ce,combine:g.combine,mapUv:ve&&_(g.map.channel),aoMapUv:J&&_(g.aoMap.channel),lightMapUv:oe&&_(g.lightMap.channel),bumpMapUv:de&&_(g.bumpMap.channel),normalMapUv:Pe&&_(g.normalMap.channel),displacementMapUv:Ne&&_(g.displacementMap.channel),emissiveMapUv:Qe&&_(g.emissiveMap.channel),metalnessMapUv:$e&&_(g.metalnessMap.channel),roughnessMapUv:lt&&_(g.roughnessMap.channel),anisotropyMapUv:zt&&_(g.anisotropyMap.channel),clearcoatMapUv:A&&_(g.clearcoatMap.channel),clearcoatNormalMapUv:v&&_(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&_(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&_(g.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&_(g.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&_(g.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&_(g.sheenRoughnessMap.channel),specularMapUv:ee&&_(g.specularMap.channel),specularColorMapUv:ge&&_(g.specularColorMap.channel),specularIntensityMapUv:He&&_(g.specularIntensityMap.channel),transmissionMapUv:C&&_(g.transmissionMap.channel),thicknessMapUv:K&&_(g.thicknessMap.channel),alphaMapUv:ue&&_(g.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Pe||N),vertexNormals:!!F.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(ve||ue),fog:!!O,useFog:g.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||F.attributes.normal===void 0&&Pe===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:fe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Re,morphTextureStride:_e,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter((we)=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:me,decodeVideoTexture:ve&&g.map.isVideoTexture===!0&&rt.getTransfer(g.map.colorSpace)===gt,decodeVideoTextureEmissive:Qe&&g.emissiveMap.isVideoTexture===!0&&rt.getTransfer(g.emissiveMap.colorSpace)===gt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Mt,flipSided:g.side===tn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Le&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&g.extensions.multiDraw===!0||he)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function x(g){let y=[];if(g.shaderID)y.push(g.shaderID);else y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let R in g.defines)y.push(R),y.push(g.defines[R]);if(g.isRawShaderMaterial===!1)f(y,g),p(y,g);return y.push(g.customProgramCacheKey),y.join()}function f(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapPMREM),g.push(y.envMapMaxLod),g.push(y.envMapSize),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.diffuseRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.numSunLights),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numSunLightShadows),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbeGrids),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function p(g,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);g.push(a.mask)}function b(g){let y=u[g.type],R;if(y){let D=Xn[y];R=fi.clone(D.uniforms)}else R=g.uniforms;return R}function S(g,y){let R=h.get(y);if(R!==void 0)++R.usedTimes;else R=new Ax(e,y,g,s),c.push(R),h.set(y,R);return R}function E(g){if(--g.usedTimes===0){let y=c.indexOf(g);c[y]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function T(g){o.remove(g)}function w(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:b,acquireProgram:S,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:w}}function Px(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Lx(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function Ld(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Nd(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let _=0;if(u.isInstancedMesh)_+=2;if(u.isSkinnedMesh)_+=1;return _}function o(u,_,m,x,f,p){let b=e[t];if(b===void 0)b={id:u.id,object:u,geometry:_,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:f,group:p},e[t]=b;else b.id=u.id,b.object=u,b.geometry=_,b.material=m,b.materialVariant=a(u),b.groupOrder=x,b.renderOrder=u.renderOrder,b.z=f,b.group=p;return t++,b}function l(u,_,m,x,f,p,b){if(b.reversedDepth===!0)f=-f;let S=o(u,_,m,x,f,p);if(m.transmission>0)i.push(S);else if(m.transparent===!0)s.push(S);else n.push(S)}function c(u,_,m,x,f,p){let b=o(u,_,m,x,f,p);if(m.transmission>0)i.unshift(b);else if(m.transparent===!0)s.unshift(b);else n.unshift(b)}function h(u,_){if(n.length>1)n.sort(u||Lx);if(i.length>1)i.sort(_||Ld);if(s.length>1)s.sort(_||Ld)}function d(){for(let u=t,_=e.length;u<_;u++){let m=e[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Nx(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Nd,e.set(i,[a]);else if(s>=r.length)a=new Nd,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Dx(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new De};break;case"SpotLight":n={position:new I,direction:new I,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new De,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new De,groundColor:new De};break;case"RectAreaLight":n={color:new De,position:new I,halfWidth:new I,halfHeight:new I};break}return e[t.id]=n,n}}}function Ux(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Fx=0;function Ox(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Bx(e){let t=new Dx,n=Ux(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ut,a=new ut;function o(c){let h=0,d=0,u=0,_=0,m=0,x=0,f=0,p=0,b=0,S=0,E=0,T=0,w=0,g=0,y=0,R=0;c.sort(Ox);for(let P=0,G=c.length;P<G;P++){let O=c[P],{color:F,intensity:q,distance:j}=O,B=null;if(O.shadow&&O.shadow.map)if(O.shadow.map.texture.format===qi)B=O.shadow.map.texture;else B=O.shadow.map.depthTexture||O.shadow.map.texture;if(O.isAmbientLight)h+=F.r*q,d+=F.g*q,u+=F.b*q;else if(O.isSunLight){let ne=t.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,te=n.get(O);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[m]=te,i.sunShadowMap[m]=B;let Re=Y.getViewportCount();for(let _e=0;_e<Re;_e++)i.sunShadowMatrix[x+_e]=Y.getMatrix(_e),i.sunShadowCascade[x+_e]=Y._cascadeData[_e];x+=Re,m++}i.sun[_]=ne,_++}else if(O.isDirectionalLight){let ne=t.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let Y=O.shadow,te=n.get(O);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.directionalShadow[f]=te,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=O.shadow.matrix,T++}i.directional[f]=ne,f++}else if(O.isSpotLight){let ne=t.get(O);ne.position.setFromMatrixPosition(O.matrixWorld),ne.color.copy(F).multiplyScalar(q),ne.distance=j,ne.coneCos=Math.cos(O.angle),ne.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),ne.decay=O.decay,i.spot[b]=ne;let Y=O.shadow;if(O.map){if(i.spotLightMap[y]=O.map,y++,Y.updateMatrices(O),O.castShadow)R++}if(i.spotLightMatrix[b]=Y.matrix,O.castShadow){let te=n.get(O);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,i.spotShadow[b]=te,i.spotShadowMap[b]=B,g++}b++}else if(O.isRectAreaLight){let ne=t.get(O);ne.color.copy(F).multiplyScalar(q),ne.halfWidth.set(O.width*0.5,0,0),ne.halfHeight.set(0,O.height*0.5,0),i.rectArea[S]=ne,S++}else if(O.isPointLight){let ne=t.get(O);if(ne.color.copy(O.color).multiplyScalar(O.intensity),ne.distance=O.distance,ne.decay=O.decay,O.castShadow){let Y=O.shadow,te=n.get(O);te.shadowIntensity=Y.intensity,te.shadowBias=Y.bias,te.shadowNormalBias=Y.normalBias,te.shadowRadius=Y.radius,te.shadowMapSize=Y.mapSize,te.shadowCameraNear=Y.camera.near,te.shadowCameraFar=Y.camera.far,i.pointShadow[p]=te,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=O.shadow.matrix,w++}i.point[p]=ne,p++}else if(O.isHemisphereLight){let ne=t.get(O);ne.skyColor.copy(O.color).multiplyScalar(q),ne.groundColor.copy(O.groundColor).multiplyScalar(q),i.hemi[E]=ne,E++}}if(S>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2;else i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let D=i.hash;if(D.sunLength!==_||D.directionalLength!==f||D.pointLength!==p||D.spotLength!==b||D.rectAreaLength!==S||D.hemiLength!==E||D.numSunShadows!==m||D.numDirectionalShadows!==T||D.numPointShadows!==w||D.numSpotShadows!==g||D.numSpotMaps!==y)i.sun.length=_,i.directional.length=f,i.spot.length=b,i.rectArea.length=S,i.point.length=p,i.hemi.length=E,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+y-R,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=R,D.sunLength=_,D.directionalLength=f,D.pointLength=p,D.spotLength=b,D.rectAreaLength=S,D.hemiLength=E,D.numSunShadows=m,D.numDirectionalShadows=T,D.numPointShadows=w,D.numSpotShadows=g,D.numSpotMaps=y,i.version=Fx++}function l(c,h){let d=0,u=0,_=0,m=0,x=0,f=0,p=h.matrixWorldInverse;for(let b=0,S=c.length;b<S;b++){let E=c[b];if(E.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),d++}else if(E.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(E.isSpotLight){let T=i.spot[m];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),m++}else if(E.isRectAreaLight){let T=i.rectArea[x];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),a.identity(),r.copy(E.matrixWorld),r.premultiply(p),a.extractRotation(r),T.halfWidth.set(E.width*0.5,0,0),T.halfHeight.set(0,E.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(E.isPointLight){let T=i.point[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(p),_++}else if(E.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(p),f++}}}return{setup:o,setupView:l,state:i}}function Dd(e){let t=new Bx(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function zx(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new Dd(e),t.set(s,[o]);else if(r>=a.length)o=new Dd(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Hx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,kx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Wx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Ud=new ut,Xr=new I,Fc=new I;function Vx(e,t,n){let i=new zi,s=new se,r=new se,a=new vt,o=new xc,l=new vc,c={},h=n.maxTextureSize,d={[Is]:tn,[tn]:Is,[Mt]:Mt},u=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Hx,fragmentShader:Gx}),_=u.clone();_.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new wt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let x=new at(m,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gi;let p=this.type;this.render=function(w,g,y){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(w.length===0)return;if(this.type===au)Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Gi;let R=e.getRenderTarget(),D=e.getActiveCubeFace(),P=e.getActiveMipmapLevel(),G=e.state;if(G.setBlending(si),G.buffers.depth.getReversed()===!0)G.buffers.color.setClear(0,0,0,0);else G.buffers.color.setClear(1,1,1,1);G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=p!==this.type;if(O)g.traverse(function(F){if(F.material)if(Array.isArray(F.material))F.material.forEach((q)=>q.needsUpdate=!0);else F.material.needsUpdate=!0});for(let F=0,q=w.length;F<q;F++){let j=w[F],B=j.shadow;if(B===void 0){Ve("WebGLShadowMap:",j,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let ne=B.getFrameExtents();if(s.multiply(ne),r.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,B.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,B.mapSize.y=r.y}let Y=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||O===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===Cs){if(j.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ft(s.x,s.y,{format:qi,type:Xt,minFilter:_n,magFilter:_n,generateMipmaps:!1}),B.map.texture.name=j.name+".shadowMap",B.map.depthTexture=new wi(s.x,s.y,xn),B.map.depthTexture.name=j.name+".shadowMapDepth",B.map.depthTexture.format=Xi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}else{if(j.isPointLight)B.map=new vo(s.x),B.map.depthTexture=new io(s.x,bi);else B.map=new Ft(s.x,s.y),B.map.depthTexture=new wi(s.x,s.y,bi);if(B.map.depthTexture.name=j.name+".shadowMap",B.map.depthTexture.format=Xi,this.type===Gi)B.map.depthTexture.compareFunction=Y?jl:Ql,B.map.depthTexture.minFilter=_n,B.map.depthTexture.magFilter=_n;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=un,B.map.depthTexture.magFilter=un}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let te=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(j.isPointLight!==!0)B.updateMatrices(j,y);let Re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let _e=0;_e<te;_e++){let U=B.getCamera(_e);if(j.isPointLight){let{camera:Q,matrix:ae}=B,ce=j.distance||Q.far;if(ce!==Q.far)Q.far=ce,Q.updateProjectionMatrix();Xr.setFromMatrixPosition(j.matrixWorld),Q.position.copy(Xr),Fc.copy(Q.position),Fc.add(kx[_e]),Q.up.copy(Wx[_e]),Q.lookAt(Fc),Q.updateMatrixWorld(),ae.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Ud.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Ud,Q.coordinateSystem,Q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,_e),e.clear();else{if(_e===0)e.setRenderTarget(B.map),e.clear();let Q=B.getViewport(_e);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),G.viewport(a)}i=B.getFrustum(_e),E(g,y,U,j,Re,this.type)}if(B.isPointLightShadow!==!0&&this.type===Cs)b(B,y);B.needsUpdate=!1}p=this.type,f.needsUpdate=!1,e.setRenderTarget(R,D,P)};function b(w,g){let y=t.update(x);if(u.defines.VSM_SAMPLES!==w.blurSamples)u.defines.VSM_SAMPLES=w.blurSamples,_.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,_.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new Ft(s.x,s.y,{format:qi,type:Xt});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(g,null,y,u,x,null),_.uniforms.shadow_pass.value=w.mapPass.texture,_.uniforms.resolution.value.set(w.map.width,w.map.height),_.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(g,null,y,_,x,null)}function S(w,g,y,R){let D=null,P=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)D=P;else if(D=y.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let G=D.uuid,O=g.uuid,F=c[G];if(F===void 0)F={},c[G]=F;let q=F[O];if(q===void 0)q=D.clone(),F[O]=q,g.addEventListener("dispose",T);D=q}if(D.visible=g.visible,D.wireframe=g.wireframe,R===Cs)D.side=g.shadowSide!==null?g.shadowSide:g.side;else D.side=g.shadowSide!==null?g.shadowSide:d[g.side];if(D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?0.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,y.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let G=e.properties.get(D);G.light=y}return D}function E(w,g,y,R,D,P){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&P===Cs)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let F=t.update(w),q=w.material;if(Array.isArray(q)){let j=F.groups;for(let B=0,ne=j.length;B<ne;B++){let Y=j[B],te=q[Y.materialIndex];if(te&&te.visible){let Re=S(w,te,R,P);w.onBeforeShadow(e,w,g,y,F,Re,Y),e.renderBufferDirect(y,null,F,Re,w,Y),w.onAfterShadow(e,w,g,y,F,Re,Y)}}}else if(q.visible){let j=S(w,q,R,P);w.onBeforeShadow(e,w,g,y,F,j,null),e.renderBufferDirect(y,null,F,j,w,null),w.onAfterShadow(e,w,g,y,F,j,null)}}}let O=w.children;for(let F=0,q=O.length;F<q;F++)E(O[F],g,y,R,D,P)}function T(w){w.target.removeEventListener("dispose",T);for(let y in c){let R=c[y],D=w.target.uuid;if(D in R)R[D].dispose(),delete R[D]}}}function Xx(e,t){function n(){let C=!1,K=new vt,re=null,ue=new vt(0,0,0,0);return{setMask:function(Te){if(re!==Te&&!C)e.colorMask(Te,Te,Te,Te),re=Te},setLocked:function(Te){C=Te},setClear:function(Te,Ce,Le,me,je){if(je===!0)Te*=me,Ce*=me,Le*=me;if(K.set(Te,Ce,Le,me),ue.equals(K)===!1)e.clearColor(Te,Ce,Le,me),ue.copy(K)},reset:function(){C=!1,re=null,ue.set(-1,0,0,0)}}}function i(){let C=!1,K=!1,re=null,ue=null,Te=null;return{setReversed:function(Ce){if(K!==Ce){let Le=t.get("EXT_clip_control");if(Ce)Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT);else Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);K=Ce;let me=Te;Te=null,this.setClear(me)}},getReversed:function(){return K},setTest:function(Ce){if(Ce)fe(e.DEPTH_TEST);else Ye(e.DEPTH_TEST)},setMask:function(Ce){if(re!==Ce&&!C)e.depthMask(Ce),re=Ce},setFunc:function(Ce){if(K)Ce=nd[Ce];if(ue!==Ce){switch(Ce){case Au:e.depthFunc(e.NEVER);break;case Ru:e.depthFunc(e.ALWAYS);break;case Cu:e.depthFunc(e.LESS);break;case ul:e.depthFunc(e.LEQUAL);break;case Iu:e.depthFunc(e.EQUAL);break;case Pu:e.depthFunc(e.GEQUAL);break;case Lu:e.depthFunc(e.GREATER);break;case Nu:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}ue=Ce}},setLocked:function(Ce){C=Ce},setClear:function(Ce){if(Te!==Ce){if(Te=Ce,K)Ce=1-Ce;e.clearDepth(Ce)}},reset:function(){C=!1,re=null,ue=null,Te=null,K=!1}}}function s(){let C=!1,K=null,re=null,ue=null,Te=null,Ce=null,Le=null,me=null,je=null;return{setTest:function(Be){if(!C)if(Be)fe(e.STENCIL_TEST);else Ye(e.STENCIL_TEST)},setMask:function(Be){if(K!==Be&&!C)e.stencilMask(Be),K=Be},setFunc:function(Be,we,nt){if(re!==Be||ue!==we||Te!==nt)e.stencilFunc(Be,we,nt),re=Be,ue=we,Te=nt},setOp:function(Be,we,nt){if(Ce!==Be||Le!==we||me!==nt)e.stencilOp(Be,we,nt),Ce=Be,Le=we,me=nt},setLocked:function(Be){C=Be},setClear:function(Be){if(je!==Be)e.clearStencil(Be),je=Be},reset:function(){C=!1,K=null,re=null,ue=null,Te=null,Ce=null,Le=null,me=null,je=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},_=new WeakMap,m=[],x=null,f=!1,p=null,b=null,S=null,E=null,T=null,w=null,g=null,y=new De(0,0,0),R=0,D=!1,P=null,G=null,O=null,F=null,q=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,ne=0,Y=e.getParameter(e.VERSION);if(Y.indexOf("WebGL")!==-1)ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=ne>=1;else if(Y.indexOf("OpenGL ES")!==-1)ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=ne>=2;let te=null,Re={},_e=e.getParameter(e.SCISSOR_BOX),U=e.getParameter(e.VIEWPORT),Q=new vt().fromArray(_e),ae=new vt().fromArray(U);function ce(C,K,re,ue){let Te=new Uint8Array(4),Ce=e.createTexture();e.bindTexture(C,Ce),e.texParameteri(C,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(C,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<re;Le++)if(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)e.texImage3D(K,0,e.RGBA,1,1,ue,0,e.RGBA,e.UNSIGNED_BYTE,Te);else e.texImage2D(K+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return Ce}let xe={};xe[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),xe[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),xe[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(e.DEPTH_TEST),a.setFunc(ul),Pe(!1),Ne(ll),fe(e.CULL_FACE),oe(si);function fe(C){if(h[C]!==!0)e.enable(C),h[C]=!0}function Ye(C){if(h[C]!==!1)e.disable(C),h[C]=!1}function he(C,K){if(C===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===K&&u[e.READ_FRAMEBUFFER]===K)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,K),u[e.DRAW_FRAMEBUFFER]=K,u[e.READ_FRAMEBUFFER]=K,!0}if(u[C]===K)return!1;return e.bindFramebuffer(C,K),u[C]=K,!0}function ve(C){if(C===e.FRAMEBUFFER)C=e.DRAW_FRAMEBUFFER;return u[C]||null}function Ee(C,K){let re=m,ue=!1;if(C){if(re=_.get(K),re===void 0)re=[],_.set(K,re);let Te=C.textures;if(re.length!==Te.length||re[0]!==e.COLOR_ATTACHMENT0){for(let Ce=0,Le=Te.length;Ce<Le;Ce++)re[Ce]=e.COLOR_ATTACHMENT0+Ce;re.length=Te.length,ue=!0}}else if(re[0]!==e.BACK)re[0]=e.BACK,ue=!0;if(ue)e.drawBuffers(re)}function W(C){if(x!==C)return e.useProgram(C),x=C,!0;return!1}let X={[Ps]:e.FUNC_ADD,[lu]:e.FUNC_SUBTRACT,[cu]:e.FUNC_REVERSE_SUBTRACT};X[hu]=e.MIN,X[uu]=e.MAX;let J={[du]:e.ZERO,[fu]:e.ONE,[pu]:e.SRC_COLOR,[gu]:e.SRC_ALPHA,[Su]:e.SRC_ALPHA_SATURATE,[yu]:e.DST_COLOR,[xu]:e.DST_ALPHA,[mu]:e.ONE_MINUS_SRC_COLOR,[_u]:e.ONE_MINUS_SRC_ALPHA,[Mu]:e.ONE_MINUS_DST_COLOR,[vu]:e.ONE_MINUS_DST_ALPHA,[bu]:e.CONSTANT_COLOR,[Eu]:e.ONE_MINUS_CONSTANT_COLOR,[Tu]:e.CONSTANT_ALPHA,[wu]:e.ONE_MINUS_CONSTANT_ALPHA};function oe(C,K,re,ue,Te,Ce,Le,me,je,Be){if(C===si){if(f===!0)Ye(e.BLEND),f=!1;return}if(f===!1)fe(e.BLEND),f=!0;if(C!==ou){if(C!==p||Be!==D){if(b!==Ps||T!==Ps)e.blendEquation(e.FUNC_ADD),b=Ps,T=Ps;if(Be)switch(C){case Mr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Zt:e.blendFunc(e.ONE,e.ONE);break;case cl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case hl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ke("WebGLState: Invalid blending: ",C);break}else switch(C){case Mr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Zt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case cl:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",C);break}S=null,E=null,w=null,g=null,y.set(0,0,0),R=0,p=C,D=Be}return}if(Te=Te||K,Ce=Ce||re,Le=Le||ue,K!==b||Te!==T)e.blendEquationSeparate(X[K],X[Te]),b=K,T=Te;if(re!==S||ue!==E||Ce!==w||Le!==g)e.blendFuncSeparate(J[re],J[ue],J[Ce],J[Le]),S=re,E=ue,w=Ce,g=Le;if(me.equals(y)===!1||je!==R)e.blendColor(me.r,me.g,me.b,je),y.copy(me),R=je;p=C,D=!1}function de(C,K){C.side===Mt?Ye(e.CULL_FACE):fe(e.CULL_FACE);let re=C.side===tn;if(K)re=!re;Pe(re),C.blending===Mr&&C.transparent===!1?oe(si):oe(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ue=C.stencilWrite;if(o.setTest(ue),ue)o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass);$e(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?fe(e.SAMPLE_ALPHA_TO_COVERAGE):Ye(e.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(C){if(P!==C){if(C)e.frontFace(e.CW);else e.frontFace(e.CCW);P=C}}function Ne(C){if(C!==su){if(fe(e.CULL_FACE),C!==G)if(C===ll)e.cullFace(e.BACK);else if(C===ru)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Ye(e.CULL_FACE);G=C}function Qe(C){if(C!==O){if(B)e.lineWidth(C);O=C}}function $e(C,K,re){if(C){if(fe(e.POLYGON_OFFSET_FILL),F!==K||q!==re){if(F=K,q=re,a.getReversed())K=-K,re=-re;e.polygonOffset(K,re)}}else Ye(e.POLYGON_OFFSET_FILL)}function lt(C){if(C)fe(e.SCISSOR_TEST);else Ye(e.SCISSOR_TEST)}function N(C){if(C===void 0)C=e.TEXTURE0+j-1;if(te!==C)e.activeTexture(C),te=C}function Bt(C,K,re){if(re===void 0)if(te===null)re=e.TEXTURE0+j-1;else re=te;let ue=Re[re];if(ue===void 0)ue={type:void 0,texture:void 0},Re[re]=ue;if(ue.type!==C||ue.texture!==K){if(te!==re)e.activeTexture(re),te=re;e.bindTexture(C,K||xe[C]),ue.type=C,ue.texture=K}}function Ke(){let C=Re[te];if(C!==void 0&&C.type!==void 0)e.bindTexture(C.type,null),C.type=void 0,C.texture=void 0}function Ct(){try{e.compressedTexImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function ye(){try{e.compressedTexImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function pt(){try{e.texSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function We(){try{e.texSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function Ze(){try{e.compressedTexSubImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function A(){try{e.texStorage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function v(){try{e.texStorage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function z(){try{e.texImage2D(...arguments)}catch(C){ke("WebGLState:",C)}}function le(){try{e.texImage3D(...arguments)}catch(C){ke("WebGLState:",C)}}function ie(C){if(d[C]!==void 0)return d[C];else return e.getParameter(C)}function pe(C,K){if(d[C]!==K)e.pixelStorei(C,K),d[C]=K}function Me(C){if(Q.equals(C)===!1)e.scissor(C.x,C.y,C.z,C.w),Q.copy(C)}function Z(C){if(ae.equals(C)===!1)e.viewport(C.x,C.y,C.z,C.w),ae.copy(C)}function ee(C,K){let re=c.get(K);if(re===void 0)re=new WeakMap,c.set(K,re);let ue=re.get(C);if(ue===void 0)ue=e.getUniformBlockIndex(K,C.name),e.uniformBlockBinding(K,ue,ue),re.set(C,ue)}function ge(C,K,re){let Te=c.get(K).get(C);if(l[Te]!==re)e.bindBufferBase(e.UNIFORM_BUFFER,Te,re),l[Te]=re}function He(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},te=null,Re={},u={},l={},_=new WeakMap,m=[],x=null,f=!1,p=null,b=null,S=null,E=null,T=null,w=null,g=null,y=new De(0,0,0),R=0,D=!1,P=null,G=null,O=null,F=null,q=null,Q.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ye,bindFramebuffer:he,getBoundFramebuffer:ve,drawBuffers:Ee,useProgram:W,setBlending:oe,setMaterial:de,setFlipSided:Pe,setCullFace:Ne,setLineWidth:Qe,setPolygonOffset:$e,setScissorTest:lt,activeTexture:N,bindTexture:Bt,unbindTexture:Ke,compressedTexImage2D:Ct,compressedTexImage3D:ye,texImage2D:z,texImage3D:le,pixelStorei:pe,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:ge,texStorage2D:A,texStorage3D:v,texSubImage2D:pt,texSubImage3D:We,compressedTexSubImage2D:Ze,compressedTexSubImage3D:zt,scissor:Me,viewport:Z,reset:He}}function qx(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,h=new WeakMap,d=new Set,u,_=new WeakMap,m=new Set,x=new FinalizationRegistry((A)=>m.delete(A)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(A){}function p(A,v){return f?new OffscreenCanvas(A,v):mr("canvas")}function b(A,v,z){let le=1,ie=zt(A);if(ie.width>z||ie.height>z)le=z/Math.max(ie.width,ie.height);if(le<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let pe=Math.floor(le*ie.width),Me=Math.floor(le*ie.height);if(u===void 0)u=p(pe,Me);let Z=v?p(pe,Me):u;return Z.width=pe,Z.height=Me,Z.getContext("2d").drawImage(A,0,0,pe,Me),Ve("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+pe+"x"+Me+")."),Z}else{if("data"in A)Ve("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return A}return A}function S(A){if(A.type===xn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return A.generateMipmaps}function E(A){e.generateMipmap(A)}function T(A){if(A.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(A.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(A,v,z,le,ie,pe=!1){if(A!==null){if(e[A]!==void 0)return e[A];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Me;if(le){if(Me=t.get("EXT_texture_norm16"),!Me)Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Z=v;if(v===e.RED){if(z===e.FLOAT)Z=e.R32F;if(z===e.HALF_FLOAT)Z=e.R16F;if(z===e.UNSIGNED_BYTE)Z=e.R8;if(z===e.UNSIGNED_SHORT&&Me)Z=Me.R16_EXT;if(z===e.SHORT&&Me)Z=Me.R16_SNORM_EXT}if(v===e.RED_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.R8UI;if(z===e.UNSIGNED_SHORT)Z=e.R16UI;if(z===e.UNSIGNED_INT)Z=e.R32UI;if(z===e.BYTE)Z=e.R8I;if(z===e.SHORT)Z=e.R16I;if(z===e.INT)Z=e.R32I}if(v===e.RG){if(z===e.FLOAT)Z=e.RG32F;if(z===e.HALF_FLOAT)Z=e.RG16F;if(z===e.UNSIGNED_BYTE)Z=e.RG8;if(z===e.UNSIGNED_SHORT&&Me)Z=Me.RG16_EXT;if(z===e.SHORT&&Me)Z=Me.RG16_SNORM_EXT}if(v===e.RG_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RG8UI;if(z===e.UNSIGNED_SHORT)Z=e.RG16UI;if(z===e.UNSIGNED_INT)Z=e.RG32UI;if(z===e.BYTE)Z=e.RG8I;if(z===e.SHORT)Z=e.RG16I;if(z===e.INT)Z=e.RG32I}if(v===e.RGB_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RGB8UI;if(z===e.UNSIGNED_SHORT)Z=e.RGB16UI;if(z===e.UNSIGNED_INT)Z=e.RGB32UI;if(z===e.BYTE)Z=e.RGB8I;if(z===e.SHORT)Z=e.RGB16I;if(z===e.INT)Z=e.RGB32I}if(v===e.RGBA_INTEGER){if(z===e.UNSIGNED_BYTE)Z=e.RGBA8UI;if(z===e.UNSIGNED_SHORT)Z=e.RGBA16UI;if(z===e.UNSIGNED_INT)Z=e.RGBA32UI;if(z===e.BYTE)Z=e.RGBA8I;if(z===e.SHORT)Z=e.RGBA16I;if(z===e.INT)Z=e.RGBA32I}if(v===e.RGB){if(z===e.UNSIGNED_SHORT&&Me)Z=Me.RGB16_EXT;if(z===e.SHORT&&Me)Z=Me.RGB16_SNORM_EXT;if(z===e.UNSIGNED_INT_5_9_9_9_REV)Z=e.RGB9_E5;if(z===e.UNSIGNED_INT_10F_11F_11F_REV)Z=e.R11F_G11F_B10F}if(v===e.RGBA){let ee=pe?Kl:rt.getTransfer(ie);if(z===e.FLOAT)Z=e.RGBA32F;if(z===e.HALF_FLOAT)Z=e.RGBA16F;if(z===e.UNSIGNED_BYTE)Z=ee===gt?e.SRGB8_ALPHA8:e.RGBA8;if(z===e.UNSIGNED_SHORT&&Me)Z=Me.RGBA16_EXT;if(z===e.SHORT&&Me)Z=Me.RGBA16_SNORM_EXT;if(z===e.UNSIGNED_SHORT_4_4_4_4)Z=e.RGBA4;if(z===e.UNSIGNED_SHORT_5_5_5_1)Z=e.RGB5_A1}if(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)t.get("EXT_color_buffer_float");return Z}function g(A,v){let z;if(A){if(v===null||v===bi||v===Vi)z=e.DEPTH24_STENCIL8;else if(v===xn)z=e.DEPTH32F_STENCIL8;else if(v===Ir)z=e.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(v===null||v===bi||v===Vi)z=e.DEPTH_COMPONENT24;else if(v===xn)z=e.DEPTH_COMPONENT32F;else if(v===Ir)z=e.DEPTH_COMPONENT16;return z}function y(A,v){if(S(A)===!0||A.isFramebufferTexture&&A.minFilter!==un&&A.minFilter!==_n)return Math.log2(Math.max(v.width,v.height))+1;else if(A.mipmaps.length>0)return A.mipmaps.length;else if(A.isCompressedTexture&&Array.isArray(A.image))return v.mipmaps.length;else return 1}function R(A){let v=new WeakRef(A);i.get(A).__ref=v,m.add(v),x.register(A,v,v)}function D(A){let v=i.get(A).__ref;if(v===void 0)return;m.delete(v),x.unregister(v)}function P(A){O(A.target)}function G(A){F(A.target)}function O(A){if(A.removeEventListener("dispose",P),D(A),j(A),A.isVideoTexture)h.delete(A);if(A.isHTMLTexture)d.delete(A)}function F(A){A.removeEventListener("dispose",G),D(A),ne(A)}function q(){for(let A of m){let v=A.deref();if(v===void 0)continue;if(v.isRenderTarget===!0)F(v);else O(v)}m.clear(),d.clear()}function j(A){let v=i.get(A);if(v.__webglInit===void 0)return;let z=A.source,le=_.get(z);if(le){let ie=le[v.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)B(A);if(Object.keys(le).length===0)_.delete(z)}i.remove(A)}function B(A){let v=i.get(A);e.deleteTexture(v.__webglTexture);let z=A.source,le=_.get(z);delete le[v.__cacheKey],a.memory.textures--}function ne(A){let v=i.get(A);if(v.__depthDisposeCallback)v.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A)O(z);if(A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(v.__webglFramebuffer[ie]))for(let pe=0;pe<v.__webglFramebuffer[ie].length;pe++)e.deleteFramebuffer(v.__webglFramebuffer[ie][pe]);else e.deleteFramebuffer(v.__webglFramebuffer[ie]);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer[ie])}else{if(Array.isArray(v.__webglFramebuffer))for(let ie=0;ie<v.__webglFramebuffer.length;ie++)e.deleteFramebuffer(v.__webglFramebuffer[ie]);else e.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer)e.deleteRenderbuffer(v.__webglDepthbuffer);if(v.__webglMultisampledFramebuffer)e.deleteFramebuffer(v.__webglMultisampledFramebuffer);if(v.__webglColorRenderbuffer){for(let ie=0;ie<v.__webglColorRenderbuffer.length;ie++)if(v.__webglColorRenderbuffer[ie])e.deleteRenderbuffer(v.__webglColorRenderbuffer[ie])}if(v.__webglDepthRenderbuffer)e.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let le=A.textures;for(let ie=0,pe=le.length;ie<pe;ie++){let Me=i.get(le[ie]);if(Me.__webglTexture)e.deleteTexture(Me.__webglTexture),a.memory.textures--;i.remove(le[ie])}i.remove(A)}let Y=0;function te(){Y=0}function Re(){return Y}function _e(A){Y=A}function U(){let A=Y;if(A>=s.maxTextures)Ve("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures);return Y+=1,A}function Q(A){let v=[];return v.push(A.wrapS),v.push(A.wrapT),v.push(A.wrapR||0),v.push(A.magFilter),v.push(A.minFilter),v.push(A.anisotropy),v.push(A.internalFormat),v.push(A.format),v.push(A.type),v.push(A.generateMipmaps),v.push(A.mipmapsAutoUpdate),v.push(A.premultiplyAlpha),v.push(A.flipY),v.push(A.unpackAlignment),v.push(A.colorSpace),v.join()}function ae(A,v){let z=i.get(A);if(A.isVideoTexture)We(A);if(A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let le=A.image;if(le===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{oe(z,A,v);return}}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+v)}function ce(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){oe(z,A,v);return}else if(A.isExternalTexture)z.__webglTexture=A.sourceTexture?A.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+v)}function xe(A,v){let z=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){oe(z,A,v);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+v)}function fe(A,v){let z=i.get(A);if(A.version>0&&z.__version!==A.version){de(z,A,v);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+v)}let Ye={[Ou]:e.REPEAT,[Ha]:e.CLAMP_TO_EDGE,[Bu]:e.MIRRORED_REPEAT},he={[un]:e.NEAREST,[Ga]:e.NEAREST_MIPMAP_NEAREST,[dl]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[zu]:e.LINEAR_MIPMAP_NEAREST,[Ls]:e.LINEAR_MIPMAP_LINEAR},ve={[Zu]:e.NEVER,[ec]:e.ALWAYS,[Ju]:e.LESS,[Ql]:e.LEQUAL,[$u]:e.EQUAL,[jl]:e.GEQUAL,[Ku]:e.GREATER,[Qu]:e.NOTEQUAL};function Ee(A,v){let{magFilter:z,minFilter:le}=v;if(v.type===xn&&v.format!==Xi&&v.format!==ai&&t.has("OES_texture_float_linear")===!1){if(z!==un||le!==un&&le!==Ga)gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");z=un,le=le!==un&&le!==_n&&v.mipmaps.length>0?Ga:un}if(e.texParameteri(A,e.TEXTURE_WRAP_S,Ye[v.wrapS]),e.texParameteri(A,e.TEXTURE_WRAP_T,Ye[v.wrapT]),A===e.TEXTURE_3D||A===e.TEXTURE_2D_ARRAY)e.texParameteri(A,e.TEXTURE_WRAP_R,Ye[v.wrapR]);if(e.texParameteri(A,e.TEXTURE_MAG_FILTER,he[z]),e.texParameteri(A,e.TEXTURE_MIN_FILTER,he[le]),v.compareFunction)e.texParameteri(A,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(A,e.TEXTURE_COMPARE_FUNC,ve[v.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===un)return;if(v.minFilter!==dl&&v.minFilter!==Ls)return;if(v.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(A,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function W(A,v){let z=!1;if(A.__webglInit===void 0)A.__webglInit=!0,v.addEventListener("dispose",P),R(v);let le=v.source,ie=_.get(le);if(ie===void 0)ie={},_.set(le,ie);let pe=Q(v);if(pe!==A.__cacheKey){if(ie[pe]===void 0)ie[pe]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0;ie[pe].usedTimes++;let Me=ie[A.__cacheKey];if(Me!==void 0){if(ie[A.__cacheKey].usedTimes--,Me.usedTimes===0)B(v)}A.__cacheKey=pe,A.__webglTexture=ie[pe].texture}return z}function X(A,v,z){return Math.floor(Math.floor(A/z)/v)}function J(A,v,z,le){let pe=A.updateRanges;if(pe.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,v.width,v.height,z,le,v.data);else{pe.sort((He,C)=>He.start-C.start);let Me=0;for(let He=1;He<pe.length;He++){let C=pe[Me],K=pe[He],re=C.start+C.count,ue=X(K.start,v.width,4),Te=X(C.start,v.width,4);if(K.start<=re+1&&ue===Te&&X(K.start+K.count-1,v.width,4)===ue)C.count=Math.max(C.count,K.start+K.count-C.start);else++Me,pe[Me]=K}pe.length=Me+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),ee=n.getParameter(e.UNPACK_SKIP_PIXELS),ge=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,v.width);for(let He=0,C=pe.length;He<C;He++){let K=pe[He],re=Math.floor(K.start/4),ue=Math.ceil(K.count/4),Te=re%v.width,Ce=Math.floor(re/v.width),Le=ue,me=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ce),n.texSubImage2D(e.TEXTURE_2D,0,Te,Ce,Le,1,z,le,v.data)}A.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(e.UNPACK_SKIP_ROWS,ge)}}function oe(A,v,z){let le=e.TEXTURE_2D;if(v.isDataArrayTexture||v.isCompressedArrayTexture)le=e.TEXTURE_2D_ARRAY;if(v.isData3DTexture)le=e.TEXTURE_3D;let ie=W(A,v),pe=v.source;n.bindTexture(le,A.__webglTexture,e.TEXTURE0+z);let Me=i.get(pe);if(pe.version!==Me.__version||ie===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let me=rt.getPrimaries(rt.workingColorSpace),je=v.colorSpace===Yi?null:rt.getPrimaries(v.colorSpace),Be=v.colorSpace===Yi||me===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment);let ee=b(v.image,!1,s.maxTextureSize);ee=Ze(v,ee);let ge=r.convert(v.format,v.colorSpace),He=r.convert(v.type),C=w(v.internalFormat,ge,He,v.normalized,v.colorSpace,v.isVideoTexture);Ee(le,v);let K,re=v.mipmaps,ue=v.isVideoTexture!==!0,Te=Me.__version===void 0||ie===!0,Ce=pe.dataReady,Le=y(v,ee);if(v.isDepthTexture){if(C=g(v.format===ai,v.type),Te)if(ue)n.texStorage2D(e.TEXTURE_2D,1,C,ee.width,ee.height);else n.texImage2D(e.TEXTURE_2D,0,C,ee.width,ee.height,0,ge,He,null)}else if(v.isDataTexture)if(re.length>0){if(ue&&Te)n.texStorage2D(e.TEXTURE_2D,Le,C,re[0].width,re[0].height);for(let me=0,je=re.length;me<je;me++)if(K=re[me],ue){if(Ce)n.texSubImage2D(e.TEXTURE_2D,me,0,0,K.width,K.height,ge,He,K.data)}else n.texImage2D(e.TEXTURE_2D,me,C,K.width,K.height,0,ge,He,K.data);v.generateMipmaps=!1}else if(ue){if(Te)n.texStorage2D(e.TEXTURE_2D,Le,C,ee.width,ee.height);if(Ce)J(v,ee,ge,He)}else n.texImage2D(e.TEXTURE_2D,0,C,ee.width,ee.height,0,ge,He,ee.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){if(ue&&Te)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,C,re[0].width,re[0].height,ee.depth);for(let me=0,je=re.length;me<je;me++)if(K=re[me],v.format!==ri)if(ge!==null)if(ue){if(Ce)if(v.layerUpdates.size>0){let Be=Dc(K.width,K.height,v.format,v.type);for(let we of v.layerUpdates){let nt=K.data.subarray(we*Be/K.data.BYTES_PER_ELEMENT,(we+1)*Be/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,we,K.width,K.height,1,ge,nt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,K.width,K.height,ee.depth,ge,K.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,me,C,K.width,K.height,ee.depth,0,K.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Ce)n.texSubImage3D(e.TEXTURE_2D_ARRAY,me,0,0,0,K.width,K.height,ee.depth,ge,He,K.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,me,C,K.width,K.height,ee.depth,0,ge,He,K.data);if(v.layerUpdates.size>0)v.clearLayerUpdates()}else{if(ue&&Te)n.texStorage2D(e.TEXTURE_2D,Le,C,re[0].width,re[0].height);for(let me=0,je=re.length;me<je;me++)if(K=re[me],v.format!==ri)if(ge!==null)if(ue){if(Ce)n.compressedTexSubImage2D(e.TEXTURE_2D,me,0,0,K.width,K.height,ge,K.data)}else n.compressedTexImage2D(e.TEXTURE_2D,me,C,K.width,K.height,0,K.data);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ue){if(Ce)n.texSubImage2D(e.TEXTURE_2D,me,0,0,K.width,K.height,ge,He,K.data)}else n.texImage2D(e.TEXTURE_2D,me,C,K.width,K.height,0,ge,He,K.data)}else if(v.isDataArrayTexture)if(ue){if(Te)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,C,ee.width,ee.height,ee.depth);if(Ce)if(v.layerUpdates.size>0){let me=Dc(ee.width,ee.height,v.format,v.type);for(let je of v.layerUpdates){let Be=ee.data.subarray(je*me/ee.data.BYTES_PER_ELEMENT,(je+1)*me/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,je,ee.width,ee.height,1,ge,He,Be)}v.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,ge,He,ee.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,C,ee.width,ee.height,ee.depth,0,ge,He,ee.data);else if(v.isData3DTexture)if(ue){if(Te)n.texStorage3D(e.TEXTURE_3D,Le,C,ee.width,ee.height,ee.depth);if(Ce)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,ge,He,ee.data)}else n.texImage3D(e.TEXTURE_3D,0,C,ee.width,ee.height,ee.depth,0,ge,He,ee.data);else if(v.isFramebufferTexture){if(Te)if(ue)n.texStorage2D(e.TEXTURE_2D,Le,C,ee.width,ee.height);else{let me=ee.width,je=ee.height;for(let Be=0;Be<Le;Be++)n.texImage2D(e.TEXTURE_2D,Be,C,me,je,0,ge,He,null),me>>=1,je>>=1}}else if(v.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let me=e.canvas;if(me.getAttribute("content")!=="drawable")me.setAttribute("content","drawable");if(!ee.hasAttribute("drawable"))ee.setAttribute("drawable","");if(ee.parentNode!==me){me.appendChild(ee),d.add(v),me.onpaint=(nt)=>{let Dt=nt.changedElements;for(let pn of d)if(Dt.includes(pn.image))pn.needsUpdate=!0},me.requestPaint();return}let je;try{je=me.getElementImageDefaultSize(ee)}catch(nt){if(nt.name!=="InvalidStateError")throw nt;me.requestPaint();return}let Be=Math.ceil(je.width),we=Math.ceil(je.height);if(Be===0||we===0)return;if(Te||A.__width!==Be||A.__height!==we)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Be,we,0,e.RGBA,e.UNSIGNED_BYTE,null),A.__width=Be,A.__height=we;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,ee,{width:Be,height:we}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(ue&&Te){let me=zt(re[0]);n.texStorage2D(e.TEXTURE_2D,Le,C,me.width,me.height)}for(let me=0,je=re.length;me<je;me++)if(K=re[me],ue){if(Ce)n.texSubImage2D(e.TEXTURE_2D,me,0,0,ge,He,K)}else n.texImage2D(e.TEXTURE_2D,me,C,ge,He,K);v.generateMipmaps=!1}else if(ue){if(Te){let me=zt(ee);n.texStorage2D(e.TEXTURE_2D,Le,C,me.width,me.height)}if(Ce)n.texSubImage2D(e.TEXTURE_2D,0,0,0,ge,He,ee)}else n.texImage2D(e.TEXTURE_2D,0,C,ge,He,ee);if(S(v)&&v.mipmapsAutoUpdate===!0)E(le);if(Me.__version=pe.version,v.onUpdate)v.onUpdate(v)}A.__version=v.version}function de(A,v,z){if(v.image.length!==6)return;let le=W(A,v),ie=v.source;n.bindTexture(e.TEXTURE_CUBE_MAP,A.__webglTexture,e.TEXTURE0+z);let pe=i.get(ie);if(ie.version!==pe.__version||le===!0){n.activeTexture(e.TEXTURE0+z);let Me=rt.getPrimaries(rt.workingColorSpace),Z=v.colorSpace===Yi?null:rt.getPrimaries(v.colorSpace),ee=v.colorSpace===Yi||Me===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let ge=v.isCompressedTexture||v.image[0].isCompressedTexture,He=v.image[0]&&v.image[0].isDataTexture,C=[];for(let we=0;we<6;we++){if(!ge&&!He)C[we]=b(v.image[we],!0,s.maxCubemapSize);else C[we]=He?v.image[we].image:v.image[we];C[we]=Ze(v,C[we])}let K=C[0],re=r.convert(v.format,v.colorSpace),ue=r.convert(v.type),Te=w(v.internalFormat,re,ue,v.normalized,v.colorSpace),Ce=v.isVideoTexture!==!0,Le=pe.__version===void 0||le===!0,me=ie.dataReady,je=y(v,K);Ee(e.TEXTURE_CUBE_MAP,v);let Be;if(v.isDepthTexture){if(Te=g(v.format===ai,v.type),Le)if(Ce)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Te,K.width,K.height);else for(let we=0;we<6;we++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,K.width,K.height,0,re,ue,null)}else if(ge){if(Ce&&Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,je,Te,K.width,K.height);for(let we=0;we<6;we++){Be=C[we].mipmaps;for(let nt=0;nt<Be.length;nt++){let Dt=Be[nt];if(v.format!==ri)if(re!==null)if(Ce){if(me)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Dt.width,Dt.height,re,Dt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,Te,Dt.width,Dt.height,0,Dt.data);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,0,0,Dt.width,Dt.height,re,ue,Dt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt,Te,Dt.width,Dt.height,0,re,ue,Dt.data)}}}else{if(Be=v.mipmaps,Ce&&Le){if(Be.length>0)je++;let we=zt(C[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,je,Te,we.width,we.height)}for(let we=0;we<6;we++)if(He){if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,C[we].width,C[we].height,re,ue,C[we].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,C[we].width,C[we].height,0,re,ue,C[we].data);for(let nt=0;nt<Be.length;nt++){let pn=Be[nt].image[we].image;if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,pn.width,pn.height,re,ue,pn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,Te,pn.width,pn.height,0,re,ue,pn.data)}}else{if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re,ue,C[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,re,ue,C[we]);for(let nt=0;nt<Be.length;nt++){let Dt=Be[nt];if(Ce){if(me)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,0,0,re,ue,Dt.image[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,nt+1,Te,re,ue,Dt.image[we])}}}if(S(v)&&v.mipmapsAutoUpdate===!0)E(e.TEXTURE_CUBE_MAP);if(pe.__version=ie.version,v.onUpdate)v.onUpdate(v)}A.__version=v.version}function Pe(A,v,z,le,ie,pe){let Me=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),ee=w(z.internalFormat,Me,Z,z.normalized,z.colorSpace),ge=i.get(v),He=i.get(z);if(He.__renderTarget=v,!ge.__hasExternalTextures){let C=Math.max(1,v.width>>pe),K=Math.max(1,v.height>>pe);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,pe,ee,C,K,v.depth,0,Me,Z,null);else n.texImage2D(ie,pe,ee,C,K,0,Me,Z,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,A),pt(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,le,ie,He.__webglTexture,0,ye(v));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,le,ie,He.__webglTexture,pe);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ne(A,v,z){if(e.bindRenderbuffer(e.RENDERBUFFER,A),v.depthBuffer){let le=v.depthTexture,ie=le&&le.isDepthTexture?le.type:null,pe=g(v.stencilBuffer,ie),Me=v.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(pt(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(v),pe,v.width,v.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(v),pe,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,pe,v.width,v.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,A)}else{let le=v.textures;for(let ie=0;ie<le.length;ie++){let pe=le[ie],Me=r.convert(pe.format,pe.colorSpace),Z=r.convert(pe.type),ee=w(pe.internalFormat,Me,Z,pe.normalized,pe.colorSpace);if(pt(v))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(v),ee,v.width,v.height);else if(z)e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(v),ee,v.width,v.height);else e.renderbufferStorage(e.RENDERBUFFER,ee,v.width,v.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Qe(A,v,z){let le=v.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,A),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(v.depthTexture);ie.__renderTarget=v;let pe=le?v.depthTexture.image[0]:v.depthTexture.image;if(!ie.__webglTexture||pe.width!==v.width||pe.height!==v.height)pe.width=v.width,pe.height=v.height,v.depthTexture.needsUpdate=!0;if(le)fe(v.depthTexture,0);else ae(v.depthTexture,0);let Me=ie.__webglTexture,Z=ye(v),ee=le?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,ge=v.depthTexture.format===ai?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(v.depthTexture.format===Xi)if(pt(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ee,Me,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,ee,Me,0);else if(v.depthTexture.format===ai)if(pt(v))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ge,ee,Me,0,Z);else e.framebufferTexture2D(e.FRAMEBUFFER,ge,ee,Me,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(A){let v=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==A.depthTexture){let le=A.depthTexture;if(v.__depthDisposeCallback)v.__depthDisposeCallback();if(le){let ie=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",ie)};le.addEventListener("dispose",ie),v.__depthDisposeCallback=ie}v.__boundDepthTexture=le}if(A.depthTexture&&!v.__autoAllocateDepthBuffer)if(z)for(let le=0;le<6;le++)Qe(v.__webglFramebuffer[le],A,le);else if(A.texture.mipmaps.length>0)Qe(v.__webglFramebuffer[0],A,0);else Qe(v.__webglFramebuffer,A,0);else if(z){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=e.createRenderbuffer(),Ne(v.__webglDepthbuffer[le],A,!1);else{let ie=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer[le];e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,pe)}}else{if(A.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,v.__webglFramebuffer);if(v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=e.createRenderbuffer(),Ne(v.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,pe=v.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,pe),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,pe)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function lt(A,v,z){let le=i.get(A);if(v!==void 0)Pe(le.__webglFramebuffer,A,A.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(z!==void 0)$e(A)}function N(A){let v=A.texture,z=i.get(A),le=i.get(v);A.addEventListener("dispose",G),R(A);let ie=A.textures,pe=A.isWebGLCubeRenderTarget===!0,Me=ie.length>1;if(!Me){if(le.__webglTexture===void 0)le.__webglTexture=e.createTexture();le.__version=v.version,a.memory.textures++}if(pe){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let ee=0;ee<v.mipmaps.length;ee++)z.__webglFramebuffer[Z][ee]=e.createFramebuffer()}else z.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(v.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)z.__webglFramebuffer[Z]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(Me)for(let Z=0,ee=ie.length;Z<ee;Z++){let ge=i.get(ie[Z]);if(ge.__webglTexture===void 0)ge.__webglTexture=e.createTexture(),a.memory.textures++}if(A.samples>0&&pt(A)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<ie.length;Z++){let ee=ie[Z];z.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let ge=r.convert(ee.format,ee.colorSpace),He=r.convert(ee.type),C=w(ee.internalFormat,ge,He,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),K=ye(A);e.renderbufferStorageMultisample(e.RENDERBUFFER,K,C,A.width,A.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),A.depthBuffer)z.__webglDepthRenderbuffer=e.createRenderbuffer(),Ne(z.__webglDepthRenderbuffer,A,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(pe){n.bindTexture(e.TEXTURE_CUBE_MAP,le.__webglTexture),Ee(e.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Pe(z.__webglFramebuffer[Z][ee],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ee);else Pe(z.__webglFramebuffer[Z],A,v,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);if(S(v))E(e.TEXTURE_CUBE_MAP);else if(v.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}else if(Me){for(let Z=0,ee=ie.length;Z<ee;Z++){let ge=ie[Z],He=i.get(ge),C=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)C=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(C,He.__webglTexture),Ee(C,ge),Pe(z.__webglFramebuffer,A,ge,e.COLOR_ATTACHMENT0+Z,C,0),S(ge))E(C)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)Z=A.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(Z,le.__webglTexture),Ee(Z,v),v.mipmaps.length>0)for(let ee=0;ee<v.mipmaps.length;ee++)Pe(z.__webglFramebuffer[ee],A,v,e.COLOR_ATTACHMENT0,Z,ee);else Pe(z.__webglFramebuffer,A,v,e.COLOR_ATTACHMENT0,Z,0);if(S(v))E(Z);else if(v.mipmaps.length>0)e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,v.mipmaps.length-1);n.unbindTexture()}if(A.depthBuffer)$e(A)}function Bt(A){let v=A.textures;for(let z=0,le=v.length;z<le;z++){let ie=v[z];if(S(ie)&&ie.mipmapsAutoUpdate===!0){let pe=T(A),Me=i.get(ie).__webglTexture;n.bindTexture(pe,Me),E(pe),n.unbindTexture()}}}let Ke=[];function Ct(A){if(A.samples>0){if(pt(A)===!1){let{textures:v,width:z,height:le}=A,ie=e.COLOR_BUFFER_BIT,pe=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=i.get(A),Z=v.length>1;if(Z)for(let ge=0;ge<v.length;ge++)n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ge=0;ge<v.length;ge++){if(A.resolveDepthBuffer){if(A.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(A.stencilBuffer&&A.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let He=i.get(v[ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,He,0)}if(e.blitFramebuffer(0,0,z,le,0,0,z,le,ie,e.NEAREST),l===!0){if(Ke.length=0,Ke.push(e.COLOR_ATTACHMENT0+ge),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1)Ke.push(pe);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ke)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let ge=0;ge<v.length;ge++){n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.RENDERBUFFER,Me.__webglColorRenderbuffer[ge]);let He=i.get(v[ge]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,Me.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ge,e.TEXTURE_2D,He,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let v=A.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[v])}}}function ye(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let v=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function We(A){let v=a.render.frame;if(h.get(A)!==v)h.set(A,v),A.update()}function Ze(A,v){let{colorSpace:z,format:le,type:ie}=A;if(A.isCompressedTexture===!0||A.isVideoTexture===!0)return v;if(z!==$l&&z!==Yi)if(rt.getTransfer(z)===gt){if(le!==ri||ie!==Ln)Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else ke("WebGLTextures: Unsupported texture color space:",z);return v}function zt(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement)c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height;else if(typeof VideoFrame<"u"&&A instanceof VideoFrame)c.width=A.displayWidth,c.height=A.displayHeight;else c.width=A.width,c.height=A.height;return c}this.allocateTextureUnit=U,this.resetTextureUnits=te,this.getTextureUnits=Re,this.setTextureUnits=_e,this.setTexture2D=ae,this.setTexture2DArray=ce,this.setTexture3D=xe,this.setTextureCube=fe,this.rebindTextures=lt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=Ct,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=pt,this.dispose=q}function Yx(e,t){function n(i,s=Yi){let r,a=rt.getTransfer(s);if(i===Ln)return e.UNSIGNED_BYTE;if(i===pl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===ml)return e.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Hu)return e.BYTE;if(i===Gu)return e.SHORT;if(i===Ir)return e.UNSIGNED_SHORT;if(i===fl)return e.INT;if(i===bi)return e.UNSIGNED_INT;if(i===xn)return e.FLOAT;if(i===Xt)return e.HALF_FLOAT;if(i===Vu)return e.ALPHA;if(i===Xu)return e.RGB;if(i===ri)return e.RGBA;if(i===Xi)return e.DEPTH_COMPONENT;if(i===ai)return e.DEPTH_STENCIL;if(i===qu)return e.RED;if(i===gl)return e.RED_INTEGER;if(i===qi)return e.RG;if(i===_l)return e.RG_INTEGER;if(i===xl)return e.RGBA_INTEGER;if(i===ka||i===Wa||i===Va||i===Xa)if(a===gt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vl||i===yl||i===Ml||i===Sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bl||i===El||i===Tl||i===wl||i===Al||i===qa||i===Rl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bl||i===El)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Tl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===wl)return r.COMPRESSED_R11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qa)return r.COMPRESSED_RG11_EAC;if(i===Rl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Il||i===Pl||i===Ll||i===Nl||i===Dl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Hl||i===Gl||i===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Il)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ll)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ul)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Fl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ol)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kl)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wl||i===Vl||i===Xl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Wl)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ql||i===Yl||i===Ya||i===Zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Vi)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`;class Qd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new so(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:Zx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new at(new Nn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jd extends oi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,_=null,m=typeof XRWebGLBinding<"u",x=new Qd,f={},p=t.getContextAttributes(),b=null,S=null,E=[],T=[],w=new se,g=null,y=null,R=new on;R.viewport=new vt;let D=new on;D.viewport=new vt;let P=[R,D],G=new Pc,O=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let Q=E[U];if(Q===void 0)Q=new Dr,E[U]=Q;return Q.getTargetRaySpace()},this.getControllerGrip=function(U){let Q=E[U];if(Q===void 0)Q=new Dr,E[U]=Q;return Q.getGripSpace()},this.getHand=function(U){let Q=E[U];if(Q===void 0)Q=new Dr,E[U]=Q;return Q.getHandSpace()};function q(U){let Q=T.indexOf(U.inputSource);if(Q===-1)return;let ae=E[Q];if(ae!==void 0)ae.update(U.inputSource,U.frame,l||r),ae.dispatchEvent({type:U.type,data:U.inputSource})}function j(){i.removeEventListener("select",q),i.removeEventListener("selectstart",q),i.removeEventListener("selectend",q),i.removeEventListener("squeeze",q),i.removeEventListener("squeezestart",q),i.removeEventListener("squeezeend",q),i.removeEventListener("end",j),i.removeEventListener("inputsourceschange",B);for(let U=0;U<E.length;U++){let Q=T[U];if(Q===null)continue;T[U]=null,E[U].disconnect(Q)}O=null,F=null,x.reset();for(let U in f)delete f[U];if(e.setRenderTarget(b),u=null,d=null,h=null,i=null,S=null,_e.stop(),n.isPresenting=!1,e.setPixelRatio(g),e.setSize(w.width,w.height,!1),y!==null){let U=y.camera;U.fov=y.fov,U.zoom=y.zoom,U.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){if(s=U,n.isPresenting===!0)Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){if(a=U,n.isPresenting===!0)Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&m)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(U){if(i=U,i!==null){if(b=e.getRenderTarget(),i.addEventListener("select",q),i.addEventListener("selectstart",q),i.addEventListener("selectend",q),i.addEventListener("squeeze",q),i.addEventListener("squeezestart",q),i.addEventListener("squeezeend",q),i.addEventListener("end",j),i.addEventListener("inputsourceschange",B),p.xrCompatible!==!0)await t.makeXRCompatible();if(g=e.getPixelRatio(),e.getSize(w),!(m&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ae={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),S=new Ft(u.framebufferWidth,u.framebufferHeight,{format:ri,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ae=null,ce=null,xe=null;if(p.depth)xe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=p.stencil?ai:Xi,ce=p.stencil?Vi:bi;let fe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(fe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Ft(d.textureWidth,d.textureHeight,{format:ri,type:Ln,depthTexture:new wi(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),_e.setContext(i),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function B(U){for(let Q=0;Q<U.removed.length;Q++){let ae=U.removed[Q],ce=T.indexOf(ae);if(ce>=0)T[ce]=null,E[ce].disconnect(ae)}for(let Q=0;Q<U.added.length;Q++){let ae=U.added[Q],ce=T.indexOf(ae);if(ce===-1){for(let fe=0;fe<E.length;fe++)if(fe>=T.length){T.push(ae),ce=fe;break}else if(T[fe]===null){T[fe]=ae,ce=fe;break}if(ce===-1)break}let xe=E[ce];if(xe)xe.connect(ae)}}function ne(U,Q){if(Q===null)U.matrixWorld.copy(U.matrix);else U.matrixWorld.multiplyMatrices(Q.matrixWorld,U.matrix);U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(i===null)return;let{near:Q,far:ae}=U;if(x.texture!==null){if(x.depthNear>0)Q=x.depthNear;if(x.depthFar>0)ae=x.depthFar}if(G.near=D.near=R.near=Q,G.far=D.far=R.far=ae,O!==G.near||F!==G.far)i.updateRenderState({depthNear:G.near,depthFar:G.far}),O=G.near,F=G.far;G.layers.mask=U.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let ce=U.parent,xe=G.cameras;ne(G,ce);for(let fe=0;fe<xe.length;fe++)ne(xe[fe],ce);if(G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),y===null&&U.isPerspectiveCamera)y={camera:U,fov:U.fov,zoom:U.zoom};Y(U,G,ce)};function Y(U,Q,ae){if(ae===null)U.matrix.copy(Q.matrixWorld);else U.matrix.copy(ae.matrixWorld),U.matrix.invert(),U.matrix.multiply(Q.matrixWorld);if(U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(Q.projectionMatrix),U.projectionMatrixInverse.copy(Q.projectionMatrixInverse),U.isPerspectiveCamera)U.fov=ws*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1}this.getCamera=function(){return G},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(U){if(o=U,d!==null)d.fixedFoveation=U;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=U},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(U){return f[U]};let te=null;function Re(U,Q){if(c=Q.getViewerPose(l||r),_=Q,c!==null){let ae=c.views;if(u!==null)e.setRenderTargetFramebuffer(S,u.framebuffer),e.setRenderTarget(S);let ce=!1;if(ae.length!==G.cameras.length)G.cameras.length=0,ce=!0;for(let he=0;he<ae.length;he++){let ve=ae[he],Ee=null;if(u!==null)Ee=u.getViewport(ve);else{let X=h.getViewSubImage(d,ve);if(Ee=X.viewport,he===0)e.setRenderTargetTextures(S,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(S)}let W=P[he];if(W===void 0)W=new on,W.layers.enable(he),W.viewport=new vt,P[he]=W;if(W.matrix.fromArray(ve.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(ve.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(Ee.x,Ee.y,Ee.width,Ee.height),he===0)G.matrix.copy(W.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale);if(ce===!0)G.cameras.push(W)}let xe=i.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&m){h=n.getBinding();let he=h.getDepthInformation(ae[0]);if(he&&he.isValid&&he.texture)x.init(he,i.renderState)}if(xe&&xe.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let he=0;he<ae.length;he++){let ve=ae[he].camera;if(ve){let Ee=f[ve];if(!Ee)Ee=new so,f[ve]=Ee;let W=h.getCameraImage(ve);Ee.sourceTexture=W}}}}for(let ae=0;ae<E.length;ae++){let ce=T[ae],xe=E[ae];if(ce!==null&&xe!==void 0)xe.update(ce,Q,l||r)}if(te)te(U,Q);if(Q.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Q});_=null}let _e=new Fd;_e.setAnimationLoop(Re),this.setAnimationLoop=function(U){te=U},this.dispose=function(){}}}var $x=new ut,ef=new Je;ef.set(-1,0,0,0,1,0,0,0,1);function Kx(e,t){function n(f,p){if(f.matrixAutoUpdate===!0)f.updateMatrix();p.value.copy(f.matrix)}function i(f,p){if(p.color.getRGB(f.fogColor.value,_c(e)),p.isFog)f.fogNear.value=p.near,f.fogFar.value=p.far;else if(p.isFogExp2)f.fogDensity.value=p.density}function s(f,p,b,S,E){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(f,p);else if(p.isMeshLambertMaterial){if(r(f,p),p.envMap)f.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(f,p),d(f,p);else if(p.isMeshPhongMaterial){if(r(f,p),h(f,p),p.envMap)f.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(f,p),u(f,p),p.isMeshPhysicalMaterial)_(f,p,E)}else if(p.isMeshMatcapMaterial)r(f,p),m(f,p);else if(p.isMeshDepthMaterial)r(f,p);else if(p.isMeshDistanceMaterial)r(f,p),x(f,p);else if(p.isMeshNormalMaterial)r(f,p);else if(p.isLineBasicMaterial){if(a(f,p),p.isLineDashedMaterial)o(f,p)}else if(p.isPointsMaterial)l(f,p,b,S);else if(p.isSpriteMaterial)c(f,p);else if(p.isShadowMaterial)f.color.value.copy(p.color),f.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(f,p){if(f.opacity.value=p.opacity,p.color)f.diffuse.value.copy(p.color);if(p.emissive)f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.bumpMap){if(f.bumpMap.value=p.bumpMap,n(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===tn)f.bumpScale.value*=-1}if(p.normalMap){if(f.normalMap.value=p.normalMap,n(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===tn)f.normalScale.value.negate()}if(p.displacementMap)f.displacementMap.value=p.displacementMap,n(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias;if(p.emissiveMap)f.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,f.emissiveMapTransform);if(p.specularMap)f.specularMap.value=p.specularMap,n(p.specularMap,f.specularMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest;let b=t.get(p),{envMap:S,envMapRotation:E}=b;if(S){if(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(ef);f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio}if(p.lightMap)f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,f.lightMapTransform);if(p.aoMap)f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,f.aoMapTransform)}function a(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map)f.map.value=p.map,n(p.map,f.mapTransform)}function o(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,b,S){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*b,f.scale.value=S*0.5,p.map)f.map.value=p.map,n(p.map,f.uvTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function c(f,p){if(f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map)f.map.value=p.map,n(p.map,f.mapTransform);if(p.alphaMap)f.alphaMap.value=p.alphaMap,n(p.alphaMap,f.alphaMapTransform);if(p.alphaTest>0)f.alphaTest.value=p.alphaTest}function h(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,0.0001)}function d(f,p){if(p.gradientMap)f.gradientMap.value=p.gradientMap}function u(f,p){if(f.metalness.value=p.metalness,p.metalnessMap)f.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=p.roughness,p.roughnessMap)f.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,f.roughnessMapTransform);if(p.envMap)f.envMapIntensity.value=p.envMapIntensity}function _(f,p,b){if(f.ior.value=p.ior,p.diffuseRoughness>0){if(f.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)f.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(p.sheen>0){if(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)f.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,f.sheenColorMapTransform);if(p.sheenRoughnessMap)f.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)f.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,f.clearcoatMapTransform);if(p.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(f.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn)f.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)f.dispersion.value=p.dispersion;if(p.retroreflectivity>0)f.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)f.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,f.iridescenceMapTransform);if(p.iridescenceThicknessMap)f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(p.transmission>0){if(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=b.texture,f.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap)f.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=p.thickness,p.thicknessMap)f.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)f.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap)f.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,f.specularColorMapTransform);if(p.specularIntensityMap)f.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,f.specularIntensityMapTransform)}function m(f,p){if(p.matcap)f.matcap.value=p.matcap}function x(f,p){let b=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(b.matrixWorld),f.nearDistance.value=b.shadow.camera.near,f.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qx(e,t,n,i){let s={},r={};function a(b,S){let E=S.program;i.uniformBlockBinding(b,E,s[b.id])}function o(b,S){let E=s[b.id];if(E===void 0)m(b),E=l(b),s[b.id]=E,b.addEventListener("dispose",f);let T=S.program;i.updateUBOMapping(b,T);let w=t.render.frame;if(r[b.id]!==w)c(b),r[b.id]=w}function l(b){let S=e.createBuffer(),{__size:E,usage:T}=b;return e.bindBuffer(e.UNIFORM_BUFFER,S),e.bufferData(e.UNIFORM_BUFFER,E,T),e.bindBuffer(e.UNIFORM_BUFFER,null),S}function c(b){let S=s[b.id],{uniforms:E,__cache:T}=b;e.bindBuffer(e.UNIFORM_BUFFER,S);for(let w=0,g=E.length;w<g;w++){let y=E[w];if(Array.isArray(y))for(let R=0,D=y.length;R<D;R++)h(y[R],w,R,T);else h(y,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(b,S,E,T){if(u(b,S,E,T)===!0){let{__offset:w,value:g}=b;if(Array.isArray(g)){let y=0;for(let R=0;R<g.length;R++){let D=g[R],P=x(D,!0);d(D,b.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,b.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,b.__data)}}function d(b,S,E){if(typeof b==="number"||typeof b==="boolean")S[E]=b;else if(b.isMatrix3)S[E]=b.elements[0],S[E+1]=b.elements[1],S[E+2]=b.elements[2],S[E+3]=0,S[E+4]=b.elements[3],S[E+5]=b.elements[4],S[E+6]=b.elements[5],S[E+7]=0,S[E+8]=b.elements[6],S[E+9]=b.elements[7],S[E+10]=b.elements[8],S[E+11]=0;else if(ArrayBuffer.isView(b))S.set(b.subarray(0,S.length-E),E);else b.toArray(S,E)}function u(b,S,E,T){let w=b.value,g=S+"_"+E;if(Array.isArray(w)){if(T[g]===void 0)T[g]=[];let y=T[g],R=!1;for(let D=0;D<w.length;D++)if(_(w[D],y,D)===!0)R=!0;return R}return _(w,T,g)}function _(b,S,E){if(S[E]===void 0){if(typeof b==="number"||typeof b==="boolean")S[E]=b;else if(ArrayBuffer.isView(b))S[E]=b.slice();else S[E]=b.clone();return!0}else{let T=S[E];if(typeof b==="number"||typeof b==="boolean"){if(T!==b)return S[E]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function m(b){let S=b.uniforms,E=0,T=16;for(let g=0,y=S.length;g<y;g++){let R=Array.isArray(S[g])?S[g]:[S[g]];for(let D=0,P=R.length;D<P;D++){let G=R[D],O=Array.isArray(G.value)?G.value:[G.value],F=Array.isArray(S[g])||Array.isArray(G.value),q=E;for(let B=0,ne=O.length;B<ne;B++){let Y=O[B],te=x(Y,F),Re=E%T,_e=Re%te.boundary,U=Re+_e;if(E+=_e,U!==0&&T-U<te.storage)E+=T-U;if(B===0)q=E;E+=te.storage}let j=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new j((E-q)/Float32Array.BYTES_PER_ELEMENT),G.__offset=q}}let w=E%T;if(w>0)E+=T-w;return b.__size=E,b.__cache={},this}function x(b,S){let E={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")E.boundary=4,E.storage=4;else if(b.isVector2)E.boundary=8,E.storage=8;else if(b.isVector3||b.isColor)E.boundary=16,E.storage=12;else if(b.isVector4)E.boundary=16,E.storage=16;else if(b.isMatrix3)E.boundary=16,E.storage=48;else if(b.isMatrix4)E.boundary=16,E.storage=64;else if(b.isTexture)Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))E.boundary=16,E.storage=b.byteLength;else Ve("WebGLRenderer: Unsupported uniform value type.",b);if(S===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function f(b){let S=b.target;S.removeEventListener("dispose",f),e.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let b in s)e.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:p}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vn=null;function ev(){if(Vn===null)Vn=new eo(jx,16,16,qi,Xt),Vn.name="DFG_LUT",Vn.minFilter=_n,Vn.magFilter=_n,Vn.wrapS=Ha,Vn.wrapT=Ha,Vn.generateMipmaps=!1,Vn.needsUpdate=!0;return Vn}class zc{constructor(e={}){let{canvas:t=ju(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Ln}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=r;let m=u,x=new Set([xl,_l,gl]),f=new Set([Ln,bi,Ir,Vi,pl,ml]),p=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,T=null,w=[],g=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,P=null,G=null,O=null,F=null;this._outputColorSpace=Ns;let q=0,j=0,B=null,ne=-1,Y=null,te=new vt,Re=new vt,_e=null,U=new De(0),Q=0,{width:ae,height:ce}=t,xe=1,fe=null,Ye=null,he=new vt(0,0,ae,ce),ve=new vt(0,0,ae,ce),Ee=!1,W=new zi,X=new to,J=!1,oe=!1,de=new ut,Pe=new I,Ne=new vt,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function lt(){return B===null?xe:1}let N=n;function Bt(M,L){return t.getContext(M,L)}let Ke,Ct,ye,pt,We,Ze,zt,A,v,z,le,ie,pe,Me,Z,ee,ge,He,C,K,re,ue,Te;try{let M={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${iu}`);if(t.addEventListener("webglcontextlost",me,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",Be,!1),N===null){if(N=Bt("webgl2",M),N===null)if(Bt("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ce()}catch(M){throw t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),ke("WebGLRenderer: "+M.message),M}function Ce(){if(Ke=new u_(N),Ke.init(),re=new Yx(N,Ke),Ct=new e_(N,Ke,e,re),ye=new Xx(N,Ke),Ct.reversedDepthBuffer&&d)ye.buffers.depth.setReversed(!0);G=N.createFramebuffer(),O=N.createFramebuffer(),F=N.createFramebuffer(),pt=new p_(N),We=new Px,Ze=new qx(N,Ke,ye,We,Ct,re,pt),zt=new h_(R),A=new fm(N),ue=new Q0(N,A),v=new d_(N,A,pt,ue),z=new g_(N,v,A,ue,pt),He=new m_(N,Ct,Ze),Z=new t_(We),le=new Ix(R,zt,Ke,Ct,ue,Z),ie=new Kx(R,We),pe=new Nx,Me=new zx(Ke),ge=new K0(R,zt,ye,z,_,o),ee=new Vx(R,z,Ct),Te=new Qx(N,pt,Ct,ye),C=new j0(N,Ke,pt),K=new f_(N,Ke,pt),pt.programs=le.programs,R.capabilities=Ct,R.extensions=Ke,R.properties=We,R.renderLists=pe,R.shadowMap=ee,R.state=ye,R.info=pt}if(m!==Ln)y=new x_(m,t.width,t.height,a,i,s);let Le=new jd(R,N);this.xr=Le,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let M=Ke.get("WEBGL_lose_context");if(M)M.loseContext()},this.forceContextRestore=function(){let M=Ke.get("WEBGL_lose_context");if(M)M.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(M){if(M===void 0||M===xe)return;xe=M,this.setSize(ae,ce,!1)},this.getSize=function(M){return M.set(ae,ce)},this.setSize=function(M,L,V=!0){if(Le.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ae=M,ce=L,t.width=Math.floor(M*xe),t.height=Math.floor(L*xe),V===!0)t.style.width=M+"px",t.style.height=L+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,M,L)},this.getDrawingBufferSize=function(M){return M.set(ae*xe,ce*xe).floor()},this.setDrawingBufferSize=function(M,L,V){if(ae=M,ce=L,xe=V,t.width=Math.floor(M*V),t.height=Math.floor(L*V),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,M,L)},this.setEffects=function(M){if(m===Ln){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let L=0;L<M.length;L++)if(M[L].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(te)},this.getViewport=function(M){return M.copy(he)},this.setViewport=function(M,L,V,H){if(M.isVector4)he.set(M.x,M.y,M.z,M.w);else he.set(M,L,V,H);ye.viewport(te.copy(he).multiplyScalar(lt()).round())},this.getScissor=function(M){return M.copy(ve)},this.setScissor=function(M,L,V,H){if(M.isVector4)ve.set(M.x,M.y,M.z,M.w);else ve.set(M,L,V,H);ye.scissor(Re.copy(ve).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(M){ye.setScissorTest(Ee=M)},this.setOpaqueSort=function(M){fe=M},this.setTransparentSort=function(M){Ye=M},this.getClearColor=function(M){return M.copy(ge.getClearColor())},this.setClearColor=function(){ge.setClearColor(...arguments)},this.getClearAlpha=function(){return ge.getClearAlpha()},this.setClearAlpha=function(){ge.setClearAlpha(...arguments)},this.clear=function(M=!0,L=!0,V=!0){let H=0;if(M){let k=!1;if(B!==null){let Se=B.texture.format;k=x.has(Se)}if(k){let Se=B.texture.type,Ue=f.has(Se),be=ge.getClearColor(),Ie=ge.getClearAlpha(),{r:Ge,g:Xe,b:ot}=be;if(Ue)p[0]=Ge,p[1]=Xe,p[2]=ot,p[3]=Ie,N.clearBufferuiv(N.COLOR,0,p);else b[0]=Ge,b[1]=Xe,b[2]=ot,b[3]=Ie,N.clearBufferiv(N.COLOR,0,b)}else H|=N.COLOR_BUFFER_BIT}if(L)H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(V)H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(H!==0)N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),P=M},this.dispose=function(){if(t.removeEventListener("webglcontextlost",me,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),y!==null)y.dispose();ge.dispose(),pe.dispose(),Me.dispose(),Ze.dispose(),We.dispose(),zt.dispose(),z.dispose(),v.dispose(),ue.dispose(),Te.dispose(),le.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",oh),Le.removeEventListener("sessionend",lh),Ii.stop()};function me(M){M.preventDefault(),gr("WebGLRenderer: Context Lost."),D=!0}function je(){gr("WebGLRenderer: Context Restored."),D=!1;let M=pt.autoReset,L=ee.enabled,V=ee.autoUpdate,H=ee.needsUpdate,k=ee.type;Ce(),pt.autoReset=M,ee.enabled=L,ee.autoUpdate=V,ee.needsUpdate=H,ee.type=k}function Be(M){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function we(M){let L=M.target;L.removeEventListener("dispose",we),nt(L)}function nt(M){Dt(M),We.remove(M)}function Dt(M){let L=We.get(M).programs;if(L!==void 0){if(L.forEach(function(V){le.releaseProgram(V)}),M.isShaderMaterial||M.isNodeMaterial)le.releaseShaderCache(M)}}this.renderBufferDirect=function(M,L,V,H,k,Se){if(L===null)L=Qe;let Ue=k.isMesh&&k.matrixWorld.determinantAffine()<0,be=Ff(M,L,V,H,k);ye.setMaterial(H,Ue);let Ie=V.index,Ge=1;if(H.wireframe===!0){if(Ie=v.getWireframeAttribute(V),Ie===void 0)return;Ge=2}let Xe=V.drawRange,ot=V.attributes.position,Oe=Xe.start*Ge,st=(Xe.start+Xe.count)*Ge;if(Se!==null)Oe=Math.max(Oe,Se.start*Ge),st=Math.min(st,(Se.start+Se.count)*Ge);if(Ie!==null)Oe=Math.max(Oe,0),st=Math.min(st,Ie.count);else if(ot!==void 0&&ot!==null)Oe=Math.max(Oe,0),st=Math.min(st,ot.count);let At=st-Oe;if(At<0||At===1/0)return;ue.setup(k,H,be,V,Ie);let xt,_t=C;if(Ie!==null)xt=A.get(Ie),_t=K,_t.setIndex(xt);if(k.isMesh)if(H.wireframe===!0)ye.setLineWidth(H.wireframeLinewidth*lt()),_t.setMode(N.LINES);else _t.setMode(N.TRIANGLES);else if(k.isLine){let Kt=H.linewidth;if(Kt===void 0)Kt=1;if(ye.setLineWidth(Kt*lt()),k.isLineSegments)_t.setMode(N.LINES);else if(k.isLineLoop)_t.setMode(N.LINE_LOOP);else _t.setMode(N.LINE_STRIP)}else if(k.isPoints)_t.setMode(N.POINTS);else if(k.isSprite)_t.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(!Ke.get("WEBGL_multi_draw")){let{_multiDrawStarts:Kt,_multiDrawCounts:Fe,_multiDrawCount:rn}=k,dt=Ie?A.get(Ie).bytesPerElement:1,Pi=We.get(H).currentProgram.getUniforms();for(let Qt=0;Qt<rn;Qt++)Pi.setValue(N,"_gl_DrawID",Qt),_t.render(Kt[Qt]/dt,Fe[Qt])}else _t.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)_t.renderInstances(Oe,At,k.count);else if(V.isInstancedBufferGeometry){let Kt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Fe=Math.min(V.instanceCount,Kt);_t.renderInstances(Oe,At,Fe)}else _t.render(Oe,At)};function pn(M,L,V,H){if(P!==null&&M.isNodeMaterial)P.setObject(H,M);if(J===!0)Z.setState(M,V,!1);if(M.transparent===!0&&M.side===Mt&&M.forceSinglePass===!1)M.side=tn,M.needsUpdate=!0,er(M,L,H),M.side=Is,M.needsUpdate=!0,er(M,L,H),M.side=Mt;else er(M,L,H)}this.compile=function(M,L,V=null){if(V===null)V=M;if(P!==null)P.renderStart(M,L,V);if(T=Me.get(V),T.init(L),g.push(T),V.traverseVisible(function(k){if(k.isLight&&k.layers.test(L.layers)){if(T.pushLight(k),k.castShadow)T.pushShadow(k)}}),M!==V)M.traverseVisible(function(k){if(k.isLight&&k.layers.test(L.layers)){if(T.pushLight(k),k.castShadow)T.pushShadow(k)}});if(T.setupLights(),P!==null)P.updateLights(T.state.lightsArray);if(oe=this.localClippingEnabled,J=Z.init(this.clippingPlanes,oe),J===!0)Z.setGlobalState(this.clippingPlanes,L);if(P!==null)ee.render(T.state.shadowsArray,V,L);let H=new Set;if(M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let Se=k.material;if(Se)if(Array.isArray(Se))for(let Ue=0;Ue<Se.length;Ue++){let be=Se[Ue];pn(be,V,L,k),H.add(be)}else pn(Se,V,L,k),H.add(Se)}),T=g.pop(),P!==null)P.renderEnd();return H},this.compileAsync=function(M,L,V=null){let H=this.compile(M,L,V);return new Promise((k)=>{function Se(){if(H.forEach(function(Ue){let Ie=We.get(Ue).currentProgram;if(Ie===void 0||Ie.isReady())H.delete(Ue)}),H.size===0){k(M);return}setTimeout(Se,10)}if(Ke.get("KHR_parallel_shader_compile")!==null)Se();else setTimeout(Se,10)})};let Io=null;function Df(M){if(Io)Io(M)}function oh(){Ii.stop()}function lh(){Ii.start()}let Ii=new Fd;if(Ii.setAnimationLoop(Df),typeof self<"u")Ii.setContext(self);this.setAnimationLoop=function(M){Io=M,Le.setAnimationLoop(M),M===null?Ii.stop():Ii.start()},Le.addEventListener("sessionstart",oh),Le.addEventListener("sessionend",lh),this.render=function(M,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(P!==null)P.renderStart(M,L);let V=Le.enabled===!0&&Le.isPresenting===!0,H=y!==null&&(B===null||V)&&y.begin(R,B);if(M.matrixWorldAutoUpdate===!0)M.updateMatrixWorld();if(L.parent===null&&L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Le.cameraAutoUpdate===!0)Le.updateCamera(L);L=Le.getCamera()}if(M.isScene===!0)M.onBeforeRender(R,M,L,B);if(T=Me.get(M,g.length),T.init(L),T.state.textureUnits=Ze.getTextureUnits(),g.push(T),de.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera)X.setFromArrayCamera(L);else W.setFromProjectionMatrix(de,nc,L.reversedDepth);if(oe=this.localClippingEnabled,J=Z.init(this.clippingPlanes,oe),E=pe.get(M,w.length),E.init(),w.push(E),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();if(Ue!==null)Po(Ue,L,-1/0,R.sortObjects)}if(Po(M,L,0,R.sortObjects),E.finish(),P!==null)P.updateLights(T.state.lightsArray);if(R.sortObjects===!0)E.sort(fe,Ye);if($e=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,$e)ge.addToRenderList(E,M);if(this.info.autoReset===!0)this.info.reset();if(J===!0)Z.beginShadows();let k=T.state.shadowsArray;if(ee.render(k,M,L),J===!0)Z.endShadows();if((H&&y.hasRenderPass())===!1){let Ue=E.opaque,be=E.transmissive;if(T.setupLights(),L.isArrayCamera){let Ie=L.cameras;if(be.length>0)for(let Ge=0,Xe=Ie.length;Ge<Xe;Ge++){let ot=Ie[Ge];hh(Ue,be,M,ot)}if($e)ge.render(M);for(let Ge=0,Xe=Ie.length;Ge<Xe;Ge++){let ot=Ie[Ge];ch(E,M,ot,ot.viewport)}}else{if(be.length>0)hh(Ue,be,M,L);if($e)ge.render(M);ch(E,M,L)}}if(B!==null&&j===0)Ze.updateMultisampleRenderTarget(B),Ze.updateRenderTargetMipmap(B);if(H)y.end(R);if(M.isScene===!0)M.onAfterRender(R,M,L);if(ue.resetDefaultState(),ne=-1,Y=null,g.pop(),g.length>0){if(T=g[g.length-1],Ze.setTextureUnits(T.state.textureUnits),J===!0)Z.setGlobalState(R.clippingPlanes,T.state.camera)}else T=null;if(w.pop(),w.length>0)E=w[w.length-1];else E=null;if(P!==null)P.renderEnd()};function Po(M,L,V,H){if(M.visible===!1)return;if(M.layers.test(L.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD){if(M.autoUpdate===!0)M.update(L)}else if(M.isLight){if(T.pushLight(M),M.castShadow)T.pushShadow(M)}else if(M.isSprite){let Ue=L.isArrayCamera?X:W;if(!M.frustumCulled||M.intersectsFrustum(Ue)){if(H)Ne.setFromMatrixPosition(M.matrixWorld).applyMatrix4(de);let be=z.update(M),Ie=M.material;if(Ie.visible)E.push(M,be,Ie,V,Ne.z,null,L)}}else if(M.isMesh||M.isLine||M.isPoints){let Ue=L.isArrayCamera?X:W;if(!M.frustumCulled||M.intersectsFrustum(Ue)){let be=z.update(M),Ie=M.material;if(H){if(M.boundingSphere!==void 0){if(M.boundingSphere===null)M.computeBoundingSphere();Ne.copy(M.boundingSphere.center)}else{if(be.boundingSphere===null)be.computeBoundingSphere();Ne.copy(be.boundingSphere.center)}Ne.applyMatrix4(M.matrixWorld).applyMatrix4(de)}if(Array.isArray(Ie)){let Ge=be.groups;for(let Xe=0,ot=Ge.length;Xe<ot;Xe++){let Oe=Ge[Xe],st=Ie[Oe.materialIndex];if(st&&st.visible)E.push(M,be,st,V,Ne.z,Oe,L)}}else if(Ie.visible)E.push(M,be,Ie,V,Ne.z,null,L)}}}let Se=M.children;for(let Ue=0,be=Se.length;Ue<be;Ue++)Po(Se[Ue],L,V,H)}function ch(M,L,V,H){let{opaque:k,transmissive:Se,transparent:Ue}=M;if(T.setupLightsView(V),J===!0)Z.setGlobalState(R.clippingPlanes,V);if(H)ye.viewport(te.copy(H));if(k.length>0)sa(k,L,V);if(Se.length>0)sa(Se,L,V);if(Ue.length>0)sa(Ue,L,V);ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function hh(M,L,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[H.id]===void 0){let Oe=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[H.id]=new Ft(1,1,{generateMipmaps:!0,type:Oe?Xt:Ln,minFilter:Ls,samples:Math.max(4,Ct.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Se=T.state.transmissionRenderTarget[H.id],Ue=H.viewport||te;Se.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let be=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();if(R.setRenderTarget(Se),R.getClearColor(U),Q=R.getClearAlpha(),Q<1)R.setClearColor(16777215,0.5);if(R.clear(),$e)ge.render(V);let Xe=R.toneMapping;R.toneMapping=Wn;let ot=H.viewport;if(H.viewport!==void 0)H.viewport=void 0;if(T.setupLightsView(H),J===!0)Z.setGlobalState(R.clippingPlanes,H);if(sa(M,V,H),Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let st=0,At=L.length;st<At;st++){let xt=L[st],{object:_t,geometry:Kt,material:Fe,group:rn}=xt;if(Fe.side===Mt&&_t.layers.test(H.layers)){let dt=Fe.side;Fe.side=tn,Fe.needsUpdate=!0,uh(_t,V,H,Kt,Fe,rn),Fe.side=dt,Fe.needsUpdate=!0,Oe=!0}}if(Oe===!0)Ze.updateMultisampleRenderTarget(Se),Ze.updateRenderTargetMipmap(Se)}if(R.setRenderTarget(be,Ie,Ge),R.setClearColor(U,Q),ot!==void 0)H.viewport=ot;R.toneMapping=Xe}function sa(M,L,V){let H=L.isScene===!0?L.overrideMaterial:null;for(let k=0,Se=M.length;k<Se;k++){let Ue=M[k],{object:be,geometry:Ie,group:Ge}=Ue,Xe=Ue.material;if(Xe.allowOverride===!0&&H!==null)Xe=H;if(be.layers.test(V.layers))uh(be,L,V,Ie,Xe,Ge)}}function uh(M,L,V,H,k,Se){if(P!==null&&k.isNodeMaterial)P.setObject(M,k);if(M.onBeforeRender(R,L,V,H,k,Se),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(R,L,V,H,M,Se),k.transparent===!0&&k.side===Mt&&k.forceSinglePass===!1)k.side=tn,k.needsUpdate=!0,R.renderBufferDirect(V,L,H,k,M,Se),k.side=Is,k.needsUpdate=!0,R.renderBufferDirect(V,L,H,k,M,Se),k.side=Mt;else R.renderBufferDirect(V,L,H,k,M,Se);M.onAfterRender(R,L,V,H,k,Se)}function dh(M){let L=0;for(let V of M)if(V.texture!==null)L++;return L}function er(M,L,V){if(L.isScene!==!0)L=Qe;let H=We.get(M),k=T.state.lights,Se=T.state.shadowsArray,Ue=k.state.version,be=le.getParameters(M,k.state,Se,L,V,T.state.lightProbeGridArray),Ie=le.getProgramCacheKey(be),Ge=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?L.environment:null,H.fog=L.fog;let Xe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;if(H.envMap=zt.get(M.envMap||H.environment,Xe),H.envMapRotation=H.environment!==null&&M.envMap===null?L.environmentRotation:M.envMapRotation,Ge===void 0)M.addEventListener("dispose",we),Ge=new Map,H.programs=Ge,H.programVariants=new Map;let ot=Ge.get(Ie);if(ot!==void 0){if(H.currentProgram===ot&&H.lightsStateVersion===Ue)return ph(M,be),ot}else{if(be.uniforms=le.getUniforms(M),P!==null&&M.isNodeMaterial)P.build(M,V,be);M.onBeforeCompile(be,R),ot=le.acquireProgram(be,Ie),Ge.set(Ie,ot),H.uniforms=be.uniforms}let Oe=H.uniforms;if(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)Oe.clippingPlanes=Z.uniform;if(ph(M,be),H.needsLights=Bf(M),H.lightsStateVersion=Ue,H.needsLights)Oe.ambientLightColor.value=k.state.ambient,Oe.sunLights.value=k.state.sun,Oe.sunLightShadows.value=k.state.sunShadow,Oe.directionalLights.value=k.state.directional,Oe.directionalLightShadows.value=k.state.directionalShadow,Oe.spotLights.value=k.state.spot,Oe.spotLightShadows.value=k.state.spotShadow,Oe.rectAreaLights.value=k.state.rectArea,Oe.ltc_1.value=k.state.rectAreaLTC1,Oe.ltc_2.value=k.state.rectAreaLTC2,Oe.pointLights.value=k.state.point,Oe.pointLightShadows.value=k.state.pointShadow,Oe.hemisphereLights.value=k.state.hemi,Oe.sunShadowMatrix.value=k.state.sunShadowMatrix,Oe.sunShadowCascade.value=k.state.sunShadowCascade,Oe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Oe.spotLightMatrix.value=k.state.spotLightMatrix,Oe.spotLightMap.value=k.state.spotLightMap,Oe.pointShadowMatrix.value=k.state.pointShadowMatrix;return H.numLightProbeGrids=dh(T.state.lightProbeGridArray),H.currentProgram=ot,H.uniformsList=null,ot}function Uf(M,L,V,H,k){let Se=We.get(M),Ue=Se.currentProgram.id+","+H+","+k,be=Se.programVariants.get(Ue);if(be===void 0)be=er(M,L,V),Se.programVariants.set(Ue,be);else Se.currentProgram=be,Se.uniformsList=null,Se.outputColorSpace=H,Se.toneMapping=k;return be}function fh(M){if(M.uniformsList===null){let L=M.currentProgram.getUniforms();M.uniformsList=Yr.seqWithValue(L.seq,M.uniforms)}return M.uniformsList}function ph(M,L){let V=We.get(M);V.outputColorSpace=L.outputColorSpace,V.batching=L.batching,V.batchingColor=L.batchingColor,V.instancing=L.instancing,V.instancingColor=L.instancingColor,V.instancingMorph=L.instancingMorph,V.skinning=L.skinning,V.morphTargets=L.morphTargets,V.morphNormals=L.morphNormals,V.morphColors=L.morphColors,V.morphTargetsCount=L.morphTargetsCount,V.numClippingPlanes=L.numClippingPlanes,V.numIntersection=L.numClipIntersection,V.vertexAlphas=L.vertexAlphas,V.vertexTangents=L.vertexTangents,V.toneMapping=L.toneMapping}function Ff(M,L,V,H,k){if(L.isScene!==!0)L=Qe;Ze.resetTextureUnits();let Se=L.fog,Ue=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?L.environment:null,be=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:rt.workingColorSpace,Ie=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Ge=zt.get(H.envMap||Ue,Ie),Xe=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,ot=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Oe=!!V.morphAttributes.position,st=!!V.morphAttributes.normal,At=!!V.morphAttributes.color,xt=Wn;if(H.toneMapped){if(B===null||B.isXRRenderTarget===!0)xt=R.toneMapping}let _t=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Kt=_t!==void 0?_t.length:0,Fe=We.get(H),rn=T.state.lights;if(J===!0){if(oe===!0||M!==Y){let yt=M===Y&&H.id===ne;Z.setState(H,M,yt)}}let dt=!1,Pi=!1;if(H.version===Fe.__version){if(Fe.needsLights&&Fe.lightsStateVersion!==rn.state.version)dt=!0;else if(k.isBatchedMesh&&Fe.batching===!1)dt=!0;else if(!k.isBatchedMesh&&Fe.batching===!0)dt=!0;else if(k.isBatchedMesh&&Fe.batchingColor===!0&&k._colorsTexture===null)dt=!0;else if(k.isBatchedMesh&&Fe.batchingColor===!1&&k._colorsTexture!==null)dt=!0;else if(k.isInstancedMesh&&Fe.instancing===!1)dt=!0;else if(!k.isInstancedMesh&&Fe.instancing===!0)dt=!0;else if(k.isSkinnedMesh&&Fe.skinning===!1)dt=!0;else if(!k.isSkinnedMesh&&Fe.skinning===!0)dt=!0;else if(k.isInstancedMesh&&Fe.instancingColor===!0&&k.instanceColor===null)dt=!0;else if(k.isInstancedMesh&&Fe.instancingColor===!1&&k.instanceColor!==null)dt=!0;else if(k.isInstancedMesh&&Fe.instancingMorph===!0&&k.morphTexture===null)dt=!0;else if(k.isInstancedMesh&&Fe.instancingMorph===!1&&k.morphTexture!==null)dt=!0;else if(Fe.envMap!==Ge)dt=!0;else if(H.fog===!0&&Fe.fog!==Se)dt=!0;else if(Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==Z.numPlanes||Fe.numIntersection!==Z.numIntersection))dt=!0;else if(Fe.vertexAlphas!==Xe)dt=!0;else if(Fe.vertexTangents!==ot)dt=!0;else if(Fe.morphTargets!==Oe)dt=!0;else if(Fe.morphNormals!==st)dt=!0;else if(Fe.morphColors!==At)dt=!0;else if(Fe.morphTargetsCount!==Kt)dt=!0;else if(Fe.numLightProbeGrids!==dh(T.state.lightProbeGridArray))dt=!0;else if(Fe.outputColorSpace!==be||Fe.toneMapping!==xt)Pi=!0}else dt=!0,Fe.__version=H.version;let Qt=Fe.currentProgram;if(dt===!0||Pi===!0){if(Qt=Pi===!0?Uf(H,L,k,be,xt):er(H,L,k),P&&H.isNodeMaterial)P.onUpdateProgram(H,Qt,Fe)}let ra=!1,_i=!1,Li=!1,ht=Qt.getUniforms(),Vt=Fe.uniforms;if(ye.useProgram(Qt.program))ra=!0,_i=!0,Li=!0;if(H.id!==ne)ne=H.id,_i=!0;if(ra||Y!==M){if(ye.buffers.depth.getReversed()&&M.reversedDepth!==!0)M._reversedDepth=!0,M.updateProjectionMatrix();ht.setValue(N,"projectionMatrix",M.projectionMatrix),ht.setValue(N,"viewMatrix",M.matrixWorldInverse);let Ht=ht.map.cameraPosition;if(Ht!==void 0)Ht.setValue(N,Pe.setFromMatrixPosition(M.matrixWorld));if(Ct.logarithmicDepthBuffer)ht.setValue(N,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2));if(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)ht.setValue(N,"isOrthographic",M.isOrthographicCamera===!0);if(Y!==M)Y=M,_i=!0,Li=!0}if(Fe.needsLights){if(rn.state.sunShadowMap.length>0)ht.setValue(N,"sunShadowMap",rn.state.sunShadowMap,Ze);if(rn.state.directionalShadowMap.length>0)ht.setValue(N,"directionalShadowMap",rn.state.directionalShadowMap,Ze);if(rn.state.spotShadowMap.length>0)ht.setValue(N,"spotShadowMap",rn.state.spotShadowMap,Ze);if(rn.state.pointShadowMap.length>0)ht.setValue(N,"pointShadowMap",rn.state.pointShadowMap,Ze)}if(k.isSkinnedMesh){ht.setOptional(N,k,"bindMatrix"),ht.setOptional(N,k,"bindMatrixInverse");let yt=k.skeleton;if(yt){if(yt.boneTexture===null)yt.computeBoneTexture();ht.setValue(N,"boneTexture",yt.boneTexture,Ze)}}if(k.isBatchedMesh){if(ht.setOptional(N,k,"batchingTexture"),ht.setValue(N,"batchingTexture",k._matricesTexture,Ze),ht.setOptional(N,k,"batchingIdTexture"),ht.setValue(N,"batchingIdTexture",k._indirectTexture,Ze),ht.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null)ht.setValue(N,"batchingColorTexture",k._colorsTexture,Ze)}let An=V.morphAttributes;if(An.position!==void 0||An.normal!==void 0||An.color!==void 0)He.update(k,V,Qt);if(_i||Fe.receiveShadow!==k.receiveShadow)Fe.receiveShadow=k.receiveShadow,ht.setValue(N,"receiveShadow",k.receiveShadow);if((H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&L.environment!==null)Vt.envMapIntensity.value=L.environmentIntensity;if(Vt.dfgLUT!==void 0)Vt.dfgLUT.value=ev();if(_i){if(ht.setValue(N,"toneMappingExposure",R.toneMappingExposure),Fe.needsLights)Of(Vt,Li);if(Se&&H.fog===!0)ie.refreshFogUniforms(Vt,Se);if(ie.refreshMaterialUniforms(Vt,H,xe,ce,T.state.transmissionRenderTarget[M.id]),Fe.needsLights&&Fe.numLightProbeGrids>0){let yt=S,Ht=0;for(let Bn of T.state.lightProbeGridArray){if(Bn.texture===null)continue;yt.textures[Ht]=Bn.texture,yt.min[Ht]=Bn.boundingBox.min,yt.max[Ht]=Bn.boundingBox.max,yt.resolution[Ht]=Bn.resolution,yt.intensity[Ht]=Bn.intensity,Ht++}for(let Bn in yt)yt[Bn].length=Ht;Vt.probesSH.value=yt.textures,Vt.probesMin.value=yt.min,Vt.probesMax.value=yt.max,Vt.probesResolution.value=yt.resolution,Vt.probesIntensity.value=yt.intensity}Yr.upload(N,fh(Fe),Vt,Ze)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0)Yr.upload(N,fh(Fe),Vt,Ze),H.uniformsNeedUpdate=!1;if(H.isSpriteMaterial)ht.setValue(N,"center",k.center);if(ht.setValue(N,"modelViewMatrix",k.modelViewMatrix),ht.setValue(N,"normalMatrix",k.normalMatrix),ht.setValue(N,"modelMatrix",k.matrixWorld),H.uniformsGroups!==void 0){let yt=H.uniformsGroups;for(let Ht=0,Bn=yt.length;Ht<Bn;Ht++){let gh=yt[Ht];Te.update(gh,Qt),Te.bind(gh,Qt)}}return Qt}function Of(M,L){M.ambientLightColor.needsUpdate=L,M.sunLights.needsUpdate=L,M.sunLightShadows.needsUpdate=L,M.directionalLights.needsUpdate=L,M.directionalLightShadows.needsUpdate=L,M.pointLights.needsUpdate=L,M.pointLightShadows.needsUpdate=L,M.spotLights.needsUpdate=L,M.spotLightShadows.needsUpdate=L,M.rectAreaLights.needsUpdate=L,M.hemisphereLights.needsUpdate=L}function Bf(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(M,L,V){let H=We.get(M);if(H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1)H.__useRenderToTexture=!1;We.get(M.texture).__webglTexture=L,We.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:V,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,L){let V=We.get(M);V.__webglFramebuffer=L,V.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(M,L=0,V=0){B=M,q=L,j=V;let H=null,k=!1,Se=!1;if(M){let be=We.get(M);if(be.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(N.FRAMEBUFFER,be.__webglFramebuffer),te.copy(M.viewport),Re.copy(M.scissor),_e=M.scissorTest,ye.viewport(te),ye.scissor(Re),ye.setScissorTest(_e),ne=-1;return}else if(be.__webglFramebuffer===void 0)Ze.setupRenderTarget(M);else if(be.__hasExternalTextures)Ze.rebindTextures(M,We.get(M.texture).__webglTexture,We.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Xe=M.depthTexture;if(be.__boundDepthTexture!==Xe){if(Xe!==null&&We.has(Xe)&&(M.width!==Xe.image.width||M.height!==Xe.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(M)}}let Ie=M.texture;if(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)Se=!0;let Ge=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget){if(Array.isArray(Ge[L]))H=Ge[L][V];else H=Ge[L];k=!0}else if(M.samples>0&&Ze.useMultisampledRTT(M)===!1)H=We.get(M).__webglMultisampledFramebuffer;else if(Array.isArray(Ge))H=Ge[V];else H=Ge;te.copy(M.viewport),Re.copy(M.scissor),_e=M.scissorTest}else te.copy(he).multiplyScalar(xe).round(),Re.copy(ve).multiplyScalar(xe).round(),_e=Ee;if(V!==0)H=G;if(ye.bindFramebuffer(N.FRAMEBUFFER,H))ye.drawBuffers(M,H);if(ye.viewport(te),ye.scissor(Re),ye.setScissorTest(_e),k){let be=We.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+L,be.__webglTexture,V)}else if(Se){let be=L;for(let Ie=0;Ie<M.textures.length;Ie++){let Ge=We.get(M.textures[Ie]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,V,be)}}else if(M!==null&&V!==0){let be=We.get(M.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,be.__webglTexture,V)}ne=-1};function mh(M){let L=We.get(M);if(L.__readFormat!==M.format||L.__readType!==M.type)L.__readFormat=M.format,L.__readType=M.type,L.__formatReadable=Ct.textureFormatReadable(M.format),L.__typeReadable=Ct.textureTypeReadable(M.type);return L}if(this.readRenderTargetPixels=function(M,L,V,H,k,Se,Ue,be=0){if(!(M&&M.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ue!==void 0)Ie=Ie[Ue];if(Array.isArray(Ie))Ie=Ie[0];if(Ie){let Ge=ye.getBoundFramebuffer(N.READ_FRAMEBUFFER);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);try{let Xe=M.textures[be],{format:ot,type:Oe}=Xe;if(M.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+be);let st=mh(Xe);if(st.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(st.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(L>=0&&L<=M.width-H&&(V>=0&&V<=M.height-k))N.readPixels(L,V,H,k,re.convert(ot),re.convert(Oe),Se)}finally{ye.bindFramebuffer(N.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(M,L,V,H,k,Se,Ue,be=0){if(!(M&&M.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=We.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ue!==void 0)Ie=Ie[Ue];if(Array.isArray(Ie))Ie=Ie[0];if(Ie)if(L>=0&&L<=M.width-H&&(V>=0&&V<=M.height-k)){let Ge=ye.getBoundFramebuffer(N.READ_FRAMEBUFFER);ye.bindFramebuffer(N.READ_FRAMEBUFFER,Ie);let Xe=M.textures[be],{format:ot,type:Oe}=Xe;if(M.textures.length>1)N.readBuffer(N.COLOR_ATTACHMENT0+be);let st=mh(Xe);if(st.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(st.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.bufferData(N.PIXEL_PACK_BUFFER,Se.byteLength,N.STREAM_READ),N.readPixels(L,V,H,k,re.convert(ot),re.convert(Oe),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(N.READ_FRAMEBUFFER,Ge);let xt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await td(N,xt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,At),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Se),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(At),N.deleteSync(xt),Se}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,L=null,V=0){let H=Math.pow(2,-V),k=Math.floor(M.image.width*H),Se=Math.floor(M.image.height*H),Ue=L!==null?L.x:0,be=L!==null?L.y:0;Ze.setTexture2D(M,0),ye.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,V,0,0,Ue,be,k,Se),ye.unbindTexture()},this.copyTextureToTexture=function(M,L,V=null,H=null,k=0,Se=0){let Ue,be,Ie,Ge,Xe,ot,Oe,st,At,xt=M.isCompressedTexture?M.mipmaps[Se]:M.image;if(V!==null)Ue=V.max.x-V.min.x,be=V.max.y-V.min.y,Ie=V.isBox3?V.max.z-V.min.z:1,Ge=V.min.x,Xe=V.min.y,ot=V.isBox3?V.min.z:0;else{let ht=Math.pow(2,-k);if(Ue=Math.floor(M.width*ht),be=Math.floor(M.height*ht),M.isDataArrayTexture)Ie=xt.depth;else if(M.isData3DTexture)Ie=Math.floor(xt.depth*ht);else Ie=1;Ge=0,Xe=0,ot=0}if(H!==null)Oe=H.x,st=H.y,At=H.z;else Oe=0,st=0,At=0;let _t=re.convert(L.format),Kt=re.convert(L.type),Fe;if(L.isData3DTexture)Ze.setTexture3D(L,0),Fe=N.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)Ze.setTexture2DArray(L,0),Fe=N.TEXTURE_2D_ARRAY;else Ze.setTexture2D(L,0),Fe=N.TEXTURE_2D;ye.activeTexture(N.TEXTURE0),ye.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,L.flipY),ye.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ye.pixelStorei(N.UNPACK_ALIGNMENT,L.unpackAlignment);let rn=ye.getParameter(N.UNPACK_ROW_LENGTH),dt=ye.getParameter(N.UNPACK_IMAGE_HEIGHT),Pi=ye.getParameter(N.UNPACK_SKIP_PIXELS),Qt=ye.getParameter(N.UNPACK_SKIP_ROWS),ra=ye.getParameter(N.UNPACK_SKIP_IMAGES);ye.pixelStorei(N.UNPACK_ROW_LENGTH,xt.width),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt.height),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Ge),ye.pixelStorei(N.UNPACK_SKIP_ROWS,Xe),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,ot);let _i=M.isDataArrayTexture||M.isData3DTexture,Li=L.isDataArrayTexture||L.isData3DTexture;if(M.isDepthTexture){let ht=We.get(M),Vt=We.get(L),An=We.get(ht.__renderTarget),yt=We.get(Vt.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,An.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Ht=0;Ht<Ie;Ht++){if(_i)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(M).__webglTexture,k,ot+Ht),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.get(L).__webglTexture,Se,At+Ht);N.blitFramebuffer(Ge,Xe,Ge+Ue,Xe+be,Oe,st,Oe+Ue,st+be,N.DEPTH_BUFFER_BIT,N.NEAREST)}ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||We.has(M)){let ht=We.get(M),Vt=We.get(L);ye.bindFramebuffer(N.READ_FRAMEBUFFER,O),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,F);for(let An=0;An<Ie;An++){if(_i)N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ht.__webglTexture,k,ot+An);else N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ht.__webglTexture,k);if(Li)N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Vt.__webglTexture,Se,At+An);else N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Vt.__webglTexture,Se);if(k!==0)N.blitFramebuffer(Ge,Xe,Ge+Ue,Xe+be,Oe,st,Oe+Ue,st+be,N.COLOR_BUFFER_BIT,N.NEAREST);else if(Li)N.copyTexSubImage3D(Fe,Se,Oe,st,At+An,Ge,Xe,Ue,be);else N.copyTexSubImage2D(Fe,Se,Oe,st,Ge,Xe,Ue,be)}ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(Li)if(M.isDataTexture||M.isData3DTexture)N.texSubImage3D(Fe,Se,Oe,st,At,Ue,be,Ie,_t,Kt,xt.data);else if(L.isCompressedArrayTexture)N.compressedTexSubImage3D(Fe,Se,Oe,st,At,xt.width,xt.height,Ie,_t,xt.data);else N.texSubImage3D(Fe,Se,Oe,st,At,Ue,be,Ie,_t,Kt,xt);else if(M.isDataTexture)N.texSubImage2D(N.TEXTURE_2D,Se,Oe,st,Ue,be,_t,Kt,xt.data);else if(M.isCompressedTexture)N.compressedTexSubImage2D(N.TEXTURE_2D,Se,Oe,st,xt.width,xt.height,_t,xt.data);else N.texSubImage2D(N.TEXTURE_2D,Se,Oe,st,Ue,be,_t,Kt,xt);if(ye.pixelStorei(N.UNPACK_ROW_LENGTH,rn),ye.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt),ye.pixelStorei(N.UNPACK_SKIP_PIXELS,Pi),ye.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),ye.pixelStorei(N.UNPACK_SKIP_IMAGES,ra),Se===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0)N.generateMipmap(Fe);ye.unbindTexture()},this.initRenderTarget=function(M){if(We.get(M).__webglFramebuffer===void 0)Ze.setupRenderTarget(M)},this.initTexture=function(M){if(M.isCubeTexture)Ze.setTextureCube(M,0);else if(M.isData3DTexture)Ze.setTexture3D(M,0);else if(M.isDataArrayTexture||M.isCompressedArrayTexture)Ze.setTexture2DArray(M,0);else Ze.setTexture2D(M,0);ye.unbindTexture()},this.resetState=function(){q=0,j=0,B=null,ye.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}}var Xs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class bn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var tv=new Hs(-1,1,1,-1,0,1);class tf extends ct{constructor(){super();this.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ze([0,2,0,0,2,0],2))}}var nv=new tf;class es{constructor(e){this._mesh=new at(nv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Hc extends bn{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof ft)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=fi.clone(e.uniforms),this.material=new ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new es(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class So extends bn{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class Gc extends bn{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class kc{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new Ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hc(Xs),this.copyPass.material.blending=si,this.timer=new mo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(So!==void 0){if(r instanceof So)n=!0;else if(r instanceof Gc)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var Zr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Wc extends bn{constructor(){super();this.isOutputPass=!0,this.uniforms=fi.clone(Zr.uniforms),this.material=new Wr({name:Zr.name,uniforms:this.uniforms,vertexShader:Zr.vertexShader,fragmentShader:Zr.fragmentShader}),this._fsQuad=new es(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},rt.getTransfer(this._outputColorSpace)===gt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Sr)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===br)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Er)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===ki)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===wr)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Ar)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Tr)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var nf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class ts extends bn{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Ft(s,r,{type:Xt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new Ft(s,r,{type:Xt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Ft(s,r,{type:Xt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=nf;this.highPassUniforms=fi.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new ft({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new se(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fi.clone(Xs.uniforms),this.blendMaterial=new ft({uniforms:this.copyUniforms,vertexShader:Xs.vertexShader,fragmentShader:Xs.fragmentShader,premultipliedAlpha:!0,blending:Zt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new qt,this._fsQuad=new es(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=ts.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=ts.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new ft({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new se(0.5,0.5)},direction:{value:new se(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}ts.BlurDirectionX=new se(1,0);ts.BlurDirectionY=new se(0,1);var iv=[[0,3,5,7,10],[0,2,3,7,8],[0,2,4,7,9]],sv=[[45,41,48,43],[40,43,38,36],[43,47,40,45]],qn=(e)=>440*2**((e-69)/12);class Vc{constructor(){this.muted=!1,this.engines=new Map,this.step=0,this.mode=0,this.intense=!1}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:0.5;let n=t.createDynamicsCompressor();this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0.32,this.music.connect(this.master);let i=t.createBuffer(1,t.sampleRate,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=i,this.nextAt=t.currentTime+0.1,setInterval(()=>this.sequence(),60)}toggle(){if(this.muted=!this.muted,this.start(),this.master)this.master.gain.value=this.muted?0:0.5;return this.muted}tone(e,t,n,i="square",s=0.2,r=this.ctx?.currentTime,a=this.master){if(!this.ctx)return;let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(e,r),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+n),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(0.0008,r+n),o.connect(l).connect(a),o.start(r),o.stop(r+n+0.02)}hiss(e,t,n,i=this.ctx?.currentTime,s="bandpass",r=this.master){if(!this.ctx)return;let a=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.buffer=this.noise,o.type=s,o.frequency.value=e,l.gain.setValueAtTime(n,i),l.gain.exponentialRampToValueAtTime(0.0008,i+t),a.connect(o).connect(l).connect(r),a.start(i,Math.random()*0.5,t+0.02)}sequence(){let e=this.ctx;if(e.state!=="running"){this.nextAt=e.currentTime+0.1;return}let t=60/(this.intense?138:104)/4;while(this.nextAt<e.currentTime+0.2){let n=this.step++,i=this.nextAt,s=Math.floor(n/16),r=this.music,a=sv[this.mode][s%4],o=iv[this.mode];if(n%4===0)this.tone(150,42,0.16,"sine",this.intense?0.9:0.4,i,r);if(n%8===4&&this.intense)this.hiss(1800,0.14,0.4,i,"bandpass",r);if(n%2)this.hiss(8000,0.04,0.14,i,"highpass",r);if([0,3,6,8,11,14].includes(n%16))this.tone(qn(a-12),qn(a-12),t*1.7,"sawtooth",0.24,i,r);let l=[0,2,4,1,3,5,2,4][(n+s*3)%8];if(n%16<12||s%2)this.tone(qn(a+12+o[l%5]+(l>4?12:0)),qn(a+12+o[l%5]),t*1.4,"triangle",0.28,i,r);this.nextAt+=t}}engine(e,t,n,i,s){if(!this.ctx)return;let r=this.engines.get(e);if(!r){if(!i)return;let l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),d=this.ctx.createGain();l.type="sawtooth",c.type="triangle",h.type="lowpass",d.gain.value=0,l.connect(h),c.connect(h),h.connect(d).connect(this.master),l.start(),c.start(),r={o:l,o2:c,f:h,g:d},this.engines.set(e,r)}let a=this.ctx.currentTime,o=58+t*3.1+(n?45:0);r.o.frequency.setTargetAtTime(o,a,0.08),r.o2.frequency.setTargetAtTime(o*1.505,a,0.08),r.f.frequency.setTargetAtTime(280+t*22+(n?900:0),a,0.1),r.g.gain.setTargetAtTime(i?0.07/Math.sqrt(s):0,a,0.1)}stopEngine(e){let t=this.engines.get(e);if(!t)return;t.o.stop(),t.o2.stop(),t.g.disconnect(),this.engines.delete(e)}event(e){if(!this.ctx)return;let t=this.ctx.currentTime;switch(e.t){case"spark":this.tone(700+e.v*130,1100+e.v*160,0.1,"triangle",0.22);break;case"boost":this.hiss(900,0.7,0.35),this.tone(180,720,0.45,"sawtooth",0.12);break;case"item":[0,4,9].forEach((n,i)=>this.tone(qn(72+n),qn(74+n),0.12,"square",0.1,t+i*0.05));break;case"hit":this.hiss(400,0.5,0.6),this.tone(500,60,0.6,"square",0.18);break;case"block":this.tone(1300,500,0.3,"sine",0.3);break;case"wave":this.tone(90,420,0.5,"sine",0.5),this.hiss(600,0.5,0.4);break;case"hook":this.tone(1500,260,0.3,"sawtooth",0.14);break;case"fall":this.tone(620,70,1.1,"triangle",0.28);break;case"land":this.tone(130,45,0.18,"sine",0.5);break;case"trick":this.tone(500,1500,0.25,"triangle",0.22);break;case"bump":this.hiss(260,0.13,0.4);break;case"trap":this.tone(320,160,0.2,"square",0.12);break;case"lap":[0,7,12].forEach((n,i)=>this.tone(qn(69+n),qn(69+n),0.2,"triangle",0.25,t+i*0.1));break;case"finish":[0,4,7,12,16].forEach((n,i)=>this.tone(qn(64+n),qn(64+n),0.35,"square",0.13,t+i*0.11));break;case"count":this.tone(e.v?440:880,e.v?440:880,e.v?0.2:0.6,"square",0.2);break}}}var ns=3500;class Xc{constructor(e){this.pos=new Float32Array(ns*3),this.colr=new Float32Array(ns*4),this.size=new Float32Array(ns),this.vel=new Float32Array(ns*3),this.meta=new Float32Array(ns*4),this.next=0;let t=new ct;t.setAttribute("position",new wt(this.pos,3).setUsage(Pr)),t.setAttribute("aColor",new wt(this.colr,4).setUsage(Pr)),t.setAttribute("aSize",new wt(this.size,1).setUsage(Pr)),this.points=new Ds(t,new ft({transparent:!0,depthWrite:!1,blending:Zt,uniforms:{scale:{value:600}},vertexShader:`attribute vec4 aColor; attribute float aSize; varying vec4 c; uniform float scale;
        void main(){ c = aColor; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(aSize * scale / max(-m.z, .5), 160.); }`,fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); gl_FragColor = vec4(c.rgb * (a * a + smoothstep(.35, 0., d)) * c.a, 1.); }"})),this.points.frustumCulled=!1,this.scene=e,e.add(this.points),this.rings=[],this.beams=new Map,this.trails=new Map,this.tmp=new De}emit(e,t,n,i,s,r,a,o,l,c=0){let h=this.next;this.next=(h+1)%ns,this.pos.set([e,t,n],h*3),this.vel.set([i,s,r],h*3),this.tmp.set(a),this.colr.set([this.tmp.r*1.6,this.tmp.g*1.6,this.tmp.b*1.6,1],h*4),this.meta.set([o,o,c,l],h*4)}burst(e,t,n,i,{life:s=0.7,size:r=0.5,gravity:a=9,up:o=0.6}={}){for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random()*2-1,d=Math.sqrt(1-h*h),u=i*(0.4+Math.random()*0.6);this.emit(e.x,e.y+0.6,e.z,Math.cos(c)*d*u,(h*0.5+o)*u,Math.sin(c)*d*u,t,s*(0.5+Math.random()*0.5),r,a)}}shockwave(e,t,n=22){let i=new at(new kr(0.82,1,64).rotateX(-Math.PI/2),new qt({color:new De(t).multiplyScalar(2.5),transparent:!0,blending:Zt,depthWrite:!1,side:Mt}));i.position.set(e.x,e.y+0.8,e.z),this.scene.add(i),this.rings.push({m:i,t:0,radius:n})}beam(e,t,n,i){let s=this.beams.get(e);if(!s){let a=new St(1,1,1,6,1,!0).rotateX(Math.PI/2);s=new at(a,new qt({color:new De("#7df9ff").multiplyScalar(2.6),transparent:!0,opacity:0.8,blending:Zt,depthWrite:!1})),this.beams.set(e,s),this.scene.add(s)}s.position.copy(t).add(n).multiplyScalar(0.5),s.lookAt(n);let r=0.08+Math.sin(i*40)*0.03;s.scale.set(r,r,t.distanceTo(n)),s.userData.seen=i}trail(e,t,n,i){let r=this.trails.get(e);if(!r){let c=new ct,h=[];c.setAttribute("position",new wt(new Float32Array(312),3)),c.setAttribute("color",new wt(new Float32Array(312),3));for(let u=0;u<2;u++)for(let _=0;_<25;_++){let m=(u*26+_)*2;h.push(m,m+1,m+2,m+1,m+3,m+2)}c.setIndex(h);let d=new at(c,new qt({vertexColors:!0,transparent:!0,blending:Zt,depthWrite:!1,side:Mt}));d.frustumCulled=!1,this.scene.add(d),r={m:d,hist:[[],[]]},this.trails.set(e,r)}let a=r.m.geometry.attributes.position,o=r.m.geometry.attributes.color,l=this.tmp.set(n);t.forEach((c,h)=>{let d=r.hist[h];if(d[0]&&Math.hypot(d[0].x-c.x,d[0].z-c.z)>12)d.length=0;d.unshift({x:c.x,y:c.y,z:c.z,a:i}),d.length=Math.min(d.length,26);for(let u=0;u<26;u++){let _=d[Math.min(u,d.length-1)],m=(h*26+u)*2,x=0.11*(1-u/26),f=u<d.length?_.a*(1-u/26)**2:0;a.setXYZ(m,_.x,_.y+x,_.z),a.setXYZ(m+1,_.x,_.y-x,_.z),o.setXYZ(m,l.r*f,l.g*f,l.b*f),o.setXYZ(m+1,l.r*f,l.g*f,l.b*f)}}),a.needsUpdate=o.needsUpdate=!0}dropTrail(e){let t=this.trails.get(e);if(!t)return;this.scene.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),this.trails.delete(e)}update(e,t){let{pos:n,vel:i,meta:s,colr:r,size:a}=this;for(let o=0;o<ns;o++){let l=o*4,c=o*3;if(s[l]<=0){a[o]=0;continue}s[l]-=e;let h=Math.max(0,s[l]/s[l+1]);i[c+1]-=s[l+2]*e,n[c]+=i[c]*e,n[c+1]+=i[c+1]*e,n[c+2]+=i[c+2]*e,r[l+3]=h,a[o]=s[l+3]*(0.4+0.6*h)}for(let o of["position","aColor","aSize"])this.points.geometry.attributes[o].needsUpdate=!0;this.rings=this.rings.filter((o)=>{if(o.t+=e/0.55,o.t>=1)return this.scene.remove(o.m),o.m.geometry.dispose(),o.m.material.dispose(),!1;return o.m.scale.setScalar(1+o.radius*(1-(1-o.t)**2)),o.m.material.opacity=1-o.t,!0});for(let o of this.beams.values())o.visible=o.userData.seen===t}}var Jr=(e)=>`<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${e}</svg>`,sf={turbo:Jr('<path d="M24 4c8 7 10 16 7 25H17C14 20 16 11 24 4Z" fill="#ff7a3d" stroke="#ffd9c2"/><circle cx="24" cy="18" r="4" fill="#fff"/><path d="M18 35l-3 9M24 35v9M30 35l3 9" stroke="#ffd166"/>'),falle:Jr('<circle cx="24" cy="24" r="8" fill="#ff3d6e"/><path d="M24 5a19 19 0 0 1 17 11M43 28a19 19 0 0 1-13 14M20 43A19 19 0 0 1 6 29M8 14a19 19 0 0 1 8-7" stroke="#ff8fab"/>'),haken:Jr('<path d="M6 42 25 23" stroke="#7df9ff"/><path d="M22 14c8-7 18-3 19 6M34 26c-7 8-1 16-1 16M22 14l12 12" stroke="#d6fdff"/>'),welle:Jr('<circle cx="24" cy="24" r="4" fill="#c4b5fd"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18" stroke="#c4b5fd"/><path d="M8 8a23 23 0 0 0 0 32M40 8a23 23 0 0 1 0 32" stroke="#8b5cf6"/>'),schild:Jr('<path d="M24 4 41 11v12c0 11-8 18-17 21C15 41 7 34 7 23V11Z" fill="#35f0a055" stroke="#8ff7cf"/><path d="m16 24 6 6 11-12" stroke="#fff"/>')},rf={turbo:"Turbo",falle:"Magnetfalle",haken:"Greifhaken",welle:"Schallwelle",schild:"Schild"};var dn=(e)=>document.getElementById(e),Yn=(e,t)=>{let n=document.createElement("div");return n.className=e,t?.append(n),n},Ai=(e,t)=>{if(e.textContent!==t)e.textContent=t},af=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;function of(e){if(e<=1)return[1,1];if(e===2)return[2,1];if(e<=4)return[2,2];if(e<=6)return[3,2];if(e<=9)return[3,3];return[4,3]}class qc{constructor(){this.views=[],this.signature=""}layout(e,t,n){let i=e.map((s)=>`${s.mode}:${s.id}`).join()+t+n;if(i===this.signature)return;this.signature=i,dn("views").replaceChildren(),this.views=e.map((s,r)=>{let a=Yn(`view${e.length>1?" split":""}${s.mode==="chase"?"":" cam"}`,dn("views"));if(Object.assign(a.style,{left:`${r%t/t*100}%`,top:`${Math.floor(r/t)/n*100}%`,width:`${100/t}%`,height:`${100/n}%`}),s.mode!=="chase")return{tag:s.mode==="watch"?Yn("tag",a):null};let o={box:a,note:Yn("note",a),who:Yn("who",a),lap:Yn("lap",a),place:Yn("place",a),speed:Yn("speed",a),mod:Yn("module",a)};o.cells=Yn("cells",o.mod);for(let c=0;c<5;c++)o.cells.append(document.createElement("b"));o.slot=Yn("slot",o.mod),o.mini=Object.assign(document.createElement("canvas"),{className:"mini",width:360,height:360}),a.append(o.mini);let l=document.createElement("i");return o.whoText=document.createElement("span"),o.who.append(l,o.whoText),o.swatch=l,o.lapText=document.createTextNode(""),o.lapTime=document.createElement("small"),o.lap.append(o.lapText,o.lapTime),o.placeText=document.createTextNode(""),o.placeOf=document.createElement("small"),o.place.append(o.placeText,o.placeOf),o})}update(e,t,n,i){let s=this.views[e];if(!s||!t)return;if(!s.box){if(s.tag)Ai(s.tag,`Live: ${t.name}`);return}Ai(s.whoText,t.name),s.swatch.style.background=t.color;let r=`${t.place}.`;if(s.placeText.data!==r)s.placeText.data=r;Ai(s.placeOf,`/ ${n.karts.length}`),s.place.style.color=["#ffd166","#e6ecff","#ffb08a"][t.place-1]??"#fff";let a=t.fin===null?`Runde ${t.lap}/${n.laps}`:"ZIEL!";if(s.lapText.data!==a)s.lapText.data=a;Ai(s.lapTime,af(t.fin??n.time));let o=`${Math.round(Math.abs(t.v)*4.2)} km/h`;if(Ai(s.speed,o),[...s.cells.children].forEach((l,c)=>l.classList.toggle("on",c<t.sparks||Boolean(t.item))),s.item!==t.item)s.item=t.item,s.slot.innerHTML=t.item?sf[t.item]:"",s.slot.classList.toggle("full",Boolean(t.item));if(i&&!s.note.classList.contains("show"))this.note(e,"Falsche Richtung!","#ff5c7a")}note(e,t,n="#ffd166"){let i=this.views[e]?.note;if(!i)return;i.textContent=t,i.style.color=n,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),i.onanimationend=()=>i.classList.remove("show")}center(e){let t=document.createElement("span");t.textContent=e,dn("center").replaceChildren(t),t.onanimationend=()=>t.remove()}setTrack(e){let[i,s,r,a]=[Math.min(...e.x),Math.max(...e.x),Math.min(...e.z),Math.max(...e.z)],o=308/Math.max(s-i,a-r);this.proj=(l,c)=>[180-(l-(i+s)/2)*o,180-(c-(r+a)/2)*o],this.track=e}map(e){let t=this.views.filter((r)=>r.mini);if(!t.length)return;let n=(this.mapSource??=Object.assign(document.createElement("canvas"),{width:360,height:360})).getContext("2d");n.clearRect(0,0,360,360),n.beginPath(),this.track.x.forEach((r,a)=>n.lineTo(...this.proj(r,this.track.z[a]))),n.closePath(),n.lineJoin="round",n.lineWidth=17,n.strokeStyle="#0c0a1ad0",n.stroke(),n.lineWidth=8,n.strokeStyle="#ffffffcc",n.stroke();let[i,s]=this.proj(this.track.x[0],this.track.z[0]);n.fillStyle="#ff7a3d",n.fillRect(i-12,s-3,24,6);for(let r of[...e].sort((a,o)=>Number(o.bot)-Number(a.bot))){let[a,o]=this.proj(r.x,r.z);n.beginPath(),n.arc(a,o,r.bot?8:12,0,7),n.fillStyle=r.color,n.fill(),n.lineWidth=3,n.strokeStyle=r.bot?"#0c0a1a":"#fff",n.stroke()}for(let r of t){let a=r.mini.getContext("2d");a.clearRect(0,0,360,360),a.drawImage(this.mapSource,0,0)}}panels(e,t,n){let i=e.phase==="lobby",s=e.phase==="finished",r=e.karts.filter((o)=>!o.bot);dn("lobby").hidden=!i,dn("result").hidden=!s,dn("join").hidden=!i&&!s,document.body.classList.toggle("race",!i&&!s);let a=JSON.stringify([e.phase,e.track,e.round,e.karts.map((o)=>[o.id,o.name,o.color,s&&o.points,s&&o.fin])]);if(a===this.panelSig)return;if(this.panelSig=a,i)dn("tracks").replaceChildren(...t.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o.name,c.className=l===e.track?"on":"",c.onclick=()=>n({type:"track",index:l}),c})),dn("players").replaceChildren(...r.map((o)=>{let l=document.createElement("li");return l.textContent=o.name,l.style.borderColor=o.color,l})),dn("start").disabled=!r.length,Ai(dn("start"),r.length?"START":"QR-Code mit dem Handy scannen");if(s){let o=[...e.karts].sort((l,c)=>l.place-c.place);Ai(dn("resultTitle"),`${o[0].name} gewinnt!`),Ai(dn("next"),`WEITER: ${t[(e.track+1)%t.length].name}`),dn("resultRows").replaceChildren(...o.map((l)=>{let c=document.createElement("tr");c.className=l.bot?"":"me";let h=[`${l.place}.`,l.name,l.fin===null?"–":af(l.fin),String(l.points)].map((u)=>{let _=document.createElement("td");return _.textContent=u,_}),d=document.createElement("i");return d.style.background=l.color,h[1].prepend(d),c.append(...h),c}))}}}var $r=new I;function En(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;$r.copy(t),$r[i]=0,$r.normalize();let c=0.5*a/(a+o),h=1-$r.angleTo(e)/l;if(Math.sign($r[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class qs extends it{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new I,l=new I,c=new I(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,_=h.length/6,m=new I,x=0.5/r;for(let f=0,p=0;f<h.length;f+=3,p+=2)switch(o.fromArray(h,f),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[f+0]=c.x*Math.sign(o.x)+l.x*s,h[f+1]=c.y*Math.sign(o.y)+l.y*s,h[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/_)){case 0:m.set(1,0,0),u[p+0]=En(m,l,"z","y",s,n),u[p+1]=1-En(m,l,"y","z",s,t);break;case 1:m.set(-1,0,0),u[p+0]=1-En(m,l,"z","y",s,n),u[p+1]=1-En(m,l,"y","z",s,t);break;case 2:m.set(0,1,0),u[p+0]=1-En(m,l,"x","z",s,e),u[p+1]=En(m,l,"z","x",s,n);break;case 3:m.set(0,-1,0),u[p+0]=1-En(m,l,"x","z",s,e),u[p+1]=1-En(m,l,"z","x",s,n);break;case 4:m.set(0,0,1),u[p+0]=1-En(m,l,"x","y",s,e),u[p+1]=1-En(m,l,"y","x",s,t);break;case 5:m.set(0,0,-1),u[p+0]=En(m,l,"x","y",s,e),u[p+1]=1-En(m,l,"y","x",s,t);break}}static fromJSON(e){return new qs(e.width,e.height,e.depth,e.segments,e.radius)}}function Zn(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new ct;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,_=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;if(r[m]===void 0)r[m]=[];r[m].push(d.attributes[m]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==e[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;if(a[m]===void 0)a[m]=[];a[m].push(d.morphAttributes[m]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(n)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let _=e[u].index;for(let m=0;m<_.count;++m)d.push(_.getX(m)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=lf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let _=[];for(let x=0;x<a[h].length;++x)_.push(a[h][x][u]);let m=lf(_);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function lf(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?xn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new wt(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,_=h.count;u<_;u++)for(let m=0;m<n;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var rv=new Float64Array(1),Hb=new Int32Array(rv.buffer);function hf(e,t=3.4,n=26){let i=[],s=[];for(let[a,o,l,c]of e)for(let h=0;h<n;h++){let d=h/n*Math.PI*2,u=Math.cos(d),_=Math.sin(d),m=(x)=>Math.sign(x)*Math.abs(x)**(2/t);i.push(m(u)*o,(l+c)/2+m(_)*(c-l)/2,a)}for(let a=0;a<e.length-1;a++)for(let o=0;o<n;o++){let l=a*n+o,c=a*n+(o+1)%n;s.push(l,c,l+n,c,c+n,l+n)}for(let[a,o]of[[0,!0],[e.length-1,!1]]){let[l,,c,h]=e[a],d=i.length/3;i.push(0,(c+h)/2,l);for(let u=0;u<n;u++){let _=a*n+u,m=a*n+(u+1)%n;s.push(...o?[d,m,_]:[d,_,m])}}let r=new ct;return r.setAttribute("position",new ze(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var av=hf([[-2.2,0.72,0.42,0.8],[-2.08,0.9,0.3,0.93],[-1.4,1,0.24,0.96],[-0.6,0.93,0.2,0.84],[0.3,0.9,0.2,0.8],[1,0.97,0.21,0.83],[1.6,0.95,0.23,0.72],[2.1,0.8,0.27,0.56],[2.34,0.55,0.32,0.46]]),cf=hf([[-1.95,0.08,0.8,0.86],[-1.5,0.22,0.78,1.06],[-1.05,0.27,0.76,1.22],[-0.92,0.22,0.78,1.16]],2.2,14),ov=new Ot(1,18,12).scale(0.24,0.42,0.66),lv=new St(0.4,0.4,0.3,26).rotateZ(Math.PI/2),cv=new St(0.27,0.24,0.32,20).rotateZ(Math.PI/2),hv=new it(0.34,0.5,0.055),uv=new St(0.98,1.08,0.46,24,1,!0,-0.72,1.44).translate(0,0,-0.86);function uf(e,{paint:t,DARK:n,CHROME:i,lit:s,std:r,glow:a,mesh:o,bake:l}){let c=r("#15161a",{roughness:0.9});e.add(o(av,t),o(cf,t,-0.42),o(cf,t,0.42)),e.add(o(new St(0.68,0.6,0.16,24).scale(1,1,0.92),n,0,0.8,-0.28));for(let d of[-1,1]){for(let u of[1.38,-1.4])e.add(o(ov,t,d*0.88,0.52,u));e.add(o(new it(0.07,0.24,0.1),a("#fff3d0",2.6),d*0.68,0.5,2.18)),e.add(o(new it(0.62,0.035,0.42),n,d*0.55,0.2,2.2)),e.add(o(new it(0.07,0.3,0.08),a("#ff2436",2.2),d*0.74,0.66,-2.16)),e.add(o(new it(0.05,0.3,0.3),n,d*0.6,1.02,-1.98),o(new it(0.1,0.12,0.16),t,d*1.05,0.98,0.42)),e.add(o(new St(0.095,0.095,0.2,14).rotateX(Math.PI/2),i,d*0.3,0.4,-2.2)),e.add(o(new it(0.05,0.05,1.5),s,d*0.93,0.32,0))}e.add(o(new it(1.72,0.045,0.36),n,0,1.18,-2.02),o(new it(0.9,0.16,0.05),n,0,0.37,2.33)),e.add(o(new it(1.2,0.2,0.08),n,0,0.42,-2.18)),l(e);let h=o(uv,new Un({color:"#cfe8f2",roughness:0.05,transparent:!0,opacity:0.3,clearcoat:1,side:Mt,depthWrite:!1}),0,1,0.42);return h.rotation.x=-0.42,e.add(h),[[-1,1.38],[1,1.38],[-1,-1.4],[1,-1.4]].map(([d,u])=>{let _=new Tt,m=new Tt;m.add(o(lv,c),o(cv,n));for(let x=0;x<3;x++){let f=o(hv,i);f.rotation.x=x*Math.PI/3,m.add(f)}return l(m),_.add(m),_.position.set(d*0.95,0.4,u),e.add(_),{steer:_,spin:m,front:u>0}})}function Ys(e){return Math.atan2(Math.sin(e),Math.cos(e))}function dv(e,t,n,i,s){return 0.5*(2*t+(n-e)*s+(2*e-5*t+4*n-i)*s*s+(3*t-e-3*n+i)*s*s*s)}function Kr(e,t,n){let i=e.length,s=e;for(let r=0;r<t;r++)s=s.map((a,o)=>{let l=0;for(let c=-n;c<=n;c++)l+=s[(o+c+i)%i];return l/(n*2+1)});return s}function fv(e){let t=e.points,n=[];for(let f=0;f<t.length;f++){let[p,b,S,E]=[-1,0,1,2].map((T)=>t[(f+T+t.length)%t.length]);for(let T=0;T<60;T++){let w=T/60;n.push([0,1,2].map((g)=>dv(p[g],b[g],S[g],E[g],w)))}}let i=[0];for(let f=0;f<n.length;f++){let p=n[f],b=n[(f+1)%n.length];i.push(i[f]+Math.hypot(b[0]-p[0],b[2]-p[2]))}let s=i[n.length],r=Math.round(s/3),a=[],o=[],l=[];for(let f=0,p=0;f<r;f++){let b=f/r*s;while(i[p+1]<b)p++;let S=(b-i[p])/(i[p+1]-i[p]),E=n[p],T=n[(p+1)%n.length];a.push(E[0]+(T[0]-E[0])*S),o.push(E[1]+(T[1]-E[1])*S),l.push(E[2]+(T[2]-E[2])*S)}a=Kr(a,3,3),o=Kr(o,3,5),l=Kr(l,3,3);let c=0;for(let f=0;f<r;f++)c+=Math.hypot(a[(f+1)%r]-a[f],l[(f+1)%r]-l[f]);let h=c/r,d=a.map((f,p)=>{let b=(p-1+r)%r,S=(p+1)%r;return Math.atan2(a[S]-a[b],l[S]-l[b])}),u=Kr(d.map((f,p)=>Ys(d[(p+1)%r]-d[(p-1+r)%r])/(2*h)),1,2),_=Kr(u.map((f)=>Math.max(-0.3,Math.min(0.3,f*9))),2,4),m=(f,p)=>f.map((b)=>Number(b.toFixed(p))),x=e.jumps.map(({at:f,gap:p})=>[f*c,f*c+p]);return{id:e.id,name:e.name,theme:e.theme,length:c,step:h,halfWidth:e.halfWidth,edge:e.halfWidth+3,x:m(a,3),y:m(o,3),z:m(l,3),h:m(d,5),k:m(u,5),bank:m(_,4),gaps:x,open:e.open.map(([f,p])=>[f*c,p*c]),pads:[...e.jumps.map(({at:f})=>({kind:"jump",s:f*c-5,d:0,w:e.halfWidth+3})),...e.boosts.map(({at:f,d:p})=>({kind:"boost",s:f*c,d:p,w:2.6}))],sparks:e.sparks.flatMap(({at:f,d:p,n:b,dd:S=0})=>Array.from({length:b},(E,T)=>({s:(f*c+T*6)%c,d:p+S*T})))}}function Yc(e,t){return e.find(([n,i])=>t>=n&&t<=i)}function Wt(e,t,n=0){let i=e.x.length,s=(t%e.length+e.length)%e.length/e.step%i,r=Math.floor(s),a=(r+1)%i,o=s-r,l=(h)=>h[r]+(h[a]-h[r])*o,c=e.h[r]+Ys(e.h[a]-e.h[r])*o;return{x:l(e.x)-Math.cos(c)*n,y:l(e.y)+l(e.bank)*n,z:l(e.z)+Math.sin(c)*n,h:c,k:l(e.k),bank:l(e.bank),slope:(e.y[a]-e.y[r])/e.step}}var Zc=[{id:"daemmerinseln",name:"Dämmerinseln",theme:"daemmerung",halfWidth:9,points:[[0,0,0],[0,0,80],[2,3,160],[45,8,228],[118,12,232],[165,13,180],[165,11,105],[212,8,52],[285,6,45],[330,5,-15],[308,6,-92],[232,11,-125],[158,15,-112],[92,11,-158],[28,4,-172],[-4,0,-120],[0,0,-60]],jumps:[{at:0.345,gap:17},{at:0.695,gap:17}],open:[[0.325,0.38],[0.675,0.73]],boosts:[{at:0.09,d:4},{at:0.47,d:-4},{at:0.63,d:3},{at:0.93,d:0}],sparks:[{at:0.05,d:-5,n:5},{at:0.13,d:0,n:5,dd:1},{at:0.24,d:4,n:5},{at:0.39,d:-4,n:5,dd:2},{at:0.52,d:5,n:5},{at:0.58,d:-5,n:5},{at:0.79,d:0,n:5},{at:0.87,d:-4,n:5,dd:2}]},{id:"neonhafen",name:"Neonhafen",theme:"neon",halfWidth:9,points:[[0,0,0],[0,0,85],[32,0,160],[105,3,180],[165,9,138],[165,14,62],[105,16,18],[30,16,18],[-45,16,18],[-120,13,22],[-185,9,-20],[-190,5,-95],[-135,2,-150],[-60,0,-162],[-6,0,-120],[0,0,-60]],jumps:[{at:0.52,gap:18}],open:[[0.49,0.56]],boosts:[{at:0.05,d:-4},{at:0.2,d:4},{at:0.43,d:0},{at:0.8,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.13,d:-4,n:5,dd:2},{at:0.26,d:0,n:5},{at:0.36,d:5,n:5},{at:0.47,d:-5,n:5,dd:1},{at:0.65,d:4,n:5},{at:0.76,d:-5,n:5},{at:0.92,d:0,n:5}]},{id:"polarpass",name:"Polarlicht-Pass",theme:"polar",halfWidth:8.5,points:[[0,0,0],[0,4,85],[-38,12,155],[-115,22,168],[-172,29,118],[-240,31,92],[-305,27,128],[-372,19,98],[-378,11,18],[-315,8,-42],[-232,12,-38],[-172,11,-92],[-165,5,-170],[-92,1,-212],[-18,0,-175],[0,0,-90]],jumps:[{at:0.245,gap:17},{at:0.49,gap:16}],open:[[0.22,0.28],[0.465,0.53]],boosts:[{at:0.06,d:3},{at:0.18,d:-3},{at:0.42,d:3},{at:0.56,d:-4},{at:0.9,d:0}],sparks:[{at:0.03,d:-5,n:5},{at:0.12,d:0,n:5,dd:1},{at:0.2,d:-4,n:5},{at:0.36,d:4,n:5,dd:-2},{at:0.44,d:-5,n:5},{at:0.6,d:4,n:5},{at:0.73,d:0,n:5},{at:0.84,d:-4,n:5,dd:2}]},{id:"herbstwald",name:"Herbstwald",theme:"wald",halfWidth:8,points:[[0,0,0],[0,1,90],[-22,5,170],[-82,12,215],[-152,18,195],[-192,22,132],[-252,26,92],[-325,25,108],[-385,19,62],[-378,13,-20],[-310,9,-62],[-232,9,-38],[-168,7,-68],[-150,4,-138],[-92,1,-190],[-26,0,-165],[0,0,-90]],jumps:[{at:0.445,gap:0}],open:[],boosts:[{at:0.07,d:-3},{at:0.27,d:3},{at:0.6,d:0},{at:0.91,d:3}],sparks:[{at:0.03,d:4,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.21,d:4,n:5},{at:0.33,d:0,n:5},{at:0.4,d:-4,n:5},{at:0.52,d:4,n:5,dd:-2},{at:0.67,d:-4,n:5},{at:0.76,d:0,n:5,dd:1},{at:0.86,d:-4,n:5}]}].map(fv);var Zs=5,Qr=ci.smoothstep,bo=ci.lerp,pv=(e,t)=>Math.sin(e*0.013+1.3)*Math.cos(t*0.011)*9+Math.sin(e*0.031+t*0.024)*4+Math.sin(t*0.057-e*0.043)*1.6;function mv(e,t,n){let i=1/0,s=0,r=0,a=0;for(let f=0;f<e.x.length;f+=2){let p=(e.x[f]-t)**2+(e.z[f]-n)**2;if(p<i)i=p,s=f;let b=1/(p*p+1);r+=e.y[f]*b,a+=b}let o=Math.sqrt(i),l=e.h[s],c=t-e.x[s],h=n-e.z[s],d=c*Math.sin(l)+h*Math.cos(l),u=-c*Math.cos(l)+h*Math.sin(l),m=Wt(e,s*e.step+ci.clamp(d,-6,6),ci.clamp(u,-e.edge-5,e.edge+5)).y-0.55-Qr(o,e.edge+1,e.edge+8)*0.8,x=r/a+pv(t,n)*Qr(o,22,90)+Qr(o,60,230)*26;return{y:bo(m,x,Qr(o,e.edge+6,e.edge+28)),dist:o}}function pi(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=new De(t),s=e.attributes.position,r=[];for(let a=0;a<s.count;a++){let o=n?n(s.getX(a),s.getY(a),s.getZ(a)):1;r.push(i.r*o,i.g*o,i.b*o)}return e.setAttribute("color",new ze(r,3)),e}function df(e){let t=[pi(new St(0.16,0.36,5,6).translate(0,2.5,0),"#4a3728")],n=6;for(let s=0;s<6;s++){let r=s*2.4+e,a=s?1.45:0,o=5+(s*1.7+e)%3.1,l=1.55+(s*0.77+e)%0.75,c=new Mn(l,1),h=c.attributes.position;for(let d=0;d<h.count;d++){let u=h.getX(d),_=h.getY(d),m=h.getZ(d),x=1+Math.sin(u*5+e)*Math.cos(m*4+_*6)*0.17;h.setXYZ(d,u*x,_*x*0.85,m*x)}t.push(pi(c.translate(Math.sin(r)*a,o,Math.cos(r)*a),"#ffffff",(d,u)=>0.5+0.5*Qr(u,3.4,8.6)))}let i=Zn(t);return i.computeVertexNormals(),i}function gv(){let e=[pi(new St(0.14,0.34,3,6).translate(0,1.5,0),"#4b382b")];for(let n=0;n<6;n++){let i=2.35-n*0.36,s=new vn(i,2.6,9,1),r=s.attributes.position;for(let a=0;a<r.count;a++)if(r.getY(a)<0){let o=Math.atan2(r.getX(a),r.getZ(a)),l=0.86+0.2*Math.sin(o*4.5+n*2);r.setXYZ(a,r.getX(a)*l,r.getY(a)-0.3*l,r.getZ(a)*l)}e.push(pi(s.translate(0,3+n*1.5,0),"#ffffff",(a,o,l)=>0.45+0.55*Math.min(1,Math.hypot(a,l)/i)))}let t=Zn(e);return t.computeVertexNormals(),t}function _v(){let e=[],t=[];for(let i=0;i<6;i++){let s=i*1.05,a=Math.sin(s*3)*0.22,o=Math.cos(s*2)*0.22,l=Math.cos(s)*0.07,c=Math.sin(s)*0.07,h=0.55+i%3*0.2;e.push(a-l,0,o-c,a+l,0,o+c,a+Math.sin(s)*0.28,h,o+Math.cos(s)*0.28),t.push(0.45,0.45,0.45,0.45,0.45,0.45,1.15,1.15,1.15)}let n=new ct;return n.setAttribute("position",new ze(e,3)),n.setAttribute("normal",new ze(e.map((i,s)=>s%3===1?1:0),3)),n.setAttribute("color",new ze(t,3)),n}function xv(){let e=[],t=(i,s,r,a,o)=>e.push(pi(new St(0.24,0.24,i,7).rotateZ(Math.PI/2).rotateY(o?Math.PI/2:0).translate(s,r,a),"#8a5a3a"));for(let i=0;i<7;i++){let s=0.25+i*0.45;t(7.4,0,s,2.6),t(7.4,0,s,-2.6),t(5.8,3.4,s+0.22,0,1),t(5.8,-3.4,s+0.22,0,1)}let n=new St(3.1,3.1,6.7,3,1).rotateX(Math.PI/2).rotateY(Math.PI/2).scale(1,0.62,1).translate(0,4.15,0);e.push(pi(n,"#7a4e34"));for(let i of[-1,1])e.push(pi(new it(8.6,0.22,4.5).rotateX(i*0.72).translate(0,4.75,i*1.65),"#4c5a4a"));return e.push(pi(new it(0.9,3,0.9).translate(2,5.9,-0.9),"#77706c")),e.push(pi(new it(1.3,2.3,0.2).translate(-1.4,1.2,2.85),"#3f2a1e")),Zn(e)}function ff({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,bounds:a,updates:o,theme:l}){let[c,h,d,u]=a,m=c-240,x=d-240,f=Math.ceil((h-c+480)/Zs),p=Math.ceil((u-d+480)/Zs),b=new Float32Array((f+1)*(p+1)),S=new Float32Array(b.length),E=new Float32Array(b.length*3),T=[];for(let he=0;he<=p;he++)for(let ve=0;ve<=f;ve++){let Ee=he*(f+1)+ve,W=m+ve*Zs,X=x+he*Zs,J=mv(t,W,X);if(b[Ee]=J.y,S[Ee]=J.dist,E.set([W,J.y,X],Ee*3),ve<f&&he<p)T.push(Ee,Ee+f+1,Ee+1,Ee+1,Ee+f+1,Ee+f+2)}let w=new ct;w.setAttribute("position",new wt(E,3)),w.setIndex(T),w.computeVertexNormals();let g=new bt({color:"#ffffff",roughness:1});g.onBeforeCompile=(he)=>{he.vertexShader=he.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position;`),he.fragmentShader=he.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW;
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
      float f2(vec2 p){ return n2(p) * .5 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.7 + 3.) * .2; }`).replace("#include <color_fragment>",`
        vec2 q = vW.xz; float patch1 = f2(q * .06), fine = f2(q * 1.3);
        vec3 grass = mix(vec3(.10, .15, .035), vec3(.24, .25, .06), fine);
        vec3 litter = mix(vec3(.26, .10, .025), vec3(.50, .25, .05), f2(q * 2.3 + 5.));
        vec3 c = mix(grass, litter, smoothstep(.42, .62, patch1 + (fine - .5) * .3));
        vec2 cell = floor(q * 3.2); float leaf = step(.86, h2(cell)) * smoothstep(.42, .3, length(fract(q * 3.2) - .5)) * smoothstep(.5, .1, fwidth(q.x) * 3.);
        c = mix(c, mix(vec3(.75, .22, .03), vec3(.85, .55, .08), h2(cell + 3.)), leaf * .85);
        diffuseColor.rgb = c;`)};let y=new at(w,g);y.receiveShadow=!0,e.add(y);let R=(he,ve)=>{let Ee=(he-m)/Zs,W=(ve-x)/Zs,X=Math.floor(Ee),J=Math.floor(W);if(X<0||J<0||X>=f||J>=p)return null;let oe=J*(f+1)+X,de=Ee-X,Pe=W-J;return{y:bo(bo(b[oe],b[oe+1],de),bo(b[oe+f+1],b[oe+f+2],de),Pe),dist:S[oe]}},D=(he)=>[c-he+n()*(h-c+he*2),d-he+n()*(u-d+he*2)],P=[],G=[];for(let he=0;he<500&&P.length<6;he++){let[ve,Ee]=D(10),W=R(ve,Ee);if(W.dist<t.edge+13||W.dist>t.edge+26||P.some((oe)=>Math.hypot(oe.x-ve,oe.z-Ee)<90))continue;let X=t.x.map((oe,de)=>[(oe-ve)**2+(t.z[de]-Ee)**2,de]).sort((oe,de)=>oe[0]-de[0])[0][1],J=Math.atan2(t.x[X]-ve,t.z[X]-Ee);P.push({x:ve,y:W.y-0.5,z:Ee,r:J,s:1.15}),G.push({x:ve+Math.sin(J)*3.3+Math.cos(J)*1.5,y:W.y+1.7,z:Ee+Math.cos(J)*3.3-Math.sin(J)*1.5,r:J})}let O=new bt({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,xv(),O,P,s),r(e,new it(1.4,1,0.1),new qt({color:new De("#ffc36b").multiplyScalar(1.8)}),G,!1);let F=[],q=[],j=[],B=[],ne=[],Y=["#d9541e","#e8962a","#c23b1c","#e6b93a","#a9842b","#7f8a35"],te=["#2f5a38","#274c33","#3d6637"],Re=(he)=>he[Math.floor(n()*he.length)];for(let he=0;he<14000&&F.length+q.length+j.length<1500;he++){let[ve,Ee]=D(170),W=R(ve,Ee);if(!W||W.dist<t.edge+4.5)continue;if(W.dist>48&&n()<0.86)continue;if(P.some((oe)=>Math.hypot(oe.x-ve,oe.z-Ee)<10))continue;let X=Math.sin(ve*0.021)+Math.cos(Ee*0.027),J={x:ve,y:W.y-0.25,z:Ee,r:n()*6.28};if(X+n()*1.4>0.95)F.push({...J,s:1.25+n()*1.1,c:Re(te)});else(n()<0.5?q:j).push({...J,s:1.05+n()*0.9,c:Re(Y)})}let _e=new bt({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,gv(),_e,F,s),r(e,df(0.4),_e,q,s),r(e,df(2.1),_e,j,s);for(let he=0;he<t.length;he+=0.55){let ve=n()<0.5?-1:1,Ee=Wt(t,he,ve*(t.edge+1+n()*n()*13)),W=R(Ee.x,Ee.z);if(W.dist<t.edge+0.7)continue;if(ne.push({x:Ee.x,y:W.y-0.05,z:Ee.z,r:n()*6,s:0.8+n()*1.1,c:Re(["#7d8a34","#a89a3f","#5f7a35","#b9873a"])}),n()<0.035&&W.dist>t.edge+2.5)B.push({x:Ee.x,y:W.y,z:Ee.z,r:n()*6,s:0.5+n()*1.2})}r(e,_v(),new bt({vertexColors:!0,roughness:1,side:Mt}),ne,!1),r(e,new di(1,0).scale(1,0.65,0.8),new bt({color:"#7d7f78",roughness:0.95,flatShading:!0}),B,s);let U=[],Q=new I(...l.sun).normalize();for(let he=20;he<t.length;he+=34){let ve=n()<0.5?-1:1,Ee=Wt(t,he+n()*20,ve*(t.edge+3+n()*9));U.push({x:Ee.x,y:Ee.y,z:Ee.z,w:1.6+n()*2.4})}let ae=new Ti(new Nn(1,30).translate(0,13,0),new ft({transparent:!0,depthWrite:!1,blending:Zt,side:Mt,uniforms:{time:i,c:{value:new De(l.sunColor)}},vertexShader:"varying vec2 v; varying float d; void main(){ v = uv; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); d = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying float d; uniform float time; uniform vec3 c;
      void main(){ float x = 1. - abs(v.x * 2. - 1.); gl_FragColor = vec4(c * x * x * smoothstep(0., .3, v.y) * smoothstep(1., .55, v.y) * .16 * (.8 + .2 * sin(time * .7 + v.x * 9.)) * smoothstep(4., 22., d) * smoothstep(150., 60., d), 1.); }`}),U.length),ce=new It,xe=new I(0,1,0),fe=new ln().setFromUnitVectors(xe,new I(Q.x,Math.max(0.9,Q.y),Q.z).normalize()),Ye=new ln().setFromAxisAngle(xe,Math.atan2(Q.x,Q.z)+Math.PI/2);U.forEach((he,ve)=>{ce.position.set(he.x,he.y-1,he.z),ce.quaternion.copy(fe).multiply(Ye),ce.scale.set(he.w,1,1),ce.updateMatrix(),ae.setMatrixAt(ve,ce.matrix)}),e.add(ae)}function Jc(e,{count:t,colors:n,size:i,fall:s,sway:r}){let a=new Float32Array(t*3),o=new Float32Array(t*3),l=new De;for(let d=0;d<t;d++)a.set([Math.random()*70,Math.random()*30,Math.random()*70],d*3),l.set(n[d%n.length]),o.set([l.r,l.g,l.b],d*3);let c=new ct;c.setAttribute("position",new wt(a,3)),c.setAttribute("aColor",new wt(o,3));let h=new Ds(c,new ft({transparent:!0,depthWrite:!1,uniforms:{time:e,scale:{value:600},size:{value:i},fall:{value:s},sway:{value:r}},vertexShader:`attribute vec3 aColor; varying vec3 vC; varying float vA, vR; uniform float time, scale, size, fall, sway;
      void main(){ vec3 b = vec3(70., 30., 70.), q = position; float k = position.x * 7. + position.z; q.y -= time * fall * (.7 + .3 * sin(k)); q.xz += sway * vec2(sin(time * .9 + k), cos(time * .7 + k * 1.3));
        q = mod(q - cameraPosition + b * .5, b) - b * .5 + cameraPosition; vec4 m = viewMatrix * vec4(q, 1.); vC = aColor; vR = time * 2.5 + k; vA = smoothstep(35., 22., -m.z) * smoothstep(1.5, 4., -m.z);
        gl_Position = projectionMatrix * m; gl_PointSize = size * scale / max(-m.z, 1.); }`,fragmentShader:"varying vec3 vC; varying float vA, vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vR), -sin(vR), sin(vR), cos(vR)) * p; p.y *= 1.4 + sin(vR * 1.3) * .7; if (length(p) > .42) discard; gl_FragColor = vec4(vC, vA); }"}));return h.frustumCulled=!1,h}function $c(e,t,n){let i=1/0,s=0;for(let r=0;r<e.x.length;r+=2){let a=(e.x[r]-t)**2+(e.z[r]-n)**2;if(a<i)i=a,s=e.y[r]}return{dist:Math.sqrt(i),y:s}}function vv(e){let t=e;return()=>((t=t*16807%2147483647)-1)/2147483646}var Ao=`
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ s += a*noise(p); p = p*2.03 + 17.; a *= .5; } return s; }
`,yv={daemmerung:{top:"#28245e",mid:"#a8486f",low:"#ff9d5c",fog:"#d67f78",fogDensity:0.0021,sun:[-0.55,0.2,0.8],sunColor:"#ffd9a0",sunPower:3.2,ambient:["#b79cf0","#6b3a4c",1.5],stars:0.35,aurora:0,clouds:1,sea:0,seaA:"#7a3f72",seaB:"#ffb98a",road:"#3a3150",roadAlt:"#463a60",neonL:"#ff7a3d",neonR:"#ffd166",rail:"#ff9d5c",slab:"#2a2138",bloom:0.42,exposure:1},neon:{top:"#04030d",mid:"#1c0f45",low:"#7a1f7e",fog:"#2a1350",fogDensity:0.003,sun:[0.4,0.55,-0.6],sunColor:"#9db4ff",sunPower:1.5,ambient:["#5a4bd0","#1a0f30",1.7],stars:0.8,aurora:0,clouds:0.35,sea:1,seaA:"#070a1e",seaB:"#c026d3",road:"#141627",roadAlt:"#1b1e36",neonL:"#22d3ee",neonR:"#f0359c",rail:"#22d3ee",slab:"#10111f",bloom:0.6,exposure:1.05},polar:{top:"#030f24",mid:"#0f3350",low:"#5fa5b5",fog:"#6fa9bb",fogDensity:0.0023,sun:[0.65,0.35,0.5],sunColor:"#e3f1ff",sunPower:2.3,ambient:["#a5dcff","#41607c",1.5],stars:1,aurora:1,clouds:0.3,sea:2,seaA:"#0a3148",seaB:"#cfeef5",road:"#33506b",roadAlt:"#3d5e7c",neonL:"#5eead4",neonR:"#a78bfa",rail:"#5eead4",slab:"#25394f",bloom:0.42,exposure:1},wald:{vehicle:"roadster",top:"#4f86bd",mid:"#b9cdc9",low:"#ffdf9e",fog:"#dcc592",fogDensity:0.0042,sun:[-0.6,0.34,0.62],sunColor:"#ffdca0",sunPower:4,ambient:["#cfdcf0","#6b5a30",1.35],stars:0,aurora:0,clouds:0.8,sea:null,seaA:"#000",seaB:"#000",road:"#45474a",roadAlt:"#4b4c4e",neonL:"#e9e6da",neonR:"#e9e6da",rail:"#b9bfc4",slab:"#5b5348",bloom:0.26,exposure:0.95}},Pt=(e)=>new De(e),wo=(e,t=2)=>new qt({color:Pt(e).multiplyScalar(t)});function Mv(e){let t=new ft({side:tn,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{time:{value:0},top:{value:Pt(e.top)},mid:{value:Pt(e.mid)},low:{value:Pt(e.low)},sun:{value:new I(...e.sun).normalize()},sunColor:{value:Pt(e.sunColor)},stars:{value:e.stars},aurora:{value:e.aurora},clouds:{value:e.clouds}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:Ao+`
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
      }`}),n=new at(new Ot(1000,48,24),t);return n.frustumCulled=!1,n.renderOrder=-10,n}function Sv(e,t,n){let i=new ft({fog:!1,uniforms:{time:{value:0},a:{value:Pt(e.seaA)},b:{value:Pt(e.seaB)},fogC:{value:Pt(e.fog)},dens:{value:e.fogDensity},sun:{value:new I(...e.sun).normalize()},sunColor:{value:Pt(e.sunColor)}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`#define MODE ${e.sea??0}
`+Ao+`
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
        #else
          vec2 q = p * .035; float w = fbm(q * .8 + time * .008); float crack = abs(fbm(q * 1.9) - .5);
          float ice = smoothstep(.44, .5, w);
          c = mix(a + vec3(0., .12, .1) * fbm(q * 3. + time * .1), b * (.72 + .3 * fbm(q * 5.)), ice);
          c = mix(c, a * 1.7, ice * (1. - smoothstep(.0, .018, crack)) * .7);
        #endif
        float dist = length(cameraPosition - vW); float fg = 1. - exp(-dens * dens * dist * dist * .8);
        gl_FragColor = vec4(mix(c, fogC, clamp(fg, 0., 1.)), 1.);
      }`}),s=new at(new Zi(1500,48),i);return s.rotation.x=-Math.PI/2,s.position.set(t,-36,n),s}function Js(e,t,{skip:n=()=>!1,from:i=0,to:s=e.length,sub:r=2}={}){let a=[],o=[],l=[],c=e.step/r,h=Math.max(1,Math.round((s-i)/c)),d=(s-i)/h;for(let _=0;_<h;_++){let m=i+_*d,x=m+d;if(n((m+x)/2))continue;for(let f=0;f<t.length-1;f++){let p=a.length/3;for(let[b,S]of[[m,t[f]],[m,t[f+1]],[x,t[f]],[x,t[f+1]]]){let E=Wt(e,b,S[0]);a.push(E.x,E.y+S[1],E.z),o.push(S[0],b)}l.push(p,p+1,p+2,p+1,p+3,p+2)}}let u=new ct;return u.setAttribute("position",new ze(a,3)),u.setAttribute("aTrack",new ze(o,2)),u.setIndex(l),u.computeVertexNormals(),u}function bv(e,t,n,i){let s=new bt({color:"#ffffff",roughness:0.55,metalness:0.25});return s.onBeforeCompile=(r)=>{Object.assign(r.uniforms,{time:n,cA:{value:Pt(e.road)},cB:{value:Pt(e.roadAlt)},nL:{value:Pt(e.neonL)},nR:{value:Pt(e.neonR)},hw:{value:t.halfWidth},edge:{value:t.edge}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTrack; varying vec2 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aTrack;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        #define COUNTRY ${i}
        varying vec2 vT; uniform float time, hw, edge; uniform vec3 cA, cB, nL, nR; vec3 roadGlow; float wear; ${Ao}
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
          gravel = mix(gravel, mix(vec3(.62, .2, .04), vec3(.75, .48, .1), fract(lf * 91.)), step(.72, lf));
          c = mix(c, gravel, smoothstep(hw - .1, hw + .35, ad + (noise(vT * 1.7) - .5) * .5));
          roadGlow = vec3(0.);
          if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); c = mix(vec3(.05), vec3(.9), mod(q.x + q.y, 2.)); }
        }
        diffuseColor.rgb = c;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = .28 + .4 * wear;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += roadGlow;`)},s}function Ev(e,t){return new ft({transparent:!0,depthWrite:!1,side:Mt,blending:Zt,uniforms:{time:t,c:{value:Pt(e)}},vertexShader:`attribute vec2 aTrack; varying vec2 vT; varying float vUp; varying float vZ;
      void main(){ vT = aTrack; vUp = float(gl_VertexID % 2); vec4 m = modelViewMatrix * vec4(position, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 vT; varying float vUp, vZ; uniform float time; uniform vec3 c;
      void main(){ float l = smoothstep(.42, .5, abs(fract(vT.y / 2.2 + vUp * .5 - time * .8) - .5)) * smoothstep(120., 20., vZ);
        gl_FragColor = vec4(c * (.10 + l * .4), 1.) * exp(-vZ * .006); }`})}function Tv(e,t){return new ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:t,c:{value:Pt(e)}},vertexShader:"attribute vec2 aTrack; attribute float aSide; varying vec2 vT; varying float vS; void main(){ vT = aTrack; vS = aSide; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vT; varying float vS; uniform float time; uniform vec3 c;
      void main(){ float a = abs(vS); float f = fract(vT.y / 1.7 + a * .8 - time * 2.6);
        float ch = smoothstep(.0, .08, f) * smoothstep(.55, .47, f); float rim = smoothstep(.93, .96, a);
        gl_FragColor = vec4(c * (.35 + ch * 2.4 + rim * 2.), .5 + .5 * max(ch, rim)); }`})}function Eo(e,t,n){return Math.sin(e*1.7+t*2.3)*0.5+Math.sin(t*3.1+n*1.9)*0.3+Math.sin(n*4.3+e*3.7)*0.2}function pf(e,t,n,i){let s=new Mn(1,7),r=s.attributes.position,a=[],[o,l,c]=[Pt(t),Pt(n),Pt(i)];for(let u=0;u<r.count;u++){let _=r.getX(u),m=r.getY(u),x=r.getZ(u),f=1+Eo(_*2+e,m*2,x*2+e)*0.22;if(_*=f,x*=f,m>0)m=Math.min(m*0.35,0.05)+Eo(_*3,e,x*3)*0.02;else{let p=1-0.55*Math.pow(-m,1.3);_*=p,x*=p,m=m*1.5+Eo(_*6,m*5+e,x*6)*0.16}r.setXYZ(u,_,m,x)}if(s.index)s=s.toNonIndexed();s.computeVertexNormals();let h=s.attributes.position,d=s.attributes.normal;for(let u=0;u<h.count;u+=3){let _=(h.getY(u)+h.getY(u+1)+h.getY(u+2))/3,x=_>-0.06&&d.getY(u)>0.3?o.clone().multiplyScalar(0.85+Math.abs(Eo(h.getX(u)*5,1,h.getZ(u)*5))*0.4):l.clone().lerp(c,(Math.sin(_*16+e)+1)/2);for(let f=0;f<3;f++)a.push(x.r,x.g,x.b)}return s.setAttribute("color",new ze(a,3)),s}function To(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=Pt(t),s=[];for(let r=0;r<e.attributes.position.count;r++){let a=n?n(e.attributes.position.getY(r)):1;s.push(i.r*a,i.g*a,i.b*a)}return e.setAttribute("color",new ze(s,3)),e}var wv={daemmerung:()=>{let e=(t,n,i,s,r)=>To(new Mn(s,1).translate(t,n,i),r);return Zn([To(new St(0.16,0.3,2.6,6).translate(0,1.3,0),"#5b3a4a"),e(0,3.4,0,1.4,"#ff7f6b"),e(0.9,2.8,0.3,0.9,"#ffa36c"),e(-0.7,2.9,-0.5,1,"#e85d75")])},polar:()=>Zn([To(new St(0.16,0.24,1,6).translate(0,0.5,0),"#3d3340"),...[0,1,2].map((e)=>To(new vn(1.5-e*0.4,1.9,7).translate(0,1.6+e*1.05,0),"#24606a",(t)=>t>1.2+e*1.05?2.6:0.8))])};function Av(){return Zn([[0,0,1,0],[0.7,0.2,0.6,0.35],[-0.6,-0.3,0.7,-0.3]].map(([e,t,n,i])=>new vn(0.42*n,3.4*n,6).translate(0,1.4*n,0).rotateZ(-i).translate(e,0,t).toNonIndexed()))}function Ri(e,t,n,i,s){if(!i.length)return null;let r=new Ti(t,n,i.length),a=new It;return i.forEach((o,l)=>{if(a.position.set(o.x,o.y,o.z),a.rotation.set(0,o.r??0,0),Array.isArray(o.s))a.scale.set(...o.s);else a.scale.setScalar(o.s??1);if(a.updateMatrix(),r.setMatrixAt(l,a.matrix),o.c)r.setColorAt(l,Pt(o.c))}),r.castShadow=r.receiveShadow=s,r.computeBoundingSphere(),e.add(r),r}function Rv(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=160;let s=i.getContext("2d");s.fillStyle="#0a0818",s.fillRect(0,0,1024,160);for(let o=0;o<64;o++)for(let l=0;l<2;l++)if((o+l)%2)s.fillStyle="#ffffff",s.fillRect(o*16,l*12,16,12),s.fillRect(o*16,136+l*12,16,12);let r=s.createLinearGradient(200,0,824,0);r.addColorStop(0,t),r.addColorStop(1,n),s.fillStyle=r,s.font="italic 900 88px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(e,512,84,980);let a=new Us(i);return a.colorSpace=Ns,a.anisotropy=8,a}function Cv(e){let t=new bt({color:"#12132a",roughness:0.35,metalness:0.6});return t.onBeforeCompile=(n)=>{n.uniforms.time=e,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp = instanceMatrix * vec4(position, 1.); vP = wp.xyz; vN = normal; vSeed = instanceMatrix[3].x * .37 + instanceMatrix[3].z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed; uniform float time; ${Ao}`).replace("#include <emissivemap_fragment>",`
        if (abs(vN.y) < .5) { vec2 uv = vec2((abs(vN.x) > .5 ? vP.z : vP.x) / 2.6, vP.y / 3.2); vec2 id = floor(uv), f = fract(uv);
          float h = hash(id + floor(vSeed)); float on = step(.6, h); float win = smoothstep(.14, .2, f.x) * smoothstep(.86, .8, f.x) * smoothstep(.25, .3, f.y) * smoothstep(.8, .74, f.y);
          float hue = hash(vec2(floor(vSeed), 3.)); vec3 wc = hue < .4 ? vec3(.2, .8, 1.) : hue < .7 ? vec3(1., .25, .7) : vec3(1., .7, .3);
          float flick = .75 + .25 * step(.02, fract(h * 37. + time * .07));
          float far = smoothstep(.9, .3, max(fwidth(uv.x), fwidth(uv.y)));
          totalEmissiveRadiance += wc * mix(.16, on * win * (.35 + h) * flick, far) * 1.1; }`)},t}function mf(e,{shadows:t}){let n=yv[e.theme],i={value:0},s=new Fr;s.fog=new Ur(n.fog,n.fogDensity);let r=vv(e.name.length*7919+13),a=[],o=Math.min(...e.x),l=Math.max(...e.x),c=Math.min(...e.z),h=Math.max(...e.z),d=(o+l)/2,u=(c+h)/2,_=Mv(n),m=Sv(n,d,u);s.add(_);let x=e.theme==="wald";if(x)m.geometry.dispose(),m.material.dispose();else s.add(m);let[f,p,b]=n.ambient;s.add(new uo(f,p,b));let S=new po(n.sunColor,n.sunPower),E=new I(...n.sun).normalize();E.y=Math.max(E.y,0.55),E.normalize(),S.castShadow=t,S.shadow.mapSize.set(2048,2048),Object.assign(S.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),S.shadow.bias=-0.0006,S.shadow.normalBias=0.05,s.add(S,S.target);let T=(U)=>Yc(e.gaps,U),w=(U)=>T(U)||Yc(e.open,U),g=e.edge,y=[-g,-e.halfWidth,-e.halfWidth/3,e.halfWidth/3,e.halfWidth,g].map((U)=>[U,0]),R=new at(Js(e,y,{skip:T}),bv(n,e,i,x));R.receiveShadow=!0,s.add(R);let D=new at(Js(e,[[g,0],[g+0.5,-0.5],[g-1.5,-1.7],[-g+1.5,-1.7],[-g-0.5,-0.5],[-g,0]],{skip:T}),new bt({color:n.slab,roughness:0.6,metalness:0.4,side:Mt,flatShading:!0}));if(D.castShadow=t,s.add(D),x){let U=new bt({color:n.rail,metalness:0.75,roughness:0.42,side:Mt});for(let Q of[-1,1]){let ae=Q*(g+0.15),ce=Q*(g+0.02),xe=new at(Js(e,[[ae,0.5],[ce,0.58],[ce,0.68],[ae,0.76],[ce,0.84],[ce,0.94],[ae,1.02]],{skip:w}),U);xe.castShadow=t,s.add(xe)}}else for(let U of[-1,1]){let Q=U<0?n.neonL:n.neonR,ae=U*(g+0.15);s.add(new at(Js(e,[[ae-0.13,1.15],[ae,1.3],[ae+0.13,1.15],[ae-0.13,1.15]],{skip:w}),wo(Q,1.5))),s.add(new at(Js(e,[[ae,0.1],[ae,1.15]],{skip:w}),Ev(Q,i)))}let P=[];for(let U=0;U<e.length;U+=x?6:12)if(!w(U))for(let Q of[-1,1]){let ae=Wt(e,U,Q*(g+0.15));P.push({x:ae.x,y:ae.y+0.6,z:ae.z,r:ae.h})}Ri(s,x?new it(0.16,1.1,0.16).translate(0,-0.2,0):new it(0.35,1.5,0.6),new bt({color:n.slab,metalness:0.7,roughness:0.3}),P,t);for(let U of e.pads){let Q=U.kind==="jump",ae=Q?e.halfWidth:U.w,ce=Q?0.05:0.04,xe=Js(e,[[U.d-ae,ce],[U.d,ce],[U.d+ae,ce]],{from:U.s-3,to:U.s+(Q?5:3),sub:3}),fe=xe.attributes.aTrack;xe.setAttribute("aSide",new ze(Array.from({length:fe.count},(Ye,he)=>(fe.getX(he)-U.d)/ae),1)),s.add(new at(xe,Tv(Q?"#ffb020":"#35f0a0",i)))}let G=new Dn(g+1.6,0.35,8,40,Math.PI),O=new Dn(g+1.15,0.1,6,40,Math.PI),F=new bt({color:n.slab,metalness:0.8,roughness:0.25}),q=[0,...e.pads.filter((U)=>U.kind==="jump").map((U)=>(U.s+3)/e.length),0.16,0.42,0.6,0.84];q.slice(0,x?1:q.length).forEach((U,Q)=>{let ae=Wt(e,U*e.length+(Q?0:1.6)),ce=new Tt,xe=new at(G,F);if(xe.castShadow=t,ce.add(xe,new at(O,wo(Q%2?n.neonL:n.neonR,x?0.8:2.2))),Q===0){let fe=Rv("TURBO KARTEL",x?"#ffb13d":n.neonR,x?"#e8542a":n.neonL),Ye=new at(new Nn(20,3.1),new qt({map:fe,color:"#a8a8b4"})),he=Ye.clone();Ye.position.set(0,8.6,-0.25),Ye.rotation.y=Math.PI,he.position.set(0,8.6,0.25),ce.add(Ye,he)}ce.position.set(ae.x,ae.y-0.6,ae.z),ce.rotation.set(0,ae.h,0),s.add(ce)});let j=(U)=>({x:o-U+r()*(l-o+U*2),z:c-U+r()*(h-c+U*2)}),B=null;if(e.theme==="polar")B=Jc(i,{count:900,colors:["#ffffff"],size:0.1,fall:2.2,sway:1.2});if(x)B=Jc(i,{count:260,colors:["#d9541e","#e8a02a","#c23b1c","#b98a2e"],size:0.26,fall:1.3,sway:1.6}),ff({scene:s,track:e,rnd:r,clock:i,shadows:t,scatter:Ri,bounds:[o,l,c,h],updates:a,theme:n});else if(e.theme==="neon"){let U=[],Q=[];for(let W=0;W<900&&U.length<230;W++){let X=j(260),J=9+r()*15,oe=9+r()*15,de=$c(e,X.x,X.z);if(de.dist<g+Math.max(J,oe)*0.75+3)continue;let Pe=de.dist<60?38+r()*45:50+r()*120;U.push({x:X.x,y:-36+Pe/2,z:X.z,s:[J,Pe,oe]}),Q.push({x:X.x,y:-36+Pe+0.2,z:X.z,s:[J*1.03,0.5,oe*1.03],c:["#22d3ee","#f0359c","#ffb020","#8b5cf6"][W%4]})}Ri(s,new it(1,1,1),Cv(i),U,!1),Ri(s,new it(1,1,1),new qt({color:new De(1.5,1.5,1.5)}),Q,!1);let ae=90,ce=new Ti(new it(0.9,0.5,3.4),new qt,ae),xe=Array.from({length:ae},(W,X)=>(ce.setColorAt(X,Pt(X%2?"#ff4d6d":"#d9f2ff").multiplyScalar(2)),{axis:X%2,lane:r()*700-350,y:34+X%4*9+r()*2,o:r()*1000,v:22+r()*18}));ce.frustumCulled=!1,s.add(ce);let fe=new ut,Ye=new ln,he=new I(1,1,1),ve=new I,Ee=new I(0,1,0);a.push((W)=>{xe.forEach((X,J)=>{let oe=(X.o+W*X.v)%1000-500;ve.set(d+(X.axis?oe:X.lane),X.y,u+(X.axis?X.lane:oe)),ce.setMatrixAt(J,fe.compose(ve,Ye.setFromAxisAngle(Ee,X.axis?Math.PI/2:0),he))}),ce.instanceMatrix.needsUpdate=!0})}else{let U=e.theme==="polar",Q=[1,2,3].map((W)=>U?pf(W*3.3,"#e6f6ff","#4b6f8f","#8fc1d8"):pf(W*3.3,"#4fae8d","#6b4257","#a8606a")),ae=[[],[],[]],ce=[],xe=[],fe=[];for(let W=0;W<900&&ae.flat().length<95;W++){let X=j(230),J=9+r()*r()*46,oe=$c(e,X.x,X.z),de;if(oe.dist>J*1.25+g+3)de=oe.dist>140?-20+r()*60:oe.y-7+r()*9;else if(J<30)de=oe.y-13-r()*5;else continue;if(ae.flat().some((Ne)=>Math.hypot(Ne.x-X.x,Ne.z-X.z)<(Ne.r0+J)*1.05))continue;ae[W%3].push({...X,y:de,r0:J,r:r()*6.28,s:[J,J*(0.7+r()*0.4),J]});let Pe=oe.dist<J*1.25+g+3;for(let Ne=0;Ne<J*0.75;Ne++){let Qe=r()*6.28,$e=Math.sqrt(r())*J*0.72,lt={x:X.x+Math.sin(Qe)*$e,y:de+J*0.02,z:X.z+Math.cos(Qe)*$e,r:r()*6};if(r()<(U?0.35:0.16))xe.push({...lt,s:(0.7+r()*1.5)*(U&&!Pe?1.9:1),c:U?"#9fe8ff":["#ff9df0","#ffd166"][Ne%2]});else ce.push({...lt,s:1+r()*1.1})}if(!U&&J>20&&!Pe&&fe.length<7)fe.push({x:X.x,y:de,z:X.z})}let Ye=new bt({vertexColors:!0,roughness:0.92,flatShading:!0});if(Q.forEach((W,X)=>Ri(s,W,Ye,ae[X],t)),Ri(s,wv[e.theme](),new bt({vertexColors:!0,roughness:0.85,flatShading:!0}),ce,t),Ri(s,Av(),new Un({color:"#ffffff",emissive:U?"#2a86a8":"#7a2f6a",emissiveIntensity:0.7,roughness:0.12,metalness:0.1,clearcoat:1,flatShading:!0}),xe,t),U){let W=[];for(let X=0;X<300&&W.length<46;X++){let J=j(170),oe=5+r()*11;if($c(e,J.x,J.z).dist>oe+g+8)W.push({...J,y:4+r()*10,r:r()*6,s:[oe,50+r()*50,oe]})}Ri(s,new St(0.12,1,1,6,5).toNonIndexed(),new Un({color:"#a9e0f2",emissive:"#114b66",roughness:0.18,metalness:0.15,clearcoat:1,flatShading:!0}),W,t)}let he=new bt({color:"#fff1dc",roughness:0.7,side:Mt}),ve=new bt({color:"#f3d9c0",roughness:0.8,flatShading:!0}),Ee=new bt({color:"#c4475d",roughness:0.7,flatShading:!0});for(let W of fe){let X=new Tt,J=new Tt,oe=new at(new St(1.7,2.7,9,8).translate(0,4.5,0),ve),de=new at(new vn(2.3,3,8).translate(0,10.4,0),Ee);for(let Pe=0;Pe<4;Pe++)J.add(new at(new it(1.3,7,0.12).translate(0.5,4,0).rotateZ(Pe*Math.PI/2),he));J.position.set(0,9,2.5),X.add(oe,de,J),X.traverse((Pe)=>Pe.castShadow=t),X.position.set(W.x,W.y,W.z),X.rotation.y=r()*6,X.scale.setScalar(1.5),s.add(X),a.push((Pe)=>J.rotation.z=Pe*0.7+W.x)}}if(B)s.add(B);let ne=new Ji(0.62).scale(0.75,1.25,0.75),Y=new Ti(ne,new bt({color:"#ffd34d",emissive:"#ffab1a",emissiveIntensity:1.7,roughness:0.2,metalness:0.3,flatShading:!0}),e.sparks.length);Y.frustumCulled=!1;let te=e.sparks.map((U)=>Wt(e,U.s,U.d)).map((U)=>({...U,y:U.y+1.25})),Re=e.sparks.map(()=>1);s.add(Y);let _e=new It;return{scene:s,theme:n,sparkPos:te,focusSun(U){S.target.position.copy(U),S.position.copy(U).addScaledVector(E,120)},setPointScale(U){if(B)B.material.uniforms.scale.value=U},setShadows(U){S.castShadow=U},followCamera(U){_.position.copy(U)},update(U,Q,ae){i.value=U,_.material.uniforms.time.value=U,m.material.uniforms.time.value=U;for(let ce of a)ce(U);te.forEach((ce,xe)=>{Re[xe]+=((ae.has(xe)?0:1)-Re[xe])*Math.min(1,Q*(ae.has(xe)?30:6)),_e.position.set(ce.x,ce.y+Math.sin(U*2.6+xe)*0.18,ce.z),_e.rotation.y=U*2.2+xe*0.5,_e.scale.setScalar(Math.max(0.0001,Re[xe])),_e.updateMatrix(),Y.setMatrixAt(xe,_e.matrix)}),Y.instanceMatrix.needsUpdate=!0},environment(U){let Q=new Gs(U),ae=new Fr;ae.add(_);let ce=Q.fromScene(ae,0,0.1,2000);s.add(_),s.environment=ce.texture,s.environmentIntensity=0.4,Q.dispose(),this.envTarget=ce},dispose(){this.envTarget?.dispose(),s.traverse((U)=>{U.geometry?.dispose();for(let Q of[U.material].flat())Q?.map?.dispose(),Q?.dispose();if(U.isInstancedMesh||U.isLight)U.dispose?.()})}}}var gf=new Map,xf=(e,t)=>gf.get(e)??gf.set(e,t()).get(e),mi=(e,t)=>xf(`glow${e}${t}`,()=>wo(e,t)),Jt=(e,t={})=>xf(`std${e}${JSON.stringify(t)}`,()=>new bt({color:e,roughness:0.5,...t}));function jc(e){let t=new Map;for(let n of[...e.children]){if(!n.isMesh||n.userData.wing)continue;n.updateMatrix();let i=n.geometry.clone().applyMatrix4(n.matrix);if(i.index)i=i.toNonIndexed();for(let s of Object.keys(i.attributes))if(s!=="position"&&s!=="normal"&&!(s==="color"&&n.material.vertexColors))i.deleteAttribute(s);t.set(n.material,[...t.get(n.material)??[],i]),e.remove(n)}for(let[n,i]of t)e.add(new at(Zn(i),n))}var is=Jt("#1b1e2b",{metalness:0.75,roughness:0.32}),eh=Jt("#c9d3e6",{metalness:1,roughness:0.16}),qe=(e,t,n=0,i=0,s=0)=>{let r=new at(e,t);return r.position.set(n,i,s),r};function Iv(){let e=new Bs;e.moveTo(0,2.1),e.bezierCurveTo(0.45,2,0.6,1.2,0.72,0.5),e.bezierCurveTo(0.85,-0.2,0.95,-0.7,0.8,-1.5),e.lineTo(-0.8,-1.5),e.bezierCurveTo(-0.95,-0.7,-0.85,-0.2,-0.72,0.5),e.bezierCurveTo(-0.6,1.2,-0.45,2,0,2.1);let t=new zs(e,{depth:0.3,bevelEnabled:!0,bevelThickness:0.14,bevelSize:0.12,bevelSegments:4,curveSegments:14});t.rotateX(Math.PI/2).translate(0,0.62,0);let n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getZ(i),r=n.getY(i);n.setY(i,0.32+(r-0.32)*(1.15-Math.max(0,s)*0.3)+Math.max(0,s)*0.02)}return t.computeVertexNormals(),t}var Pv=Iv(),Lv=new Fs(0.24,2.3,6,14).rotateX(Math.PI/2),Nv=new it(0.75,0.08,0.36),Dv=new St(0.3,0.38,0.9,18).rotateX(Math.PI/2),Uv=new Dn(0.29,0.065,8,24),Fv=new Zi(0.27,20).rotateY(Math.PI),_f=new vn(0.25,1,14,1,!0).rotateX(-Math.PI/2).translate(0,0,-0.5),Ov=new Ot(0.52,20,12,0,Math.PI*2,0,Math.PI/2),Bv=(()=>{let e=new Bs;return e.moveTo(0,0),e.lineTo(0.85,0),e.lineTo(0.15,0.8),e.lineTo(-0.22,0.85),e.closePath(),new zs(e,{depth:0.05,bevelEnabled:!0,bevelSize:0.02,bevelThickness:0.02,bevelSegments:1}).rotateY(-Math.PI/2)})(),Kc=new Ot(0.1,12,10);function Qc(e,t,n,i,s=1,r="#ffffff"){for(let a of[-i,i]){let o=qe(Kc,Jt(r,{roughness:0.15}),a,t,n);o.scale.setScalar(s);let l=qe(Kc,Jt("#0c0a18",{roughness:0.05}),a*0.96,t,n+0.055*s);l.scale.setScalar(0.62*s);let c=qe(Kc,mi("#ffffff",1.2),a*0.96+0.025,t+0.035*s,n+0.105*s);c.scale.setScalar(0.2*s),e.add(o,l,c)}}var zv=[function(t){let n=new Tt;n.add(qe(new qs(0.62,0.4,0.42,3,0.1),eh,0,0.1,0)),n.add(qe(new qs(0.86,0.68,0.66,4,0.14),Jt("#eef2ff",{roughness:0.3}),0,0.66,0)),n.add(qe(new qs(0.68,0.48,0.1,3,0.05),Jt("#070a16",{roughness:0.08}),0,0.66,0.32));let i=mi(t,2.2);for(let s of[-0.17,0.17])n.add(qe(new it(0.1,0.17,0.02),i,s,0.71,0.38));return n.add(qe(new it(0.22,0.045,0.02),i,0,0.53,0.38)),n.add(qe(new St(0.02,0.02,0.35),is,0.2,1.15,0),qe(new Ot(0.075,12,8),i,0.2,1.35,0)),n},function(t){let n=new Tt,i=new Gr([[0,-0.25],[0.12,-0.2],[0.42,0.15],[0.52,0.5],[0.42,0.85],[0.16,1.02],[0,1.04]].map(([h,d])=>new se(h,d)),22),s=i.attributes.position,r=[],a=new De("#fdf3e3"),o=new De("#a64fb8"),l=new De;for(let h=0;h<s.count;h++)l.copy(a).lerp(o,ci.smoothstep(s.getY(h),0.35,0.85)),r.push(l.r,l.g,l.b);i.setAttribute("color",new ze(r,3)),n.add(qe(i,Jt("#fff",{vertexColors:!0})));let c=new Ot(0.5,10,8).scale(0.26,1,0.08).translate(0,0.45,0);for(let h=0;h<5;h++){let d=qe(c,Jt(h%2?"#5cc46a":"#3e9d5b"),0,0.98,0);d.rotation.set(-0.35-h%2*0.25,0,(h-2)*0.42,"YXZ"),n.add(d)}return Qc(n,0.58,0.44,0.17,1.25),n.add(qe(new Dn(0.42,0.075,8,22).rotateX(Math.PI/2),Jt(t),0,0.2,0)),n},function(t){let n=new Tt,i=new Un({color:t,emissive:t,emissiveIntensity:0.45,roughness:0.15,transparent:!0,opacity:0.78,clearcoat:1});n.add(qe(new Ot(0.5,24,14,0,6.3,0,1.75),i,0,0.6,0)),n.add(qe(new Ot(0.2,14,10),mi("#fff3c4",1.3),0,0.72,-0.08));for(let r=0;r<7;r++){let a=r/7*6.28;n.add(qe(new Fs(0.05,0.42,3,6),i,Math.sin(a)*0.32,0.28,Math.cos(a)*0.32))}Qc(n,0.62,0.45,0.17,1.1);let s=new Un({color:"#dff6ff",roughness:0.03,transparent:!0,opacity:0.16,clearcoat:1,depthWrite:!1});return n.add(qe(new Ot(0.74,24,16),s,0,0.58,0)),n},function(t){let n=new Tt,i=Jt("#f1dfc8",{roughness:1,flatShading:!0});n.add(qe(new Mn(0.42,2),Jt("#c79f7a",{roughness:1,flatShading:!0}),0,0.12,0)),n.add(qe(new Mn(0.43,2),i,0,0.72,0));for(let r=0;r<9;r++){let a=r/9*6.28;n.add(qe(new Mn(0.17,0),i,Math.sin(a)*0.36,0.38,Math.cos(a)*0.34))}Qc(n,0.75,0.34,0.2,1.6,"#2a1c33");let s=new Ot(0.5,14,8).scale(0.9,1.1,0.06);for(let r of[-1,1]){let a=qe(s,Jt(t,{roughness:0.6}),r*0.55,0.5,-0.32);a.rotation.set(0.2,r*0.5,-r*0.7),a.userData.wing=r;let o=qe(new vn(0.075,0.6,5).translate(0,0.3,0),Jt("#8a5f49"),r*0.15,1.08,0.05);o.rotation.set(0.35,0,-r*0.5),n.add(a,o)}return n},function(t){let n=new Tt,i=Jt("#6e7389",{roughness:0.9,flatShading:!0});n.add(qe(new di(0.46),i,0,0.12,0));let s=qe(new di(0.44),i,0,0.76,0.04);s.scale.set(1.15,0.9,1),n.add(s,qe(new it(0.78,0.15,0.26),Jt("#52566b",{flatShading:!0}),0,0.93,0.32));let r=mi(t,2.6);for(let a of[-0.19,0.19])n.add(qe(new it(0.17,0.09,0.05),r,a,0.79,0.45));n.add(qe(new Ji(0.14),r,0,0.22,0.43));for(let a of[-1,1])n.add(qe(new di(0.23),i,a*0.55,0.28,0.1));return n}];function Hv(e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let i=n.getContext("2d");i.font="800 50px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#0a0818dd",i.strokeText(e,256,48,480),i.fillStyle=t,i.fillText(e,256,48,480);let s=new Us(n);s.colorSpace=Ns;let r=new Qa(new zr({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.scale.set(4.6,0.86,1),r.position.y=3.3,r}var Gv=new ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor = vec4(0., 0., .02, .55 * smoothstep(1., .25, length(v))); }"}),kv=(e)=>new ft({transparent:!0,depthWrite:!1,blending:Zt,uniforms:{c:{value:new De(e)},time:{value:0}},vertexShader:"varying vec3 n, e, p; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); p = position; n = normalize(normalMatrix * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, e, p; uniform vec3 c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(n, e)), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.); }`});function Wv(e,t,n){e.add(qe(Pv,t)),e.add(qe(new it(0.22,0.03,2.5),Jt("#f7f7ff",{roughness:0.3}),0,0.79,0.2));let i=qe(new Dn(0.55,0.075,8,28).rotateX(Math.PI/2),is,0,0.8,-0.35);e.add(i,qe(Ov,is,0,0.55,-0.35));for(let s of[-1,1]){e.add(qe(Lv,t,s*1.18,0.3,0.05)),e.add(qe(new it(0.06,0.05,2.2),n,s*1.41,0.3,0.05));for(let a of[0.6,-0.7])e.add(qe(Nv,is,s*0.82,0.38,a));e.add(qe(new Ot(0.1,10,8),mi("#fff6d8",2.5),s*0.3,0.45,2));let r=qe(Bv,t,s*0.86+0.02,0.62,-1.35);r.rotation.z=-s*0.28,e.add(r)}for(let s of[-1,1])e.add(qe(Dv,is,s*0.46,0.5,-1.6),qe(Uv,eh,s*0.46,0.5,-2.06),qe(Fv,n,s*0.46,0.5,-2.05));jc(e)}function vf(e,t,n="sled"){let i=n==="roadster",s=new Tt;s.rotation.order="YXZ";let r=new Tt;r.rotation.order="YXZ",s.add(r);let a=new Un({color:e.color,roughness:0.4,metalness:0.1,clearcoat:0.8,clearcoatRoughness:0.08}),o=mi(e.color,1.7),l=[];if(i)l=uf(r,{paint:a,DARK:is,CHROME:eh,lit:o,std:Jt,glow:mi,mesh:qe,bake:jc});else Wv(r,a,o);let c=[],h=new qt({color:new De(e.color).lerp(new De("#fff"),0.25).multiplyScalar(1.7),transparent:!0,opacity:0.75,blending:Zt,depthWrite:!1,side:Mt});for(let x of[-1,1]){let f=i?qe(_f,h,x*0.3,0.4,-2.28):qe(_f,h,x*0.46,0.5,-2.06);c.push(f),r.add(f)}let d=zv[e.pilot](e.color);jc(d),d.position.set(0,i?0.72:0.86,i?-0.36:-0.35),d.scale.setScalar(i?0.8:1.05),r.add(d),r.traverse((x)=>x.castShadow=t&&!x.material?.transparent);let u=qe(new Ot(2.35,32,20),kv(e.color),0,0.7,0);u.visible=!1,r.add(u);let _=qe(new Nn(4,5.2).rotateX(-Math.PI/2),Gv,0,0.04,0);_.rotation.order="YXZ";let m=Hv(e.name,e.color);return s.add(m),{root:s,body:r,pilot:d,wheels:l,car:i,flames:c,shield:u,under:_,label:m,key:th(e),dispose(){s.traverse((x)=>{if(x.isMesh)x.geometry.dispose();if(x.isSprite)x.material.map.dispose(),x.material.dispose()}),s.removeFromParent(),_.removeFromParent()}}}var th=(e)=>`${e.color}|${e.pilot}|${e.name}`;function yf(){let e=new Tt;e.add(qe(new Ot(0.62,18,12),is,0,0.8,0));let t=new Tt;for(let n=0;n<3;n++){let i=qe(new Dn(1.05,0.07,8,26,4.6),mi(n===1?"#ffb020":"#ff3d6e",2.4));i.rotation.set(n*1.05,n*2.1,0),t.add(i)}return t.position.y=0.8,e.add(t,qe(new Ot(0.3,12,8),mi("#ff3d6e",2.4),0,1.25,0)),e.userData.ring=t,e}var On=(e)=>document.getElementById(e),js=new URLSearchParams(location.search),fn=new qc,Tn=new Vc,Vv=0.075,Xv=["#cfe3ff","#5eead4","#ffb020","#ff4fd8"],ia=[{name:"niedrig",ratio:0.66,post:!1,shadows:!1},{name:"mittel",ratio:1,post:!0,shadows:!1},{name:"hoch",ratio:1.5,post:!0,shadows:!0}],ih=["low","mid","high"].indexOf(js.get("q")),gi=ih>=0?ih:2,bf=ih<0,Rt;try{Rt=new zc({canvas:On("gl"),antialias:!0,powerPreference:"high-performance"})}catch(e){throw On("status").textContent="Dieser Browser unterstützt kein WebGL 2. Bitte einen anderen Browser oder Laptop am TV nutzen.",e}Rt.toneMapping=ki;Rt.shadowMap.type=Gi;class Ef extends bn{constructor(){super();this.needsSwap=!1}render(e,t,n){Lf(n)}}var Jn=null,Ro=null;function rh(){let e=ia[gi];if(Rt.setPixelRatio(Math.min(devicePixelRatio,e.ratio)*(e.ratio<1?e.ratio:1)),Rt.shadowMap.enabled=e.shadows,Jn?.dispose(),Jn=null,e.post)Jn=new kc(Rt,new Ft(4,4,{type:Xt,samples:4})),Ro=new ts(new se(4,4),0.5,0.55,0.92),Jn.addPass(new Ef),Jn.addPass(Ro),Jn.addPass(new Wc);Tf(),wf(ah)}function Tf(){Rt.setSize(innerWidth,innerHeight,!1),Jn?.setPixelRatio(Rt.getPixelRatio()),Jn?.setSize(innerWidth,innerHeight)}addEventListener("resize",Tf);var ah=0,sn=null,$t=null,Lt=null,wn=new Map,ea=new Map;function wf(e){ah=e,sn=Zc[e];for(let t of wn.values())t.dispose();if(wn.clear(),ea.clear(),$t?.dispose(),$t=mf(sn,{shadows:ia[gi].shadows}),$t.environment(Rt),Lt=new Xc($t.scene),Rt.toneMappingExposure=$t.theme.exposure,Ro)Ro.strength=$t.theme.bloom;fn.setTrack(sn),Tn.mode=e%3}var Mf="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Af=(e)=>Array.from({length:e},()=>Mf[Math.floor(Math.random()*Mf.length)]).join(""),Co=/^[A-Z0-9]{4}$/i.test(js.get("room")??"")?js.get("room").toUpperCase():Af(4),qv="tv-"+Af(10);js.set("room",Co);history.replaceState(null,"",`?${js}`);var $s=null,$n=[],ss=null,Nt=null,sh=location.host,Qs=[],Rf=(e)=>{if($s?.readyState===WebSocket.OPEN)$s.send(JSON.stringify(e))};function Cf(){let e=new URLSearchParams({room:Co,pid:qv,watch:"1"});$s=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/turbo-kartel?${e}`),$s.onopen=()=>{On("status").textContent="",$n=[],ss=null},$s.onclose=()=>{On("status").textContent="Verbindung verloren, verbinde neu…",setTimeout(Cf,1500)},$s.onmessage=(t)=>{let n=JSON.parse(t.data);if(n.type==="state")Yv(n)}}function Yv(e){let t=performance.now()/1000,n=e.tick/e.rate,i=t-n;if(ss=ss===null||Math.abs(i-ss)>0.5?i:ss+(i-ss)*0.05,e.phase==="countdown"&&e.count!==Nt?.count&&e.count>0&&e.count<4)fn.center(String(e.count)),Tn.event({t:"count",v:e.count});if(e.phase==="playing"&&Nt?.phase==="countdown")fn.center("LOS!"),Tn.event({t:"count",v:0});if(e.track!==ah)wf(e.track),$n=[];e.t=n,e.byId=new Map(e.karts.map((s)=>[s.id,s]));for(let s of e.events)Qs.push({...s,at:n});if(Qs.length>200)Qs.splice(0,100);if($n.push(e),$n.length>40)$n.shift();Nt=e,Tn.intense=e.phase==="playing"||e.phase==="countdown",fn.panels(e,Zc,Rf)}function If(){let e=`${location.protocol}//${sh}/g/turbo-kartel/pad.html?room=${Co}`;On("room").textContent=Co,On("joinUrl").textContent=e;let t=window.qrcode(0,"M");t.addData(e),t.make(),On("qr").innerHTML=t.createSvgTag({cellSize:4,margin:0,scalable:!0})}function Pf(){if(!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname))return;fetch("/api/info").then((e)=>e.json()).then((e)=>{if(e.advertisedHost&&e.advertisedHost!==sh)sh=e.advertisedHost,If()}).catch(()=>{})}If();Pf();setInterval(Pf,15000);function Zv(e){let t=$n.length-1;while(t>0&&$n[t].t>e)t--;let n=$n[t],i=$n[t+1]??n,s=i===n?0:Math.max(0,Math.min(1,(e-n.t)/(i.t-n.t)));return i.karts.map((r)=>{let a=n.byId.get(r.id);if(!a||Math.hypot(a.x-r.x,a.z-r.z)>9)return r;let o=(c)=>a[c]+(r[c]-a[c])*s,l=r.s-a.s;if(Math.abs(l)>sn.length/2)l-=Math.sign(l)*sn.length;return{...r,x:o("x"),y:o("y"),z:o("z"),v:o("v"),spin:o("spin"),steer:o("steer"),s:a.s+l*s,h:a.h+Ys(r.h-a.h)*s}})}var ta=(e,t,n)=>new I(e,t,n),rs=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function Jv(e,t,n,i,s){let r=wn.get(e.id);if(r&&r.key!==th(e))r.dispose(),r=null;if(!r)r=vf(e,ia[gi].shadows,$t.theme.vehicle),Object.assign(r,{lean:0,yaw:0,pitch:0,roll:0,flame:0.3,trickAt:-9,phase:Math.random()*6}),$t.scene.add(r.root,r.under),wn.set(e.id,r);if(Nt.phase==="lobby"){let x=Wt(sn,5+t%2*1.5,(t-(n-1)/2)*Math.min(3.6,17/n));Object.assign(e,{x:x.x,y:x.y,z:x.z,h:x.h,s:5,v:0})}r.k=e;let a=Wt(sn,e.s),o=e.y-(a.y+0),l=Ys(e.h-a.h);r.pitch=rs(r.pitch,e.air?Math.max(-0.35,Math.min(0.35,-(e.y-(r.lastY??e.y))/Math.max(s,0.001)*0.018)):-Math.atan(a.slope)*Math.cos(l),10,s),r.roll=rs(r.roll,e.air?0:-Math.atan(a.bank)*Math.cos(l),10,s),r.lastY=e.y,r.lean=rs(r.lean,r.car?-e.steer*0.045-e.drift*0.06:e.steer*0.16+e.drift*0.2,9,s);for(let x of r.wheels)if(x.spin.rotation.x+=e.v/0.4*s,x.front)x.steer.rotation.y=-e.steer*0.4+e.drift*0.45;r.yaw=rs(r.yaw,-e.drift*0.48-e.steer*0.1,8,s),r.root.position.set(e.x,e.y+(r.car?0.02:0.32+Math.sin(i*3.1+r.phase)*0.06),e.z),r.root.rotation.set(r.pitch,e.h,r.roll);let c=Math.min(1,(i-r.trickAt)/0.6);r.body.rotation.set(0,r.yaw+(e.spin>0?(1-e.spin/1.1)*Math.PI*4:0),r.lean+(c<1?c*Math.PI*2:0)),r.pilot.rotation.set(Math.sin(i*9+r.phase)*0.025,-e.steer*0.35,e.steer*0.12);for(let x of r.pilot.children)if(x.userData.wing)x.rotation.y=x.userData.wing*(0.5+Math.sin(i*22)*0.35);r.blink=e.safe&&e.spin<=0&&Math.sin(i*38)>0.4,r.flame=rs(r.flame,e.boost>0?r.car?1.7:2.6:r.car?0.001:0.35+Math.abs(e.v)/45,12,s);for(let x of r.flames)x.scale.set(...r.car?[0.45,0.45]:e.boost>0?[1.35,1.35]:[1,1],r.flame*(0.85+Math.random()*0.3));r.shield.visible=e.shield>0&&(e.shield>1.2||Math.sin(i*26)>-0.2),r.shield.material.uniforms.time.value=i,r.under.visible=!e.fall&&!(e.air&&sn.gaps.some(([x,f])=>e.s>x&&e.s<f));let h=[-Math.cos(a.h),Math.sin(a.h)],d=(e.x-a.x)*h[0]+(e.z-a.z)*h[1];e.d=d,r.under.position.set(e.x,a.y+a.bank*d+0.06,e.z),r.under.rotation.set(-Math.atan(a.slope),e.h,-Math.atan(a.bank)),r.under.scale.setScalar(Math.max(0.35,1-Math.max(0,o)*0.12));let u=[Math.sin(e.h+r.yaw),Math.cos(e.h+r.yaw)],_=[-u[1],u[0]],m=(x,f,p)=>ta(e.x-u[0]*x+_[0]*f,e.y+p,e.z-u[1]*x+_[1]*f);r.emit=(r.emit??0)+s*60;while(r.emit>=1){r.emit--;let x=e.v*0.45,f=()=>Math.random()-0.5;if(e.boost>0)for(let p of[-0.46,0.46]){let b=m(2.4,p,0.8);Lt.emit(b.x,b.y,b.z,u[0]*x+f()*3,f()*2,u[1]*x+f()*3,Math.random()<0.5?"#ffb35c":e.color,0.35,0.8)}if(e.drift&&!e.air){let p=m(1.2,e.drift*1.2,0.3),b=Xv[e.lvl];for(let S=0;S<1+e.lvl;S++)Lt.emit(p.x,p.y,p.z,u[0]*x*0.6-_[0]*e.drift*5+f()*5,2+Math.random()*4.5,u[1]*x*0.6-_[1]*e.drift*5+f()*5,b,0.4,0.3+e.lvl*0.1,14)}if(r.car&&!e.air&&e.v>12&&Math.random()<(Math.abs(e.d??0)>sn.halfWidth?0.9:0.12)){let p=m(1.6,f()*1.8,0.2);Lt.emit(p.x,p.y,p.z,u[0]*x*0.7+f()*5,2+Math.random()*3,u[1]*x*0.7+f()*5,Math.random()<0.5?"#a8400f":"#a86a10",0.8,0.22,6)}if(e.spin>0&&Math.random()<0.5){let p=m(0,f()*2,1.8);Lt.emit(p.x,p.y,p.z,f()*4,3,f()*4,"#ffd166",0.5,0.4)}}return Lt.trail(e.id,r.car?[m(2.2,-0.74,0.66),m(2.2,0.74,0.66)]:[m(1.5,-1.3,0.62),m(1.5,1.3,0.62)],r.car?"#ff2436":e.color,e.boost>0?1.7:r.car?0:e.v>25?0.55:0),r}function $v(e,t){let n=wn.get(e.id);if(!n?.k)return;let i=n.root.position,s=Fn.findIndex((r)=>r.mode==="chase"&&r.id===e.id);switch(e.t){case"spark":Lt.burst(i,"#ffd34d",12,7,{life:0.5,size:0.4});break;case"boost":if(s>=0)Fn[s].kick=1;break;case"hit":Lt.burst(i,"#ff5c7a",40,13),Lt.burst(i,"#ffd166",25,9);break;case"block":Lt.shockwave(i,n.k.color,4),Lt.burst(i,n.k.color,25,10);break;case"wave":Lt.shockwave(i,"#a78bfa"),Lt.shockwave(i,n.k.color,15);break;case"land":Lt.burst(i,"#dfe8ff",16,7,{up:0.15,size:0.6,gravity:3});break;case"bump":Lt.burst(i,"#ffe2a8",10,8,{life:0.35,size:0.25});break;case"trick":n.trickAt=t;break;case"finish":for(let r of["#ffd166","#ff7a3d","#5eead4","#f0359c"])Lt.burst(i,r,45,17,{life:1.6,up:1});break}if(s<0)return;if(Tn.event(e),e.t==="hit"||e.t==="bump"||e.t==="land")Fn[s].shake=Math.max(Fn[s].shake,e.t==="hit"?1:0.35);if(e.t==="lap")fn.note(s,e.v===Nt.laps?"Letzte Runde!":`Runde ${e.v}`);if(e.t==="finish")fn.note(s,`${n.k.place}. Platz!`);if(e.t==="hit")fn.note(s,"Erwischt!","#ff5c7a");if(e.t==="block")fn.note(s,"Abgewehrt!","#8ff7cf");if(e.t==="trick")fn.note(s,"Trick!","#5eead4");if(e.t==="item")fn.note(s,rf[e.v],"#ffffff")}var Fn=[],Ci=1,Ks=1,Kv=(e,t)=>({mode:e,id:t,cam:new on(68,1,0.3,2200),yaw:null,shake:0,kick:0,y:0});function Qv(e){let t,n=e.filter((i)=>!i.bot);if(Nt.phase==="lobby")t=[["orbit","lobby"]];else if(Nt.phase==="finished")t=[["winner",e.find((i)=>i.place===1)?.id]];else{t=n.map((i)=>["chase",i.id]),[Ci,Ks]=of(t.length);for(let i=1;t.length<Ci*Ks;i++)t.push(["watch",`P${i}`])}if(t.length===1)Ci=Ks=1;Fn=t.map(([i,s])=>Fn.find((r)=>r.mode===i&&r.id===s)??Kv(i,s)),fn.layout(Fn,Ci,Ks),$t.setShadows(ia[gi].shadows&&Fn.length<=2)}function jv(e,t,n,i){let s=e.cam;s.aspect=i;let r=Nt.karts.filter((a)=>!a.bot).length;if(e.mode==="orbit"){if(r){let a=Wt(sn,5),o=a.h+Math.sin(t*0.22)*0.75,l=Math.min(22,11+r*2.2);s.position.set(a.x+Math.sin(o)*l,a.y+3.6,a.z+Math.cos(o)*l),s.lookAt(a.x,a.y+1.6,a.z),s.setViewOffset(100,100,-14,-4,100,100)}else{let a=Wt(sn,t*26,Math.sin(t*0.3)*12),o=Wt(sn,t*26+45);s.position.set(a.x,a.y+11+Math.sin(t*0.4)*4,a.z),s.lookAt(o.x,o.y+1,o.z),s.clearViewOffset()}s.fov=58}else{let a=e.mode==="watch"?Nt.karts.find((l)=>l.place===Number(e.id.slice(1)))?.id:e.id,o=wn.get(a)?.k;if(!o)return;if(e.shown=o,e.mode==="winner"){let l=o.h+Math.PI+Math.sin(t*0.3)*1.2+Math.PI*0.8;s.position.set(o.x+Math.sin(l)*9,o.y+3.2,o.z+Math.cos(l)*9),s.lookAt(o.x,o.y+1.4,o.z),s.setViewOffset(100,100,-18,0,100,100),s.fov=55}else if(e.mode==="watch"){let l=Wt(sn,o.s+16,Math.sin(t*0.25)*7);if(l.y+=5.5,!e.pos||e.pos.distanceTo(ta(l.x,l.y,l.z))>60)e.pos=ta(l.x,l.y,l.z);e.pos.lerp(ta(l.x,l.y,l.z),1-Math.exp(-3*n)),s.position.copy(e.pos),s.lookAt(o.x,o.y+1,o.z),s.fov=55}else{if(e.yaw===null||Math.hypot(s.position.x-o.x,s.position.z-o.z)>30)e.yaw=o.h,e.y=o.y;e.yaw+=Ys(o.h-o.drift*0.16-e.yaw)*(1-Math.exp(-7.5*n)),e.y=o.fall?e.y:rs(e.y,o.y,12,n);let l=[Math.sin(e.yaw),Math.cos(e.yaw)];e.kick=Math.max(0,e.kick-n*1.2),e.shake=Math.max(0,e.shake-n*2.2);let c=e.shake*e.shake*0.5,h=6.6+Math.abs(o.v)*0.025+e.kick*1.1,d=Wt(sn,o.s).slope;s.position.set(o.x-l[0]*h+(Math.random()-0.5)*c,e.y+3.35-d*h*0.6+(Math.random()-0.5)*c,o.z-l[1]*h),s.lookAt(o.x+l[0]*7,e.y+1.3+d*6,o.z+l[1]*7),s.rotateZ(-o.steer*0.018-o.drift*0.03);let u=i<1.1?80:i>2.2?56:66;e.fov=rs(e.fov??u,u+(o.boost>0?14:0)+Math.max(0,o.v-30)*0.3,6,n),s.fov=e.fov}}s.updateProjectionMatrix()}function Lf(e){let t=e?e.width:Rt.domElement.width,n=e?e.height:Rt.domElement.height,i=Rt.getPixelRatio();if(Rt.setRenderTarget(e),Rt.autoClear=!0,Fn.forEach((s,r)=>{let a=Math.floor(t/Ci),o=Math.floor(n/Ks),l=r%Ci*a,c=n-(Math.floor(r/Ci)+1)*o;if(e)e.viewport.set(l,c,a,o),e.scissor.set(l,c,a,o),e.scissorTest=!0,Rt.setRenderTarget(e);else Rt.setViewport(l/i,c/i,a/i,o/i),Rt.setScissor(l/i,c/i,a/i,o/i),Rt.setScissorTest(!0);let h=s.mode==="chase";for(let[_,m]of wn)m.root.visible=!m.blink&&(!h||_===s.id||m.root.position.distanceTo(s.cam.position)>5.4),m.label.visible=h?_!==s.id&&m.k&&Math.hypot(m.k.x-s.cam.position.x,m.k.z-s.cam.position.z)<75:Nt.phase==="lobby";let d=s.mode==="orbit"||!s.shown?Wt(sn,5):s.shown;$t.focusSun(ta(d.x+Math.sin(d.h)*14,d.y,d.z+Math.cos(d.h)*14)),$t.followCamera(s.cam.position);let u=o/(2*Math.tan(s.cam.fov*Math.PI/360));Lt.points.material.uniforms.scale.value=u,$t.setPointScale(u),Rt.render($t.scene,s.cam)}),e)e.viewport.set(0,0,t,n),e.scissor.set(0,0,t,n),e.scissorTest=!1;else Rt.setScissorTest(!1)}var Sf=performance.now()/1000,jr=0,nh=new Map;function Nf(){requestAnimationFrame(Nf);let e=performance.now()/1000,t=e-Sf,n=Math.min(0.1,t);if(Sf=e,!Nt||!$n.length||!$t)return;let i=e-ss-Vv,s=Zv(i);for(let[c,h]of wn)if(!Nt.byId.has(c))h.dispose(),wn.delete(c),Lt.dropTrail(c),Tn.stopEngine(c);Qv(s),s.forEach((c,h)=>Jv(c,h,s.length,e,n));while(Qs.length&&Qs[0].at<=i)$v(Qs.shift(),e);for(let c of s){let h=wn.get(c.id),d=c.hook&&wn.get(c.hook);if(d)Lt.beam(c.id,h.root.position.clone().setY(h.root.position.y+0.6),d.root.position.clone().setY(d.root.position.y+0.6),e)}let r=new Set(Nt.traps.map((c)=>c.id));for(let c of Nt.traps)if(!ea.has(c.id)){let h=yf();h.position.set(c.x,c.y,c.z),$t.scene.add(h),ea.set(c.id,h)}for(let[c,h]of ea){if(r.has(c)){h.userData.ring.rotation.set(e*1.7,e*2.3,0);continue}Lt.burst(h.position,"#ff3d6e",30,11),$t.scene.remove(h),ea.delete(c)}$t.update(e,n,new Set(Nt.taken)),Lt.update(n,e);let a=innerWidth/Ci/(innerHeight/Ks),o=s.filter((c)=>!c.bot);Fn.forEach((c,h)=>{if(jv(c,e,n,a),c.mode==="orbit"||c.mode==="winner")return;let d=c.shown;if(!d)return;let u=c.mode==="chase"&&d.v>6&&!d.spin&&Math.cos(d.h-Wt(sn,d.s).h)<-0.3;nh.set(c.id,u?(nh.get(c.id)??0)+n:0),fn.update(h,d,Nt,nh.get(c.id)>0.8)});for(let c of o)Tn.engine(c.id,Math.abs(c.v),c.boost>0,Nt.phase==="playing"||Nt.phase==="countdown",o.length);let l=Nt.phase==="playing"||Nt.phase==="countdown";if(l)fn.map(s);if(Jn)Jn.render(n);else Lf(null);if(bf&&l&&gi>0&&!document.hidden&&t<1){if(jr=t>0.027777777777777776?jr+t:Math.max(0,jr-t*2),jr>3)jr=0,gi--,rh()}}var na={sound(){if(!Tn.ctx)Tn.start();else Tn.toggle();document.querySelector('[data-act="sound"]').textContent=Tn.muted?"Ton an (M)":"Ton aus (M)"},quality(){bf=!1,gi=(gi+2)%3,rh(),On("status").textContent=`Grafik: ${ia[gi].name}`,setTimeout(()=>On("status").textContent="",1500)},full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}};for(let e of document.querySelectorAll("[data-act]"))e.onclick=()=>na[e.dataset.act]();addEventListener("keydown",(e)=>{let t=e.key.toLowerCase();if(t==="m")na.sound();if(t==="q")na.quality();if(t==="f")na.full()});On("start").onclick=On("next").onclick=()=>{if(!Tn.ctx)na.sound();Rf({type:"start_round"})};rh();Cf();Nf();if(js.has("debug"))window.__kart={sleds:wn,renderer:Rt,get state(){return Nt},get views(){return Fn}};
