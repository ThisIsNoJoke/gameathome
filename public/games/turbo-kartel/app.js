var Ad="188";var Rd=0,sc=1,Cd=2;var us=1,Id=2,tr=3,nr=0,fn=1,_t=2,ds=0,Xr=1,En=2,rc=3,ac=4,co=5;var ir=100,Pd=101,Ld=102,Dd=103,Nd=104,Ud=200,qr=201,Fd=202,Od=203,Bd=204,zd=205,Hd=206,Gd=207,kd=208,Wd=209,Vd=210,Xd=211,qd=212,Yd=213,Zd=214,$d=0,Jd=1,Kd=2,oc=3,jd=4,Qd=5,ef=6,tf=7,nf=0,sf=1,rf=2,hi=0,lc=1,cc=2,hc=3,uc=4,Yr=5,dc=6,fc=7;var fs=301,Gi=302,Zr=303,$r=304,ho=1000,uo=1001,af=1002,In=1003,fo=1004;var pc=1005;var wn=1006,of=1007;var ui=1008;var Qn=1009,lf=1010,cf=1011,Jr=1012,mc=1013,ki=1014,zn=1015,Hn=1016,gc=1017,xc=1018,ps=1020,hf=35902,po=35899,uf=1021,mo=1022,ei=1023,ms=1026,wi=1027,go=1028,_c=1029,gs=1030,vc=1031;var yc=1033,xo=33776,_o=33777,vo=33778,yo=33779,Mc=35840,Sc=35841,bc=35842,Ec=35843,wc=36196,Tc=37492,Ac=37496,Rc=37488,Cc=37489,Mo=37490,Ic=37491,Pc=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,Hc=37817,Gc=37818,kc=37819,Wc=37820,Vc=37821,Xc=36492,qc=36494,Yc=36495,Zc=36283,$c=36284,So=36285,Jc=36286;var Kc=0,df=1,xs="",sr="srgb",jc="srgb-linear",Qc="linear",It="srgb";var ff=512,pf=513,mf=514,eh=515,gf=516,xf=517,th=518,nh=519;var bo=35048;var ih="300 es",sh=2000;function Am(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Rm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Rm.Float16Array=Float16Array;function Cm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Hr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function _f(){let e=Hr("canvas");return e.style.display="block",e}var Gu={},js=null;function Gr(...e){let t="THREE."+e.shift();if(js)js("log",t,...e);else console.log(t,...e)}function vf(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Ye(...e){e=vf(e);let t="THREE."+e.shift();if(js)js("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Xe(...e){e=vf(e);let t="THREE."+e.shift();if(js)js("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Bn(...e){let t=e.join(" ");if(t in Gu)return;Gu[t]=!0,Ye(...e)}function yf(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Mf={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Ti{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ku=1234567,Fr=Math.PI/180,Qs=180/Math.PI;function Ai(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[e&255]+un[e>>8&255]+un[e>>16&255]+un[e>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function at(e,t,n){return Math.max(t,Math.min(n,e))}function rh(e,t){return(e%t+t)%t}function Im(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Pm(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Or(e,t,n){return(1-n)*e+n*t}function Lm(e,t,n,i){return Or(e,t,1-Math.exp(-n*i))}function Dm(e,t=1){return t-Math.abs(rh(e,t*2)-t)}function Nm(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function Um(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Fm(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Om(e,t){return e+Math.random()*(t-e)}function Bm(e){return e*(0.5-Math.random())}function zm(e){if(e!==void 0)ku=e;let t=ku+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Hm(e){return e*Fr}function Gm(e){return e*Qs}function km(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Wm(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function Kr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Vm(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*p,l*f,o*c);break;case"YXY":e.set(l*f,o*h,l*p,o*c);break;case"ZYZ":e.set(l*p,l*f,o*h,o*c);break;default:Ye("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Eo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ah(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function oh(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Eo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Pn={DEG2RAD:Fr,RAD2DEG:Qs,generateUUID:Ai,clamp:at,euclideanModulo:rh,mapLinear:Im,inverseLerp:Pm,lerp:Or,damp:Lm,pingpong:Dm,smoothstep:Nm,smootherstep:Um,randInt:Fm,randFloat:Om,randFloatSpread:Bm,seededRandom:zm,degToRad:Hm,radToDeg:Gm,isPowerOfTwo:km,ceilPowerOfTwo:Wm,floorPowerOfTwo:Kr,setQuaternionFromProperEuler:Vm,normalize:oh,denormalize:ah};class ce{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pn{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],f=s[r+2],p=s[r+3];if(h!==p||o!==d||l!==u||c!==f){let _=o*d+l*u+c*f+h*p;if(_<0)d=-d,u=-u,f=-f,p=-p,_=-_;let m=1-a;if(_<0.9995){let g=Math.acos(_),v=Math.sin(g);m=Math.sin(m*g)/v,a=Math.sin(a*g)/v,o=o*m+d*a,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a}else{o=o*m+d*a,l=l*m+u*a,c=c*m+f*a,h=h*m+p*a;let g=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=g,l*=g,c*=g,h*=g}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],f=s[r+3];return e[t]=a*f+c*h+o*u-l*d,e[t+1]=o*f+c*d+l*h-a*u,e[t+2]=l*f+c*u+a*d-o*h,e[t+3]=c*f-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),f=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"YXZ":this._x=d*c*h+l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"ZXY":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h-d*u*f;break;case"ZYX":this._x=d*c*h-l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h+d*u*f;break;case"YZX":this._x=d*c*h+l*u*f,this._y=l*u*h+d*c*f,this._z=l*c*f-d*u*h,this._w=l*c*h-d*u*f;break;case"XZY":this._x=d*c*h-l*u*f,this._y=l*u*h-d*c*f,this._z=l*c*f+d*u*h,this._w=l*c*h+d*u*f;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Rl.copy(this).projectOnVector(e),this.sub(Rl)}reflect(e){return this.sub(Rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Rl=new D,Wu=new pn;class Qe{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],f=n[8],p=i[0],_=i[3],m=i[6],g=i[1],v=i[4],M=i[7],E=i[2],S=i[5],T=i[8];return s[0]=r*p+a*g+o*E,s[3]=r*_+a*v+o*S,s[6]=r*m+a*M+o*T,s[1]=l*p+c*g+h*E,s[4]=l*_+c*v+h*S,s[7]=l*m+c*M+h*T,s[2]=d*p+u*g+f*E,s[5]=d*_+u*v+f*S,s[8]=d*m+u*M+f*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,f=t*h+n*d+i*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/f;return e[0]=h*p,e[1]=(i*l-c*n)*p,e[2]=(a*n-i*r)*p,e[3]=d*p,e[4]=(c*t-i*o)*p,e[5]=(i*s-a*t)*p,e[6]=u*p,e[7]=(n*o-l*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cl.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cl.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var Cl=new Qe,Vu=new Qe().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),Xu=new Qe().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function Xm(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:Vu,fromXYZ:Xu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:Vu,fromXYZ:Xu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var gt=Xm();function Ei(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Ks(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var Ds;class lh{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(Ds===void 0)Ds=Hr("canvas");Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Hr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Ei(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(Ei(t[n]/255)*255);else t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var qm=0;class jr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(Il(i[r].image));else s.push(Il(i[r]))}else s=Il(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function Il(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return lh.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return Ye("Texture: Unable to serialize Texture."),{}}var Ym=0,Pl=new D;class rn extends Ti{constructor(e=rn.DEFAULT_IMAGE,t=rn.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=rn.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Ai(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pl).x}get height(){return this.source.getSize(Pl).y}get depth(){return this.source.getSize(Pl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=300;rn.DEFAULT_ANISOTROPY=1;class At{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],f=o[9],p=o[2],_=o[6],m=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-p)<0.01&&Math.abs(f-_)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+p)<0.1&&Math.abs(f+_)<0.1&&Math.abs(l+u+m-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(u+1)/2,E=(m+1)/2,S=(c+d)/4,T=(h+p)/4,x=(f+_)/4;if(v>M&&v>E)if(v<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(v),i=S/n,s=T/n;else if(M>E)if(M<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(M),n=S/i,s=x/i;else if(E<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(E),n=T/s,i=x/s;return this.set(n,i,s,t),this}let g=Math.sqrt((_-f)*(_-f)+(h-p)*(h-p)+(d-c)*(d-c));if(Math.abs(g)<0.001)g=1;return this.x=(_-f)/g,this.y=(h-p)/g,this.z=(d-c)/g,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class ch extends Ti{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new rn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class an extends ch{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class wo extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hh extends rn{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ut{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,f,p,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,p,_)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,f,p,_){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=d,m[3]=u,m[7]=f,m[11]=p,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),r=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,f=a*c,p=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+f*l,t[5]=d-p*l,t[9]=-a*o,t[2]=p-d*l,t[6]=f+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,f=l*c,p=l*h;t[0]=d+p*a,t[4]=f*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-f,t[6]=p+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,f=l*c,p=l*h;t[0]=d-p*a,t[4]=-r*h,t[8]=f+u*a,t[1]=u+f*a,t[5]=r*c,t[9]=p-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,f=a*c,p=a*h;t[0]=o*c,t[4]=f*l-u,t[8]=d*l+p,t[1]=o*h,t[5]=p*l+d,t[9]=u*l-f,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,f=a*o,p=a*l;t[0]=o*c,t[4]=p-d*h,t[8]=f*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+f,t[10]=d-p*h}else if(e.order==="XZY"){let d=r*o,u=r*l,f=a*o,p=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+p,t[5]=r*c,t[9]=u*h-f,t[2]=f*h-u,t[6]=a*c,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zm,e,$m)}lookAt(e,t,n){let i=this.elements;if(Rn.subVectors(e,t),Rn.lengthSq()===0)Rn.z=1;if(Rn.normalize(),Fi.crossVectors(n,Rn),Fi.lengthSq()===0){if(Math.abs(n.z)===1)Rn.x+=0.0001;else Rn.z+=0.0001;Rn.normalize(),Fi.crossVectors(n,Rn)}return Fi.normalize(),Ca.crossVectors(Rn,Fi),i[0]=Fi.x,i[4]=Ca.x,i[8]=Rn.x,i[1]=Fi.y,i[5]=Ca.y,i[9]=Rn.y,i[2]=Fi.z,i[6]=Ca.z,i[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],f=n[2],p=n[6],_=n[10],m=n[14],g=n[3],v=n[7],M=n[11],E=n[15],S=i[0],T=i[4],x=i[8],y=i[12],A=i[1],N=i[5],C=i[9],z=i[13],P=i[2],I=i[6],G=i[10],k=i[14],H=i[3],ee=i[7],B=i[11],F=i[15];return s[0]=r*S+a*A+o*P+l*H,s[4]=r*T+a*N+o*I+l*ee,s[8]=r*x+a*C+o*G+l*B,s[12]=r*y+a*z+o*k+l*F,s[1]=c*S+h*A+d*P+u*H,s[5]=c*T+h*N+d*I+u*ee,s[9]=c*x+h*C+d*G+u*B,s[13]=c*y+h*z+d*k+u*F,s[2]=f*S+p*A+_*P+m*H,s[6]=f*T+p*N+_*I+m*ee,s[10]=f*x+p*C+_*G+m*B,s[14]=f*y+p*z+_*k+m*F,s[3]=g*S+v*A+M*P+E*H,s[7]=g*T+v*N+M*I+E*ee,s[11]=g*x+v*C+M*G+E*B,s[15]=g*y+v*z+M*k+E*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],f=e[3],p=e[7],_=e[11],m=e[15],g=o*u-l*d,v=a*u-l*h,M=a*d-o*h,E=r*u-l*c,S=r*d-o*c,T=r*h-a*c;return t*(p*g-_*v+m*M)-n*(f*g-_*E+m*S)+i*(f*v-p*E+m*T)-s*(f*M-p*S+_*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],f=e[12],p=e[13],_=e[14],m=e[15],g=t*a-n*r,v=t*o-i*r,M=t*l-s*r,E=n*o-i*a,S=n*l-s*a,T=i*l-s*o,x=c*p-h*f,y=c*_-d*f,A=c*m-u*f,N=h*_-d*p,C=h*m-u*p,z=d*m-u*_,P=g*z-v*C+M*N+E*A-S*y+T*x;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return e[0]=(a*z-o*C+l*N)*I,e[1]=(i*C-n*z-s*N)*I,e[2]=(p*T-_*S+m*E)*I,e[3]=(d*S-h*T-u*E)*I,e[4]=(o*A-r*z-l*y)*I,e[5]=(t*z-i*A+s*y)*I,e[6]=(_*M-f*T-m*v)*I,e[7]=(c*T-d*M+u*v)*I,e[8]=(r*C-a*A+l*x)*I,e[9]=(n*A-t*C-s*x)*I,e[10]=(f*S-p*M+m*g)*I,e[11]=(h*M-c*S-u*g)*I,e[12]=(a*y-r*N-o*x)*I,e[13]=(t*N-n*y+i*x)*I,e[14]=(p*v-f*E-_*g)*I,e[15]=(c*E-h*v+d*g)*I,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,f=s*h,p=r*c,_=r*h,m=a*h,g=o*l,v=o*c,M=o*h,{x:E,y:S,z:T}=n;return i[0]=(1-(p+m))*E,i[1]=(u+M)*E,i[2]=(f-v)*E,i[3]=0,i[4]=(u-M)*S,i[5]=(1-(d+m))*S,i[6]=(_+g)*S,i[7]=0,i[8]=(f+v)*T,i[9]=(_-g)*T,i[10]=(1-(d+p))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=Ns.set(i[0],i[1],i[2]).length(),a=Ns.set(i[4],i[5],i[6]).length(),o=Ns.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Zn.copy(this);let l=1/r,c=1/a,h=1/o;return Zn.elements[0]*=l,Zn.elements[1]*=l,Zn.elements[2]*=l,Zn.elements[4]*=c,Zn.elements[5]*=c,Zn.elements[6]*=c,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,t.setFromRotationMatrix(Zn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),f,p;if(o)f=s/(r-s),p=r*s/(r-s);else if(a===2000)f=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===2001)f=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),f,p;if(o)f=1/(r-s),p=r/(r-s);else if(a===2000)f=-2/(r-s),p=-(r+s)/(r-s);else if(a===2001)f=-1/(r-s),p=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=f,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var Ns=new D,Zn=new ut,Zm=new D(0,0,0),$m=new D(1,1,1),Fi=new D,Ca=new D,Rn=new D,qu=new ut,Yu=new pn;class jn{constructor(e=0,t=0,n=0,i=jn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(at(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-at(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(at(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-at(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(at(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-at(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yu.setFromEuler(this),this.setFromQuaternion(Yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}jn.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var Jm=0,Zu=new D,Us=new pn,vi=new ut,Ia=new D,Tr=new D,Km=new D,jm=new pn,$u=new D(1,0,0),Ju=new D(0,1,0),Ku=new D(0,0,1),ju={type:"added"},Qm={type:"removed"},Fs={type:"childadded",child:null},Ll={type:"childremoved",child:null},Dl=!0,Nl=!0;class Et extends Ti{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Et.DEFAULT_UP.clone();let e=new D,t=new jn,n=new pn,i=new D(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new Qe}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Dl,this.matrixWorldAutoUpdate=Nl,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.multiply(Us),this}rotateOnWorldAxis(e,t){return Us.setFromAxisAngle(e,t),this.quaternion.premultiply(Us),this}rotateX(e){return this.rotateOnAxis($u,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Ku,e)}translateOnAxis(e,t){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($u,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Ku,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)Ia.copy(e);else Ia.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)vi.lookAt(Tr,Ia,this.up);else vi.lookAt(Ia,Tr,this.up);if(this.quaternion.setFromRotationMatrix(vi),i)vi.extractRotation(i.matrixWorld),Us.setFromRotationMatrix(vi),this.quaternion.premultiply(Us.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Xe("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null;else Xe("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(Qm),Ll.child=e,this.dispatchEvent(Ll),Ll.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld);return e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,jm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),f=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(f.length>0)n.nodes=f}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl=e}}Et.DEFAULT_UP=new D(0,1,0);class Nt extends Et{constructor(){super();this.isGroup=!0,this.type="Group"}}var e0={type:"move"};class Qr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let p of e.hand.values()){let _=t.getJointPose(p,n),m=this._getHandJoint(l,p);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,f=0.005;if(l.inputState.pinching&&d>u+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(e0)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ns={h:0,s:0,l:0};function Ul(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class pe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=gt.workingColorSpace){if(e=rh(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=Ul(r,s,e+0.3333333333333333),this.g=Ul(r,s,e),this.b=Ul(r,s,e-0.3333333333333333)}return gt.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Ye("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Sf[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else Ye("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return gt.workingToColorSpace(dn.copy(this),e),Math.round(at(dn.r*255,0,255))*65536+Math.round(at(dn.g*255,0,255))*256+Math.round(at(dn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(dn.copy(this),t);let{r:n,g:i,b:s}=dn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e="srgb"){gt.workingToColorSpace(dn.copy(this),e);let{r:t,g:n,b:i}=dn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL($n),e.getHSL(ns),$n.s===0)$n.h=ns.h;if(ns.s===0)ns.h=$n.h;let n=Or($n.h,ns.h,t),i=Or($n.s,ns.s,t),s=Or($n.l,ns.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var dn=new pe;pe.NAMES=Sf;class ea{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new pe(e),this.density=t}clone(){return new ea(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _s extends Et{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new jn,this.environmentIntensity=1,this.environmentRotation=new jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Jn=new D,yi=new D,Fl=new D,Mi=new D,Os=new D,Bs=new D,Qu=new D,Ol=new D,Bl=new D,zl=new D,Hl=new At,Gl=new At,kl=new At;class ci{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Jn.subVectors(e,t),i.cross(Jn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Jn.subVectors(i,t),yi.subVectors(n,t),Fl.subVectors(e,t);let r=Jn.dot(Jn),a=Jn.dot(yi),o=Jn.dot(Fl),l=yi.dot(yi),c=yi.dot(Fl),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,f=(r*c-a*o)*d;return s.set(1-u-f,f,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,Mi)===null)return!1;return Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,Mi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Mi.x),o.addScaledVector(r,Mi.y),o.addScaledVector(a,Mi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return Hl.setScalar(0),Gl.setScalar(0),kl.setScalar(0),Hl.fromBufferAttribute(e,t),Gl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Hl,s.x),r.addScaledVector(Gl,s.y),r.addScaledVector(kl,s.z),r}static isFrontFacing(e,t,n,i){return Jn.subVectors(n,t),yi.subVectors(e,t),Jn.cross(yi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Jn.cross(yi).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ci.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ci.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ci.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ci.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ci.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;Os.subVectors(i,n),Bs.subVectors(s,n),Ol.subVectors(e,n);let o=Os.dot(Ol),l=Bs.dot(Ol);if(o<=0&&l<=0)return t.copy(n);Bl.subVectors(e,i);let c=Os.dot(Bl),h=Bs.dot(Bl);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(Os,r);zl.subVectors(e,s);let u=Os.dot(zl),f=Bs.dot(zl);if(f>=0&&u<=f)return t.copy(s);let p=u*l-o*f;if(p<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(n).addScaledVector(Bs,a);let _=c*f-u*h;if(_<=0&&h-c>=0&&u-f>=0)return Qu.subVectors(s,i),a=(h-c)/(h-c+(u-f)),t.copy(i).addScaledVector(Qu,a);let m=1/(_+p+d);return r=p*m,a=d*m,t.copy(n).addScaledVector(Os,r).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ti{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Kn);else Kn.fromBufferAttribute(s,r);Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Pa.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Pa.copy(n.boundingBox)}Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(Ar),La.subVectors(this.max,Ar),zs.subVectors(e.a,Ar),Hs.subVectors(e.b,Ar),Gs.subVectors(e.c,Ar),!Wl(t0,zs,Hs,Gs,La))return!1;Oi.subVectors(Hs,zs),Bi.subVectors(Gs,Hs),is.subVectors(zs,Gs);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-is.z,is.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,is.z,0,-is.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-is.y,is.x,0];if(!Wl(t,zs,Hs,Gs,La))return!1;return Da.crossVectors(Oi,Bi),t=[Da.x,Da.y,Da.z],Wl(t,zs,Hs,Gs,La)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Kn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var Si=[new D,new D,new D,new D,new D,new D,new D,new D],Kn=new D,Pa=new ti,zs=new D,Hs=new D,Gs=new D,Oi=new D,Bi=new D,is=new D,Ar=new D,La=new D,Da=new D,ss=new D,t0=[1,0,0,0,1,0,0,0,1];function Wl(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){ss.fromArray(e,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=n.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qt=new D,Na=new ce,n0=0;class Bt extends Ti{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Eo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Na.fromBufferAttribute(this,t),Na.applyMatrix3(e),this.setXY(t,Na.x,Na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.array)}}class ta extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class na extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Fe extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}}var i0=new ti,Rr=new D,Vl=new D;class di{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else i0.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(Rr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(Vl)),this.expandByPoint(Rr.copy(e.center).sub(Vl));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var s0=0,On=new ut,Xl=new Et,ks=new D,Cn=new ti,Cr=new ti,ai=new D,Ua=new D,Fa=new D;class dt extends Ti{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Am(e))?na:ta)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Qe().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return On.makeRotationFromQuaternion(e),this.applyMatrix4(On),this}rotateX(e){return On.makeRotationX(e),this.applyMatrix4(On),this}rotateY(e){return On.makeRotationY(e),this.applyMatrix4(On),this}rotateZ(e){return On.makeRotationZ(e),this.applyMatrix4(On),this}translate(e,t,n){return On.makeTranslation(e,t,n),this.applyMatrix4(On),this}scale(e,t,n){return On.makeScale(e,t,n),this.applyMatrix4(On),this}lookAt(e){return Xl.lookAt(e),Xl.updateMatrix(),this.applyMatrix4(Xl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new ti;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(Cn.setFromBufferAttribute(s),this.morphTargetsRelative)Ua.addVectors(this.boundingBox.min,Cn.min),Fa.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Ua),this.boundingBox.expandByPoint(Fa);else this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new di;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(Cr.setFromBufferAttribute(a),this.morphTargetsRelative)Ua.addVectors(Cn.min,Cr.min),Fa.addVectors(Cn.max,Cr.max),Cn.expandByPoint(Ua),Cn.expandByPoint(Fa);else Cn.expandByPoint(Cr.min),Cn.expandByPoint(Cr.max)}Cn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)ai.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(ai));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(ai.fromBufferAttribute(a,l),o)ks.fromBufferAttribute(e,l),ai.add(ks);i=Math.max(i,n.distanceToSquared(ai))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let y=0;y<n.count;y++)a[y]=new D,o[y]=new D;let c=new D,h=new D,d=new D,u=new ce,f=new ce,p=new ce,_=new D,m=new D;function g(y,A,N){l[y]=l[A]=l[N]=1,c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,N),u.fromBufferAttribute(s,y),f.fromBufferAttribute(s,A),p.fromBufferAttribute(s,N),h.sub(c),d.sub(c),f.sub(u),p.sub(u);let C=1/(f.x*p.y-p.x*f.y);if(!isFinite(C))return;_.copy(h).multiplyScalar(p.y).addScaledVector(d,-f.y).multiplyScalar(C),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-p.x).multiplyScalar(C),a[y].add(_),a[A].add(_),a[N].add(_),o[y].add(m),o[A].add(m),o[N].add(m)}let v=this.groups;if(v.length===0)v=[{start:0,count:e.count}];for(let y=0,A=v.length;y<A;++y){let N=v[y],{start:C,count:z}=N;for(let P=C,I=Math.min(e.count,C+z);P<I;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let M=new D,E=new D,S=new D,T=new D;function x(y){S.fromBufferAttribute(i,y),T.copy(S);let A=a[y];if(M.copy(A),M.sub(S.multiplyScalar(S.dot(A))).normalize(),M.lengthSq()===0){if(Math.abs(T.x)<0.9)M.set(1,0,0);else M.set(0,1,0);M.crossVectors(T,M).normalize()}E.crossVectors(T,A);let C=E.dot(o[y])<0?-1:1;r.setXYZW(y,M.x,M.y,M.z,C)}for(let y=0,A=n.count;y<A;++y)if(l[y])x(y);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new D,s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let f=e.getX(d+0),p=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,f),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ai.fromBufferAttribute(e,t),ai.normalize(),e.setXYZ(t,ai.x,ai.y,ai.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,f=0;for(let p=0,_=o.length;p<_;p++){if(a.isInterleavedBufferAttribute)u=o[p]*a.data.stride+a.offset;else u=o[p]*c;for(let m=0;m<c;m++)d[f++]=l[u++]}return new Bt(d,c,h)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new dt,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class rr{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=ed(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=ed(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function ed(e){if(e.buffer._uuid===void 0)e.buffer._uuid=Ai();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var _n=new D;class Hi{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Eo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Gr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Hi(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){Gr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ah(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):oh(e,this.data.array)}}var ql=new D,r0=new D,a0=new Qe;class li{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ql.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(ql),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),i=this.coplanarPoint(ql).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var o0=0;class ni extends Ti{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new pe().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new li().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ce().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class ia extends ni{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Ws,Ir=new D,Vs=new D,Xs=new D,qs=new ce,Pr=new ce,bf=new ut,Oa=new D,Lr=new D,Ba=new D,td=new ce,Yl=new ce,nd=new ce;class Ao extends Et{constructor(e=new ia){super();if(this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new dt;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new rr(t,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new Hi(n,3,0,!1)),Ws.setAttribute("uv",new Hi(n,2,3,!1))}this.geometry=Ws,this.material=e,this.center=new ce(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Vs.setFromMatrixScale(this.matrixWorld),bf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Vs.multiplyScalar(-Xs.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;za(Oa.set(-0.5,-0.5,0),Xs,r,Vs,i,s),za(Lr.set(0.5,-0.5,0),Xs,r,Vs,i,s),za(Ba.set(0.5,0.5,0),Xs,r,Vs,i,s),td.set(0,0),Yl.set(1,0),nd.set(1,1);let a=e.ray.intersectTriangle(Oa,Lr,Ba,!1,Ir);if(a===null){if(za(Lr.set(-0.5,0.5,0),Xs,r,Vs,i,s),Yl.set(0,1),a=e.ray.intersectTriangle(Oa,Ba,Lr,!1,Ir),a===null)return}let o=e.ray.origin.distanceTo(Ir);if(o<e.near||o>e.far)return;t.push({distance:o,point:Ir.clone(),uv:ci.getInterpolation(Ir,Oa,Lr,Ba,td,Yl,nd,new ce),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function za(e,t,n,i,s,r){if(qs.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)Pr.x=r*qs.x-s*qs.y,Pr.y=s*qs.x+r*qs.y;else Pr.copy(qs);e.copy(t),e.x+=Pr.x,e.y+=Pr.y,e.applyMatrix4(bf)}var bi=new D,Zl=new D,Ha=new D,Ga=new D;class Ro{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return bi.copy(this.origin).addScaledVector(this.direction,t),bi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Zl.copy(e).add(t).multiplyScalar(0.5),Ha.copy(t).sub(e).normalize(),Ga.copy(this.origin).sub(Zl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ha),a=Ga.dot(this.direction),o=-Ga.dot(Ha),l=Ga.lengthSq(),c=Math.abs(1-r*r),h,d,u,f;if(c>0)if(h=r*o-a,d=r*a-o,f=s*c,h>=0)if(d>=-f)if(d<=f){let p=1/c;h*=p,d*=p,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-f)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=f)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Zl).addScaledVector(Ha,d);return u}intersectSphere(e,t){if(e.radius<0)return null;bi.subVectors(e.center,this.origin);let n=bi.dot(this.direction),i=bi.dot(bi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,bi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,f=t.x-r.x,p=t.y-r.y,_=t.z-r.z,m=n.x-r.x,g=n.y-r.y,v=n.z-r.z,M=Math.abs(o),E=Math.abs(l),S=Math.abs(c),T,x,y,A,N,C,z,P,I,G,k,H;if(M>=E&&M>=S)if(y=o,C=h,I=f,H=m,o>=0)T=l,x=c,A=d,N=u,z=p,P=_,G=g,k=v;else T=c,x=l,A=u,N=d,z=_,P=p,G=v,k=g;else if(E>=S)if(y=l,C=d,I=p,H=g,l>=0)T=c,x=o,A=u,N=h,z=_,P=f,G=v,k=m;else T=o,x=c,A=h,N=u,z=f,P=_,G=m,k=v;else if(y=c,C=u,I=_,H=v,c>=0)T=o,x=l,A=h,N=d,z=f,P=p,G=m,k=g;else T=l,x=o,A=d,N=h,z=p,P=f,G=g,k=m;if(y===0)return null;let ee=T/y,B=x/y,F=1/y,J=A-ee*C,Z=N-B*C,W=z-ee*I,j=P-B*I,de=G-ee*H,Ce=k-B*H,Ie=de*j-Ce*W,xe=J*Ce-Z*de,je=W*Z-j*J;if(i){if(Ie<0||xe<0||je<0)return null}else if((Ie<0||xe<0||je<0)&&(Ie>0||xe>0||je>0))return null;let Ze=Ie+xe+je;if(Ze===0)return null;let He=F*(Ie*C+xe*I+je*H);if(Ze>0?He<0:He>0)return null;return this.at(He/Ze,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gt extends ni{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var id=new ut,rs=new Ro,ka=new di,sd=new D,Wa=new D,Va=new D,Xa=new D,rd=new D,ad=new D,od=new D,qa=new ce,Ya=new ce,Za=new ce,$l=new At,$a=new At,ld=new D,Ja=new D;class tt extends Et{constructor(e=new dt,t=new Gt){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){$a.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if($l.fromBufferAttribute(r[l],t),a)$a.addScaledVector($l,h);else $a.addScaledVector($l.sub(n),h)}n.add($a)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ka.copy(n.boundingSphere),ka.applyMatrix4(s),rs.copy(e.ray).recast(e.near),ka.containsPoint(rs.origin)===!1){if(rs.intersectSphere(ka,sd)===null)return;if(rs.origin.distanceToSquared(sd)>(e.far-e.near)**2)return}if(id.copy(s).invert(),rs.copy(e.ray).applyMatrix4(id),n.boundingBox!==null){if(rs.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,rs)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let f=0,p=d.length;f<p;f++){let _=d[f],m=r[_.materialIndex],g=Math.max(_.start,u.start),v=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let M=g,E=v;M<E;M+=3){let S=a.getX(M),T=a.getX(M+1),x=a.getX(M+2);if(i=Ka(this,m,e,n,l,c,h,S,T,x),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let _=f,m=p;_<m;_+=3){let g=a.getX(_),v=a.getX(_+1),M=a.getX(_+2);if(i=Ka(this,r,e,n,l,c,h,g,v,M),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let f=0,p=d.length;f<p;f++){let _=d[f],m=r[_.materialIndex],g=Math.max(_.start,u.start),v=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let M=g,E=v;M<E;M+=3){let S=M,T=M+1,x=M+2;if(i=Ka(this,m,e,n,l,c,h,S,T,x),i)i.faceIndex=Math.floor(M/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let f=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let _=f,m=p;_<m;_+=3){let g=_,v=_+1,M=_+2;if(i=Ka(this,r,e,n,l,c,h,g,v,M),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function l0(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ja.copy(o),Ja.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ja);if(c<n.near||c>n.far)return null;return{distance:c,point:Ja.clone(),object:e}}function Ka(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Wa),e.getVertexAttribute("position",l,Va),e.getVertexAttribute("position",c,Xa);let h=l0(e,t,n,i,Wa,Va,Xa,ld);if(h){let d=new D;if(ci.getBarycoord(ld,Wa,Va,Xa,d),s)e.getVertexAttribute("uv",o,qa),e.getVertexAttribute("uv",l,Ya),e.getVertexAttribute("uv",c,Za),h.uv=new ce().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z);if(r)e.getVertexAttribute("uv1",o,qa),e.getVertexAttribute("uv1",l,Ya),e.getVertexAttribute("uv1",c,Za),h.uv1=new ce().addScaledVector(qa,d.x).addScaledVector(Ya,d.y).addScaledVector(Za,d.z);if(a){if(e.getVertexAttribute("normal",o,rd),e.getVertexAttribute("normal",l,ad),e.getVertexAttribute("normal",c,od),h.normal=new D().addScaledVector(rd,d.x).addScaledVector(ad,d.y).addScaledVector(od,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new D,materialIndex:0};ci.getNormal(Wa,Va,Xa,u.normal),h.face=u,h.barycoord=d}return h}class Wi extends rn{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls extends Bt{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Ys=new ut,cd=new ut,ja=[],hd=new ti,c0=new ut,Dr=new tt,Nr=new di;class $t extends tt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,c0)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new ti;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),hd.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(hd)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new di;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Nr.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Nr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Nr.copy(this.boundingSphere),Nr.applyMatrix4(n),e.ray.intersectsSphere(Nr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Ys),cd.multiplyMatrices(n,Ys),Dr.matrixWorld=cd,Dr.raycast(e,ja);for(let r=0,a=ja.length;r<a;r++){let o=ja[r];o.instanceId=s,o.object=this,t.push(o)}ja.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Wi(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var as=new di,h0=new ce(0.5,0.5),Qa=new D;class cs{constructor(e=new li,t=new li,n=new li,i=new li,s=new li,r=new li){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],p=s[9],_=s[10],m=s[11],g=s[12],v=s[13],M=s[14],E=s[15];if(i[0].setComponents(l-r,u-c,m-f,E-g).normalize(),i[1].setComponents(l+r,u+c,m+f,E+g).normalize(),i[2].setComponents(l+a,u+h,m+p,E+v).normalize(),i[3].setComponents(l-a,u-h,m-p,E-v).normalize(),n)i[4].setComponents(o,d,_,M).normalize(),i[5].setComponents(l-o,u-d,m-_,E-M).normalize();else if(i[4].setComponents(l-o,u-d,m-_,E-M).normalize(),t===2000)i[5].setComponents(l+o,u+d,m+_,E+M).normalize();else if(t===2001)i[5].setComponents(o,d,_,M).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);let t=h0.distanceTo(e.center);return as.radius=0.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Qa.x=i.normal.x>0?e.max.x:e.min.x,Qa.y=i.normal.y>0?e.max.y:e.min.y,Qa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var ud=new ut;class Co{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(ud.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new cs;n[i].setFromProjectionMatrix(ud,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new cs;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new Co().copy(this)}}class uh extends ni{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var dd=new ut,ec=new Ro,eo=new di,to=new D;class ar extends Et{constructor(e=new dt,t=new uh){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=s,e.ray.intersectsSphere(eo)===!1)return;dd.copy(i).invert(),ec.copy(e.ray).applyMatrix4(dd);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let f=d,p=u;f<p;f++){let _=l.getX(f);to.fromBufferAttribute(h,_),fd(to,_,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let f=d,p=u;f<p;f++)to.fromBufferAttribute(h,f),fd(to,f,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function fd(e,t,n,i,s,r,a){let o=ec.distanceSqToPoint(e);if(o<n){let l=new D;ec.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Io extends rn{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class or extends rn{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vi extends rn{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Po extends Vi{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Lo extends rn{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class st extends dt{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;f("z","y","x",-1,-1,n,t,e,r,s,0),f("z","y","x",1,-1,n,t,-e,r,s,1),f("x","z","y",1,1,e,n,t,i,r,2),f("x","z","y",1,-1,e,n,-t,i,r,3),f("x","y","z",1,-1,e,t,n,i,s,4),f("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2));function f(p,_,m,g,v,M,E,S,T,x,y){let A=M/T,N=E/x,C=M/2,z=E/2,P=S/2,I=T+1,G=x+1,k=0,H=0,ee=new D;for(let B=0;B<G;B++){let F=B*N-z;for(let J=0;J<I;J++){let Z=J*A-C;ee[p]=Z*g,ee[_]=F*v,ee[m]=P,l.push(ee.x,ee.y,ee.z),ee[p]=0,ee[_]=0,ee[m]=S>0?1:-1,c.push(ee.x,ee.y,ee.z),h.push(J/T),h.push(1-B/x),k+=1}}for(let B=0;B<x;B++)for(let F=0;F<T;F++){let J=d+F+I*B,Z=d+F+I*(B+1),W=d+(F+1)+I*(B+1),j=d+(F+1)+I*B;o.push(J,Z,j),o.push(Z,W,j),H+=6}a.addGroup(u,H,y),u+=H,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new st(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Xi extends dt{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,f=n*2+s,p=i+1,_=new D,m=new D;for(let g=0;g<=f;g++){let v=0,M=0,E=0,S=0;if(g<=n){let y=g/n,A=y*Math.PI/2;M=-c-e*Math.cos(A),E=e*Math.sin(A),S=-e*Math.cos(A),v=y*h}else if(g<=n+s){let y=(g-n)/s;M=-c+y*t,E=e,S=0,v=h+y*d}else{let y=(g-n-s)/n,A=y*Math.PI/2;M=c+e*Math.sin(A),E=e*Math.cos(A),S=e*Math.sin(A),v=h+d+y*h}let T=Math.max(0,Math.min(1,v/u)),x=0;if(g===0)x=-0.5/i;else if(g===f)x=0.5/i;for(let y=0;y<=i;y++){let A=y/i,N=A*Math.PI*2,C=Math.sin(N),z=Math.cos(N);m.x=-E*z,m.y=M,m.z=E*C,a.push(m.x,m.y,m.z),_.set(-E*z,S,E*C),_.normalize(),o.push(_.x,_.y,_.z),l.push(A+x,T)}if(g>0){let y=(g-1)*p;for(let A=0;A<i;A++){let N=y+A,C=y+A+1,z=g*p+A,P=g*p+A+1;r.push(N,C,z),r.push(C,P,z)}}}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class fi extends dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new D,c=new ce;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Fe(r,3)),this.setAttribute("normal",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class qe extends dt{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],f=0,p=[],_=n/2,m=0;if(g(),r===!1){if(e>0)v(!0);if(t>0)v(!1)}this.setIndex(c),this.setAttribute("position",new Fe(h,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(u,2));function g(){let M=new D,E=new D,S=0,T=(t-e)/n;for(let x=0;x<=s;x++){let y=[],A=x/s,N=A*(t-e)+e;for(let C=0;C<=i;C++){let z=C/i,P=z*o+a,I=Math.sin(P),G=Math.cos(P);E.x=N*I,E.y=-A*n+_,E.z=N*G,h.push(E.x,E.y,E.z),M.set(I,T,G).normalize(),d.push(M.x,M.y,M.z),u.push(z,1-A),y.push(f++)}p.push(y)}for(let x=0;x<i;x++)for(let y=0;y<s;y++){let A=p[y][x],N=p[y+1][x],C=p[y+1][x+1],z=p[y][x+1];if(e>0||y!==0)c.push(A,N,z),S+=3;if(t>0||y!==s-1)c.push(N,C,z),S+=3}l.addGroup(m,S,0),m+=S}function v(M){let E=f,S=new ce,T=new D,x=0,y=M===!0?e:t,A=M===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,_*A,0),d.push(0,A,0),u.push(0.5,0.5),f++;let N=f;for(let C=0;C<=i;C++){let P=C/i*o+a,I=Math.cos(P),G=Math.sin(P);T.x=y*G,T.y=_*A,T.z=y*I,h.push(T.x,T.y,T.z),d.push(0,A,0),S.x=I*0.5+0.5,S.y=G*0.5*A+0.5,u.push(S.x,S.y),f++}for(let C=0;C<i;C++){let z=E+C,P=N+C;if(M===!0)c.push(P,P+1,z);else c.push(P+1,P,z);x+=3}l.addGroup(m,x,M===!0?1:2),m+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jt extends qe{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new Jt(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lr extends dt{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new Fe(s,3)),this.setAttribute("normal",new Fe(s.slice(),3)),this.setAttribute("uv",new Fe(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(g){let v=new D,M=new D,E=new D;for(let S=0;S<t.length;S+=3)u(t[S+0],v),u(t[S+1],M),u(t[S+2],E),o(v,M,E,g)}function o(g,v,M,E){let S=E+1,T=[];for(let x=0;x<=S;x++){T[x]=[];let y=g.clone().lerp(M,x/S),A=v.clone().lerp(M,x/S),N=S-x;for(let C=0;C<=N;C++)if(C===0&&x===S)T[x][C]=y;else T[x][C]=y.clone().lerp(A,C/N)}for(let x=0;x<S;x++)for(let y=0;y<2*(S-x)-1;y++){let A=Math.floor(y/2);if(y%2===0)d(T[x][A+1]),d(T[x+1][A]),d(T[x][A]);else d(T[x][A+1]),d(T[x+1][A+1]),d(T[x+1][A])}}function l(g){let v=new D;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(g),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function c(){let g=new D;for(let v=0;v<s.length;v+=3){g.x=s[v+0],g.y=s[v+1],g.z=s[v+2];let M=_(g)/2/Math.PI+0.5,E=m(g)/Math.PI+0.5;r.push(M,1-E)}f(),h()}function h(){for(let g=0;g<r.length;g+=6){let v=r[g+0],M=r[g+2],E=r[g+4],S=Math.max(v,M,E),T=Math.min(v,M,E);if(S>0.9&&T<0.1){if(v<0.2)r[g+0]+=1;if(M<0.2)r[g+2]+=1;if(E<0.2)r[g+4]+=1}}}function d(g){s.push(g.x,g.y,g.z)}function u(g,v){let M=g*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function f(){let g=new D,v=new D,M=new D,E=new D,S=new ce,T=new ce,x=new ce;for(let y=0,A=0;y<s.length;y+=9,A+=6){g.set(s[y+0],s[y+1],s[y+2]),v.set(s[y+3],s[y+4],s[y+5]),M.set(s[y+6],s[y+7],s[y+8]),S.set(r[A+0],r[A+1]),T.set(r[A+2],r[A+3]),x.set(r[A+4],r[A+5]),E.copy(g).add(v).add(M).divideScalar(3);let N=_(E);p(S,A+0,g,N),p(T,A+2,v,N),p(x,A+4,M,N)}}function p(g,v,M,E){if(E<0&&g.x===1)r[v]=g.x-1;if(M.x===0&&M.z===0)r[v]=E/2/Math.PI+0.5}function _(g){return Math.atan2(g.z,-g.x)}function m(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lr(e.vertices,e.indices,e.radius,e.detail)}}class Gn extends lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Gn(e.radius,e.detail)}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ce:new D);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,i=[],s=[],r=[],a=new D,o=new ut;for(let u=0;u<=e;u++){let f=u/e;i[u]=this.getTangentAt(f,new D)}s[0]=new D,r[0]=new D;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(at(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,f))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(at(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let f=1;f<=e;f++)s[f].applyMatrix4(o.makeRotationAxis(i[f],u*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class sa extends kn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ce){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class dh extends sa{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function fh(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var pd=new D,md=new D,Jl=new fh,Kl=new fh,jl=new fh;class ph extends kn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new D){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else md.subVectors(i[0],i[1]).add(i[0]),l=md;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else pd.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=pd;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,f=Math.pow(l.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(c),u);if(p<0.0001)p=1;if(f<0.0001)f=p;if(_<0.0001)_=p;Jl.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,f,p,_),Kl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,f,p,_),jl.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,f,p,_)}else if(this.curveType==="catmullrom")Jl.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Kl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),jl.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Jl.calc(o),Kl.calc(o),jl.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new D().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gd(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function u0(e,t){let n=1-e;return n*n*t}function d0(e,t){return 2*(1-e)*e*t}function f0(e,t){return e*e*t}function Br(e,t,n,i){return u0(e,t)+d0(e,n)+f0(e,i)}function p0(e,t){let n=1-e;return n*n*n*t}function m0(e,t){let n=1-e;return 3*n*n*e*t}function g0(e,t){return 3*(1-e)*e*e*t}function x0(e,t){return e*e*e*t}function zr(e,t,n,i,s){return p0(e,t)+m0(e,n)+g0(e,i)+x0(e,s)}class Do extends kn{constructor(e=new ce,t=new ce,n=new ce,i=new ce){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(zr(e,i.x,s.x,r.x,a.x),zr(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mh extends kn{constructor(e=new D,t=new D,n=new D,i=new D){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(zr(e,i.x,s.x,r.x,a.x),zr(e,i.y,s.y,r.y,a.y),zr(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class No extends kn{constructor(e=new ce,t=new ce){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gh extends kn{constructor(e=new D,t=new D){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Uo extends kn{constructor(e=new ce,t=new ce,n=new ce){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Br(e,i.x,s.x,r.x),Br(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xh extends kn{constructor(e=new D,t=new D,n=new D){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(Br(e,i.x,s.x,r.x),Br(e,i.y,s.y,r.y),Br(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Fo extends kn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(gd(a,o.x,l.x,c.x,h.x),gd(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ce().fromArray(i))}return this}}var tc=Object.freeze({__proto__:null,ArcCurve:dh,CatmullRomCurve3:ph,CubicBezierCurve:Do,CubicBezierCurve3:mh,EllipseCurve:sa,LineCurve:No,LineCurve3:gh,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:xh,SplineCurve:Fo});class _h extends kn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new tc[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class lo extends _h{constructor(e){super();if(this.type="Path",this.currentPoint=new ce,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new No(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Uo(this.currentPoint.clone(),new ce(e,t),new ce(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new Do(this.currentPoint.clone(),new ce(e,t),new ce(n,i),new ce(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new sa(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ra extends lo{constructor(e){super(e);this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new lo().fromJSON(i))}return this}}function _0(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Ef(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=b0(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let f=e[u],p=e[u+1];if(f<o)o=f;if(p<l)l=p;if(f>h)h=f;if(p>d)d=p}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return kr(r,a,n,o,l,c,0),a}function Ef(e,t,n,i,s){let r;if(s===N0(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=xd(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=xd(a/i|0,e[a],e[a+1],r);if(r&&er(r,r.next))Vr(r),r=r.next;return r}function hs(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(er(n,n.next)||Ot(n.prev,n,n.next)===0)){if(Vr(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function kr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)R0(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?y0(e,i,s,r):v0(e)){t.push(l.i,e.i,c.i),Vr(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)kr(hs(e),t,n,i,s,r,1);else if(a===1)e=M0(hs(e),t),kr(e,t,n,i,s,r,2);else if(a===2)S0(e,t,n,i,s,r);break}}}function v0(e){let t=e.prev,n=e,i=e.next;if(Ot(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;while(p!==t){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ur(s,o,r,l,a,c,p.x,p.y)&&Ot(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function y0(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Ot(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),m=Math.max(h,d,u),g=nc(f,p,t,n,i),v=nc(_,m,t,n,i),{prevZ:M,nextZ:E}=e;while(M&&M.z>=g&&E&&E.z<=v){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ur(o,h,l,d,c,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;if(M=M.prevZ,E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&Ur(o,h,l,d,c,u,E.x,E.y)&&Ot(E.prev,E,E.next)>=0)return!1;E=E.nextZ}while(M&&M.z>=g){if(M.x>=f&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Ur(o,h,l,d,c,u,M.x,M.y)&&Ot(M.prev,M,M.next)>=0)return!1;M=M.prevZ}while(E&&E.z<=v){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=m&&E!==s&&E!==a&&Ur(o,h,l,d,c,u,E.x,E.y)&&Ot(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function M0(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!er(i,s)&&Tf(i,n,n.next,s)&&Wr(i,s)&&Wr(s,i))t.push(i.i,n.i,s.i),Vr(n),Vr(n.next),n=e=s;n=n.next}while(n!==e);return hs(n)}function S0(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&P0(a,o)){let l=Af(a,o);a=hs(a,a.next),l=hs(l,l.next),kr(a,t,n,i,s,r,0),kr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function b0(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Ef(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(I0(c))}s.sort(E0);for(let r=0;r<s.length;r++)n=w0(s[r],n);return n}function E0(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function w0(e,t){let n=T0(e,t);if(!n)return t;let i=Af(n,e);return hs(i,i.next),hs(n,n.next)}function T0(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(er(e,n))return n;do{if(er(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&wf(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Wr(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&A0(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function A0(e,t){return Ot(e.prev,e,t.prev)<0&&Ot(t.next,e,e.next)<0}function R0(e,t,n,i){let s=e;do{if(s.z===0)s.z=nc(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function nc(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function I0(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function wf(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function Ur(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&wf(e,t,n,i,s,r,a,o)}function P0(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!L0(e,t)&&(Wr(e,t)&&Wr(t,e)&&D0(e,t)&&(Ot(e.prev,e,t.prev)||Ot(e,t.prev,t))||er(e,t)&&Ot(e.prev,e,e.next)>0&&Ot(t.prev,t,t.next)>0)}function Ot(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function er(e,t){return e.x===t.x&&e.y===t.y}function Tf(e,t,n,i){let s=io(Ot(e,t,n)),r=io(Ot(e,t,i)),a=io(Ot(n,i,e)),o=io(Ot(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&no(e,n,t))return!0;if(r===0&&no(e,i,t))return!0;if(a===0&&no(n,e,i))return!0;if(o===0&&no(n,t,i))return!0;return!1}function no(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function io(e){return e>0?1:e<0?-1:0}function L0(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Tf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wr(e,t){return Ot(e.prev,e,e.next)<0?Ot(e,t,e.next)>=0&&Ot(e,e.prev,t)>=0:Ot(e,t,e.prev)<0||Ot(e,e.next,t)<0}function D0(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Af(e,t){let n=ic(e.i,e.x,e.y),i=ic(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function xd(e,t,n,i){let s=ic(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Vr(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function ic(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function N0(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class Rf{static triangulate(e,t,n=2){return _0(e,t,n)}}class os{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return os.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];_d(e),vd(n,e);let r=e.length;t.forEach(_d);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,vd(n,t[o]);let a=Rf.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function _d(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function vd(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class aa extends dt{constructor(e=new ra([new ce(0.5,0.5),new ce(-0.5,0.5),new ce(-0.5,-0.5),new ce(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new Fe(i,3)),this.setAttribute("uv",new Fe(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,f=t.bevelSize!==void 0?t.bevelSize:u-0.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,g=t.UVGenerator!==void 0?t.UVGenerator:U0,v,M=!1,E,S,T,x;if(m){v=m.getSpacedPoints(c),M=!0,d=!1;let q=m.isCatmullRomCurve3?m.closed:!1;E=m.computeFrenetFrames(c,q),S=new D,T=new D,x=new D}if(!d)_=0,u=0,f=0,p=0;let y=a.extractPoints(l),{shape:A,holes:N}=y;if(!os.isClockWise(A))A=A.reverse();for(let q=0,ie=N.length;q<ie;q++){let se=N[q];if(os.isClockWise(se))N[q]=se.reverse()}function z(q){let le=q[0];for(let ve=1;ve<=q.length;ve++){let De=ve%q.length,Pe=q[De],nt=Pe.x-le.x,it=Pe.y-le.y,ot=nt*nt+it*it,U=Math.max(Math.abs(Pe.x),Math.abs(Pe.y),Math.abs(le.x),Math.abs(le.y)),et=0.000000000000000000010000000000000001*U*U;if(ot<=et){q.splice(De,1),ve--;continue}le=Pe}}z(A),N.forEach(z);let P=N.length,I=A;for(let q=0;q<P;q++){let ie=N[q];A=A.concat(ie)}function G(q,ie,se){if(!ie)Xe("ExtrudeGeometry: vec does not exist");return q.clone().addScaledVector(ie,se)}let k=A.length;function H(q,ie,se){let le,ve,De,Pe=q.x-ie.x,nt=q.y-ie.y,it=se.x-q.x,ot=se.y-q.y,U=Pe*Pe+nt*nt,et=Pe*ot-nt*it;if(Math.abs(et)>Number.EPSILON){let Te=Math.sqrt(U),$e=Math.sqrt(it*it+ot*ot),ue=ie.x-nt/Te,lt=ie.y+Pe/Te,Oe=se.x-ot/$e,Ge=se.y+it/$e,zt=((Oe-ue)*ot-(Ge-lt)*it)/(Pe*ot-nt*it);le=ue+Pe*zt-q.x,ve=lt+nt*zt-q.y;let R=le*le+ve*ve;if(R<=2)return new ce(le,ve);else De=Math.sqrt(R/2)}else{let Te=!1;if(Pe>Number.EPSILON){if(it>Number.EPSILON)Te=!0}else if(Pe<-Number.EPSILON){if(it<-Number.EPSILON)Te=!0}else if(Math.sign(nt)===Math.sign(ot))Te=!0;if(Te)le=-nt,ve=Pe,De=Math.sqrt(U);else le=Pe,ve=nt,De=Math.sqrt(U/2)}return new ce(le/De,ve/De)}let ee=[];for(let q=0,ie=I.length,se=ie-1,le=q+1;q<ie;q++,se++,le++){if(se===ie)se=0;if(le===ie)le=0;ee[q]=H(I[q],I[se],I[le])}let B=[],F,J=ee.concat();for(let q=0,ie=P;q<ie;q++){let se=N[q];F=[];for(let le=0,ve=se.length,De=ve-1,Pe=le+1;le<ve;le++,De++,Pe++){if(De===ve)De=0;if(Pe===ve)Pe=0;F[le]=H(se[le],se[De],se[Pe])}B.push(F),J=J.concat(F)}let Z;if(_===0)Z=os.triangulateShape(I,N);else{let q=[],ie=[];for(let se=0;se<_;se++){let le=se/_,ve=u*Math.cos(le*Math.PI/2),De=f*Math.sin(le*Math.PI/2)+p;for(let Pe=0,nt=I.length;Pe<nt;Pe++){let it=G(I[Pe],ee[Pe],De);if(xe(it.x,it.y,-ve),le===0)q.push(it)}for(let Pe=0,nt=P;Pe<nt;Pe++){let it=N[Pe];F=B[Pe];let ot=[];for(let U=0,et=it.length;U<et;U++){let Te=G(it[U],F[U],De);if(xe(Te.x,Te.y,-ve),le===0)ot.push(Te)}if(le===0)ie.push(ot)}}Z=os.triangulateShape(q,ie)}let W=Z.length,j=f+p;for(let q=0;q<k;q++){let ie=d?G(A[q],J[q],j):A[q];if(!M)xe(ie.x,ie.y,0);else T.copy(E.normals[0]).multiplyScalar(ie.x),S.copy(E.binormals[0]).multiplyScalar(ie.y),x.copy(v[0]).add(T).add(S),xe(x.x,x.y,x.z)}for(let q=1;q<=c;q++)for(let ie=0;ie<k;ie++){let se=d?G(A[ie],J[ie],j):A[ie];if(!M)xe(se.x,se.y,h/c*q);else T.copy(E.normals[q]).multiplyScalar(se.x),S.copy(E.binormals[q]).multiplyScalar(se.y),x.copy(v[q]).add(T).add(S),xe(x.x,x.y,x.z)}for(let q=_-1;q>=0;q--){let ie=q/_,se=u*Math.cos(ie*Math.PI/2),le=f*Math.sin(ie*Math.PI/2)+p;for(let ve=0,De=I.length;ve<De;ve++){let Pe=G(I[ve],ee[ve],le);xe(Pe.x,Pe.y,h+se)}for(let ve=0,De=N.length;ve<De;ve++){let Pe=N[ve];F=B[ve];for(let nt=0,it=Pe.length;nt<it;nt++){let ot=G(Pe[nt],F[nt],le);if(!M)xe(ot.x,ot.y,h+se);else xe(ot.x,ot.y+v[c-1].y,v[c-1].x+se)}}}de(),Ce();function de(){let q=i.length/3;if(d){let ie=0,se=k*ie;for(let le=0;le<W;le++){let ve=Z[le];je(ve[2]+se,ve[1]+se,ve[0]+se)}ie=c+_*2,se=k*ie;for(let le=0;le<W;le++){let ve=Z[le];je(ve[0]+se,ve[1]+se,ve[2]+se)}}else{for(let ie=0;ie<W;ie++){let se=Z[ie];je(se[2],se[1],se[0])}for(let ie=0;ie<W;ie++){let se=Z[ie];je(se[0]+k*c,se[1]+k*c,se[2]+k*c)}}n.addGroup(q,i.length/3-q,0)}function Ce(){let q=i.length/3,ie=0;Ie(I,ie),ie+=I.length;for(let se=0,le=N.length;se<le;se++){let ve=N[se];Ie(ve,ie),ie+=ve.length}n.addGroup(q,i.length/3-q,1)}function Ie(q,ie){let se=q.length;while(--se>=0){let le=se,ve=se-1;if(ve<0)ve=q.length-1;for(let De=0,Pe=c+_*2;De<Pe;De++){let nt=k*De,it=k*(De+1),ot=ie+le+nt,U=ie+ve+nt,et=ie+ve+it,Te=ie+le+it;Ze(ot,U,et,Te)}}}function xe(q,ie,se){o.push(q),o.push(ie),o.push(se)}function je(q,ie,se){He(q),He(ie),He(se);let le=i.length/3,ve=g.generateTopUV(n,i,le-3,le-2,le-1);Q(ve[0]),Q(ve[1]),Q(ve[2])}function Ze(q,ie,se,le){He(q),He(ie),He(le),He(ie),He(se),He(le);let ve=i.length/3,De=g.generateSideWallUV(n,i,ve-6,ve-3,ve-2,ve-1);Q(De[0]),Q(De[1]),Q(De[3]),Q(De[1]),Q(De[2]),Q(De[3])}function He(q){i.push(o[q*3+0]),i.push(o[q*3+1]),i.push(o[q*3+2])}function Q(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return F0(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new tc[i.type]().fromJSON(i);return new aa(n,e.options)}}var U0={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ce(a,1-l),new ce(c,1-d),new ce(u,1-p),new ce(_,1-g)];else return[new ce(o,1-l),new ce(h,1-d),new ce(f,1-p),new ce(m,1-g)]}};function F0(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class Yt extends lr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Yt(e.radius,e.detail)}}class oa extends dt{constructor(e=[new ce(0,-0.5),new ce(0.5,0),new ce(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=at(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new D,d=new ce,u=new D,f=new D,p=new D,_=0,m=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:_=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,u.x=m*1,u.y=-_,u.z=m*0,p.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:p.normalize(),o.push(p.x,p.y,p.z);break;default:_=e[g+1].x-e[g].x,m=e[g+1].y-e[g].y,u.x=m*1,u.y=-_,u.z=m*0,f.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),o.push(u.x,u.y,u.z),p.copy(f)}for(let g=0;g<=t;g++){let v=n+g*c*i,M=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*E,r.push(h.x,h.y,h.z),d.x=g/t,d.y=S/(e.length-1),a.push(d.x,d.y);let T=o[3*S+0]*M,x=o[3*S+1],y=o[3*S+0]*E;l.push(T,x,y)}}for(let g=0;g<t;g++)for(let v=0;v<e.length-1;v++){let M=v+g*e.length,E=M,S=M+e.length,T=M+e.length+1,x=M+1;s.push(E,S,x),s.push(T,x,S)}this.setIndex(s),this.setAttribute("position",new Fe(r,3)),this.setAttribute("uv",new Fe(a,2)),this.setAttribute("normal",new Fe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oa(e.points,e.segments,e.phiStart,e.phiLength)}}class vs extends lr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vs(e.radius,e.detail)}}class mn extends dt{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],f=[],p=[],_=[];for(let m=0;m<c;m++){let g=m*d-r;for(let v=0;v<l;v++){let M=v*h-s;f.push(M,-g,0),p.push(0,0,1),_.push(v/a),_.push(1-m/o)}}for(let m=0;m<o;m++)for(let g=0;g<a;g++){let v=g+l*m,M=g+l*(m+1),E=g+1+l*(m+1),S=g+1+l*m;u.push(v,M,S),u.push(M,E,S)}this.setIndex(u),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.widthSegments,e.heightSegments)}}class la extends dt{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,d=(t-e)/i,u=new D,f=new ce;for(let p=0;p<=i;p++){for(let _=0;_<=n;_++){let m=s+_/n*r;u.x=h*Math.cos(m),u.y=h*Math.sin(m),o.push(u.x,u.y,u.z),l.push(0,0,1),f.x=(u.x/t+1)/2,f.y=(u.y/t+1)/2,c.push(f.x,f.y)}h+=d}for(let p=0;p<i;p++){let _=p*(n+1);for(let m=0;m<n;m++){let g=m+_,v=g,M=g+n+1,E=g+n+2,S=g+1;a.push(v,M,S),a.push(M,E,S)}}this.setIndex(a),this.setAttribute("position",new Fe(o,3)),this.setAttribute("normal",new Fe(l,3)),this.setAttribute("uv",new Fe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Pt extends dt{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new D,d=new D,u=[],f=[],p=[],_=[];for(let m=0;m<=n;m++){let g=[],v=m/n,M=r+v*a,E=e*Math.cos(M),S=Math.sqrt(e*e-E*E),T=0;if(m===0&&r===0)T=0.5/t;else if(m===n&&o===Math.PI)T=-0.5/t;for(let x=0;x<=t;x++){let y=x/t,A=i+y*s;h.x=-S*Math.cos(A),h.y=E,h.z=S*Math.sin(A),f.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),_.push(y+T,1-v),g.push(l++)}c.push(g)}for(let m=0;m<n;m++)for(let g=0;g<t;g++){let v=c[m][g+1],M=c[m][g],E=c[m+1][g],S=c[m+1][g+1];if(m!==0||r>0)u.push(v,M,S);if(m!==n-1||o<Math.PI)u.push(M,E,S)}this.setIndex(u),this.setAttribute("position",new Fe(f,3)),this.setAttribute("normal",new Fe(p,3)),this.setAttribute("uv",new Fe(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class on extends dt{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new D,u=new D,f=new D;for(let p=0;p<=n;p++){let _=r+p/n*a;for(let m=0;m<=i;m++){let g=m/i*s;u.x=(e+t*Math.cos(_))*Math.cos(g),u.y=(e+t*Math.cos(_))*Math.sin(g),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(m/i),h.push(p/n)}}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){let m=(i+1)*p+_-1,g=(i+1)*(p-1)+_-1,v=(i+1)*(p-1)+_,M=(i+1)*p+_;o.push(m,g,M),o.push(g,v,M)}this.setIndex(o),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(c,3)),this.setAttribute("uv",new Fe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ys(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(yd(s))if(s.isRenderTargetTexture)Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(yd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function gn(e){let t={};for(let n=0;n<e.length;n++){let i=ys(e[n]);for(let s in i)t[s]=i[s]}return t}function yd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function O0(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function vh(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return gt.workingColorSpace}var Cf={clone:ys,merge:gn},B0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class wt extends ni{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B0,this.fragmentShader=z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=O0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new pe().setHex(i.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new At().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Qe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class yh extends wt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xt extends ni{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ri extends xt{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Bn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Oo extends ni{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new pe(16777215),this.specular=new pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bo extends ni{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new jn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Mh extends ni{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sh extends ni{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Zs(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function so(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class Ms{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class bh extends Ms{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,f=(n-t)/(i-t),p=f*f,_=p*f,m=-d*_+2*d*p-d*f,g=(1+d)*_+(-1.5-2*d)*p+(-0.5+d)*f+1,v=(-1-u)*_+(1.5+u)*p+0.5*f,M=u*_-u*p;for(let E=0;E!==a;++E)s[E]=m*r[c+E]+g*r[l+E]+v*r[o+E]+M*r[h+E];return s}}class Eh extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class wh extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class Th extends Ms{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-t)/(i-t),p=1-f;for(let _=0;_!==a;++_)s[_]=r[l+_]*p+r[o+_]*f;return s}let d=a*2,u=e-1;for(let f=0;f!==a;++f){let p=r[l+f],_=r[o+f],m=u*d+f*2,g=h[m],v=h[m+1],M=e*d+f*2,E=c[M],S=c[M+1],T=G0(n,t,g,E,i);s[f]=If(T,p,v,S,_)}return s}}function If(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function H0(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function G0(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=If(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=H0(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Wn{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Zs(t,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Zs(e.times,Array),values:Zs(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(so(e.settings))n.settings={inTangents:Zs(e.settings.inTangents,Array),outTangents:Zs(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Th(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(so(this.settings))Md(this.settings.inTangents,e),Md(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(so(this.settings))Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Xe("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xe("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xe("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Xe("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Cm(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let f=0;f!==n;++f){let p=t[h+f];if(p!==t[d+f]||p!==t[u+f]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,so(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Md(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Sd(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=2301;class Ss extends Wn{constructor(e,t,n){super(e,t,n)}}Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=2300;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;class Ah extends Wn{constructor(e,t,n,i){super(e,t,n,i)}}Ah.prototype.ValueTypeName="color";class Rh extends Wn{constructor(e,t,n,i){super(e,t,n,i)}}Rh.prototype.ValueTypeName="number";class Ch extends Ms{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)pn.slerpFlat(s,0,r,l-a,r,l,o);return s}}class zo extends Wn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}}zo.prototype.ValueTypeName="quaternion";zo.prototype.InterpolantFactoryMethodSmooth=void 0;class bs extends Wn{constructor(e,t,n){super(e,t,n)}}bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=2300;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ih extends Wn{constructor(e,t,n,i){super(e,t,n,i)}}Ih.prototype.ValueTypeName="vector";class Ph{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],f=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Pf=new Ph;class Lh{constructor(e){if(this.manager=e!==void 0?e:Pf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Lh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ho extends Et{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Go extends Ho{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Ql=new ut,bd=new D,Ed=new D;class Dh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bd.setFromMatrixPosition(e.matrixWorld),t.position.copy(bd),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ql.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ql,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var ro=new D,ao=new pn,oi=new D;class cr extends Et{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose(ro,ao,oi),oi.x===1&&oi.y===1&&oi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ro,ao,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose(ro,ao,oi),oi.x===1&&oi.y===1&&oi.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(ro,ao,oi.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var zi=new D,wd=new ce,Td=new ce;class bn extends cr{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=Qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return Qs*2*Math.atan(Math.tan(Fr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Td),t.subVectors(Td,wd)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class hr extends cr{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Lf extends Dh{constructor(){super(new hr(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class ko extends Ho{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Lf}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var $s=-90,Js=1;class ca extends Et{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new bn($s,Js,e,t);i.layers=this.layers,this.add(i);let s=new bn($s,Js,e,t);s.layers=this.layers,this.add(s);let r=new bn($s,Js,e,t);r.layers=this.layers,this.add(r);let a=new bn($s,Js,e,t);a.layers=this.layers,this.add(a);let o=new bn($s,Js,e,t);o.layers=this.layers,this.add(o);let l=new bn($s,Js,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class Nh extends bn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}var Uh="\\[\\]\\.:\\/",k0=new RegExp("["+Uh+"]","g"),Fh="[^"+Uh+"]",W0="[^"+Uh.replace("\\.","")+"]",V0=/((?:WC+[\/:])*)/.source.replace("WC",Fh),X0=/(WCOD+)?/.source.replace("WCOD",W0),q0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fh),Y0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fh),Z0=new RegExp("^"+V0+X0+q0+Y0+"$"),$0=["material","materials","bones","map"],oo=["__proto__","constructor","prototype"];class Df{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Tt{constructor(e,t,n){this.path=t,this.parsedPath=n||Tt.parseTrackName(t),this.node=Tt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new Tt(e,t,n);else return new Tt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(k0,"")}static parseTrackName(e){let t=Z0.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if($0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=Tt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(oo.includes(n)||oo.includes(t.objectIndex)||oo.includes(i)||oo.includes(s)){Xe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Xe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Tt.Composite=Df;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v1=new Float32Array(1);class Nf{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function Oh(e,t,n,i){let s=J0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function J0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Ye("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function np(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function eg(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,f=e.createBuffer();e.bindBuffer(c,f),e.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let p=1;p<u.length;p++){let _=u[f],m=u[p];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++f,u[f]=m}u.length=f+1;for(let p=0,_=u.length;p<_;p++){let m=u[p];e.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ng=`#ifdef USE_ALPHAHASH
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
#endif`,ig=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ag=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,og=`#ifdef USE_AOMAP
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
#endif`,lg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cg=`#ifdef USE_BATCHING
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
#endif`,hg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ug=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pg=`#ifdef USE_IRIDESCENCE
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
#endif`,mg=`#ifdef USE_BUMPMAP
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
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Eg=`#define PI 3.141592653589793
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
} // validated`,wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Tg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Ug=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gg=`#ifdef USE_GRADIENTMAP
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
}`,kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qg=`#ifdef USE_ANISOTROPY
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
#endif`,Yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kg=`PhysicalMaterial material;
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
#endif`,jg=`uniform sampler2D dfgLUT;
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
}`,Qg=`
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
#endif`,ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hx=`#if defined( USE_POINTS_UV )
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
#endif`,ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,px=`#if defined( USE_MORPHCOLORS )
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
#endif`,mx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`#ifdef USE_MORPHTARGETS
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
#endif`,xx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Ex=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ax=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ix=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Nx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ux=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zx=`float getShadowMask() {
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
}`,Hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Wx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform float backgroundBlurriness;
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,l_=`#define DISTANCE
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
}`,c_=`#define DISTANCE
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d_=`uniform float scale;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 diffuse;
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,S_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,E_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,T_=`#define TOON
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
}`,A_=`#define TOON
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
}`,R_=`uniform float size;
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
}`,C_=`uniform vec3 diffuse;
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
}`,I_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:tg,alphahash_pars_fragment:ng,alphamap_fragment:ig,alphamap_pars_fragment:sg,alphatest_fragment:rg,alphatest_pars_fragment:ag,aomap_fragment:og,aomap_pars_fragment:lg,batching_pars_vertex:cg,batching_vertex:hg,begin_vertex:ug,beginnormal_vertex:dg,bsdfs:fg,iridescence_fragment:pg,bumpmap_pars_fragment:mg,clipping_planes_fragment:gg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:_g,clipping_planes_vertex:vg,color_fragment:yg,color_pars_fragment:Mg,color_pars_vertex:Sg,color_vertex:bg,common:Eg,defaultnormal_vertex:wg,displacementmap_pars_vertex:Tg,displacementmap_vertex:Ag,emissivemap_fragment:Rg,emissivemap_pars_fragment:Cg,colorspace_fragment:Ig,colorspace_pars_fragment:Pg,envmap_fragment:Lg,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ng,envmap_pars_vertex:Ug,envmap_physical_pars_fragment:qg,envmap_vertex:Fg,fog_vertex:Og,fog_pars_vertex:Bg,fog_fragment:zg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Gg,lightmap_pars_fragment:kg,lights_lambert_fragment:Wg,lights_lambert_pars_fragment:Vg,lights_pars_begin:Xg,lights_toon_fragment:Yg,lights_toon_pars_fragment:Zg,lights_phong_fragment:$g,lights_phong_pars_fragment:Jg,lights_physical_fragment:Kg,lights_physical_pars_fragment:jg,lights_fragment_begin:Qg,lights_fragment_maps:ex,lights_fragment_end:tx,lightprobes_pars_fragment:nx,logdepthbuf_fragment:ix,logdepthbuf_pars_fragment:sx,logdepthbuf_pars_vertex:rx,logdepthbuf_vertex:ax,map_fragment:ox,map_pars_fragment:lx,map_particle_fragment:cx,map_particle_pars_fragment:hx,metalnessmap_fragment:ux,metalnessmap_pars_fragment:dx,morphinstance_vertex:fx,morphcolor_vertex:px,morphnormal_vertex:mx,morphtarget_pars_vertex:gx,morphtarget_vertex:xx,normal_fragment_begin:_x,normal_fragment_maps:vx,normal_pars_fragment:yx,normal_pars_vertex:Mx,normal_vertex:Sx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Ex,clearcoat_normal_fragment_maps:wx,clearcoat_pars_fragment:Tx,iridescence_pars_fragment:Ax,opaque_fragment:Rx,packing:Cx,premultiplied_alpha_fragment:Ix,project_vertex:Px,dithering_fragment:Lx,dithering_pars_fragment:Dx,roughnessmap_fragment:Nx,roughnessmap_pars_fragment:Ux,shadowmap_pars_fragment:Fx,shadowmap_pars_vertex:Ox,shadowmap_vertex:Bx,shadowmask_pars_fragment:zx,skinbase_vertex:Hx,skinning_pars_vertex:Gx,skinning_vertex:kx,skinnormal_vertex:Wx,specularmap_fragment:Vx,specularmap_pars_fragment:Xx,tonemapping_fragment:qx,tonemapping_pars_fragment:Yx,transmission_fragment:Zx,transmission_pars_fragment:$x,uv_pars_fragment:Jx,uv_pars_vertex:Kx,uv_vertex:jx,worldpos_vertex:Qx,background_vert:e_,background_frag:t_,backgroundCube_vert:n_,backgroundCube_frag:i_,cube_vert:s_,cube_frag:r_,depth_vert:a_,depth_frag:o_,distance_vert:l_,distance_frag:c_,equirect_vert:h_,equirect_frag:u_,linedashed_vert:d_,linedashed_frag:f_,meshbasic_vert:p_,meshbasic_frag:m_,meshlambert_vert:g_,meshlambert_frag:x_,meshmatcap_vert:__,meshmatcap_frag:v_,meshnormal_vert:y_,meshnormal_frag:M_,meshphong_vert:S_,meshphong_frag:b_,meshphysical_vert:E_,meshphysical_frag:w_,meshtoon_vert:T_,meshtoon_frag:A_,points_vert:R_,points_frag:C_,shadow_vert:I_,shadow_frag:P_,sprite_vert:L_,sprite_frag:D_};class qo extends an{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Io(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new st(5,5,5),s=new wt({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:ds});s.uniforms.tEquirect.value=t;let r=new tt(i,s),a=t.minFilter;if(t.minFilter===ui)t.minFilter=wn;return new ca(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class Gh{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ca(1,10,null),this._boxMesh=new tt(new st(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===fs||e.mapping===Gi){if(this._cubemapMaterial===null)this._cubemapMaterial=Ff(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Uf(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Xo(e,t,n){return new qo(e,{minFilter:ui,generateMipmaps:t,type:Hn,colorSpace:jc,depthBuffer:n})}function dr(e,t,n){return new wt({name:e,uniforms:t,vertexShader:Ke.cube_vert,fragmentShader:n,side:fn,blending:ds,depthTest:!1,depthWrite:!1})}function Uf(e){return dr(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(e){return dr(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N_=256,Of=256,U_=512;class ip{constructor(e){this._cubeMapGenerator=new Gh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Kr(6/s),16),N_),a=Math.min(2*r,Of),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Xo(r,!1,!1),n.texture.minFilter=wn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=F_();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===fs||e.mapping===Gi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Kr(i),Of),U_);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Xo(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function F_(){return dr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new pe(16777215)},opacity:{value:1},center:{value:new ce(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},mi={basic:{uniforms:gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new pe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:gn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new pe(0)},specular:{value:new pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:gn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:gn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new pe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:gn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:gn([we.points,we.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:gn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:gn([we.common,we.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:gn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:gn([we.sprite,we.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:gn([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:gn([we.lights,we.fog,{color:{value:new pe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};mi.physical={uniforms:gn([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new pe(0)},specularColor:{value:new pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Wo={r:0,b:0,g:0},O_=new ut,sp=new Qe;sp.set(-1,0,0,0,1,0,0,0,1);function B_(e,t,n,i,s,r){let a=new pe(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,p=null;function _(S){let T=S.isScene===!0?S.background:null;if(T&&T.isTexture){let x=T.mapping;if((x===fs||x===Gi||x===Zr||x===$r)&&S.backgroundBlurriness>0&&T.isPMREMTexture===!1)T=m(S);else T=t.get(T)}return T}function m(S){let T=S.background,x=f.get(S);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x);let y=S.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==y){let A=T.image;if(!(A&&(T.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(p===null)p=new ip(e);if(x.renderTarget=p.fromTexture(T,y,x.renderTarget),x.texture!==T){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);T.addEventListener("dispose",x.onTextureDispose),x.texture=T}x.version=T.pmremVersion,x.blurriness=y}return x.renderTarget.texture}function g(S){let T=!1,x=_(S);if(x===null)M(a,o);else if(x&&x.isColor)M(x,1),T=!0;let y=e.xr.getEnvironmentBlendMode();if(y==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(y==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||T)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function v(S,T){let x=_(T);if(x&&x.isCubeTexture){if(c===void 0)c=new tt(new st(1,1,1),new wt({name:"BackgroundCubeMaterial",uniforms:ys(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,A,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O_.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(sp);if(c.material.toneMapped=gt.getTransfer(x.colorSpace)!==It,h!==x||d!==x.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=x,d=x.version,u=e.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new tt(new mn(2,2),new wt({name:"BackgroundMaterial",uniforms:ys(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=gt.getTransfer(x.colorSpace)!==It,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||d!==x.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=x,d=x.version,u=e.toneMapping;l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)}}function M(S,T){S.getRGB(Wo,vh(e)),n.buffers.color.setClear(Wo.r,Wo.g,Wo.b,T,r)}function E(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,p!==null)p.dispose(),p=null}return{getClearColor:function(){return a},setClearColor:function(S,T=1){a.set(S),o=T,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:g,addToRenderList:v,dispose:E}}function z_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,z,P,I,G){let k=!1,H=d(C,I,P,z);if(r!==H)r=H,c(r.object);if(k=f(C,I,P,G),k)p(C,I,P,G);if(G!==null)t.update(G,e.ELEMENT_ARRAY_BUFFER);if(k||a){if(a=!1,E(C,z,P,I),G!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function d(C,z,P,I){let G=I.wireframe===!0,k=i[z.id];if(k===void 0)k={},i[z.id]=k;let H=C.isInstancedMesh===!0?C.id:0,ee=k[H];if(ee===void 0)ee={},k[H]=ee;let B=ee[P.id];if(B===void 0)B={},ee[P.id]=B;let F=B[G];if(F===void 0)F=u(l()),B[G]=F;return F}function u(C){let z=[],P=[],I=[];for(let G=0;G<n;G++)z[G]=0,P[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:P,attributeDivisors:I,object:C,attributes:{},index:null}}function f(C,z,P,I){let G=r.attributes,k=z.attributes,H=0,ee=P.getAttributes();for(let B in ee)if(ee[B].location>=0){let J=G[B],Z=k[B];if(Z===void 0){if(B==="instanceMatrix"&&C.instanceMatrix)Z=C.instanceMatrix;if(B==="instanceColor"&&C.instanceColor)Z=C.instanceColor}if(J===void 0)return!0;if(J.attribute!==Z)return!0;if(Z&&J.data!==Z.data)return!0;H++}if(r.attributesNum!==H)return!0;if(r.index!==I)return!0;return!1}function p(C,z,P,I){let G={},k=z.attributes,H=0,ee=P.getAttributes();for(let B in ee)if(ee[B].location>=0){let J=k[B];if(J===void 0){if(B==="instanceMatrix"&&C.instanceMatrix)J=C.instanceMatrix;if(B==="instanceColor"&&C.instanceColor)J=C.instanceColor}let Z={};if(Z.attribute=J,J&&J.data)Z.data=J.data;G[B]=Z,H++}r.attributes=G,r.attributesNum=H,r.index=I}function _(){let C=r.newAttributes;for(let z=0,P=C.length;z<P;z++)C[z]=0}function m(C){g(C,0)}function g(C,z){let P=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;if(P[C]=1,I[C]===0)e.enableVertexAttribArray(C),I[C]=1;if(G[C]!==z)e.vertexAttribDivisor(C,z),G[C]=z}function v(){let C=r.newAttributes,z=r.enabledAttributes;for(let P=0,I=z.length;P<I;P++)if(z[P]!==C[P])e.disableVertexAttribArray(P),z[P]=0}function M(C,z,P,I,G,k,H){if(H===!0)e.vertexAttribIPointer(C,z,P,G,k);else e.vertexAttribPointer(C,z,P,I,G,k)}function E(C,z,P,I){_();let G=I.attributes,k=P.getAttributes(),H=z.defaultAttributeValues;for(let ee in k){let B=k[ee];if(B.location>=0){let F=G[ee];if(F===void 0){if(ee==="instanceMatrix"&&C.instanceMatrix)F=C.instanceMatrix;if(ee==="instanceColor"&&C.instanceColor)F=C.instanceColor}if(F!==void 0){let J=F.normalized,Z=F.itemSize,W=t.get(F);if(W===void 0)continue;let{buffer:j,type:de,bytesPerElement:Ce}=W,Ie=de===e.INT||de===e.UNSIGNED_INT||F.gpuType===mc;if(F.isInterleavedBufferAttribute){let xe=F.data,je=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Ze=F.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let He=0;He<B.locationSize;He++)g(B.location+He,xe.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=xe.meshPerAttribute*xe.count}else for(let He=0;He<B.locationSize;He++)m(B.location+He);e.bindBuffer(e.ARRAY_BUFFER,j);for(let He=0;He<B.locationSize;He++)M(B.location+He,Z/B.locationSize,de,J,je*Ce,(Ze+Z/B.locationSize*He)*Ce,Ie)}else{if(F.isInstancedBufferAttribute){for(let xe=0;xe<B.locationSize;xe++)g(B.location+xe,F.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=F.meshPerAttribute*F.count}else for(let xe=0;xe<B.locationSize;xe++)m(B.location+xe);e.bindBuffer(e.ARRAY_BUFFER,j);for(let xe=0;xe<B.locationSize;xe++)M(B.location+xe,Z/B.locationSize,de,J,Z*Ce,Z/B.locationSize*xe*Ce,Ie)}}else if(H!==void 0){let J=H[ee];if(J!==void 0)switch(J.length){case 2:e.vertexAttrib2fv(B.location,J);break;case 3:e.vertexAttrib3fv(B.location,J);break;case 4:e.vertexAttrib4fv(B.location,J);break;default:e.vertexAttrib1fv(B.location,J)}}}}v()}function S(){A();for(let C in i){let z=i[C];for(let P in z){let I=z[P];for(let G in I){let k=I[G];for(let H in k)h(k[H].object),delete k[H];delete I[G]}}delete i[C]}}function T(C){if(i[C.id]===void 0)return;let z=i[C.id];for(let P in z){let I=z[P];for(let G in I){let k=I[G];for(let H in k)h(k[H].object),delete k[H];delete I[G]}}delete i[C.id]}function x(C){for(let z in i){let P=i[z];for(let I in P){let G=P[I];if(G[C.id]===void 0)continue;let k=G[C.id];for(let H in k)h(k[H].object),delete k[H];delete G[C.id]}}}function y(C){for(let z in i){let P=i[z],I=C.isInstancedMesh===!0?C.id:0,G=P[I];if(G===void 0)continue;for(let k in G){let H=G[k];for(let ee in H)h(H[ee].object),delete H[ee];delete G[k]}if(delete P[I],Object.keys(P).length===0)delete i[z]}}function A(){if(N(),a=!0,r===s)return;r=s,c(r.object)}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:N,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfObject:y,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function H_(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G_(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){if(x!==ei&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(x){let y=x===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(x!==Qn&&x!==zn&&!y&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),M=e.getParameter(e.MAX_VARYING_VECTORS),E=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),S=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:E,maxSamples:S,samples:T}}function k_(e){let t=this,n=null,i=0,s=!1,r=!1,a=new li,o=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){let{clippingPlanes:p,clipIntersection:_,clipShadows:m}=d,g=e.get(d);if(!s||p===null||p.length===0||r&&!m)if(r)h(null);else c();else{let v=r?0:i,M=v*4,E=g.clippingState||null;l.value=E,E=h(p,u,M,f);for(let S=0;S!==M;++S)E[S]=n[S];g.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,f,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=f+_*4,v=u.matrixWorldInverse;if(o.getNormalMatrix(v),m===null||m.length<g)m=new Float32Array(g);for(let M=0,E=f;M!==_;++M,E+=4)a.copy(d[M]).applyMatrix4(v,o),a.normal.toArray(m,E),m[E+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Bf=256,W_=3,V_=20,rp=256,ap=16,X_=3,q_=new D,Y_=new pe;class ur{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=q_}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:f}=o,p=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,p===null)e.background=o.getClearColor(Y_);let _=new ca(n,i,c);if(_.position.copy(a),_.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=f,e.background=p,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Kr(e))}_fromTexture(e,t){if(e.mapping===fs||e.mapping===Gi)this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xo(e,!1,!1),n=Math.log2(e)-W_;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Xo(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=Z_(),this._integrationMaterial=$_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/ap);for(let r=0;r<=n;r++){let a=ur.lodToRoughness(r,n);if(r>n-X_)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(rp*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=J_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function Z_(){return dr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function $_(){return dr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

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
	`)}function J_(){return dr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${V_}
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
	`)}function K_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){if(u===null||u===void 0)return null;if(f)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Zr||f===$r)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new qo(p.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,p=f===Zr||f===$r,_=f===fs||f===Gi;if(p||_){let m=n.get(u),g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g){if(i===null)i=new ur(e);return m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture}else if(m!==void 0)return m.texture;else{let v=u.image;if(p&&v&&v.height>0||_&&v&&l(v)){if(i===null)i=new ur(e);return m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",h),m.texture}else return null}}}return u}function o(u,f){if(f===Zr)u.mapping=fs;else if(f===$r)u.mapping=Gi;return u}function l(u){let f=0,p=6;for(let _=0;_<p;_++)if(u[_]!==void 0)f++;return f===p}function c(u){let f=u.target;f.removeEventListener("dispose",c);let p=t.get(f);if(p!==void 0)t.delete(f),p.dispose()}function h(u){let f=u.target;f.removeEventListener("dispose",h);let p=n.get(f);if(p!==void 0)n.delete(f),p.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function j_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Bn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Q_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((p)=>delete s[p]);function o(p){l(p.target)}function l(p){if(p.index!==null)t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);if(_)t.remove(_),r.delete(p);if(i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;n.memory.geometries--}function c(p,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],e.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,E=new(m.count>=65535?na:ta)(Math.ceil(v/3)*6,1),S=E.array;if(_!==null){let x=_.array;g=_.version;for(let y=0,A=0;y<v;y+=3){let N=x[y+0],C=x[y+1],z=x[y+2];S[A++]=N,S[A++]=C,S[A++]=C,S[A++]=z,S[A++]=z,S[A++]=N}}else{g=m.version;for(let x=0,y=0;x<v;x+=3){let A=x+0,N=x+1,C=x+2;S[y++]=A,S[y++]=N,S[y++]=N,S[y++]=C,S[y++]=C,S[y++]=A}}E.version=g;let T=r.get(p);if(T)t.remove(T);r.set(p,E)}function u(p){let _=r.get(p);if(_){let m=p.index;if(m!==null){if(_.version<m.version)d(p)}}else d(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function ev(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){if(f===0)return;e.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f)}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let _=0;for(let m=0;m<f;m++)_+=u[m];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function tv(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function nv(e,t,n){let i=new WeakMap,s=new At;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(u!==void 0)u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;if(f===!0)M=1;if(p===!0)M=2;if(_===!0)M=3;let E=o.attributes.position.count*M,S=1;if(E>t.maxTextureSize)S=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize;let T=new Float32Array(E*S*4*d),x=new wo(T,E,S,d);x.type=zn,x.needsUpdate=!0;let y=M*4;for(let N=0;N<d;N++){let C=m[N],z=g[N],P=v[N],I=E*S*4*N;for(let G=0;G<C.count;G++){let k=G*y;if(f===!0)s.fromBufferAttribute(C,G),T[I+k+0]=s.x,T[I+k+1]=s.y,T[I+k+2]=s.z,T[I+k+3]=0;if(p===!0)s.fromBufferAttribute(z,G),T[I+k+4]=s.x,T[I+k+5]=s.y,T[I+k+6]=s.z,T[I+k+7]=0;if(_===!0)s.fromBufferAttribute(P,G),T[I+k+8]=s.x,T[I+k+9]=s.y,T[I+k+10]=s.z,T[I+k+11]=P.itemSize===4?s.w:1}}u={count:d,texture:x,size:new ce(E,S)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function iv(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var sv={[lc]:"LINEAR_TONE_MAPPING",[cc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[uc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[fc]:"NEUTRAL_TONE_MAPPING",[Yr]:"CUSTOM_TONE_MAPPING"};function rv(e,t,n,i,s,r){let a=new an(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dt;h.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let d=new yh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tt(h,d),f=new hr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,v=null,M=[],E=!1,S=performance.now();this.setSize=function(T,x){if(a.setSize(T,x),o!==null)o.setSize(T,x);if(l!==null)l.setSize(T,x);for(let y=0;y<M.length;y++){let A=M[y];if(A.setSize)A.setSize(T,x)}},this.setEffects=function(T){M=T,E=M.length>0&&M[0].isRenderPass===!0;let{width:x,height:y}=a;if(M.length>0&&o===null)o=new an(x,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new an(x,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&M.some((N)=>N.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new Vi(x,y),r===!0)c.format=wi,c.type=ps}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let N=0;N<M.length;N++){let C=M[N];if(C.setSize)C.setSize(x,y);if(A&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(T,x){if(m)return!1;if(T.toneMapping===hi&&M.length===0)return!1;if(v=x,x!==null){let{width:y,height:A}=x;if(a.width!==y||a.height!==A)this.setSize(y,A)}if(E===!1)T.setRenderTarget(a);return g=T.toneMapping,T.toneMapping=hi,!0},this.hasRenderPass=function(){return E},this.end=function(T){T.toneMapping=g,m=!0;let x=performance.now(),y=(x-S)/1000;S=x;let A=a,N=o;for(let C=0;C<M.length;C++){let z=M[C];if(z.enabled===!1)continue;if(z.render(T,N,A,y),z.needsSwap!==!1)A=N,N=N===o?l:o}if(p!==T.outputColorSpace||_!==T.toneMapping){if(p=T.outputColorSpace,_=T.toneMapping,d.defines={},gt.getTransfer(p)===It)d.defines.SRGB_TRANSFER="";let C=sv[_];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,T.setRenderTarget(v),T.render(u,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var op=new rn,lp=new Vi(1,1),cp=new Po(1),hp=new wo,up=new hh,dp=new Io,zf=[],Hf=[],Gf=new Float32Array(16),kf=new Float32Array(9),Wf=new Float32Array(4);function fr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=zf[s];if(r===void 0)r=new Float32Array(s),zf[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function Kt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function jt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Yo(e,t){let n=Hf[t];if(n===void 0)n=new Int32Array(t),Hf[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function av(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function ov(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Kt(n,t))return;e.uniform2fv(this.addr,t),jt(n,t)}}function lv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(Kt(n,t))return;e.uniform3fv(this.addr,t),jt(n,t)}}function cv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Kt(n,t))return;e.uniform4fv(this.addr,t),jt(n,t)}}function hv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),jt(n,t)}else{if(Kt(n,i))return;Wf.set(i),e.uniformMatrix2fv(this.addr,!1,Wf),jt(n,i)}}function uv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),jt(n,t)}else{if(Kt(n,i))return;kf.set(i),e.uniformMatrix3fv(this.addr,!1,kf),jt(n,i)}}function dv(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(Kt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),jt(n,t)}else{if(Kt(n,i))return;Gf.set(i),e.uniformMatrix4fv(this.addr,!1,Gf),jt(n,i)}}function fv(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function pv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Kt(n,t))return;e.uniform2iv(this.addr,t),jt(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Kt(n,t))return;e.uniform3iv(this.addr,t),jt(n,t)}}function gv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Kt(n,t))return;e.uniform4iv(this.addr,t),jt(n,t)}}function xv(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function _v(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(Kt(n,t))return;e.uniform2uiv(this.addr,t),jt(n,t)}}function vv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(Kt(n,t))return;e.uniform3uiv(this.addr,t),jt(n,t)}}function yv(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(Kt(n,t))return;e.uniform4uiv(this.addr,t),jt(n,t)}}function Zo(e){if(e.version===0)e.compareFunction=nh,e.needsUpdate=!0;return e}function Mv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Zo(lp);else r=op;n.setTexture2D(t||r,s)}function Sv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||up,s)}function bv(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Zo(cp);else r=dp;n.setTextureCube(t||r,s)}function Ev(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||hp,s)}function wv(e){switch(e){case 5126:return av;case 35664:return ov;case 35665:return lv;case 35666:return cv;case 35674:return hv;case 35675:return uv;case 35676:return dv;case 5124:case 35670:return fv;case 35667:case 35671:return pv;case 35668:case 35672:return mv;case 35669:case 35673:return gv;case 5125:return xv;case 36294:return _v;case 36295:return vv;case 36296:return yv;case 35678:case 36198:case 36298:case 36306:case 35682:return Mv;case 35679:case 36299:case 36307:return Sv;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return Ev}}function Tv(e,t){e.uniform1fv(this.addr,t)}function Av(e,t){let n=fr(t,this.size,2);e.uniform2fv(this.addr,n)}function Rv(e,t){let n=fr(t,this.size,3);e.uniform3fv(this.addr,n)}function Cv(e,t){let n=fr(t,this.size,4);e.uniform4fv(this.addr,n)}function Iv(e,t){let n=fr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Pv(e,t){let n=fr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Lv(e,t){let n=fr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Dv(e,t){e.uniform1iv(this.addr,t)}function Nv(e,t){e.uniform2iv(this.addr,t)}function Uv(e,t){e.uniform3iv(this.addr,t)}function Fv(e,t){e.uniform4iv(this.addr,t)}function Ov(e,t){e.uniform1uiv(this.addr,t)}function Bv(e,t){e.uniform2uiv(this.addr,t)}function zv(e,t){e.uniform3uiv(this.addr,t)}function Hv(e,t){e.uniform4uiv(this.addr,t)}function Gv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Kt(i,r))e.uniform1iv(this.addr,r),jt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Zo(lp);else a=op;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function kv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Kt(i,r))e.uniform1iv(this.addr,r),jt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||up,r[a])}function Wv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Kt(i,r))e.uniform1iv(this.addr,r),jt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Zo(cp);else a=dp;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function Vv(e,t,n){let i=this.cache,s=t.length,r=Yo(n,s);if(!Kt(i,r))e.uniform1iv(this.addr,r),jt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||hp,r[a])}function Xv(e){switch(e){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Gv;case 35679:case 36299:case 36307:return kv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Vv}}class fp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wv(t.type)}}class pp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xv(t.type)}}class mp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var Bh=/(\w+)(\])?(\[|\.)?/g;function Vf(e,t){e.seq.push(t),e.map[t.id]=t}function qv(e,t,n){let i=e.name,s=i.length;Bh.lastIndex=0;while(!0){let r=Bh.exec(i),a=Bh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Vf(n,c===void 0?new fp(o,e,t):new pp(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new mp(o),Vf(n,d);n=d}}}class da{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);qv(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function Xf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Yv=37297,Zv=0;function $v(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var qf=new Qe;function Jv(e){gt._getMatrix(qf,gt.workingColorSpace,e);let t=`mat3( ${qf.elements.map((n)=>n.toFixed(4))} )`;switch(gt.getTransfer(e)){case Qc:return[t,"LinearTransferOETF"];case It:return[t,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Yf(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+$v(e.getShaderSource(t),o)}else return r}function Kv(e,t){let n=Jv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jv={[lc]:"Linear",[cc]:"Reinhard",[hc]:"Cineon",[uc]:"ACESFilmic",[dc]:"AgX",[fc]:"Neutral",[Yr]:"Custom"};function Qv(e,t){let n=jv[t];if(n===void 0)return Ye("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Vo=new D;function ey(){gt.getLuminanceCoefficients(Vo);let e=Vo.x.toFixed(4),t=Vo.y.toFixed(4),n=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ty(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function ny(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function iy(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ua(e){return e!==""}function Zf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(e){return e.replace(sy,ry)}function ry(e,t){let n=Ke[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(n)}var ay=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jf(e){return e.replace(ay,oy)}function oy(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var ly={[us]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function cy(e){return ly[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var hy={[Gi]:"ENVMAP_MODE_REFRACTION"};function uy(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return hy[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dy={[nf]:"ENVMAP_BLENDING_MULTIPLY",[sf]:"ENVMAP_BLENDING_MIX",[rf]:"ENVMAP_BLENDING_ADD"};function fy(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return dy[e.combine]||"ENVMAP_BLENDING_NONE"}function py(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=cy(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=uy(n),d=fy(n),u=ty(n),f=ny(r),p=s.createProgram(),_,m,g=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(ua).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(ua).join(`
`),m.length>0)m+=`
`}else _=[Kf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[Kf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==hi?"#define TONE_MAPPING":"",n.toneMapping!==hi?Ke.tonemapping_pars_fragment:"",n.toneMapping!==hi?Qv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Kv("linearToOutputTexel",n.outputColorSpace),ey(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ua).join(`
`);if(a=Hh(a),a=Zf(a,n),a=$f(a,n),o=Hh(o),o=Zf(o,n),o=$f(o,n),a=Jf(a),o=Jf(o),n.isRawShaderMaterial!==!0)g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let v=g+_+a,M=g+m+o,E=Xf(s,s.VERTEX_SHADER,v),S=Xf(s,s.FRAGMENT_SHADER,M);if(s.attachShader(p,E),s.attachShader(p,S),n.index0AttributeName!==void 0)s.bindAttribLocation(p,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(p,0,"position");s.linkProgram(p);function T(N){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(E)||"",P=s.getShaderInfoLog(S)||"",I=C.trim(),G=z.trim(),k=P.trim(),H=!0,ee=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(H=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,p,E,S);else{let B=Yf(s,E,"vertex"),F=Yf(s,S,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+I+`
`+B+`
`+F)}else if(I!=="")Ye("WebGLProgram: Program Info Log:",I);else if(G===""||k==="")ee=!1;if(ee)N.diagnostics={runnable:H,programLog:I,vertexShader:{log:G,prefix:_},fragmentShader:{log:k,prefix:m}}}s.deleteShader(E),s.deleteShader(S),x=new da(s,p),y=iy(s,p)}let x;this.getUniforms=function(){if(x===void 0)T(this);return x};let y;this.getAttributes=function(){if(y===void 0)T(this);return y};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(p,Yv);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Zv++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=S,this}var my=0;class gp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new xp(e),t.set(e,n);return n}}class xp{constructor(e){this.id=my++,this.code=e,this.usedTimes=0}}function gy(e){return e===gs||e===Mo||e===So}function xy(e,t,n,i,s,r){let a=new To,o=new gp,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function p(x,y,A,N,C,z){let P=N.fog,I=C.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,H=t.get(x.envMap||G,k),ee=u[x.type],B=i.precision;if(x.precision!==null){if(B=i.getMaxPrecision(x.precision),B!==x.precision)Ye("WebGLProgram.getParameters:",x.precision,"not supported, using",B,"instead.")}let F=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=F!==void 0?F.length:0,Z=0;if(I.morphAttributes.position!==void 0)Z=1;if(I.morphAttributes.normal!==void 0)Z=2;if(I.morphAttributes.color!==void 0)Z=3;let W,j,de,Ce;if(ee){let Ee=mi[ee];W=Ee.vertexShader,j=Ee.fragmentShader}else{W=x.vertexShader,j=x.fragmentShader;let Ee=o.getVertexShaderStage(x),ct=o.getFragmentShaderStage(x);o.update(x,Ee,ct),de=Ee.id,Ce=ct.id}let Ie=e.getRenderTarget(),xe=e.state.buffers.depth.getReversed(),je=C.isInstancedMesh===!0,Ze=C.isBatchedMesh===!0,He=!!x.map,Q=!!x.matcap,q=!!H,ie=q&&H.isPMREMTexture===!0,se=!!x.aoMap,le=!!x.lightMap,ve=!!x.bumpMap&&x.wireframe===!1,De=!!x.normalMap,Pe=!!x.displacementMap,nt=!!x.emissiveMap,it=!!x.metalnessMap,ot=!!x.roughnessMap,U=x.anisotropy>0,et=x.clearcoat>0,Te=x.diffuseRoughness>0,$e=x.dispersion>0,ue=x.retroreflectivity>0,lt=x.iridescence>0,Oe=x.sheen>0,Ge=x.transmission>0,zt=U&&!!x.anisotropyMap,R=et&&!!x.clearcoatMap,b=et&&!!x.clearcoatNormalMap,V=et&&!!x.clearcoatRoughnessMap,he=Te&&!!x.diffuseRoughnessMap,ae=lt&&!!x.iridescenceMap,me=lt&&!!x.iridescenceThicknessMap,ye=Oe&&!!x.sheenColorMap,te=Oe&&!!x.sheenRoughnessMap,re=!!x.specularMap,_e=!!x.specularColorMap,ke=!!x.specularIntensityMap,L=Ge&&!!x.transmissionMap,ne=Ge&&!!x.thicknessMap,oe=!!x.gradientMap,fe=!!x.alphaMap,be=x.alphaTest>0,Ae=!!x.alphaHash,Le=!!x.extensions,ge=hi;if(x.toneMapped){if(Ie===null||Ie.isXRRenderTarget===!0)ge=e.toneMapping}let rt=ie?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,ze={shaderID:ee,shaderType:x.type,shaderName:x.name,vertexShader:W,fragmentShader:j,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:Ce,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:B,batching:Ze,batchingColor:Ze&&C._colorsTexture!==null,instancing:je,instancingColor:je&&C.instanceColor!==null,instancingMorph:je&&C.morphTexture!==null,outputColorSpace:Ie===null?e.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:He,matcap:Q,envMap:q,envMapMode:q&&H.mapping,envMapPMREM:ie,envMapMaxLod:ie?rt.length-1:null,envMapSize:ie?rt[0].width:null,aoMap:se,lightMap:le,bumpMap:ve,normalMap:De,displacementMap:Pe,emissiveMap:nt,normalMapObjectSpace:De&&x.normalMapType===df,normalMapTangentSpace:De&&x.normalMapType===Kc,packedNormalMap:De&&x.normalMapType===Kc&&gy(x.normalMap.format),metalnessMap:it,roughnessMap:ot,anisotropy:U,anisotropyMap:zt,clearcoat:et,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Te,diffuseRoughnessMap:he,dispersion:$e,retroreflection:ue,iridescence:lt,iridescenceMap:ae,iridescenceThicknessMap:me,sheen:Oe,sheenColorMap:ye,sheenRoughnessMap:te,specularMap:re,specularColorMap:_e,specularIntensityMap:ke,transmission:Ge,transmissionMap:L,thicknessMap:ne,gradientMap:oe,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:be,alphaHash:Ae,combine:x.combine,mapUv:He&&f(x.map.channel),aoMapUv:se&&f(x.aoMap.channel),lightMapUv:le&&f(x.lightMap.channel),bumpMapUv:ve&&f(x.bumpMap.channel),normalMapUv:De&&f(x.normalMap.channel),displacementMapUv:Pe&&f(x.displacementMap.channel),emissiveMapUv:nt&&f(x.emissiveMap.channel),metalnessMapUv:it&&f(x.metalnessMap.channel),roughnessMapUv:ot&&f(x.roughnessMap.channel),anisotropyMapUv:zt&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:me&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:te&&f(x.sheenRoughnessMap.channel),specularMapUv:re&&f(x.specularMap.channel),specularColorMapUv:_e&&f(x.specularColorMap.channel),specularIntensityMapUv:ke&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:ne&&f(x.thicknessMap.channel),alphaMapUv:fe&&f(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(De||U),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(He||fe),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&De===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:xe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Z,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter((Ee)=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:ge,decodeVideoTexture:He&&x.map.isVideoTexture===!0&&gt.getTransfer(x.map.colorSpace)===It,decodeVideoTextureEmissive:nt&&x.emissiveMap.isVideoTexture===!0&&gt.getTransfer(x.emissiveMap.colorSpace)===It,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===_t,flipSided:x.side===fn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Le&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&x.extensions.multiDraw===!0||Ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function _(x){let y=[];if(x.shaderID)y.push(x.shaderID);else y.push(x.customVertexShaderID),y.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let A in x.defines)y.push(A),y.push(x.defines[A]);if(x.isRawShaderMaterial===!1)m(y,x),g(y,x);return y.push(x.customProgramCacheKey),y.join()}function m(x,y){x.push(y.precision),x.push(y.outputColorSpace),x.push(y.envMapMode),x.push(y.envMapPMREM),x.push(y.envMapMaxLod),x.push(y.envMapSize),x.push(y.mapUv),x.push(y.alphaMapUv),x.push(y.lightMapUv),x.push(y.aoMapUv),x.push(y.bumpMapUv),x.push(y.normalMapUv),x.push(y.displacementMapUv),x.push(y.emissiveMapUv),x.push(y.metalnessMapUv),x.push(y.roughnessMapUv),x.push(y.anisotropyMapUv),x.push(y.clearcoatMapUv),x.push(y.clearcoatNormalMapUv),x.push(y.clearcoatRoughnessMapUv),x.push(y.diffuseRoughnessMapUv),x.push(y.iridescenceMapUv),x.push(y.iridescenceThicknessMapUv),x.push(y.sheenColorMapUv),x.push(y.sheenRoughnessMapUv),x.push(y.specularMapUv),x.push(y.specularColorMapUv),x.push(y.specularIntensityMapUv),x.push(y.transmissionMapUv),x.push(y.thicknessMapUv),x.push(y.combine),x.push(y.fogExp2),x.push(y.sizeAttenuation),x.push(y.morphTargetsCount),x.push(y.numSunLights),x.push(y.numDirLights),x.push(y.numPointLights),x.push(y.numSpotLights),x.push(y.numSpotLightMaps),x.push(y.numHemiLights),x.push(y.numRectAreaLights),x.push(y.numSunLightShadows),x.push(y.numDirLightShadows),x.push(y.numPointLightShadows),x.push(y.numSpotLightShadows),x.push(y.numSpotLightShadowsWithMaps),x.push(y.numLightProbeGrids),x.push(y.shadowMapType),x.push(y.toneMapping),x.push(y.numClippingPlanes),x.push(y.numClipIntersection),x.push(y.depthPacking)}function g(x,y){if(a.disableAll(),y.instancing)a.enable(0);if(y.instancingColor)a.enable(1);if(y.instancingMorph)a.enable(2);if(y.matcap)a.enable(3);if(y.envMap)a.enable(4);if(y.normalMapObjectSpace)a.enable(5);if(y.normalMapTangentSpace)a.enable(6);if(y.clearcoat)a.enable(7);if(y.iridescence)a.enable(8);if(y.alphaTest)a.enable(9);if(y.vertexColors)a.enable(10);if(y.vertexAlphas)a.enable(11);if(y.vertexUv1s)a.enable(12);if(y.vertexUv2s)a.enable(13);if(y.vertexUv3s)a.enable(14);if(y.vertexTangents)a.enable(15);if(y.anisotropy)a.enable(16);if(y.alphaHash)a.enable(17);if(y.batching)a.enable(18);if(y.dispersion)a.enable(19);if(y.retroreflection)a.enable(24);if(y.diffuseRoughness)a.enable(25);if(y.batchingColor)a.enable(20);if(y.gradientMap)a.enable(21);if(y.packedNormalMap)a.enable(22);if(y.vertexNormals)a.enable(23);if(x.push(a.mask),a.disableAll(),y.fog)a.enable(0);if(y.useFog)a.enable(1);if(y.flatShading)a.enable(2);if(y.logarithmicDepthBuffer)a.enable(3);if(y.reversedDepthBuffer)a.enable(4);if(y.skinning)a.enable(5);if(y.morphTargets)a.enable(6);if(y.morphNormals)a.enable(7);if(y.morphColors)a.enable(8);if(y.premultipliedAlpha)a.enable(9);if(y.shadowMapEnabled)a.enable(10);if(y.doubleSided)a.enable(11);if(y.flipSided)a.enable(12);if(y.useDepthPacking)a.enable(13);if(y.dithering)a.enable(14);if(y.transmission)a.enable(15);if(y.sheen)a.enable(16);if(y.opaque)a.enable(17);if(y.pointsUvs)a.enable(18);if(y.decodeVideoTexture)a.enable(19);if(y.decodeVideoTextureEmissive)a.enable(20);if(y.alphaToCoverage)a.enable(21);if(y.numLightProbeGrids>0)a.enable(22);if(y.hasPositionAttribute)a.enable(23);x.push(a.mask)}function v(x){let y=u[x.type],A;if(y){let N=mi[y];A=Cf.clone(N.uniforms)}else A=x.uniforms;return A}function M(x,y){let A=h.get(y);if(A!==void 0)++A.usedTimes;else A=new py(e,y,x,s),c.push(A),h.set(y,A);return A}function E(x){if(--x.usedTimes===0){let y=c.indexOf(x);c[y]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:S,programs:c,dispose:T}}function _y(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function vy(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function jf(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function Qf(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;if(u.isInstancedMesh)f+=2;if(u.isSkinnedMesh)f+=1;return f}function o(u,f,p,_,m,g){let v=e[t];if(v===void 0)v={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:m,group:g},e[t]=v;else v.id=u.id,v.object=u,v.geometry=f,v.material=p,v.materialVariant=a(u),v.groupOrder=_,v.renderOrder=u.renderOrder,v.z=m,v.group=g;return t++,v}function l(u,f,p,_,m,g,v){if(v.reversedDepth===!0)m=-m;let M=o(u,f,p,_,m,g);if(p.transmission>0)i.push(M);else if(p.transparent===!0)s.push(M);else n.push(M)}function c(u,f,p,_,m,g){let v=o(u,f,p,_,m,g);if(p.transmission>0)i.unshift(v);else if(p.transparent===!0)s.unshift(v);else n.unshift(v)}function h(u,f){if(n.length>1)n.sort(u||vy);if(i.length>1)i.sort(f||jf);if(s.length>1)s.sort(f||jf)}function d(){for(let u=t,f=e.length;u<f;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function yy(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new Qf,e.set(i,[a]);else if(s>=r.length)a=new Qf,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function My(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new D,color:new pe};break;case"SpotLight":n={position:new D,direction:new D,color:new pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new D,color:new pe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new D,skyColor:new pe,groundColor:new pe};break;case"RectAreaLight":n={color:new pe,position:new D,halfWidth:new D,halfHeight:new D};break}return e[t.id]=n,n}}}function Sy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var by=0;function Ey(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function wy(e){let t=new My,n=Sy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ut,a=new ut;function o(c){let h=0,d=0,u=0,f=0,p=0,_=0,m=0,g=0,v=0,M=0,E=0,S=0,T=0,x=0,y=0,A=0;c.sort(Ey);for(let C=0,z=c.length;C<z;C++){let P=c[C],{color:I,intensity:G,distance:k}=P,H=null;if(P.shadow&&P.shadow.map)if(P.shadow.map.texture.format===gs)H=P.shadow.map.texture;else H=P.shadow.map.depthTexture||P.shadow.map.texture;if(P.isAmbientLight)h+=I.r*G,d+=I.g*G,u+=I.b*G;else if(P.isSunLight){let ee=t.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,F=n.get(P);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=F,i.sunShadowMap[p]=H;let J=B.getViewportCount();for(let Z=0;Z<J;Z++)i.sunShadowMatrix[_+Z]=B.getMatrix(Z),i.sunShadowCascade[_+Z]=B._cascadeData[Z];_+=J,p++}i.sun[f]=ee,f++}else if(P.isDirectionalLight){let ee=t.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let B=P.shadow,F=n.get(P);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=H,i.directionalShadowMatrix[m]=P.shadow.matrix,S++}i.directional[m]=ee,m++}else if(P.isSpotLight){let ee=t.get(P);ee.position.setFromMatrixPosition(P.matrixWorld),ee.color.copy(I).multiplyScalar(G),ee.distance=k,ee.coneCos=Math.cos(P.angle),ee.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ee.decay=P.decay,i.spot[v]=ee;let B=P.shadow;if(P.map){if(i.spotLightMap[y]=P.map,y++,B.updateMatrices(P),P.castShadow)A++}if(i.spotLightMatrix[v]=B.matrix,P.castShadow){let F=n.get(P);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=H,x++}v++}else if(P.isRectAreaLight){let ee=t.get(P);ee.color.copy(I).multiplyScalar(G),ee.halfWidth.set(P.width*0.5,0,0),ee.halfHeight.set(0,P.height*0.5,0),i.rectArea[M]=ee,M++}else if(P.isPointLight){let ee=t.get(P);if(ee.color.copy(P.color).multiplyScalar(P.intensity),ee.distance=P.distance,ee.decay=P.decay,P.castShadow){let B=P.shadow,F=n.get(P);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,i.pointShadow[g]=F,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=P.shadow.matrix,T++}i.point[g]=ee,g++}else if(P.isHemisphereLight){let ee=t.get(P);ee.skyColor.copy(P.color).multiplyScalar(G),ee.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[E]=ee,E++}}if(M>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2;else i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let N=i.hash;if(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==M||N.hemiLength!==E||N.numSunShadows!==p||N.numDirectionalShadows!==S||N.numPointShadows!==T||N.numSpotShadows!==x||N.numSpotMaps!==y)i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=E,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+y-A,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=A,N.sunLength=f,N.directionalLength=m,N.pointLength=g,N.spotLength=v,N.rectAreaLength=M,N.hemiLength=E,N.numSunShadows=p,N.numDirectionalShadows=S,N.numPointShadows=T,N.numSpotShadows=x,N.numSpotMaps=y,i.version=by++}function l(c,h){let d=0,u=0,f=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let E=c[v];if(E.isSunLight){let S=i.sun[d];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(g),d++}else if(E.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),u++}else if(E.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),p++}else if(E.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(E.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(E.width*0.5,0,0),S.halfHeight.set(0,E.height*0.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(E.matrixWorld),S.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(E.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function ep(e){let t=new wy(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ty(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new ep(e),t.set(s,[o]);else if(r>=a.length)o=new ep(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ry=`uniform sampler2D shadow_pass;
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
}`,Cy=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Iy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],tp=new ut,ha=new D,zh=new D;function Py(e,t,n){let i=new cs,s=new ce,r=new ce,a=new At,o=new Mh,l=new Sh,c={},h=n.maxTextureSize,d={[nr]:fn,[fn]:nr,[_t]:_t},u=new wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Ay,fragmentShader:Ry}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new Bt(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new tt(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=us;let g=this.type;this.render=function(T,x,y){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(T.length===0)return;if(this.type===Id)Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=us;let A=e.getRenderTarget(),N=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),z=e.state;if(z.setBlending(ds),z.buffers.depth.getReversed()===!0)z.buffers.color.setClear(0,0,0,0);else z.buffers.color.setClear(1,1,1,1);z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=g!==this.type;if(P)x.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((G)=>G.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,G=T.length;I<G;I++){let k=T[I],H=k.shadow;if(H===void 0){Ye("WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ee=H.getFrameExtents();if(s.multiply(ee),r.copy(H.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/ee.x),s.x=r.x*ee.x,H.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/ee.y),s.y=r.y*ee.y,H.mapSize.y=r.y}let B=e.state.buffers.depth.getReversed();if(H.camera._reversedDepth=B,H.map===null||P===!0){if(H.map!==null){if(H.map.depthTexture!==null)H.map.depthTexture.dispose(),H.map.depthTexture=null;H.map.dispose()}if(this.type===tr){if(k.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new an(s.x,s.y,{format:gs,type:Hn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),H.map.texture.name=k.name+".shadowMap",H.map.depthTexture=new Vi(s.x,s.y,zn),H.map.depthTexture.name=k.name+".shadowMapDepth",H.map.depthTexture.format=ms,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=In,H.map.depthTexture.magFilter=In}else{if(k.isPointLight)H.map=new qo(s.x),H.map.depthTexture=new Po(s.x,ki);else H.map=new an(s.x,s.y),H.map.depthTexture=new Vi(s.x,s.y,ki);if(H.map.depthTexture.name=k.name+".shadowMap",H.map.depthTexture.format=ms,this.type===us)H.map.depthTexture.compareFunction=B?th:eh,H.map.depthTexture.minFilter=wn,H.map.depthTexture.magFilter=wn;else H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=In,H.map.depthTexture.magFilter=In}H.camera.updateProjectionMatrix()}if(H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y))H.map.setSize(s.x,s.y);let F=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();if(k.isPointLight!==!0)H.updateMatrices(k,y);let J=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:y.layers;for(let Z=0;Z<F;Z++){let W=H.getCamera(Z);if(k.isPointLight){let{camera:j,matrix:de}=H,Ce=k.distance||j.far;if(Ce!==j.far)j.far=Ce,j.updateProjectionMatrix();ha.setFromMatrixPosition(k.matrixWorld),j.position.copy(ha),zh.copy(j.position),zh.add(Cy[Z]),j.up.copy(Iy[Z]),j.lookAt(zh),j.updateMatrixWorld(),de.makeTranslation(-ha.x,-ha.y,-ha.z),tp.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),H._frustum.setFromProjectionMatrix(tp,j.coordinateSystem,j.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)e.setRenderTarget(H.map,Z),e.clear();else{if(Z===0)e.setRenderTarget(H.map),e.clear();let j=H.getViewport(Z);a.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),z.viewport(a)}i=H.getFrustum(Z),E(x,y,W,k,J,this.type)}if(H.isPointLightShadow!==!0&&this.type===tr)v(H,y);H.needsUpdate=!1}g=this.type,m.needsUpdate=!1,e.setRenderTarget(A,N,C)};function v(T,x){let y=t.update(_);if(u.defines.VSM_SAMPLES!==T.blurSamples)u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0;if(T.mapPass===null)T.mapPass=new an(s.x,s.y,{format:gs,type:Hn});else if(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)T.mapPass.setSize(T.map.width,T.map.height);u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(x,null,y,u,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(x,null,y,f,_,null)}function M(T,x,y,A){let N=null,C=y.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)N=C;else if(N=y.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=N.uuid,P=x.uuid,I=c[z];if(I===void 0)I={},c[z]=I;let G=I[P];if(G===void 0)G=N.clone(),I[P]=G,x.addEventListener("dispose",S);N=G}if(N.visible=x.visible,N.wireframe=x.wireframe,A===tr)N.side=x.shadowSide!==null?x.shadowSide:x.side;else N.side=x.shadowSide!==null?x.shadowSide:d[x.side];if(N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?0.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,y.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let z=e.properties.get(N);z.light=y}return N}function E(T,x,y,A,N,C){if(T.visible===!1)return;if(T.layers.test(N)&&(T.isMesh||T.isLine||T.isPoints)){if((T.castShadow||T.receiveShadow&&C===tr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,T.matrixWorld);let I=t.update(T),G=T.material;if(Array.isArray(G)){let k=I.groups;for(let H=0,ee=k.length;H<ee;H++){let B=k[H],F=G[B.materialIndex];if(F&&F.visible){let J=M(T,F,A,C);T.onBeforeShadow(e,T,x,y,I,J,B),e.renderBufferDirect(y,null,I,J,T,B),T.onAfterShadow(e,T,x,y,I,J,B)}}}else if(G.visible){let k=M(T,G,A,C);T.onBeforeShadow(e,T,x,y,I,k,null),e.renderBufferDirect(y,null,I,k,T,null),T.onAfterShadow(e,T,x,y,I,k,null)}}}let P=T.children;for(let I=0,G=P.length;I<G;I++)E(P[I],x,y,A,N,C)}function S(T){T.target.removeEventListener("dispose",S);for(let y in c){let A=c[y],N=T.target.uuid;if(N in A)A[N].dispose(),delete A[N]}}}function Ly(e,t){function n(){let L=!1,ne=new At,oe=null,fe=new At(0,0,0,0);return{setMask:function(be){if(oe!==be&&!L)e.colorMask(be,be,be,be),oe=be},setLocked:function(be){L=be},setClear:function(be,Ae,Le,ge,rt){if(rt===!0)be*=ge,Ae*=ge,Le*=ge;if(ne.set(be,Ae,Le,ge),fe.equals(ne)===!1)e.clearColor(be,Ae,Le,ge),fe.copy(ne)},reset:function(){L=!1,oe=null,fe.set(-1,0,0,0)}}}function i(){let L=!1,ne=!1,oe=null,fe=null,be=null;return{setReversed:function(Ae){if(ne!==Ae){let Le=t.get("EXT_clip_control");if(Ae)Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT);else Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);ne=Ae;let ge=be;be=null,this.setClear(ge)}},getReversed:function(){return ne},setTest:function(Ae){if(Ae)xe(e.DEPTH_TEST);else je(e.DEPTH_TEST)},setMask:function(Ae){if(oe!==Ae&&!L)e.depthMask(Ae),oe=Ae},setFunc:function(Ae){if(ne)Ae=Mf[Ae];if(fe!==Ae){switch(Ae){case $d:e.depthFunc(e.NEVER);break;case Jd:e.depthFunc(e.ALWAYS);break;case Kd:e.depthFunc(e.LESS);break;case oc:e.depthFunc(e.LEQUAL);break;case jd:e.depthFunc(e.EQUAL);break;case Qd:e.depthFunc(e.GEQUAL);break;case ef:e.depthFunc(e.GREATER);break;case tf:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}fe=Ae}},setLocked:function(Ae){L=Ae},setClear:function(Ae){if(be!==Ae){if(be=Ae,ne)Ae=1-Ae;e.clearDepth(Ae)}},reset:function(){L=!1,oe=null,fe=null,be=null,ne=!1}}}function s(){let L=!1,ne=null,oe=null,fe=null,be=null,Ae=null,Le=null,ge=null,rt=null;return{setTest:function(ze){if(!L)if(ze)xe(e.STENCIL_TEST);else je(e.STENCIL_TEST)},setMask:function(ze){if(ne!==ze&&!L)e.stencilMask(ze),ne=ze},setFunc:function(ze,Ee,ct){if(oe!==ze||fe!==Ee||be!==ct)e.stencilFunc(ze,Ee,ct),oe=ze,fe=Ee,be=ct},setOp:function(ze,Ee,ct){if(Ae!==ze||Le!==Ee||ge!==ct)e.stencilOp(ze,Ee,ct),Ae=ze,Le=Ee,ge=ct},setLocked:function(ze){L=ze},setClear:function(ze){if(rt!==ze)e.clearStencil(ze),rt=ze},reset:function(){L=!1,ne=null,oe=null,fe=null,be=null,Ae=null,Le=null,ge=null,rt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,E=null,S=null,T=null,x=null,y=new pe(0,0,0),A=0,N=!1,C=null,z=null,P=null,I=null,G=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ee=0,B=e.getParameter(e.VERSION);if(B.indexOf("WebGL")!==-1)ee=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=ee>=1;else if(B.indexOf("OpenGL ES")!==-1)ee=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=ee>=2;let F=null,J={},Z=e.getParameter(e.SCISSOR_BOX),W=e.getParameter(e.VIEWPORT),j=new At().fromArray(Z),de=new At().fromArray(W);function Ce(L,ne,oe,fe){let be=new Uint8Array(4),Ae=e.createTexture();e.bindTexture(L,Ae),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Le=0;Le<oe;Le++)if(L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY)e.texImage3D(ne,0,e.RGBA,1,1,fe,0,e.RGBA,e.UNSIGNED_BYTE,be);else e.texImage2D(ne+Le,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,be);return Ae}let Ie={};Ie[e.TEXTURE_2D]=Ce(e.TEXTURE_2D,e.TEXTURE_2D,1),Ie[e.TEXTURE_CUBE_MAP]=Ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[e.TEXTURE_2D_ARRAY]=Ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Ie[e.TEXTURE_3D]=Ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(e.DEPTH_TEST),a.setFunc(oc),De(!1),Pe(sc),xe(e.CULL_FACE),le(ds);function xe(L){if(h[L]!==!0)e.enable(L),h[L]=!0}function je(L){if(h[L]!==!1)e.disable(L),h[L]=!1}function Ze(L,ne){if(L===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===ne&&u[e.READ_FRAMEBUFFER]===ne)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,ne),u[e.DRAW_FRAMEBUFFER]=ne,u[e.READ_FRAMEBUFFER]=ne,!0}if(u[L]===ne)return!1;return e.bindFramebuffer(L,ne),u[L]=ne,!0}function He(L){if(L===e.FRAMEBUFFER)L=e.DRAW_FRAMEBUFFER;return u[L]||null}function Q(L,ne){let oe=p,fe=!1;if(L){if(oe=f.get(ne),oe===void 0)oe=[],f.set(ne,oe);let be=L.textures;if(oe.length!==be.length||oe[0]!==e.COLOR_ATTACHMENT0){for(let Ae=0,Le=be.length;Ae<Le;Ae++)oe[Ae]=e.COLOR_ATTACHMENT0+Ae;oe.length=be.length,fe=!0}}else if(oe[0]!==e.BACK)oe[0]=e.BACK,fe=!0;if(fe)e.drawBuffers(oe)}function q(L){if(_!==L)return e.useProgram(L),_=L,!0;return!1}let ie={[ir]:e.FUNC_ADD,[Pd]:e.FUNC_SUBTRACT,[Ld]:e.FUNC_REVERSE_SUBTRACT};ie[Dd]=e.MIN,ie[Nd]=e.MAX;let se={[Ud]:e.ZERO,[qr]:e.ONE,[Fd]:e.SRC_COLOR,[Bd]:e.SRC_ALPHA,[Vd]:e.SRC_ALPHA_SATURATE,[kd]:e.DST_COLOR,[Hd]:e.DST_ALPHA,[Od]:e.ONE_MINUS_SRC_COLOR,[zd]:e.ONE_MINUS_SRC_ALPHA,[Wd]:e.ONE_MINUS_DST_COLOR,[Gd]:e.ONE_MINUS_DST_ALPHA,[Xd]:e.CONSTANT_COLOR,[qd]:e.ONE_MINUS_CONSTANT_COLOR,[Yd]:e.CONSTANT_ALPHA,[Zd]:e.ONE_MINUS_CONSTANT_ALPHA};function le(L,ne,oe,fe,be,Ae,Le,ge,rt,ze){if(L===ds){if(m===!0)je(e.BLEND),m=!1;return}if(m===!1)xe(e.BLEND),m=!0;if(L!==co){if(L!==g||ze!==N){if(v!==ir||S!==ir)e.blendEquation(e.FUNC_ADD),v=ir,S=ir;if(ze)switch(L){case Xr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case En:e.blendFunc(e.ONE,e.ONE);break;case rc:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ac:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe("WebGLState: Invalid blending: ",L);break}else switch(L){case Xr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case En:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case rc:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ac:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",L);break}M=null,E=null,T=null,x=null,y.set(0,0,0),A=0,g=L,N=ze}return}if(be=be||ne,Ae=Ae||oe,Le=Le||fe,ne!==v||be!==S)e.blendEquationSeparate(ie[ne],ie[be]),v=ne,S=be;if(oe!==M||fe!==E||Ae!==T||Le!==x)e.blendFuncSeparate(se[oe],se[fe],se[Ae],se[Le]),M=oe,E=fe,T=Ae,x=Le;if(ge.equals(y)===!1||rt!==A)e.blendColor(ge.r,ge.g,ge.b,rt),y.copy(ge),A=rt;g=L,N=!1}function ve(L,ne){L.side===_t?je(e.CULL_FACE):xe(e.CULL_FACE);let oe=L.side===fn;if(ne)oe=!oe;De(oe),L.blending===Xr&&L.transparent===!1?le(ds):le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let fe=L.stencilWrite;if(o.setTest(fe),fe)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);it(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?xe(e.SAMPLE_ALPHA_TO_COVERAGE):je(e.SAMPLE_ALPHA_TO_COVERAGE)}function De(L){if(C!==L){if(L)e.frontFace(e.CW);else e.frontFace(e.CCW);C=L}}function Pe(L){if(L!==Rd){if(xe(e.CULL_FACE),L!==z)if(L===sc)e.cullFace(e.BACK);else if(L===Cd)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else je(e.CULL_FACE);z=L}function nt(L){if(L!==P){if(H)e.lineWidth(L);P=L}}function it(L,ne,oe){if(L){if(xe(e.POLYGON_OFFSET_FILL),I!==ne||G!==oe){if(I=ne,G=oe,a.getReversed())ne=-ne,oe=-oe;e.polygonOffset(ne,oe)}}else je(e.POLYGON_OFFSET_FILL)}function ot(L){if(L)xe(e.SCISSOR_TEST);else je(e.SCISSOR_TEST)}function U(L){if(L===void 0)L=e.TEXTURE0+k-1;if(F!==L)e.activeTexture(L),F=L}function et(L,ne,oe){if(oe===void 0)if(F===null)oe=e.TEXTURE0+k-1;else oe=F;let fe=J[oe];if(fe===void 0)fe={type:void 0,texture:void 0},J[oe]=fe;if(fe.type!==L||fe.texture!==ne){if(F!==oe)e.activeTexture(oe),F=oe;e.bindTexture(L,ne||Ie[L]),fe.type=L,fe.texture=ne}}function Te(){let L=J[F];if(L!==void 0&&L.type!==void 0)e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function $e(){try{e.compressedTexImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ue(){try{e.compressedTexImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function lt(){try{e.texSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function Ge(){try{e.compressedTexSubImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function zt(){try{e.compressedTexSubImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function R(){try{e.texStorage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function b(){try{e.texStorage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function V(){try{e.texImage2D(...arguments)}catch(L){Xe("WebGLState:",L)}}function he(){try{e.texImage3D(...arguments)}catch(L){Xe("WebGLState:",L)}}function ae(L){if(d[L]!==void 0)return d[L];else return e.getParameter(L)}function me(L,ne){if(d[L]!==ne)e.pixelStorei(L,ne),d[L]=ne}function ye(L){if(j.equals(L)===!1)e.scissor(L.x,L.y,L.z,L.w),j.copy(L)}function te(L){if(de.equals(L)===!1)e.viewport(L.x,L.y,L.z,L.w),de.copy(L)}function re(L,ne){let oe=c.get(ne);if(oe===void 0)oe=new WeakMap,c.set(ne,oe);let fe=oe.get(L);if(fe===void 0)fe=e.getUniformBlockIndex(ne,L.name),e.uniformBlockBinding(ne,fe,fe),oe.set(L,fe)}function _e(L,ne,oe){let be=c.get(ne).get(L);if(l[be]!==oe)e.bindBufferBase(e.UNIFORM_BUFFER,be,oe),l[be]=oe}function ke(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,J={},u={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,v=null,M=null,E=null,S=null,T=null,x=null,y=new pe(0,0,0),A=0,N=!1,C=null,z=null,P=null,I=null,G=null,j.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:je,bindFramebuffer:Ze,getBoundFramebuffer:He,drawBuffers:Q,useProgram:q,setBlending:le,setMaterial:ve,setFlipSided:De,setCullFace:Pe,setLineWidth:nt,setPolygonOffset:it,setScissorTest:ot,activeTexture:U,bindTexture:et,unbindTexture:Te,compressedTexImage2D:$e,compressedTexImage3D:ue,texImage2D:V,texImage3D:he,pixelStorei:me,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:_e,texStorage2D:R,texStorage3D:b,texSubImage2D:lt,texSubImage3D:Oe,compressedTexSubImage2D:Ge,compressedTexSubImage3D:zt,scissor:ye,viewport:te,reset:ke}}function Dy(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,d=new Set,u,f=new WeakMap,p=new Set,_=new FinalizationRegistry((R)=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function g(R,b){return m?new OffscreenCanvas(R,b):Hr("canvas")}function v(R,b,V){let he=1,ae=zt(R);if(ae.width>V||ae.height>V)he=V/Math.max(ae.width,ae.height);if(he<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let me=Math.floor(he*ae.width),ye=Math.floor(he*ae.height);if(u===void 0)u=g(me,ye);let te=b?g(me,ye):u;return te.width=me,te.height=ye,te.getContext("2d").drawImage(R,0,0,me,ye),Ye("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+ye+")."),te}else{if("data"in R)Ye("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+").");return R}return R}function M(R){if(R.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function E(R){e.generateMipmap(R)}function S(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function T(R,b,V,he,ae,me=!1){if(R!==null){if(e[R]!==void 0)return e[R];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ye;if(he){if(ye=t.get("EXT_texture_norm16"),!ye)Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let te=b;if(b===e.RED){if(V===e.FLOAT)te=e.R32F;if(V===e.HALF_FLOAT)te=e.R16F;if(V===e.UNSIGNED_BYTE)te=e.R8;if(V===e.UNSIGNED_SHORT&&ye)te=ye.R16_EXT;if(V===e.SHORT&&ye)te=ye.R16_SNORM_EXT}if(b===e.RED_INTEGER){if(V===e.UNSIGNED_BYTE)te=e.R8UI;if(V===e.UNSIGNED_SHORT)te=e.R16UI;if(V===e.UNSIGNED_INT)te=e.R32UI;if(V===e.BYTE)te=e.R8I;if(V===e.SHORT)te=e.R16I;if(V===e.INT)te=e.R32I}if(b===e.RG){if(V===e.FLOAT)te=e.RG32F;if(V===e.HALF_FLOAT)te=e.RG16F;if(V===e.UNSIGNED_BYTE)te=e.RG8;if(V===e.UNSIGNED_SHORT&&ye)te=ye.RG16_EXT;if(V===e.SHORT&&ye)te=ye.RG16_SNORM_EXT}if(b===e.RG_INTEGER){if(V===e.UNSIGNED_BYTE)te=e.RG8UI;if(V===e.UNSIGNED_SHORT)te=e.RG16UI;if(V===e.UNSIGNED_INT)te=e.RG32UI;if(V===e.BYTE)te=e.RG8I;if(V===e.SHORT)te=e.RG16I;if(V===e.INT)te=e.RG32I}if(b===e.RGB_INTEGER){if(V===e.UNSIGNED_BYTE)te=e.RGB8UI;if(V===e.UNSIGNED_SHORT)te=e.RGB16UI;if(V===e.UNSIGNED_INT)te=e.RGB32UI;if(V===e.BYTE)te=e.RGB8I;if(V===e.SHORT)te=e.RGB16I;if(V===e.INT)te=e.RGB32I}if(b===e.RGBA_INTEGER){if(V===e.UNSIGNED_BYTE)te=e.RGBA8UI;if(V===e.UNSIGNED_SHORT)te=e.RGBA16UI;if(V===e.UNSIGNED_INT)te=e.RGBA32UI;if(V===e.BYTE)te=e.RGBA8I;if(V===e.SHORT)te=e.RGBA16I;if(V===e.INT)te=e.RGBA32I}if(b===e.RGB){if(V===e.UNSIGNED_SHORT&&ye)te=ye.RGB16_EXT;if(V===e.SHORT&&ye)te=ye.RGB16_SNORM_EXT;if(V===e.UNSIGNED_INT_5_9_9_9_REV)te=e.RGB9_E5;if(V===e.UNSIGNED_INT_10F_11F_11F_REV)te=e.R11F_G11F_B10F}if(b===e.RGBA){let re=me?Qc:gt.getTransfer(ae);if(V===e.FLOAT)te=e.RGBA32F;if(V===e.HALF_FLOAT)te=e.RGBA16F;if(V===e.UNSIGNED_BYTE)te=re===It?e.SRGB8_ALPHA8:e.RGBA8;if(V===e.UNSIGNED_SHORT&&ye)te=ye.RGBA16_EXT;if(V===e.SHORT&&ye)te=ye.RGBA16_SNORM_EXT;if(V===e.UNSIGNED_SHORT_4_4_4_4)te=e.RGBA4;if(V===e.UNSIGNED_SHORT_5_5_5_1)te=e.RGB5_A1}if(te===e.R16F||te===e.R32F||te===e.RG16F||te===e.RG32F||te===e.RGBA16F||te===e.RGBA32F)t.get("EXT_color_buffer_float");return te}function x(R,b){let V;if(R){if(b===null||b===ki||b===ps)V=e.DEPTH24_STENCIL8;else if(b===zn)V=e.DEPTH32F_STENCIL8;else if(b===Jr)V=e.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(b===null||b===ki||b===ps)V=e.DEPTH_COMPONENT24;else if(b===zn)V=e.DEPTH_COMPONENT32F;else if(b===Jr)V=e.DEPTH_COMPONENT16;return V}function y(R,b){if(M(R)===!0||R.isFramebufferTexture&&R.minFilter!==In&&R.minFilter!==wn)return Math.log2(Math.max(b.width,b.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return b.mipmaps.length;else return 1}function A(R){let b=new WeakRef(R);i.get(R).__ref=b,p.add(b),_.register(R,b,b)}function N(R){let b=i.get(R).__ref;if(b===void 0)return;p.delete(b),_.unregister(b)}function C(R){P(R.target)}function z(R){I(R.target)}function P(R){if(R.removeEventListener("dispose",C),N(R),k(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)d.delete(R)}function I(R){R.removeEventListener("dispose",z),N(R),ee(R)}function G(){for(let R of p){let b=R.deref();if(b===void 0)continue;if(b.isRenderTarget===!0)I(b);else P(b)}p.clear(),d.clear()}function k(R){let b=i.get(R);if(b.__webglInit===void 0)return;let V=R.source,he=f.get(V);if(he){let ae=he[b.__cacheKey];if(ae.usedTimes--,ae.usedTimes===0)H(R);if(Object.keys(he).length===0)f.delete(V)}i.remove(R)}function H(R){let b=i.get(R);e.deleteTexture(b.__webglTexture);let V=R.source,he=f.get(V);delete he[b.__cacheKey],a.memory.textures--}function ee(R){let b=i.get(R);if(b.__depthDisposeCallback)b.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R)P(V);if(R.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let me=0;me<b.__webglFramebuffer[ae].length;me++)e.deleteFramebuffer(b.__webglFramebuffer[ae][me]);else e.deleteFramebuffer(b.__webglFramebuffer[ae]);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)e.deleteFramebuffer(b.__webglFramebuffer[ae]);else e.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer)e.deleteRenderbuffer(b.__webglDepthbuffer);if(b.__webglMultisampledFramebuffer)e.deleteFramebuffer(b.__webglMultisampledFramebuffer);if(b.__webglColorRenderbuffer){for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)if(b.__webglColorRenderbuffer[ae])e.deleteRenderbuffer(b.__webglColorRenderbuffer[ae])}if(b.__webglDepthRenderbuffer)e.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let he=R.textures;for(let ae=0,me=he.length;ae<me;ae++){let ye=i.get(he[ae]);if(ye.__webglTexture)e.deleteTexture(ye.__webglTexture),a.memory.textures--;i.remove(he[ae])}i.remove(R)}let B=0;function F(){B=0}function J(){return B}function Z(R){B=R}function W(){let R=B;if(R>=s.maxTextures)Ye("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return B+=1,R}function j(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function de(R,b){let V=i.get(R);if(R.isVideoTexture)Oe(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let he=R.image;if(he===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{le(V,R,b);return}}else if(R.isExternalTexture)V.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,V.__webglTexture,e.TEXTURE0+b)}function Ce(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){le(V,R,b);return}else if(R.isExternalTexture)V.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,V.__webglTexture,e.TEXTURE0+b)}function Ie(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){le(V,R,b);return}n.bindTexture(e.TEXTURE_3D,V.__webglTexture,e.TEXTURE0+b)}function xe(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){ve(V,R,b);return}n.bindTexture(e.TEXTURE_CUBE_MAP,V.__webglTexture,e.TEXTURE0+b)}let je={[ho]:e.REPEAT,[uo]:e.CLAMP_TO_EDGE,[af]:e.MIRRORED_REPEAT},Ze={[In]:e.NEAREST,[fo]:e.NEAREST_MIPMAP_NEAREST,[pc]:e.NEAREST_MIPMAP_LINEAR,[wn]:e.LINEAR,[of]:e.LINEAR_MIPMAP_NEAREST,[ui]:e.LINEAR_MIPMAP_LINEAR},He={[ff]:e.NEVER,[nh]:e.ALWAYS,[pf]:e.LESS,[eh]:e.LEQUAL,[mf]:e.EQUAL,[th]:e.GEQUAL,[gf]:e.GREATER,[xf]:e.NOTEQUAL};function Q(R,b){let{magFilter:V,minFilter:he}=b;if(b.type===zn&&b.format!==ms&&b.format!==wi&&t.has("OES_texture_float_linear")===!1){if(V!==In||he!==In&&he!==fo)Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=In,he=he!==In&&he!==wn&&b.mipmaps.length>0?fo:In}if(e.texParameteri(R,e.TEXTURE_WRAP_S,je[b.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,je[b.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,je[b.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,Ze[V]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,Ze[he]),b.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,He[b.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===In)return;if(b.minFilter!==pc&&b.minFilter!==ui)return;if(b.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let ae=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function q(R,b){let V=!1;if(R.__webglInit===void 0)R.__webglInit=!0,b.addEventListener("dispose",C),A(b);let he=b.source,ae=f.get(he);if(ae===void 0)ae={},f.set(he,ae);let me=j(b);if(me!==R.__cacheKey){if(ae[me]===void 0)ae[me]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,V=!0;ae[me].usedTimes++;let ye=ae[R.__cacheKey];if(ye!==void 0){if(ae[R.__cacheKey].usedTimes--,ye.usedTimes===0)H(b)}R.__cacheKey=me,R.__webglTexture=ae[me].texture}return V}function ie(R,b,V){return Math.floor(Math.floor(R/V)/b)}function se(R,b,V,he){let me=R.updateRanges;if(me.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,b.width,b.height,V,he,b.data);else{me.sort((ke,L)=>ke.start-L.start);let ye=0;for(let ke=1;ke<me.length;ke++){let L=me[ye],ne=me[ke],oe=L.start+L.count,fe=ie(ne.start,b.width,4),be=ie(L.start,b.width,4);if(ne.start<=oe+1&&fe===be&&ie(ne.start+ne.count-1,b.width,4)===fe)L.count=Math.max(L.count,ne.start+ne.count-L.start);else++ye,me[ye]=ne}me.length=ye+1;let te=n.getParameter(e.UNPACK_ROW_LENGTH),re=n.getParameter(e.UNPACK_SKIP_PIXELS),_e=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,b.width);for(let ke=0,L=me.length;ke<L;ke++){let ne=me[ke],oe=Math.floor(ne.start/4),fe=Math.ceil(ne.count/4),be=oe%b.width,Ae=Math.floor(oe/b.width),Le=fe,ge=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,be),n.pixelStorei(e.UNPACK_SKIP_ROWS,Ae),n.texSubImage2D(e.TEXTURE_2D,0,be,Ae,Le,1,V,he,b.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,te),n.pixelStorei(e.UNPACK_SKIP_PIXELS,re),n.pixelStorei(e.UNPACK_SKIP_ROWS,_e)}}function le(R,b,V){let he=e.TEXTURE_2D;if(b.isDataArrayTexture||b.isCompressedArrayTexture)he=e.TEXTURE_2D_ARRAY;if(b.isData3DTexture)he=e.TEXTURE_3D;let ae=q(R,b),me=b.source;n.bindTexture(he,R.__webglTexture,e.TEXTURE0+V);let ye=i.get(me);if(me.version!==ye.__version||ae===!0){if(n.activeTexture(e.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ge=gt.getPrimaries(gt.workingColorSpace),rt=b.colorSpace===xs?null:gt.getPrimaries(b.colorSpace),ze=b.colorSpace===xs||ge===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment);let re=v(b.image,!1,s.maxTextureSize);re=Ge(b,re);let _e=r.convert(b.format,b.colorSpace),ke=r.convert(b.type),L=T(b.internalFormat,_e,ke,b.normalized,b.colorSpace,b.isVideoTexture);Q(he,b);let ne,oe=b.mipmaps,fe=b.isVideoTexture!==!0,be=ye.__version===void 0||ae===!0,Ae=me.dataReady,Le=y(b,re);if(b.isDepthTexture){if(L=x(b.format===wi,b.type),be)if(fe)n.texStorage2D(e.TEXTURE_2D,1,L,re.width,re.height);else n.texImage2D(e.TEXTURE_2D,0,L,re.width,re.height,0,_e,ke,null)}else if(b.isDataTexture)if(oe.length>0){if(fe&&be)n.texStorage2D(e.TEXTURE_2D,Le,L,oe[0].width,oe[0].height);for(let ge=0,rt=oe.length;ge<rt;ge++)if(ne=oe[ge],fe){if(Ae)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,ne.width,ne.height,_e,ke,ne.data)}else n.texImage2D(e.TEXTURE_2D,ge,L,ne.width,ne.height,0,_e,ke,ne.data);b.generateMipmaps=!1}else if(fe){if(be)n.texStorage2D(e.TEXTURE_2D,Le,L,re.width,re.height);if(Ae)se(b,re,_e,ke)}else n.texImage2D(e.TEXTURE_2D,0,L,re.width,re.height,0,_e,ke,re.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){if(fe&&be)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,L,oe[0].width,oe[0].height,re.depth);for(let ge=0,rt=oe.length;ge<rt;ge++)if(ne=oe[ge],b.format!==ei)if(_e!==null)if(fe){if(Ae)if(b.layerUpdates.size>0){let ze=Oh(ne.width,ne.height,b.format,b.type);for(let Ee of b.layerUpdates){let ct=ne.data.subarray(Ee*ze/ne.data.BYTES_PER_ELEMENT,(Ee+1)*ze/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,Ee,ne.width,ne.height,1,_e,ct)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,re.depth,_e,ne.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ge,L,ne.width,ne.height,re.depth,0,ne.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Ae)n.texSubImage3D(e.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,re.depth,_e,ke,ne.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,ge,L,ne.width,ne.height,re.depth,0,_e,ke,ne.data);if(b.layerUpdates.size>0)b.clearLayerUpdates()}else{if(fe&&be)n.texStorage2D(e.TEXTURE_2D,Le,L,oe[0].width,oe[0].height);for(let ge=0,rt=oe.length;ge<rt;ge++)if(ne=oe[ge],b.format!==ei)if(_e!==null)if(fe){if(Ae)n.compressedTexSubImage2D(e.TEXTURE_2D,ge,0,0,ne.width,ne.height,_e,ne.data)}else n.compressedTexImage2D(e.TEXTURE_2D,ge,L,ne.width,ne.height,0,ne.data);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(fe){if(Ae)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,ne.width,ne.height,_e,ke,ne.data)}else n.texImage2D(e.TEXTURE_2D,ge,L,ne.width,ne.height,0,_e,ke,ne.data)}else if(b.isDataArrayTexture)if(fe){if(be)n.texStorage3D(e.TEXTURE_2D_ARRAY,Le,L,re.width,re.height,re.depth);if(Ae)if(b.layerUpdates.size>0){let ge=Oh(re.width,re.height,b.format,b.type);for(let rt of b.layerUpdates){let ze=re.data.subarray(rt*ge/re.data.BYTES_PER_ELEMENT,(rt+1)*ge/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,rt,re.width,re.height,1,_e,ke,ze)}b.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,ke,re.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,L,re.width,re.height,re.depth,0,_e,ke,re.data);else if(b.isData3DTexture)if(fe){if(be)n.texStorage3D(e.TEXTURE_3D,Le,L,re.width,re.height,re.depth);if(Ae)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,ke,re.data)}else n.texImage3D(e.TEXTURE_3D,0,L,re.width,re.height,re.depth,0,_e,ke,re.data);else if(b.isFramebufferTexture){if(be)if(fe)n.texStorage2D(e.TEXTURE_2D,Le,L,re.width,re.height);else{let ge=re.width,rt=re.height;for(let ze=0;ze<Le;ze++)n.texImage2D(e.TEXTURE_2D,ze,L,ge,rt,0,_e,ke,null),ge>>=1,rt>>=1}}else if(b.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let ge=e.canvas;if(ge.getAttribute("content")!=="drawable")ge.setAttribute("content","drawable");if(!re.hasAttribute("drawable"))re.setAttribute("drawable","");if(re.parentNode!==ge){ge.appendChild(re),d.add(b),ge.onpaint=(ct)=>{let Xt=ct.changedElements;for(let Fn of d)if(Xt.includes(Fn.image))Fn.needsUpdate=!0},ge.requestPaint();return}let rt;try{rt=ge.getElementImageDefaultSize(re)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;ge.requestPaint();return}let ze=Math.ceil(rt.width),Ee=Math.ceil(rt.height);if(ze===0||Ee===0)return;if(be||R.__width!==ze||R.__height!==Ee)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,ze,Ee,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=ze,R.__height=Ee;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,re,{width:ze,height:Ee}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(oe.length>0){if(fe&&be){let ge=zt(oe[0]);n.texStorage2D(e.TEXTURE_2D,Le,L,ge.width,ge.height)}for(let ge=0,rt=oe.length;ge<rt;ge++)if(ne=oe[ge],fe){if(Ae)n.texSubImage2D(e.TEXTURE_2D,ge,0,0,_e,ke,ne)}else n.texImage2D(e.TEXTURE_2D,ge,L,_e,ke,ne);b.generateMipmaps=!1}else if(fe){if(be){let ge=zt(re);n.texStorage2D(e.TEXTURE_2D,Le,L,ge.width,ge.height)}if(Ae)n.texSubImage2D(e.TEXTURE_2D,0,0,0,_e,ke,re)}else n.texImage2D(e.TEXTURE_2D,0,L,_e,ke,re);if(M(b)&&b.mipmapsAutoUpdate===!0)E(he);if(ye.__version=me.version,b.onUpdate)b.onUpdate(b)}R.__version=b.version}function ve(R,b,V){if(b.image.length!==6)return;let he=q(R,b),ae=b.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+V);let me=i.get(ae);if(ae.version!==me.__version||he===!0){n.activeTexture(e.TEXTURE0+V);let ye=gt.getPrimaries(gt.workingColorSpace),te=b.colorSpace===xs?null:gt.getPrimaries(b.colorSpace),re=b.colorSpace===xs||ye===te?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=b.isCompressedTexture||b.image[0].isCompressedTexture,ke=b.image[0]&&b.image[0].isDataTexture,L=[];for(let Ee=0;Ee<6;Ee++){if(!_e&&!ke)L[Ee]=v(b.image[Ee],!0,s.maxCubemapSize);else L[Ee]=ke?b.image[Ee].image:b.image[Ee];L[Ee]=Ge(b,L[Ee])}let ne=L[0],oe=r.convert(b.format,b.colorSpace),fe=r.convert(b.type),be=T(b.internalFormat,oe,fe,b.normalized,b.colorSpace),Ae=b.isVideoTexture!==!0,Le=me.__version===void 0||he===!0,ge=ae.dataReady,rt=y(b,ne);Q(e.TEXTURE_CUBE_MAP,b);let ze;if(b.isDepthTexture){if(be=x(b.format===wi,b.type),Le)if(Ae)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,be,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,ne.width,ne.height,0,oe,fe,null)}else if(_e){if(Ae&&Le)n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,be,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){ze=L[Ee].mipmaps;for(let ct=0;ct<ze.length;ct++){let Xt=ze[ct];if(b.format!==ei)if(oe!==null)if(Ae){if(ge)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,Xt.width,Xt.height,oe,Xt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,be,Xt.width,Xt.height,0,Xt.data);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Ae){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,0,0,Xt.width,Xt.height,oe,fe,Xt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct,be,Xt.width,Xt.height,0,oe,fe,Xt.data)}}}else{if(ze=b.mipmaps,Ae&&Le){if(ze.length>0)rt++;let Ee=zt(L[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,rt,be,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(ke){if(Ae){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,L[Ee].width,L[Ee].height,oe,fe,L[Ee].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,L[Ee].width,L[Ee].height,0,oe,fe,L[Ee].data);for(let ct=0;ct<ze.length;ct++){let Fn=ze[ct].image[Ee].image;if(Ae){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,Fn.width,Fn.height,oe,fe,Fn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,be,Fn.width,Fn.height,0,oe,fe,Fn.data)}}else{if(Ae){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,oe,fe,L[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,oe,fe,L[Ee]);for(let ct=0;ct<ze.length;ct++){let Xt=ze[ct];if(Ae){if(ge)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,0,0,oe,fe,Xt.image[Ee])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ct+1,be,oe,fe,Xt.image[Ee])}}}if(M(b)&&b.mipmapsAutoUpdate===!0)E(e.TEXTURE_CUBE_MAP);if(me.__version=ae.version,b.onUpdate)b.onUpdate(b)}R.__version=b.version}function De(R,b,V,he,ae,me){let ye=r.convert(V.format,V.colorSpace),te=r.convert(V.type),re=T(V.internalFormat,ye,te,V.normalized,V.colorSpace),_e=i.get(b),ke=i.get(V);if(ke.__renderTarget=b,!_e.__hasExternalTextures){let L=Math.max(1,b.width>>me),ne=Math.max(1,b.height>>me);if(ae===e.TEXTURE_3D||ae===e.TEXTURE_2D_ARRAY)n.texImage3D(ae,me,re,L,ne,b.depth,0,ye,te,null);else n.texImage2D(ae,me,re,L,ne,0,ye,te,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),lt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,he,ae,ke.__webglTexture,0,ue(b));else if(ae===e.TEXTURE_2D||ae>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,he,ae,ke.__webglTexture,me);n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pe(R,b,V){if(e.bindRenderbuffer(e.RENDERBUFFER,R),b.depthBuffer){let he=b.depthTexture,ae=he&&he.isDepthTexture?he.type:null,me=x(b.stencilBuffer,ae),ye=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(lt(b))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(b),me,b.width,b.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(b),me,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,me,b.width,b.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,ye,e.RENDERBUFFER,R)}else{let he=b.textures;for(let ae=0;ae<he.length;ae++){let me=he[ae],ye=r.convert(me.format,me.colorSpace),te=r.convert(me.type),re=T(me.internalFormat,ye,te,me.normalized,me.colorSpace);if(lt(b))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(b),re,b.width,b.height);else if(V)e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(b),re,b.width,b.height);else e.renderbufferStorage(e.RENDERBUFFER,re,b.width,b.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function nt(R,b,V){let he=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(b.depthTexture);ae.__renderTarget=b;let me=he?b.depthTexture.image[0]:b.depthTexture.image;if(!ae.__webglTexture||me.width!==b.width||me.height!==b.height)me.width=b.width,me.height=b.height,b.depthTexture.needsUpdate=!0;if(he)xe(b.depthTexture,0);else de(b.depthTexture,0);let ye=ae.__webglTexture,te=ue(b),re=he?e.TEXTURE_CUBE_MAP_POSITIVE_X+V:e.TEXTURE_2D,_e=b.depthTexture.format===wi?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(b.depthTexture.format===ms)if(lt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,re,ye,0,te);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,re,ye,0);else if(b.depthTexture.format===wi)if(lt(b))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,_e,re,ye,0,te);else e.framebufferTexture2D(e.FRAMEBUFFER,_e,re,ye,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(R){let b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let he=R.depthTexture;if(b.__depthDisposeCallback)b.__depthDisposeCallback();if(he){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",ae)};he.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=he}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let he=0;he<6;he++)nt(b.__webglFramebuffer[he],R,he);else if(R.texture.mipmaps.length>0)nt(b.__webglFramebuffer[0],R,0);else nt(b.__webglFramebuffer,R,0);else if(V){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=e.createRenderbuffer(),Pe(b.__webglDepthbuffer[he],R,!1);else{let ae=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer[he];e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,me)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,b.__webglFramebuffer);if(b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=e.createRenderbuffer(),Pe(b.__webglDepthbuffer,R,!1);else{let ae=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,me),e.framebufferRenderbuffer(e.FRAMEBUFFER,ae,e.RENDERBUFFER,me)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function ot(R,b,V){let he=i.get(R);if(b!==void 0)De(he.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(V!==void 0)it(R)}function U(R){let b=R.texture,V=i.get(R),he=i.get(b);R.addEventListener("dispose",z),A(R);let ae=R.textures,me=R.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(!ye){if(he.__webglTexture===void 0)he.__webglTexture=e.createTexture();he.__version=b.version,a.memory.textures++}if(me){V.__webglFramebuffer=[];for(let te=0;te<6;te++)if(b.mipmaps.length>0){V.__webglFramebuffer[te]=[];for(let re=0;re<b.mipmaps.length;re++)V.__webglFramebuffer[te][re]=e.createFramebuffer()}else V.__webglFramebuffer[te]=e.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let te=0;te<b.mipmaps.length;te++)V.__webglFramebuffer[te]=e.createFramebuffer()}else V.__webglFramebuffer=e.createFramebuffer();if(ye)for(let te=0,re=ae.length;te<re;te++){let _e=i.get(ae[te]);if(_e.__webglTexture===void 0)_e.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&lt(R)===!1){V.__webglMultisampledFramebuffer=e.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let te=0;te<ae.length;te++){let re=ae[te];V.__webglColorRenderbuffer[te]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,V.__webglColorRenderbuffer[te]);let _e=r.convert(re.format,re.colorSpace),ke=r.convert(re.type),L=T(re.internalFormat,_e,ke,re.normalized,re.colorSpace,R.isXRRenderTarget===!0),ne=ue(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,ne,L,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+te,e.RENDERBUFFER,V.__webglColorRenderbuffer[te])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)V.__webglDepthRenderbuffer=e.createRenderbuffer(),Pe(V.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(me){n.bindTexture(e.TEXTURE_CUBE_MAP,he.__webglTexture),Q(e.TEXTURE_CUBE_MAP,b);for(let te=0;te<6;te++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)De(V.__webglFramebuffer[te][re],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,re);else De(V.__webglFramebuffer[te],R,b,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+te,0);if(M(b))E(e.TEXTURE_CUBE_MAP);else if(b.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}else if(ye){for(let te=0,re=ae.length;te<re;te++){let _e=ae[te],ke=i.get(_e),L=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)L=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(L,ke.__webglTexture),Q(L,_e),De(V.__webglFramebuffer,R,_e,e.COLOR_ATTACHMENT0+te,L,0),M(_e))E(L)}n.unbindTexture()}else{let te=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)te=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(te,he.__webglTexture),Q(te,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)De(V.__webglFramebuffer[re],R,b,e.COLOR_ATTACHMENT0,te,re);else De(V.__webglFramebuffer,R,b,e.COLOR_ATTACHMENT0,te,0);if(M(b))E(te);else if(b.mipmaps.length>0)e.texParameteri(te,e.TEXTURE_MAX_LEVEL,b.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)it(R)}function et(R){let b=R.textures;for(let V=0,he=b.length;V<he;V++){let ae=b[V];if(M(ae)&&ae.mipmapsAutoUpdate===!0){let me=S(R),ye=i.get(ae).__webglTexture;n.bindTexture(me,ye),E(me),n.unbindTexture()}}}let Te=[];function $e(R){if(R.samples>0){if(lt(R)===!1){let{textures:b,width:V,height:he}=R,ae=e.COLOR_BUFFER_BIT,me=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ye=i.get(R),te=b.length>1;if(te)for(let _e=0;_e<b.length;_e++)n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(R.resolveDepthBuffer){if(R.depthBuffer)ae|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)ae|=e.STENCIL_BUFFER_BIT}if(te){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let ke=i.get(b[_e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}if(e.blitFramebuffer(0,0,V,he,0,0,V,he,ae,e.NEAREST),l===!0){if(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+_e),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)Te.push(me);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),te)for(let _e=0;_e<b.length;_e++){n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,ye.__webglColorRenderbuffer[_e]);let ke=i.get(b[_e]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ye.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.TEXTURE_2D,ke,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[b])}}}function ue(R){return Math.min(s.maxSamples,R.samples)}function lt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Oe(R){let b=a.render.frame;if(h.get(R)!==b)h.set(R,b),R.update()}function Ge(R,b){let{colorSpace:V,format:he,type:ae}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return b;if(V!==jc&&V!==xs)if(gt.getTransfer(V)===It){if(he!==ei||ae!==Qn)Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xe("WebGLTextures: Unsupported texture color space:",V);return b}function zt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.getTextureUnits=J,this.setTextureUnits=Z,this.setTexture2D=de,this.setTexture2DArray=Ce,this.setTexture3D=Ie,this.setTextureCube=xe,this.rebindTextures=ot,this.setupRenderTarget=U,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=De,this.useMultisampledRTT=lt,this.dispose=G}function Ny(e,t){function n(i,s=xs){let r,a=gt.getTransfer(s);if(i===Qn)return e.UNSIGNED_BYTE;if(i===gc)return e.UNSIGNED_SHORT_4_4_4_4;if(i===xc)return e.UNSIGNED_SHORT_5_5_5_1;if(i===hf)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===po)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===lf)return e.BYTE;if(i===cf)return e.SHORT;if(i===Jr)return e.UNSIGNED_SHORT;if(i===mc)return e.INT;if(i===ki)return e.UNSIGNED_INT;if(i===zn)return e.FLOAT;if(i===Hn)return e.HALF_FLOAT;if(i===uf)return e.ALPHA;if(i===mo)return e.RGB;if(i===ei)return e.RGBA;if(i===ms)return e.DEPTH_COMPONENT;if(i===wi)return e.DEPTH_STENCIL;if(i===go)return e.RED;if(i===_c)return e.RED_INTEGER;if(i===gs)return e.RG;if(i===vc)return e.RG_INTEGER;if(i===yc)return e.RGBA_INTEGER;if(i===xo||i===_o||i===vo||i===yo)if(a===It)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mc||i===Sc||i===bc||i===Ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wc||i===Tc||i===Ac||i===Rc||i===Cc||i===Mo||i===Ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===wc||i===Tc)return a===It?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ac)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rc)return r.COMPRESSED_R11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Mo)return r.COMPRESSED_RG11_EAC;if(i===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc||i===Bc||i===zc||i===Hc||i===Gc||i===kc||i===Wc||i===Vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Pc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Oc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vc)return a===It?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xc||i===qc||i===Yc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xc)return a===It?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zc||i===$c||i===So||i===Jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===So)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ps)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Fy=`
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

}`;class _p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Lo(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new wt({vertexShader:Uy,fragmentShader:Fy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new mn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vp extends Ti{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,f=null,p=typeof XRWebGLBinding<"u",_=new _p,m={},g=t.getContextAttributes(),v=null,M=null,E=[],S=[],T=new ce,x=null,y=null,A=new bn;A.viewport=new At;let N=new bn;N.viewport=new At;let C=[A,N],z=new Nh,P=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let j=E[W];if(j===void 0)j=new Qr,E[W]=j;return j.getTargetRaySpace()},this.getControllerGrip=function(W){let j=E[W];if(j===void 0)j=new Qr,E[W]=j;return j.getGripSpace()},this.getHand=function(W){let j=E[W];if(j===void 0)j=new Qr,E[W]=j;return j.getHandSpace()};function G(W){let j=S.indexOf(W.inputSource);if(j===-1)return;let de=E[j];if(de!==void 0)de.update(W.inputSource,W.frame,l||r),de.dispatchEvent({type:W.type,data:W.inputSource})}function k(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",H);for(let W=0;W<E.length;W++){let j=S[W];if(j===null)continue;S[W]=null,E[W].disconnect(j)}P=null,I=null,_.reset();for(let W in m)delete m[W];if(e.setRenderTarget(v),u=null,d=null,h=null,i=null,M=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(T.width,T.height,!1),y!==null){let W=y.camera;W.fov=y.fov,W.zoom=y.zoom,W.updateProjectionMatrix(),y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){if(s=W,n.isPresenting===!0)Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){if(a=W,n.isPresenting===!0)Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&p)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",k),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0)await t.makeXRCompatible();if(x=e.getPixelRatio(),e.getSize(T),!(p&&("createProjectionLayer"in XRWebGLBinding.prototype))){let de={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,de),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new an(u.framebufferWidth,u.framebufferHeight,{format:ei,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let de=null,Ce=null,Ie=null;if(g.depth)Ie=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=g.stencil?wi:ms,Ce=g.stencil?ps:ki;let xe={colorFormat:t.RGBA8,depthFormat:Ie,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(xe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new an(d.textureWidth,d.textureHeight,{format:ei,type:Qn,depthTexture:new Vi(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),Z.setContext(i),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(W){for(let j=0;j<W.removed.length;j++){let de=W.removed[j],Ce=S.indexOf(de);if(Ce>=0)S[Ce]=null,E[Ce].disconnect(de)}for(let j=0;j<W.added.length;j++){let de=W.added[j],Ce=S.indexOf(de);if(Ce===-1){for(let xe=0;xe<E.length;xe++)if(xe>=S.length){S.push(de),Ce=xe;break}else if(S[xe]===null){S[xe]=de,Ce=xe;break}if(Ce===-1)break}let Ie=E[Ce];if(Ie)Ie.connect(de)}}function ee(W,j){if(j===null)W.matrixWorld.copy(W.matrix);else W.matrixWorld.multiplyMatrices(j.matrixWorld,W.matrix);W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let{near:j,far:de}=W;if(_.texture!==null){if(_.depthNear>0)j=_.depthNear;if(_.depthFar>0)de=_.depthFar}if(z.near=N.near=A.near=j,z.far=N.far=A.far=de,P!==z.near||I!==z.far)i.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,I=z.far;z.layers.mask=W.layers.mask|6,A.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Ce=W.parent,Ie=z.cameras;ee(z,Ce);for(let xe=0;xe<Ie.length;xe++)ee(Ie[xe],Ce);if(z.projectionMatrix.copy(A.projectionMatrix),z.projectionMatrixInverse.copy(A.projectionMatrixInverse),y===null&&W.isPerspectiveCamera)y={camera:W,fov:W.fov,zoom:W.zoom};B(W,z,Ce)};function B(W,j,de){if(de===null)W.matrix.copy(j.matrixWorld);else W.matrix.copy(de.matrixWorld),W.matrix.invert(),W.matrix.multiply(j.matrixWorld);if(W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(j.projectionMatrix),W.projectionMatrixInverse.copy(j.projectionMatrixInverse),W.isPerspectiveCamera)W.fov=Qs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1}this.getCamera=function(){return z},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(W){if(o=W,d!==null)d.fixedFoveation=W;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=W},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(W){return m[W]};let F=null;function J(W,j){if(c=j.getViewerPose(l||r),f=j,c!==null){let de=c.views;if(u!==null)e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M);let Ce=!1;if(de.length!==z.cameras.length)z.cameras.length=0,Ce=!0;for(let Ze=0;Ze<de.length;Ze++){let He=de[Ze],Q=null;if(u!==null)Q=u.getViewport(He);else{let ie=h.getViewSubImage(d,He);if(Q=ie.viewport,Ze===0)e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M)}let q=C[Ze];if(q===void 0)q=new bn,q.layers.enable(Ze),q.viewport=new At,C[Ze]=q;if(q.matrix.fromArray(He.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(He.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Q.x,Q.y,Q.width,Q.height),Ze===0)z.matrix.copy(q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale);if(Ce===!0)z.cameras.push(q)}let Ie=i.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let Ze=h.getDepthInformation(de[0]);if(Ze&&Ze.isValid&&Ze.texture)_.init(Ze,i.renderState)}if(Ie&&Ie.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let Ze=0;Ze<de.length;Ze++){let He=de[Ze].camera;if(He){let Q=m[He];if(!Q)Q=new Lo,m[He]=Q;let q=h.getCameraImage(He);Q.sourceTexture=q}}}}for(let de=0;de<E.length;de++){let Ce=S[de],Ie=E[de];if(Ce!==null&&Ie!==void 0)Ie.update(Ce,j,l||r)}if(F)F(W,j);if(j.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:j});f=null}let Z=new np;Z.setAnimationLoop(J),this.setAnimationLoop=function(W){F=W},this.dispose=function(){}}}var Oy=new ut,yp=new Qe;yp.set(-1,0,0,0,1,0,0,0,1);function By(e,t){function n(m,g){if(m.matrixAutoUpdate===!0)m.updateMatrix();g.value.copy(m.matrix)}function i(m,g){if(g.color.getRGB(m.fogColor.value,vh(e)),g.isFog)m.fogNear.value=g.near,m.fogFar.value=g.far;else if(g.isFogExp2)m.fogDensity.value=g.density}function s(m,g,v,M,E){if(g.isNodeMaterial)g.uniformsNeedUpdate=!1;else if(g.isMeshBasicMaterial)r(m,g);else if(g.isMeshLambertMaterial){if(r(m,g),g.envMap)m.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshToonMaterial)r(m,g),d(m,g);else if(g.isMeshPhongMaterial){if(r(m,g),h(m,g),g.envMap)m.envMapIntensity.value=g.envMapIntensity}else if(g.isMeshStandardMaterial){if(r(m,g),u(m,g),g.isMeshPhysicalMaterial)f(m,g,E)}else if(g.isMeshMatcapMaterial)r(m,g),p(m,g);else if(g.isMeshDepthMaterial)r(m,g);else if(g.isMeshDistanceMaterial)r(m,g),_(m,g);else if(g.isMeshNormalMaterial)r(m,g);else if(g.isLineBasicMaterial){if(a(m,g),g.isLineDashedMaterial)o(m,g)}else if(g.isPointsMaterial)l(m,g,v,M);else if(g.isSpriteMaterial)c(m,g);else if(g.isShadowMaterial)m.color.value.copy(g.color),m.opacity.value=g.opacity;else if(g.isShaderMaterial)g.uniformsNeedUpdate=!1}function r(m,g){if(m.opacity.value=g.opacity,g.color)m.diffuse.value.copy(g.color);if(g.emissive)m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity);if(g.map)m.map.value=g.map,n(g.map,m.mapTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.bumpMap){if(m.bumpMap.value=g.bumpMap,n(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===fn)m.bumpScale.value*=-1}if(g.normalMap){if(m.normalMap.value=g.normalMap,n(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===fn)m.normalScale.value.negate()}if(g.displacementMap)m.displacementMap.value=g.displacementMap,n(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias;if(g.emissiveMap)m.emissiveMap.value=g.emissiveMap,n(g.emissiveMap,m.emissiveMapTransform);if(g.specularMap)m.specularMap.value=g.specularMap,n(g.specularMap,m.specularMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest;let v=t.get(g),{envMap:M,envMapRotation:E}=v;if(M){if(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Oy.makeRotationFromEuler(E)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(yp);m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio}if(g.lightMap)m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,n(g.lightMap,m.lightMapTransform);if(g.aoMap)m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,n(g.aoMap,m.aoMapTransform)}function a(m,g){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map)m.map.value=g.map,n(g.map,m.mapTransform)}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*0.5,g.map)m.map.value=g.map,n(g.map,m.uvTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest}function c(m,g){if(m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map)m.map.value=g.map,n(g.map,m.mapTransform);if(g.alphaMap)m.alphaMap.value=g.alphaMap,n(g.alphaMap,m.alphaMapTransform);if(g.alphaTest>0)m.alphaTest.value=g.alphaTest}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,0.0001)}function d(m,g){if(g.gradientMap)m.gradientMap.value=g.gradientMap}function u(m,g){if(m.metalness.value=g.metalness,g.metalnessMap)m.metalnessMap.value=g.metalnessMap,n(g.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=g.roughness,g.roughnessMap)m.roughnessMap.value=g.roughnessMap,n(g.roughnessMap,m.roughnessMapTransform);if(g.envMap)m.envMapIntensity.value=g.envMapIntensity}function f(m,g,v){if(m.ior.value=g.ior,g.diffuseRoughness>0){if(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap)m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,n(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(g.sheen>0){if(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap)m.sheenColorMap.value=g.sheenColorMap,n(g.sheenColorMap,m.sheenColorMapTransform);if(g.sheenRoughnessMap)m.sheenRoughnessMap.value=g.sheenRoughnessMap,n(g.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(g.clearcoat>0){if(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap)m.clearcoatMap.value=g.clearcoatMap,n(g.clearcoatMap,m.clearcoatMapTransform);if(g.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,n(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(g.clearcoatNormalMap){if(m.clearcoatNormalMap.value=g.clearcoatNormalMap,n(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===fn)m.clearcoatNormalScale.value.negate()}}if(g.dispersion>0)m.dispersion.value=g.dispersion;if(g.retroreflectivity>0)m.retroreflectivity.value=g.retroreflectivity;if(g.iridescence>0){if(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap)m.iridescenceMap.value=g.iridescenceMap,n(g.iridescenceMap,m.iridescenceMapTransform);if(g.iridescenceThicknessMap)m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,n(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(g.transmission>0){if(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap)m.transmissionMap.value=g.transmissionMap,n(g.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=g.thickness,g.thicknessMap)m.thicknessMap.value=g.thicknessMap,n(g.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)}if(g.anisotropy>0){if(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap)m.anisotropyMap.value=g.anisotropyMap,n(g.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap)m.specularColorMap.value=g.specularColorMap,n(g.specularColorMap,m.specularColorMapTransform);if(g.specularIntensityMap)m.specularIntensityMap.value=g.specularIntensityMap,n(g.specularIntensityMap,m.specularIntensityMapTransform)}function p(m,g){if(g.matcap)m.matcap.value=g.matcap}function _(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zy(e,t,n,i){let s={},r={};function a(v,M){let E=M.program;i.uniformBlockBinding(v,E,s[v.id])}function o(v,M){let E=s[v.id];if(E===void 0)p(v),E=l(v),s[v.id]=E,v.addEventListener("dispose",m);let S=M.program;i.updateUBOMapping(v,S);let T=t.render.frame;if(r[v.id]!==T)c(v),r[v.id]=T}function l(v){let M=e.createBuffer(),{__size:E,usage:S}=v;return e.bindBuffer(e.UNIFORM_BUFFER,M),e.bufferData(e.UNIFORM_BUFFER,E,S),e.bindBuffer(e.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],{uniforms:E,__cache:S}=v;e.bindBuffer(e.UNIFORM_BUFFER,M);for(let T=0,x=E.length;T<x;T++){let y=E[T];if(Array.isArray(y))for(let A=0,N=y.length;A<N;A++)h(y[A],T,A,S);else h(y,T,0,S)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(v,M,E,S){if(u(v,M,E,S)===!0){let{__offset:T,value:x}=v;if(Array.isArray(x)){let y=0;for(let A=0;A<x.length;A++){let N=x[A],C=_(N,!0);d(N,v.__data,y),y+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,v.__data)}}function d(v,M,E){if(typeof v==="number"||typeof v==="boolean")M[E]=v;else if(v.isMatrix3)M[E]=v.elements[0],M[E+1]=v.elements[1],M[E+2]=v.elements[2],M[E+3]=0,M[E+4]=v.elements[3],M[E+5]=v.elements[4],M[E+6]=v.elements[5],M[E+7]=0,M[E+8]=v.elements[6],M[E+9]=v.elements[7],M[E+10]=v.elements[8],M[E+11]=0;else if(ArrayBuffer.isView(v))M.set(v.subarray(0,M.length-E),E);else v.toArray(M,E)}function u(v,M,E,S){let T=v.value,x=M+"_"+E;if(Array.isArray(T)){if(S[x]===void 0)S[x]=[];let y=S[x],A=!1;for(let N=0;N<T.length;N++)if(f(T[N],y,N)===!0)A=!0;return A}return f(T,S,x)}function f(v,M,E){if(M[E]===void 0){if(typeof v==="number"||typeof v==="boolean")M[E]=v;else if(ArrayBuffer.isView(v))M[E]=v.slice();else M[E]=v.clone();return!0}else{let S=M[E];if(typeof v==="number"||typeof v==="boolean"){if(S!==v)return M[E]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(S.equals(v)===!1)return S.copy(v),!0}return!1}function p(v){let M=v.uniforms,E=0,S=16;for(let x=0,y=M.length;x<y;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let N=0,C=A.length;N<C;N++){let z=A[N],P=Array.isArray(z.value)?z.value:[z.value],I=Array.isArray(M[x])||Array.isArray(z.value),G=E;for(let H=0,ee=P.length;H<ee;H++){let B=P[H],F=_(B,I),J=E%S,Z=J%F.boundary,W=J+Z;if(E+=Z,W!==0&&S-W<F.storage)E+=S-W;if(H===0)G=E;E+=F.storage}let k=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new k((E-G)/Float32Array.BYTES_PER_ELEMENT),z.__offset=G}}let T=E%S;if(T>0)E+=S-T;return v.__size=E,v.__cache={},this}function _(v,M){let E={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")E.boundary=4,E.storage=4;else if(v.isVector2)E.boundary=8,E.storage=8;else if(v.isVector3||v.isColor)E.boundary=16,E.storage=12;else if(v.isVector4)E.boundary=16,E.storage=16;else if(v.isMatrix3)E.boundary=16,E.storage=48;else if(v.isMatrix4)E.boundary=16,E.storage=64;else if(v.isTexture)Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))E.boundary=16,E.storage=v.byteLength;else Ye("WebGLRenderer: Unsupported uniform value type.",v);if(M===!0)E.boundary=16,E.storage=Math.ceil(E.storage/16)*16;return E}function m(v){let M=v.target;M.removeEventListener("dispose",m),e.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let v in s)e.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var Hy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),pi=null;function Gy(){if(pi===null)pi=new Wi(Hy,16,16,gs,Hn),pi.name="DFG_LUT",pi.minFilter=wn,pi.magFilter=wn,pi.wrapS=uo,pi.wrapT=uo,pi.generateMipmaps=!1,pi.needsUpdate=!0;return pi}class kh{constructor(e={}){let{canvas:t=_f(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Qn}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let p=u,_=new Set([yc,vc,_c]),m=new Set([Qn,ki,Jr,ps,gc,xc]),g=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,T=[],x=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,C=null,z=null,P=null,I=null;this._outputColorSpace=sr;let G=0,k=0,H=null,ee=-1,B=null,F=new At,J=new At,Z=null,W=new pe(0),j=0,{width:de,height:Ce}=t,Ie=1,xe=null,je=null,Ze=new At(0,0,de,Ce),He=new At(0,0,de,Ce),Q=!1,q=new cs,ie=new Co,se=!1,le=!1,ve=new ut,De=new D,Pe=new At,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function ot(){return H===null?Ie:1}let U=n;function et(w,O){return t.getContext(w,O)}let Te,$e,ue,lt,Oe,Ge,zt,R,b,V,he,ae,me,ye,te,re,_e,ke,L,ne,oe,fe,be;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ad}`);if(t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",rt,!1),t.addEventListener("webglcontextcreationerror",ze,!1),U===null){if(U=et("webgl2",w),U===null)if(et("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ae()}catch(w){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),Xe("WebGLRenderer: "+w.message),w}function Ae(){if(Te=new j_(U),Te.init(),oe=new Ny(U,Te),$e=new G_(U,Te,e,oe),ue=new Ly(U,Te),$e.reversedDepthBuffer&&d)ue.buffers.depth.setReversed(!0);z=U.createFramebuffer(),P=U.createFramebuffer(),I=U.createFramebuffer(),lt=new tv(U),Oe=new _y,Ge=new Dy(U,Te,ue,Oe,$e,oe,lt),zt=new K_(A),R=new eg(U),fe=new z_(U,R),b=new Q_(U,R,lt,fe),V=new iv(U,b,R,fe,lt),ke=new nv(U,$e,Ge),te=new k_(Oe),he=new xy(A,zt,Te,$e,fe,te),ae=new By(A,Oe),me=new yy,ye=new Ty(Te),_e=new B_(A,zt,ue,V,f,o),re=new Py(A,V,$e),be=new zy(U,lt,$e,ue),L=new H_(U,Te,lt),ne=new ev(U,Te,lt),lt.programs=he.programs,A.capabilities=$e,A.extensions=Te,A.properties=Oe,A.renderLists=me,A.shadowMap=re,A.state=ue,A.info=lt}if(p!==Qn)y=new rv(p,t.width,t.height,a,i,s);let Le=new vp(A,U);this.xr=Le,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let w=Te.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=Te.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Ie},this.setPixelRatio=function(w){if(w===void 0||w===Ie)return;Ie=w,this.setSize(de,Ce,!1)},this.getSize=function(w){return w.set(de,Ce)},this.setSize=function(w,O,K=!0){if(Le.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}if(de=w,Ce=O,t.width=Math.floor(w*Ie),t.height=Math.floor(O*Ie),K===!0)t.style.width=w+"px",t.style.height=O+"px";if(y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(de*Ie,Ce*Ie).floor()},this.setDrawingBufferSize=function(w,O,K){if(de=w,Ce=O,Ie=K,t.width=Math.floor(w*K),t.height=Math.floor(O*K),y!==null)y.setSize(t.width,t.height);this.setViewport(0,0,w,O)},this.setEffects=function(w){if(p===Qn){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Ze)},this.setViewport=function(w,O,K,X){if(w.isVector4)Ze.set(w.x,w.y,w.z,w.w);else Ze.set(w,O,K,X);ue.viewport(F.copy(Ze).multiplyScalar(ot()).round())},this.getScissor=function(w){return w.copy(He)},this.setScissor=function(w,O,K,X){if(w.isVector4)He.set(w.x,w.y,w.z,w.w);else He.set(w,O,K,X);ue.scissor(J.copy(He).multiplyScalar(ot()).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(w){ue.setScissorTest(Q=w)},this.setOpaqueSort=function(w){xe=w},this.setTransparentSort=function(w){je=w},this.getClearColor=function(w){return w.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,K=!0){let X=0;if(w){let Y=!1;if(H!==null){let Me=H.texture.format;Y=_.has(Me)}if(Y){let Me=H.texture.type,Ne=m.has(Me),Se=_e.getClearColor(),Re=_e.getClearAlpha(),{r:We,g:Je,b:mt}=Se;if(Ne)g[0]=We,g[1]=Je,g[2]=mt,g[3]=Re,U.clearBufferuiv(U.COLOR,0,g);else v[0]=We,v[1]=Je,v[2]=mt,v[3]=Re,U.clearBufferiv(U.COLOR,0,v)}else X|=U.COLOR_BUFFER_BIT}if(O)X|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),C=w},this.dispose=function(){if(t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",rt,!1),t.removeEventListener("webglcontextcreationerror",ze,!1),y!==null)y.dispose();_e.dispose(),me.dispose(),ye.dispose(),Ge.dispose(),Oe.dispose(),zt.dispose(),V.dispose(),b.dispose(),fe.dispose(),be.dispose(),he.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Pu),Le.removeEventListener("sessionend",Lu),Qi.stop()};function ge(w){w.preventDefault(),Gr("WebGLRenderer: Context Lost."),N=!0}function rt(){Gr("WebGLRenderer: Context Restored."),N=!1;let w=lt.autoReset,O=re.enabled,K=re.autoUpdate,X=re.needsUpdate,Y=re.type;Ae(),lt.autoReset=w,re.enabled=O,re.autoUpdate=K,re.needsUpdate=X,re.type=Y}function ze(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ee(w){let O=w.target;O.removeEventListener("dispose",Ee),ct(O)}function ct(w){Xt(w),Oe.remove(w)}function Xt(w){let O=Oe.get(w).programs;if(O!==void 0){if(O.forEach(function(K){he.releaseProgram(K)}),w.isShaderMaterial||w.isNodeMaterial)he.releaseShaderCache(w)}}this.renderBufferDirect=function(w,O,K,X,Y,Me){if(O===null)O=nt;let Ne=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Se=Em(w,O,K,X,Y);ue.setMaterial(X,Ne);let Re=K.index,We=1;if(X.wireframe===!0){if(Re=b.getWireframeAttribute(K),Re===void 0)return;We=2}let Je=K.drawRange,mt=K.attributes.position,Be=Je.start*We,ht=(Je.start+Je.count)*We;if(Me!==null)Be=Math.max(Be,Me.start*We),ht=Math.min(ht,(Me.start+Me.count)*We);if(Re!==null)Be=Math.max(Be,0),ht=Math.min(ht,Re.count);else if(mt!==void 0&&mt!==null)Be=Math.max(Be,0),ht=Math.min(ht,mt.count);let Ht=ht-Be;if(Ht<0||Ht===1/0)return;fe.setup(Y,X,Se,K,Re);let Lt,Ct=L;if(Re!==null)Lt=R.get(Re),Ct=ne,Ct.setIndex(Lt);if(Y.isMesh)if(X.wireframe===!0)ue.setLineWidth(X.wireframeLinewidth*ot()),Ct.setMode(U.LINES);else Ct.setMode(U.TRIANGLES);else if(Y.isLine){let cn=X.linewidth;if(cn===void 0)cn=1;if(ue.setLineWidth(cn*ot()),Y.isLineSegments)Ct.setMode(U.LINES);else if(Y.isLineLoop)Ct.setMode(U.LINE_LOOP);else Ct.setMode(U.LINE_STRIP)}else if(Y.isPoints)Ct.setMode(U.POINTS);else if(Y.isSprite)Ct.setMode(U.TRIANGLES);if(Y.isBatchedMesh)if(!Te.get("WEBGL_multi_draw")){let{_multiDrawStarts:cn,_multiDrawCounts:Ue,_multiDrawCount:xn}=Y,bt=Re?R.get(Re).bytesPerElement:1,es=Oe.get(X).currentProgram.getUniforms();for(let hn=0;hn<xn;hn++)es.setValue(U,"_gl_DrawID",hn),Ct.render(cn[hn]/bt,Ue[hn])}else Ct.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)Ct.renderInstances(Be,Ht,Y.count);else if(K.isInstancedBufferGeometry){let cn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ue=Math.min(K.instanceCount,cn);Ct.renderInstances(Be,Ht,Ue)}else Ct.render(Be,Ht)};function Fn(w,O,K,X){if(C!==null&&w.isNodeMaterial)C.setObject(X,w);if(se===!0)te.setState(w,K,!1);if(w.transparent===!0&&w.side===_t&&w.forceSinglePass===!1)w.side=fn,w.needsUpdate=!0,wr(w,O,X),w.side=nr,w.needsUpdate=!0,wr(w,O,X),w.side=_t;else wr(w,O,X)}this.compile=function(w,O,K=null){if(K===null)K=w;if(C!==null)C.renderStart(w,O,K);if(S=ye.get(K),S.init(O),x.push(S),K.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(O.layers)){if(S.pushLight(Y),Y.castShadow)S.pushShadow(Y)}}),w!==K)w.traverseVisible(function(Y){if(Y.isLight&&Y.layers.test(O.layers)){if(S.pushLight(Y),Y.castShadow)S.pushShadow(Y)}});if(S.setupLights(),C!==null)C.updateLights(S.state.lightsArray);if(le=this.localClippingEnabled,se=te.init(this.clippingPlanes,le),se===!0)te.setGlobalState(this.clippingPlanes,O);if(C!==null)re.render(S.state.shadowsArray,K,O);let X=new Set;if(w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Me=Y.material;if(Me)if(Array.isArray(Me))for(let Ne=0;Ne<Me.length;Ne++){let Se=Me[Ne];Fn(Se,K,O,Y),X.add(Se)}else Fn(Me,K,O,Y),X.add(Me)}),S=x.pop(),C!==null)C.renderEnd();return X},this.compileAsync=function(w,O,K=null){let X=this.compile(w,O,K);return new Promise((Y)=>{function Me(){if(X.forEach(function(Ne){let Re=Oe.get(Ne).currentProgram;if(Re===void 0||Re.isReady())X.delete(Ne)}),X.size===0){Y(w);return}setTimeout(Me,10)}if(Te.get("KHR_parallel_shader_compile")!==null)Me();else setTimeout(Me,10)})};let Tl=null;function Sm(w){if(Tl)Tl(w)}function Pu(){Qi.stop()}function Lu(){Qi.start()}let Qi=new np;if(Qi.setAnimationLoop(Sm),typeof self<"u")Qi.setContext(self);this.setAnimationLoop=function(w){Tl=w,Le.setAnimationLoop(w),w===null?Qi.stop():Qi.start()},Le.addEventListener("sessionstart",Pu),Le.addEventListener("sessionend",Lu),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;if(C!==null)C.renderStart(w,O);let K=Le.enabled===!0&&Le.isPresenting===!0,X=y!==null&&(H===null||K)&&y.begin(A,H);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(O.parent===null&&O.matrixWorldAutoUpdate===!0)O.updateMatrixWorld();if(Le.enabled===!0&&Le.isPresenting===!0&&(y===null||y.isCompositing()===!1)){if(Le.cameraAutoUpdate===!0)Le.updateCamera(O);O=Le.getCamera()}if(w.isScene===!0)w.onBeforeRender(A,w,O,H);if(S=ye.get(w,x.length),S.init(O),S.state.textureUnits=Ge.getTextureUnits(),x.push(S),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera)ie.setFromArrayCamera(O);else q.setFromProjectionMatrix(ve,sh,O.reversedDepth);if(le=this.localClippingEnabled,se=te.init(this.clippingPlanes,le),E=me.get(w,T.length),E.init(),T.push(E),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ne=A.xr.getDepthSensingMesh();if(Ne!==null)Al(Ne,O,-1/0,A.sortObjects)}if(Al(w,O,0,A.sortObjects),E.finish(),C!==null)C.updateLights(S.state.lightsArray);if(A.sortObjects===!0)E.sort(xe,je);if(it=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,it)_e.addToRenderList(E,w);if(this.info.autoReset===!0)this.info.reset();if(se===!0)te.beginShadows();let Y=S.state.shadowsArray;if(re.render(Y,w,O),se===!0)te.endShadows();if((X&&y.hasRenderPass())===!1){let Ne=E.opaque,Se=E.transmissive;if(S.setupLights(),O.isArrayCamera){let Re=O.cameras;if(Se.length>0)for(let We=0,Je=Re.length;We<Je;We++){let mt=Re[We];Nu(Ne,Se,w,mt)}if(it)_e.render(w);for(let We=0,Je=Re.length;We<Je;We++){let mt=Re[We];Du(E,w,mt,mt.viewport)}}else{if(Se.length>0)Nu(Ne,Se,w,O);if(it)_e.render(w);Du(E,w,O)}}if(H!==null&&k===0)Ge.updateMultisampleRenderTarget(H),Ge.updateRenderTargetMipmap(H);if(X)y.end(A);if(w.isScene===!0)w.onAfterRender(A,w,O);if(fe.resetDefaultState(),ee=-1,B=null,x.pop(),x.length>0){if(S=x[x.length-1],Ge.setTextureUnits(S.state.textureUnits),se===!0)te.setGlobalState(A.clippingPlanes,S.state.camera)}else S=null;if(T.pop(),T.length>0)E=T[T.length-1];else E=null;if(C!==null)C.renderEnd()};function Al(w,O,K,X){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(O)}else if(w.isLight){if(S.pushLight(w),w.castShadow)S.pushShadow(w)}else if(w.isSprite){let Ne=O.isArrayCamera?ie:q;if(!w.frustumCulled||w.intersectsFrustum(Ne)){if(X)Pe.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let Se=V.update(w),Re=w.material;if(Re.visible)E.push(w,Se,Re,K,Pe.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ne=O.isArrayCamera?ie:q;if(!w.frustumCulled||w.intersectsFrustum(Ne)){let Se=V.update(w),Re=w.material;if(X){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();Pe.copy(w.boundingSphere.center)}else{if(Se.boundingSphere===null)Se.computeBoundingSphere();Pe.copy(Se.boundingSphere.center)}Pe.applyMatrix4(w.matrixWorld).applyMatrix4(ve)}if(Array.isArray(Re)){let We=Se.groups;for(let Je=0,mt=We.length;Je<mt;Je++){let Be=We[Je],ht=Re[Be.materialIndex];if(ht&&ht.visible)E.push(w,Se,ht,K,Pe.z,Be,O)}}else if(Re.visible)E.push(w,Se,Re,K,Pe.z,null,O)}}}let Me=w.children;for(let Ne=0,Se=Me.length;Ne<Se;Ne++)Al(Me[Ne],O,K,X)}function Du(w,O,K,X){let{opaque:Y,transmissive:Me,transparent:Ne}=w;if(S.setupLightsView(K),se===!0)te.setGlobalState(A.clippingPlanes,K);if(X)ue.viewport(F.copy(X));if(Y.length>0)Aa(Y,O,K);if(Me.length>0)Aa(Me,O,K);if(Ne.length>0)Aa(Ne,O,K);ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Nu(w,O,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Be=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new an(1,1,{generateMipmaps:!0,type:Be?Hn:Qn,minFilter:ui,samples:Math.max(4,$e.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Me=S.state.transmissionRenderTarget[X.id],Ne=X.viewport||F;Me.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);let Se=A.getRenderTarget(),Re=A.getActiveCubeFace(),We=A.getActiveMipmapLevel();if(A.setRenderTarget(Me),A.getClearColor(W),j=A.getClearAlpha(),j<1)A.setClearColor(16777215,0.5);if(A.clear(),it)_e.render(K);let Je=A.toneMapping;A.toneMapping=hi;let mt=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(S.setupLightsView(X),se===!0)te.setGlobalState(A.clippingPlanes,X);if(Aa(w,K,X),Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ht=0,Ht=O.length;ht<Ht;ht++){let Lt=O[ht],{object:Ct,geometry:cn,material:Ue,group:xn}=Lt;if(Ue.side===_t&&Ct.layers.test(X.layers)){let bt=Ue.side;Ue.side=fn,Ue.needsUpdate=!0,Uu(Ct,K,X,cn,Ue,xn),Ue.side=bt,Ue.needsUpdate=!0,Be=!0}}if(Be===!0)Ge.updateMultisampleRenderTarget(Me),Ge.updateRenderTargetMipmap(Me)}if(A.setRenderTarget(Se,Re,We),A.setClearColor(W,j),mt!==void 0)X.viewport=mt;A.toneMapping=Je}function Aa(w,O,K){let X=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,Me=w.length;Y<Me;Y++){let Ne=w[Y],{object:Se,geometry:Re,group:We}=Ne,Je=Ne.material;if(Je.allowOverride===!0&&X!==null)Je=X;if(Se.layers.test(K.layers))Uu(Se,O,K,Re,Je,We)}}function Uu(w,O,K,X,Y,Me){if(C!==null&&Y.isNodeMaterial)C.setObject(w,Y);if(w.onBeforeRender(A,O,K,X,Y,Me),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(A,O,K,X,w,Me),Y.transparent===!0&&Y.side===_t&&Y.forceSinglePass===!1)Y.side=fn,Y.needsUpdate=!0,A.renderBufferDirect(K,O,X,Y,w,Me),Y.side=nr,Y.needsUpdate=!0,A.renderBufferDirect(K,O,X,Y,w,Me),Y.side=_t;else A.renderBufferDirect(K,O,X,Y,w,Me);w.onAfterRender(A,O,K,X,Y,Me)}function Fu(w){let O=0;for(let K of w)if(K.texture!==null)O++;return O}function wr(w,O,K){if(O.isScene!==!0)O=nt;let X=Oe.get(w),Y=S.state.lights,Me=S.state.shadowsArray,Ne=Y.state.version,Se=he.getParameters(w,Y.state,Me,O,K,S.state.lightProbeGridArray),Re=he.getProgramCacheKey(Se),We=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,X.fog=O.fog;let Je=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(X.envMap=zt.get(w.envMap||X.environment,Je),X.envMapRotation=X.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,We===void 0)w.addEventListener("dispose",Ee),We=new Map,X.programs=We,X.programVariants=new Map;let mt=We.get(Re);if(mt!==void 0){if(X.currentProgram===mt&&X.lightsStateVersion===Ne)return Bu(w,Se),mt}else{if(Se.uniforms=he.getUniforms(w),C!==null&&w.isNodeMaterial)C.build(w,K,Se);w.onBeforeCompile(Se,A),mt=he.acquireProgram(Se,Re),We.set(Re,mt),X.uniforms=Se.uniforms}let Be=X.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Be.clippingPlanes=te.uniform;if(Bu(w,Se),X.needsLights=Tm(w),X.lightsStateVersion=Ne,X.needsLights)Be.ambientLightColor.value=Y.state.ambient,Be.sunLights.value=Y.state.sun,Be.sunLightShadows.value=Y.state.sunShadow,Be.directionalLights.value=Y.state.directional,Be.directionalLightShadows.value=Y.state.directionalShadow,Be.spotLights.value=Y.state.spot,Be.spotLightShadows.value=Y.state.spotShadow,Be.rectAreaLights.value=Y.state.rectArea,Be.ltc_1.value=Y.state.rectAreaLTC1,Be.ltc_2.value=Y.state.rectAreaLTC2,Be.pointLights.value=Y.state.point,Be.pointLightShadows.value=Y.state.pointShadow,Be.hemisphereLights.value=Y.state.hemi,Be.sunShadowMatrix.value=Y.state.sunShadowMatrix,Be.sunShadowCascade.value=Y.state.sunShadowCascade,Be.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Be.spotLightMatrix.value=Y.state.spotLightMatrix,Be.spotLightMap.value=Y.state.spotLightMap,Be.pointShadowMatrix.value=Y.state.pointShadowMatrix;return X.numLightProbeGrids=Fu(S.state.lightProbeGridArray),X.currentProgram=mt,X.uniformsList=null,mt}function bm(w,O,K,X,Y){let Me=Oe.get(w),Ne=Me.currentProgram.id+","+X+","+Y,Se=Me.programVariants.get(Ne);if(Se===void 0)Se=wr(w,O,K),Me.programVariants.set(Ne,Se);else Me.currentProgram=Se,Me.uniformsList=null,Me.outputColorSpace=X,Me.toneMapping=Y;return Se}function Ou(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=da.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function Bu(w,O){let K=Oe.get(w);K.outputColorSpace=O.outputColorSpace,K.batching=O.batching,K.batchingColor=O.batchingColor,K.instancing=O.instancing,K.instancingColor=O.instancingColor,K.instancingMorph=O.instancingMorph,K.skinning=O.skinning,K.morphTargets=O.morphTargets,K.morphNormals=O.morphNormals,K.morphColors=O.morphColors,K.morphTargetsCount=O.morphTargetsCount,K.numClippingPlanes=O.numClippingPlanes,K.numIntersection=O.numClipIntersection,K.vertexAlphas=O.vertexAlphas,K.vertexTangents=O.vertexTangents,K.toneMapping=O.toneMapping}function Em(w,O,K,X,Y){if(O.isScene!==!0)O=nt;Ge.resetTextureUnits();let Me=O.fog,Ne=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?O.environment:null,Se=H===null?A.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:gt.workingColorSpace,Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,We=zt.get(X.envMap||Ne,Re),Je=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,mt=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!K.morphAttributes.position,ht=!!K.morphAttributes.normal,Ht=!!K.morphAttributes.color,Lt=hi;if(X.toneMapped){if(H===null||H.isXRRenderTarget===!0)Lt=A.toneMapping}let Ct=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,cn=Ct!==void 0?Ct.length:0,Ue=Oe.get(X),xn=S.state.lights;if(se===!0){if(le===!0||w!==B){let Dt=w===B&&X.id===ee;te.setState(X,w,Dt)}}let bt=!1,es=!1;if(X.version===Ue.__version){if(Ue.needsLights&&Ue.lightsStateVersion!==xn.state.version)bt=!0;else if(Y.isBatchedMesh&&Ue.batching===!1)bt=!0;else if(!Y.isBatchedMesh&&Ue.batching===!0)bt=!0;else if(Y.isBatchedMesh&&Ue.batchingColor===!0&&Y._colorsTexture===null)bt=!0;else if(Y.isBatchedMesh&&Ue.batchingColor===!1&&Y._colorsTexture!==null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancing===!1)bt=!0;else if(!Y.isInstancedMesh&&Ue.instancing===!0)bt=!0;else if(Y.isSkinnedMesh&&Ue.skinning===!1)bt=!0;else if(!Y.isSkinnedMesh&&Ue.skinning===!0)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingColor===!0&&Y.instanceColor===null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingColor===!1&&Y.instanceColor!==null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingMorph===!0&&Y.morphTexture===null)bt=!0;else if(Y.isInstancedMesh&&Ue.instancingMorph===!1&&Y.morphTexture!==null)bt=!0;else if(Ue.envMap!==We)bt=!0;else if(X.fog===!0&&Ue.fog!==Me)bt=!0;else if(Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==te.numPlanes||Ue.numIntersection!==te.numIntersection))bt=!0;else if(Ue.vertexAlphas!==Je)bt=!0;else if(Ue.vertexTangents!==mt)bt=!0;else if(Ue.morphTargets!==Be)bt=!0;else if(Ue.morphNormals!==ht)bt=!0;else if(Ue.morphColors!==Ht)bt=!0;else if(Ue.morphTargetsCount!==cn)bt=!0;else if(Ue.numLightProbeGrids!==Fu(S.state.lightProbeGridArray))bt=!0;else if(Ue.outputColorSpace!==Se||Ue.toneMapping!==Lt)es=!0}else bt=!0,Ue.__version=X.version;let hn=Ue.currentProgram;if(bt===!0||es===!0){if(hn=es===!0?bm(X,O,Y,Se,Lt):wr(X,O,Y),C&&X.isNodeMaterial)C.onUpdateProgram(X,hn,Ue)}let Ra=!1,Ui=!1,ts=!1,yt=hn.getUniforms(),tn=Ue.uniforms;if(ue.useProgram(hn.program))Ra=!0,Ui=!0,ts=!0;if(X.id!==ee)ee=X.id,Ui=!0;if(Ra||B!==w){if(ue.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();yt.setValue(U,"projectionMatrix",w.projectionMatrix),yt.setValue(U,"viewMatrix",w.matrixWorldInverse);let Zt=yt.map.cameraPosition;if(Zt!==void 0)Zt.setValue(U,De.setFromMatrixPosition(w.matrixWorld));if($e.logarithmicDepthBuffer)yt.setValue(U,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)yt.setValue(U,"isOrthographic",w.isOrthographicCamera===!0);if(B!==w)B=w,Ui=!0,ts=!0}if(Ue.needsLights){if(xn.state.sunShadowMap.length>0)yt.setValue(U,"sunShadowMap",xn.state.sunShadowMap,Ge);if(xn.state.directionalShadowMap.length>0)yt.setValue(U,"directionalShadowMap",xn.state.directionalShadowMap,Ge);if(xn.state.spotShadowMap.length>0)yt.setValue(U,"spotShadowMap",xn.state.spotShadowMap,Ge);if(xn.state.pointShadowMap.length>0)yt.setValue(U,"pointShadowMap",xn.state.pointShadowMap,Ge)}if(Y.isSkinnedMesh){yt.setOptional(U,Y,"bindMatrix"),yt.setOptional(U,Y,"bindMatrixInverse");let Dt=Y.skeleton;if(Dt){if(Dt.boneTexture===null)Dt.computeBoneTexture();yt.setValue(U,"boneTexture",Dt.boneTexture,Ge)}}if(Y.isBatchedMesh){if(yt.setOptional(U,Y,"batchingTexture"),yt.setValue(U,"batchingTexture",Y._matricesTexture,Ge),yt.setOptional(U,Y,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",Y._indirectTexture,Ge),yt.setOptional(U,Y,"batchingColorTexture"),Y._colorsTexture!==null)yt.setValue(U,"batchingColorTexture",Y._colorsTexture,Ge)}let Yn=K.morphAttributes;if(Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)ke.update(Y,K,hn);if(Ui||Ue.receiveShadow!==Y.receiveShadow)Ue.receiveShadow=Y.receiveShadow,yt.setValue(U,"receiveShadow",Y.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&O.environment!==null)tn.envMapIntensity.value=O.environmentIntensity;if(tn.dfgLUT!==void 0)tn.dfgLUT.value=Gy();if(Ui){if(yt.setValue(U,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights)wm(tn,ts);if(Me&&X.fog===!0)ae.refreshFogUniforms(tn,Me);if(ae.refreshMaterialUniforms(tn,X,Ie,Ce,S.state.transmissionRenderTarget[w.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Dt=M,Zt=0;for(let ri of S.state.lightProbeGridArray){if(ri.texture===null)continue;Dt.textures[Zt]=ri.texture,Dt.min[Zt]=ri.boundingBox.min,Dt.max[Zt]=ri.boundingBox.max,Dt.resolution[Zt]=ri.resolution,Dt.intensity[Zt]=ri.intensity,Zt++}for(let ri in Dt)Dt[ri].length=Zt;tn.probesSH.value=Dt.textures,tn.probesMin.value=Dt.min,tn.probesMax.value=Dt.max,tn.probesResolution.value=Dt.resolution,tn.probesIntensity.value=Dt.intensity}da.upload(U,Ou(Ue),tn,Ge)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)da.upload(U,Ou(Ue),tn,Ge),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)yt.setValue(U,"center",Y.center);if(yt.setValue(U,"modelViewMatrix",Y.modelViewMatrix),yt.setValue(U,"normalMatrix",Y.normalMatrix),yt.setValue(U,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Dt=X.uniformsGroups;for(let Zt=0,ri=Dt.length;Zt<ri;Zt++){let Hu=Dt[Zt];be.update(Hu,hn),be.bind(Hu,hn)}}return hn}function wm(w,O){w.ambientLightColor.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function Tm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(w,O,K){let X=Oe.get(w);if(X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;Oe.get(w.texture).__webglTexture=O,Oe.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let K=Oe.get(w);K.__webglFramebuffer=O,K.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,K=0){H=w,G=O,k=K;let X=null,Y=!1,Me=!1;if(w){let Se=Oe.get(w);if(Se.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(U.FRAMEBUFFER,Se.__webglFramebuffer),F.copy(w.viewport),J.copy(w.scissor),Z=w.scissorTest,ue.viewport(F),ue.scissor(J),ue.setScissorTest(Z),ee=-1;return}else if(Se.__webglFramebuffer===void 0)Ge.setupRenderTarget(w);else if(Se.__hasExternalTextures)Ge.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Je=w.depthTexture;if(Se.__boundDepthTexture!==Je){if(Je!==null&&Oe.has(Je)&&(w.width!==Je.image.width||w.height!==Je.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(w)}}let Re=w.texture;if(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)Me=!0;let We=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(We[O]))X=We[O][K];else X=We[O];Y=!0}else if(w.samples>0&&Ge.useMultisampledRTT(w)===!1)X=Oe.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(We))X=We[K];else X=We;F.copy(w.viewport),J.copy(w.scissor),Z=w.scissorTest}else F.copy(Ze).multiplyScalar(Ie).round(),J.copy(He).multiplyScalar(Ie).round(),Z=Q;if(K!==0)X=z;if(ue.bindFramebuffer(U.FRAMEBUFFER,X))ue.drawBuffers(w,X);if(ue.viewport(F),ue.scissor(J),ue.setScissorTest(Z),Y){let Se=Oe.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Se.__webglTexture,K)}else if(Me){let Se=O;for(let Re=0;Re<w.textures.length;Re++){let We=Oe.get(w.textures[Re]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Re,We.__webglTexture,K,Se)}}else if(w!==null&&K!==0){let Se=Oe.get(w.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Se.__webglTexture,K)}ee=-1};function zu(w){let O=Oe.get(w);if(O.__readFormat!==w.format||O.__readType!==w.type)O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=$e.textureFormatReadable(w.format),O.__typeReadable=$e.textureTypeReadable(w.type);return O}if(this.readRenderTargetPixels=function(w,O,K,X,Y,Me,Ne,Se=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0)Re=Re[Ne];if(Array.isArray(Re))Re=Re[0];if(Re){let We=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Re);try{let Je=w.textures[Se],{format:mt,type:Be}=Je;if(w.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Se);let ht=zu(Je);if(ht.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(O>=0&&O<=w.width-X&&(K>=0&&K<=w.height-Y))U.readPixels(O,K,X,Y,oe.convert(mt),oe.convert(Be),Me)}finally{ue.bindFramebuffer(U.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(w,O,K,X,Y,Me,Ne,Se=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ne!==void 0)Re=Re[Ne];if(Array.isArray(Re))Re=Re[0];if(Re)if(O>=0&&O<=w.width-X&&(K>=0&&K<=w.height-Y)){let We=ue.getBoundFramebuffer(U.READ_FRAMEBUFFER);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Re);let Je=w.textures[Se],{format:mt,type:Be}=Je;if(w.textures.length>1)U.readBuffer(U.COLOR_ATTACHMENT0+Se);let ht=zu(Je);if(ht.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.bufferData(U.PIXEL_PACK_BUFFER,Me.byteLength,U.STREAM_READ),U.readPixels(O,K,X,Y,oe.convert(mt),oe.convert(Be),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(U.READ_FRAMEBUFFER,We);let Lt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yf(U,Lt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ht),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Me),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ht),U.deleteSync(Lt),Me}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(w.image.width*X),Me=Math.floor(w.image.height*X),Ne=O!==null?O.x:0,Se=O!==null?O.y:0;Ge.setTexture2D(w,0),ue.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,K,0,0,Ne,Se,Y,Me),ue.unbindTexture()},this.copyTextureToTexture=function(w,O,K=null,X=null,Y=0,Me=0){let Ne,Se,Re,We,Je,mt,Be,ht,Ht,Lt=w.isCompressedTexture?w.mipmaps[Me]:w.image;if(K!==null)Ne=K.max.x-K.min.x,Se=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,We=K.min.x,Je=K.min.y,mt=K.isBox3?K.min.z:0;else{let yt=Math.pow(2,-Y);if(Ne=Math.floor(w.width*yt),Se=Math.floor(w.height*yt),w.isDataArrayTexture)Re=Lt.depth;else if(w.isData3DTexture)Re=Math.floor(Lt.depth*yt);else Re=1;We=0,Je=0,mt=0}if(X!==null)Be=X.x,ht=X.y,Ht=X.z;else Be=0,ht=0,Ht=0;let Ct=oe.convert(O.format),cn=oe.convert(O.type),Ue;if(O.isData3DTexture)Ge.setTexture3D(O,0),Ue=U.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)Ge.setTexture2DArray(O,0),Ue=U.TEXTURE_2D_ARRAY;else Ge.setTexture2D(O,0),Ue=U.TEXTURE_2D;ue.activeTexture(U.TEXTURE0),ue.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),ue.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ue.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);let xn=ue.getParameter(U.UNPACK_ROW_LENGTH),bt=ue.getParameter(U.UNPACK_IMAGE_HEIGHT),es=ue.getParameter(U.UNPACK_SKIP_PIXELS),hn=ue.getParameter(U.UNPACK_SKIP_ROWS),Ra=ue.getParameter(U.UNPACK_SKIP_IMAGES);ue.pixelStorei(U.UNPACK_ROW_LENGTH,Lt.width),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Lt.height),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,We),ue.pixelStorei(U.UNPACK_SKIP_ROWS,Je),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,mt);let Ui=w.isDataArrayTexture||w.isData3DTexture,ts=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let yt=Oe.get(w),tn=Oe.get(O),Yn=Oe.get(yt.__renderTarget),Dt=Oe.get(tn.__renderTarget);ue.bindFramebuffer(U.READ_FRAMEBUFFER,Yn.__webglFramebuffer),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Zt=0;Zt<Re;Zt++){if(Ui)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(w).__webglTexture,Y,mt+Zt),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Oe.get(O).__webglTexture,Me,Ht+Zt);U.blitFramebuffer(We,Je,We+Ne,Je+Se,Be,ht,Be+Ne,ht+Se,U.DEPTH_BUFFER_BIT,U.NEAREST)}ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Oe.has(w)){let yt=Oe.get(w),tn=Oe.get(O);ue.bindFramebuffer(U.READ_FRAMEBUFFER,P),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,I);for(let Yn=0;Yn<Re;Yn++){if(Ui)U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,yt.__webglTexture,Y,mt+Yn);else U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,yt.__webglTexture,Y);if(ts)U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,Me,Ht+Yn);else U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,Me);if(Y!==0)U.blitFramebuffer(We,Je,We+Ne,Je+Se,Be,ht,Be+Ne,ht+Se,U.COLOR_BUFFER_BIT,U.NEAREST);else if(ts)U.copyTexSubImage3D(Ue,Me,Be,ht,Ht+Yn,We,Je,Ne,Se);else U.copyTexSubImage2D(Ue,Me,Be,ht,We,Je,Ne,Se)}ue.bindFramebuffer(U.READ_FRAMEBUFFER,null),ue.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ts)if(w.isDataTexture||w.isData3DTexture)U.texSubImage3D(Ue,Me,Be,ht,Ht,Ne,Se,Re,Ct,cn,Lt.data);else if(O.isCompressedArrayTexture)U.compressedTexSubImage3D(Ue,Me,Be,ht,Ht,Lt.width,Lt.height,Re,Ct,Lt.data);else U.texSubImage3D(Ue,Me,Be,ht,Ht,Ne,Se,Re,Ct,cn,Lt);else if(w.isDataTexture)U.texSubImage2D(U.TEXTURE_2D,Me,Be,ht,Ne,Se,Ct,cn,Lt.data);else if(w.isCompressedTexture)U.compressedTexSubImage2D(U.TEXTURE_2D,Me,Be,ht,Lt.width,Lt.height,Ct,Lt.data);else U.texSubImage2D(U.TEXTURE_2D,Me,Be,ht,Ne,Se,Ct,cn,Lt);if(ue.pixelStorei(U.UNPACK_ROW_LENGTH,xn),ue.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt),ue.pixelStorei(U.UNPACK_SKIP_PIXELS,es),ue.pixelStorei(U.UNPACK_SKIP_ROWS,hn),ue.pixelStorei(U.UNPACK_SKIP_IMAGES,Ra),Me===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0)U.generateMipmap(Ue);ue.unbindTexture()},this.initRenderTarget=function(w){if(Oe.get(w).__webglFramebuffer===void 0)Ge.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Ge.setTextureCube(w,0);else if(w.isData3DTexture)Ge.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Ge.setTexture2DArray(w,0);else Ge.setTexture2D(w,0);ue.unbindTexture()},this.resetState=function(){G=0,k=0,H=null,ue.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return sh}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}}var fa=(e)=>()=>((e=e*16807%2147483647)-1)/1073741823-1;function Jo(e,t,n){let i=e.sampleRate,s=Math.round(t*i),r=e.createBuffer(1,s,i),a=r.getChannelData(0);n((c,h,d)=>{for(let u=0,f=Math.round(c*i);u<h*i;u++,f++)a[f%s]+=d(u/i)});let o=0;for(let c of a)o+=c*c;let l=0.2/Math.sqrt(o/s);for(let c=0;c<s;c++)a[c]=Math.tanh(a[c]*l*1.4)/1.4;return r}var qi=(e,t,n)=>Math.sin(6.2832*t*e)*Math.exp(-e/n);function ky(e){let t=e.sampleRate,n=t*5,i=t,s=new Float32Array(n+i),r=fa(99),a=0,o=0;for(let h=0;h<s.length;h++)a=a*0.985+r()*0.1,s[h]=a;let l=e.createBuffer(1,n,t),c=l.getChannelData(0);for(let h=0;h<n;h++){let d=h/i;c[h]=d<1?s[h]*Math.sqrt(d)+s[n+h]*Math.sqrt(1-d):s[h],o=Math.max(o,Math.abs(c[h]))}for(let h=0;h<n;h++)c[h]/=o;return l}var Wy={car:(e)=>Jo(e,1.44,(t)=>{let n=fa(7),i=[1,0.9,1.08,0.94,1.03,0.86];for(let s=0;s<144;s++){let r=i[s%6]*(1+n()*0.05),a=s%2;t(s/100+n()*0.00012,0.05,(o)=>r*Math.min(1,o*900)*(0.6*qi(o,a?98:104,0.012)+0.85*qi(o,a?215:188,0.008)+0.7*qi(o,a?440:385,0.0045)+0.22*qi(o,910,0.0025)+0.1*n()*Math.exp(-o/0.004)))}}),tractor:(e)=>Jo(e,1.7777777777777777,(t)=>{let n=fa(21);for(let i=0;i<16;i++){let s=(i%2?0.74:1)*(1+n()*0.07),r=i/9+(i%2?0.006:0),a=0;t(r,0.24,(o)=>s*Math.min(1,o*500)*(0.8*Math.sin(6.2832*(56*o+0.9*(1-Math.exp(-o/0.018))))*Math.exp(-o/0.045)+0.6*qi(o,138,0.03)+0.3*qi(o,265,0.016))),t(r+0.004,0.16,(o)=>(a+=(n()-a)*0.12,s*2.6*a*Math.min(1,o*160)*Math.exp(-o/0.036)));for(let[o,l]of[[0.034,0.1],[0.075,0.06]])t(r+o+n()*0.001,0.02,(c)=>l*(qi(c,1450,0.003)+0.7*qi(c,2300,0.002)))}})},Vy={car:(e)=>Jo(e,2,(t)=>{let n=fa(5),i=0,s=0,r=0,a=0,o=(u)=>{let f=6.2832*u/e.sampleRate;return[1.993*Math.cos(f),-0.9930122500000002]},[l,c]=o(640),[h,d]=o(890);t(0,2,(u)=>{let f=n(),p=l*i+c*s+f,_=h*r+d*a+f;return s=i,i=p,a=r,r=_,(p+0.6*_)*(0.75+0.25*Math.sin(u*6.2832*3))*Math.min(1,u*12,(2-u)*12)})}),tractor:(e)=>Jo(e,2,(t)=>{let n=fa(6),i=0;t(0,2,(s)=>(i+=(n()-i)*0.07,i*(0.55+0.45*Math.max(0,Math.sin(s*6.2832*11)))*Math.min(1,s*12,(2-s)*12)))})},$o=[10,18,27,36,53],Xy={car:{motor:0.52,roll:0.6,slide:0.13,tone:620,road:190,lag:0.13},tractor:{motor:0.72,roll:0.5,slide:0.36,tone:900,road:150,lag:0.4}},Wh=new WeakMap;function Vh(e,t,n){if(!Wh.has(e))Wh.set(e,{});return Wh.get(e)[t]??=n(e)}class Xh{constructor(e,t,n,{bright:i=1,detune:s=0}={}){Object.assign(this,{ctx:e,kind:n,bright:i,detune:s,gear:0,set:Xy[n]});let r=(a,o)=>{let l=e.createBufferSource(),c=e.createGain(),h=t;if(i>1)h=e.createBiquadFilter(),h.type="highpass",h.frequency.value=170,h.connect(t);l.buffer=a,l.loop=!0,c.gain.value=0;let d=l,u=null;if(o)u=e.createBiquadFilter(),u.type="lowpass",u.Q.value=0.4,u.frequency.value=o,l.connect(u),d=u;return d.connect(c).connect(h),l.start(0,Math.random()*a.duration),{s:l,f:u,g:c}};this.motor=r(Vh(e,n,Wy[n]),this.set.tone*i),this.road=r(Vh(e,"road",ky),this.set.road*i),this.slide=r(Vh(e,n+"slide",Vy[n])),this.road.s.playbackRate.value=1+s}drive(e,{boost:t=!1,air:n=!1,drift:i=!1,volume:s=1}={}){let{ctx:r,set:a,motor:o,road:l,slide:c,bright:h}=this,d=r.currentTime,u=Math.min(1.35,e/38),f=(m,g,v)=>m.setTargetAtTime(g,d,v),p,_=0.72+u*0.28;if(this.kind==="car"){let m=this.gear;while(this.gear<$o.length-1&&e>$o[this.gear]*0.98)this.gear++;while(this.gear&&e<$o[this.gear-1]*0.8)this.gear--;if(p=0.56+0.92*Math.min(1,e/$o[this.gear]),this.gear>m&&s)o.g.gain.cancelScheduledValues(d),o.g.gain.setTargetAtTime(a.motor*s*0.3,d,0.025),this.hold=d+0.11}else p=0.78+u*0.62;if(p+=(t?0.16:0)+(n?0.14:0),t)_*=1.25;if(f(o.s.playbackRate,p*(1+this.detune),a.lag),f(o.f.frequency,a.tone*h*(0.8+u*1.1)*(t?1.5:1),0.15),!(this.hold>d))f(o.g.gain,a.motor*_*s,s?0.09:0.25);f(l.f.frequency,a.road*h*(0.7+u*1.1)*(t?1.5:1),0.3),f(l.g.gain,a.roll*(0.12+u*0.55)*(n?0.3:1)*s,n?0.08:0.25),f(c.g.gain,i&&!n?a.slide*s*Math.min(1,u):0,i?0.12:0.07)}stop(){this.drive(0,{volume:0});for(let e of[this.motor,this.road,this.slide])e.s.stop(this.ctx.currentTime+0.9)}}function Mp(e,t,n,i){let s=e==="tractor";switch(t){case"boost":if(s){n(58,104,0.7,"sawtooth",0.16),n(116,208,0.6,"triangle",0.14);for(let r=0;r<5;r++)i(420,200,0.1,0.5-r*0.06,r*0.075)}else{i(500,2600,0.5,0.36),n(420,1250,0.45,"sine",0.07),n(110,260,0.4,"sawtooth",0.1);for(let r of[0.5,0.6])i(900,240,0.07,0.5,r),n(170,70,0.07,"triangle",0.25,r)}return!0;case"bump":if(s)n(105,48,0.2,"sine",0.55),i(300,140,0.16,0.45),n(640,560,0.09,"triangle",0.07,0.02);else i(700,260,0.1,0.4),n(210,95,0.09,"sine",0.3);return!0;case"land":if(s)n(92,36,0.28,"sine",0.6),n(80,38,0.2,"sine",0.3,0.16),i(1500,700,0.12,0.1,0.03);else n(150,55,0.15,"sine",0.45),i(1100,500,0.08,0.16);return!0}return!1}var qy=[[0,3,5,7,10],[0,2,3,7,8],[0,2,4,7,9]],Yy=[[45,41,48,43],[40,43,38,36],[43,47,40,45]],Zy=[262,294,330,392,440],gi=(e)=>440*2**((e-69)/12);class qh{constructor(){this.muted=!1,this.engines=new Map,this.step=0,this.mode=0,this.intense=!1}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:0.5;let n=t.createDynamicsCompressor();this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0.32,this.music.connect(this.master);let i=t.createBuffer(1,t.sampleRate,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=i,this.nextAt=t.currentTime+0.1,setInterval(()=>this.sequence(),60)}toggle(){if(this.muted=!this.muted,this.start(),this.master)this.master.gain.value=this.muted?0:0.5;return this.muted}tone(e,t,n,i="square",s=0.2,r=this.ctx?.currentTime,a=this.master){if(!this.ctx)return;let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(e,r),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+n),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(0.0008,r+n),o.connect(l).connect(a),o.start(r),o.stop(r+n+0.02)}hiss(e,t,n,i=this.ctx?.currentTime,s="bandpass",r=this.master){if(!this.ctx)return;let a=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.buffer=this.noise,o.type=s,o.frequency.value=e,l.gain.setValueAtTime(n,i),l.gain.exponentialRampToValueAtTime(0.0008,i+t),a.connect(o).connect(l).connect(r),a.start(i,Math.random()*0.5,t+0.02)}moo(e=0.5){let t=this.ctx,n=t.currentTime,i=1.1+Math.random()*0.7,s=95+Math.random()*45,r=t.createOscillator(),a=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(s*0.85,n),r.frequency.linearRampToValueAtTime(s*1.2,n+i*0.35),r.frequency.linearRampToValueAtTime(s*0.8,n+i),a.gain.setValueAtTime(0.001,n),a.gain.linearRampToValueAtTime(e,n+0.2),a.gain.setValueAtTime(e,n+i*0.6),a.gain.linearRampToValueAtTime(0.001,n+i);for(let[o,l,c]of[[260,620,4],[700,1050,7]]){let h=t.createBiquadFilter();h.type="bandpass",h.Q.value=c,h.frequency.setValueAtTime(o,n),h.frequency.linearRampToValueAtTime(l,n+i*0.5),r.connect(h).connect(a)}a.connect(this.master),r.start(n),r.stop(n+i+0.02)}sequence(){let e=this.ctx;if(e.state!=="running"){this.nextAt=e.currentTime+0.1;return}if(this.farm&&!this.muted&&e.currentTime>(this.mooAt??=e.currentTime+2))this.moo(0.35+Math.random()*0.3),this.mooAt=e.currentTime+4+Math.random()*8;let t=60/(this.intense?138:104)/4;while(this.nextAt<e.currentTime+0.2){let n=this.step++,i=this.nextAt,s=Math.floor(n/16),r=this.music,a=Yy[this.mode][s%4],o=qy[this.mode];if(n%4===0)this.tone(150,42,0.16,"sine",this.intense?0.9:0.4,i,r);if(n%8===4&&this.intense)this.hiss(1800,0.14,0.4,i,"bandpass",r);if(n%2)this.hiss(8000,0.04,0.14,i,"highpass",r);if([0,3,6,8,11,14].includes(n%16))this.tone(gi(a-12),gi(a-12),t*1.7,"sawtooth",0.24,i,r);let l=[0,2,4,1,3,5,2,4][(n+s*3)%8];if(n%16<12||s%2)this.tone(gi(a+12+o[l%5]+(l>4?12:0)),gi(a+12+o[l%5]),t*1.4,"triangle",0.28,i,r);this.nextAt+=t}}get running(){return this.ctx?.state==="running"}engine(e,t,{kind:n,active:i,count:s,...r}){if(!this.running)return;let a=this.engines.get(e);if(a&&a.kind!==n)this.stopEngine(e),a=null;if(!a){if(!i)return;a=new Xh(this.ctx,this.master,n,{detune:(this.engines.size%5-1)*0.035}),this.engines.set(e,a)}a.drive(t,{...r,volume:i?1/Math.sqrt(s):0})}stopEngine(e){this.engines.get(e)?.stop(),this.engines.delete(e)}event(e,t="car"){if(!this.ctx)return;let n=this.ctx.currentTime;if(Mp(t,e.t,(i,s,r,a,o,l=0)=>this.tone(i,s,r,a,o,n+l),(i,s,r,a,o=0)=>this.hiss((i+s)/2,r,a,n+o)))return;switch(e.t){case"spark":{let i=Zy[e.v-1]??440;this.tone(i,i,0.22,"sine",0.24),this.tone(i*1.5,i*1.5,0.12,"sine",0.07);break}case"item":[0,4,9].forEach((i,s)=>this.tone(gi(72+i),gi(74+i),0.12,"square",0.1,n+s*0.05));break;case"hit":this.hiss(400,0.5,0.6),this.tone(500,60,0.6,"square",0.18);break;case"block":this.tone(1300,500,0.3,"sine",0.3);break;case"wave":this.tone(90,420,0.5,"sine",0.5),this.hiss(600,0.5,0.4);break;case"hook":this.tone(1500,260,0.3,"sawtooth",0.14);break;case"fall":this.tone(620,70,1.1,"triangle",0.28);break;case"trick":this.tone(500,1500,0.25,"triangle",0.22);break;case"shot":this.tone(1000,130,0.22,"square",0.13),this.hiss(1800,0.2,0.35);break;case"oil":this.tone(360,80,0.3,"sine",0.35),this.tone(260,60,0.3,"sine",0.3,n+0.13);break;case"trap":this.tone(320,160,0.2,"square",0.12);break;case"lap":[0,7,12].forEach((i,s)=>this.tone(gi(69+i),gi(69+i),0.2,"triangle",0.25,n+s*0.1));break;case"finish":[0,4,7,12,16].forEach((i,s)=>this.tone(gi(64+i),gi(64+i),0.35,"square",0.13,n+s*0.11));break;case"count":this.tone(e.v?440:880,e.v?440:880,e.v?0.2:0.6,"square",0.2);break}}}var Vt=512,Yh=32;function $y(){let e=4711,t=new Float32Array(65536).map(()=>((e=e*16807%2147483647)-1)/2147483646),n=(d,u)=>{let f=new Float32Array(Vt*Vt),p=Vt/d,_=(g,v)=>t[v%d*251+g%d+u&65535],m=Float32Array.from({length:p},(g,v)=>{let M=v/p;return M*M*(3-2*M)});for(let g=0;g<d;g++)for(let v=0;v<d;v++){let M=_(v,g),E=_(v+1,g),S=_(v,g+1),T=_(v+1,g+1);for(let x=0;x<p;x++)for(let y=0,A=(g*p+x)*Vt+v*p;y<p;y++,A++){let N=M+(E-M)*m[y],C=S+(T-S)*m[y];f[A]=N+(C-N)*m[x]}}return f},[i,s,r,a]=[1,2,4,8].map((d,u)=>n(Yh*d,u*7919)),o=i.map((d,u)=>d*0.5+s[u]*0.25+r[u]*0.125+a[u]*0.0625+0.03),l=new Uint8Array(Vt*Vt*4),c=Vt/Yh/2;for(let d=0,u=0,f=0;d<Vt;d++)for(let p=0;p<Vt;p++,u+=4,f++){let _=o[d*Vt+(p+1)%Vt]-o[d*Vt+(p+Vt-1)%Vt],m=o[(d+1)%Vt*Vt+p]-o[(d+Vt-1)%Vt*Vt+p];l[u]=i[f]*255,l[u+1]=o[f]*255,l[u+2]=Math.max(0,Math.min(255,127.5+_*c*63)),l[u+3]=Math.max(0,Math.min(255,127.5+m*c*63))}let h=new Wi(l,Vt,Vt,ei);return h.wrapS=h.wrapT=ho,h.magFilter=wn,h.minFilter=ui,h.generateMipmaps=!0,h.needsUpdate=!0,h}var Ln={value:$y()},Es=`
  uniform sampler2D grain;
  vec4 grainAt(vec2 p){ return texture2D(grain, p / ${Yh}.); }
  float noise(vec2 p){ return grainAt(p).r; }
  float fbm(vec2 p){ return grainAt(p).g; }
  vec3 relief(vec4 g, float power){ return vec3(.5 - g.b, 0., .5 - g.a) * power; }
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
`,Qt=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Ci={skyLow:{value:new pe},skyMid:{value:new pe},skyGround:{value:new pe}},Ko=`
  uniform vec3 skyLow, skyMid, skyGround;
  vec3 skyAt(vec3 d){ return mix(skyGround, mix(skyLow, skyMid, smoothstep(.02, .45, d.y)), smoothstep(-.06, .05, d.y)); }
`;Ke.colorspace_pars_fragment=Ke.colorspace_pars_fragment.replace(/(vec4 sRGBTransferOETF\(.*?\{)[^}]*\}/s,"$1 return vec4(sqrt(max(value.rgb, 0.)), value.a); }");Ke.tonemapping_pars_fragment=Ke.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",`
  vec3 CustomToneMapping(vec3 c){
    c = max(c, 0.) * toneMappingExposure; float top = max(c.r, max(c.g, c.b));
    c = mix(c, vec3(top), .2 * top * top / (top * top + 9.)); // sehr Helles wird weißlich statt grell
    return clamp(c * (2.514 * c + .0054) / (c * (2.43 * c + .538) + .0922), 0., 1.);
  }`);Ke.opaque_fragment+=`
  #ifdef USE_FOG
    vec3 haze = fogColor;
    #ifdef TONE_MAPPING
      haze *= haze * (haze * .305306 + .682171) + .012523; // kommt hier schon als Bildschirmfarbe an
    #endif
    #if (defined(LAMBERT) || defined(PHONG) || defined(STANDARD)) && NUM_DIR_LIGHTS > 0
      float toSun = max(-dot(geometryViewDir, directionalLights[0].direction), 0.);
      haze *= 1. + toSun * toSun * toSun * .55;
    #endif
    gl_FragColor.rgb = mix(gl_FragColor.rgb, haze, 1. - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth));
  #endif`;Ke.fog_fragment="";var Zh=new WeakMap,$h=new WeakMap;function Jy(e){let t=Zh.get(e);if(t)return t;let n=e.clearcoat>0||e.metalness>=0.6,i={color:e.color.clone().multiplyScalar(1-e.metalness*0.45),emissive:e.emissive,emissiveIntensity:e.emissiveIntensity,map:e.map,vertexColors:e.vertexColors,flatShading:e.flatShading,side:e.side,transparent:e.transparent,opacity:e.opacity,depthWrite:e.depthWrite,blending:e.blending,fog:e.fog};if(t=n?new Oo({...i,specular:"#8a8a8a",shininess:60}):new Bo(i),Object.hasOwn(e,"onBeforeCompile"))t.onBeforeCompile=e.onBeforeCompile,t.defines={LITE:1};return Zh.set(e,t),$h.set(t,e),t}var Ky=(e)=>e.userData.simple||e.roughness>=0.8&&e.metalness<0.3;function Sp(e,t){e.traverse((n)=>{let i=$h.get(n.material)??n.material;if(i?.isMeshStandardMaterial)n.material=t>1||t&&Ky(i)?Jy(i):i})}function bp(e){for(let t of[e,Zh.get(e),$h.get(e)])t?.map?.dispose(),t?.dispose()}var Jh=3500,pr=14,Ii=26,Kh=12;class jh{constructor(e){this.data=new rr(new Float32Array(Jh*pr),pr).setUsage(bo),this.next=this.fresh=0,this.limit=Jh,this.time=0;let t=new dt;[["position",3],["aVel",3],["aColor",4],["aLife",4]].reduce((n,[i,s])=>(t.setAttribute(i,new Hi(this.data,s,n)),n+s),0),this.points=new ar(t,new wt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,uniforms:{scale:{value:600},time:{value:0},grain:Ln,skyLow:Ci.skyLow},vertexShader:`attribute vec3 aVel; attribute vec4 aColor, aLife; varying vec4 c; varying float fade; varying vec2 cell; uniform float scale, time; uniform vec3 skyLow;
        void main(){
          float t = time - aLife.x; fade = 1. - t / aLife.y; c = aColor;
          if (fade <= 0. || t < 0.) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
          float slow = aColor.a > 0. ? (1. - exp(-2.2 * t)) / 2.2 : t; // Staub und Rauch bremst die Luft
          vec4 m = modelViewMatrix * vec4(position + aVel * slow - vec3(0., .5 * aLife.z * t * t, 0.), 1.);
          float size = aLife.w * (aColor.a > 0. ? 1. + 2.2 * (1. - fade) : .4 + .6 * fade);
          fade *= aColor.a > 0. ? smoothstep(2., 7.5, -m.z) : smoothstep(1., 3.5, -m.z);
          if (aColor.a > 0.) c.rgb *= min(.22 + skyLow * .85, vec3(1.)); // Staub hat die Farbe des Himmelslichts
          cell = fract(aLife.x * vec2(7.31, 3.17));
          gl_Position = projectionMatrix * m; gl_PointSize = min(size * scale / max(-m.z, .5), 160.); }`,fragmentShader:`varying vec4 c; varying float fade; varying vec2 cell; uniform sampler2D grain;
        void main(){ float d = length(gl_PointCoord - .5) * 2., a = smoothstep(1., 0., d), solid = step(.001, c.a);
          gl_FragColor = vec4(c.rgb * mix((a * a + smoothstep(.35, 0., d)) * fade, 1., solid), 1.);${Qt}
          a *= c.a * min(1., fade * 1.4) * smoothstep(.12, .62, texture2D(grain, cell + gl_PointCoord * .16).g + a * .25); gl_FragColor = vec4(gl_FragColor.rgb * mix(1., a, solid), a); }`})),this.points.frustumCulled=!1,this.scene=e,e.add(this.points),this.rings=[],this.beams=new Map,this.trails=new Map,this.tmp=new pe,this.beam("warm",new D,new D(0,0,1),-1),this.beams.get("warm").visible=!1}setLimit(e){this.limit=Math.min(Jh,e),this.next=this.fresh=0,this.data.array.fill(0),this.data.needsUpdate=!0,this.points.geometry.setDrawRange(0,this.limit)}emit(e,t,n,i,s,r,a,o,l,c=0,h=0){let d=this.data.array,u=this.tmp.set(a),f=h?1:1.6,p=this.next*pr;d[p++]=e,d[p++]=t,d[p++]=n,d[p++]=i,d[p++]=s,d[p++]=r,d[p++]=u.r*f,d[p++]=u.g*f,d[p++]=u.b*f,d[p++]=h,d[p++]=this.time,d[p++]=o,d[p++]=c,d[p]=l,this.next=(this.next+1)%this.limit,this.fresh++}burst(e,t,n,i,{life:s=0.7,size:r=0.5,gravity:a=9,up:o=0.6,solid:l=0}={}){for(let c=0;c<n;c++){let h=Math.random()*6.283,d=Math.random()*2-1,u=Math.sqrt(1-d*d),f=i*(0.4+Math.random()*0.6);this.emit(e.x,e.y+0.6,e.z,Math.cos(h)*u*f,(d*0.5+o)*f,Math.sin(h)*u*f,t,s*(0.5+Math.random()*0.5),r,a,l)}}shockwave(e,t,n=22){let i=new tt(new la(0.82,1,64).rotateX(-Math.PI/2),new Gt({color:new pe(t).multiplyScalar(2.5),transparent:!0,blending:En,depthWrite:!1,side:_t}));i.position.set(e.x,e.y+0.8,e.z),this.scene.add(i),this.rings.push({m:i,t:0,radius:n})}beam(e,t,n,i){let s=this.beams.get(e);if(!s){let a=new qe(1,1,1,6,1,!0).rotateX(Math.PI/2);s=new tt(a,new Gt({color:new pe("#7df9ff").multiplyScalar(2.6),transparent:!0,opacity:0.8,blending:En,depthWrite:!1})),this.beams.set(e,s),this.scene.add(s)}s.position.copy(t).add(n).multiplyScalar(0.5),s.lookAt(n);let r=0.08+Math.sin(i*40)*0.03;s.scale.set(r,r,t.distanceTo(n)),s.userData.seen=i}trail(e,t,n,i){if(!this.ribbon){let c=new dt,h=[];for(let d of["position","color"])c.setAttribute(d,new Bt(new Float32Array(Kh*Ii*4*3),3).setUsage(bo));for(let d=0;d<Kh*2;d++)for(let u=0;u<Ii-1;u++){let f=(d*Ii+u)*2;h.push(f,f+1,f+2,f+1,f+3,f+2)}c.setIndex(h),this.ribbon=new tt(c,new Gt({vertexColors:!0,transparent:!0,blending:En,depthWrite:!1,side:_t})),this.ribbon.frustumCulled=!1,this.scene.add(this.ribbon),this.free=Array.from({length:Kh},(d,u)=>u)}let s=this.trails.get(e);if(!s){if(!this.free.length)return;s={slot:this.free.shift(),hist:[[],[]],live:!1},this.trails.set(e,s)}let r=s.live,a=this.ribbon.geometry.attributes.position,o=this.ribbon.geometry.attributes.color,l=this.tmp.set(n);if(t.forEach((c,h)=>{let d=s.hist[h];if(d[0]&&Math.hypot(d[0].x-c.x,d[0].z-c.z)>12)d.length=0;let u=d.length>=Ii?d.pop():{};u.x=c.x,u.y=c.y,u.z=c.z,u.a=i,d.unshift(u)}),s.live=s.hist.some((c)=>c.some((h)=>h.a>0)),!s.live&&!r)return;s.hist.forEach((c,h)=>{for(let d=0;d<Ii;d++){let u=c[Math.min(d,c.length-1)],f=((s.slot*2+h)*Ii+d)*2,p=s.live?0.065*(1-d/Ii):0,_=d<c.length?u.a*(1-d/Ii)**2:0;a.setXYZ(f,u.x,u.y+p,u.z),a.setXYZ(f+1,u.x,u.y-p,u.z),o.setXYZ(f,l.r*_,l.g*_,l.b*_),o.setXYZ(f+1,l.r*_,l.g*_,l.b*_)}}),a.needsUpdate=o.needsUpdate=!0}dropTrail(e){let t=this.trails.get(e);if(!t)return;let n=Ii*4*3,{position:i,color:s}=this.ribbon.geometry.attributes;for(let r of[i,s])r.array.fill(0,t.slot*n,(t.slot+1)*n),r.needsUpdate=!0;this.free.push(t.slot),this.trails.delete(e)}update(e,t){if(this.time+=e,this.points.material.uniforms.time.value=this.time,this.fresh){let n=Math.min(this.fresh,this.limit),i=(this.next-n+this.limit)%this.limit,s=Math.min(n,this.limit-i);if(this.data.addUpdateRange(i*pr,s*pr),s<n)this.data.addUpdateRange(0,(n-s)*pr);this.data.needsUpdate=!0,this.fresh=0}if(this.rings=this.rings.filter((n)=>{if(n.t+=e/0.55,n.t>=1)return this.scene.remove(n.m),n.m.geometry.dispose(),n.m.material.dispose(),!1;return n.m.scale.setScalar(1+n.radius*(1-(1-n.t)**2)),n.m.material.opacity=1-n.t,!0}),this.ribbon)this.ribbon.visible=[...this.trails.values()].some((n)=>n.live);for(let n of this.beams.values())n.visible=n.userData.seen===t}}var Yi=(e)=>`<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${e}</svg>`,Ep={turbo:Yi('<path d="M24 4c8 7 10 16 7 25H17C14 20 16 11 24 4Z" fill="#ff7a3d" stroke="#ffd9c2"/><circle cx="24" cy="18" r="4" fill="#fff"/><path d="M18 35l-3 9M24 35v9M30 35l3 9" stroke="#ffd166"/>'),bolzen:Yi('<path d="M24 4c6 5 8 11 8 18v8H16v-8c0-7 2-13 8-18Z" fill="#ffd166" stroke="#fff3cf"/><path d="M18 37v5M24 37v8M30 37v5" stroke="#ff7a3d"/>'),dreier:Yi('<path d="M24 5c4 4 5 8 5 13v7H19v-7c0-5 1-9 5-13Z" fill="#ffd166" stroke="#fff3cf"/><path d="M9 14c3 3 4 6 4 10v5H5v-5c0-4 1-7 4-10ZM39 14c3 3 4 6 4 10v5h-8v-5c0-4 1-7 4-10Z" fill="#ff7a3d" stroke="#ffd9c2"/><path d="M24 32v10M9 36v6M39 36v6" stroke="#ff7a3d"/>'),oel:Yi('<path d="M24 5c6 8 9 12 9 17a9 9 0 0 1-18 0c0-5 3-9 9-17Z" fill="#2b2440" stroke="#b79cff"/><path d="M6 39c4-5 32-5 36 0-4 5-32 5-36 0Z" fill="#2b2440" stroke="#5eead4"/>'),falle:Yi('<circle cx="24" cy="24" r="8" fill="#ff3d6e"/><path d="M24 5a19 19 0 0 1 17 11M43 28a19 19 0 0 1-13 14M20 43A19 19 0 0 1 6 29M8 14a19 19 0 0 1 8-7" stroke="#ff8fab"/>'),haken:Yi('<path d="M6 42 25 23" stroke="#7df9ff"/><path d="M22 14c8-7 18-3 19 6M34 26c-7 8-1 16-1 16M22 14l12 12" stroke="#d6fdff"/>'),welle:Yi('<circle cx="24" cy="24" r="4" fill="#c4b5fd"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18" stroke="#c4b5fd"/><path d="M8 8a23 23 0 0 0 0 32M40 8a23 23 0 0 1 0 32" stroke="#8b5cf6"/>'),schild:Yi('<path d="M24 4 41 11v12c0 11-8 18-17 21C15 41 7 34 7 23V11Z" fill="#35f0a055" stroke="#8ff7cf"/><path d="m16 24 6 6 11-12" stroke="#fff"/>')},wp={turbo:"Turbo",bolzen:"Funkenbolzen",dreier:"Dreierbolzen",oel:"Ölfleck",falle:"Magnetfalle",haken:"Greifhaken",welle:"Schallwelle",schild:"Schild"};function Zi(e){return Math.atan2(Math.sin(e),Math.cos(e))}function jy(e,t,n,i,s){return 0.5*(2*t+(n-e)*s+(2*e-5*t+4*n-i)*s*s+(3*t-e-3*n+i)*s*s*s)}function pa(e,t,n){let i=e.length,s=e;for(let r=0;r<t;r++)s=s.map((a,o)=>{let l=0;for(let c=-n;c<=n;c++)l+=s[(o+c+i)%i];return l/(n*2+1)});return s}function Qy(e){let t=e.points,n=[];for(let m=0;m<t.length;m++){let[g,v,M,E]=[-1,0,1,2].map((S)=>t[(m+S+t.length)%t.length]);for(let S=0;S<60;S++){let T=S/60;n.push([0,1,2].map((x)=>jy(g[x],v[x],M[x],E[x],T)))}}let i=[0];for(let m=0;m<n.length;m++){let g=n[m],v=n[(m+1)%n.length];i.push(i[m]+Math.hypot(v[0]-g[0],v[2]-g[2]))}let s=i[n.length],r=Math.round(s/3),a=[],o=[],l=[];for(let m=0,g=0;m<r;m++){let v=m/r*s;while(i[g+1]<v)g++;let M=(v-i[g])/(i[g+1]-i[g]),E=n[g],S=n[(g+1)%n.length];a.push(E[0]+(S[0]-E[0])*M),o.push(E[1]+(S[1]-E[1])*M),l.push(E[2]+(S[2]-E[2])*M)}a=pa(a,3,3),o=pa(o,3,5),l=pa(l,3,3);let c=0;for(let m=0;m<r;m++)c+=Math.hypot(a[(m+1)%r]-a[m],l[(m+1)%r]-l[m]);let h=c/r,d=a.map((m,g)=>{let v=(g-1+r)%r,M=(g+1)%r;return Math.atan2(a[M]-a[v],l[M]-l[v])}),u=pa(d.map((m,g)=>Zi(d[(g+1)%r]-d[(g-1+r)%r])/(2*h)),1,2),f=pa(u.map((m)=>Math.max(-0.3,Math.min(0.3,m*9))),2,4),p=(m,g)=>m.map((v)=>Number(v.toFixed(g))),_=e.jumps.map(({at:m,gap:g})=>[m*c,m*c+g]);return{id:e.id,name:e.name,theme:e.theme,length:c,step:h,halfWidth:e.halfWidth,edge:e.halfWidth+3,x:p(a,3),y:p(o,3),z:p(l,3),h:p(d,5),k:p(u,5),bank:p(f,4),gaps:_,open:e.open.map(([m,g])=>[m*c,g*c]),pads:[...e.jumps.map(({at:m})=>({kind:"jump",s:m*c-5,d:0,w:e.halfWidth+3})),...e.boosts.map(({at:m,d:g})=>({kind:"boost",s:m*c,d:g,w:2.6}))],sparks:e.sparks.flatMap(({at:m,d:g,n:v,dd:M=0})=>Array.from({length:v},(E,S)=>({s:(m*c+S*6)%c,d:g+M*S})))}}function jo(e,t){return e.find(([n,i])=>t>=n&&t<=i)}function vt(e,t,n=0){let i=e.x.length,s=(t%e.length+e.length)%e.length/e.step%i,r=Math.floor(s),a=(r+1)%i,o=s-r,l=(h)=>h[r]+(h[a]-h[r])*o,c=e.h[r]+Zi(e.h[a]-e.h[r])*o;return{x:l(e.x)-Math.cos(c)*n,y:l(e.y)+l(e.bank)*n,z:l(e.z)+Math.sin(c)*n,h:c,k:l(e.k),bank:l(e.bank),slope:(e.y[a]-e.y[r])/e.step}}var Qo=[{id:"daemmerinseln",name:"Dämmerinseln",theme:"daemmerung",halfWidth:9,points:[[0,0,0],[0,0,80],[2,3,160],[45,8,228],[118,12,232],[165,13,180],[165,11,105],[212,8,52],[285,6,45],[330,5,-15],[308,6,-92],[232,11,-125],[158,15,-112],[92,11,-158],[28,4,-172],[-4,0,-120],[0,0,-60]],jumps:[{at:0.345,gap:17},{at:0.695,gap:17}],open:[[0.325,0.38],[0.675,0.73]],boosts:[{at:0.09,d:4},{at:0.47,d:-4},{at:0.63,d:3},{at:0.93,d:0}],sparks:[{at:0.05,d:-5,n:5},{at:0.13,d:0,n:5,dd:1},{at:0.24,d:4,n:5},{at:0.39,d:-4,n:5,dd:2},{at:0.52,d:5,n:5},{at:0.58,d:-5,n:5},{at:0.79,d:0,n:5},{at:0.87,d:-4,n:5,dd:2}]},{id:"neonhafen",name:"Neonhafen",theme:"neon",halfWidth:9,points:[[0,0,0],[0,0,85],[32,0,160],[105,3,180],[165,9,138],[165,14,62],[105,16,18],[30,16,18],[-45,16,18],[-120,13,22],[-185,9,-20],[-190,5,-95],[-135,2,-150],[-60,0,-162],[-6,0,-120],[0,0,-60]],jumps:[{at:0.52,gap:18}],open:[[0.49,0.56]],boosts:[{at:0.05,d:-4},{at:0.2,d:4},{at:0.43,d:0},{at:0.8,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.13,d:-4,n:5,dd:2},{at:0.26,d:0,n:5},{at:0.36,d:5,n:5},{at:0.47,d:-5,n:5,dd:1},{at:0.65,d:4,n:5},{at:0.76,d:-5,n:5},{at:0.92,d:0,n:5}]},{id:"polarpass",name:"Polarlicht-Pass",theme:"polar",halfWidth:8.5,points:[[0,0,0],[0,4,85],[-38,12,155],[-115,22,168],[-172,29,118],[-240,31,92],[-305,27,128],[-372,19,98],[-378,11,18],[-315,8,-42],[-232,12,-38],[-172,11,-92],[-165,5,-170],[-92,1,-212],[-18,0,-175],[0,0,-90]],jumps:[{at:0.245,gap:17},{at:0.49,gap:16}],open:[[0.22,0.28],[0.465,0.53]],boosts:[{at:0.06,d:3},{at:0.18,d:-3},{at:0.42,d:3},{at:0.56,d:-4},{at:0.9,d:0}],sparks:[{at:0.03,d:-5,n:5},{at:0.12,d:0,n:5,dd:1},{at:0.2,d:-4,n:5},{at:0.36,d:4,n:5,dd:-2},{at:0.44,d:-5,n:5},{at:0.6,d:4,n:5},{at:0.73,d:0,n:5},{at:0.84,d:-4,n:5,dd:2}]},{id:"herbstwald",name:"Herbstwald",theme:"wald",halfWidth:8,points:[[0,0,0],[0,1,90],[-22,5,170],[-82,12,215],[-152,18,195],[-192,22,132],[-252,26,92],[-325,25,108],[-385,19,62],[-378,13,-20],[-310,9,-62],[-232,9,-38],[-168,7,-68],[-150,4,-138],[-92,1,-190],[-26,0,-165],[0,0,-90]],jumps:[{at:0.445,gap:0}],open:[],boosts:[{at:0.07,d:-3},{at:0.27,d:3},{at:0.6,d:0},{at:0.91,d:3}],sparks:[{at:0.03,d:4,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.21,d:4,n:5},{at:0.33,d:0,n:5},{at:0.4,d:-4,n:5},{at:0.52,d:4,n:5,dd:-2},{at:0.67,d:-4,n:5},{at:0.76,d:0,n:5,dd:1},{at:0.86,d:-4,n:5}]},{id:"glutschlucht",name:"Glutschlucht",theme:"schlucht",halfWidth:8.5,points:[[0,0,0],[0,0,100],[28,2,180],[100,6,216],[176,11,188],[214,15,116],[282,19,84],[352,20,118],[424,17,96],[440,12,18],[386,8,-42],[304,8,-40],[236,9,-84],[222,7,-160],[150,3,-206],[66,0,-186],[10,0,-112]],jumps:[{at:0.415,gap:0}],open:[],boosts:[{at:0.06,d:3},{at:0.29,d:-3},{at:0.56,d:3},{at:0.72,d:-3},{at:0.94,d:0}],sparks:[{at:0.03,d:-4,n:5},{at:0.11,d:4,n:5,dd:-2},{at:0.2,d:-4,n:5},{at:0.33,d:0,n:5},{at:0.47,d:5,n:5},{at:0.6,d:-4,n:5,dd:2},{at:0.68,d:4,n:5},{at:0.8,d:0,n:5},{at:0.88,d:4,n:5,dd:-2}]},{id:"perlengrund",name:"Perlengrund",theme:"riff",halfWidth:9,points:[[0,0,0],[0,2,90],[-34,7,164],[-108,11,190],[-176,9,152],[-190,5,76],[-248,2,28],[-324,4,44],[-392,10,8],[-398,16,-72],[-340,19,-126],[-262,17,-112],[-196,13,-150],[-122,7,-196],[-46,2,-172],[-4,0,-96]],jumps:[{at:0.335,gap:17},{at:0.76,gap:17}],open:[[0.31,0.37],[0.735,0.8]],boosts:[{at:0.05,d:0},{at:0.21,d:4},{at:0.45,d:-4},{at:0.61,d:3},{at:0.92,d:-3}],sparks:[{at:0.08,d:4,n:5},{at:0.15,d:-5,n:5},{at:0.26,d:0,n:5,dd:1},{at:0.41,d:4,n:5},{at:0.5,d:-4,n:5,dd:2},{at:0.57,d:5,n:5},{at:0.68,d:-5,n:5},{at:0.85,d:0,n:5},{at:0.95,d:5,n:5}]},{id:"aschekrater",name:"Aschekrater",theme:"krater",halfWidth:9,points:[[0,0,0],[0,0,95],[38,3,172],[120,9,196],[192,16,156],[206,22,74],[150,26,18],[70,28,24],[-14,28,32],[-98,27,40],[-170,22,6],[-204,15,-66],[-172,9,-140],[-98,4,-178],[-30,0,-148],[-2,0,-76]],jumps:[{at:0.215,gap:16},{at:0.765,gap:17}],open:[[0.19,0.25],[0.74,0.8]],boosts:[{at:0.05,d:-4},{at:0.16,d:3},{at:0.47,d:0},{at:0.62,d:-4},{at:0.93,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.29,d:4,n:5},{at:0.36,d:-5,n:5},{at:0.44,d:4,n:5,dd:-2},{at:0.54,d:-4,n:5},{at:0.67,d:4,n:5},{at:0.84,d:0,n:5},{at:0.9,d:-5,n:5}]},{id:"muhwiesen",name:"Muhwiesen",theme:"hof",halfWidth:8.5,points:[[0,0,0],[0,1,90],[30,3,165],[100,6,190],[165,9,150],[232,12,132],[296,12,172],[370,9,184],[424,6,126],[404,4,48],[338,3,8],[306,3,-62],[336,4,-136],[300,4,-206],[220,2,-222],[150,1,-184],[80,0,-206],[14,0,-170],[0,0,-90]],jumps:[{at:0.27,gap:0}],open:[],boosts:[{at:0.05,d:3},{at:0.19,d:-3},{at:0.46,d:3},{at:0.66,d:-3},{at:0.93,d:0}],sparks:[{at:0.03,d:-4,n:5},{at:0.1,d:4,n:5,dd:-2},{at:0.23,d:0,n:5},{at:0.35,d:4,n:5},{at:0.42,d:-4,n:5,dd:2},{at:0.54,d:4,n:5},{at:0.62,d:0,n:5},{at:0.76,d:-4,n:5,dd:2},{at:0.87,d:4,n:5}]}].map(Qy);var eM=["#22d3ee","#f97316","#a3e635","#f43f5e","#eab308","#c084fc","#3b82f6","#f9a8d4","#10b981","#e2e8f0"],ma=30,UE=eM.length;var tM=[{pace:[0.5,0.58,0.62],drift:!1,items:"none",wait:1,front:!1},{pace:[0.6,0.68,0.74],drift:!1,items:"harmless",wait:3,front:!1},{pace:[0.7,0.78,0.85],drift:!1,items:"harmless",wait:2,front:!1},{pace:[0.78,0.87,0.95],drift:!0,items:"all",wait:2,front:!0},{pace:[0.86,0.95,1.04],drift:!0,items:"all",wait:1,front:!0},{pace:[0.94,1,1.08],drift:!0,items:"all",wait:0.5,front:!0}],Qh=["Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"];var FE=tM[4],nM=2,OE=1/(ma*nM);var BE=6*ma;var eu=78,zE=2.6*ma;var HE=25*ma;var GE=30*ma;var vn=(e)=>document.getElementById(e),Pi=(e,t)=>{let n=document.createElement("div");return n.className=e,t?.append(n),n},Li=(e,t)=>{if(e.textContent!==t)e.textContent=t},Tp=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;function Ap(e){if(e<=1)return[1,1];if(e===2)return[2,1];if(e<=4)return[2,2];if(e<=6)return[3,2];if(e<=9)return[3,3];return[4,3]}class tu{constructor(){this.views=[],this.signature=""}layout(e,t,n){let i=e.map((s)=>`${s.mode}:${s.id}`).join()+t+n;if(i===this.signature)return;this.signature=i,vn("views").replaceChildren(),this.views=e.map((s,r)=>{let a=Pi(`view${e.length>1?" split":""}${s.mode==="chase"?"":" cam"}`,vn("views"));if(Object.assign(a.style,{left:`${r%t/t*100}%`,top:`${Math.floor(r/t)/n*100}%`,width:`${100/t}%`,height:`${100/n}%`}),a.style.setProperty("--w",`${1/t}vw`),a.style.setProperty("--h",`${1/n}vh`),s.mode!=="chase"){if(s.mode!=="board")return{};let c=e.filter((u)=>u.mode==="board"),h=c[0]===s,d={};if(a.classList.add("board"),h)a.append(d.mini=Object.assign(document.createElement("canvas"),{className:"big",width:360,height:360}));if(c.length===1||!h)d.rows=a.appendChild(document.createElement("ol"));return d}let o={box:a,note:Pi("note",a),who:Pi("who",a),lap:Pi("lap",a),place:Pi("place",a),speed:Pi("speed",a),mod:Pi("module",a)};o.cells=Pi("cells",o.mod);for(let c=0;c<5;c++)o.cells.append(document.createElement("b"));o.slot=Pi("slot",o.mod),o.mini=Object.assign(document.createElement("canvas"),{className:"mini",width:e.length>2?180:360,height:e.length>2?180:360}),a.append(o.mini);let l=document.createElement("i");return o.whoText=document.createElement("span"),o.who.append(l,o.whoText),o.swatch=l,o.lapText=document.createTextNode(""),o.lapTime=document.createElement("small"),o.lap.append(o.lapText,o.lapTime),o.placeText=document.createTextNode(""),o.placeOf=document.createElement("small"),o.place.append(o.placeText,o.placeOf),o})}update(e,t,n,i){let s=this.views[e];if(!s?.box||!t)return;Li(s.whoText,t.name),s.swatch.style.background=t.color;let r=`${t.place}.`;if(s.placeText.data!==r)s.placeText.data=r;Li(s.placeOf,`/ ${n.karts.length}`),s.place.style.color=["#ffd166","#e6ecff","#ffb08a"][t.place-1]??"#fff";let a=t.fin===null?`Runde ${t.lap}/${n.laps}`:"ZIEL!";if(s.lapText.data!==a)s.lapText.data=a;Li(s.lapTime,Tp(t.fin??n.time));let o=`${Math.round(Math.abs(t.v)*4.2)} km/h`;if(Li(s.speed,o),[...s.cells.children].forEach((l,c)=>l.classList.toggle("on",c<t.sparks||Boolean(t.item))),s.item!==t.item)s.item=t.item,s.slot.innerHTML=t.item?Ep[t.item]:"",s.slot.classList.toggle("full",Boolean(t.item));if(i&&!s.note.classList.contains("show"))this.note(e,"Falsche Richtung!","#ff5c7a")}note(e,t,n="#ffd166"){let i=this.views[e]?.note;if(!i)return;i.textContent=t,i.style.color=n,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),i.onanimationend=()=>i.classList.remove("show")}center(e){let t=document.createElement("span");t.textContent=e,vn("center").replaceChildren(t),t.onanimationend=()=>t.remove()}setTrack(e){let[i,s,r,a]=[Math.min(...e.x),Math.max(...e.x),Math.min(...e.z),Math.max(...e.z)],o=308/Math.max(s-i,a-r);this.proj=(d,u)=>[180-(d-(i+s)/2)*o,180-(u-(r+a)/2)*o],this.trackMap=Object.assign(document.createElement("canvas"),{width:360,height:360});let l=this.trackMap.getContext("2d");l.beginPath(),e.x.forEach((d,u)=>l.lineTo(...this.proj(d,e.z[u]))),l.closePath(),l.lineJoin="round",l.lineWidth=17,l.strokeStyle="#0c0a1ad0",l.stroke(),l.lineWidth=8,l.strokeStyle="#ffffffcc",l.stroke();let[c,h]=this.proj(e.x[0],e.z[0]);l.fillStyle="#ff7a3d",l.fillRect(c-12,h-3,24,6)}map(e){let t=this.views.filter((i)=>i.mini);if(!t.length)return;let n=(this.mapSource??=Object.assign(document.createElement("canvas"),{width:360,height:360})).getContext("2d");n.clearRect(0,0,360,360),n.drawImage(this.trackMap,0,0);for(let i of[...e].sort((s,r)=>Number(r.bot)-Number(s.bot))){let[s,r]=this.proj(i.x,i.z);n.beginPath(),n.arc(s,r,i.bot?8:12,0,7),n.fillStyle=i.color,n.fill(),n.lineWidth=3,n.strokeStyle=i.bot?"#0c0a1a":"#fff",n.stroke()}for(let i of t){let s=i.mini.getContext("2d");s.clearRect(0,0,i.mini.width,i.mini.width),s.drawImage(this.mapSource,0,0,i.mini.width,i.mini.width)}}board(e){for(let{rows:t}of this.views){if(!t)continue;let n=[...e].sort((i,s)=>i.place-s.place);while(t.children.length<n.length)t.append(document.createElement("li"));while(t.children.length>n.length)t.lastChild.remove();n.forEach((i,s)=>{let r=t.children[s];if(Li(r,`${i.place}. ${i.name}`),r.dataset.c!==i.color)r.dataset.c=i.color,r.style.borderColor=i.color;if(r.classList.contains("me")===i.bot)r.classList.toggle("me",!i.bot)})}}panels(e,t,n){let i=e.phase==="lobby",s=e.phase==="finished",r=e.karts.filter((o)=>!o.bot);vn("lobby").hidden=!i,vn("result").hidden=!s,vn("join").hidden=!i&&!s,document.body.classList.toggle("race",!i&&!s);let a=JSON.stringify([e.phase,e.track,e.bots,e.round,e.karts.map((o)=>[o.id,o.name,o.color,s&&o.points,s&&o.fin])]);if(a===this.panelSig)return;if(this.panelSig=a,i)vn("tracks").replaceChildren(...t.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o.name,c.className=l===e.track?"on":"",c.onclick=()=>n({type:"track",index:l}),c})),Li(vn("bots"),`Bots: ${Qh[e.bots]}`),vn("bots").onclick=()=>n({type:"bots",level:(e.bots+1)%Qh.length}),vn("players").replaceChildren(...r.map((o)=>{let l=document.createElement("li");return l.textContent=o.name,l.style.borderColor=o.color,l})),vn("start").disabled=!r.length,Li(vn("start"),r.length?"START":"QR-Code mit dem Handy scannen");if(s){let o=[...e.karts].sort((l,c)=>l.place-c.place);Li(vn("resultTitle"),`${o[0].name} gewinnt!`),Li(vn("next"),`WEITER: ${t[(e.track+1)%t.length].name}`),vn("resultRows").replaceChildren(...o.map((l)=>{let c=document.createElement("tr");c.className=l.bot?"":"me";let h=[`${l.place}.`,l.name,l.fin===null?"–":Tp(l.fin),String(l.points)].map((u)=>{let f=document.createElement("td");return f.textContent=u,f}),d=document.createElement("i");return d.style.background=l.color,h[1].prepend(d),c.append(...h),c}))}}}var iM=new hr(-1,1,1,-1,0,1);class Rp extends dt{constructor(){super();this.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Fe([0,2,0,0,2,0],2))}}var sM=new Rp;class nu{constructor(e){this._mesh=new tt(sM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}var iu=5,rM="varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",el=(e,t,n={})=>new nu(new wt({uniforms:e,vertexShader:rM,fragmentShader:t,depthTest:!1,depthWrite:!1,...n}));class su{constructor(e,t){this.renderer=e;let n=e.extensions.has("EXT_color_buffer_float")?{format:mo,type:po}:{type:Hn};this.target=new an(4,4,{...n,samples:t,resolveDepthBuffer:!1}),this.mips=Array.from({length:iu},()=>new an(4,4,{...n,depthBuffer:!1}));let i={map:{value:null},texel:{value:new ce}};this.bright=el({...i},`varying vec2 v; uniform sampler2D map; uniform vec2 texel;
      vec4 tap(vec2 o){ vec3 c = min(texture2D(map, v + o * texel).rgb, vec3(12.)); float l = max(c.r, max(c.g, c.b)); return vec4(c * smoothstep(.85, 1.35, l), 1.) / (1. + l); }
      void main(){ vec4 s = tap(vec2(-1.)) + tap(vec2(1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)); gl_FragColor = vec4(s.rgb / s.a, 1.); }`),this.down=el({...i},`varying vec2 v; uniform sampler2D map; uniform vec2 texel;
      void main(){ vec3 c = texture2D(map, v).rgb * 4.; for (int i = 0; i < 4; i++) c += texture2D(map, v + (vec2(i & 1, i >> 1) * 2. - 1.) * texel).rgb; gl_FragColor = vec4(c / 8., 1.); }`),this.up=el({...i},`varying vec2 v; uniform sampler2D map; uniform vec2 texel;
      vec3 t(float x, float y){ return texture2D(map, v + vec2(x, y) * texel).rgb; }
      void main(){ gl_FragColor = vec4((t(-1., 0.) + t(1., 0.) + t(0., -1.) + t(0., 1.) + 2. * (t(-.5, .5) + t(.5, .5) + t(-.5, -.5) + t(.5, -.5))) / 12., 1.); }`,{transparent:!0,blending:co,blendSrc:qr,blendDst:qr}),this.last=el({map:{value:this.target.texture},soft:{value:this.mips[0].texture},power:{value:0.4}},`varying vec2 v; uniform sampler2D map, soft; uniform float power;
      void main(){ vec2 e = v - .5; vec3 c = texture2D(map, v).rgb + texture2D(soft, v).rgb * power; c *= 1. - dot(e, e) * .5; gl_FragColor = vec4(c, 1.); ${Qt}
        gl_FragColor.rgb += (fract(52.9829 * fract(dot(gl_FragCoord.xy, vec2(.06711, .00584)))) - .5) / 255.; }`)}set strength(e){this.last.material.uniforms.power.value=e}setSize(e,t){this.target.setSize(e,t),this.mips.forEach((n,i)=>n.setSize(Math.max(2,Math.ceil(e/(4<<i))),Math.max(2,Math.ceil(t/(4<<i)))))}draw(e,t,n){let{map:i,texel:s}=e.material.uniforms;i.value=t.texture,s.value.set(1/t.width,1/t.height),this.renderer.setRenderTarget(n),e.render(this.renderer)}render(e){let t=this.renderer,{mips:n}=this,i=t.autoClear;e(this.target),t.autoClear=!1,this.draw(this.bright,this.target,n[0]);for(let s=1;s<iu;s++)this.draw(this.down,n[s-1],n[s]);for(let s=iu-1;s;s--)this.draw(this.up,n[s],n[s-1]);t.setRenderTarget(null),this.last.render(t),t.autoClear=i}dispose(){for(let e of[this.target,...this.mips])e.dispose();for(let e of[this.bright,this.down,this.up,this.last])e.material.dispose(),e.dispose()}}var ga=new D;function Xn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(t),ga[i]=0,ga.normalize();let c=0.5*a/(a+o),h=1-ga.angleTo(e)/l;if(Math.sign(ga[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class mr extends st{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new D,l=new D,c=new D(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,f=h.length/6,p=new D,_=0.5/r;for(let m=0,g=0;m<h.length;m+=3,g+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*s,h[m+1]=c.y*Math.sign(o.y)+l.y*s,h[m+2]=c.z*Math.sign(o.z)+l.z*s,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/f)){case 0:p.set(1,0,0),u[g+0]=Xn(p,l,"z","y",s,n),u[g+1]=1-Xn(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),u[g+0]=1-Xn(p,l,"z","y",s,n),u[g+1]=1-Xn(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),u[g+0]=1-Xn(p,l,"x","z",s,e),u[g+1]=Xn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),u[g+0]=1-Xn(p,l,"x","z",s,e),u[g+1]=1-Xn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),u[g+0]=1-Xn(p,l,"x","y",s,e),u[g+1]=1-Xn(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),u[g+0]=Xn(p,l,"x","y",s,e),u[g+1]=1-Xn(p,l,"y","x",s,t);break}}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.segments,e.radius)}}function Ut(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,f=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;if(r[p]===void 0)r[p]=[];r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;if(a[p]===void 0)a[p]=[];a[p].push(d.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let f=e[u].index;for(let p=0;p<f.count;++p)d.push(f.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Cp(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let p=Cp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function Cp(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?zn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new Bt(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,f=h.count;u<f;u++)for(let p=0;p<n;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var aM=new Float64Array(1),ew=new Int32Array(aM.buffer);function Pp(e,t=3.4,n=26){let i=[],s=[];for(let[a,o,l,c]of e)for(let h=0;h<n;h++){let d=h/n*Math.PI*2,u=Math.cos(d),f=Math.sin(d),p=(_)=>Math.sign(_)*Math.abs(_)**(2/t);i.push(p(u)*o,(l+c)/2+p(f)*(c-l)/2,a)}for(let a=0;a<e.length-1;a++)for(let o=0;o<n;o++){let l=a*n+o,c=a*n+(o+1)%n;s.push(l,c,l+n,c,c+n,l+n)}for(let[a,o]of[[0,!0],[e.length-1,!1]]){let[l,,c,h]=e[a],d=i.length/3;i.push(0,(c+h)/2,l);for(let u=0;u<n;u++){let f=a*n+u,p=a*n+(u+1)%n;s.push(...o?[d,p,f]:[d,f,p])}}let r=new dt;return r.setAttribute("position",new Fe(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var oM=Pp([[-2.2,0.72,0.42,0.8],[-2.08,0.9,0.3,0.93],[-1.4,1,0.24,0.96],[-0.6,0.93,0.2,0.84],[0.3,0.9,0.2,0.8],[1,0.97,0.21,0.83],[1.6,0.95,0.23,0.72],[2.1,0.8,0.27,0.56],[2.34,0.55,0.32,0.46]]),Ip=Pp([[-1.95,0.08,0.8,0.86],[-1.5,0.22,0.78,1.06],[-1.05,0.27,0.76,1.22],[-0.92,0.22,0.78,1.16]],2.2,14),lM=new Pt(1,18,12).scale(0.24,0.42,0.66),cM=new qe(0.4,0.4,0.3,26).rotateZ(Math.PI/2),hM=new qe(0.27,0.24,0.32,20).rotateZ(Math.PI/2),uM=new st(0.34,0.5,0.055),dM=new on(0.29,0.022,6,26).rotateY(Math.PI/2),fM=new qe(0.98,1.08,0.46,24,1,!0,-0.72,1.44).translate(0,0,-0.86);function Lp(e,{paint:t,DARK:n,CHROME:i,lit:s,glass:r,std:a,glow:o,mesh:l,night:c}){let h=a("#15161a",{roughness:0.9});e.add(l(oM,t),l(Ip,t,-0.42),l(Ip,t,0.42)),e.add(l(new qe(0.68,0.6,0.16,24).scale(1,1,0.92),n,0,0.8,-0.28));for(let f of[-1,1]){for(let p of[1.38,-1.4])e.add(l(lM,t,f*0.88,0.52,p));e.add(l(new st(0.07,0.24,0.1),o("#fff3d0",2.6),f*0.68,0.5,2.18)),e.add(l(new st(0.62,0.035,0.42),n,f*0.55,0.2,2.2)),e.add(l(new st(0.07,0.3,0.08),o("#ff2436",2.2),f*0.74,0.66,-2.16)),e.add(l(new st(0.05,0.3,0.3),n,f*0.6,1.02,-1.98),l(new st(0.1,0.12,0.16),t,f*1.05,0.98,0.42)),e.add(l(new qe(0.095,0.095,0.2,14).rotateX(Math.PI/2),i,f*0.3,0.4,-2.2)),e.add(l(new st(0.05,0.05,1.5),s,f*0.93,0.32,0))}e.add(l(new st(1.72,0.045,0.36),n,0,1.18,-2.02),l(new st(0.9,0.16,0.05),n,0,0.37,2.33)),e.add(l(new st(1.2,0.2,0.08),n,0,0.42,-2.18));let d=l(fM,r,0,1,0.42);d.rotation.x=-0.42,e.add(d);let u=new Nt;u.add(l(cM,h),l(hM,n));for(let f=0;f<3;f++){let p=l(uM,i);p.rotation.x=f*Math.PI/3,u.add(p)}if(c)for(let f of[-1,1])u.add(l(dM,s,f*0.155));return[[-1,1.38],[1,1.38],[-1,-1.4],[1,-1.4]].map(([f,p])=>({model:u,x:f*0.95,z:p,r:0.4,front:p>0}))}var Dn=(e,t,n)=>new st(e,t,n),pM=(()=>{let e=Dn(0.92,0.72,2,1,1,1),t=e.attributes.position;for(let n=0;n<t.count;n++)if(t.getZ(n)>0){if(t.setX(n,t.getX(n)*0.82),t.getY(n)>0)t.setY(n,0.24)}return e.computeVertexNormals(),e})(),mM=new qe(1.02,1.02,0.52,14,1,!1,-0.35,Math.PI+0.1).rotateZ(Math.PI/2);function Dp(e,t,n,i,s,r){let a=new Nt;a.add(r(new qe(e*0.93,e*0.93,t,20).rotateZ(Math.PI/2),i)),a.add(r(new qe(e*0.55,e*0.55,t+0.04,14).rotateZ(Math.PI/2),s)),a.add(r(new qe(e*0.2,e*0.2,t+0.1,8).rotateZ(Math.PI/2),n));for(let o=0;o<12;o++)for(let l of[-1,1]){let c=r(Dn(t*0.52,0.09,0.13),i),h=(o+(l>0?0.5:0))/12*Math.PI*2;c.position.set(l*t*0.24,Math.cos(h)*e*0.95,Math.sin(h)*e*0.95),c.rotation.x=h,a.add(c)}return a}function Np(e,{paint:t,DARK:n,CHROME:i,lit:s,std:r,glow:a,mesh:o}){let l=r("#1b1a19",{roughness:0.95}),c=r("#f2c230",{roughness:0.6});e.add(o(pM,t,0,1,1.1),o(Dn(0.7,0.4,3.4),n,0,0.58,0.3),o(Dn(1.25,0.16,1.3),n,0,0.82,-0.6)),e.add(o(Dn(0.62,0.42,0.06),n,0,0.9,2.1),o(Dn(0.5,0.05,1.7),s,0,1.33,0.75)),e.add(o(Dn(0.72,0.6,0.14),n,0,1.25,-0.98),o(new on(0.26,0.04,6,16).rotateX(1.1),n,0,1.42,0.12));for(let u of[-1,1])e.add(o(Dn(0.09,1.35,0.09),i,u*0.62,1.55,-1.25)),e.add(o(mM,t,u*1,0.86,-0.95)),e.add(o(new Pt(0.12,10,8),a("#fff3d0",2.6),u*0.24,1.02,2.12)),e.add(o(Dn(0.16,0.16,0.06),a("#ff2436",2.2),u*0.74,1.12,-2));e.add(o(Dn(1.33,0.09,0.09),i,0,2.22,-1.25),o(Dn(1.9,0.1,0.12),n,0,0.5,1.4)),e.add(o(new qe(0.07,0.08,1,10),i,0.36,1.7,1.2),o(new qe(0.11,0.11,0.4,10),n,0.36,1.6,1.2)),e.add(o(Dn(0.9,0.3,0.3),n,0,0.7,-1.75),o(Dn(0.12,0.1,0.5),i,0,0.5,-2.05));let h=Dp(0.52,0.32,n,l,c,o),d=Dp(0.88,0.5,n,l,c,o);return[[-1,1.4],[1,1.4],[-1,-0.95],[1,-0.95]].map(([u,f])=>f>0?{model:h,x:u*0.88,z:f,r:0.52,front:!0}:{model:d,x:u*1.02,z:f,r:0.88,front:!1})}var $i=(e,t={})=>({color:new pe(e),rough:0.5,metal:0,coat:0,glow:0,tint:0,alpha:1,flat:!1,...t}),Tn=(e,{roughness:t=0.5,metalness:n=0,flatShading:i=!1,vertexColors:s=!1}={})=>$i(e,{rough:t,metal:n,flat:i,vertexColors:s}),tl=(e,t=2,n={})=>{let i=$i(e,{glow:1,...n});return i.color.multiplyScalar(t),i},ya=(e,t)=>tl(e,t),gM=$i("#ffffff",{rough:0.38,metal:0.05,coat:1,tint:1}),xM=tl("#ffffff",1.7,{tint:1}),lu=Tn("#1b1e2b",{metalness:0.6,roughness:0.38}),Up=Tn("#c9d3e6",{metalness:1,roughness:0.18}),_M=$i("#cfe8f2",{rough:0.05,coat:1,alpha:0.3}),St=(e,t,n=0,i=0,s=0)=>{let r=new tt(e,t);return r.position.set(n,i,s),r},vM={paint:gM,lit:xM,glass:_M,DARK:lu,CHROME:Up,std:Tn,glow:ya,mesh:St};function va(e,t=!1){let n=[];e.updateMatrixWorld(!0);let i=e.matrixWorld.clone().invert();return e.traverse((s)=>{let r=s.material;if(!s.isMesh||r.alpha<1!==t)return;let a=s.geometry.clone().applyMatrix4(new ut().multiplyMatrices(i,s.matrixWorld));if(r.flat){if(a.index)a=a.toNonIndexed();a.computeVertexNormals()}let o=a.attributes.position.count,l=r.vertexColors&&a.attributes.color,c=new dt,h=new Float32Array(o*4),d=new Float32Array(o*4),u=new Float32Array(o*2);for(let f=0;f<o;f++)h.set([r.color.r*(l?l.getX(f):1),r.color.g*(l?l.getY(f):1),r.color.b*(l?l.getZ(f):1),r.alpha],f*4),d.set([r.rough,r.metal,r.coat,r.glow],f*4),u.set([r.tint,s.userData.wing??0],f*2);c.setAttribute("position",a.attributes.position),c.setAttribute("normal",a.attributes.normal),c.setAttribute("color",new Bt(h,4)),c.setAttribute("aSkin",new Bt(d,4)),c.setAttribute("aRole",new Bt(u,2)),c.setIndex(a.index??Array.from({length:o},(f,p)=>p)),n.push(c)}),n.length?Ut(n):null}function ou({clock:e,shade:t,env:n},i){let s=new Ri({vertexColors:!0,clearcoat:1,clearcoatRoughness:0.06,envMap:n,envMapIntensity:0.55,transparent:i,depthWrite:!i});return s.onBeforeCompile=(r)=>{Object.assign(r.uniforms,Ci,t,{time:e}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aSkin; attribute vec2 aRole; varying vec4 vSkin; varying float vDim; uniform float time; uniform sampler2D shadeMap; uniform vec4 shadeBox;`).replace("#include <color_vertex>",`vColor = color; vSkin = aSkin;
        #ifdef USE_INSTANCING_COLOR
          vColor.rgb *= mix(vec3(1.), instanceColor, aRole.x);
        #endif
        vDim = 1.;
        #ifdef USE_INSTANCING
          vDim = 1. - .55 * textureLod(shadeMap, (instanceMatrix[3].xz - shadeBox.xy) * shadeBox.zw, 2.).r; // unter Bäumen dunkler
        #endif`).replace("#include <begin_vertex>",`#include <begin_vertex>
        if (aRole.y != 0.) { float a = aRole.y * sin(time * 22.) * .35; vec2 o = vec2(aRole.y * .55, -.32), q = position.xz - o; transformed.xz = o + vec2(q.x * cos(a) + q.y * sin(a), q.y * cos(a) - q.x * sin(a)); }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vSkin; varying float vDim; ${Ko}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= (1. - vSkin.w) * vDim;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vSkin.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vSkin.y;").replace("#include <specularmap_fragment>","float specularStrength = max(vSkin.y, vSkin.z) * vDim;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat = vSkin.z * vDim;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vSkin.w;").replace("#include <opaque_fragment>",`
        #ifdef LITE
          vec3 back = (vec4(reflect(-geometryViewDir, normal), 0.) * viewMatrix).xyz; float edge = 1. - max(dot(geometryViewDir, normal), 0.); edge *= edge;
          outgoingLight = mix(outgoingLight, skyAt(back) * mix(vec3(1.), vColor.rgb, vSkin.y), max(vSkin.y * .7, vSkin.z * (.07 + .55 * edge * edge)) * vDim * (1. - vSkin.w));
        #endif
        #include <opaque_fragment>`)},s}var ru=new Pt(0.1,12,10);function au(e,t,n,i,s=1,r="#ffffff"){for(let a of[-i,i]){let o=St(ru,Tn(r,{roughness:0.15}),a,t,n);o.scale.setScalar(s);let l=St(ru,Tn("#0c0a18",{roughness:0.05}),a*0.96,t,n+0.055*s);l.scale.setScalar(0.62*s);let c=St(ru,ya("#ffffff",1.2),a*0.96+0.025,t+0.035*s,n+0.105*s);c.scale.setScalar(0.2*s),e.add(o,l,c)}}var yM=[function(){let t=new Nt;t.add(St(new mr(0.62,0.4,0.42,3,0.1),Up,0,0.1,0)),t.add(St(new mr(0.86,0.68,0.66,4,0.14),Tn("#eef2ff",{roughness:0.3}),0,0.66,0)),t.add(St(new mr(0.68,0.48,0.1,3,0.05),Tn("#070a16",{roughness:0.08}),0,0.66,0.32));let n=tl("#ffffff",2.2,{tint:1});for(let i of[-0.17,0.17])t.add(St(new st(0.1,0.17,0.02),n,i,0.71,0.38));return t.add(St(new st(0.22,0.045,0.02),n,0,0.53,0.38)),t.add(St(new qe(0.02,0.02,0.35),lu,0.2,1.15,0),St(new Pt(0.075,12,8),n,0.2,1.35,0)),t},function(){let t=new Nt,n=new oa([[0,-0.25],[0.12,-0.2],[0.42,0.15],[0.52,0.5],[0.42,0.85],[0.16,1.02],[0,1.04]].map(([c,h])=>new ce(c,h)),22),i=n.attributes.position,s=[],r=new pe("#fdf3e3"),a=new pe("#a64fb8"),o=new pe;for(let c=0;c<i.count;c++)o.copy(r).lerp(a,Pn.smoothstep(i.getY(c),0.35,0.85)),s.push(o.r,o.g,o.b);n.setAttribute("color",new Fe(s,3)),t.add(St(n,Tn("#fff",{vertexColors:!0})));let l=new Pt(0.5,10,8).scale(0.26,1,0.08).translate(0,0.45,0);for(let c=0;c<5;c++){let h=St(l,Tn(c%2?"#5cc46a":"#3e9d5b"),0,0.98,0);h.rotation.set(-0.35-c%2*0.25,0,(c-2)*0.42,"YXZ"),t.add(h)}return au(t,0.58,0.44,0.17,1.25),t.add(St(new on(0.42,0.075,8,22).rotateX(Math.PI/2),$i("#ffffff",{tint:1}),0,0.2,0)),t},function(){let t=new Nt,n=$i("#ffffff",{tint:1,rough:0.15,coat:1,glow:0.35,alpha:0.8});t.add(St(new Pt(0.5,24,14,0,6.3,0,1.75),n,0,0.6,0)),t.add(St(new Pt(0.2,14,10),ya("#fff3c4",1.3),0,0.72,-0.08));for(let s=0;s<7;s++){let r=s/7*6.28;t.add(St(new Xi(0.05,0.42,3,6),n,Math.sin(r)*0.32,0.28,Math.cos(r)*0.32))}au(t,0.62,0.45,0.17,1.1);let i=$i("#dff6ff",{rough:0.05,coat:1,alpha:0.16});return t.add(St(new Pt(0.74,24,16),i,0,0.58,0)),t},function(){let t=new Nt,n=Tn("#f1dfc8",{roughness:1,flatShading:!0});t.add(St(new Yt(0.42,2),Tn("#c79f7a",{roughness:1,flatShading:!0}),0,0.12,0)),t.add(St(new Yt(0.43,2),n,0,0.72,0));for(let s=0;s<9;s++){let r=s/9*6.28;t.add(St(new Yt(0.17,0),n,Math.sin(r)*0.36,0.38,Math.cos(r)*0.34))}au(t,0.75,0.34,0.2,1.6,"#2a1c33");let i=new Pt(0.5,14,8).scale(0.9,1.1,0.06);for(let s of[-1,1]){let r=St(i,$i("#ffffff",{rough:0.6,tint:1}),s*0.55,0.5,-0.32);r.rotation.set(0.2,s*0.5,-s*0.7),r.userData.wing=s;let a=St(new Jt(0.075,0.6,5).translate(0,0.3,0),Tn("#8a5f49"),s*0.15,1.08,0.05);a.rotation.set(0.35,0,-s*0.5),t.add(r,a)}return t},function(){let t=new Nt,n=Tn("#6e7389",{roughness:0.9,flatShading:!0});t.add(St(new Gn(0.46),n,0,0.12,0));let i=St(new Gn(0.44),n,0,0.76,0.04);i.scale.set(1.15,0.9,1),t.add(i,St(new st(0.78,0.15,0.26),Tn("#52566b",{flatShading:!0}),0,0.93,0.32));let s=tl("#ffffff",2.6,{tint:1});for(let r of[-0.19,0.19])t.add(St(new st(0.17,0.09,0.05),s,r,0.79,0.45));t.add(St(new vs(0.14),s,0,0.22,0.43));for(let r of[-1,1])t.add(St(new Gn(0.23),n,r*0.55,0.28,0.1));return t}];function MM(e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let i=n.getContext("2d");i.font="800 50px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#0a0818dd",i.strokeText(e,256,48,480),i.fillStyle=t,i.fillText(e,256,48,480);let s=new or(n);s.colorSpace=sr;let r=new Ao(new ia({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.scale.set(4.6,0.86,1),r}var SM=(e)=>new wt({transparent:!0,depthWrite:!1,premultipliedAlpha:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`varying vec2 v; varying vec3 c; void main(){ v = position.xz; c = instanceColor; 
    vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); m.xyz *= .975; gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 v; varying vec3 c;
    void main(){ float d = length(max(abs(v) - vec2(.62, 1.7), 0.)), dark = .64 * smoothstep(.85, .05, d), halo = ${e.toFixed(2)} * smoothstep(1.7, .1, d);
      gl_FragColor = vec4((c + .06) * halo * halo, 1.);${Qt} gl_FragColor.a = dark; }`}),Fp=()=>new wt({transparent:!0,depthWrite:!1,blending:En,side:_t,vertexShader:"varying vec3 n, e, c; varying float t; void main(){ mat4 k = modelViewMatrix * instanceMatrix; vec4 m = k * vec4(position, 1.); t = -position.z; c = instanceColor; e = normalize(-m.xyz); n = normalize(mat3(k) * vec3(normal.xy, 0.)); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, e, c; varying float t;
    void main(){ float core = abs(dot(normalize(n), normalize(e))), fade = 1. - t; fade *= fade; core *= core;
      gl_FragColor = vec4(mix(c, vec3(1.), core * core * fade * .8) * core * fade * 2.4, 1.);${Qt} }`}),Op=new Jt(0.25,1,12,5,!0).rotateX(-Math.PI/2).translate(0,0,-0.5),bM=()=>new wt({transparent:!0,depthWrite:!1,blending:En,uniforms:{time:{value:0}},vertexShader:"varying vec3 n, e, p, c; void main(){ vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); p = position; c = instanceColor; n = normalize(normalMatrix * mat3(instanceMatrix) * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, e, p, c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(e))), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.);${Qt} }`});function xi(e,t,n){let i=new $t(e,t,n);return i.instanceColor=new ls(new Float32Array(n*3).fill(1),3),i.frustumCulled=i.visible=!1,i.count=0,i}var Bp=new pe("#ffffff");function ws(e,t,n=Bp){if(e.count>=e.instanceMatrix.count)return;t.toArray(e.instanceMatrix.array,e.count*16),n.toArray(e.instanceColor.array,e.count++*3)}function zp(e){if(e.visible=e.count>0,e.visible)e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}var xa=12,ft=new Et,_a=new ut;ft.rotation.order="YXZ";class cu{constructor(e,t,{night:n=!1}){this.tractor=e==="tractor",this.group=new Nt;let i=ou(t,!1),s=ou(t,!0),r=(l)=>[[va(l),i],[va(l,!0),s]].filter(([c])=>c).map(([c,h])=>{let d=xi(c,h,xa);return d.castShadow=h===i,this.group.add(d),d}),a=new Nt;this.wheels=(this.tractor?Np:Lp)(a,{...vM,night:n}),this.body=r(a);let o=new Map;for(let l of this.wheels){if(!o.has(l.model)){let c=xi(va(l.model),i,xa*this.wheels.length);c.castShadow=!0,this.group.add(c),o.set(l.model,[c])}l.pools=o.get(l.model)}this.pilots=yM.map((l)=>r(l())),this.floor=xi(new mn(5.6,7.6).rotateX(-Math.PI/2).translate(0,0.04,0),SM(n?0.62:0),xa),this.fire=xi(Op,Fp(),xa*2),this.shields=xi(new Pt(2.35,32,20),bM(),xa),this.group.add(this.floor,this.fire,this.shields),this.all=this.group.children.slice(),this.exhaust=this.tractor?[[0.36,2.2,1.2,1]]:[[-0.3,0.4,-2.28,0],[0.3,0.4,-2.28,0]]}rider(e){let t=new Et,n=new Et,i=MM(e.name,e.color);return t.rotation.order=n.rotation.order="YXZ",this.group.add(i),{key:hu(e),root:t,body:n,label:i,tint:new pe(e.color),under:new Et,at:new ut,seat:new ut,hubs:this.wheels.map(()=>new ut),turn:0,lean:0,dive:0,yaw:0,pitch:0,roll:0,flame:0,trickAt:-9,phase:Math.random()*6,dispose(){i.material.map.dispose(),i.material.dispose(),i.removeFromParent()}}}pose(e,t,n){let i=this.tractor?[0,1.08,-0.55]:[0,0.72,-0.36];e.root.updateMatrix(),e.body.updateMatrix(),_a.multiplyMatrices(e.root.matrix,e.body.matrix),this.wheels.forEach((s,r)=>{ft.position.set(s.x,s.r,s.z),ft.rotation.set(e.turn/s.r,s.front?-t.steer*0.4+t.drift*0.3:0,0),ft.scale.setScalar(1),ft.updateMatrix(),e.hubs[r].multiplyMatrices(_a,ft.matrix)}),ft.position.set(0,0,0),ft.rotation.set(e.dive,0,e.lean),ft.updateMatrix(),e.at.multiplyMatrices(_a,ft.matrix),ft.position.set(...i),ft.rotation.set(Math.sin(n*9+e.phase)*0.025,-t.steer*0.35,t.steer*0.12),ft.scale.setScalar(0.8),ft.updateMatrix(),e.seat.multiplyMatrices(e.at,ft.matrix),e.label.position.set(e.root.position.x,e.root.position.y+(this.tractor?3.6:3.1),e.root.position.z)}fill(e,t,n){for(let i of this.all)i.count=0;this.shields.material.uniforms.time.value=n;for(let[i,s]of e){if(t.has(i))continue;if(ws(this.floor,s.under.matrix,s.tint),s.shield)ft.position.set(0,0.7,0),ft.rotation.set(0,0,0),ft.scale.setScalar(1),ft.updateMatrix(),ws(this.shields,_a.multiplyMatrices(s.at,ft.matrix),s.tint);if(s.blink)continue;for(let r of this.body)ws(r,s.at,s.tint);for(let r of this.pilots[s.k.pilot])ws(r,s.seat,s.tint);if(this.wheels.forEach((r,a)=>{for(let o of r.pools)ws(o,s.hubs[a],s.tint)}),s.flame>0.03)for(let[r,a,o,l]of this.exhaust)ft.position.set(r,a,o),ft.rotation.set(l?Math.PI/2-0.5:0,0,0),ft.scale.set(0.62,0.62,s.flame*(0.8+Math.random()*0.4)),ft.updateMatrix(),ws(this.fire,_a.multiplyMatrices(s.at,ft.matrix),s.fire)}for(let i of this.all)zp(i)}}var hu=(e)=>`${e.color}|${e.pilot}|${e.name}`,EM=(e)=>xi(new mn(7.4,7.4).rotateX(-Math.PI/2),new wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:"varying vec2 v; varying float n; void main() { v = uv * 2. - 1.; n = float(gl_InstanceID); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; varying float n;
    void main() {
      float a = atan(v.y, v.x), r = length(v) / (.84 + .09 * sin(a * 3. + n) + .06 * sin(a * 7. - n * 2.));
      if (r > 1.) discard;
      vec3 film = .5 + .5 * cos(6.283 * (r * 1.7 + .12 * sin(a * 2.) + vec3(0., .33, .67)));
      vec3 c = mix(vec3(.02, .015, .035), film * .5, smoothstep(.55, .85, r) * smoothstep(1., .9, r) * .75);
      c += smoothstep(.2, .0, length(v - vec2(-.25, .3))) * .45;
      gl_FragColor = vec4(c, .94 * smoothstep(1., .93, r));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),e);class uu{constructor(e){this.group=new Nt,this.bolts=xi(new Yt(0.36,2).scale(1,1,1.5),new Gt,24),this.tails=xi(Op,Fp(),24),this.oil=EM(24);let t=new Nt,n=new Nt;t.add(St(new Pt(0.62,18,12),lu),St(new Pt(0.3,12,8),ya("#ff3d6e",2.4),0,0.45,0));for(let s=0;s<3;s++){let r=St(new on(1.05,0.07,8,26,4.6),ya(s===1?"#ffb020":"#ff3d6e",2.4));r.rotation.set(s*1.05,s*2.1,0),n.add(r)}let i=ou(e,!1);this.cores=xi(va(t),i,24),this.rings=xi(va(n),i,24),this.all=[this.bolts,this.tails,this.oil,this.cores,this.rings],this.group.add(...this.all),this.hot=new pe}draw(e,t,n,i){for(let r of this.all)r.count=0;let s=(r,a)=>{ft.updateMatrix(),ws(r,ft.matrix,a)};for(let r of e.values())ft.position.set(r.x,r.y,r.z),ft.rotation.set(0,r.h,0),ft.scale.setScalar(1),s(this.bolts,this.hot.set(r.c??"#ffd166").lerp(Bp,0.55).multiplyScalar(2.2)),ft.scale.set(2.6,2.6,5.4+Math.sin(n*50+r.id)*0.6),s(this.tails,this.hot.set(r.c??"#ffd166"));for(let r of t)if(ft.scale.setScalar(1),r.s===void 0)ft.position.set(r.x,r.y+0.8,r.z),ft.rotation.set(0,0,0),s(this.cores),ft.rotation.set(n*1.7,n*2.3,0),s(this.rings);else{let a=i(r.s);ft.position.set(r.x,r.y+0.07,r.z),ft.rotation.set(-Math.atan(a.slope),a.h,-Math.atan(a.bank)),s(this.oil)}for(let r of this.all)zp(r)}}var Hp=2048,Gp=new Wi(new Uint8Array([0,0,0,255]),1,1);Gp.needsUpdate=!0;var kp=()=>({shadeMap:{value:Gp},shadeBox:{value:new At},shadeFrom:{value:-99}}),nl=`
  uniform sampler2D shadeMap; uniform vec4 shadeBox; uniform float shadeFrom;
  float shadeAt(vec2 p, float n, float away){ float s = texture2D(shadeMap, (p - shadeBox.xy) * shadeBox.zw, .7).r; return smoothstep(.22, .78, s + (n - .5) * .9 * step(.02, s)) * smoothstep(shadeFrom, shadeFrom + 12., away); }
  const vec3 SHADOW = vec3(.36, .41, .54);
`;function Wp(e,t,n,i,[s,r,a,o]){let c=t.shadeBox.value.set(s-70,a-70,1/(r-s+140),1/(o-a+140)),h=new an(Hp,Hp,{format:go,depthBuffer:!1,generateMipmaps:!0,minFilter:ui}),d=(v)=>new wt({side:_t,depthTest:!1,depthWrite:!1,uniforms:{box:{value:c},lean:{value:new ce(i.x,i.z).divideScalar(-i.y)}},vertexShader:`uniform vec4 box; uniform vec2 lean; ${v} gl_Position = vec4((w.xz + lean * up - box.xy) * box.zw * 2. - 1., 0., 1.); }`,fragmentShader:"void main(){ gl_FragColor = vec4(1.); }"}),u=d("void main(){ vec4 w = instanceMatrix * vec4(position, 1.); float up = max(w.y - instanceMatrix[3].y, 0.);"),f=d("attribute float aLift; void main(){ vec3 w = position; float up = aLift;"),p=new _s,_=[];for(let v of n.children)if(v.isInstancedMesh&&v.castShadow&&v.userData.far){let M=new $t(v.userData.lite??v.geometry,u,1);M.instanceMatrix=v.instanceMatrix,M.count=v.count,_.push(M)}else if(v.geometry?.attributes.aLift)_.push(new tt(v.geometry,f));for(let v of _)v.frustumCulled=!1;if(_.length)p.add(..._);let m=e.getClearColor(new pe),g=e.getClearAlpha();return e.setClearColor(0,1),e.setRenderTarget(h),e.render(p,new cr),e.setRenderTarget(null),e.setClearColor(m,g),u.dispose(),f.dispose(),t.shadeMap.value=h.texture,h}var gr=5,il=24,Ma=Pn.smoothstep,sl=Pn.lerp,wM=(e,t)=>Math.sin(e*0.013+1.3)*Math.cos(t*0.011)*9+Math.sin(e*0.031+t*0.024)*4+Math.sin(t*0.057-e*0.043)*1.6,TM={drop:0.55,wild:(e,t,n,i)=>e+wM(n,i)*Ma(t,22,90)+Ma(t,60,230)*26,blend:[6,28]};function AM(e,t,n,i){let s=1/0,r=0,a=0,o=0;for(let g=0;g<e.x.length;g+=2){let v=(e.x[g]-t)**2+(e.z[g]-n)**2;if(v<s)s=v,r=g;let M=1/(v*v+1);a+=e.y[g]*M,o+=M}let l=Math.sqrt(s),c=e.h[r],h=t-e.x[r],d=n-e.z[r],u=h*Math.sin(c)+d*Math.cos(c),f=-h*Math.cos(c)+d*Math.sin(c),_=vt(e,r*e.step+Pn.clamp(u,-6,6),Pn.clamp(f,-e.edge-5,e.edge+5)).y-i.drop-Ma(l,e.edge+1,e.edge+8)*0.8,m=i.wild(a/o,l,t,n);return{y:sl(_,m,Ma(l,e.edge+i.blend[0],e.edge+i.blend[1])),dist:l}}function Ve(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=new pe(t),s=e.attributes.position,r=[];for(let a=0;a<s.count;a++){let o=n?n(s.getX(a),s.getY(a),s.getZ(a)):1;r.push(i.r*o,i.g*o,i.b*o)}return e.setAttribute("color",new Fe(r,3)),e}function Ts(e,t=!1){let n=[Ve(new qe(0.16,0.36,5,6).translate(0,2.5,0),"#4a3728")],i=6;for(let r=0;r<6;r++){let a=r*2.4+e,o=r?1.45:0,l=5+(r*1.7+e)%3.1,c=1.55+(r*0.77+e)%0.75,h=new Yt(t?c*1.12:c,t?0:1),d=h.attributes.position;for(let u=0;u<d.count;u++){let f=d.getX(u),p=d.getY(u),_=d.getZ(u),m=1+Math.sin(f*5+e)*Math.cos(_*4+p*6)*0.17;d.setXYZ(u,f*m,p*m*0.85,_*m)}n.push(Ve(h.translate(Math.sin(a)*o,l,Math.cos(a)*o),"#ffffff",(u,f)=>0.5+0.5*Ma(f,3.4,8.6)))}let s=Ut(n);return s.computeVertexNormals(),s}function Vp(e=!1){let t=[Ve(new qe(0.14,0.34,3,6).translate(0,1.5,0),"#4b382b")];for(let i=0;i<6;i+=e?2:1){let s=2.35-i*0.36,r=new Jt(s,e?4.2:2.6,e?6:9,1,e),a=r.attributes.position;for(let o=0;o<a.count;o++)if(a.getY(o)<0){let l=Math.atan2(a.getX(o),a.getZ(o)),c=0.86+0.2*Math.sin(l*4.5+i*2);a.setXYZ(o,a.getX(o)*c,a.getY(o)-0.3*c,a.getZ(o)*c)}t.push(Ve(r.translate(0,3+i*1.5,0),"#ffffff",(o,l,c)=>0.45+0.55*Math.min(1,Math.hypot(o,c)/s)))}let n=Ut(t);return n.computeVertexNormals(),n}function du(){let e=[],t=[];for(let i=0;i<6;i++){let s=i*1.05,a=Math.sin(s*3)*0.22,o=Math.cos(s*2)*0.22,l=Math.cos(s)*0.07,c=Math.sin(s)*0.07,h=0.55+i%3*0.2;e.push(a-l,0,o-c,a+l,0,o+c,a+Math.sin(s)*0.28,h,o+Math.cos(s)*0.28),t.push(0.45,0.45,0.45,0.45,0.45,0.45,1.15,1.15,1.15)}let n=new dt;return n.setAttribute("position",new Fe(e,3)),n.setAttribute("normal",new Fe(e.map((i,s)=>s%3===1?1:0),3)),n.setAttribute("color",new Fe(t,3)),n}function RM(){let e=[],t=(i,s,r,a,o)=>e.push(Ve(new qe(0.24,0.24,i,7).rotateZ(Math.PI/2).rotateY(o?Math.PI/2:0).translate(s,r,a),"#8a5a3a"));for(let i=0;i<7;i++){let s=0.25+i*0.45;t(7.4,0,s,2.6),t(7.4,0,s,-2.6),t(5.8,3.4,s+0.22,0,1),t(5.8,-3.4,s+0.22,0,1)}let n=new qe(3.1,3.1,6.7,3,1).rotateX(Math.PI/2).rotateY(Math.PI/2).scale(1,0.62,1).translate(0,4.15,0);e.push(Ve(n,"#7a4e34"));for(let i of[-1,1])e.push(Ve(new st(8.6,0.22,4.5).rotateX(i*0.72).translate(0,4.75,i*1.65),"#4c5a4a"));return e.push(Ve(new st(0.9,3,0.9).translate(2,5.9,-0.9),"#77706c")),e.push(Ve(new st(1.3,2.3,0.2).translate(-1.4,1.2,2.85),"#3f2a1e")),Ut(e)}function xr({scene:e,track:t,bounds:n,clock:i,shade:s,shape:r,color:a,roughness:o=1,bumpy:l=0.8}){let[c,h,d,u]=n,p=c-240,_=d-240,m=Math.ceil((h-c+480)/gr),g=Math.ceil((u-d+480)/gr),v=new Float32Array((m+1)*(g+1)),M=new Float32Array(v.length),E=new Float32Array(v.length*3),S=[];for(let A=0;A<=g;A++)for(let N=0;N<=m;N++){let C=A*(m+1)+N,z=p+N*gr,P=_+A*gr,I=AM(t,z,P,r);if(v[C]=I.y,M[C]=I.dist,E.set([z,I.y,P],C*3),N<m&&A<g)S.push(C,C+m+1,C+1,C+1,C+m+1,C+m+2)}let T=new dt;T.setAttribute("position",new Bt(E,3)),T.setIndex(S),T.computeVertexNormals();let x=new xt({color:"#ffffff",roughness:o});x.onBeforeCompile=(A)=>{Object.assign(A.uniforms,s,{grain:Ln,time:i}),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vUp = normal;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW, vUp; uniform float time; ${Es} ${nl}`).replace("#include <color_fragment>",`vec4 clod = grainAt(vW.xz * 1.1);${a}
        vec3 bump = relief(clod, ${l.toFixed(2)}); // Relief und gebackene Schatten
        diffuseColor.rgb = c * mix(vec3(1.), SHADOW, shadeAt(vW.xz, clod.g, length(vViewPosition)));`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + mat3(viewMatrix) * bump);`)};for(let A=0;A<g;A+=il)for(let N=0;N<m;N+=il){let C=new dt,z=[],P=new ti,I=new D;for(let k of["position","normal"])C.setAttribute(k,T.attributes[k]);for(let k=A;k<Math.min(g,A+il);k++)for(let H=N;H<Math.min(m,N+il);H++){let ee=(k*m+H)*6;for(let B=ee;B<ee+6;B++)z.push(S[B]),P.expandByPoint(I.fromArray(E,S[B]*3))}C.setIndex(z),C.boundingSphere=P.getBoundingSphere(new di);let G=new tt(C,x);G.receiveShadow=!0,G.userData.land=!0,G.renderOrder=5,e.add(G)}return(A,N)=>{let C=(A-p)/gr,z=(N-_)/gr,P=Math.floor(C),I=Math.floor(z);if(P<0||I<0||P>=m||I>=g)return null;let G=I*(m+1)+P,k=C-P,H=z-I;return{y:sl(sl(v[G],v[G+1],k),sl(v[G+m+1],v[G+m+2],k),H),dist:M[G]}}}function Xp({scene:e,track:t,rnd:n,clock:i,shade:s,shadows:r,scatter:a,bounds:o,theme:l}){let[c,h,d,u]=o,f=xr({scene:e,track:t,bounds:o,clock:i,shade:s,shape:TM,color:`
        vec2 q = vW.xz; float patch1 = fbm(q * .06), fine = clod.g;
        vec3 grass = mix(vec3(.10, .15, .035), vec3(.24, .25, .06), fine);
        vec3 litter = mix(vec3(.26, .10, .025), vec3(.50, .25, .05), fbm(q * 2.3 + 5.));
        vec3 c = mix(grass, litter, smoothstep(.42, .62, patch1 + (fine - .5) * .3));
        vec2 cell = floor(q * 3.2); float leaf = step(.86, hash(cell)) * smoothstep(.42, .3, length(fract(q * 3.2) - .5)) * smoothstep(.5, .1, fwidth(q.x) * 3.);
        c = mix(c, mix(vec3(.75, .22, .03), vec3(.85, .55, .08), hash(cell + 3.)), leaf * .85);`}),p=(C)=>[c-C+n()*(h-c+C*2),d-C+n()*(u-d+C*2)],_=[],m=[];for(let C=0;C<500&&_.length<6;C++){let[z,P]=p(10),I=f(z,P);if(I.dist<t.edge+13||I.dist>t.edge+26||_.some((H)=>Math.hypot(H.x-z,H.z-P)<90))continue;let G=t.x.map((H,ee)=>[(H-z)**2+(t.z[ee]-P)**2,ee]).sort((H,ee)=>H[0]-ee[0])[0][1],k=Math.atan2(t.x[G]-z,t.z[G]-P);_.push({x:z,y:I.y-0.5,z:P,r:k,s:1.15}),m.push({x:z+Math.sin(k)*3.3+Math.cos(k)*1.5,y:I.y+1.7,z:P+Math.cos(k)*3.3-Math.sin(k)*1.5,r:k})}let g=new xt({vertexColors:!0,roughness:0.9,flatShading:!0});a(e,RM(),g,_,r),a(e,new st(1.4,1,0.1),new Gt({color:new pe("#ffc36b").multiplyScalar(1.8)}),m,!1);let v=[],M=[],E=[],S=[],T=[],x=["#d9541e","#e8962a","#c23b1c","#e6b93a","#a9842b","#7f8a35"],y=["#2f5a38","#274c33","#3d6637"],A=(C)=>C[Math.floor(n()*C.length)];for(let C=0;C<14000&&v.length+M.length+E.length<1500;C++){let[z,P]=p(170),I=f(z,P);if(!I||I.dist<t.edge+4.5)continue;if(I.dist>48&&n()<0.86)continue;if(_.some((H)=>Math.hypot(H.x-z,H.z-P)<10))continue;let G=Math.sin(z*0.021)+Math.cos(P*0.027),k={x:z,y:I.y-0.25,z:P,r:n()*6.28};if(G+n()*1.4>0.95)v.push({...k,s:1.25+n()*1.1,c:A(y)});else(n()<0.5?M:E).push({...k,s:1.05+n()*0.9,c:A(x)})}let N=new xt({vertexColors:!0,roughness:0.9,flatShading:!0});a(e,Vp(),N,v,r,1/0,Vp(!0)),a(e,Ts(0.4),N,M,r,1/0,Ts(0.4,!0)),a(e,Ts(2.1),N,E,r,1/0,Ts(2.1,!0));for(let C=0;C<t.length;C+=0.55){let z=n()<0.5?-1:1,P=vt(t,C,z*(t.edge+1+n()*n()*13)),I=f(P.x,P.z);if(I.dist<t.edge+0.7)continue;if(T.push({x:P.x,y:I.y-0.05,z:P.z,r:n()*6,s:0.8+n()*1.1,c:A(["#7d8a34","#a89a3f","#5f7a35","#b9873a"])}),n()<0.035&&I.dist>t.edge+2.5)S.push({x:P.x,y:I.y,z:P.z,r:n()*6,s:0.5+n()*1.2})}a(e,du(),new xt({vertexColors:!0,roughness:1,side:_t}),T,!1,140),a(e,new Gn(1,0).scale(1,0.65,0.8),new xt({color:"#7d7f78",roughness:0.95,flatShading:!0}),S,r,260),fu({scene:e,track:t,rnd:n,clock:i,theme:l})}function fu({scene:e,track:t,rnd:n,clock:i,theme:s}){let r=[],a=new D(...s.sun).normalize();for(let u=20;u<t.length;u+=34){let f=n()<0.5?-1:1,p=vt(t,u+n()*20,f*(t.edge+3+n()*9));r.push({x:p.x,y:p.y,z:p.z,w:1.6+n()*2.4})}let o=new $t(new mn(1,30).translate(0,13,0),new wt({transparent:!0,depthWrite:!1,blending:En,side:_t,uniforms:{time:i,c:{value:new pe(s.sunColor)}},vertexShader:"varying vec2 v; varying float d; void main(){ v = uv; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); d = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying float d; uniform float time; uniform vec3 c;
      void main(){ float x = 1. - abs(v.x * 2. - 1.); gl_FragColor = vec4(c * x * x * smoothstep(0., .3, v.y) * smoothstep(1., .55, v.y) * .07 * (.8 + .2 * sin(time * .7 + v.x * 9.)) * smoothstep(4., 22., d) * smoothstep(150., 60., d), 1.);${Qt} }`}),r.length),l=new Et,c=new D(0,1,0),h=new pn().setFromUnitVectors(c,new D(a.x,Math.max(0.9,a.y),a.z).normalize()),d=new pn().setFromAxisAngle(c,Math.atan2(a.x,a.z)+Math.PI/2);r.forEach((u,f)=>{l.position.set(u.x,u.y-1,u.z),l.quaternion.copy(h).multiply(d),l.scale.set(u.w,1,1),l.updateMatrix(),o.setMatrixAt(f,l.matrix)}),e.add(o)}function As(e,{count:t,colors:n,size:i,fall:s,sway:r,round:a=!1}){let o=new Float32Array(t*3),l=new Float32Array(t*3),c=new pe;for(let u=0;u<t;u++)o.set([Math.random()*70,Math.random()*30,Math.random()*70],u*3),c.set(n[u%n.length]),l.set([c.r,c.g,c.b],u*3);let h=new dt;h.setAttribute("position",new Bt(o,3)),h.setAttribute("aColor",new Bt(l,3));let d=new ar(h,new wt({transparent:!0,depthWrite:!1,uniforms:{time:e,scale:{value:600},size:{value:i},fall:{value:s},sway:{value:r}},vertexShader:`attribute vec3 aColor; varying vec3 vC; varying float vA, vR; uniform float time, scale, size, fall, sway;
      void main(){ vec3 b = vec3(70., 30., 70.), q = position; float k = position.x * 7. + position.z; q.y -= time * fall * (.7 + .3 * sin(k)); q.xz += sway * vec2(sin(time * .9 + k), cos(time * .7 + k * 1.3));
        q = mod(q - cameraPosition + b * .5, b) - b * .5 + cameraPosition; vec4 m = viewMatrix * vec4(q, 1.); vC = aColor; vR = time * 2.5 + k; vA = smoothstep(35., 22., -m.z) * smoothstep(1.5, 4., -m.z);
        gl_Position = projectionMatrix * m; gl_PointSize = size * scale / max(-m.z, 1.); }`,fragmentShader:a?`varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; gl_FragColor = vec4(vC, vA * (.25 + .75 * smoothstep(.55, .95, r) + smoothstep(.3, .0, length(gl_PointCoord - vec2(.35)))));${Qt} }`:`varying vec3 vC; varying float vA, vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vR), -sin(vR), sin(vR), cos(vR)) * p; p.y *= 1.4 + sin(vR * 1.3) * .7; if (length(p) > .42) discard; gl_FragColor = vec4(vC, vA);${Qt} }`}));return d.frustumCulled=!1,d}var _r=Math.PI*2,qp=Pn.smoothstep,CM={drop:0.45,blend:[8,34],wild:(e,t,n,i)=>e+(Math.sin(n*0.016+0.6)*Math.cos(i*0.014)*5+Math.sin(n*0.034-i*0.027)*1.6)*qp(t,20,90)+qp(t,110,240)*24},ii=[58,74],vr=Math.cos(0.32),yr=Math.sin(0.32),gu=0,IM=1,PM=2,LM=4;function pu(e,t){let n=Math.floor((e*vr+t*yr)/ii[0]),i=Math.floor((t*vr-e*yr)/ii[1]),s=((n*2+i*3)%6+6)%6;return s===3?gu:s}function rl(e,t,n,i){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let s=e.attributes.position,r=[],a=new pe(t),o=new pe(n);for(let l=0;l<s.count;l+=3){let[c,h,d]=[s.getX,s.getY,s.getZ].map((f)=>(f.call(s,l)+f.call(s,l+1)+f.call(s,l+2))/3),u=i(c,h,d)?o:a;for(let f=0;f<3;f++)r.push(u.r,u.g,u.b)}return e.setAttribute("color",new Fe(r,3)),e}var Ft=(e,t,n,i,s,r,a)=>Ve(new st(e,t,n).translate(i,s,r),a),Nn=(e,t,n,i,s,r,a,o)=>new Yt(e,t).scale(n,i,s).translate(r,a,o),Ji=(e)=>{let t=Ut(e);return t.computeVertexNormals(),t};function Yp(e,t,n,i=!1){let s=(l,c,h)=>Math.sin(l*2.6+1.1)*Math.cos(h*2.3+(l>0?0.6:2.4))+Math.sin(c*3+h*1.7)*0.45>0.02,r=n?0.62:2,a=n?1.95:1.8,o=[rl(Nn(1,i?1:2,0.66,0.66,1.3,0,1.45,0),e,t,s),rl(new qe(0.27,0.42,1,i?5:8).rotateX(n?2.25:0.85).translate(0,n?1.1:1.78,1.32),e,t,()=>!0),Ve(Nn(0.36,i?0:1,0.85,0.9,1.25,0,r,a),t),Ve(Nn(0.25,i?0:1,1,0.8,0.9,0,r-0.12,a+0.4),"#e8a99a")];for(let l of[-1,1])for(let c of[-0.8,0.8])o.push(Ft(0.24,1.3,0.26,l*0.36,0.67,c,e),Ft(0.26,0.16,0.28,l*0.36,0.08,c,"#2b2522"));if(!i){o.push(Ve(Nn(0.3,1,1,0.8,1.1,0,0.85,-0.55),"#eeb0a4"),Ft(0.07,1,0.07,0,1.15,-1.24,e),Ft(0.15,0.28,0.15,0,0.6,-1.24,t));for(let l of[-1,1])o.push(Ve(Nn(0.17,0,1.5,0.55,0.8,l*0.44,r+0.14,a-0.12),t)),o.push(Ve(new Jt(0.07,0.34,5).rotateZ(-l*0.5).translate(l*0.22,r+0.42,a-0.1),"#efe6cf")),o.push(Ft(0.08,0.11,0.08,l*0.24,r+0.12,a+0.3,"#ffffff"),Ft(0.06,0.07,0.05,l*0.255,r+0.12,a+0.35,"#0b0908"));o.push(Ve(new qe(0.09,0.15,0.22,6).translate(0,n?0.72:1.55,n?1.62:1.56),"#e0a92e"))}return Ji(o)}function Zp(e=!1){let t=[Ve(Nn(0.62,e?0:1,1,0.9,1.3,0,0.95,0),"#f1ebdd"),Ve(Nn(0.27,e?0:1,0.8,1,1.2,0,1.2,0.9),"#2c2626")];if(!e){for(let n=0;n<9;n++){let i=n*2.4;t.push(Ve(Nn(0.3,0,1,1,1,Math.sin(i)*0.42,1.1+Math.cos(n*1.7)*0.28,-0.6+n*0.15),n%2?"#fffaf0":"#e4dccb"))}t.push(Ve(Nn(0.24,0,1,0.7,1,0,1.46,0.78),"#fffaf0"));for(let n of[-1,1])t.push(Ve(Nn(0.12,0,1.7,0.5,0.8,n*0.32,1.26,0.8),"#2c2626"))}for(let n of[-1,1])for(let i of[-0.45,0.45])t.push(Ft(0.13,0.75,0.13,n*0.3,0.375,i,"#2c2626"));return Ji(t)}function DM(){let e=[Ve(Nn(0.6,1,0.85,0.8,1.35,0,0.78,0),"#eea1a0"),Ve(Nn(0.38,1,1,0.95,1,0,0.92,0.85),"#f1aaa8"),Ve(new qe(0.17,0.19,0.2,8).rotateX(Math.PI/2).translate(0,0.86,1.25),"#d97c80"),Ve(new on(0.1,0.03,4,8).translate(0,0.95,-0.84),"#e58f90")];for(let t of[-1,1]){e.push(Ve(new Jt(0.14,0.26,4).rotateX(0.5).translate(t*0.22,1.3,0.85),"#e08a8c"),Ft(0.06,0.08,0.05,t*0.17,1.03,1.19,"#1a1010"));for(let n of[-0.45,0.45])e.push(Ft(0.17,0.66,0.17,t*0.26,0.33,n,"#d98888"))}return Ji(e)}function NM(){let i=[Ft(9,5,12,0,2.5,0,"#a8321f")],s=new ra([[-4.5,0],[4.5,0],[3.3,2.4],[0,4.1],[-3.3,2.4]].map(([r,a])=>new ce(r,a)));i.push(Ve(new aa(s,{depth:12,bevelEnabled:!1}).translate(0,5,-6),"#a8321f"));for(let r of[-1,1])i.push(Ve(new st(2.95,0.25,13).rotateZ(-r*1.1).translate(r*4.05,6.2,0),"#59463f")),i.push(Ve(new st(4,0.25,13).rotateZ(-r*0.475).translate(r*1.72,8.35,0),"#59463f")),i.push(Ft(0.3,3.9,0.12,r*2,1.95,6.08,"#f2ece0"),Ft(0.3,5,0.12,r*4.4,2.5,6.06,"#f2ece0")),i.push(Ve(new st(0.26,5.3,0.1).rotateZ(r*0.8).translate(0,1.95,6.07),"#f2ece0"));return i.push(Ft(4.3,0.3,0.12,0,3.9,6.08,"#f2ece0"),Ft(1.7,1.7,0.14,0,6.4,6.06,"#f2ece0"),Ft(1.3,1.3,0.16,0,6.4,6.08,"#3a2016")),i.push(Ve(new qe(2,2,11,14).translate(7.6,5.5,-2),"#c4c9cc",(r,a)=>Math.floor(a/1.1)%2?1:0.86),Ve(new Pt(2.05,14,6,0,_r,0,Math.PI/2).translate(7.6,11,-2),"#8f989e")),Ji(i)}function UM(){let e=[Ft(0.9,0.75,2,0,1.25,1.1,"#3f8f3a"),Ft(1.2,0.5,1.5,0,1,-0.6,"#3f8f3a"),Ft(1.35,0.12,1.4,0,2.75,-0.5,"#f2ece0"),Ft(1.15,1.1,1.2,0,2.1,-0.5,"#9fc6cf"),Ft(0.12,0.9,0.12,0.3,2,1.3,"#333333")],t=(n,i,s,r)=>e.push(Ve(new qe(n,n,i,12).rotateZ(Math.PI/2).translate(s,n,r),"#1d1b1a"),Ve(new qe(n*0.5,n*0.5,i+0.06,8).rotateZ(Math.PI/2).translate(s,n,r),"#f2c230"));for(let n of[-1,1]){t(0.95,0.45,n*0.95,-0.8),t(0.55,0.3,n*0.75,1.5);for(let i of[-3.6,-6])t(0.5,0.25,n*1.1,i)}return e.push(Ft(2.3,0.2,4.6,0,1.05,-4.8,"#7a5534"),Ft(0.12,0.12,1.4,0,0.85,-2,"#333333"),Ve(Nn(1,1,1.25,0.95,2.3,0,1.9,-4.8),"#d9b34a")),Ji(e)}function FM(){let e=[Ve(new qe(0.05,0.07,2.1,4,1,!0).translate(0,1.05,0),"#4d7a2c"),Ve(new fi(0.2,6).translate(0,2.2,0.13),"#4a2a12"),Ve(new fi(0.52,9).translate(0,2.2,0.08),"#f5b81a")];for(let t of[-1,1])e.push(Ve(new fi(0.34,4).scale(1.4,0.6,1).rotateX(-1).translate(t*0.4,0.9+t*0.2,0),"#5b8f34"));return Ji(e)}var OM=()=>Ji([0,1.05,2.1].map((e)=>Ve(new mn(1,2.4,1,1).translate(0,1.2,0).rotateY(e),"#ffffff",(t,n)=>0.4+n*0.32)).concat(Ve(new Jt(0.12,0.7,4).translate(0,2.4,0),"#e8cf7a")));function mu(e,t){let n=new xt({vertexColors:!0,roughness:0.9,flatShading:!0});return n.onBeforeCompile=(i)=>{Object.assign(i.uniforms,{time:e,headFrom:{value:t}}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float time, headFrom;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * 1.7 + instanceMatrix[3].z, nod = smoothstep(headFrom, headFrom + .5, position.z);
      transformed.y += nod * (sin(time * 1.3 + ph) * .1 + max(0., sin(time * .37 + ph)) * .16); transformed.x += nod * sin(time * .6 + ph * 1.3) * .14;
      if (position.z < -1.1) transformed.x += sin(time * 3. + ph) * .22 * (1. - smoothstep(.6, 1.35, position.y));`)},n}function $p({scene:e,track:t,rnd:n,clock:i,shade:s,shadows:r,scatter:a,bounds:o,updates:l}){let c=xr({scene:e,track:t,bounds:o,clock:i,shade:s,shape:CM,color:`
        vec2 q = vW.xz, r = vec2(q.x * ${vr.toFixed(6)} + q.y * ${yr.toFixed(6)}, q.y * ${vr.toFixed(6)} - q.x * ${yr.toFixed(6)}) / vec2(${ii[0]}., ${ii[1]}.);
        vec2 id = floor(r), f = fract(r); float kind = mod(id.x * 2. + id.y * 3., 6.), fine = clod.g, wide = fbm(q * .07);
        vec3 meadow = mix(vec3(.10, .23, .03), vec3(.23, .37, .06), fine * .6 + wide * .4), c = meadow;
        float row = f.x * ${ii[0]}., soft = 1. - smoothstep(.15, .5, fwidth(row) / 1.6), furrow = .5 + .5 * sin(row * 3.927) * soft;
        if (kind == 1.) c = mix(vec3(.50, .33, .09), vec3(.72, .53, .19), furrow * .6 + fine * .4);
        else if (kind == 2.) c = mix(vec3(.09, .10, .03), vec3(.16, .27, .04), furrow * .6 + fine * .4);
        else if (kind == 4.) c = mix(vec3(.13, .15, .03), vec3(.42, .34, .04), furrow * .5 + fine * .4);
        else if (kind == 5.) c = mix(vec3(.15, .075, .035), vec3(.30, .165, .085), furrow * .7 + fine * .3);
        vec2 e = min(f, 1. - f) * vec2(${ii[0]}., ${ii[1]}.); c = mix(meadow * .8, c, smoothstep(1., 2.4, min(e.x, e.y) + fine));`}),h=new xt({vertexColors:!0,roughness:0.9,flatShading:!0}),d=t.edge,u=(B,F,J,Z)=>B.every((W)=>Math.hypot(W.x-F,W.z-J)>Z),f=(B,F,J)=>{let Z=vt(t,B,(n()<0.5?-1:1)*(d+F+n()*J)),W=c(Z.x,Z.z);return W&&W.dist>d+F-1?{x:Z.x,y:W.y,z:Z.z,dist:W.dist,h:Z.h}:null},p=[],_=[];for(let B=0;B<300&&p.length<6;B++){let F=f(n()*t.length,17,8);if(!F||F.dist<d+16||!u(p,F.x,F.z,120))continue;let J=t.x.map((W,j)=>[(W-F.x)**2+(t.z[j]-F.z)**2,j]).sort((W,j)=>W[0]-j[0])[0][1],Z=Math.atan2(t.x[J]-F.x,t.z[J]-F.z);p.push({x:F.x,y:F.y-0.6,z:F.z,r:Z});for(let W=0;W<5;W++){let j=Z+1.5+n()*0.5,de=9+n()*5,Ce=F.x-Math.sin(j)*de,Ie=F.z-Math.cos(j)*de,xe=c(Ce,Ie);if(xe.dist>d+4)_.push({x:Ce,y:xe.y-0.05,z:Ie,r:n()*_r,s:0.95+n()*0.4})}}a(e,NM(),h,p,r),a(e,DM(),mu(i,0.6),_,r,200);let m=[[],[],[]],g=[],v=[];for(let B=0;B<900&&v.length<26;B++){let F=f(n()*t.length,7,24);if(!F||pu(F.x,F.z)!==gu||!u(v,F.x,F.z,34)||!u(p,F.x,F.z,26))continue;v.push(F);let J=v.length%4===0,Z=[];for(let W=0;W<24&&Z.length<(J?8:5);W++){let j=F.x+(n()-0.5)*24,de=F.z+(n()-0.5)*24,Ce=c(j,de);if(!Ce||Ce.dist<d+4||pu(j,de)!==gu||!u(Z,j,de,J?2.6:4.5))continue;let Ie={x:j,y:Ce.y-0.06,z:de,r:n()*_r,s:J?1+n()*0.3:1.05+n()*0.3};if(Z.push(Ie),J)g.push(Ie);else m[Math.floor(n()*3)].push(Ie)}}let M=mu(i,1);[["#f4f0e8","#1d1a1a",!0],["#f3e6d0","#9a4d22",!0],["#f4f0e8","#1d1a1a",!1]].forEach(([B,F,J],Z)=>a(e,Yp(B,F,J),M,m[Z],r,260,Yp(B,F,J,!0))),a(e,Zp(),mu(i,0.7),g,r,220,Zp(!0));let E=[],S=[],T=[],x=[],y=[[],[]];for(let B=0;B<5200;B++){let F=f(n()*t.length,3,30);if(!F||!u(p,F.x,F.z,15))continue;let J=pu(F.x,F.z),Z={x:F.x,y:F.y-0.05,z:F.z};if(J===LM&&E.length<420)E.push({...Z,r:0.6+(n()-0.5)*0.7,s:0.9+n()*0.4});else if(J===PM&&S.length<620)S.push({...Z,r:n()*3,s:0.85+n()*0.35,c:n()<0.5?"#7fae3c":"#94bd48"});else if(J===IM&&T.length<70&&F.dist>d+5&&u(T,F.x,F.z,7))T.push({...Z,y:Z.y+1.15,r:n()*_r})}for(let B=0;B<t.length;B+=1.1){let F=f(B,1,5);if(F)x.push({x:F.x,y:F.y-0.05,z:F.z,r:n()*6,s:0.8+n(),c:["#8fb54a","#a8bd55","#6f9a3a"][Math.floor(n()*3)]})}let[A,N,C,z]=o;for(let B=0;B<3000&&y[0].length+y[1].length<260;B++){let F=A-150+n()*(N-A+300),J=C-150+n()*(z-C+300),Z=c(F,J),W=(F*vr+J*yr)/ii[0],j=(J*vr-F*yr)/ii[1],de=Math.min(Math.abs(W-Math.round(W))*ii[0],Math.abs(j-Math.round(j))*ii[1]);if(!Z||Z.dist<d+7||de>3&&Z.dist<120||!u(p,F,J,17))continue;y[B%2].push({x:F,y:Z.y-0.25,z:J,r:n()*_r,s:0.95+n()*0.7,c:["#5f9a3a","#77ad44","#4b8437","#8fb84c"][Math.floor(n()*4)]})}let P=new xt({vertexColors:!0,roughness:0.95,side:_t});a(e,FM(),P,E,!1,170),a(e,OM(),P,S,!1,170),a(e,du(),P,x,!1,110),a(e,rl(new qe(1.2,1.2,1.7,16).rotateZ(Math.PI/2),"#d8ae48","#b98a30",(B)=>Math.abs(B)>0.84),h,T,r,320),y.forEach((B,F)=>a(e,Ts(0.4+F*1.7),h,B,r,1/0,Ts(0.4+F*1.7,!0)));let I=[];for(let B=0;B<400&&I.length<5;B++){let F=f(n()*t.length,21,14);if(F&&F.dist>d+20&&u(p,F.x,F.z,34)&&u(I,F.x,F.z,130))I.push({x:F.x,z:F.z,o:n()*_r,r:13})}let G=new $t(UM(),h,I.length),k=new Et;G.frustumCulled=!1,G.castShadow=r,k.rotation.order="YXZ",l.push((B)=>{I.forEach((F,J)=>{let Z=(xe)=>{let je=F.x+Math.sin(xe)*F.r,Ze=F.z+Math.cos(xe)*F.r;return[je,c(je,Ze).y,Ze]},W=F.o+B*0.24,[j,de,Ce]=Z(W),Ie=Z(W+0.15)[1];k.position.set(j,de,Ce),k.rotation.set(-Math.atan2(Ie-de,F.r*0.15),W+Math.PI/2,0),k.scale.setScalar(1.15),k.updateMatrix(),G.setMatrixAt(J,k.matrix)}),G.instanceMatrix.needsUpdate=!0});let H=new tt(Ji([rl(new Yt(9,3).scale(1,1.12,1).translate(0,16,0),"#f6f1e8","#211d1d",(B,F,J)=>Math.sin(B*0.42+1)*Math.cos(J*0.38+F*0.12)+Math.sin(F*0.4+B*0.2)*0.5>0.35),Ft(2.4,1.8,2.4,0,0.9,0,"#8a5a32"),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([B,F])=>Ft(0.09,6.5,0.09,B*1.1,4.6,F*1.1,"#5b4632")),Ve(new qe(2.7,1.5,1.6,10,1,!0).translate(0,6.6,0),"#d8574a")]),h);H.userData.moves=!0;let ee=vt(t,t.length*0.16,-62);l.push((B)=>{H.position.set(ee.x+Math.sin(B*0.05)*18,ee.y+34+Math.sin(B*0.3)*2,ee.z+Math.cos(B*0.04)*18),H.rotation.y=B*0.05}),e.add(G,H)}var ol=Pn.smoothstep,Rs=Math.PI*2,al=(e={})=>new xt({vertexColors:!0,roughness:0.9,flatShading:!0,...e}),xu=([e,t,n,i],s,r)=>[e-r+s()*(t-e+r*2),n-r+s()*(i-n+r*2)];function ll(e,t,n=1){let i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Math.sin(r*2.3+n)*Math.cos(o*2.7+a*1.9)+Math.sin(a*3.1+r*1.3+n*2)*0.6;i.setXYZ(s,r*(1+l*t),a,o*(1+l*t))}return e}var BM=(e)=>{let t=Math.floor(e/9),n=e/9-t;return(t+ol(n,0.45,0.95))*9},zM={drop:0.5,blend:[5,22],wild:(e,t,n,i)=>e+BM(ol(t+Math.sin(n*0.05)*9+Math.cos(i*0.043)*9,24,105)*58)+Math.sin(n*0.09)*Math.cos(i*0.08)*1.2};function HM(){let e=(n,i,s,r,a)=>Ve(new Xi(n,i,3,9).translate(s,r,a),"#4f7a3d",(o,l,c)=>0.75+0.35*Math.abs(Math.sin(Math.atan2(o-s,c-a)*4.5))),t=(n,i,s)=>[Ve(new Xi(0.27,0.9,3,8).rotateZ(Math.PI/2).translate(n*0.75,i,0),"#456c36"),e(0.28,s,n*1.3,i+s/2,0)];return Ut([e(0.45,4.6,0,2.5,0),...t(1,2.2,1.7),...t(-1,2.9,1.2)])}function GM(e){let t=[],n=0;for(let i=0;i<6;i++){let s=i===5?1.5:1.35-i*0.13+(i*7+e)%3*0.16,r=1.1+(i*5+e)%4*0.35;t.push(Ve(ll(new qe(s*0.9,s,r,9,1).toNonIndexed(),0.1,e+i).translate(0,n+r/2,0),["#a5482a","#c9703f","#8c3420"][i%3])),n+=r}return Ut(t)}function kM(){let e=[],t=0;for(let[n,i,s]of[[1.25,0.28,"#b5623a"],[1.02,0.16,"#8f3a22"],[0.96,0.2,"#c27a4b"],[0.9,0.13,"#9b4326"],[0.86,0.22,"#c9824f"]])e.push(Ve(ll(new qe(n*0.94,n,i,20,1).toNonIndexed(),0.09,t*9),s).translate(0,t+i/2,0)),t+=i;return Ut(e)}function Qp({scene:e,track:t,rnd:n,clock:i,shade:s,shadows:r,scatter:a,nearest:o,bounds:l}){let c=xr({scene:e,track:t,bounds:l,clock:i,shade:s,bumpy:1.3,shape:zM,color:`
        vec2 q = vW.xz; float fine = fbm(q * 1.1), wide = fbm(q * .05); float flatness = smoothstep(.72, .93, normalize(vUp).y);
        float b = fract(vW.y * .16 + wide * .5), t = fract(vW.y * .055 + wide * .3);
        vec3 rock = mix(vec3(.50, .16, .06), vec3(.72, .34, .15), smoothstep(.15, .5, b)); rock = mix(rock, vec3(.34, .09, .05), smoothstep(.7, .8, b)); rock = mix(rock, vec3(.80, .54, .33), smoothstep(.8, .9, t) * .7);
        rock *= .7 + .5 * fbm(vec2(q.x + q.y, vW.y * .7) * .8);
        vec3 sand = mix(vec3(.62, .30, .13), vec3(.80, .48, .24), wide * .7 + fine * .4); sand *= .92 + .08 * sin(q.x * 1.7 + q.y * .9 + fine * 5.);
        vec3 c = mix(rock, sand, flatness);`}),h=al(),d=[];for(let S=0;S<400&&d.length<26;S++){let[T,x]=xu(l,n,225),y=o(t,T,x),A=14+n()*26;if(y.dist<A*1.4+40||d.some((N)=>Math.hypot(N.x-T,N.z-x)<(N.s[0]+A)*1.2))continue;d.push({x:T,y:(c(T,x)?.y??y.y+40)-8,z:x,r:n()*Rs,s:[A,34+n()*44,A*(0.7+n()*0.5)]})}a(e,kM(),h,d,r);let u=ll(new on(t.edge+7,4.2,9,26,Math.PI).toNonIndexed(),0.06,3).scale(1,0.95,1.5);Ve(u,"#ffffff");let f=[],p=new pe,_=u.attributes.position;for(let S=0;S<_.count;S+=3){p.set(["#a5482a","#c9703f","#8c3420","#d18a55"][Math.floor((_.getY(S)+40)/2.2)%4]);for(let T=0;T<3;T++)f.push(p.r,p.g,p.b)}u.setAttribute("color",new Fe(f,3)),u.computeVertexNormals(),a(e,u,h,[0.13,0.5,0.78].map((S)=>{let T=vt(t,S*t.length);return{x:T.x,y:T.y-3,z:T.z,r:T.h}}),r);let m=[],g=[[],[]],v=[],M=[];for(let S=6;S<t.length;S+=2.2){let T=n()<0.5?-1:1,x=vt(t,S,T*(t.edge+3.5+n()*n()*34)),y=c(x.x,x.z);if(!y||y.dist<t.edge+3)continue;let A={x:x.x,y:y.y-0.2,z:x.z,r:n()*Rs},N=n();if(Math.abs((c(x.x+3,x.z+3)?.y??y.y)-y.y)>2.4)continue;if(N<0.2)m.push({...A,s:0.8+n()*0.8});else if(N<0.29&&y.dist>t.edge+9)g[v.length%2].push({...A,y:A.y-0.6,s:1.1+n()*1.5});else if(N<0.5)v.push({...A,s:0.5+n()*1.6,c:n()<0.5?"#a9593a":"#c47d52"});else M.push({...A,s:0.6+n()*0.9,c:["#9a8a4a","#7f7f45","#b59a58"][Math.floor(n()*3)]})}a(e,HM(),al({flatShading:!1}),m,r),g.forEach((S,T)=>a(e,GM(T*2+1),h,S,r)),a(e,new Gn(1,0).scale(1.1,0.75,0.9),new xt({roughness:0.95,flatShading:!0}),v,r,300);let E=Ut(Array.from({length:9},(S,T)=>new Jt(0.07,1.3,3).translate(0,0.6,0).rotateZ(0.35+T%3*0.3).rotateY(T*0.7)));a(e,E,new xt({roughness:1}),M,!1,200)}var WM={drop:7,blend:[8,34],wild:(e,t,n,i)=>e-9+Math.sin(n*0.03)*Math.cos(i*0.026)*5+ol(t,45,200)*30};function Jp(e){let t=[],n=(i,s,r,a,o,l,c,h)=>{let d=new D(a,1,o).normalize(),u=new D(i,s,r).addScaledVector(d,l),f=new qe(c*0.7,c,l,6).translate(0,l/2,0).applyQuaternion(new pn().setFromUnitVectors(new D(0,1,0),d)).translate(i,s,r);if(t.push(Ve(f,"#ffffff",(p,_)=>0.55+_*0.13)),h)for(let p=0;p<3;p++){let _=p*2.1+e+h;n(u.x,u.y,u.z,a+Math.sin(_)*0.75,o+Math.cos(_)*0.75,l*0.72,c*0.68,h-1)}};return n(0,0,0,0.1,0,1.3,0.3,2),Ut(t)}var VM=()=>Ut([[0,0,2.6,0.5],[0.8,0.3,1.8,0.4],[-0.6,0.6,2.1,0.42],[0.1,-0.8,1.4,0.36]].map(([e,t,n,i])=>Ve(new qe(i*1.25,i*0.75,n,9,1,!0).translate(e,n/2,t),"#ffffff",(s,r)=>0.45+r/n*0.7))),Kp=(e=4)=>{let t=new Yt(1,e).scale(1,0.7,1);return Ve(t,"#ffffff",(n,i,s)=>0.62+0.4*Math.abs(Math.sin(n*9+Math.sin(s*8)*1.6+i*5)))};function jp(e){let t=new Pt(1,40,8,0,Math.PI,0,Math.PI/2),n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=Math.hypot(s,a),l=1+Math.cos(Math.atan2(s,a)*11)*0.07*o;n.setXYZ(i,s*l*1.15,r*0.42,a*l)}return t.computeVertexNormals(),e>0?t.rotateX(-e):t.scale(1,-1,1)}function em(e){let{scene:t,track:n,rnd:i,clock:s,shade:r,shadows:a,scatter:o,bounds:l,updates:c}=e,h=xr({scene:t,track:n,bounds:l,clock:s,shade:r,shape:WM,color:`
        vec2 q = vW.xz; float fine = fbm(q * .8), wide = fbm(q * .045);
        vec3 c = mix(vec3(.30, .30, .22), vec3(.50, .46, .32), wide); c *= .86 + .14 * sin(q.x * 1.9 + q.y * 1.1 + fine * 6.);
        c = mix(c, vec3(.07, .20, .17), smoothstep(.55, .75, fbm(q * .09 + 9.)) * .75);
        vec2 w = q * .22; float k = abs(sin(w.x * 1.3 + noise(w + time * .35) * 4.) + sin(w.y * 1.5 + noise(w * 1.3 - time * .3) * 4.));
        c += vec3(.22, .50, .44) * pow(1. - clamp(k * .9, 0., 1.), 4.) * .8;`}),d=["#ff7a6b","#ff9ec7","#ffc24d","#b48cff","#5fe0c0","#ff5f8f"],u=()=>d[Math.floor(i()*d.length)],f=[[],[],[],[]],p=[],_=[];for(let J=0;J<9000&&f.flat().length<900;J++){let[Z,W]=xu(l,i,60),j=h(Z,W);if(!j||j.dist<3||j.dist>55&&i()<0.8)continue;if(Math.sin(Z*0.055)+Math.cos(W*0.049)+i()*1.3<0.7)continue;let de=(0.8+i()*1.3)*(j.dist>n.edge+4?1.7:0.8),Ce={x:Z,y:j.y-0.2,z:W,r:i()*Rs,c:u()},Ie=Math.floor(i()*5);if(Ie<4)f[Ie].push({...Ce,s:de});else _.push({...Ce,s:de*1.3,c:"#4d7476"})}let m=al({roughness:0.65,side:_t,flatShading:!1});[Jp(0.3),Jp(1.7),VM(),Kp()].forEach((J,Z)=>o(t,J,m,f[Z],a,1/0,Z===3?Kp(1):null)),o(t,new Gn(1.3,1),new xt({roughness:1,flatShading:!0}),_,a);for(let J=0;J<n.length;J+=1.5){let Z=i()<0.5?-1:1,W=vt(n,J,Z*(n.edge+5+i()*26)),j=h(W.x,W.z);if(!j||j.dist<n.edge+4||Math.sin(J*0.045)<-0.1)continue;p.push({x:W.x,y:j.y-0.3,z:W.z,r:i()*Rs,s:[1+i()*0.8,9+i()*15,1],c:i()<0.5?"#3f8f4a":"#6d9a3a"})}let g=Ut([0,1.1,2.2].map((J)=>new mn(0.75,1,1,10).translate(0,0.5,0.25).rotateY(J))),v=g.attributes.position;for(let J=0;J<v.count;J++){let Z=v.getY(J),W=Math.sin(Math.min(1,Z*1.15+0.1)*Math.PI)*0.8+0.2;v.setX(J,v.getX(J)*W),v.setZ(J,v.getZ(J)*W)}let M=new xt({roughness:0.7,side:_t});M.onBeforeCompile=(J)=>{J.uniforms.time=s,J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .2; transformed.x += sin(time * 1.1 + ph + position.y * 3.5) * position.y * 1.1; transformed.z += cos(time * .8 + ph + position.y * 2.5) * position.y * .8;`)},o(t,g,M,p,!1);let E=jp(0),S=jp(0.75),T=new Ri({color:"#f7c9d6",roughness:0.35,clearcoat:0.6,side:_t}),x=[0.03,0.19,0.4,0.58,0.7,0.88].map((J,Z)=>{let W=Z%2?-1:1,j=vt(n,J*n.length,W*(n.edge+8));return{x:j.x,y:j.y-1.4,z:j.z,r:j.h+W*Math.PI/2,s:4.6}});o(t,E,T,x,a),o(t,S,T,x,a),o(t,new Pt(0.3,20,14),new Gt({color:new pe("#fff3df").multiplyScalar(1.5)}),x.map((J)=>({...J,x:J.x+Math.sin(J.r)*2.2,y:J.y+0.9,z:J.z+Math.cos(J.r)*2.2})),!1),o(t,ll(new qe(1,1.5,12,9,4),0.12),new xt({color:"#4d7476",roughness:1,flatShading:!0}),x.map((J)=>({...J,x:J.x+Math.sin(J.r)*1.5,z:J.z+Math.cos(J.r)*1.5,y:J.y-7.7,s:[3,1,3]})),a);let y=new Pt(0.5,10,7).scale(0.34,0.62,1.25),A=new Jt(0.42,0.7,4).scale(0.3,1,1).rotateX(Math.PI/2).translate(0,0,-0.85),N=Ut([y,A]),C=9,z=16,P=new $t(N,new xt({roughness:0.35,metalness:0.25}),C*z),I=Array.from({length:C},(J,Z)=>({p:vt(n,(Z+0.5)/C*n.length,(Z%2?1:-1)*16),r:15+i()*12,v:(0.22+i()*0.12)*(Z%2?1:-1),y:7+i()*6,c:["#ffb12e","#ff6b5b","#f4f7ff","#ffe14d"][Z%4]})),G=Array.from({length:z},()=>[i()*0.42,(i()-0.5)*3.5,(i()-0.5)*6,i()*6]);I.forEach((J,Z)=>G.forEach((W,j)=>P.setColorAt(Z*z+j,new pe(J.c)))),P.frustumCulled=!1;let k=new Gt({color:new pe("#ff9ee6").multiplyScalar(0.8),transparent:!0,opacity:0.5,depthWrite:!1,side:_t}),H=Ut([new Pt(1,14,7,0,Rs,0,Math.PI/2),...Array.from({length:6},(J,Z)=>new qe(0.05,0.02,2.6,4,1).translate(Math.sin(Z*1.05)*0.55,-1.2,Math.cos(Z*1.05)*0.55))].map((J)=>J.toNonIndexed())),ee=Array.from({length:34},(J,Z)=>{let W=vt(n,Z/34*n.length+i()*20,(i()<0.5?-1:1)*(n.edge+5+i()*20));return{x:W.x,y:W.y+4+i()*11,z:W.z,s:0.9+i()*1.3,o:i()*Rs}}),B=new $t(H,k,ee.length);B.frustumCulled=!1,t.add(P,B);let F=new Et;c.push((J)=>{I.forEach((Z,W)=>G.forEach(([j,de,Ce,Ie],xe)=>{let je=(J*Math.abs(Z.v)-j)*Math.sign(Z.v)+W,Ze=Z.r+Ce;F.position.set(Z.p.x+Math.cos(je)*Ze,Z.p.y+Z.y+de+Math.sin(J*1.3+Ie)*0.4,Z.p.z+Math.sin(je)*Ze),F.rotation.set(0,Math.atan2(-Math.sin(je)*Z.v,Math.cos(je)*Z.v)+Math.sin(J*9+Ie)*0.16,0),F.scale.setScalar(1.15),F.updateMatrix(),P.setMatrixAt(W*z+xe,F.matrix)})),ee.forEach((Z,W)=>{let j=Math.sin(J*1.6+Z.o);F.position.set(Z.x,Z.y+Math.sin(J*0.4+Z.o)*1.6,Z.z),F.rotation.set(0,Z.o,0),F.scale.set(Z.s*(1+j*0.13),Z.s*(1-j*0.16),Z.s*(1+j*0.13)),F.updateMatrix(),B.setMatrixAt(W,F.matrix)}),P.instanceMatrix.needsUpdate=B.instanceMatrix.needsUpdate=!0}),fu(e)}function tm({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o,updates:l,theme:c}){let h=c.seaY,d=[],u=[],f=(P,I,G,k,H)=>{for(let ee=0;ee<k;ee++){let B=ee*2.4,F=Math.sqrt(ee/k)*H,J=P+Math.cos(B)*F,Z=I+Math.sin(B)*F,W=a(t,J,Z),j=1.5+n()*1.1,de=G-F*0.9-n()*5;if(W.dist<t.edge+j+2.5)de=Math.min(de,W.y-4-n()*3);if(de<h+1)continue;let Ce=0.75+n()*0.5;if(d.push({x:J,y:h-1,z:Z,r:0.3,s:[j,de-h+1,j],c:new pe("#5a5054").multiplyScalar(Ce)}),n()<0.06)u.push({x:J,y:de+0.03,z:Z,r:0.3,s:[j*0.8,0.12,j*0.8]})}};for(let P=0;P<t.length;P+=26){let I=vt(t,P);if(!t.gaps.some(([G,k])=>P>G-8&&P<k+8))f(I.x,I.z,I.y-3,13,6)}for(let P=12;P<t.length;P+=21){let I=n()<0.5?-1:1,G=t.edge+13+n()*20,k=vt(t,P,I*G);if(a(t,k.x,k.z).dist>t.edge+9)f(k.x,k.z,k.y+5+n()*17,30,10)}for(let P=0;P<200&&d.length<2300;P++){let[I,G]=xu(o,n,150);if(a(t,I,G).dist>50)f(I,G,4+n()*46,34,12)}let p=Ve(new qe(1,1.04,1,6).translate(0,0.5,0),"#ffffff",(P,I)=>0.45+0.65*I);r(e,p,al({roughness:0.75,metalness:0.15}),d,s),r(e,new qe(1,1,1,6),new Gt({color:new pe("#ff6a1c").multiplyScalar(1.7)}),u,!1);let _=10,m=o[3]+250,g=210,v=new qe(34,235,g,72,26,!0),M=v.attributes.position;for(let P=0;P<M.count;P++){let I=M.getX(P),G=M.getY(P),k=M.getZ(P),H=Math.atan2(I,k),ee=G/g+0.5,B=(1-0.32*Math.sin(ee*Math.PI))*(1+Math.sin(H*13+ee*3)*0.035+Math.sin(H*5+1)*0.06);M.setXYZ(P,I*B,G+Math.sin(H*7)*5*ee,k*B)}v.computeVertexNormals();let E=new wt({fog:!1,side:_t,uniforms:{time:i,fogC:{value:new pe(c.fog)}},vertexShader:"varying vec2 v; varying vec3 n; void main(){ v = uv; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; varying vec3 n; uniform float time; uniform vec3 fogC;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float x = v.x * 26. + (ns(v * vec2(18., 9.)) - .5) * 2.4 * (1.2 - v.y); float lane = step(.6, h(vec2(floor(x), 4.)));
        float w = (.10 + .16 * v.y) * lane; float s = smoothstep(w, w * .25, abs(fract(x) - .5)) * smoothstep(h(vec2(floor(x), 9.)) * .55, h(vec2(floor(x), 9.)) * .55 + .12, v.y);
        float flow = .65 + .5 * ns(vec2(x * 3., v.y * 26. + time * 1.1));
        vec3 c = mix(vec3(.09, .05, .055), vec3(.19, .10, .09), ns(v * vec2(70., 30.))) * (.6 + .5 * max(dot(normalize(n), normalize(vec3(-.5, .5, -.7))), 0.));
        c = mix(fogC * .75, c, .35 + .55 * v.y); c += vec3(1.25, .26, .03) * s * flow + vec3(1.1, .22, .03) * smoothstep(.93, 1., v.y) * .9; gl_FragColor = vec4(c, 1.);${Qt} }`}),S=new tt(v,E);S.position.set(_,h+g/2-12,m),e.add(S);let T=70,x=new $t(new Yt(2.2,0),new Gt({color:new pe("#ff7a20").multiplyScalar(2.2)}),T),y=Array.from({length:T},()=>({a:n()*Rs,v:5+n()*17,up:46+n()*34,o:n()*9,s:0.5+n()})),A=26,N=new $t(new Yt(1,2),new xt({color:"#4a3436",roughness:1,flatShading:!0,emissive:"#7a2208",emissiveIntensity:0.35,fog:!1}),A);x.frustumCulled=N.frustumCulled=!1,e.add(x,N);let C=new Et,z=h+g-16;l.push((P)=>{y.forEach((I,G)=>{let k=(P+I.o)%9/1.1;C.position.set(_+Math.cos(I.a)*I.v*k,z+I.up*k-9*k*k,m+Math.sin(I.a)*I.v*k),C.rotation.set(k,k*2,0),C.scale.setScalar(k<8.2&&C.position.y>h?I.s:0.001),C.updateMatrix(),x.setMatrixAt(G,C.matrix)});for(let I=0;I<A;I++){let G=(I/A+P*0.012)%1,k=20+G*62;C.position.set(_+G*G*150+Math.sin(I*2.4)*k*0.45,z+8+G*190,m+Math.cos(I*2.4)*k*0.45),C.rotation.set(I,I*2+P*0.05,0),C.scale.setScalar(k*Math.min(1,G*8)*(1-ol(G,0.82,1))),C.updateMatrix(),N.setMatrixAt(I,C.matrix)}x.instanceMatrix.needsUpdate=N.instanceMatrix.needsUpdate=!0})}function cl(e,t,n){let i=1/0,s=0;for(let r=0;r<e.x.length;r+=2){let a=(e.x[r]-t)**2+(e.z[r]-n)**2;if(a<i)i=a,s=e.y[r]}return{dist:Math.sqrt(i),y:s}}function XM(e){let t=e;return()=>((t=t*16807%2147483647)-1)/2147483646}var qM={daemmerung:{top:"#28245e",mid:"#a8486f",low:"#ff9d5c",fog:"#d67f78",fogDensity:0.0021,sun:[-0.55,0.2,0.8],sunColor:"#ffd9a0",sunPower:3.2,ambient:["#b79cf0","#6b3a4c",1.5],stars:0.35,aurora:0,clouds:1,sea:0,seaA:"#7a3f72",seaB:"#ffb98a",road:"#3a3150",roadAlt:"#463a60",neonL:"#ff7a3d",neonR:"#ffd166",rail:"#ff9d5c",slab:"#2a2138",bloom:0.42,exposure:1},neon:{top:"#04030d",mid:"#1c0f45",low:"#7a1f7e",fog:"#2a1350",fogDensity:0.003,sun:[0.4,0.55,-0.6],sunColor:"#9db4ff",sunPower:1.5,ambient:["#5a4bd0","#1a0f30",1.7],stars:0.8,aurora:0,clouds:0.35,sea:1,seaA:"#070a1e",seaB:"#c026d3",road:"#141627",roadAlt:"#1b1e36",neonL:"#22d3ee",neonR:"#f0359c",rail:"#22d3ee",slab:"#10111f",bloom:0.42,exposure:1.05},polar:{top:"#030f24",mid:"#0f3350",low:"#5fa5b5",fog:"#6fa9bb",fogDensity:0.0023,sun:[0.65,0.35,0.5],sunColor:"#e3f1ff",sunPower:2.3,ambient:["#a5dcff","#41607c",1.5],stars:1,aurora:1,clouds:0.3,sea:2,seaA:"#0a3148",seaB:"#cfeef5",road:"#33506b",roadAlt:"#3d5e7c",neonL:"#5eead4",neonR:"#a78bfa",rail:"#5eead4",slab:"#25394f",bloom:0.42,exposure:1},wald:{country:!0,leaves:!0,dust:["#a8400f","#a86a10"],top:"#2c6bb0",mid:"#94bccb",low:"#ffdf9e",fog:"#dcc592",fogDensity:0.0042,sun:[-0.6,0.34,0.62],sunColor:"#ffdca0",sunPower:4,ambient:["#cfdcf0","#6b5a30",1.35],stars:0,aurora:0,clouds:0.8,sea:null,seaA:"#000",seaB:"#000",road:"#45474a",roadAlt:"#4b4c4e",neonL:"#e9e6da",neonR:"#e9e6da",rail:"#b9bfc4",slab:"#5b5348",bloom:0.26,exposure:0.95},schlucht:{country:!0,dust:["#c98a55","#a5623a"],top:"#1565a6",mid:"#5caac6",low:"#ffd9a8",fog:"#e8b98c",fogDensity:0.0029,sun:[0.62,0.42,0.5],sunColor:"#ffe0b0",sunPower:4.4,ambient:["#bcd9f0","#9a5230",1.35],stars:0,aurora:0,clouds:0.35,sea:null,seaA:"#000",seaB:"#000",road:"#54474a",roadAlt:"#5a4c4d",neonL:"#f3e6cf",neonR:"#f3e6cf",rail:"#a87b5e",slab:"#7b4630",bloom:0.22,exposure:0.92},hof:{country:!0,tractor:!0,fence:!0,dust:["#8a6a2c","#6f4a24"],top:"#1a66c0",mid:"#68ade0",low:"#dcecea",fog:"#cfe3d8",fogDensity:0.0031,sun:[-0.5,0.55,0.6],sunColor:"#fff0c8",sunPower:3.7,ambient:["#cfe6fa","#6f7a35",1.45],stars:0,aurora:0,clouds:0.95,sea:null,seaA:"#000",seaB:"#000",road:"#4a4a4a",roadAlt:"#505050",neonL:"#f1ede0",neonR:"#f1ede0",rail:"#a87f52",slab:"#6b4d30",bloom:0.2,exposure:0.95},riff:{top:"#8fe8ee",mid:"#1f8fae",low:"#0a4a6e",fog:"#0e5c7c",fogDensity:0.0062,sun:[0.25,0.9,0.35],sunColor:"#d9fff2",sunPower:1.9,ambient:["#7fd6e6","#1d5a63",1.25],stars:0,aurora:0,clouds:0,sea:null,seaA:"#000",seaB:"#000",road:"#1d4a5c",roadAlt:"#245a6b",neonL:"#6ff7dc",neonR:"#ff9ec7",rail:"#6ff7dc",slab:"#173a49",bloom:0.5,exposure:1},krater:{top:"#0c0709",mid:"#2f1216",low:"#a5330f",fog:"#4a1a14",fogDensity:0.0032,sun:[0.6,0.45,-0.6],sunColor:"#ffb27a",sunPower:2.4,ambient:["#8a5a5e","#c2410c",1.5],stars:0.25,aurora:0,clouds:0.7,sea:3,seaY:-11,seaA:"#1a0b09",seaB:"#ff5a12",road:"#2b2629",roadAlt:"#343034",neonL:"#ffb020",neonR:"#ff4a1c",rail:"#ff7a1c",slab:"#1d191b",bloom:0.55,exposure:1.05}},kt=(e)=>new pe(e),nm=(e,t=2)=>new Gt({color:kt(e).multiplyScalar(t)});function YM(e){let t=new wt({side:fn,depthWrite:!1,fog:!1,uniforms:{grain:Ln,time:{value:0},top:{value:kt(e.top)},mid:{value:kt(e.mid)},low:{value:kt(e.low)},sun:{value:new D(...e.sun).normalize()},sunColor:{value:kt(e.sunColor)},stars:{value:e.stars},aurora:{value:e.aurora},clouds:{value:e.clouds}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }",fragmentShader:Es+`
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
        if (aurora > 0.) { vec2 ring = normalize(d.xz + 1e-5); // im Kreis gelesen, sonst reißt das Band an einer Stelle
          for (int i = 0; i < 3; i++) { float f = float(i);
            float wave = fbm(ring * 2.1 + vec2(f * 5., time * .05 + f)) * .5 + .12 + f * .1;
            float band = smoothstep(wave - .015, wave, y) * exp(-(y - wave) * 7.);
            float rays = .45 + .55 * noise(ring * 40. + vec2(f * 9., time * .35));
            c += mix(vec3(.12, 1., .62), vec3(.6, .25, 1.), clamp((y - wave) * 4. + f * .2, 0., 1.)) * band * rays * .75; } }
        gl_FragColor = vec4(c, 1.);${Qt}
        gl_FragColor.rgb += (hash(gl_FragCoord.xy * .37) - .5) / 255.;
      }`}),n=new tt(new Pt(1000,48,24),t);return n.frustumCulled=!1,n.renderOrder=10,n}function ZM(e,t,n){let i=new wt({fog:!1,uniforms:{grain:Ln,time:{value:0},a:{value:kt(e.seaA)},b:{value:kt(e.seaB)},fogC:{value:kt(e.fog)},dens:{value:e.fogDensity},sun:{value:new D(...e.sun).normalize()},sunColor:{value:kt(e.sunColor)}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`#define MODE ${e.sea??0}
`+Es+`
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
        gl_FragColor = vec4(mix(c, fogC, clamp(fg, 0., 1.) * ${e.sea===3?"0.7":"1."}), 1.);${Qt}
      }`}),s=new tt(new fi(1500,48),i);return s.rotation.x=-Math.PI/2,s.renderOrder=5,s.position.set(t,e.seaY??-36,n),s}function Cs(e,t,{skip:n=()=>!1,from:i=0,to:s=e.length,sub:r=1,lift:a=!1,rails:o=null}={}){let l=[],c=[],h=[],d=[],u=[],f=e.step/r,p=Math.max(1,Math.round((s-i)/f)),_=(s-i)/p;for(let g=0;g<p;g++){let v=i+g*_,M=v+_;if(n((v+M)/2))continue;for(let E=0;E<t.length-1;E++){let S=l.length/3;for(let[T,x]of[[v,t[E]],[v,t[E+1]],[M,t[E]],[M,t[E+1]]]){let y=vt(e,T,x[0]);if(l.push(y.x,y.y+x[1],y.z),c.push(x[0],T),a)d.push(x[1]);if(o)u.push(-Math.cos(y.h),Math.sin(y.h),o((v+M)/2)?1:0)}h.push(S,S+1,S+2,S+1,S+3,S+2)}}let m=new dt;if(m.setAttribute("position",new Fe(l,3)),m.setAttribute("aTrack",new Fe(c,2)),a)m.setAttribute("aLift",new Fe(d,1));if(o)m.setAttribute("aSide",new Fe(u,3));return m.setIndex(h),m.computeVertexNormals(),m}function $M(e,t,n,i,s){let r=new xt({color:"#ffffff",roughness:0.55,metalness:0.25});return r.userData.simple=!0,r.onBeforeCompile=(a)=>{Object.assign(a.uniforms,Ci,s,{grain:Ln,time:n,cA:{value:kt(e.road)},cB:{value:kt(e.roadAlt)},nL:{value:kt(e.neonL)},nR:{value:kt(e.neonR)},hw:{value:t.halfWidth},edge:{value:t.edge}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTrack; attribute vec3 aSide; varying vec2 vT; varying vec3 vW, vSide;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aTrack; vW = position; vSide = aSide;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        #define COUNTRY ${Number(i)}
        #define LEAVES ${e.leaves?"1.":"0."}
        varying vec2 vT; varying vec3 vW, vSide; uniform float time, hw, edge; uniform vec3 cA, cB, nL, nR; vec3 roadGlow, bump; float wear, gloss; ${Es} ${Ko} ${nl}
        float band(float x, float c, float w){ float f = fwidth(x) + .001; return smoothstep(w + f, w - f, abs(x - c)); }`).replace("#include <color_fragment>",`
        float d = vT.x, s = vT.y, ad = abs(d); vec4 fine = grainAt(vW.xz * 3.7); bump = relief(fine, .5); vec3 c;
        #if COUNTRY
          vec4 coarse = grainAt(vT * vec2(.35, .09)); float grit = fine.g * 1.5 - .25, patches = coarse.g; // jeder Texturzugriff liefert mehrere Muster
          c = cA * (.62 + .22 * grit + .5 * patches); wear = .8;
          float tyres = band(d, 2.7, .75) + band(d, -2.7, .75), polish = tyres * (.3 + .5 * coarse.r); c *= 1. - .22 * polish; // Fahrspuren
          float crack = smoothstep(.035, .0, abs(fbm(vT * vec2(.55, .3) + 9.) - .5)) * smoothstep(.45, .6, patches); c *= 1. - .35 * crack; // geflickte Risse
          float worn = .55 + .45 * smoothstep(.3, .55, fine.g);
          c = mix(c, vec3(.82, .80, .74), (band(ad, hw - .35, .1) + step(fract(s / 9.), .5) * band(d, 0., .09)) * worn);
          float dirt = smoothstep(hw - .1, hw + .35, ad + (fine.r - .5) * .4);
          vec3 gravel = mix(vec3(.24, .19, .12), vec3(.46, .38, .26), grit); float lf = hash(floor(vT * 2.6));
          gravel = mix(gravel, mix(vec3(.62, .2, .04), vec3(.75, .48, .1), fract(lf * 91.)), step(.72, lf) * LEAVES);
          c = mix(c, gravel, dirt); bump *= 1. + dirt * 1.8;
          roadGlow = vec3(0.); gloss = (.3 + .5 * polish) * (1. - dirt);
          if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); c = mix(vec3(.05), vec3(.9), mod(q.x + q.y, 2.)); }
          float dim = shadeAt(vW.xz, fine.g, length(vViewPosition)); c *= mix(vec3(1.), SHADOW, dim); gloss *= 1. - .6 * dim;
        #else
          vec3 side = d < 0. ? nL : nR;
          vec2 tile = vec2(d / 3., s / 6.); tile.x += .5 * mod(floor(tile.y), 2.); vec2 id = floor(tile), tf = fract(tile);
          vec2 fw = fwidth(tile) + .001; float seam = max(1. - smoothstep(.0, .012 + fw.x, min(tf.x, 1. - tf.x)), 1. - smoothstep(0., .006 + fw.y, min(tf.y, 1. - tf.y)));
          wear = hash(id); c = mix(cA, cB, wear) * (.8 + .4 * fine.g); c *= 1. - .45 * seam * smoothstep(.6, .1, max(fw.x, fw.y));
          float sh = smoothstep(hw - .05, hw + .05, ad);
          float st = fract((s + ad * 1.4) / 4.); float sf = fwidth((s + ad * 1.4) / 4.) + .001;
          float stripe = smoothstep(.5 - sf, .5 + sf, st) * (1. - smoothstep(1. - sf, 1., st));
          c = mix(c, mix(vec3(.05), side * .55, stripe), sh);
          float spill = edge - ad; spill = 1. / (1. + spill * spill * .16); // die Schienen leuchten auf die Fahrbahn
          roadGlow = side * (band(ad, hw, .13) * 1.9 + band(ad, edge - .15, .1) * 1.5) + c * side * spill * 1.2;
          float run = exp(-fract(s / 60. - time * .55) * 7.); roadGlow += side * band(ad, hw, .22) * run * 2.6;
          float dash = step(fract(s / 9.), .45) * band(ad, hw / 3., .09); c = mix(c, vec3(.85), dash * .75);
          if (s < 3.2) { vec2 q = floor(vec2(d, s) / 1.05); float ch = mod(q.x + q.y, 2.); c = mix(vec3(.03), vec3(.95), ch); roadGlow *= .3; }
          bump *= .35; gloss = .9 - .5 * wear - .5 * seam;
        #endif
        diffuseColor.rgb = c;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal = normalize(normal + mat3(viewMatrix) * bump);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = .28 + .4 * wear;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        #if !COUNTRY || defined(LITE)
          vec3 eye = normalize(vViewPosition), back = reflect(-eye, normal), flat3 = (vec4(back, 0.) * viewMatrix).xyz; // Spiegelrichtung, einmal für alles
          float graze = 1. - max(dot(eye, normal), 0.);
        #endif
        #if !COUNTRY
          float across = dot(flat3.xz, vSide.xy), reach = (across > 0. ? edge - d : edge + d) / max(abs(across), .02) * dot(back, normal);
          roadGlow += (across > 0. ? nR : nL) * (exp(-(reach - 1.25) * (reach - 1.25) * 5.) + .12 * step(reach, 1.2)) * graze * graze * graze * gloss * vSide.z * .9;
        #endif
        totalEmissiveRadiance += roadGlow;`).replace("#include <opaque_fragment>",`
        #ifdef LITE
          float slant = graze * graze; slant *= slant;
          outgoingLight += mix(skyLow, skyMid, min(abs(flat3.y) * 2.4, 1.)) * slant * gloss * .55;
          #if NUM_DIR_LIGHTS > 0
            float glint = max(dot(back, directionalLights[0].direction), 0.); glint *= glint; glint *= glint; glint *= glint; glint *= glint;
            outgoingLight += directionalLights[0].color * glint * gloss * .06;
          #endif
        #endif
        #include <opaque_fragment>`)},r}function JM(e,t){return new wt({transparent:!0,depthWrite:!1,side:_t,blending:En,uniforms:{time:t,c:{value:kt(e)}},vertexShader:`attribute vec2 aTrack; varying vec2 vT; varying float vUp; varying float vZ;
      void main(){ vT = aTrack; vUp = float(gl_VertexID % 2); vec4 m = modelViewMatrix * vec4(position, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 vT; varying float vUp, vZ; uniform float time; uniform vec3 c;
      void main(){ float l = smoothstep(.42, .5, abs(fract(vT.y / 2.2 + vUp * .5 - time * .8) - .5)) * smoothstep(120., 20., vZ);
        gl_FragColor = vec4(c * (.10 + l * .4) * exp(-vZ * .006), 1.);${Qt} }`})}function KM(e,t){return new wt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:t,c:{value:kt(e)}},vertexShader:"attribute vec2 aTrack; attribute float aSide; varying vec2 vT; varying float vS; void main(){ vT = aTrack; vS = aSide; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vT; varying float vS; uniform float time; uniform vec3 c;
      void main(){ float a = abs(vS); float f = fract(vT.y / 1.7 + a * .8 - time * 2.6);
        float ch = smoothstep(.0, .5, f) * smoothstep(.55, .5, f); float rim = smoothstep(.93, .96, a);
        gl_FragColor = vec4(c * (.3 + ch * 2.2 + rim * 1.5), .25 + .65 * max(ch, rim));${Qt} }`})}function hl(e,t,n){return Math.sin(e*1.7+t*2.3)*0.5+Math.sin(t*3.1+n*1.9)*0.3+Math.sin(n*4.3+e*3.7)*0.2}function im(e,t,n,i,s){let r=new Yt(1,t),a=r.attributes.position,o=[],[l,c,h]=[kt(n),kt(i),kt(s)];for(let f=0;f<a.count;f++){let p=a.getX(f),_=a.getY(f),m=a.getZ(f),g=1+hl(p*2+e,_*2,m*2+e)*0.22;if(p*=g,m*=g,_>0)_=Math.min(_*0.35,0.05)+hl(p*3,e,m*3)*0.02;else{let v=1-0.55*Math.pow(-_,1.3);p*=v,m*=v,_=_*1.5+hl(p*6,_*5+e,m*6)*0.16}a.setXYZ(f,p,_,m)}if(r.index)r=r.toNonIndexed();r.computeVertexNormals();let d=r.attributes.position,u=r.attributes.normal;for(let f=0;f<d.count;f+=3){let p=(d.getY(f)+d.getY(f+1)+d.getY(f+2))/3,m=p>-0.06&&u.getY(f)>0.3?l.clone().multiplyScalar(0.85+Math.abs(hl(d.getX(f)*5,1,d.getZ(f)*5))*0.4):c.clone().lerp(h,(Math.sin(p*16+e)+1)/2);for(let g=0;g<3;g++)o.push(m.r,m.g,m.b)}return r.setAttribute("color",new Fe(o,3)),r}function ul(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=kt(t),s=[];for(let r=0;r<e.attributes.position.count;r++){let a=n?n(e.attributes.position.getY(r)):1;s.push(i.r*a,i.g*a,i.b*a)}return e.setAttribute("color",new Fe(s,3)),e}var sm={daemmerung:(e)=>{let t=(n,i,s,r,a)=>ul(new Yt(e?r*1.12:r,e?0:1).translate(n,i,s),a);return Ut([ul(new qe(0.16,0.3,2.6,6).translate(0,1.3,0),"#5b3a4a"),t(0,3.4,0,1.4,"#ff7f6b"),t(0.9,2.8,0.3,0.9,"#ffa36c"),t(-0.7,2.9,-0.5,1,"#e85d75")])},polar:()=>Ut([ul(new qe(0.16,0.24,1,6).translate(0,0.5,0),"#3d3340"),...[0,1,2].map((e)=>ul(new Jt(1.5-e*0.4,1.9,7).translate(0,1.6+e*1.05,0),"#24606a",(t)=>t>1.2+e*1.05?2.6:0.8))])};function jM(){return Ut([[0,0,1,0],[0.7,0.2,0.6,0.35],[-0.6,-0.3,0.7,-0.3]].map(([e,t,n,i])=>new Jt(0.42*n,3.4*n,6).translate(0,1.4*n,0).rotateZ(-i).translate(e,0,t).toNonIndexed()))}var rm=150;function Ki(e,t,n,i,s,r=1/0,a=null){let o=new Map;for(let l of i){let c=i.length<40?"":`${Math.floor(l.x/rm)},${Math.floor(l.z/rm)}`;if(!o.has(c))o.set(c,[]);o.get(c).push(l)}for(let l of o.values())QM(e,t,n,l,s,r,a)}function QM(e,t,n,i,s,r,a){let o=new $t(t,n,i.length),l=new Et;i.forEach((c,h)=>{if(l.position.set(c.x,c.y,c.z),l.rotation.set(0,c.r??0,0),Array.isArray(c.s))l.scale.set(...c.s);else l.scale.setScalar(c.s??1);if(l.updateMatrix(),o.setMatrixAt(h,l.matrix),c.c)o.setColorAt(h,kt(c.c))}),o.castShadow=o.receiveShadow=s,o.computeBoundingSphere(),Object.assign(o.userData,{far:r,full:t,lite:a}),e.add(o)}function e1(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=160;let s=i.getContext("2d");s.fillStyle="#0a0818",s.fillRect(0,0,1024,160);for(let o=0;o<64;o++)for(let l=0;l<2;l++)if((o+l)%2)s.fillStyle="#ffffff",s.fillRect(o*16,l*12,16,12),s.fillRect(o*16,136+l*12,16,12);let r=s.createLinearGradient(200,0,824,0);r.addColorStop(0,t),r.addColorStop(1,n),s.fillStyle=r,s.font="italic 900 88px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(e,512,84,980);let a=new or(i);return a.colorSpace=sr,a.anisotropy=8,a}function t1(e){let t=new xt({color:"#12132a",roughness:0.35,metalness:0.6});return t.userData.simple=!0,t.onBeforeCompile=(n)=>{Object.assign(n.uniforms,{grain:Ln,time:e}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp = instanceMatrix * vec4(position, 1.); vP = wp.xyz; vN = normal; vSeed = instanceMatrix[3].x * .37 + instanceMatrix[3].z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed; uniform float time; ${Es}`).replace("#include <emissivemap_fragment>",`
        if (abs(vN.y) < .5) { vec2 uv = vec2((abs(vN.x) > .5 ? vP.z : vP.x) / 2.6, vP.y / 3.2); vec2 id = floor(uv), f = fract(uv);
          float h = hash(id + floor(vSeed)); float on = step(.6, h); float win = smoothstep(.14, .2, f.x) * smoothstep(.86, .8, f.x) * smoothstep(.25, .3, f.y) * smoothstep(.8, .74, f.y);
          float hue = hash(vec2(floor(vSeed), 3.)); vec3 wc = hue < .4 ? vec3(.2, .8, 1.) : hue < .7 ? vec3(1., .25, .7) : vec3(1., .7, .3);
          float flick = .75 + .25 * step(.02, fract(h * 37. + time * .07));
          float far = smoothstep(.9, .3, max(fwidth(uv.x), fwidth(uv.y)));
          totalEmissiveRadiance += wc * mix(.16, on * win * (.35 + h) * flick, far) * 1.1; }`)},t}function am(e){let n=qM[e.theme],i={value:0},s=kp(),r=new _s;r.fog=new ea(n.fog,n.fogDensity);let a=XM(e.name.length*7919+13),o=[],l=Math.min(...e.x),c=Math.max(...e.x),h=Math.min(...e.z),d=Math.max(...e.z),u=(l+c)/2,f=(h+d)/2,p=YM(n),_=ZM(n,u,f);r.add(p);let m=Boolean(n.country);if(n.sea===null)_.geometry.dispose(),_.material.dispose();else r.add(_);let[g,v,M]=n.ambient,E=new Go(g,v,M);r.add(E);let S=new ko(n.sunColor,n.sunPower),T=new D(...n.sun).normalize();T.y=Math.max(T.y,0.55),T.normalize(),S.castShadow=!0,S.shadow.mapSize.set(2048,2048),Object.assign(S.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),S.shadow.bias=-0.0006,S.shadow.normalBias=0.05,r.add(S,S.target);let x=(Q)=>jo(e.gaps,Q),y=(Q)=>x(Q)||jo(e.open,Q),A=e.edge,N=[-A,-e.halfWidth,-e.halfWidth/3,e.halfWidth/3,e.halfWidth,A].map((Q)=>[Q,0]),C=new tt(Cs(e,N,{skip:x,rails:m?null:(Q)=>!y(Q)}),$M(n,e,i,m,s));C.receiveShadow=!0,C.renderOrder=2,r.add(C);let z=new tt(Cs(e,[[A,0],[A+0.5,-0.5],[A-1.5,-1.7],[-A+1.5,-1.7],[-A-0.5,-0.5],[-A,0]],{skip:x}),new xt({color:n.slab,roughness:0.6,metalness:0.4,side:_t,flatShading:!0}));if(z.material.userData.simple=!0,z.castShadow=!0,r.add(z),n.fence){let Q=new xt({color:n.rail,roughness:0.9,side:_t}),q=new tt(Ut([-1,1].flatMap((ie)=>[0.42,0.88].map((se)=>Cs(e,[[ie*(A+0.05),se],[ie*(A+0.05),se+0.24]],{skip:y,lift:!0})))),Q);q.castShadow=!0,r.add(q)}else if(m){let Q=new xt({color:n.rail,metalness:0.75,roughness:0.42,side:_t}),q=new tt(Ut([-1,1].map((ie)=>{let se=ie*(A+0.15),le=ie*(A+0.02);return Cs(e,[[se,0.5],[le,0.58],[le,0.68],[se,0.76],[le,0.84],[le,0.94],[se,1.02]],{skip:y,lift:!0})})),Q);q.castShadow=!0,r.add(q)}else for(let Q of[-1,1]){let q=Q<0?n.neonL:n.neonR,ie=Q*(A+0.15);r.add(new tt(Cs(e,[[ie-0.13,1.15],[ie,1.3],[ie+0.13,1.15],[ie-0.13,1.15]],{skip:y}),nm(q,1.5))),r.add(new tt(Cs(e,[[ie,0.1],[ie,1.15]],{skip:y}),JM(q,i)))}let P=[];for(let Q=0;Q<e.length;Q+=m?6:12)if(!y(Q))for(let q of[-1,1]){let ie=vt(e,Q,q*(A+0.15));P.push({x:ie.x,y:ie.y+0.6,z:ie.z,r:ie.h})}Ki(r,m?new st(0.16,1.1,0.16).translate(0,-0.2,0):new st(0.35,1.5,0.6),new xt({color:n.slab,metalness:n.fence?0:0.7,roughness:n.fence?0.9:0.3}),P,!0);for(let Q of e.pads){let q=Q.kind==="jump",ie=q?e.halfWidth:Q.w,se=q?0.05:0.04,le=Cs(e,[[Q.d-ie,se],[Q.d,se],[Q.d+ie,se]],{from:Q.s-3,to:Q.s+(q?5:3),sub:3}),ve=le.attributes.aTrack;le.setAttribute("aSide",new Fe(Array.from({length:ve.count},(De,Pe)=>(ve.getX(Pe)-Q.d)/ie),1)),r.add(new tt(le,KM(q?"#ffb020":"#35f0a0",i)))}let I=new on(A+1.6,0.35,8,40,Math.PI),G=new on(A+1.15,0.1,6,40,Math.PI),k=new xt({color:n.slab,metalness:0.8,roughness:0.25}),H=[0,...e.pads.filter((Q)=>Q.kind==="jump").map((Q)=>(Q.s+3)/e.length),0.16,0.42,0.6,0.84];H.slice(0,m?1:H.length).forEach((Q,q)=>{let ie=vt(e,Q*e.length+(q?0:1.6)),se=new Nt,le=new tt(I,k);if(le.castShadow=!0,se.add(le,new tt(G,nm(q%2?n.neonL:n.neonR,m?0.8:2.2))),q===0){let ve=e1("TURBO KARTEL",m?"#ffb13d":n.neonR,m?"#e8542a":n.neonL),De=new tt(new mn(20,3.1),new Gt({map:ve,color:"#a8a8b4"})),Pe=De.clone();De.position.set(0,8.6,-0.25),De.rotation.y=Math.PI,Pe.position.set(0,8.6,0.25),se.add(De,Pe)}se.position.set(ie.x,ie.y-0.6,ie.z),se.rotation.set(0,ie.h,0),r.add(se)});let ee=(Q)=>({x:l-Q+a()*(c-l+Q*2),z:h-Q+a()*(d-h+Q*2)}),B=null;if(e.theme==="polar")B=As(i,{count:900,colors:["#ffffff"],size:0.1,fall:2.2,sway:1.2});let F={scene:r,track:e,rnd:a,clock:i,shadows:!0,scatter:Ki,nearest:cl,bounds:[l,c,h,d],updates:o,theme:n,shade:s};if(e.theme==="schlucht")B=As(i,{count:160,colors:["#e0a878","#c98a5a"],size:0.09,fall:0.3,sway:3}),Qp(F);else if(e.theme==="riff")B=As(i,{count:420,colors:["#d8fff8","#a8f0ff"],size:0.2,fall:-1.7,sway:0.5,round:!0}),em(F);else if(e.theme==="krater")B=As(i,{count:420,colors:["#ff9a3c","#ff5a1c","#ffd27a"],size:0.1,fall:-1.5,sway:1.4}),tm(F);else if(e.theme==="hof")B=As(i,{count:140,colors:["#fffbe8","#f3e2a0"],size:0.09,fall:0.25,sway:2.2}),$p(F);else if(e.theme==="wald")B=As(i,{count:260,colors:["#d9541e","#e8a02a","#c23b1c","#b98a2e"],size:0.26,fall:1.3,sway:1.6}),Xp(F);else if(e.theme==="neon"){let Q=[],q=[];for(let ot=0;ot<900&&Q.length<230;ot++){let U=ee(260),et=9+a()*15,Te=9+a()*15,$e=cl(e,U.x,U.z);if($e.dist<A+Math.max(et,Te)*0.75+3)continue;let ue=$e.dist<60?38+a()*45:50+a()*120;Q.push({x:U.x,y:-36+ue/2,z:U.z,s:[et,ue,Te]}),q.push({x:U.x,y:-36+ue+0.2,z:U.z,s:[et*1.03,0.5,Te*1.03],c:["#22d3ee","#f0359c","#ffb020","#8b5cf6"][ot%4]})}Ki(r,new st(1,1,1),t1(i),Q,!1),Ki(r,new st(1,1,1),new Gt({color:new pe(1.5,1.5,1.5)}),q,!1);let ie=90,se=new $t(new st(0.9,0.5,3.4),new Gt,ie),le=Array.from({length:ie},(ot,U)=>(se.setColorAt(U,kt(U%2?"#ff4d6d":"#d9f2ff").multiplyScalar(2)),{axis:U%2,lane:a()*700-350,y:34+U%4*9+a()*2,o:a()*1000,v:22+a()*18}));se.frustumCulled=!1,r.add(se);let ve=new ut,De=new pn,Pe=new D(1,1,1),nt=new D,it=new D(0,1,0);o.push((ot)=>{le.forEach((U,et)=>{let Te=(U.o+ot*U.v)%1000-500;nt.set(u+(U.axis?Te:U.lane),U.y,f+(U.axis?U.lane:Te)),se.setMatrixAt(et,ve.compose(nt,De.setFromAxisAngle(it,U.axis?Math.PI/2:0),Pe))}),se.instanceMatrix.needsUpdate=!0})}else{let Q=e.theme==="polar",q=(et)=>[1,2,3].map((Te)=>Q?im(Te*3.3,et,"#e6f6ff","#4b6f8f","#8fc1d8"):im(Te*3.3,et,"#4fae8d","#6b4257","#a8606a")),ie=q(7),se=q(4),le=[[],[],[]],ve=[],De=[],Pe=[];for(let et=0;et<900&&le.flat().length<95;et++){let Te=ee(230),$e=9+a()*a()*46,ue=cl(e,Te.x,Te.z),lt;if(ue.dist>$e*1.25+A+3)lt=ue.dist>140?-20+a()*60:ue.y-7+a()*9;else if($e<30)lt=ue.y-13-a()*5;else continue;if(le.flat().some((Ge)=>Math.hypot(Ge.x-Te.x,Ge.z-Te.z)<(Ge.r0+$e)*1.05))continue;le[et%3].push({...Te,y:lt,r0:$e,off:ue.dist-$e,r:a()*6.28,s:[$e,$e*(0.7+a()*0.4),$e]});let Oe=ue.dist<$e*1.25+A+3;for(let Ge=0;Ge<$e*0.75;Ge++){let zt=a()*6.28,R=Math.sqrt(a())*$e*0.72,b={x:Te.x+Math.sin(zt)*R,y:lt+$e*0.02,z:Te.z+Math.cos(zt)*R,r:a()*6};if(a()<(Q?0.35:0.16))De.push({...b,s:(0.7+a()*1.5)*(Q&&!Oe?1.9:1),c:Q?"#9fe8ff":["#ff9df0","#ffd166"][Ge%2]});else ve.push({...b,s:1+a()*1.1})}if(!Q&&$e>20&&!Oe&&Pe.length<7)Pe.push({x:Te.x,y:lt,z:Te.z})}let nt=new xt({vertexColors:!0,roughness:0.92,flatShading:!0});if([1,0].forEach((et)=>le.forEach((Te,$e)=>{let ue=Te.filter((lt)=>Number(lt.off>45)===et);if(ue.length)Ki(r,(et?se:ie)[$e],nt,ue,!0)})),Ki(r,sm[e.theme](),new xt({vertexColors:!0,roughness:0.85,flatShading:!0}),ve,!0,1/0,Q?null:sm[e.theme](!0)),Ki(r,jM(),new Ri({color:"#ffffff",emissive:Q?"#2a86a8":"#7a2f6a",emissiveIntensity:0.7,roughness:0.12,metalness:0.1,clearcoat:1,flatShading:!0}),De,!0),Q){let et=[];for(let Te=0;Te<300&&et.length<46;Te++){let $e=ee(170),ue=5+a()*11;if(cl(e,$e.x,$e.z).dist>ue+A+8)et.push({...$e,y:4+a()*10,r:a()*6,s:[ue,50+a()*50,ue]})}Ki(r,new qe(0.12,1,1,6,5).toNonIndexed(),new Ri({color:"#a9e0f2",emissive:"#114b66",roughness:0.18,metalness:0.15,clearcoat:1,flatShading:!0}),et,!0)}let it=new xt({color:"#fff1dc",roughness:0.7,side:_t}),ot=new xt({color:"#f3d9c0",roughness:0.8,flatShading:!0}),U=new xt({color:"#c4475d",roughness:0.7,flatShading:!0});for(let et of Pe){let Te=new Nt,$e=new Nt,ue=new tt(new qe(1.7,2.7,9,8).translate(0,4.5,0),ot),lt=new tt(new Jt(2.3,3,8).translate(0,10.4,0),U);for(let Oe=0;Oe<4;Oe++)$e.add(new tt(new st(1.3,7,0.12).translate(0.5,4,0).rotateZ(Oe*Math.PI/2),it));$e.position.set(0,9,2.5),Te.add(ue,lt,$e),Te.traverse((Oe)=>Oe.castShadow=!0),Te.position.set(et.x,et.y,et.z),Te.rotation.y=a()*6,Te.scale.setScalar(1.5),r.add(Te),o.push((Oe)=>$e.rotation.z=Oe*0.7+et.x)}}if(B)r.add(B);let J=new vs(0.62).scale(0.75,1.25,0.75),Z=new $t(J,new xt({color:"#ffd34d",emissive:"#ffab1a",emissiveIntensity:1.7,roughness:0.2,metalness:0.3,flatShading:!0}),e.sparks.length);Z.frustumCulled=!1;let W=e.sparks.map((Q)=>vt(e,Q.s,Q.d)).map((Q)=>({...Q,y:Q.y+1.25})),j=e.sparks.map(()=>1);r.add(Z);let de=new Et,Ce=r.children.filter((Q)=>Q.userData.far);for(let Q of r.children)if(Q.userData.far||Q.isMesh&&Q!==p&&!Q.userData.moves&&!Q.isInstancedMesh)Q.updateMatrix(),Q.matrixAutoUpdate=!1;let Ie=r.children.filter((Q)=>Q.userData.land),xe=1000,je=120,Ze=1,He=1/0;return r.matrixWorldAutoUpdate=!1,{scene:r,theme:n,sparkPos:W,shade:s,clock:i,settle(){r.updateMatrixWorld()},focusSun(Q){S.target.position.copy(Q),S.position.copy(Q).addScaledVector(T,120),S.target.updateMatrixWorld(),S.updateMatrixWorld()},setPointScale(Q){if(B)B.material.uniforms.scale.value=Q},setShadows(Q){S.castShadow=Q,s.shadeFrom.value=Q?34:-99},setDetail({view:Q,reflections:q,lite:ie},se){let le=n.fogDensity*[1,1.25,1.6,2][se];if(r.fog.density=le,_.material.uniforms)_.material.uniforms.dens.value=le;xe=2.1/le*(se?Math.min(Q,0.8):Q),He=se?2.1/le:1/0,je=se>1?-1/0:se||ie>1?50:120,Ze=[1,0.7,0.5,0.35][se],r.environment=q?this.envTarget.texture:null,E.intensity=M*(q?1:1.3)},setLite(Q){Sp(r,Q)},followCamera(Q){p.position.copy(Q),p.updateMatrixWorld();for(let q of Ie)q.visible=q.geometry.boundingSphere.center.distanceTo(Q)-q.geometry.boundingSphere.radius<He;for(let q of Ce){let ie=q.boundingSphere.center.distanceTo(Q)-q.boundingSphere.radius;if(q.visible=ie<Math.min(xe,q.userData.far*Ze),q.userData.lite)q.geometry=ie>je?q.userData.lite:q.userData.full}},update(Q,q,ie){i.value=Q,p.material.uniforms.time.value=Q,_.material.uniforms.time.value=Q;for(let se of o)se(Q);W.forEach((se,le)=>{j[le]+=((ie.has(le)?0:1)-j[le])*Math.min(1,q*(ie.has(le)?30:6)),de.position.set(se.x,se.y+Math.sin(Q*2.6+le)*0.18,se.z),de.rotation.y=Q*2.2+le*0.5,de.scale.setScalar(Math.max(0.0001,j[le])),de.updateMatrix(),Z.setMatrixAt(le,de.matrix)}),Z.instanceMatrix.needsUpdate=!0},environment(Q){let q=new ur(Q),ie=new _s,se=new tt(new fi(900,24).rotateX(-Math.PI/2).translate(0,-12,0),new Gt({color:kt(n.road).multiplyScalar(0.8),fog:!1}));ie.add(p,se);let le=q.fromScene(ie,0,0.1,2000);if(r.add(p),r.environment=le.texture,r.environmentIntensity=0.4,q.dispose(),se.geometry.dispose(),se.material.dispose(),Ci.skyLow.value.set(n.low),Ci.skyMid.value.set(n.mid),Ci.skyGround.value.set(n.road).multiplyScalar(0.8),m)this.shadeTarget=Wp(Q,s,r,T,[l,c,h,d]);this.envTarget=le,r.traverse((ve)=>{if(ve.material?.isMeshPhysicalMaterial||ve.material?.metalness>=0.3)Object.assign(ve.material,{envMap:le.texture,envMapIntensity:0.4})})},dispose(){this.envTarget?.dispose(),this.shadeTarget?.dispose(),r.traverse((Q)=>{Q.geometry?.dispose(),Q.userData.full?.dispose(),Q.userData.lite?.dispose();for(let q of[Q.material].flat())if(q)bp(q);if(Q.isInstancedMesh||Q.isLight)Q.dispose?.()})}}}var Mn=(e)=>document.getElementById(e),Ps=new URLSearchParams(location.search),An=new tu,ln=new qh,n1=["#cfe3ff","#5eead4","#ffb020","#ff4fd8"],Sn=[{name:"sparsam",pixels:520000,samples:0,post:!1,shadows:!1,view:0.6,reflections:!1,lite:2},{name:"niedrig",pixels:925000,samples:0,post:!1,shadows:!1,view:0.75,reflections:!1,lite:2},{name:"mittel",pixels:1300000,samples:2,post:!0,shadows:!1,view:1,reflections:!1,lite:1},{name:"hoch",pixels:3200000,samples:4,post:!0,shadows:!0,view:1,reflections:!0,lite:0}],Ml=["eco","low","mid","high"].indexOf(Ps.get("q")),dl=(()=>{try{let e=JSON.parse(sessionStorage.getItem("kartGrafik"));return Sn[e?.quality]?e:null}catch{return null}})(),i1=/smart-?tv|smarttv|tizen|web0s|webos|hbbtv|bravia|aft[a-z]|android tv|googletv|crkey|vidaa|viera/i.test(navigator.userAgent),en=Ml>=0?Ml:dl?.quality??(i1?1:2),dm=Ml<0,yu=0.45,yn=Ml<0&&dl?.share>=yu&&dl.share<=1?dl.share:1,Is=!1,pt;try{pt=new kh({canvas:Mn("gl"),antialias:!Sn[en].post,powerPreference:"high-performance"})}catch(e){throw Mn("status").textContent="Dieser Browser unterstützt kein WebGL 2. Bitte einen anderen Browser oder Laptop am TV nutzen.",e}pt.debug.checkShaderErrors=Ps.has("debug");pt.toneMapping=Yr;pt.shadowMap.enabled=!0;pt.shadowMap.type=us;var qn=null;function bu(){let e=Sn[en];qn?.dispose(),qn=e.post?new su(pt,e.samples):null;let t=e.lite?1:4;if(Ln.value.anisotropy!==t)Ln.value.anisotropy=t,Ln.value.needsUpdate=!0;if(Tu(),Mt)fm();else pm(Au)}var Eu=0,wu=()=>Math.min(3,Eu+(sn.length>4?2:sn.length>2?Sn[en].lite>1?2:1:sn.length>1&&Sn[en].lite>1?1:0));function fm(){let{lite:e}=Sn[en];if(Mt.setDetail(Sn[en],wu()),Mt.setLite(e),Rt.setLimit(e>1?1000:1/0),document.body.classList.toggle("lite",e>1),wl=!0,qn)qn.strength=Mt.theme.bloom}var Ls=1;function fl(){if(qn){Tu();return}Ls=Math.sqrt(yn),Mn("gl").style.width=Mn("gl").style.height=`${100/Ls}%`}function Tu(){if(Ls=1,Mn("gl").style.width=Mn("gl").style.height="",pt.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(Sn[en].pixels*(qn?yn:1)/(innerWidth*innerHeight)))),pt.setSize(innerWidth,innerHeight,!1),qn?.setSize(pt.domElement.width,pt.domElement.height),!qn)fl()}addEventListener("resize",Tu);var Au=0,nn=null,Mt=null,Rt=null,Er=null,Sl=null,wl=!1,Un=new Map,pl=new Map,Ea="car",wa=new Map;function pm(e){Au=e,nn=Qo[e];for(let s of Un.values())s.dispose();Un.clear(),pl.clear(),Mt?.dispose(),Mt=am(nn),Mt.environment(pt),Rt=new jh(Mt.scene);let{tractor:t,country:n}=Mt.theme,i={clock:Mt.clock,shade:Mt.shade,env:Mt.envTarget.texture};Ea=t?"tractor":"car",Er=new cu(Ea,i,{night:!n}),Sl=new uu(i),wa.clear(),Mt.scene.add(Er.group,Sl.group),pt.toneMappingExposure=Mt.theme.exposure,fm(),An.setTrack(nn),ln.mode=e%3,ln.farm=Boolean(Mt.theme.tractor)}var om="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",mm=(e)=>Array.from({length:e},()=>om[Math.floor(Math.random()*om.length)]).join(""),bl=/^[A-Z0-9]{4}$/i.test(Ps.get("room")??"")?Ps.get("room").toUpperCase():mm(4),s1="tv-"+mm(10);Ps.set("room",bl);history.replaceState(null,"",`?${Ps}`);var ba=0.075,ml=0.02,Mr=null,si=[],Ni=null,Wt=null,Mu=location.host,br=[],gm=(e)=>{if(Mr?.readyState===WebSocket.OPEN)Mr.send(JSON.stringify(e))};function xm(){let e=new URLSearchParams({room:bl,pid:s1,watch:"1"});Mr=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/turbo-kartel?${e}`),Mr.onopen=()=>{Mn("status").textContent="",si=[],Ni=null},Mr.onclose=()=>{Mn("status").textContent="Verbindung verloren, verbinde neu…",setTimeout(xm,1500)},Mr.onmessage=(t)=>{let n=JSON.parse(t.data);if(n.type==="state")r1(n)}}function r1(e){let t=performance.now()/1000,n=e.tick/e.rate,i=t-n;if(Ni===null||Math.abs(i-Ni)>0.5)Ni=i;else Ni+=(i-Ni)*(i<Ni?0.1:0.01);ml=Math.max(ml*0.995,Math.min(0.15,i-Ni));let s=1.2/e.rate+ml;if(ba+=(s-ba)*(s>ba?0.06:0.01),e.phase==="countdown"&&e.count!==Wt?.count&&e.count>0&&e.count<4)An.center(String(e.count)),ln.event({t:"count",v:e.count});if(e.phase==="countdown"&&Wt?.phase!=="countdown")Cu=t+1.2,x1();if(e.phase==="playing"&&Wt?.phase==="countdown")An.center("LOS!"),ln.event({t:"count",v:0});if(e.track!==Au)pm(e.track),si=[];e.t=n,e.byId=new Map(e.karts.map((r)=>[r.id,r]));for(let r of e.events)br.push({...r,at:n});if(br.length>200)br.splice(0,100);if(si.push(e),si.length>40)si.shift();Wt=e,ln.intense=e.phase==="playing"||e.phase==="countdown",An.panels(e,Qo,gm)}function _m(){let e=`${location.protocol}//${Mu}/g/turbo-kartel/pad.html?room=${bl}`;Mn("room").textContent=bl,Mn("joinUrl").textContent=e;let t=window.qrcode(0,"M");t.addData(e),t.make(),Mn("qr").innerHTML=t.createSvgTag({cellSize:4,margin:0,scalable:!0})}function vm(){if(!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname))return;fetch("/api/info").then((e)=>e.json()).then((e)=>{if(e.advertisedHost&&e.advertisedHost!==Mu)Mu=e.advertisedHost,_m()}).catch(()=>{})}_m();vm();setInterval(vm,15000);function a1(e){let t=si.length-1;while(t>0&&si[t].t>e)t--;if(t>0&&t===si.length-1)t--;let n=si[t],i=si[t+1]??n,s=i===n?0:Math.max(0,Math.min(3,(e-n.t)/(i.t-n.t))),r=new Map,a=i.t-n.t||0.03333333333333333;for(let o of i.shots??[]){let l=n.shots?.find((h)=>h.id===o.id),c=1-s;r.set(o.id,l?{...o,x:o.x+(l.x-o.x)*c,y:o.y+(l.y-o.y)*c,z:o.z+(l.z-o.z)*c}:{...o,x:o.x-Math.sin(o.h)*eu*a*c,z:o.z-Math.cos(o.h)*eu*a*c})}if(Rt&&o1()){for(let[o,l]of wa)if(!r.has(o))Rt.burst(l,l.c??"#ffd166",22,11,{life:0.45,size:0.4})}return wa=r,i.karts.map((o)=>{let l=n.byId.get(o.id);if(!l||Math.hypot(l.x-o.x,l.z-o.z)>9)return o;let c=(d)=>l[d]+(o[d]-l[d])*s,h=o.s-l.s;if(Math.abs(h)>nn.length/2)h-=Math.sign(h)*nn.length;return{...o,x:c("x"),y:c("y"),z:c("z"),v:c("v"),spin:c("spin"),steer:c("steer"),s:l.s+h*s,h:l.h+Zi(o.h-l.h)*s}})}var o1=()=>Wt?.phase==="playing";function l1(e,t){Sl.draw(wa,Wt.traps,e,(i)=>vt(nn,i));for(let i of wa.values())if(Math.random()<t*60)Rt.emit(i.x,i.y,i.z,0,0.6,0,i.c??"#ffd166",0.4,0.9);let n=new Map(Wt.traps.filter((i)=>i.s===void 0).map((i)=>[i.id,i]));for(let[i,s]of pl)if(!n.has(i))Rt.burst(s,"#ff3d6e",30,11),pl.delete(i);for(let[i,s]of n)pl.set(i,s)}var Ru=(e,t,n)=>new D(e,t,n),_i=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i)),c1=new pe("#ff9a3c"),h1=new pe("#7fd0ff"),ym="#c9ccd2";function u1(e,t,n,i,s){let r=Un.get(e.id);if(r&&r.key!==hu(e))r.dispose(),r=null;if(!r)r=Er.rider(e),r.fire=Mt.theme.country?c1:h1.clone().lerp(r.tint,0.5),wl=!0,Un.set(e.id,r);if(Wt.phase==="lobby"){let S=vt(nn,5+t%2*1.5,(t-(n-1)/2)*Math.min(3.6,17/n));Object.assign(e,{x:S.x,y:S.y,z:S.z,h:S.h,s:5,v:0})}r.k=e;let a=vt(nn,e.s),o=e.y-(a.y+0),l=Zi(e.h-a.h);r.pitch=_i(r.pitch,e.air?Math.max(-0.35,Math.min(0.35,-(e.y-(r.lastY??e.y))/Math.max(s,0.001)*0.018)):-Math.atan(a.slope)*Math.cos(l),10,s),r.roll=_i(r.roll,e.air?0:-Math.atan(a.bank)*Math.cos(l),10,s),r.lastY=e.y;let c=(e.v-(r.lastV??e.v))/Math.max(s,0.001);r.lastV=e.v,r.lean=_i(r.lean,-e.steer*0.045-e.drift*0.045,9,s),r.dive=_i(r.dive,e.air?0:Math.max(-0.05,Math.min(0.045,-c*0.0016)),7,s),r.turn=(r.turn+e.v*s)%1000,r.yaw=_i(r.yaw,-e.drift*0.24-e.steer*0.08,5,s),r.root.position.set(e.x,e.y+0.02,e.z),r.root.rotation.set(r.pitch,e.h,r.roll);let h=Math.min(1,(i-r.trickAt)/0.6);r.body.rotation.set(0,r.yaw+(e.spin>0?(1-e.spin/1.1)*Math.PI*4:0),h<1?h*Math.PI*2:0),r.blink=e.safe&&e.spin<=0&&Math.sin(i*38)>0.4,r.flame=_i(r.flame,e.boost>0?1.8:0,12,s),r.shield=e.shield>0&&(e.shield>1.2||Math.sin(i*26)>-0.2),Er.pose(r,e,i);let d=!e.fall&&!(e.air&&nn.gaps.some(([S,T])=>e.s>S&&e.s<T)),u=[-Math.cos(a.h),Math.sin(a.h)],f=(e.x-a.x)*u[0]+(e.z-a.z)*u[1];e.d=f,r.under.position.set(e.x,a.y+a.bank*f+0.06,e.z),r.under.rotation.set(-Math.atan(a.slope),e.h+r.yaw,-Math.atan(a.bank),"YXZ"),r.under.scale.setScalar(d?Math.max(0.35,1-Math.max(0,o)*0.12):0),r.under.updateMatrix();let p=[Math.sin(e.h+r.yaw),Math.cos(e.h+r.yaw)],_=[-p[1],p[0]],m=(S,T,x)=>Ru(e.x-p[0]*S+_[0]*T,e.y+x,e.z-p[1]*S+_[1]*T),g=Ea==="tractor",v=Mt.theme.dust,M=Math.abs(f)>nn.halfWidth;r.emit=(r.emit??0)+s*60;while(r.emit>=1){r.emit--;let S=e.v*0.45,T=()=>Math.random()-0.5;if(e.boost>0){let x=g?m(-1.2,0.36,2.4):m(2.5,T()<0?-0.3:0.3,0.45);Rt.emit(x.x,x.y,x.z,p[0]*S+T()*3,g?3:T()*2,p[1]*S+T()*3,Math.random()<0.6?"#ffb35c":e.color,0.35,0.6)}if(g&&!e.fall&&Math.random()<0.16+(e.boost>0?0.4:0)){let x=m(-1.2,0.36,2.35);Rt.emit(x.x,x.y,x.z,p[0]*e.v*0.8+T(),2.2+Math.random()*1.6,p[1]*e.v*0.8+T(),e.boost>0?"#3c3a3a":"#6d6a68",0.9,0.5,-1,0.5)}if(e.drift&&!e.air){let x=Math.random()<0.5?-0.95:0.95,y=m(1.5,x,0.2);if(Math.random()<0.55)Rt.emit(y.x,y.y,y.z,p[0]*S*0.5+T()*2,0.8+Math.random(),p[1]*S*0.5+T()*2,M&&v?v[0]:ym,0.7,0.7,-0.6,0.3);if(e.lvl&&Math.random()<0.35+e.lvl*0.2)Rt.emit(y.x,y.y,y.z,p[0]*S*0.6+T()*4,1.5+Math.random()*3,p[1]*S*0.6+T()*4,n1[e.lvl],0.35,0.3+e.lvl*0.06,14)}else if(!e.air&&v&&e.v>12&&Math.random()<(M?0.7:0.05)){let x=m(1.6,T()*2,0.25);Rt.emit(x.x,x.y,x.z,p[0]*S*0.7+T()*4,1+Math.random()*1.6,p[1]*S*0.7+T()*4,v[Math.random()<0.5?0:1],0.8,M?0.8:0.35,1,M?0.4:0.3)}if(e.spin>0&&Math.random()<0.5){let x=m(0,T()*2,1.8);Rt.emit(x.x,x.y,x.z,T()*4,3,T()*4,"#ffd166",0.5,0.4)}}let E=g?1.1:0.66;return Rt.trail(e.id,[m(2.2,-0.74,E),m(2.2,0.74,E)],"#ff2436",e.boost>0?1.4:0),r}function d1(e,t){let n=Un.get(e.id);if(!n?.k)return;let i=n.root.position,s=sn.findIndex((r)=>r.mode==="chase"&&r.id===e.id);switch(e.t){case"spark":Rt.burst(i,"#ffd34d",12,7,{life:0.5,size:0.4});break;case"boost":if(s>=0)sn[s].kick=1;break;case"hit":Rt.burst(i,"#ff5c7a",40,13),Rt.burst(i,"#ffd166",25,9);break;case"block":Rt.shockwave(i,n.k.color,4),Rt.burst(i,n.k.color,25,10);break;case"shot":Rt.burst(Ru(i.x+Math.sin(n.k.h)*2.4,i.y,i.z+Math.cos(n.k.h)*2.4),"#ffe2a8",12,7,{life:0.25,size:0.45});break;case"wave":Rt.shockwave(i,"#a78bfa"),Rt.shockwave(i,n.k.color,15);break;case"land":Rt.burst(i,Mt.theme.dust?.[0]??ym,16,7,{up:0.15,size:0.7,gravity:1,solid:0.4});break;case"bump":Rt.burst(i,"#ffe2a8",10,8,{life:0.35,size:0.25});break;case"trick":n.trickAt=t;break;case"finish":for(let r of["#ffd166","#ff7a3d","#5eead4","#f0359c"])Rt.burst(i,r,45,17,{life:1.6,up:1});break}if(s<0)return;if(ln.event(e,Ea),e.t==="hit"||e.t==="bump"||e.t==="land")sn[s].shake=Math.max(sn[s].shake,e.t==="hit"?1:0.35);if(e.t==="lap")An.note(s,e.v===Wt.laps?"Letzte Runde!":`Runde ${e.v}`);if(e.t==="finish")An.note(s,`${n.k.place}. Platz!`);if(e.t==="hit")An.note(s,e.v==="oel"?"Ausgerutscht!":"Erwischt!","#ff5c7a");if(e.t==="block")An.note(s,"Abgewehrt!","#8ff7cf");if(e.t==="trick")An.note(s,"Trick!","#5eead4");if(e.t==="item")An.note(s,wp[e.v],"#ffffff")}var sn=[],ji=1,Sr=1,f1=(e,t)=>({mode:e,id:t,cam:new bn(68,1,0.3,2200),yaw:null,shake:0,kick:0,y:0,roll:0,slope:0});function p1(e){let t,n=e.filter((s)=>!s.bot);if(Wt.phase==="lobby")t=[["orbit","lobby"]];else if(Wt.phase==="finished")t=[["winner",e.find((s)=>s.place===1)?.id]];else{t=n.map((s)=>["chase",s.id]),[ji,Sr]=Ap(t.length);for(let s=1;t.length<ji*Sr;s++)t.push(["board",`B${s}`])}if(t.length===1)ji=Sr=1;let i=sn.length;if(sn=t.map(([s,r])=>sn.find((a)=>a.mode===s&&a.id===r)??f1(s,r)),An.layout(sn,ji,Sr),sn.length!==i)Eu=0;Mt.setDetail(Sn[en],wu()),Mt.setShadows(Sn[en].shadows&&sn.length<=2)}function m1(e,t,n,i){let s=e.cam;s.aspect=i;let r=Wt.karts.filter((a)=>!a.bot).length;if(e.mode==="orbit"){if(r){let a=vt(nn,5),o=a.h+Math.sin(t*0.22)*0.75,l=Math.min(22,11+r*2.2);s.position.set(a.x+Math.sin(o)*l,a.y+3.6,a.z+Math.cos(o)*l),s.lookAt(a.x,a.y+1.6,a.z),s.setViewOffset(100,100,-14,-4,100,100)}else{let a=vt(nn,t*26,Math.sin(t*0.3)*12),o=vt(nn,t*26+45);s.position.set(a.x,a.y+11+Math.sin(t*0.4)*4,a.z),s.lookAt(o.x,o.y+1,o.z),s.clearViewOffset()}s.fov=58}else{let a=Un.get(e.id)?.k;if(!a)return;if(e.shown=a,e.mode==="winner"){let o=a.h+Math.PI+Math.sin(t*0.3)*1.2+Math.PI*0.8;s.position.set(a.x+Math.sin(o)*9,a.y+3.2,a.z+Math.cos(o)*9),s.lookAt(a.x,a.y+1.4,a.z),s.setViewOffset(100,100,-18,0,100,100),s.fov=55}else{if(e.yaw===null||Math.hypot(s.position.x-a.x,s.position.z-a.z)>30)e.yaw=a.h,e.y=a.y,e.slope=vt(nn,a.s).slope;let o=Zi(vt(nn,a.s+9).h-a.h),l=Math.abs(o)<1.2?o*0.45:0;e.yaw+=Zi(a.h+l-a.drift*0.08-e.yaw)*(1-Math.exp(-5*n)),e.y=a.fall?e.y:_i(e.y,a.y,12,n);let c=[Math.sin(e.yaw),Math.cos(e.yaw)];e.kick=Math.max(0,e.kick-n*1.2),e.shake=Math.max(0,e.shake-n*2.2);let h=e.shake*e.shake*0.3,d=6.6+Math.abs(a.v)*0.025+e.kick*1.1,u=e.slope=_i(e.slope,vt(nn,a.s).slope,6,n);s.position.set(a.x-c[0]*d+Math.sin(t*47)*0.5*h,e.y+3.35-u*d*0.6+Math.sin(t*61)*0.5*h,a.z-c[1]*d),s.lookAt(a.x+c[0]*7,e.y+1.3+u*6,a.z+c[1]*7),e.roll=_i(e.roll,-a.steer*0.012-a.drift*0.014,4,n),s.rotateZ(e.roll);let f=i<1.1?80:i>2.2?56:66;e.fov=_i(e.fov??f,f+(a.boost>0?14:0)+Math.max(0,a.v-30)*0.3,6,n),s.fov=e.fov}}s.updateProjectionMatrix()}function lm(e){let t=e?e.height:pt.domElement.height,n=Math.floor((e?e.width:pt.domElement.width)*Ls),i=Math.floor(t*Ls),s=pt.getPixelRatio();pt.setRenderTarget(e),pt.autoClear=!0,Mt.settle();let r=sn.length>2?45:75,a=null;if(sn.forEach((o,l)=>{if(o.mode==="board")return;let c=Math.floor(n/ji),h=Math.floor(i/Sr),d=l%ji*c,u=t-(Math.floor(l/ji)+1)*h;if(e)e.viewport.set(d,u,c,h),e.scissor.set(d,u,c,h),e.scissorTest=!0,pt.setRenderTarget(e);else pt.setViewport(d/s,u/s,c/s,h/s),pt.setScissor(d/s,u/s,c/s,h/s),pt.setScissorTest(!0);let f=o.mode==="chase",p=new Set;for(let[v,M]of Un){if(f&&v!==o.id&&M.root.position.distanceTo(o.cam.position)<5.4)p.add(v);M.label.visible=!M.blink&&!p.has(v)&&(f?v!==o.id&&Math.hypot(M.k.x-o.cam.position.x,M.k.z-o.cam.position.z)<r:Wt.phase==="lobby")}let _=[...p].join();if(_!==a)a=_,Er.fill(Un,p,Mt.clock.value);let m=o.mode==="orbit"||!o.shown?vt(nn,5):o.shown;Mt.focusSun(Ru(m.x+Math.sin(m.h)*14,m.y,m.z+Math.cos(m.h)*14)),Mt.followCamera(o.cam.position);let g=h/(2*Math.tan(o.cam.fov*Math.PI/360));Rt.points.material.uniforms.scale.value=g,Mt.setPointScale(g),pt.render(Mt.scene,o.cam)}),e)e.viewport.set(0,0,n,i),e.scissor.set(0,0,n,i),e.scissorTest=!1;else pt.setScissorTest(!1)}var cm=performance.now()/1000,Cu=0,hm=0,um=0,_u=new Map;function Mm(e=performance.now()){requestAnimationFrame(Mm);let t=e/1000,n=t-cm,i=Math.min(0.1,n),s=Wt?.phase==="playing"||Wt?.phase==="countdown";if((!s||Is)&&n<0.027)return;cm=t;let r=performance.now();if(!Wt||!si.length||!Mt)return;let a=t-Ni-ba,o=a1(a);for(let[f,p]of Un)if(!Wt.byId.has(f))p.dispose(),Un.delete(f),Rt.dropTrail(f),ln.stopEngine(f);p1(o),o.forEach((f,p)=>u1(f,p,o.length,t,i));while(br.length&&br[0].at<=a)d1(br.shift(),t);for(let f of o){let p=Un.get(f.id),_=f.hook&&Un.get(f.hook);if(_)Rt.beam(f.id,p.root.position.clone().setY(p.root.position.y+0.6),_.root.position.clone().setY(_.root.position.y+0.6),t)}l1(t,i),Mt.update(t,i,new Set(Wt.taken)),Rt.update(i,t);let{lite:l}=Sn[en],c=t-hm>(l>1?0.15:0.09),h=s&&t-um>(l>1?0.12:0.06);if(c)hm=t;if(h)um=t;let d=innerWidth/ji/(innerHeight/Sr),u=o.filter((f)=>!f.bot);if(sn.forEach((f,p)=>{if(f.mode==="board")return;if(m1(f,t,i,d),f.mode==="orbit"||f.mode==="winner")return;let _=f.shown;if(!_)return;let m=f.mode==="chase"&&_.v>6&&!_.spin&&Math.cos(_.h-vt(nn,_.s).h)<-0.3;if(_u.set(f.id,m?(_u.get(f.id)??0)+i:0),c)An.update(p,_,Wt,_u.get(f.id)>0.8)}),c)for(let f of u)ln.engine(f.id,Math.abs(f.v),{boost:f.boost>0,air:f.air,drift:f.drift!==0,kind:Ea,active:s&&f.fin===null,count:u.length});if(h)An.map(o);if(c)An.board(o);if(wl&&!(s&&Wt.phase==="playing"))g1();if(qn)qn.render(lm);else lm(null);if(Ta+=(performance.now()-r)/1000,s&&!document.hidden&&t>Cu)_1(n,t);else Ta=0}function g1(){wl=!1;let e=[],t=[],n=sn[0].cam,i=pt.shadowMap.autoUpdate;Mt.scene.traverse((r)=>{if(e.push([r,r.visible,r.frustumCulled]),r.visible=!0,r.frustumCulled=!1,r.userData.lite)t.push(r)}),pt.shadowMap.autoUpdate=!1;let s=[...Er.group.children,...Sl.group.children].filter((r)=>r.isInstancedMesh).map((r)=>[r,r.count]);for(let[r]of s)r.count=1;Mt.settle(),pt.setRenderTarget(qn?.target??null),pt.setViewport(0,0,2,2),pt.setScissor(0,0,2,2),pt.setScissorTest(!0),pt.render(Mt.scene,n);for(let r of t)r.geometry=r.geometry===r.userData.lite?r.userData.full:r.userData.lite;pt.render(Mt.scene,n),pt.setScissorTest(!1),pt.setViewport(0,0,innerWidth,innerHeight),pt.shadowMap.autoUpdate=i;for(let[r,a]of s)r.count=a;for(let[r,a,o]of e)r.visible=a,r.frustumCulled=o}var Sa=[],gl=0,Ta=0,El=0,Iu=0,xl=0,_l=0,Di=null,vl=1,vu=99;function x1(){Sa=[],gl=Ta=xl=_l=0,Di=null,vl=1,Is=!1}function _1(e,t){if(Sa.push(e),gl+=e,gl<1)return;let n=Sa.length,i=Sa.sort((a,o)=>a-o).slice(0,Math.max(1,Math.ceil(n*0.9))),s=i.reduce((a,o)=>a+o,0)/i.length,r=Ta/n;if(El=Math.round(1/s),Iu=Math.round(r*1000),Sa=[],gl=Ta=0,vu++,!dm||Is)return;if(s<0.022222222222222223){if(xl=0,Di=null,++_l>=8&&yn<vl-0.01)yn=Math.min(vl,yn*1.15),_l=0,vu=0,fl(),Su();return}if(_l=0,++xl<2)return;if(xl=0,vu<5)vl=yn/1.15;if(r>0.02||Di&&s>Di.mean*0.93){if(Di)yn=Di.share;if(Di=null,wu()<3)Eu++;else Is=!0;fl()}else if(yn>yu)Di={mean:s,share:yn},yn=Math.max(yu,yn*Math.max(0.6,Math.min(0.88,0.019230769230769232/s))),fl();else if(en>0&&(Wt.phase==="countdown"||s>0.03571428571428571))en--,yn=en?1:0.8,Di=null,Cu=t+1,bu();else Is=!0;Su()}var Su=()=>{try{sessionStorage.setItem("kartGrafik",JSON.stringify({quality:en,share:yn}))}catch{}};setInterval(()=>{let e=Math.floor(pt.domElement.width*Ls),t=Math.floor(pt.domElement.height*Ls),n=`Grafik (Q): ${Sn[en].name} · ${e}×${t}${El?` · ${El} Bilder/s · Skript ${Iu} ms`:""}`,i=document.querySelector('[data-act="quality"]');if(i.textContent!==n)i.textContent=n;let s=document.querySelector('[data-act="sound"]'),r=!ln.running?"Ton an (OK oder M)":ln.muted?"Ton an (M)":"Ton aus (M)";if(s.textContent!==r)s.textContent=r},1000);var yl={sound(){if(!ln.running)ln.start();else ln.toggle()},quality(){dm=!1,yn=1,Is=!1,en=(en+Sn.length-1)%Sn.length,Su(),bu(),Mn("status").textContent=`Grafik: ${Sn[en].name}`,setTimeout(()=>Mn("status").textContent="",1500)},full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}};for(let e of document.querySelectorAll("[data-act]"))e.onclick=()=>yl[e.dataset.act]();ln.start();addEventListener("keydown",(e)=>{let t=e.key.toLowerCase();if(t!=="m"&&!ln.running)ln.start();if(t==="m")yl.sound();if(t==="q")yl.quality();if(t==="f")yl.full()});Mn("start").onclick=Mn("next").onclick=()=>{ln.start(),gm({type:"start_round"})};bu();xm();Mm();if(Ps.has("debug"))window.__kart={riders:Un,renderer:pt,get scene(){return Mt.scene},get post(){return qn},get state(){return Wt},get views(){return sn},get tempo(){return{quality:en,share:yn,halfRate:Is,rate:El,busy:Iu,delay:ba,jitter:ml}}};
