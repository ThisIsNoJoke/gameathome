var Gh="188";var Wh=0,Ua=1,Vh=2;var Hs=1,eo=2,us=3,ds=0,je=1,Rn=2,Ci=0,Gs=1,Fa=2,Oa=3,ka=4,Xh=5;var fs=100,qh=101,$h=102,Yh=103,Zh=104,Jh=200,Kh=201,jh=202,Qh=203,tu=204,eu=205,nu=206,iu=207,su=208,ru=209,ou=210,au=211,lu=212,cu=213,hu=214,uu=0,du=1,fu=2,Ba=3,pu=4,mu=5,gu=6,bu=7,xu=0,yu=1,_u=2,Cn=0,za=1,Ha=2,Ga=3,Ws=4,Wa=5,Va=6,Xa=7;var Ii=301,ai=302,Vs=303,Xs=304,qs=1e3,no=1001,vu=1002,rn=1003,io=1004;var qa=1005;var ln=1006,Mu=1007;var ps=1008;var xn=1009,Su=1010,wu=1011,$s=1012,$a=1013,li=1014,In=1015,Pn=1016,Ya=1017,Za=1018,Pi=1020,Eu=35902,Tu=35899,Au=1021,Ru=1022,Xn=1023,Li=1026,qn=1027,Cu=1028,Ja=1029,Di=1030,Ka=1031;var ja=1033,so=33776,ro=33777,oo=33778,ao=33779,Qa=35840,tl=35841,el=35842,nl=35843,il=36196,sl=37492,rl=37496,ol=37488,al=37489,lo=37490,ll=37491,cl=37808,hl=37809,ul=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,bl=37816,xl=37817,yl=37818,_l=37819,vl=37820,Ml=37821,Sl=36492,wl=36494,El=36495,Tl=36283,Al=36284,co=36285,Rl=36286;var Cl=3201;var Il=0,Iu=1,Ni="",Ys="srgb",Pl="srgb-linear",Ll="linear",xe="srgb";var Pu=512,Lu=513,Du=514,Dl=515,Nu=516,Uu=517,Nl=518,Ul=519;var Fl=35048;var Ol="300 es",kl=2e3;function qf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var $f={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")$f.Float16Array=Float16Array;function Yf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Os(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Fu(){let t=Os("canvas");return t.style.display="block",t}var lh={},cs=null;function Bl(...t){let e="THREE."+t.shift();if(cs)cs("log",e,...t);else console.log(e,...t)}function Ou(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function jt(...t){t=Ou(t);let e="THREE."+t.shift();if(cs)cs("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Jt(...t){t=Ou(t);let e="THREE."+t.shift();if(cs)cs("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Tn(...t){let e=t.join(" ");if(e in lh)return;lh[e]=!0,jt(...t)}function ku(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Bu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class $n{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ra=Math.PI/180,Qr=180/Math.PI;function ms(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[t&255]+We[t>>8&255]+We[t>>16&255]+We[t>>24&255]+"-"+We[e&255]+We[e>>8&255]+"-"+We[e>>16&15|64]+We[e>>24&255]+"-"+We[n&63|128]+We[n>>8&255]+"-"+We[n>>16&255]+We[n>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function le(t,e,n){return Math.max(e,Math.min(n,t))}function Zf(t,e){return(t%e+e)%e}function oa(t,e,n){return(1-n)*t+n*e}function ho(t){return Math.pow(2,Math.floor(Math.log2(t)))}function zl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=zl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Kf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=zl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class xt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],g=s[r+3];if(h!==g||a!==u||l!==d||c!==p){let x=a*u+l*d+c*p+h*g;if(x<0)u=-u,d=-d,p=-p,g=-g,x=-x;let m=1-o;if(x<.9995){let f=Math.acos(x),M=Math.sin(f);m=Math.sin(m*f)/M,o=Math.sin(o*f)/M,a=a*m+u*o,l=l*m+d*o,c=c*m+p*o,h=h*m+g*o}else{a=a*m+u*o,l=l*m+d*o,c=c*m+p*o,h=h*m+g*o;let f=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=f,l*=f,c*=f,h*=f}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=o*p+c*h+a*d-l*u,t[e+1]=a*p+c*u+l*h-o*d,t[e+2]=l*p+c*d+o*u-a*h,t[e+3]=c*p-o*h-a*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),p=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<1e-8)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var aa=new z,ch=new Xe;class te{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],g=i[0],x=i[3],m=i[6],f=i[1],M=i[4],y=i[7],_=i[2],w=i[5],E=i[8];return s[0]=r*g+o*f+a*_,s[3]=r*x+o*M+a*w,s[6]=r*m+o*y+a*E,s[1]=l*g+c*f+h*_,s[4]=l*x+c*M+h*w,s[7]=l*m+c*y+h*E,s[2]=u*g+d*f+p*_,s[5]=u*x+d*M+p*w,s[8]=u*m+d*y+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=h*g,t[1]=(i*l-c*n)*g,t[2]=(o*n-i*r)*g,t[3]=u*g,t[4]=(c*e-i*a)*g,t[5]=(i*s-o*e)*g,t[6]=d*g,t[7]=(n*a-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(la.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(la.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(la.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var la=new te,hh=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uh=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:hh,fromXYZ:uh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:hh,fromXYZ:uh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var he=jf();function Vn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ls(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Yi;class Hl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Yi===void 0)Yi=Os("canvas");Yi.width=t.width,Yi.height=t.height;let i=Yi.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Yi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Os("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Vn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Vn(e[n]/255)*255);else e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Qf=0;class Zs{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(ca(i[r].image));else s.push(ca(i[r]))}else s=ca(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ca(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return Hl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return jt("Texture: Unable to serialize Texture."),{}}var tp=0,ha=new z;class ke extends $n{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=ke.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=ms(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ha).x}get height(){return this.source.getSize(ha).y}get depth(){return this.source.getSize(ha).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=300;ke.DEFAULT_ANISOTROPY=1;class ve{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=.01,o=.1,a=t.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],p=a[9],g=a[2],x=a[6],m=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(p+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(d+1)/2,_=(m+1)/2,w=(c+u)/4,E=(h+g)/4,b=(p+x)/4;if(M>y&&M>_)if(M<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(M),i=w/n,s=E/n;else if(y>_)if(y<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(y),n=w/i,s=b/i;else if(_<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(_),n=E/s,i=b/s;return this.set(n,i,s,e),this}let f=Math.sqrt((x-p)*(x-p)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(x-p)/f,this.y=(h-g)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gl extends $n{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ke({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends Gl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class uo extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wl extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class de{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,u,d,p,g,x){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,u,d,p,g,x)}set(t,e,n,i,s,r,o,a,l,c,h,u,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new de().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Zi.setFromMatrixColumn(t,0).length(),s=1/Zi.setFromMatrixColumn(t,1).length(),r=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,p=o*c,g=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=d+p*l,e[5]=u-g*l,e[9]=-o*a,e[2]=g-u*l,e[6]=p+d*l,e[10]=r*a}else if(t.order==="YXZ"){let u=a*c,d=a*h,p=l*c,g=l*h;e[0]=u+g*o,e[4]=p*o-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=d*o-p,e[6]=g+u*o,e[10]=r*a}else if(t.order==="ZXY"){let u=a*c,d=a*h,p=l*c,g=l*h;e[0]=u-g*o,e[4]=-r*h,e[8]=p+d*o,e[1]=d+p*o,e[5]=r*c,e[9]=g-u*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let u=r*c,d=r*h,p=o*c,g=o*h;e[0]=a*c,e[4]=p*l-d,e[8]=u*l+g,e[1]=a*h,e[5]=g*l+u,e[9]=d*l-p,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*l,p=o*a,g=o*l;e[0]=a*c,e[4]=g-u*h,e[8]=p*h+d,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*h+p,e[10]=u-g*h}else if(t.order==="XZY"){let u=r*a,d=r*l,p=o*a,g=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=u*h+g,e[5]=r*c,e[9]=d*h-p,e[2]=p*h-d,e[6]=o*c,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let i=this.elements;if(en.subVectors(t,e),en.lengthSq()===0)en.z=1;if(en.normalize(),ni.crossVectors(n,en),ni.lengthSq()===0){if(Math.abs(n.z)===1)en.x+=1e-4;else en.z+=1e-4;en.normalize(),ni.crossVectors(n,en)}return ni.normalize(),Er.crossVectors(en,ni),i[0]=ni.x,i[4]=Er.x,i[8]=en.x,i[1]=ni.y,i[5]=Er.y,i[9]=en.y,i[2]=ni.z,i[6]=Er.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],f=n[3],M=n[7],y=n[11],_=n[15],w=i[0],E=i[4],b=i[8],S=i[12],v=i[1],R=i[5],C=i[9],I=i[13],D=i[2],L=i[6],N=i[10],B=i[14],k=i[3],Z=i[7],G=i[11],q=i[15];return s[0]=r*w+o*v+a*D+l*k,s[4]=r*E+o*R+a*L+l*Z,s[8]=r*b+o*C+a*N+l*G,s[12]=r*S+o*I+a*B+l*q,s[1]=c*w+h*v+u*D+d*k,s[5]=c*E+h*R+u*L+d*Z,s[9]=c*b+h*C+u*N+d*G,s[13]=c*S+h*I+u*B+d*q,s[2]=p*w+g*v+x*D+m*k,s[6]=p*E+g*R+x*L+m*Z,s[10]=p*b+g*C+x*N+m*G,s[14]=p*S+g*I+x*B+m*q,s[3]=f*w+M*v+y*D+_*k,s[7]=f*E+M*R+y*L+_*Z,s[11]=f*b+M*C+y*N+_*G,s[15]=f*S+M*I+y*B+_*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15],f=a*d-l*u,M=o*d-l*h,y=o*u-a*h,_=r*d-l*c,w=r*u-a*c,E=r*h-o*c;return e*(g*f-x*M+m*y)-n*(p*f-x*_+m*w)+i*(p*M-g*_+m*E)-s*(p*y-g*w+x*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],f=e*o-n*r,M=e*a-i*r,y=e*l-s*r,_=n*a-i*o,w=n*l-s*o,E=i*l-s*a,b=c*g-h*p,S=c*x-u*p,v=c*m-d*p,R=h*x-u*g,C=h*m-d*g,I=u*m-d*x,D=f*I-M*C+y*R+_*v-w*S+E*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(o*I-a*C+l*R)*L,t[1]=(i*C-n*I-s*R)*L,t[2]=(g*E-x*w+m*_)*L,t[3]=(u*w-h*E-d*_)*L,t[4]=(a*v-r*I-l*S)*L,t[5]=(e*I-i*v+s*S)*L,t[6]=(x*y-p*E-m*M)*L,t[7]=(c*E-u*y+d*M)*L,t[8]=(r*C-o*v+l*b)*L,t[9]=(n*v-e*C-s*b)*L,t[10]=(p*w-g*y+m*f)*L,t[11]=(h*y-c*w-d*f)*L,t[12]=(o*S-r*R-a*b)*L,t[13]=(e*R-n*S+i*b)*L,t[14]=(g*M-p*_-x*f)*L,t[15]=(c*_-h*M+u*f)*L,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,p=s*h,g=r*c,x=r*h,m=o*h,f=a*l,M=a*c,y=a*h,{x:_,y:w,z:E}=n;return i[0]=(1-(g+m))*_,i[1]=(d+y)*_,i[2]=(p-M)*_,i[3]=0,i[4]=(d-y)*w,i[5]=(1-(u+m))*w,i[6]=(x+f)*w,i[7]=0,i[8]=(p+M)*E,i[9]=(x-f)*E,i[10]=(1-(u+g))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Zi.set(i[0],i[1],i[2]).length(),o=Zi.set(i[4],i[5],i[6]).length(),a=Zi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;pn.copy(this);let l=1/r,c=1/o,h=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=c,pn.elements[5]*=c,pn.elements[6]*=c,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,g;if(a)p=s/(r-s),g=r*s/(r-s);else if(o===2e3)p=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===2001)p=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,g;if(a)p=1/(r-s),g=r/(r-s);else if(o===2e3)p=-2/(r-s),g=-(r+s)/(r-s);else if(o===2001)p=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Zi=new z,pn=new de,ep=new z(0,0,0),np=new z(1,1,1),ni=new z,Er=new z,en=new z,dh=new de,fh=new Xe;class sn{constructor(t=0,e=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(le(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-le(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class fo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var ip=0,ph=new z,Ji=new Xe,kn=new de,Tr=new z,Rs=new z,sp=new z,rp=new Xe,mh=new z(1,0,0),gh=new z(0,1,0),bh=new z(0,0,1),xh={type:"added"},op={type:"removed"},Ki={type:"childadded",child:null},ua={type:"childremoved",child:null},da=!0,fa=!0;class Ke extends $n{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();let t=new z,e=new sn,n=new Xe,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new de},normalMatrix:{value:new te}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=da,this.matrixWorldAutoUpdate=fa,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Tr.copy(t);else Tr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)kn.lookAt(Rs,Tr,this.up);else kn.lookAt(Tr,Rs,this.up);if(this.quaternion.setFromRotationMatrix(kn),i)kn.extractRotation(i.matrixWorld),Ji.setFromRotationMatrix(kn),this.quaternion.premultiply(Ji.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Jt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null;else Jt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),ua.child=t,this.dispatchEvent(ua),ua.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld);return t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xh),Ki.child=t,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),da}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),da=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fa=t}}Ke.DEFAULT_UP=new z(0,1,0);class An extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}var ap={type:"move"};class Js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(l,g);if(x!==null)m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius;m.visible=x!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;if(l.inputState.pinching&&u>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(ap)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},vi={h:0,s:0,l:0};function pa(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return t+(e-t)*6*n;if(n<.5)return e;if(n<.6666666666666666)return t+(e-t)*6*(.6666666666666666-n);return t}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=he.workingColorSpace){if(t=Zf(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=pa(r,s,t+.3333333333333333),this.g=pa(r,s,t),this.b=pa(r,s,t-.3333333333333333)}return he.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)jt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=zu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else jt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return he.workingToColorSpace(Ve.copy(this),t),Math.round(le(Ve.r*255,0,255))*65536+Math.round(le(Ve.g*255,0,255))*256+Math.round(le(Ve.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Ve.copy(this),e);let{r:n,g:i,b:s}=Ve,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t="srgb"){he.workingToColorSpace(Ve.copy(this),t);let{r:e,g:n,b:i}=Ve;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(mn),t.getHSL(vi),mn.s===0)mn.h=vi.h;if(vi.s===0)vi.h=mn.h;let n=oa(mn.h,vi.h,e),i=oa(mn.s,vi.s,e),s=oa(mn.l,vi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ve=new Ot;Ot.NAMES=zu;class Ks{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ot(t),this.near=e,this.far=n}clone(){return new Ks(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class po extends Ke{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var gn=new z,Bn=new z,ma=new z,zn=new z,ji=new z,Qi=new z,yh=new z,ga=new z,ba=new z,xa=new z,ya=new ve,_a=new ve,va=new ve;class Wn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){gn.subVectors(i,e),Bn.subVectors(n,e),ma.subVectors(t,e);let r=gn.dot(gn),o=gn.dot(Bn),a=gn.dot(ma),l=Bn.dot(Bn),c=Bn.dot(ma),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,p=(r*c-o*a)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,zn)===null)return!1;return zn.x>=0&&zn.y>=0&&zn.x+zn.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,zn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,zn.x),a.addScaledVector(r,zn.y),a.addScaledVector(o,zn.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return ya.setScalar(0),_a.setScalar(0),va.setScalar(0),ya.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ya,s.x),r.addScaledVector(_a,s.y),r.addScaledVector(va,s.z),r}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),Bn.subVectors(t,e),gn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;ji.subVectors(i,n),Qi.subVectors(s,n),ga.subVectors(t,n);let a=ji.dot(ga),l=Qi.dot(ga);if(a<=0&&l<=0)return e.copy(n);ba.subVectors(t,i);let c=ji.dot(ba),h=Qi.dot(ba);if(c>=0&&h<=c)return e.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(ji,r);xa.subVectors(t,s);let d=ji.dot(xa),p=Qi.dot(xa);if(p>=0&&d<=p)return e.copy(s);let g=d*l-a*p;if(g<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(n).addScaledVector(Qi,o);let x=c*p-d*h;if(x<=0&&h-c>=0&&d-p>=0)return yh.subVectors(s,i),o=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(yh,o);let m=1/(x+g+u);return r=g*m,o=u*m,e.copy(n).addScaledVector(ji,r).addScaledVector(Qi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Yn{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,bn);else bn.fromBufferAttribute(s,r);bn.applyMatrix4(t.matrixWorld),this.expandByPoint(bn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();Ar.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ar.copy(n.boundingBox)}Ar.applyMatrix4(t.matrixWorld),this.union(Ar)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,bn),bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Cs),Rr.subVectors(this.max,Cs),ts.subVectors(t.a,Cs),es.subVectors(t.b,Cs),ns.subVectors(t.c,Cs),!Ma(lp,ts,es,ns,Rr))return!1;ii.subVectors(es,ts),si.subVectors(ns,es),Mi.subVectors(ts,ns);let e=[0,-ii.z,ii.y,0,-si.z,si.y,0,-Mi.z,Mi.y,ii.z,0,-ii.x,si.z,0,-si.x,Mi.z,0,-Mi.x,-ii.y,ii.x,0,-si.y,si.x,0,-Mi.y,Mi.x,0];if(!Ma(e,ts,es,ns,Rr))return!1;return Cr.crossVectors(ii,si),e=[Cr.x,Cr.y,Cr.z],Ma(e,ts,es,ns,Rr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(bn).length()*.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Hn=[new z,new z,new z,new z,new z,new z,new z,new z],bn=new z,Ar=new Yn,ts=new z,es=new z,ns=new z,ii=new z,si=new z,Mi=new z,Cs=new z,Rr=new z,Cr=new z,Si=new z,lp=[1,0,0,0,1,0,0,0,1];function Ma(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Si.fromArray(t,r);let a=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=n.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ae=new z,Ir=new xt,cp=0;class Be extends $n{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?zl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ir.fromBufferAttribute(this,e),Ir.applyMatrix3(t),this.setXY(e,Ir.x,Ir.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Jf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kf(t,this.array)}}class mo extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class go extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class be extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}var hp=new Yn,Is=new z,Sa=new z;class Ui{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else hp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Is.subVectors(t,this.center);let e=Is.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Is,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Is.copy(t.center).add(Sa)),this.expandByPoint(Is.copy(t.center).sub(Sa));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var up=0,an=new de,wa=new Ke,is=new z,nn=new Yn,Ps=new Yn,Sn=new z,Pr=new z,Lr=new z;class Ee extends $n{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(qf(t)?go:mo)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new te().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return wa.lookAt(t),wa.updateMatrix(),this.applyMatrix4(wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new Yn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(nn.setFromBufferAttribute(s),this.morphTargetsRelative)Pr.addVectors(this.boundingBox.min,nn.min),Lr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Pr),this.boundingBox.expandByPoint(Lr);else this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ui;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Ps.setFromBufferAttribute(o),this.morphTargetsRelative)Pr.addVectors(nn.min,Ps.min),Lr.addVectors(nn.max,Ps.max),nn.expandByPoint(Pr),nn.expandByPoint(Lr);else nn.expandByPoint(Ps.min),nn.expandByPoint(Ps.max)}nn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Sn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Sn));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Sn.fromBufferAttribute(o,l),a)is.fromBufferAttribute(t,l),Sn.add(is);i=Math.max(i,n.distanceToSquared(Sn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let S=0;S<n.count;S++)o[S]=new z,a[S]=new z;let c=new z,h=new z,u=new z,d=new xt,p=new xt,g=new xt,x=new z,m=new z;function f(S,v,R){l[S]=l[v]=l[R]=1,c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),u.fromBufferAttribute(n,R),d.fromBufferAttribute(s,S),p.fromBufferAttribute(s,v),g.fromBufferAttribute(s,R),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let C=1/(p.x*g.y-g.x*p.y);if(!isFinite(C))return;x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[S].add(x),o[v].add(x),o[R].add(x),a[S].add(m),a[v].add(m),a[R].add(m)}let M=this.groups;if(M.length===0)M=[{start:0,count:t.count}];for(let S=0,v=M.length;S<v;++S){let R=M[S],{start:C,count:I}=R;for(let D=C,L=Math.min(t.count,C+I);D<L;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let y=new z,_=new z,w=new z,E=new z;function b(S){w.fromBufferAttribute(i,S),E.copy(w);let v=o[S];if(y.copy(v),y.sub(w.multiplyScalar(w.dot(v))).normalize(),y.lengthSq()===0){if(Math.abs(E.x)<.9)y.set(1,0,0);else y.set(0,1,0);y.crossVectors(E,y).normalize()}_.crossVectors(E,v);let C=_.dot(a[S])<0?-1:1;r.setXYZW(S,y.x,y.y,y.z,C)}for(let S=0,v=n.count;S<v;++S)if(l[S])b(S);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new z,s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),x=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,p),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),o.add(c),a.add(c),l.add(c),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,p=0;for(let g=0,x=a.length;g<x;g++){if(o.isInterleavedBufferAttribute)d=a[g]*o.data.stride+o.offset;else d=a[g]*c;for(let m=0;m<c;m++)u[p++]=l[d++]}return new Be(u,c,h)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Ee,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var Ea=new z,dp=new z,fp=new te;class En{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Ea.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Ea),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),i=this.coplanarPoint(Ea).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var pp=0;class ci extends $n{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Ot().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new En().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new xt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new xt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Gn=new z,Ta=new z,Dr=new z,Nr=new z;class Vl{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Gn.copy(this.origin).addScaledVector(this.direction,e),Gn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Ta.copy(t).add(e).multiplyScalar(.5),Dr.copy(e).sub(t).normalize(),Nr.copy(this.origin).sub(Ta);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Dr),o=Nr.dot(this.direction),a=-Nr.dot(Dr),l=Nr.lengthSq(),c=Math.abs(1-r*r),h,u,d,p;if(c>0)if(h=r*a-o,u=r*o-a,p=s*c,h>=0)if(u>=-p)if(u<=p){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-p)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=p)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ta).addScaledVector(Dr,u);return d}intersectSphere(t,e){if(t.radius<0)return null;Gn.subVectors(t.center,this.origin);let n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h;else o=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Gn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,g=e.y-r.y,x=e.z-r.z,m=n.x-r.x,f=n.y-r.y,M=n.z-r.z,y=Math.abs(a),_=Math.abs(l),w=Math.abs(c),E,b,S,v,R,C,I,D,L,N,B,k;if(y>=_&&y>=w)if(S=a,C=h,L=p,k=m,a>=0)E=l,b=c,v=u,R=d,I=g,D=x,N=f,B=M;else E=c,b=l,v=d,R=u,I=x,D=g,N=M,B=f;else if(_>=w)if(S=l,C=u,L=g,k=f,l>=0)E=c,b=a,v=d,R=h,I=x,D=p,N=M,B=m;else E=a,b=c,v=h,R=d,I=p,D=x,N=m,B=M;else if(S=c,C=d,L=x,k=M,c>=0)E=a,b=l,v=h,R=u,I=p,D=g,N=m,B=f;else E=l,b=a,v=u,R=h,I=g,D=p,N=f,B=m;if(S===0)return null;let Z=E/S,G=b/S,q=1/S,dt=v-Z*C,ut=R-G*C,j=I-Z*L,Q=D-G*L,at=N-Z*k,yt=B-G*k,mt=at*Q-yt*j,rt=dt*yt-ut*at,At=j*ut-Q*dt;if(i){if(mt<0||rt<0||At<0)return null}else if((mt<0||rt<0||At<0)&&(mt>0||rt>0||At>0))return null;let Ht=mt+rt+At;if(Ht===0)return null;let Ut=q*(mt*C+rt*L+At*k);if(Ht>0?Ut<0:Ut>0)return null;return this.at(Ut/Ht,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xl extends ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var _h=new de,wi=new Vl,Ur=new Ui,vh=new z,Fr=new z,Or=new z,kr=new z,Mh=new z,Sh=new z,wh=new z,Br=new xt,zr=new xt,Hr=new xt,Aa=new ve,Gr=new ve,Eh=new z,Wr=new z;class ze extends Ke{constructor(t=new Ee,e=new Xl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Gr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Aa.fromBufferAttribute(r[l],e),o)Gr.addScaledVector(Aa,h);else Gr.addScaledVector(Aa.sub(n),h)}n.add(Gr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Ur.copy(n.boundingSphere),Ur.applyMatrix4(s),wi.copy(t.ray).recast(t.near),Ur.containsPoint(wi.origin)===!1){if(wi.intersectSphere(Ur,vh)===null)return;if(wi.origin.distanceToSquared(vh)>(t.far-t.near)**2)return}if(_h.copy(s).invert(),wi.copy(t.ray).applyMatrix4(_h),n.boundingBox!==null){if(wi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,wi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=r[x.materialIndex],f=Math.max(x.start,d.start),M=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let y=f,_=M;y<_;y+=3){let w=o.getX(y),E=o.getX(y+1),b=o.getX(y+2);if(i=Vr(this,m,t,n,l,c,h,w,E,b),i)i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let f=o.getX(x),M=o.getX(x+1),y=o.getX(x+2);if(i=Vr(this,r,t,n,l,c,h,f,M,y),i)i.faceIndex=Math.floor(x/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let p=0,g=u.length;p<g;p++){let x=u[p],m=r[x.materialIndex],f=Math.max(x.start,d.start),M=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=f,_=M;y<_;y+=3){let w=y,E=y+1,b=y+2;if(i=Vr(this,m,t,n,l,c,h,w,E,b),i)i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let f=x,M=x+1,y=x+2;if(i=Vr(this,r,t,n,l,c,h,f,M,y),i)i.faceIndex=Math.floor(x/3),e.push(i)}}}}function mp(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;Wr.copy(a),Wr.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Wr);if(c<n.near||c>n.far)return null;return{distance:c,point:Wr.clone(),object:t}}function Vr(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Fr),t.getVertexAttribute("position",l,Or),t.getVertexAttribute("position",c,kr);let h=mp(t,e,n,i,Fr,Or,kr,Eh);if(h){let u=new z;if(Wn.getBarycoord(Eh,Fr,Or,kr,u),s)t.getVertexAttribute("uv",a,Br),t.getVertexAttribute("uv",l,zr),t.getVertexAttribute("uv",c,Hr),h.uv=new xt().addScaledVector(Br,u.x).addScaledVector(zr,u.y).addScaledVector(Hr,u.z);if(r)t.getVertexAttribute("uv1",a,Br),t.getVertexAttribute("uv1",l,zr),t.getVertexAttribute("uv1",c,Hr),h.uv1=new xt().addScaledVector(Br,u.x).addScaledVector(zr,u.y).addScaledVector(Hr,u.z);if(o){if(t.getVertexAttribute("normal",a,Mh),t.getVertexAttribute("normal",l,Sh),t.getVertexAttribute("normal",c,wh),h.normal=new z().addScaledVector(Mh,u.x).addScaledVector(Sh,u.y).addScaledVector(wh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new z,materialIndex:0};Wn.getNormal(Fr,Or,kr,d.normal),h.face=d,h.barycoord=u}return h}class bo extends ke{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var ss=new de,Th=new de,Xr=[],Ah=new Yn,gp=new de,Ls=new ze,Ds=new Ui;class js extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new oi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,gp)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new Yn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Ah.copy(t.boundingBox).applyMatrix4(ss),this.boundingBox.union(Ah)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ui;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ss),Ds.copy(t.boundingSphere).applyMatrix4(ss),this.boundingSphere.union(Ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Ds.copy(this.boundingSphere),Ds.applyMatrix4(n),t.ray.intersectsSphere(Ds)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,ss),Th.multiplyMatrices(n,ss),Ls.matrixWorld=Th,Ls.raycast(t,Xr);for(let r=0,o=Xr.length;r<o;r++){let a=Xr[r];a.instanceId=s,a.object=this,e.push(a)}Xr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new oi(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new bo(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var Ei=new Ui,bp=new xt(.5,.5),qr=new z;class Ai{constructor(t=new En,e=new En,n=new En,i=new En,s=new En,r=new En){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],M=s[13],y=s[14],_=s[15];if(i[0].setComponents(l-r,d-c,m-p,_-f).normalize(),i[1].setComponents(l+r,d+c,m+p,_+f).normalize(),i[2].setComponents(l+o,d+h,m+g,_+M).normalize(),i[3].setComponents(l-o,d-h,m-g,_-M).normalize(),n)i[4].setComponents(a,u,x,y).normalize(),i[5].setComponents(l-a,d-u,m-x,_-y).normalize();else if(i[4].setComponents(l-a,d-u,m-x,_-y).normalize(),e===2e3)i[5].setComponents(l+a,d+u,m+x,_+y).normalize();else if(e===2001)i[5].setComponents(a,u,x,y).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();Ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();Ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(t){Ei.center.set(0,0,0);let e=bp.distanceTo(t.center);return Ei.radius=.7071067811865476+e,Ei.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(qr.x=i.normal.x>0?t.max.x:t.min.x,qr.y=i.normal.y>0?t.max.y:t.min.y,qr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Rh=new de;class xo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Rh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ai;n[i].setFromProjectionMatrix(Rh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Ai;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new xo().copy(this)}}class yo extends ke{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qs extends ke{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class hi extends ke{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class _o extends hi{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class vo extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ui extends Ee{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new be(l,3)),this.setAttribute("normal",new be(c,3)),this.setAttribute("uv",new be(h,2));function p(g,x,m,f,M,y,_,w,E,b,S){let v=y/E,R=_/b,C=y/2,I=_/2,D=w/2,L=E+1,N=b+1,B=0,k=0,Z=new z;for(let G=0;G<N;G++){let q=G*R-I;for(let dt=0;dt<L;dt++){let ut=dt*v-C;Z[g]=ut*f,Z[x]=q*M,Z[m]=D,l.push(Z.x,Z.y,Z.z),Z[g]=0,Z[x]=0,Z[m]=w>0?1:-1,c.push(Z.x,Z.y,Z.z),h.push(dt/E),h.push(1-G/b),B+=1}}for(let G=0;G<b;G++)for(let q=0;q<E;q++){let dt=u+q+L*G,ut=u+q+L*(G+1),j=u+(q+1)+L*(G+1),Q=u+(q+1)+L*G;a.push(dt,ut,Q),a.push(ut,j,Q),k+=6}o.addGroup(d,k,S),d+=k,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Zn extends Ee{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],p=0,g=[],x=n/2,m=0;if(f(),r===!1){if(t>0)M(!0);if(e>0)M(!1)}this.setIndex(c),this.setAttribute("position",new be(h,3)),this.setAttribute("normal",new be(u,3)),this.setAttribute("uv",new be(d,2));function f(){let y=new z,_=new z,w=0,E=(e-t)/n;for(let b=0;b<=s;b++){let S=[],v=b/s,R=v*(e-t)+t;for(let C=0;C<=i;C++){let I=C/i,D=I*a+o,L=Math.sin(D),N=Math.cos(D);_.x=R*L,_.y=-v*n+x,_.z=R*N,h.push(_.x,_.y,_.z),y.set(L,E,N).normalize(),u.push(y.x,y.y,y.z),d.push(I,1-v),S.push(p++)}g.push(S)}for(let b=0;b<i;b++)for(let S=0;S<s;S++){let v=g[S][b],R=g[S+1][b],C=g[S+1][b+1],I=g[S][b+1];if(t>0||S!==0)c.push(v,R,I),w+=3;if(e>0||S!==s-1)c.push(R,C,I),w+=3}l.addGroup(m,w,0),m+=w}function M(y){let _=p,w=new xt,E=new z,b=0,S=y===!0?t:e,v=y===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,x*v,0),u.push(0,v,0),d.push(.5,.5),p++;let R=p;for(let C=0;C<=i;C++){let D=C/i*a+o,L=Math.cos(D),N=Math.sin(D);E.x=S*N,E.y=x*v,E.z=S*L,h.push(E.x,E.y,E.z),u.push(0,v,0),w.x=L*.5+.5,w.y=N*.5*v+.5,d.push(w.x,w.y),p++}for(let C=0;C<i;C++){let I=_+C,D=R+C;if(y===!0)c.push(D,D+1,I);else c.push(D+1,D,I);b+=3}l.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tr extends Zn{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new tr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Mo extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new be(s,3)),this.setAttribute("normal",new be(s.slice(),3)),this.setAttribute("uv",new be(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(f){let M=new z,y=new z,_=new z;for(let w=0;w<e.length;w+=3)d(e[w+0],M),d(e[w+1],y),d(e[w+2],_),a(M,y,_,f)}function a(f,M,y,_){let w=_+1,E=[];for(let b=0;b<=w;b++){E[b]=[];let S=f.clone().lerp(y,b/w),v=M.clone().lerp(y,b/w),R=w-b;for(let C=0;C<=R;C++)if(C===0&&b===w)E[b][C]=S;else E[b][C]=S.clone().lerp(v,C/R)}for(let b=0;b<w;b++)for(let S=0;S<2*(w-b)-1;S++){let v=Math.floor(S/2);if(S%2===0)u(E[b][v+1]),u(E[b+1][v]),u(E[b][v]);else u(E[b][v+1]),u(E[b+1][v+1]),u(E[b+1][v])}}function l(f){let M=new z;for(let y=0;y<s.length;y+=3)M.x=s[y+0],M.y=s[y+1],M.z=s[y+2],M.normalize().multiplyScalar(f),s[y+0]=M.x,s[y+1]=M.y,s[y+2]=M.z}function c(){let f=new z;for(let M=0;M<s.length;M+=3){f.x=s[M+0],f.y=s[M+1],f.z=s[M+2];let y=x(f)/2/Math.PI+.5,_=m(f)/Math.PI+.5;r.push(y,1-_)}p(),h()}function h(){for(let f=0;f<r.length;f+=6){let M=r[f+0],y=r[f+2],_=r[f+4],w=Math.max(M,y,_),E=Math.min(M,y,_);if(w>.9&&E<.1){if(M<.2)r[f+0]+=1;if(y<.2)r[f+2]+=1;if(_<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,M){let y=f*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let f=new z,M=new z,y=new z,_=new z,w=new xt,E=new xt,b=new xt;for(let S=0,v=0;S<s.length;S+=9,v+=6){f.set(s[S+0],s[S+1],s[S+2]),M.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),w.set(r[v+0],r[v+1]),E.set(r[v+2],r[v+3]),b.set(r[v+4],r[v+5]),_.copy(f).add(M).add(y).divideScalar(3);let R=x(_);g(w,v+0,f,R),g(E,v+2,M,R),g(b,v+4,y,R)}}function g(f,M,y,_){if(_<0&&f.x===1)r[M]=f.x-1;if(y.x===0&&y.z===0)r[M]=_/2/Math.PI+.5}function x(f){return Math.atan2(f.z,-f.x)}function m(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.vertices,t.indices,t.radius,t.detail)}}class er extends Mo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new er(t.radius,t.detail)}}class hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new xt:new z);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],s=[],r=[],o=new z,a=new de;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(le(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(le(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let p=1;p<=t;p++)s[p].applyMatrix4(a.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class nr extends hn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new xt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ql extends nr{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function $l(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Ch=new z,Ih=new z,Ra=new $l,Ca=new $l,Ia=new $l;class Yl extends hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Ih.subVectors(i[0],i[1]).add(i[0]),l=Ih;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Ch.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Ch;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(c),d);if(g<1e-4)g=1;if(p<1e-4)p=g;if(x<1e-4)x=g;Ra.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,g,x),Ca.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,g,x),Ia.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,g,x)}else if(this.curveType==="catmullrom")Ra.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Ca.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Ia.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Ra.calc(a),Ca.calc(a),Ia.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ph(t,e,n,i,s){let r=(i-e)*.5,o=(s-n)*.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function xp(t,e){let n=1-t;return n*n*e}function yp(t,e){return 2*(1-t)*t*e}function _p(t,e){return t*t*e}function Us(t,e,n,i){return xp(t,e)+yp(t,n)+_p(t,i)}function vp(t,e){let n=1-t;return n*n*n*e}function Mp(t,e){let n=1-t;return 3*n*n*t*e}function Sp(t,e){return 3*(1-t)*t*t*e}function wp(t,e){return t*t*t*e}function Fs(t,e,n,i,s){return vp(t,e)+Mp(t,n)+Sp(t,i)+wp(t,s)}class So extends hn{constructor(t=new xt,e=new xt,n=new xt,i=new xt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new xt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Fs(t,i.x,s.x,r.x,o.x),Fs(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zl extends hn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Fs(t,i.x,s.x,r.x,o.x),Fs(t,i.y,s.y,r.y,o.y),Fs(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class wo extends hn{constructor(t=new xt,e=new xt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new xt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new xt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends hn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Eo extends hn{constructor(t=new xt,e=new xt,n=new xt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new xt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Us(t,i.x,s.x,r.x),Us(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Kl extends hn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Us(t,i.x,s.x,r.x),Us(t,i.y,s.y,r.y),Us(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class To extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new xt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ph(o,a.x,l.x,c.x,h.x),Ph(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new xt().fromArray(i))}return this}}var La=Object.freeze({__proto__:null,ArcCurve:ql,CatmullRomCurve3:Yl,CubicBezierCurve:So,CubicBezierCurve3:Zl,EllipseCurve:nr,LineCurve:wo,LineCurve3:Jl,QuadraticBezierCurve:Eo,QuadraticBezierCurve3:Kl,SplineCurve:To});class jl extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new La[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new La[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class to extends jl{constructor(t){if(super(),this.type="Path",this.currentPoint=new xt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wo(this.currentPoint.clone(),new xt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Eo(this.currentPoint.clone(),new xt(t,e),new xt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new So(this.currentPoint.clone(),new xt(t,e),new xt(n,i),new xt(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new To(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new nr(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ir extends to{constructor(t){super(t),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new to().fromJSON(i))}return this}}function Ep(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Hu(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=Ip(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,u=l;for(let d=n;d<s;d+=n){let p=t[d],g=t[d+1];if(p<a)a=p;if(g<l)l=g;if(p>h)h=p;if(g>u)u=g}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ks(r,o,n,a,l,c,0),o}function Hu(t,e,n,i,s){let r;if(s===Hp(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=Lh(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=Lh(o/i|0,t[o],t[o+1],r);if(r&&hs(r,r.next))zs(r),r=r.next;return r}function Ri(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(hs(n,n.next)||Se(n.prev,n,n.next)===0)){if(zs(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ks(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)Up(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Ap(t,i,s,r):Tp(t)){e.push(l.i,t.i,c.i),zs(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)ks(Ri(t),e,n,i,s,r,1);else if(o===1)t=Rp(Ri(t),e),ks(t,e,n,i,s,r,2);else if(o===2)Cp(t,e,n,i,s,r);break}}}function Tp(t){let e=t.prev,n=t,i=t.next;if(Se(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c),g=i.next;while(g!==e){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ns(s,a,r,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ap(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=Math.min(a,l,c),g=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),f=Da(p,g,e,n,i),M=Da(x,m,e,n,i),{prevZ:y,nextZ:_}=t;while(y&&y.z>=f&&_&&_.z<=M){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ns(a,h,l,u,c,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;if(y=y.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ns(a,h,l,u,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}while(y&&y.z>=f){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ns(a,h,l,u,c,d,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.prevZ}while(_&&_.z<=M){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&Ns(a,h,l,u,c,d,_.x,_.y)&&Se(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Rp(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!hs(i,s)&&Wu(i,n,n.next,s)&&Bs(i,s)&&Bs(s,i))e.push(i.i,n.i,s.i),zs(n),zs(n.next),n=t=s;n=n.next}while(n!==t);return Ri(n)}function Cp(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&kp(o,a)){let l=Vu(o,a);o=Ri(o,o.next),l=Ri(l,l.next),ks(o,e,n,i,s,r,0),ks(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function Ip(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Hu(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Op(c))}s.sort(Pp);for(let r=0;r<s.length;r++)n=Lp(s[r],n);return n}function Pp(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Lp(t,e){let n=Dp(t,e);if(!n)return e;let i=Vu(n,t);return Ri(i,i.next),Ri(n,n.next)}function Dp(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(hs(t,n))return n;do{if(hs(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,o=n.x<n.next.x?n:n.next,u===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Gu(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Bs(n,t)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&Np(o,n))))o=n,h=u}n=n.next}while(n!==a);return o}function Np(t,e){return Se(t.prev,t,e.prev)<0&&Se(e.next,t,t.next)<0}function Up(t,e,n,i){let s=t;do{if(s.z===0)s.z=Da(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Fp(s)}function Fp(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function Da(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Op(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Gu(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Ns(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&Gu(t,e,n,i,s,r,o,a)}function kp(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Bp(t,e)&&(Bs(t,e)&&Bs(e,t)&&zp(t,e)&&(Se(t.prev,t,e.prev)||Se(t,e.prev,e))||hs(t,e)&&Se(t.prev,t,t.next)>0&&Se(e.prev,e,e.next)>0)}function Se(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function hs(t,e){return t.x===e.x&&t.y===e.y}function Wu(t,e,n,i){let s=Yr(Se(t,e,n)),r=Yr(Se(t,e,i)),o=Yr(Se(n,i,t)),a=Yr(Se(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&$r(t,n,e))return!0;if(r===0&&$r(t,i,e))return!0;if(o===0&&$r(n,t,i))return!0;if(a===0&&$r(n,e,i))return!0;return!1}function $r(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Yr(t){return t>0?1:t<0?-1:0}function Bp(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Wu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Bs(t,e){return Se(t.prev,t,t.next)<0?Se(t,e,t.next)>=0&&Se(t,t.prev,e)>=0:Se(t,e,t.prev)<0||Se(t,t.next,e)<0}function zp(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function Vu(t,e){let n=Na(t.i,t.x,t.y),i=Na(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Lh(t,e,n,i){let s=Na(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function zs(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Na(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hp(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class Xu{static triangulate(t,e,n=2){return Ep(t,e,n)}}class Ti{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ti.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Dh(t),Nh(n,t);let r=t.length;e.forEach(Dh);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Nh(n,e[a]);let o=Xu.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Dh(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Nh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class sr extends Ee{constructor(t=new ir([new xt(.5,.5),new xt(-.5,.5),new xt(-.5,-.5),new xt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new be(i,3)),this.setAttribute("uv",new be(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,f=e.UVGenerator!==void 0?e.UVGenerator:Gp,M,y=!1,_,w,E,b;if(m){M=m.getSpacedPoints(c),y=!0,u=!1;let it=m.isCatmullRomCurve3?m.closed:!1;_=m.computeFrenetFrames(c,it),w=new z,E=new z,b=new z}if(!u)x=0,d=0,p=0,g=0;let S=o.extractPoints(l),{shape:v,holes:R}=S;if(!Ti.isClockWise(v))v=v.reverse();for(let it=0,ft=R.length;it<ft;it++){let pt=R[it];if(Ti.isClockWise(pt))R[it]=pt.reverse()}function I(it){let lt=it[0];for(let U=1;U<=it.length;U++){let et=U%it.length,Y=it[et],ht=Y.x-lt.x,Rt=Y.y-lt.y,Kt=ht*ht+Rt*Rt,O=Math.max(Math.abs(Y.x),Math.abs(Y.y),Math.abs(lt.x),Math.abs(lt.y)),pe=10000000000000001e-36*O*O;if(Kt<=pe){it.splice(et,1),U--;continue}lt=Y}}I(v),R.forEach(I);let D=R.length,L=v;for(let it=0;it<D;it++){let ft=R[it];v=v.concat(ft)}function N(it,ft,pt){if(!ft)Jt("ExtrudeGeometry: vec does not exist");return it.clone().addScaledVector(ft,pt)}let B=v.length;function k(it,ft,pt){let lt,U,et,Y=it.x-ft.x,ht=it.y-ft.y,Rt=pt.x-it.x,Kt=pt.y-it.y,O=Y*Y+ht*ht,pe=Y*Kt-ht*Rt;if(Math.abs(pe)>Number.EPSILON){let Ct=Math.sqrt(O),Yt=Math.sqrt(Rt*Rt+Kt*Kt),gt=ft.x-ht/Ct,re=ft.y+Y/Ct,Wt=pt.x-Kt/Yt,Vt=pt.y+Rt/Yt,Ce=((Wt-gt)*Kt-(Vt-re)*Rt)/(Y*Kt-ht*Rt);lt=gt+Y*Ce-it.x,U=re+ht*Ce-it.y;let P=lt*lt+U*U;if(P<=2)return new xt(lt,U);else et=Math.sqrt(P/2)}else{let Ct=!1;if(Y>Number.EPSILON){if(Rt>Number.EPSILON)Ct=!0}else if(Y<-Number.EPSILON){if(Rt<-Number.EPSILON)Ct=!0}else if(Math.sign(ht)===Math.sign(Kt))Ct=!0;if(Ct)lt=-ht,U=Y,et=Math.sqrt(O);else lt=Y,U=ht,et=Math.sqrt(O/2)}return new xt(lt/et,U/et)}let Z=[];for(let it=0,ft=L.length,pt=ft-1,lt=it+1;it<ft;it++,pt++,lt++){if(pt===ft)pt=0;if(lt===ft)lt=0;Z[it]=k(L[it],L[pt],L[lt])}let G=[],q,dt=Z.concat();for(let it=0,ft=D;it<ft;it++){let pt=R[it];q=[];for(let lt=0,U=pt.length,et=U-1,Y=lt+1;lt<U;lt++,et++,Y++){if(et===U)et=0;if(Y===U)Y=0;q[lt]=k(pt[lt],pt[et],pt[Y])}G.push(q),dt=dt.concat(q)}let ut;if(x===0)ut=Ti.triangulateShape(L,R);else{let it=[],ft=[];for(let pt=0;pt<x;pt++){let lt=pt/x,U=d*Math.cos(lt*Math.PI/2),et=p*Math.sin(lt*Math.PI/2)+g;for(let Y=0,ht=L.length;Y<ht;Y++){let Rt=N(L[Y],Z[Y],et);if(rt(Rt.x,Rt.y,-U),lt===0)it.push(Rt)}for(let Y=0,ht=D;Y<ht;Y++){let Rt=R[Y];q=G[Y];let Kt=[];for(let O=0,pe=Rt.length;O<pe;O++){let Ct=N(Rt[O],q[O],et);if(rt(Ct.x,Ct.y,-U),lt===0)Kt.push(Ct)}if(lt===0)ft.push(Kt)}}ut=Ti.triangulateShape(it,ft)}let j=ut.length,Q=p+g;for(let it=0;it<B;it++){let ft=u?N(v[it],dt[it],Q):v[it];if(!y)rt(ft.x,ft.y,0);else E.copy(_.normals[0]).multiplyScalar(ft.x),w.copy(_.binormals[0]).multiplyScalar(ft.y),b.copy(M[0]).add(E).add(w),rt(b.x,b.y,b.z)}for(let it=1;it<=c;it++)for(let ft=0;ft<B;ft++){let pt=u?N(v[ft],dt[ft],Q):v[ft];if(!y)rt(pt.x,pt.y,h/c*it);else E.copy(_.normals[it]).multiplyScalar(pt.x),w.copy(_.binormals[it]).multiplyScalar(pt.y),b.copy(M[it]).add(E).add(w),rt(b.x,b.y,b.z)}for(let it=x-1;it>=0;it--){let ft=it/x,pt=d*Math.cos(ft*Math.PI/2),lt=p*Math.sin(ft*Math.PI/2)+g;for(let U=0,et=L.length;U<et;U++){let Y=N(L[U],Z[U],lt);rt(Y.x,Y.y,h+pt)}for(let U=0,et=R.length;U<et;U++){let Y=R[U];q=G[U];for(let ht=0,Rt=Y.length;ht<Rt;ht++){let Kt=N(Y[ht],q[ht],lt);if(!y)rt(Kt.x,Kt.y,h+pt);else rt(Kt.x,Kt.y+M[c-1].y,M[c-1].x+pt)}}}at(),yt();function at(){let it=i.length/3;if(u){let ft=0,pt=B*ft;for(let lt=0;lt<j;lt++){let U=ut[lt];At(U[2]+pt,U[1]+pt,U[0]+pt)}ft=c+x*2,pt=B*ft;for(let lt=0;lt<j;lt++){let U=ut[lt];At(U[0]+pt,U[1]+pt,U[2]+pt)}}else{for(let ft=0;ft<j;ft++){let pt=ut[ft];At(pt[2],pt[1],pt[0])}for(let ft=0;ft<j;ft++){let pt=ut[ft];At(pt[0]+B*c,pt[1]+B*c,pt[2]+B*c)}}n.addGroup(it,i.length/3-it,0)}function yt(){let it=i.length/3,ft=0;mt(L,ft),ft+=L.length;for(let pt=0,lt=R.length;pt<lt;pt++){let U=R[pt];mt(U,ft),ft+=U.length}n.addGroup(it,i.length/3-it,1)}function mt(it,ft){let pt=it.length;while(--pt>=0){let lt=pt,U=pt-1;if(U<0)U=it.length-1;for(let et=0,Y=c+x*2;et<Y;et++){let ht=B*et,Rt=B*(et+1),Kt=ft+lt+ht,O=ft+U+ht,pe=ft+U+Rt,Ct=ft+lt+Rt;Ht(Kt,O,pe,Ct)}}}function rt(it,ft,pt){a.push(it),a.push(ft),a.push(pt)}function At(it,ft,pt){Ut(it),Ut(ft),Ut(pt);let lt=i.length/3,U=f.generateTopUV(n,i,lt-3,lt-2,lt-1);Zt(U[0]),Zt(U[1]),Zt(U[2])}function Ht(it,ft,pt,lt){Ut(it),Ut(ft),Ut(lt),Ut(ft),Ut(pt),Ut(lt);let U=i.length/3,et=f.generateSideWallUV(n,i,U-6,U-3,U-2,U-1);Zt(et[0]),Zt(et[1]),Zt(et[3]),Zt(et[1]),Zt(et[2]),Zt(et[3])}function Ut(it){i.push(a[it*3+0]),i.push(a[it*3+1]),i.push(a[it*3+2])}function Zt(it){s.push(it.x),s.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new La[i.type]().fromJSON(i);return new sr(n,t.options)}}var Gp={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new xt(r,o),new xt(a,l),new xt(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],f=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new xt(o,1-l),new xt(c,1-u),new xt(d,1-g),new xt(x,1-f)];else return[new xt(a,1-l),new xt(h,1-u),new xt(p,1-g),new xt(m,1-f)]}};function Wp(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Fi extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,u=e/a,d=[],p=[],g=[],x=[];for(let m=0;m<c;m++){let f=m*u-r;for(let M=0;M<l;M++){let y=M*h-s;p.push(y,-f,0),g.push(0,0,1),x.push(M/o),x.push(1-m/a)}}for(let m=0;m<a;m++)for(let f=0;f<o;f++){let M=f+l*m,y=f+l*(m+1),_=f+1+l*(m+1),w=f+1+l*m;d.push(M,y,w),d.push(y,_,w)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.width,t.height,t.widthSegments,t.heightSegments)}}class rr extends Ee{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new z,u=new z,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let f=[],M=m/n,y=r+M*o,_=t*Math.cos(y),w=Math.sqrt(t*t-_*_),E=0;if(m===0&&r===0)E=.5/e;else if(m===n&&a===Math.PI)E=-.5/e;for(let b=0;b<=e;b++){let S=b/e,v=i+S*s;h.x=-w*Math.cos(v),h.y=_,h.z=w*Math.sin(v),p.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),x.push(S+E,1-M),f.push(l++)}c.push(f)}for(let m=0;m<n;m++)for(let f=0;f<e;f++){let M=c[m][f+1],y=c[m][f],_=c[m+1][f],w=c[m+1][f+1];if(m!==0||r>0)d.push(M,y,w);if(m!==n-1||a<Math.PI)d.push(y,_,w)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(g,3)),this.setAttribute("uv",new be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Oi(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Uh(s))if(s.isRenderTargetTexture)jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Uh(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function qe(t){let e={};for(let n=0;n<t.length;n++){let i=Oi(t[n]);for(let s in i)e[s]=i[s]}return e}function Uh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Vp(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ql(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return he.workingColorSpace}var qu={clone:Oi,merge:qe},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Jn extends ci{constructor(t){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oi(t.uniforms),this.uniformsGroups=Vp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ot().setHex(i.value);break;case"v2":this.uniforms[n].value=new xt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new de().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class tc extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ao extends ci{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ot(16777215),this.specular=new Ot(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class di extends ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class or extends ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ec extends ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function rs(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Zr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class ki{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class nc extends ki{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),g=p*p,x=g*p,m=-u*x+2*u*g-u*p,f=(1+u)*x+(-1.5-2*u)*g+(-.5+u)*p+1,M=(-1-d)*x+(1.5+d)*g+.5*p,y=d*x-d*g;for(let _=0;_!==o;++_)s[_]=m*r[c+_]+f*r[l+_]+M*r[a+_]+y*r[h+_];return s}}class ic extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class sc extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class rc extends ki{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),g=1-p;for(let x=0;x!==o;++x)s[x]=r[l+x]*g+r[a+x]*p;return s}let u=o*2,d=t-1;for(let p=0;p!==o;++p){let g=r[l+p],x=r[a+p],m=d*u+p*2,f=h[m],M=h[m+1],y=t*u+p*2,_=c[y],w=c[y+1],E=Yp(n,e,f,_,i);s[p]=$u(E,g,M,w,x)}return s}}function $u(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function $p(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Yp(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=$u(r,e,n,i,s)-t;if(Math.abs(a)<1e-10)break;let l=$p(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class un{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rs(e,this.TimeBufferType),this.values=rs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rs(t.times,Array),values:rs(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Zr(t.settings))n.settings={inTangents:rs(t.settings.inTangents,Array),outTangents:rs(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new rc(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Zr(this.settings))Fh(this.settings.inTangents,t),Fh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Zr(this.settings))Oh(this.settings.inTangents,t),Oh(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Jt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Jt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){Jt("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){Jt("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(Yf(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let g=e[h+p];if(g!==e[u+p]||g!==e[d+p]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Zr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Fh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Oh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=2301;class Bi extends un{constructor(t,e,n){super(t,e,n)}}Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=2300;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;class oc extends un{constructor(t,e,n,i){super(t,e,n,i)}}oc.prototype.ValueTypeName="color";class ac extends un{constructor(t,e,n,i){super(t,e,n,i)}}ac.prototype.ValueTypeName="number";class lc extends ki{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)Xe.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Ro extends un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new lc(this.times,this.values,this.getValueSize(),t)}}Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;class zi extends un{constructor(t,e,n){super(t,e,n)}}zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=2300;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;class cc extends un{constructor(t,e,n,i){super(t,e,n,i)}}cc.prototype.ValueTypeName="vector";class hc{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Yu=new hc;class uc{constructor(t){if(this.manager=t!==void 0?t:Yu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}uc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Co extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Io extends Co{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Pa=new de,kh=new z,Bh=new z;class dc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(kh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Pa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Pa,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1);else e.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1);e.multiply(Pa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Jr=new z,Kr=new Xe,wn=new z;class Po extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Jr,Kr,wn),wn.x===1&&wn.y===1&&wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Jr,Kr,wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Jr,Kr,wn),wn.x===1&&wn.y===1&&wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Jr,Kr,wn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var ri=new z,zh=new xt,Hh=new xt;class Ze extends Po{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ri.x,ri.y).multiplyScalar(-t/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-t/ri.z)}getViewSize(t,e){return this.getViewBounds(t,zh,Hh),e.subVectors(Hh,zh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ra*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Lo extends Po{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Zu extends dc{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Do extends Co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var os=-90,as=1;class ar extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(os,as,t,e);i.layers=this.layers,this.add(i);let s=new Ze(os,as,t,e);s.layers=this.layers,this.add(s);let r=new Ze(os,as,t,e);r.layers=this.layers,this.add(r);let o=new Ze(os,as,t,e);o.layers=this.layers,this.add(o);let a=new Ze(os,as,t,e);a.layers=this.layers,this.add(a);let l=new Ze(os,as,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;if(t.isWebGLRenderer===!0)x=t.state.buffers.depth.getReversed();else x=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),x&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),x&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class fc extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var pc="\\[\\]\\.:\\/",Zp=new RegExp("["+pc+"]","g"),mc="[^"+pc+"]",Jp="[^"+pc.replace("\\.","")+"]",Kp=/((?:WC+[\/:])*)/.source.replace("WC",mc),jp=/(WCOD+)?/.source.replace("WCOD",Jp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mc),t0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mc),e0=new RegExp("^"+Kp+jp+Qp+t0+"$"),n0=["material","materials","bones","map"],jr=["__proto__","constructor","prototype"];class Ju{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new me(t,e,n);else return new me.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zp,"")}static parseTrackName(t){let e=e0.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(n0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=me.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(jr.includes(n)||jr.includes(e.objectIndex)||jr.includes(i)||jr.includes(s)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=Ju;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var K1=new Float32Array(1);class Ku{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function gc(t,e,n,i){let s=i0(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function i0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)jt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function yd(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function s0(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=t.HALF_FLOAT;else if(h instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=t.SHORT;else if(h instanceof Uint32Array)g=t.UNSIGNED_INT;else if(h instanceof Int32Array)g=t.INT;else if(h instanceof Int8Array)g=t.BYTE;else if(h instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let x=d[p],m=d[g];if(m.start<=x.start+x.count+1)x.count=Math.max(x.count,m.start+m.count-x.start);else++p,d[p]=m}d.length=p+1;for(let g=0,x=d.length;g<x;g++){let m=d[g];t.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var r0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o0=`#ifdef USE_ALPHAHASH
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
#endif`,a0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,l0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,c0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,h0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,u0=`#ifdef USE_AOMAP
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
#endif`,d0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,f0=`#ifdef USE_BATCHING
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
#endif`,p0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,m0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,g0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,y0=`#ifdef USE_BUMPMAP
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,R0=`#define PI 3.141592653589793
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
} // validated`,C0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,N0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,G0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,W0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,X0=`#ifdef USE_GRADIENTMAP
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
}`,q0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,J0=`#ifdef USE_ANISOTROPY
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
#endif`,K0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Q0=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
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
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
#endif`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rg=`uniform sampler2D t2D;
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
}`,ag=`uniform float backgroundBlurriness;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hg=`#include <common>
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
}`,ug=`#if DEPTH_PACKING == 3200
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
}`,dg=`#define DISTANCE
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
}`,fg=`#define DISTANCE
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define LAMBERT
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
}`,Mg=`#define MATCAP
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
}`,Sg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Tg=`#define PHONG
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
}`,Ag=`#define PHONG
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
}`,Cg=`#define STANDARD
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
}`,Ig=`#define TOON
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
}`,Lg=`uniform float size;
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
}`,Dg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Ug=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,Og=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:r0,alphahash_pars_fragment:o0,alphamap_fragment:a0,alphamap_pars_fragment:l0,alphatest_fragment:c0,alphatest_pars_fragment:h0,aomap_fragment:u0,aomap_pars_fragment:d0,batching_pars_vertex:f0,batching_vertex:p0,begin_vertex:m0,beginnormal_vertex:g0,bsdfs:b0,iridescence_fragment:x0,bumpmap_pars_fragment:y0,clipping_planes_fragment:_0,clipping_planes_pars_fragment:v0,clipping_planes_pars_vertex:M0,clipping_planes_vertex:S0,color_fragment:w0,color_pars_fragment:E0,color_pars_vertex:T0,color_vertex:A0,common:R0,defaultnormal_vertex:C0,displacementmap_pars_vertex:I0,displacementmap_vertex:P0,emissivemap_fragment:L0,emissivemap_pars_fragment:D0,colorspace_fragment:N0,colorspace_pars_fragment:U0,envmap_fragment:F0,envmap_common_pars_fragment:O0,envmap_pars_fragment:k0,envmap_pars_vertex:B0,envmap_physical_pars_fragment:J0,envmap_vertex:z0,fog_vertex:H0,fog_pars_vertex:G0,fog_fragment:W0,fog_pars_fragment:V0,gradientmap_pars_fragment:X0,lightmap_pars_fragment:q0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:Y0,lights_pars_begin:Z0,lights_toon_fragment:K0,lights_toon_pars_fragment:j0,lights_phong_fragment:Q0,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,lightprobes_pars_fragment:om,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:bm,morphcolor_vertex:xm,morphnormal_vertex:ym,morphtarget_pars_vertex:_m,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:wm,normal_pars_vertex:Em,normal_vertex:Tm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:km,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Gm,shadowmask_pars_fragment:Wm,skinbase_vertex:Vm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:$m,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Jm,tonemapping_pars_fragment:Km,transmission_fragment:jm,transmission_pars_fragment:Qm,uv_pars_fragment:tg,uv_pars_vertex:eg,uv_vertex:ng,worldpos_vertex:ig,background_vert:sg,background_frag:rg,backgroundCube_vert:og,backgroundCube_frag:ag,cube_vert:lg,cube_frag:cg,depth_vert:hg,depth_frag:ug,distance_vert:dg,distance_frag:fg,equirect_vert:pg,equirect_frag:mg,linedashed_vert:gg,linedashed_frag:bg,meshbasic_vert:xg,meshbasic_frag:yg,meshlambert_vert:_g,meshlambert_frag:vg,meshmatcap_vert:Mg,meshmatcap_frag:Sg,meshnormal_vert:wg,meshnormal_frag:Eg,meshphong_vert:Tg,meshphong_frag:Ag,meshphysical_vert:Rg,meshphysical_frag:Cg,meshtoon_vert:Ig,meshtoon_frag:Pg,points_vert:Lg,points_frag:Dg,shadow_vert:Ng,shadow_frag:Ug,sprite_vert:Fg,sprite_frag:Og};class ko extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new yo(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ui(5,5,5),s=new Jn({name:"CubemapFromEquirect",uniforms:Oi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ci});s.uniforms.tEquirect.value=e;let r=new ze(i,s),o=e.minFilter;if(e.minFilter===ps)e.minFilter=ln;return new ar(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class _c{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ar(1,10,null),this._boxMesh=new ze(new ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ii||t.mapping===ai){if(this._cubemapMaterial===null)this._cubemapMaterial=Qu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=ju(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Qu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Fo(t,e,n){return new ko(t,{minFilter:ps,generateMipmaps:e,type:Pn,colorSpace:Pl,depthBuffer:n})}function gs(t,e,n){return new Jn({name:t,uniforms:e,vertexShader:ie.cube_vert,fragmentShader:n,side:je,blending:Ci,depthTest:!1,depthWrite:!1})}function ju(t){return gs(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qu(t){return gs(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var kg=256,td=256,Bg=512;class _d{constructor(t){this._cubeMapGenerator=new _c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(ho(6/s),16),kg),o=Math.min(2*r,td),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Fo(r,!1,!1),n.texture.minFilter=ln;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=zg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ii||t.mapping===ai?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(ho(i),td),Bg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Fo(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function zg(){return gs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Lt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Dn={basic:{uniforms:qe([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:qe([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)},envMapIntensity:{value:1}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:qe([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:qe([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:qe([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:qe([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:qe([Lt.points,Lt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:qe([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:qe([Lt.common,Lt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:qe([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:qe([Lt.sprite,Lt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distance:{uniforms:qe([Lt.common,Lt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distance_vert,fragmentShader:ie.distance_frag},shadow:{uniforms:qe([Lt.lights,Lt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Dn.physical={uniforms:qe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var No={r:0,b:0,g:0},Hg=new de,vd=new te;vd.set(-1,0,0,0,1,0,0,0,1);function Gg(t,e,n,i,s,r){let o=new Ot(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,g=null;function x(w){let E=w.isScene===!0?w.background:null;if(E&&E.isTexture){let b=E.mapping;if((b===Ii||b===ai||b===Vs||b===Xs)&&w.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=m(w);else E=e.get(E)}return E}function m(w){let E=w.background,b=p.get(w);if(b===void 0)b={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){b.texture.removeEventListener("dispose",b.onTextureDispose),b.texture=null,b.renderTarget.dispose(),b.renderTarget=null}},p.set(w,b);let S=w.backgroundBlurriness;if(b.texture!==E||b.version!==E.pmremVersion||b.blurriness!==S){let v=E.image;if(!(v&&(E.isCubeTexture===!0?v.length===6&&v.includes(void 0)===!1:v.height>0)))return null;if(g===null)g=new _d(t);if(b.renderTarget=g.fromTexture(E,S,b.renderTarget),b.texture!==E){if(b.texture!==null)b.texture.removeEventListener("dispose",b.onTextureDispose);E.addEventListener("dispose",b.onTextureDispose),b.texture=E}b.version=E.pmremVersion,b.blurriness=S}return b.renderTarget.texture}function f(w){let E=!1,b=x(w);if(b===null)y(o,a);else if(b&&b.isColor)y(b,1),E=!0;let S=t.xr.getEnvironmentBlendMode();if(S==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(S==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function M(w,E){let b=x(E);if(b&&b.isCubeTexture){if(c===void 0)c=new ze(new ui(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Oi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,v,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(E.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(vd);if(c.material.toneMapped=he.getTransfer(b.colorSpace)!==xe,h!==b||u!==b.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=b,u=b.version,d=t.toneMapping;c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)}else if(b&&b.isTexture){if(l===void 0)l=new ze(new Fi(2,2),new Jn({name:"BackgroundMaterial",uniforms:Oi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=he.getTransfer(b.colorSpace)!==xe,b.matrixAutoUpdate===!0)b.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(b.matrix),h!==b||u!==b.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=b,u=b.version,d=t.toneMapping;l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)}}function y(w,E){w.getRGB(No,Ql(t)),n.buffers.color.setClear(No.r,No.g,No.b,E,r)}function _(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return o},setClearColor:function(w,E=1){o.set(w),a=E,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,y(o,a)},render:f,addToRenderList:M,dispose:_}}function Wg(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,I,D,L,N){let B=!1,k=u(C,L,D,I);if(r!==k)r=k,c(r.object);if(B=p(C,L,D,N),B)g(C,L,D,N);if(N!==null)e.update(N,t.ELEMENT_ARRAY_BUFFER);if(B||o){if(o=!1,_(C,I,D,L),N!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(N).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function u(C,I,D,L){let N=L.wireframe===!0,B=i[I.id];if(B===void 0)B={},i[I.id]=B;let k=C.isInstancedMesh===!0?C.id:0,Z=B[k];if(Z===void 0)Z={},B[k]=Z;let G=Z[D.id];if(G===void 0)G={},Z[D.id]=G;let q=G[N];if(q===void 0)q=d(l()),G[N]=q;return q}function d(C){let I=[],D=[],L=[];for(let N=0;N<n;N++)I[N]=0,D[N]=0,L[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:L,object:C,attributes:{},index:null}}function p(C,I,D,L){let N=r.attributes,B=I.attributes,k=0,Z=D.getAttributes();for(let G in Z)if(Z[G].location>=0){let dt=N[G],ut=B[G];if(ut===void 0){if(G==="instanceMatrix"&&C.instanceMatrix)ut=C.instanceMatrix;if(G==="instanceColor"&&C.instanceColor)ut=C.instanceColor}if(dt===void 0)return!0;if(dt.attribute!==ut)return!0;if(ut&&dt.data!==ut.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==L)return!0;return!1}function g(C,I,D,L){let N={},B=I.attributes,k=0,Z=D.getAttributes();for(let G in Z)if(Z[G].location>=0){let dt=B[G];if(dt===void 0){if(G==="instanceMatrix"&&C.instanceMatrix)dt=C.instanceMatrix;if(G==="instanceColor"&&C.instanceColor)dt=C.instanceColor}let ut={};if(ut.attribute=dt,dt&&dt.data)ut.data=dt.data;N[G]=ut,k++}r.attributes=N,r.attributesNum=k,r.index=L}function x(){let C=r.newAttributes;for(let I=0,D=C.length;I<D;I++)C[I]=0}function m(C){f(C,0)}function f(C,I){let D=r.newAttributes,L=r.enabledAttributes,N=r.attributeDivisors;if(D[C]=1,L[C]===0)t.enableVertexAttribArray(C),L[C]=1;if(N[C]!==I)t.vertexAttribDivisor(C,I),N[C]=I}function M(){let C=r.newAttributes,I=r.enabledAttributes;for(let D=0,L=I.length;D<L;D++)if(I[D]!==C[D])t.disableVertexAttribArray(D),I[D]=0}function y(C,I,D,L,N,B,k){if(k===!0)t.vertexAttribIPointer(C,I,D,N,B);else t.vertexAttribPointer(C,I,D,L,N,B)}function _(C,I,D,L){x();let N=L.attributes,B=D.getAttributes(),k=I.defaultAttributeValues;for(let Z in B){let G=B[Z];if(G.location>=0){let q=N[Z];if(q===void 0){if(Z==="instanceMatrix"&&C.instanceMatrix)q=C.instanceMatrix;if(Z==="instanceColor"&&C.instanceColor)q=C.instanceColor}if(q!==void 0){let dt=q.normalized,ut=q.itemSize,j=e.get(q);if(j===void 0)continue;let{buffer:Q,type:at,bytesPerElement:yt}=j,mt=at===t.INT||at===t.UNSIGNED_INT||q.gpuType===$a;if(q.isInterleavedBufferAttribute){let rt=q.data,At=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Ht=q.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Ut=0;Ut<G.locationSize;Ut++)f(G.location+Ut,rt.meshPerAttribute);if(C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=rt.meshPerAttribute*rt.count}else for(let Ut=0;Ut<G.locationSize;Ut++)m(G.location+Ut);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let Ut=0;Ut<G.locationSize;Ut++)y(G.location+Ut,ut/G.locationSize,at,dt,At*yt,(Ht+ut/G.locationSize*Ut)*yt,mt)}else{if(q.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,q.meshPerAttribute);if(C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=q.meshPerAttribute*q.count}else for(let rt=0;rt<G.locationSize;rt++)m(G.location+rt);t.bindBuffer(t.ARRAY_BUFFER,Q);for(let rt=0;rt<G.locationSize;rt++)y(G.location+rt,ut/G.locationSize,at,dt,ut*yt,ut/G.locationSize*rt*yt,mt)}}else if(k!==void 0){let dt=k[Z];if(dt!==void 0)switch(dt.length){case 2:t.vertexAttrib2fv(G.location,dt);break;case 3:t.vertexAttrib3fv(G.location,dt);break;case 4:t.vertexAttrib4fv(G.location,dt);break;default:t.vertexAttrib1fv(G.location,dt)}}}}M()}function w(){v();for(let C in i){let I=i[C];for(let D in I){let L=I[D];for(let N in L){let B=L[N];for(let k in B)h(B[k].object),delete B[k];delete L[N]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let I=i[C.id];for(let D in I){let L=I[D];for(let N in L){let B=L[N];for(let k in B)h(B[k].object),delete B[k];delete L[N]}}delete i[C.id]}function b(C){for(let I in i){let D=i[I];for(let L in D){let N=D[L];if(N[C.id]===void 0)continue;let B=N[C.id];for(let k in B)h(B[k].object),delete B[k];delete N[C.id]}}}function S(C){for(let I in i){let D=i[I],L=C.isInstancedMesh===!0?C.id:0,N=D[L];if(N===void 0)continue;for(let B in N){let k=N[B];for(let Z in k)h(k[Z].object),delete k[Z];delete N[B]}if(delete D[L],Object.keys(D).length===0)delete i[I]}}function v(){if(R(),o=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:v,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:b,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Vg(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Xg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let b=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){if(b!==Xn&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(b){let S=b===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(b!==xn&&b!==In&&!S&&i.convert(b)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(b){if(b==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";b="mediump"}if(b==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),M=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),_=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:y,maxFragmentUniforms:_,maxSamples:w,samples:E}}function qg(t){let e=this,n=null,i=0,s=!1,r=!1,o=new En,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let{clippingPlanes:g,clipIntersection:x,clipShadows:m}=u,f=t.get(u);if(!s||g===null||g.length===0||r&&!m)if(r)h(null);else c();else{let M=r?0:i,y=M*4,_=f.clippingState||null;l.value=_,_=h(g,d,y,p);for(let w=0;w!==y;++w)_[w]=n[w];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,M=d.matrixWorldInverse;if(a.getNormalMatrix(M),m===null||m.length<f)m=new Float32Array(f);for(let y=0,_=p;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(M,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ed=256,$g=3,Yg=20,Md=256,Sd=16,Zg=3,Jg=new z,Kg=new Ot;class Oo{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:o=Jg}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:p}=a,g=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,g===null)t.background=a.getClearColor(Kg);let x=new ar(n,i,c);if(x.position.copy(o),x.update(a,t),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=p,t.background=g,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,ho(t))}_fromTexture(t,e){if(t.mapping===Ii||t.mapping===ai)this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fo(t,!1,!1),n=Math.log2(t)-$g;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Fo(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=jg(),this._integrationMaterial=Qg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Sd);for(let r=0;r<=n;r++){let o=Oo.lodToRoughness(r,n);if(r>n-Zg)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=tb();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function jg(){return gs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function Qg(){return gs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function tb(){return gs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yg}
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
	`)}function eb(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Vs||p===Xs)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let x=new ko(g.height);return x.fromEquirectangularTexture(t,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Vs||p===Xs,x=p===Ii||p===ai;if(g||x){let m=n.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new Oo(t);return m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let M=d.image;if(g&&M&&M.height>0||x&&M&&l(M)){if(i===null)i=new Oo(t);return m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function a(d,p){if(p===Vs)d.mapping=Ii;else if(p===Xs)d.mapping=ai;return d}function l(d){let p=0,g=6;for(let x=0;x<g;x++)if(d[x]!==void 0)p++;return p===g}function c(d){let p=d.target;p.removeEventListener("dispose",c);let g=e.get(p);if(g!==void 0)e.delete(p),g.dispose()}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=n.get(p);if(g!==void 0)n.delete(p),g.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function nb(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Tn("WebGLRenderer: "+i+" extension not supported.");return s}}}function ib(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((g)=>delete s[g]);function a(g){l(g.target)}function l(g){if(g.index!==null)e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let x=r.get(g);if(x)e.remove(x),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,x){if(s[x.id]!==void 0)return x;return x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),n.memory.geometries++,x}function h(g){let x=g.attributes;for(let m in x)e.update(x[m],t.ARRAY_BUFFER)}function u(g){let x=g.index,m=g.attributes.position,f=0;if(m===void 0)return;let M=x!==null?x.count:m.count-1,_=new(m.count>=65535?go:mo)(Math.ceil(M/3)*6,1),w=_.array;if(x!==null){let b=x.array;f=x.version;for(let S=0,v=0;S<M;S+=3){let R=b[S+0],C=b[S+1],I=b[S+2];w[v++]=R,w[v++]=C,w[v++]=C,w[v++]=I,w[v++]=I,w[v++]=R}}else{f=m.version;for(let b=0,S=0;b<M;b+=3){let v=b+0,R=b+1,C=b+2;w[S++]=v,w[S++]=R,w[S++]=R,w[S++]=C,w[S++]=C,w[S++]=v}}_.version=f;let E=r.get(g);if(E)e.remove(E);r.set(g,_)}function d(g){let x=r.get(g);if(x){let m=g.index;if(m!==null){if(x.version<m.version)u(g)}}else u(g);return r.get(g)}function p(){for(let g in s){let x=s[g].deref();if(x!==void 0)l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function sb(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,p){if(p===0)return;t.drawElementsInstanced(i,d,r,u*o,p),n.update(d,i,p)}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];n.update(x,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function rb(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function ob(t,e,n){let i=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let v=function(){b.dispose(),i.delete(a),a.removeEventListener("dispose",v)};if(d!==void 0)d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],y=0;if(p===!0)y=1;if(g===!0)y=2;if(x===!0)y=3;let _=a.attributes.position.count*y,w=1;if(_>e.maxTextureSize)w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize;let E=new Float32Array(_*w*4*u),b=new uo(E,_,w,u);b.type=In,b.needsUpdate=!0;let S=y*4;for(let R=0;R<u;R++){let C=m[R],I=f[R],D=M[R],L=_*w*4*R;for(let N=0;N<C.count;N++){let B=N*S;if(p===!0)s.fromBufferAttribute(C,N),E[L+B+0]=s.x,E[L+B+1]=s.y,E[L+B+2]=s.z,E[L+B+3]=0;if(g===!0)s.fromBufferAttribute(I,N),E[L+B+4]=s.x,E[L+B+5]=s.y,E[L+B+6]=s.z,E[L+B+7]=0;if(x===!0)s.fromBufferAttribute(D,N),E[L+B+8]=s.x,E[L+B+9]=s.y,E[L+B+10]=s.z,E[L+B+11]=D.itemSize===4?s.w:1}}d={count:u,texture:b,size:new xt(_,w)},i.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function ab(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var lb={[za]:"LINEAR_TONE_MAPPING",[Ha]:"REINHARD_TONE_MAPPING",[Ga]:"CINEON_TONE_MAPPING",[Ws]:"ACES_FILMIC_TONE_MAPPING",[Va]:"AGX_TONE_MAPPING",[Xa]:"NEUTRAL_TONE_MAPPING",[Wa]:"CUSTOM_TONE_MAPPING"};function cb(t,e,n,i,s,r){let o=new cn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ee;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new tc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),p=new Lo(-1,1,1,-1,0,1),g=null,x=null,m=!1,f,M=null,y=[],_=!1,w=performance.now();this.setSize=function(E,b){if(o.setSize(E,b),a!==null)a.setSize(E,b);if(l!==null)l.setSize(E,b);for(let S=0;S<y.length;S++){let v=y[S];if(v.setSize)v.setSize(E,b)}},this.setEffects=function(E){y=E,_=y.length>0&&y[0].isRenderPass===!0;let{width:b,height:S}=o;if(y.length>0&&a===null)a=new cn(b,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(b,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1});let v=s===!0&&y.some((R)=>R.needsDepthTexture===!0);if(v!==(o.depthTexture!==null)){if(v===!0&&c===null){if(c=new hi(b,S),r===!0)c.format=qn,c.type=Pi}o.dispose(),o.depthTexture=v?c:null,o.resolveDepthBuffer=v,o.storeMultisampledDepthBuffer=v}for(let R=0;R<y.length;R++){let C=y[R];if(C.setSize)C.setSize(b,S);if(v&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(E,b){if(m)return!1;if(E.toneMapping===Cn&&y.length===0)return!1;if(M=b,b!==null){let{width:S,height:v}=b;if(o.width!==S||o.height!==v)this.setSize(S,v)}if(_===!1)E.setRenderTarget(o);return f=E.toneMapping,E.toneMapping=Cn,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=f,m=!0;let b=performance.now(),S=(b-w)/1e3;w=b;let v=o,R=a;for(let C=0;C<y.length;C++){let I=y[C];if(I.enabled===!1)continue;if(I.render(E,R,v,S),I.needsSwap!==!1)v=R,R=R===a?l:a}if(g!==E.outputColorSpace||x!==E.toneMapping){if(g=E.outputColorSpace,x=E.toneMapping,u.defines={},he.getTransfer(g)===xe)u.defines.SRGB_TRANSFER="";let C=lb[x];if(C)u.defines[C]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(M),E.render(d,p),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var wd=new ke,Ed=new hi(1,1),Td=new _o(1),Ad=new uo,Rd=new Wl,Cd=new yo,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),od=new Float32Array(4);function bs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=nd[s];if(r===void 0)r=new Float32Array(s),nd[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Pe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Le(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Bo(t,e){let n=id[e];if(n===void 0)n=new Int32Array(e),id[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function hb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function ub(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2fv(this.addr,e),Le(n,e)}}function db(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Pe(n,e))return;t.uniform3fv(this.addr,e),Le(n,e)}}function fb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4fv(this.addr,e),Le(n,e)}}function pb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;od.set(i),t.uniformMatrix2fv(this.addr,!1,od),Le(n,i)}}function mb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;rd.set(i),t.uniformMatrix3fv(this.addr,!1,rd),Le(n,i)}}function gb(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;sd.set(i),t.uniformMatrix4fv(this.addr,!1,sd),Le(n,i)}}function bb(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function xb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2iv(this.addr,e),Le(n,e)}}function yb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Pe(n,e))return;t.uniform3iv(this.addr,e),Le(n,e)}}function _b(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4iv(this.addr,e),Le(n,e)}}function vb(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Mb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2uiv(this.addr,e),Le(n,e)}}function Sb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Pe(n,e))return;t.uniform3uiv(this.addr,e),Le(n,e)}}function wb(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4uiv(this.addr,e),Le(n,e)}}function zo(t){if(t.version===0)t.compareFunction=Ul,t.needsUpdate=!0;return t}function Eb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=zo(Ed);else r=wd;n.setTexture2D(e||r,s)}function Tb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Rd,s)}function Ab(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=zo(Td);else r=Cd;n.setTextureCube(e||r,s)}function Rb(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Ad,s)}function Cb(t){switch(t){case 5126:return hb;case 35664:return ub;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return bb;case 35667:case 35671:return xb;case 35668:case 35672:return yb;case 35669:case 35673:return _b;case 5125:return vb;case 36294:return Mb;case 36295:return Sb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Eb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}function Ib(t,e){t.uniform1fv(this.addr,e)}function Pb(t,e){let n=bs(e,this.size,2);t.uniform2fv(this.addr,n)}function Lb(t,e){let n=bs(e,this.size,3);t.uniform3fv(this.addr,n)}function Db(t,e){let n=bs(e,this.size,4);t.uniform4fv(this.addr,n)}function Nb(t,e){let n=bs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Ub(t,e){let n=bs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Fb(t,e){let n=bs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Ob(t,e){t.uniform1iv(this.addr,e)}function kb(t,e){t.uniform2iv(this.addr,e)}function Bb(t,e){t.uniform3iv(this.addr,e)}function zb(t,e){t.uniform4iv(this.addr,e)}function Hb(t,e){t.uniform1uiv(this.addr,e)}function Gb(t,e){t.uniform2uiv(this.addr,e)}function Wb(t,e){t.uniform3uiv(this.addr,e)}function Vb(t,e){t.uniform4uiv(this.addr,e)}function Xb(t,e,n){let i=this.cache,s=e.length,r=Bo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=zo(Ed);else o=wd;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function qb(t,e,n){let i=this.cache,s=e.length,r=Bo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||Rd,r[o])}function $b(t,e,n){let i=this.cache,s=e.length,r=Bo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=zo(Td);else o=Cd;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function Yb(t,e,n){let i=this.cache,s=e.length,r=Bo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Ad,r[o])}function Zb(t){switch(t){case 5126:return Ib;case 35664:return Pb;case 35665:return Lb;case 35666:return Db;case 35674:return Nb;case 35675:return Ub;case 35676:return Fb;case 5124:case 35670:return Ob;case 35667:case 35671:return kb;case 35668:case 35672:return Bb;case 35669:case 35673:return zb;case 5125:return Hb;case 36294:return Gb;case 36295:return Wb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Xb;case 35679:case 36299:case 36307:return qb;case 35680:case 36300:case 36308:case 36293:return $b;case 36289:case 36303:case 36311:case 36292:return Yb}}class Id{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cb(e.type)}}class Pd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zb(e.type)}}class Ld{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var bc=/(\w+)(\])?(\[|\.)?/g;function ad(t,e){t.seq.push(e),t.map[e.id]=e}function Jb(t,e,n){let i=t.name,s=i.length;bc.lastIndex=0;while(!0){let r=bc.exec(i),o=bc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){ad(n,c===void 0?new Id(a,t,e):new Pd(a,t,e));break}else{let u=n.map[a];if(u===void 0)u=new Ld(a),ad(n,u);n=u}}}class hr{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Jb(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function ld(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Kb=37297,jb=0;function Qb(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var cd=new te;function tx(t){he._getMatrix(cd,he.workingColorSpace,t);let e=`mat3( ${cd.elements.map((n)=>n.toFixed(4))} )`;switch(he.getTransfer(t)){case Ll:return[e,"LinearTransferOETF"];case xe:return[e,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function hd(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Qb(t.getShaderSource(e),a)}else return r}function ex(t,e){let n=tx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nx={[za]:"Linear",[Ha]:"Reinhard",[Ga]:"Cineon",[Ws]:"ACESFilmic",[Va]:"AgX",[Xa]:"Neutral",[Wa]:"Custom"};function ix(t,e){let n=nx[e];if(n===void 0)return jt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Uo=new z;function sx(){he.getLuminanceCoefficients(Uo);let t=Uo.x.toFixed(4),e=Uo.y.toFixed(4),n=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function rx(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function ox(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function ax(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function cr(t){return t!==""}function ud(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(t){return t.replace(lx,cx)}function cx(t,e){let n=ie[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yc(n)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(t){return t.replace(hx,ux)}function ux(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;if(t.precision==="highp")e+=`
#define HIGH_PRECISION`;else if(t.precision==="mediump")e+=`
#define MEDIUM_PRECISION`;else if(t.precision==="lowp")e+=`
#define LOW_PRECISION`;return e}var dx={[Hs]:"SHADOWMAP_TYPE_PCF",[us]:"SHADOWMAP_TYPE_VSM"};function fx(t){return dx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var px={[ai]:"ENVMAP_MODE_REFRACTION"};function mx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return px[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gx={[xu]:"ENVMAP_BLENDING_MULTIPLY",[yu]:"ENVMAP_BLENDING_MIX",[_u]:"ENVMAP_BLENDING_ADD"};function bx(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return gx[t.combine]||"ENVMAP_BLENDING_NONE"}function xx(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=fx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mx(n),u=bx(n),d=rx(n),p=ox(r),g=s.createProgram(),x,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(cr).join(`
`),x.length>0)x+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(cr).join(`
`),m.length>0)m+=`
`}else x=[pd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),m=[pd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cn?"#define TONE_MAPPING":"",n.toneMapping!==Cn?ie.tonemapping_pars_fragment:"",n.toneMapping!==Cn?ix("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,ex("linearToOutputTexel",n.outputColorSpace),sx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(cr).join(`
`);if(o=yc(o),o=ud(o,n),o=dd(o,n),a=yc(a),a=ud(a,n),a=dd(a,n),o=fd(o),a=fd(a),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",n.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let M=f+x+o,y=f+m+a,_=ld(s,s.VERTEX_SHADER,M),w=ld(s,s.FRAGMENT_SHADER,y);if(s.attachShader(g,_),s.attachShader(g,w),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function E(R){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(_)||"",D=s.getShaderInfoLog(w)||"",L=C.trim(),N=I.trim(),B=D.trim(),k=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,g,_,w);else{let G=hd(s,_,"vertex"),q=hd(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+G+`
`+q)}else if(L!=="")jt("WebGLProgram: Program Info Log:",L);else if(N===""||B==="")Z=!1;if(Z)R.diagnostics={runnable:k,programLog:L,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:m}}}s.deleteShader(_),s.deleteShader(w),b=new hr(s,g),S=ax(s,g)}let b;this.getUniforms=function(){if(b===void 0)E(this);return b};let S;this.getAttributes=function(){if(S===void 0)E(this);return S};let v=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(v===!1)v=s.getProgramParameter(g,Kb);return v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=jb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}var yx=0;class Dd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Nd(t),e.set(t,n);return n}}class Nd{constructor(t){this.id=yx++,this.code=t,this.usedTimes=0}}function _x(t){return t===Di||t===lo||t===co}function vx(t,e,n,i,s,r){let o=new fo,a=new Dd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(b){if(l.add(b),b===0)return"uv";return`uv${b}`}function g(b,S,v,R,C,I){let D=R.fog,L=C.geometry,N=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?R.environment:null,B=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,k=e.get(b.envMap||N,B),Z=d[b.type],G=i.precision;if(b.precision!==null){if(G=i.getMaxPrecision(b.precision),G!==b.precision)jt("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead.")}let q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,dt=q!==void 0?q.length:0,ut=0;if(L.morphAttributes.position!==void 0)ut=1;if(L.morphAttributes.normal!==void 0)ut=2;if(L.morphAttributes.color!==void 0)ut=3;let j,Q,at,yt;if(Z){let Pt=Dn[Z];j=Pt.vertexShader,Q=Pt.fragmentShader}else{j=b.vertexShader,Q=b.fragmentShader;let Pt=a.getVertexShaderStage(b),oe=a.getFragmentShaderStage(b);a.update(b,Pt,oe),at=Pt.id,yt=oe.id}let mt=t.getRenderTarget(),rt=t.state.buffers.depth.getReversed(),At=C.isInstancedMesh===!0,Ht=C.isBatchedMesh===!0,Ut=!!b.map,Zt=!!b.matcap,it=!!k,ft=it&&k.isPMREMTexture===!0,pt=!!b.aoMap,lt=!!b.lightMap,U=!!b.bumpMap&&b.wireframe===!1,et=!!b.normalMap,Y=!!b.displacementMap,ht=!!b.emissiveMap,Rt=!!b.metalnessMap,Kt=!!b.roughnessMap,O=b.anisotropy>0,pe=b.clearcoat>0,Ct=b.diffuseRoughness>0,Yt=b.dispersion>0,gt=b.retroreflectivity>0,re=b.iridescence>0,Wt=b.sheen>0,Vt=b.transmission>0,Ce=O&&!!b.anisotropyMap,P=pe&&!!b.clearcoatMap,T=pe&&!!b.clearcoatNormalMap,W=pe&&!!b.clearcoatRoughnessMap,ct=Ct&&!!b.diffuseRoughnessMap,st=re&&!!b.iridescenceMap,_t=re&&!!b.iridescenceThicknessMap,wt=Wt&&!!b.sheenColorMap,K=Wt&&!!b.sheenRoughnessMap,nt=!!b.specularMap,St=!!b.specularColorMap,Xt=!!b.specularIntensityMap,F=Vt&&!!b.transmissionMap,tt=Vt&&!!b.thicknessMap,ot=!!b.gradientMap,bt=!!b.alphaMap,It=b.alphaTest>0,Dt=!!b.alphaHash,Ft=!!b.extensions,Mt=Cn;if(b.toneMapped){if(mt===null||mt.isXRRenderTarget===!0)Mt=t.toneMapping}let ne=ft?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Gt={shaderID:Z,shaderType:b.type,shaderName:b.name,vertexShader:j,fragmentShader:Q,defines:b.defines,customVertexShaderID:at,customFragmentShaderID:yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:Ht,batchingColor:Ht&&C._colorsTexture!==null,instancing:At,instancingColor:At&&C.instanceColor!==null,instancingMorph:At&&C.morphTexture!==null,outputColorSpace:mt===null?t.outputColorSpace:mt.isXRRenderTarget===!0?mt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Ut,matcap:Zt,envMap:it,envMapMode:it&&k.mapping,envMapPMREM:ft,envMapMaxLod:ft?ne.length-1:null,envMapSize:ft?ne[0].width:null,aoMap:pt,lightMap:lt,bumpMap:U,normalMap:et,displacementMap:Y,emissiveMap:ht,normalMapObjectSpace:et&&b.normalMapType===Iu,normalMapTangentSpace:et&&b.normalMapType===Il,packedNormalMap:et&&b.normalMapType===Il&&_x(b.normalMap.format),metalnessMap:Rt,roughnessMap:Kt,anisotropy:O,anisotropyMap:Ce,clearcoat:pe,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:W,diffuseRoughness:Ct,diffuseRoughnessMap:ct,dispersion:Yt,retroreflection:gt,iridescence:re,iridescenceMap:st,iridescenceThicknessMap:_t,sheen:Wt,sheenColorMap:wt,sheenRoughnessMap:K,specularMap:nt,specularColorMap:St,specularIntensityMap:Xt,transmission:Vt,transmissionMap:F,thicknessMap:tt,gradientMap:ot,opaque:b.transparent===!1&&b.blending===Gs&&b.alphaToCoverage===!1,alphaMap:bt,alphaTest:It,alphaHash:Dt,combine:b.combine,mapUv:Ut&&p(b.map.channel),aoMapUv:pt&&p(b.aoMap.channel),lightMapUv:lt&&p(b.lightMap.channel),bumpMapUv:U&&p(b.bumpMap.channel),normalMapUv:et&&p(b.normalMap.channel),displacementMapUv:Y&&p(b.displacementMap.channel),emissiveMapUv:ht&&p(b.emissiveMap.channel),metalnessMapUv:Rt&&p(b.metalnessMap.channel),roughnessMapUv:Kt&&p(b.roughnessMap.channel),anisotropyMapUv:Ce&&p(b.anisotropyMap.channel),clearcoatMapUv:P&&p(b.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&p(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(b.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(b.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&p(b.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(b.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(b.sheenRoughnessMap.channel),specularMapUv:nt&&p(b.specularMap.channel),specularColorMapUv:St&&p(b.specularColorMap.channel),specularIntensityMapUv:Xt&&p(b.specularIntensityMap.channel),transmissionMapUv:F&&p(b.transmissionMap.channel),thicknessMapUv:tt&&p(b.thicknessMap.channel),alphaMapUv:bt&&p(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(et||O),vertexNormals:!!L.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ut||bt),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||L.attributes.normal===void 0&&et===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:ut,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter((Pt)=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:t.shadowMap.enabled&&v.length>0,shadowMapType:t.shadowMap.type,toneMapping:Mt,decodeVideoTexture:Ut&&b.map.isVideoTexture===!0&&he.getTransfer(b.map.colorSpace)===xe,decodeVideoTextureEmissive:ht&&b.emissiveMap.isVideoTexture===!0&&he.getTransfer(b.emissiveMap.colorSpace)===xe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rn,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function x(b){let S=[];if(b.shaderID)S.push(b.shaderID);else S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID);if(b.defines!==void 0)for(let v in b.defines)S.push(v),S.push(b.defines[v]);if(b.isRawShaderMaterial===!1)m(S,b),f(S,b);return S.push(b.customProgramCacheKey),S.join()}function m(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapPMREM),b.push(S.envMapMaxLod),b.push(S.envMapSize),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.diffuseRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.numSunLights),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numSunLightShadows),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbeGrids),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function f(b,S){if(o.disableAll(),S.instancing)o.enable(0);if(S.instancingColor)o.enable(1);if(S.instancingMorph)o.enable(2);if(S.matcap)o.enable(3);if(S.envMap)o.enable(4);if(S.normalMapObjectSpace)o.enable(5);if(S.normalMapTangentSpace)o.enable(6);if(S.clearcoat)o.enable(7);if(S.iridescence)o.enable(8);if(S.alphaTest)o.enable(9);if(S.vertexColors)o.enable(10);if(S.vertexAlphas)o.enable(11);if(S.vertexUv1s)o.enable(12);if(S.vertexUv2s)o.enable(13);if(S.vertexUv3s)o.enable(14);if(S.vertexTangents)o.enable(15);if(S.anisotropy)o.enable(16);if(S.alphaHash)o.enable(17);if(S.batching)o.enable(18);if(S.dispersion)o.enable(19);if(S.retroreflection)o.enable(24);if(S.diffuseRoughness)o.enable(25);if(S.batchingColor)o.enable(20);if(S.gradientMap)o.enable(21);if(S.packedNormalMap)o.enable(22);if(S.vertexNormals)o.enable(23);if(b.push(o.mask),o.disableAll(),S.fog)o.enable(0);if(S.useFog)o.enable(1);if(S.flatShading)o.enable(2);if(S.logarithmicDepthBuffer)o.enable(3);if(S.reversedDepthBuffer)o.enable(4);if(S.skinning)o.enable(5);if(S.morphTargets)o.enable(6);if(S.morphNormals)o.enable(7);if(S.morphColors)o.enable(8);if(S.premultipliedAlpha)o.enable(9);if(S.shadowMapEnabled)o.enable(10);if(S.doubleSided)o.enable(11);if(S.flipSided)o.enable(12);if(S.useDepthPacking)o.enable(13);if(S.dithering)o.enable(14);if(S.transmission)o.enable(15);if(S.sheen)o.enable(16);if(S.opaque)o.enable(17);if(S.pointsUvs)o.enable(18);if(S.decodeVideoTexture)o.enable(19);if(S.decodeVideoTextureEmissive)o.enable(20);if(S.alphaToCoverage)o.enable(21);if(S.numLightProbeGrids>0)o.enable(22);if(S.hasPositionAttribute)o.enable(23);b.push(o.mask)}function M(b){let S=d[b.type],v;if(S){let R=Dn[S];v=qu.clone(R.uniforms)}else v=b.uniforms;return v}function y(b,S){let v=h.get(S);if(v!==void 0)++v.usedTimes;else v=new xx(t,S,b,s),c.push(v),h.set(S,v);return v}function _(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),h.delete(b.cacheKey),b.destroy()}}function w(b){a.remove(b)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:M,acquireProgram:y,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:E}}function Mx(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Sx(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function md(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function gd(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function a(d,p,g,x,m,f){let M=t[e];if(M===void 0)M={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:f},t[e]=M;else M.id=d.id,M.object=d,M.geometry=p,M.material=g,M.materialVariant=o(d),M.groupOrder=x,M.renderOrder=d.renderOrder,M.z=m,M.group=f;return e++,M}function l(d,p,g,x,m,f,M){if(M.reversedDepth===!0)m=-m;let y=a(d,p,g,x,m,f);if(g.transmission>0)i.push(y);else if(g.transparent===!0)s.push(y);else n.push(y)}function c(d,p,g,x,m,f){let M=a(d,p,g,x,m,f);if(g.transmission>0)i.unshift(M);else if(g.transparent===!0)s.unshift(M);else n.unshift(M)}function h(d,p){if(n.length>1)n.sort(d||Sx);if(i.length>1)i.sort(p||md);if(s.length>1)s.sort(p||md)}function u(){for(let d=e,p=t.length;d<p;d++){let g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function wx(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new gd,t.set(i,[o]);else if(s>=r.length)o=new gd,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ex(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Ot};break;case"SpotLight":n={position:new z,direction:new z,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":n={color:new Ot,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function Tx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Ax=0;function Rx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Cx(t){let e=new Ex,n=Tx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new de,o=new de;function a(c){let h=0,u=0,d=0,p=0,g=0,x=0,m=0,f=0,M=0,y=0,_=0,w=0,E=0,b=0,S=0,v=0;c.sort(Rx);for(let C=0,I=c.length;C<I;C++){let D=c[C],{color:L,intensity:N,distance:B}=D,k=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===Di)k=D.shadow.map.texture;else k=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)h+=L.r*N,u+=L.g*N,d+=L.b*N;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,q=n.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=q,i.sunShadowMap[g]=k;let dt=G.getViewportCount();for(let ut=0;ut<dt;ut++)i.sunShadowMatrix[x+ut]=G.getMatrix(ut),i.sunShadowCascade[x+ut]=G._cascadeData[ut];x+=dt,g++}i.sun[p]=Z,p++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let G=D.shadow,q=n.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=k,i.directionalShadowMatrix[m]=D.shadow.matrix,w++}i.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(L).multiplyScalar(N),Z.distance=B,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,i.spot[M]=Z;let G=D.shadow;if(D.map){if(i.spotLightMap[S]=D.map,S++,G.updateMatrices(D),D.castShadow)v++}if(i.spotLightMatrix[M]=G.matrix,D.castShadow){let q=n.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,i.spotShadow[M]=q,i.spotShadowMap[M]=k,b++}M++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(L).multiplyScalar(N),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),i.rectArea[y]=Z,y++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let G=D.shadow,q=n.get(D);q.shadowIntensity=G.intensity,q.shadowBias=G.bias,q.shadowNormalBias=G.normalBias,q.shadowRadius=G.radius,q.shadowMapSize=G.mapSize,q.shadowCameraNear=G.camera.near,q.shadowCameraFar=G.camera.far,i.pointShadow[f]=q,i.pointShadowMap[f]=k,i.pointShadowMatrix[f]=D.shadow.matrix,E++}i.point[f]=Z,f++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(N),Z.groundColor.copy(D.groundColor).multiplyScalar(N),i.hemi[_]=Z,_++}}if(y>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Lt.LTC_FLOAT_1,i.rectAreaLTC2=Lt.LTC_FLOAT_2;else i.rectAreaLTC1=Lt.LTC_HALF_1,i.rectAreaLTC2=Lt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;if(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==f||R.spotLength!==M||R.rectAreaLength!==y||R.hemiLength!==_||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==E||R.numSpotShadows!==b||R.numSpotMaps!==S)i.sun.length=p,i.directional.length=m,i.spot.length=M,i.rectArea.length=y,i.point.length=f,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=b,i.spotShadowMap.length=b,i.spotLightMatrix.length=b+S-v,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=v,R.sunLength=p,R.directionalLength=m,R.pointLength=f,R.spotLength=M,R.rectAreaLength=y,R.hemiLength=_,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=E,R.numSpotShadows=b,R.numSpotMaps=S,i.version=Ax++}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=0,f=h.matrixWorldInverse;for(let M=0,y=c.length;M<y;M++){let _=c[M];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),u++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),d++}else if(_.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(f),g++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),o.identity(),r.copy(_.matrixWorld),r.premultiply(f),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=i.point[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(f),m++}}}return{setup:a,setupView:l,state:i}}function bd(t){let e=new Cx(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Ix(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new bd(t),e.set(s,[a]);else if(r>=o.length)a=new bd(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`,Dx=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Nx=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xd=new de,lr=new z,xc=new z;function Ux(t,e,n){let i=new Ai,s=new xt,r=new xt,o=new ve,a=new or,l=new ec,c={},h=n.maxTextureSize,u={[ds]:je,[je]:ds,[Rn]:Rn},d=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:Px,fragmentShader:Lx}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hs;let f=this.type;this.render=function(E,b,S){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===eo)jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hs;let v=t.getRenderTarget(),R=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),I=t.state;if(I.setBlending(Ci),I.buffers.depth.getReversed()===!0)I.buffers.color.setClear(0,0,0,0);else I.buffers.color.setClear(1,1,1,1);I.buffers.depth.setTest(!0),I.setScissorTest(!1);let D=f!==this.type;if(D)b.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((N)=>N.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,N=E.length;L<N;L++){let B=E[L],k=B.shadow;if(k===void 0){jt("WebGLShadowMap:",B,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y}let G=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||D===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===us){if(B.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new cn(s.x,s.y,{format:Di,type:Pn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),k.map.texture.name=B.name+".shadowMap",k.map.depthTexture=new hi(s.x,s.y,In),k.map.depthTexture.name=B.name+".shadowMapDepth",k.map.depthTexture.format=Li,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn}else{if(B.isPointLight)k.map=new ko(s.x),k.map.depthTexture=new _o(s.x,li);else k.map=new cn(s.x,s.y),k.map.depthTexture=new hi(s.x,s.y,li);if(k.map.depthTexture.name=B.name+".shadowMap",k.map.depthTexture.format=Li,this.type===Hs)k.map.depthTexture.compareFunction=G?Nl:Dl,k.map.depthTexture.minFilter=ln,k.map.depthTexture.magFilter=ln;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=rn,k.map.depthTexture.magFilter=rn}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let q=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(B.isPointLight!==!0)k.updateMatrices(B,S);let dt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ut=0;ut<q;ut++){let j=k.getCamera(ut);if(B.isPointLight){let{camera:Q,matrix:at}=k,yt=B.distance||Q.far;if(yt!==Q.far)Q.far=yt,Q.updateProjectionMatrix();lr.setFromMatrixPosition(B.matrixWorld),Q.position.copy(lr),xc.copy(Q.position),xc.add(Dx[ut]),Q.up.copy(Nx[ut]),Q.lookAt(xc),Q.updateMatrixWorld(),at.makeTranslation(-lr.x,-lr.y,-lr.z),xd.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(xd,Q.coordinateSystem,Q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,ut),t.clear();else{if(ut===0)t.setRenderTarget(k.map),t.clear();let Q=k.getViewport(ut);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),I.viewport(o)}i=k.getFrustum(ut),_(b,S,j,B,dt,this.type)}if(k.isPointLightShadow!==!0&&this.type===us)M(k,S);k.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(v,R,C)};function M(E,b){let S=e.update(x);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new cn(s.x,s.y,{format:Di,type:Pn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(b,null,S,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(b,null,S,p,x,null)}function y(E,b,S,v){let R=null,C=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)R=C;else if(R=S.isPointLight===!0?l:a,t.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let I=R.uuid,D=b.uuid,L=c[I];if(L===void 0)L={},c[I]=L;let N=L[D];if(N===void 0)N=R.clone(),L[D]=N,b.addEventListener("dispose",w);R=N}if(R.visible=b.visible,R.wireframe=b.wireframe,v===us)R.side=b.shadowSide!==null?b.shadowSide:b.side;else R.side=b.shadowSide!==null?b.shadowSide:u[b.side];if(R.alphaMap=b.alphaMap,R.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,R.map=b.map,R.clipShadows=b.clipShadows,R.clippingPlanes=b.clippingPlanes,R.clipIntersection=b.clipIntersection,R.displacementMap=b.displacementMap,R.displacementScale=b.displacementScale,R.displacementBias=b.displacementBias,R.wireframeLinewidth=b.wireframeLinewidth,R.linewidth=b.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let I=t.properties.get(R);I.light=S}return R}function _(E,b,S,v,R,C){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&C===us)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let L=e.update(E),N=E.material;if(Array.isArray(N)){let B=L.groups;for(let k=0,Z=B.length;k<Z;k++){let G=B[k],q=N[G.materialIndex];if(q&&q.visible){let dt=y(E,q,v,C);E.onBeforeShadow(t,E,b,S,L,dt,G),t.renderBufferDirect(S,null,L,dt,E,G),E.onAfterShadow(t,E,b,S,L,dt,G)}}}else if(N.visible){let B=y(E,N,v,C);E.onBeforeShadow(t,E,b,S,L,B,null),t.renderBufferDirect(S,null,L,B,E,null),E.onAfterShadow(t,E,b,S,L,B,null)}}}let D=E.children;for(let L=0,N=D.length;L<N;L++)_(D[L],b,S,v,R,C)}function w(E){E.target.removeEventListener("dispose",w);for(let S in c){let v=c[S],R=E.target.uuid;if(R in v)v[R].dispose(),delete v[R]}}}function Fx(t,e){function n(){let F=!1,tt=new ve,ot=null,bt=new ve(0,0,0,0);return{setMask:function(It){if(ot!==It&&!F)t.colorMask(It,It,It,It),ot=It},setLocked:function(It){F=It},setClear:function(It,Dt,Ft,Mt,ne){if(ne===!0)It*=Mt,Dt*=Mt,Ft*=Mt;if(tt.set(It,Dt,Ft,Mt),bt.equals(tt)===!1)t.clearColor(It,Dt,Ft,Mt),bt.copy(tt)},reset:function(){F=!1,ot=null,bt.set(-1,0,0,0)}}}function i(){let F=!1,tt=!1,ot=null,bt=null,It=null;return{setReversed:function(Dt){if(tt!==Dt){let Ft=e.get("EXT_clip_control");if(Dt)Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT);else Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);tt=Dt;let Mt=It;It=null,this.setClear(Mt)}},getReversed:function(){return tt},setTest:function(Dt){if(Dt)rt(t.DEPTH_TEST);else At(t.DEPTH_TEST)},setMask:function(Dt){if(ot!==Dt&&!F)t.depthMask(Dt),ot=Dt},setFunc:function(Dt){if(tt)Dt=Bu[Dt];if(bt!==Dt){switch(Dt){case uu:t.depthFunc(t.NEVER);break;case du:t.depthFunc(t.ALWAYS);break;case fu:t.depthFunc(t.LESS);break;case Ba:t.depthFunc(t.LEQUAL);break;case pu:t.depthFunc(t.EQUAL);break;case mu:t.depthFunc(t.GEQUAL);break;case gu:t.depthFunc(t.GREATER);break;case bu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}bt=Dt}},setLocked:function(Dt){F=Dt},setClear:function(Dt){if(It!==Dt){if(It=Dt,tt)Dt=1-Dt;t.clearDepth(Dt)}},reset:function(){F=!1,ot=null,bt=null,It=null,tt=!1}}}function s(){let F=!1,tt=null,ot=null,bt=null,It=null,Dt=null,Ft=null,Mt=null,ne=null;return{setTest:function(Gt){if(!F)if(Gt)rt(t.STENCIL_TEST);else At(t.STENCIL_TEST)},setMask:function(Gt){if(tt!==Gt&&!F)t.stencilMask(Gt),tt=Gt},setFunc:function(Gt,Pt,oe){if(ot!==Gt||bt!==Pt||It!==oe)t.stencilFunc(Gt,Pt,oe),ot=Gt,bt=Pt,It=oe},setOp:function(Gt,Pt,oe){if(Dt!==Gt||Ft!==Pt||Mt!==oe)t.stencilOp(Gt,Pt,oe),Dt=Gt,Ft=Pt,Mt=oe},setLocked:function(Gt){F=Gt},setClear:function(Gt){if(ne!==Gt)t.clearStencil(Gt),ne=Gt},reset:function(){F=!1,tt=null,ot=null,bt=null,It=null,Dt=null,Ft=null,Mt=null,ne=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,g=[],x=null,m=!1,f=null,M=null,y=null,_=null,w=null,E=null,b=null,S=new Ot(0,0,0),v=0,R=!1,C=null,I=null,D=null,L=null,N=null,B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,G=t.getParameter(t.VERSION);if(G.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=Z>=1;else if(G.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=Z>=2;let q=null,dt={},ut=t.getParameter(t.SCISSOR_BOX),j=t.getParameter(t.VIEWPORT),Q=new ve().fromArray(ut),at=new ve().fromArray(j);function yt(F,tt,ot,bt){let It=new Uint8Array(4),Dt=t.createTexture();t.bindTexture(F,Dt),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ft=0;Ft<ot;Ft++)if(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)t.texImage3D(tt,0,t.RGBA,1,1,bt,0,t.RGBA,t.UNSIGNED_BYTE,It);else t.texImage2D(tt+Ft,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,It);return Dt}let mt={};mt[t.TEXTURE_2D]=yt(t.TEXTURE_2D,t.TEXTURE_2D,1),mt[t.TEXTURE_CUBE_MAP]=yt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[t.TEXTURE_2D_ARRAY]=yt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),mt[t.TEXTURE_3D]=yt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(t.DEPTH_TEST),o.setFunc(Ba),et(!1),Y(Ua),rt(t.CULL_FACE),lt(Ci);function rt(F){if(h[F]!==!0)t.enable(F),h[F]=!0}function At(F){if(h[F]!==!1)t.disable(F),h[F]=!1}function Ht(F,tt){if(F===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===tt&&d[t.READ_FRAMEBUFFER]===tt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,tt),d[t.DRAW_FRAMEBUFFER]=tt,d[t.READ_FRAMEBUFFER]=tt,!0}if(d[F]===tt)return!1;return t.bindFramebuffer(F,tt),d[F]=tt,!0}function Ut(F){if(F===t.FRAMEBUFFER)F=t.DRAW_FRAMEBUFFER;return d[F]||null}function Zt(F,tt){let ot=g,bt=!1;if(F){if(ot=p.get(tt),ot===void 0)ot=[],p.set(tt,ot);let It=F.textures;if(ot.length!==It.length||ot[0]!==t.COLOR_ATTACHMENT0){for(let Dt=0,Ft=It.length;Dt<Ft;Dt++)ot[Dt]=t.COLOR_ATTACHMENT0+Dt;ot.length=It.length,bt=!0}}else if(ot[0]!==t.BACK)ot[0]=t.BACK,bt=!0;if(bt)t.drawBuffers(ot)}function it(F){if(x!==F)return t.useProgram(F),x=F,!0;return!1}let ft={[fs]:t.FUNC_ADD,[qh]:t.FUNC_SUBTRACT,[$h]:t.FUNC_REVERSE_SUBTRACT};ft[Yh]=t.MIN,ft[Zh]=t.MAX;let pt={[Jh]:t.ZERO,[Kh]:t.ONE,[jh]:t.SRC_COLOR,[tu]:t.SRC_ALPHA,[ou]:t.SRC_ALPHA_SATURATE,[su]:t.DST_COLOR,[nu]:t.DST_ALPHA,[Qh]:t.ONE_MINUS_SRC_COLOR,[eu]:t.ONE_MINUS_SRC_ALPHA,[ru]:t.ONE_MINUS_DST_COLOR,[iu]:t.ONE_MINUS_DST_ALPHA,[au]:t.CONSTANT_COLOR,[lu]:t.ONE_MINUS_CONSTANT_COLOR,[cu]:t.CONSTANT_ALPHA,[hu]:t.ONE_MINUS_CONSTANT_ALPHA};function lt(F,tt,ot,bt,It,Dt,Ft,Mt,ne,Gt){if(F===Ci){if(m===!0)At(t.BLEND),m=!1;return}if(m===!1)rt(t.BLEND),m=!0;if(F!==Xh){if(F!==f||Gt!==R){if(M!==fs||w!==fs)t.blendEquation(t.FUNC_ADD),M=fs,w=fs;if(Gt)switch(F){case Gs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fa:t.blendFunc(t.ONE,t.ONE);break;case Oa:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case ka:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Jt("WebGLState: Invalid blending: ",F);break}else switch(F){case Gs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Fa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Oa:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ka:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",F);break}y=null,_=null,E=null,b=null,S.set(0,0,0),v=0,f=F,R=Gt}return}if(It=It||tt,Dt=Dt||ot,Ft=Ft||bt,tt!==M||It!==w)t.blendEquationSeparate(ft[tt],ft[It]),M=tt,w=It;if(ot!==y||bt!==_||Dt!==E||Ft!==b)t.blendFuncSeparate(pt[ot],pt[bt],pt[Dt],pt[Ft]),y=ot,_=bt,E=Dt,b=Ft;if(Mt.equals(S)===!1||ne!==v)t.blendColor(Mt.r,Mt.g,Mt.b,ne),S.copy(Mt),v=ne;f=F,R=!1}function U(F,tt){F.side===Rn?At(t.CULL_FACE):rt(t.CULL_FACE);let ot=F.side===je;if(tt)ot=!ot;et(ot),F.blending===Gs&&F.transparent===!1?lt(Ci):lt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let bt=F.stencilWrite;if(a.setTest(bt),bt)a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass);Rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(t.SAMPLE_ALPHA_TO_COVERAGE):At(t.SAMPLE_ALPHA_TO_COVERAGE)}function et(F){if(C!==F){if(F)t.frontFace(t.CW);else t.frontFace(t.CCW);C=F}}function Y(F){if(F!==Wh){if(rt(t.CULL_FACE),F!==I)if(F===Ua)t.cullFace(t.BACK);else if(F===Vh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else At(t.CULL_FACE);I=F}function ht(F){if(F!==D){if(k)t.lineWidth(F);D=F}}function Rt(F,tt,ot){if(F){if(rt(t.POLYGON_OFFSET_FILL),L!==tt||N!==ot){if(L=tt,N=ot,o.getReversed())tt=-tt,ot=-ot;t.polygonOffset(tt,ot)}}else At(t.POLYGON_OFFSET_FILL)}function Kt(F){if(F)rt(t.SCISSOR_TEST);else At(t.SCISSOR_TEST)}function O(F){if(F===void 0)F=t.TEXTURE0+B-1;if(q!==F)t.activeTexture(F),q=F}function pe(F,tt,ot){if(ot===void 0)if(q===null)ot=t.TEXTURE0+B-1;else ot=q;let bt=dt[ot];if(bt===void 0)bt={type:void 0,texture:void 0},dt[ot]=bt;if(bt.type!==F||bt.texture!==tt){if(q!==ot)t.activeTexture(ot),q=ot;t.bindTexture(F,tt||mt[F]),bt.type=F,bt.texture=tt}}function Ct(){let F=dt[q];if(F!==void 0&&F.type!==void 0)t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0}function Yt(){try{t.compressedTexImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function re(){try{t.texSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Wt(){try{t.texSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Vt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function P(){try{t.texStorage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function T(){try{t.texStorage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function W(){try{t.texImage2D(...arguments)}catch(F){Jt("WebGLState:",F)}}function ct(){try{t.texImage3D(...arguments)}catch(F){Jt("WebGLState:",F)}}function st(F){if(u[F]!==void 0)return u[F];else return t.getParameter(F)}function _t(F,tt){if(u[F]!==tt)t.pixelStorei(F,tt),u[F]=tt}function wt(F){if(Q.equals(F)===!1)t.scissor(F.x,F.y,F.z,F.w),Q.copy(F)}function K(F){if(at.equals(F)===!1)t.viewport(F.x,F.y,F.z,F.w),at.copy(F)}function nt(F,tt){let ot=c.get(tt);if(ot===void 0)ot=new WeakMap,c.set(tt,ot);let bt=ot.get(F);if(bt===void 0)bt=t.getUniformBlockIndex(tt,F.name),t.uniformBlockBinding(tt,bt,bt),ot.set(F,bt)}function St(F,tt,ot){let It=c.get(tt).get(F);if(l[It]!==ot)t.bindBufferBase(t.UNIFORM_BUFFER,It,ot),l[It]=ot}function Xt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,dt={},d={},l={},p=new WeakMap,g=[],x=null,m=!1,f=null,M=null,y=null,_=null,w=null,E=null,b=null,S=new Ot(0,0,0),v=0,R=!1,C=null,I=null,D=null,L=null,N=null,Q.set(0,0,t.canvas.width,t.canvas.height),at.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:At,bindFramebuffer:Ht,getBoundFramebuffer:Ut,drawBuffers:Zt,useProgram:it,setBlending:lt,setMaterial:U,setFlipSided:et,setCullFace:Y,setLineWidth:ht,setPolygonOffset:Rt,setScissorTest:Kt,activeTexture:O,bindTexture:pe,unbindTexture:Ct,compressedTexImage2D:Yt,compressedTexImage3D:gt,texImage2D:W,texImage3D:ct,pixelStorei:_t,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:St,texStorage2D:P,texStorage3D:T,texSubImage2D:re,texSubImage3D:Wt,compressedTexSubImage2D:Vt,compressedTexSubImage3D:Ce,scissor:wt,viewport:K,reset:Xt}}function Ox(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new xt,h=new WeakMap,u=new Set,d,p=new WeakMap,g=new Set,x=new FinalizationRegistry((P)=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(P){}function f(P,T){return m?new OffscreenCanvas(P,T):Os("canvas")}function M(P,T,W){let ct=1,st=Ce(P);if(st.width>W||st.height>W)ct=W/Math.max(st.width,st.height);if(ct<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _t=Math.floor(ct*st.width),wt=Math.floor(ct*st.height);if(d===void 0)d=f(_t,wt);let K=T?f(_t,wt):d;return K.width=_t,K.height=wt,K.getContext("2d").drawImage(P,0,0,_t,wt),jt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+_t+"x"+wt+")."),K}else{if("data"in P)jt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+").");return P}return P}function y(P){if(P.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return P.generateMipmaps}function _(P){t.generateMipmap(P)}function w(P){if(P.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(P.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(P,T,W,ct,st,_t=!1){if(P!==null){if(t[P]!==void 0)return t[P];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let wt;if(ct){if(wt=e.get("EXT_texture_norm16"),!wt)jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=T;if(T===t.RED){if(W===t.FLOAT)K=t.R32F;if(W===t.HALF_FLOAT)K=t.R16F;if(W===t.UNSIGNED_BYTE)K=t.R8;if(W===t.UNSIGNED_SHORT&&wt)K=wt.R16_EXT;if(W===t.SHORT&&wt)K=wt.R16_SNORM_EXT}if(T===t.RED_INTEGER){if(W===t.UNSIGNED_BYTE)K=t.R8UI;if(W===t.UNSIGNED_SHORT)K=t.R16UI;if(W===t.UNSIGNED_INT)K=t.R32UI;if(W===t.BYTE)K=t.R8I;if(W===t.SHORT)K=t.R16I;if(W===t.INT)K=t.R32I}if(T===t.RG){if(W===t.FLOAT)K=t.RG32F;if(W===t.HALF_FLOAT)K=t.RG16F;if(W===t.UNSIGNED_BYTE)K=t.RG8;if(W===t.UNSIGNED_SHORT&&wt)K=wt.RG16_EXT;if(W===t.SHORT&&wt)K=wt.RG16_SNORM_EXT}if(T===t.RG_INTEGER){if(W===t.UNSIGNED_BYTE)K=t.RG8UI;if(W===t.UNSIGNED_SHORT)K=t.RG16UI;if(W===t.UNSIGNED_INT)K=t.RG32UI;if(W===t.BYTE)K=t.RG8I;if(W===t.SHORT)K=t.RG16I;if(W===t.INT)K=t.RG32I}if(T===t.RGB_INTEGER){if(W===t.UNSIGNED_BYTE)K=t.RGB8UI;if(W===t.UNSIGNED_SHORT)K=t.RGB16UI;if(W===t.UNSIGNED_INT)K=t.RGB32UI;if(W===t.BYTE)K=t.RGB8I;if(W===t.SHORT)K=t.RGB16I;if(W===t.INT)K=t.RGB32I}if(T===t.RGBA_INTEGER){if(W===t.UNSIGNED_BYTE)K=t.RGBA8UI;if(W===t.UNSIGNED_SHORT)K=t.RGBA16UI;if(W===t.UNSIGNED_INT)K=t.RGBA32UI;if(W===t.BYTE)K=t.RGBA8I;if(W===t.SHORT)K=t.RGBA16I;if(W===t.INT)K=t.RGBA32I}if(T===t.RGB){if(W===t.UNSIGNED_SHORT&&wt)K=wt.RGB16_EXT;if(W===t.SHORT&&wt)K=wt.RGB16_SNORM_EXT;if(W===t.UNSIGNED_INT_5_9_9_9_REV)K=t.RGB9_E5;if(W===t.UNSIGNED_INT_10F_11F_11F_REV)K=t.R11F_G11F_B10F}if(T===t.RGBA){let nt=_t?Ll:he.getTransfer(st);if(W===t.FLOAT)K=t.RGBA32F;if(W===t.HALF_FLOAT)K=t.RGBA16F;if(W===t.UNSIGNED_BYTE)K=nt===xe?t.SRGB8_ALPHA8:t.RGBA8;if(W===t.UNSIGNED_SHORT&&wt)K=wt.RGBA16_EXT;if(W===t.SHORT&&wt)K=wt.RGBA16_SNORM_EXT;if(W===t.UNSIGNED_SHORT_4_4_4_4)K=t.RGBA4;if(W===t.UNSIGNED_SHORT_5_5_5_1)K=t.RGB5_A1}if(K===t.R16F||K===t.R32F||K===t.RG16F||K===t.RG32F||K===t.RGBA16F||K===t.RGBA32F)e.get("EXT_color_buffer_float");return K}function b(P,T){let W;if(P){if(T===null||T===li||T===Pi)W=t.DEPTH24_STENCIL8;else if(T===In)W=t.DEPTH32F_STENCIL8;else if(T===$s)W=t.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===li||T===Pi)W=t.DEPTH_COMPONENT24;else if(T===In)W=t.DEPTH_COMPONENT32F;else if(T===$s)W=t.DEPTH_COMPONENT16;return W}function S(P,T){if(y(P)===!0||P.isFramebufferTexture&&P.minFilter!==rn&&P.minFilter!==ln)return Math.log2(Math.max(T.width,T.height))+1;else if(P.mipmaps.length>0)return P.mipmaps.length;else if(P.isCompressedTexture&&Array.isArray(P.image))return T.mipmaps.length;else return 1}function v(P){let T=new WeakRef(P);i.get(P).__ref=T,g.add(T),x.register(P,T,T)}function R(P){let T=i.get(P).__ref;if(T===void 0)return;g.delete(T),x.unregister(T)}function C(P){D(P.target)}function I(P){L(P.target)}function D(P){if(P.removeEventListener("dispose",C),R(P),B(P),P.isVideoTexture)h.delete(P);if(P.isHTMLTexture)u.delete(P)}function L(P){P.removeEventListener("dispose",I),R(P),Z(P)}function N(){for(let P of g){let T=P.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)L(T);else D(T)}g.clear(),u.clear()}function B(P){let T=i.get(P);if(T.__webglInit===void 0)return;let W=P.source,ct=p.get(W);if(ct){let st=ct[T.__cacheKey];if(st.usedTimes--,st.usedTimes===0)k(P);if(Object.keys(ct).length===0)p.delete(W)}i.remove(P)}function k(P){let T=i.get(P);t.deleteTexture(T.__webglTexture);let W=P.source,ct=p.get(W);delete ct[T.__cacheKey],o.memory.textures--}function Z(P){let T=i.get(P);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let W=P.depthTexture;if(W&&W.renderTarget===P)D(W);if(P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(T.__webglFramebuffer[st]))for(let _t=0;_t<T.__webglFramebuffer[st].length;_t++)t.deleteFramebuffer(T.__webglFramebuffer[st][_t]);else t.deleteFramebuffer(T.__webglFramebuffer[st]);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer[st])}else{if(Array.isArray(T.__webglFramebuffer))for(let st=0;st<T.__webglFramebuffer.length;st++)t.deleteFramebuffer(T.__webglFramebuffer[st]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)t.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let st=0;st<T.__webglColorRenderbuffer.length;st++)if(T.__webglColorRenderbuffer[st])t.deleteRenderbuffer(T.__webglColorRenderbuffer[st])}if(T.__webglDepthRenderbuffer)t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=P.textures;for(let st=0,_t=ct.length;st<_t;st++){let wt=i.get(ct[st]);if(wt.__webglTexture)t.deleteTexture(wt.__webglTexture),o.memory.textures--;i.remove(ct[st])}i.remove(P)}let G=0;function q(){G=0}function dt(){return G}function ut(P){G=P}function j(){let P=G;if(P>=s.maxTextures)jt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures);return G+=1,P}function Q(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function at(P,T){let W=i.get(P);if(P.isVideoTexture)Wt(P);if(P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&W.__version!==P.version){let ct=P.image;if(ct===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{lt(W,P,T);return}}else if(P.isExternalTexture)W.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,W.__webglTexture,t.TEXTURE0+T)}function yt(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){lt(W,P,T);return}else if(P.isExternalTexture)W.__webglTexture=P.sourceTexture?P.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,W.__webglTexture,t.TEXTURE0+T)}function mt(P,T){let W=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){lt(W,P,T);return}n.bindTexture(t.TEXTURE_3D,W.__webglTexture,t.TEXTURE0+T)}function rt(P,T){let W=i.get(P);if(P.version>0&&W.__version!==P.version){U(W,P,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,W.__webglTexture,t.TEXTURE0+T)}let At={[qs]:t.REPEAT,[no]:t.CLAMP_TO_EDGE,[vu]:t.MIRRORED_REPEAT},Ht={[rn]:t.NEAREST,[io]:t.NEAREST_MIPMAP_NEAREST,[qa]:t.NEAREST_MIPMAP_LINEAR,[ln]:t.LINEAR,[Mu]:t.LINEAR_MIPMAP_NEAREST,[ps]:t.LINEAR_MIPMAP_LINEAR},Ut={[Pu]:t.NEVER,[Ul]:t.ALWAYS,[Lu]:t.LESS,[Dl]:t.LEQUAL,[Du]:t.EQUAL,[Nl]:t.GEQUAL,[Nu]:t.GREATER,[Uu]:t.NOTEQUAL};function Zt(P,T){let{magFilter:W,minFilter:ct}=T;if(T.type===In&&T.format!==Li&&T.format!==qn&&e.has("OES_texture_float_linear")===!1){if(W!==rn||ct!==rn&&ct!==io)Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");W=rn,ct=ct!==rn&&ct!==ln&&T.mipmaps.length>0?io:rn}if(t.texParameteri(P,t.TEXTURE_WRAP_S,At[T.wrapS]),t.texParameteri(P,t.TEXTURE_WRAP_T,At[T.wrapT]),P===t.TEXTURE_3D||P===t.TEXTURE_2D_ARRAY)t.texParameteri(P,t.TEXTURE_WRAP_R,At[T.wrapR]);if(t.texParameteri(P,t.TEXTURE_MAG_FILTER,Ht[W]),t.texParameteri(P,t.TEXTURE_MIN_FILTER,Ht[ct]),T.compareFunction)t.texParameteri(P,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(P,t.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn)return;if(T.minFilter!==qa&&T.minFilter!==ps)return;if(T.type===In&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let st=e.get("EXT_texture_filter_anisotropic");t.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function it(P,T){let W=!1;if(P.__webglInit===void 0)P.__webglInit=!0,T.addEventListener("dispose",C),v(T);let ct=T.source,st=p.get(ct);if(st===void 0)st={},p.set(ct,st);let _t=Q(T);if(_t!==P.__cacheKey){if(st[_t]===void 0)st[_t]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,W=!0;st[_t].usedTimes++;let wt=st[P.__cacheKey];if(wt!==void 0){if(st[P.__cacheKey].usedTimes--,wt.usedTimes===0)k(T)}P.__cacheKey=_t,P.__webglTexture=st[_t].texture}return W}function ft(P,T,W){return Math.floor(Math.floor(P/W)/T)}function pt(P,T,W,ct){let _t=P.updateRanges;if(_t.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,W,ct,T.data);else{_t.sort((Xt,F)=>Xt.start-F.start);let wt=0;for(let Xt=1;Xt<_t.length;Xt++){let F=_t[wt],tt=_t[Xt],ot=F.start+F.count,bt=ft(tt.start,T.width,4),It=ft(F.start,T.width,4);if(tt.start<=ot+1&&bt===It&&ft(tt.start+tt.count-1,T.width,4)===bt)F.count=Math.max(F.count,tt.start+tt.count-F.start);else++wt,_t[wt]=tt}_t.length=wt+1;let K=n.getParameter(t.UNPACK_ROW_LENGTH),nt=n.getParameter(t.UNPACK_SKIP_PIXELS),St=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Xt=0,F=_t.length;Xt<F;Xt++){let tt=_t[Xt],ot=Math.floor(tt.start/4),bt=Math.ceil(tt.count/4),It=ot%T.width,Dt=Math.floor(ot/T.width),Ft=bt,Mt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,It),n.pixelStorei(t.UNPACK_SKIP_ROWS,Dt),n.texSubImage2D(t.TEXTURE_2D,0,It,Dt,Ft,1,W,ct,T.data)}P.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,K),n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,St)}}function lt(P,T,W){let ct=t.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)ct=t.TEXTURE_2D_ARRAY;if(T.isData3DTexture)ct=t.TEXTURE_3D;let st=it(P,T),_t=T.source;n.bindTexture(ct,P.__webglTexture,t.TEXTURE0+W);let wt=i.get(_t);if(_t.version!==wt.__version||st===!0){if(n.activeTexture(t.TEXTURE0+W),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Mt=he.getPrimaries(he.workingColorSpace),ne=T.colorSpace===Ni?null:he.getPrimaries(T.colorSpace),Gt=T.colorSpace===Ni||Mt===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let nt=M(T.image,!1,s.maxTextureSize);nt=Vt(T,nt);let St=r.convert(T.format,T.colorSpace),Xt=r.convert(T.type),F=E(T.internalFormat,St,Xt,T.normalized,T.colorSpace,T.isVideoTexture);Zt(ct,T);let tt,ot=T.mipmaps,bt=T.isVideoTexture!==!0,It=wt.__version===void 0||st===!0,Dt=_t.dataReady,Ft=S(T,nt);if(T.isDepthTexture){if(F=b(T.format===qn,T.type),It)if(bt)n.texStorage2D(t.TEXTURE_2D,1,F,nt.width,nt.height);else n.texImage2D(t.TEXTURE_2D,0,F,nt.width,nt.height,0,St,Xt,null)}else if(T.isDataTexture)if(ot.length>0){if(bt&&It)n.texStorage2D(t.TEXTURE_2D,Ft,F,ot[0].width,ot[0].height);for(let Mt=0,ne=ot.length;Mt<ne;Mt++)if(tt=ot[Mt],bt){if(Dt)n.texSubImage2D(t.TEXTURE_2D,Mt,0,0,tt.width,tt.height,St,Xt,tt.data)}else n.texImage2D(t.TEXTURE_2D,Mt,F,tt.width,tt.height,0,St,Xt,tt.data);T.generateMipmaps=!1}else if(bt){if(It)n.texStorage2D(t.TEXTURE_2D,Ft,F,nt.width,nt.height);if(Dt)pt(T,nt,St,Xt)}else n.texImage2D(t.TEXTURE_2D,0,F,nt.width,nt.height,0,St,Xt,nt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(bt&&It)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ft,F,ot[0].width,ot[0].height,nt.depth);for(let Mt=0,ne=ot.length;Mt<ne;Mt++)if(tt=ot[Mt],T.format!==Xn)if(St!==null)if(bt){if(Dt)if(T.layerUpdates.size>0){let Gt=gc(tt.width,tt.height,T.format,T.type);for(let Pt of T.layerUpdates){let oe=tt.data.subarray(Pt*Gt/tt.data.BYTES_PER_ELEMENT,(Pt+1)*Gt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Mt,0,0,Pt,tt.width,tt.height,1,St,oe)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,Mt,0,0,0,tt.width,tt.height,nt.depth,St,tt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,Mt,F,tt.width,tt.height,nt.depth,0,tt.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(bt){if(Dt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,Mt,0,0,0,tt.width,tt.height,nt.depth,St,Xt,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,Mt,F,tt.width,tt.height,nt.depth,0,St,Xt,tt.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(bt&&It)n.texStorage2D(t.TEXTURE_2D,Ft,F,ot[0].width,ot[0].height);for(let Mt=0,ne=ot.length;Mt<ne;Mt++)if(tt=ot[Mt],T.format!==Xn)if(St!==null)if(bt){if(Dt)n.compressedTexSubImage2D(t.TEXTURE_2D,Mt,0,0,tt.width,tt.height,St,tt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,Mt,F,tt.width,tt.height,0,tt.data);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(bt){if(Dt)n.texSubImage2D(t.TEXTURE_2D,Mt,0,0,tt.width,tt.height,St,Xt,tt.data)}else n.texImage2D(t.TEXTURE_2D,Mt,F,tt.width,tt.height,0,St,Xt,tt.data)}else if(T.isDataArrayTexture)if(bt){if(It)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ft,F,nt.width,nt.height,nt.depth);if(Dt)if(T.layerUpdates.size>0){let Mt=gc(nt.width,nt.height,T.format,T.type);for(let ne of T.layerUpdates){let Gt=nt.data.subarray(ne*Mt/nt.data.BYTES_PER_ELEMENT,(ne+1)*Mt/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,nt.width,nt.height,1,St,Xt,Gt)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,St,Xt,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,F,nt.width,nt.height,nt.depth,0,St,Xt,nt.data);else if(T.isData3DTexture)if(bt){if(It)n.texStorage3D(t.TEXTURE_3D,Ft,F,nt.width,nt.height,nt.depth);if(Dt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,St,Xt,nt.data)}else n.texImage3D(t.TEXTURE_3D,0,F,nt.width,nt.height,nt.depth,0,St,Xt,nt.data);else if(T.isFramebufferTexture){if(It)if(bt)n.texStorage2D(t.TEXTURE_2D,Ft,F,nt.width,nt.height);else{let Mt=nt.width,ne=nt.height;for(let Gt=0;Gt<Ft;Gt++)n.texImage2D(t.TEXTURE_2D,Gt,F,Mt,ne,0,St,Xt,null),Mt>>=1,ne>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let Mt=t.canvas;if(Mt.getAttribute("content")!=="drawable")Mt.setAttribute("content","drawable");if(!nt.hasAttribute("drawable"))nt.setAttribute("drawable","");if(nt.parentNode!==Mt){Mt.appendChild(nt),u.add(T),Mt.onpaint=(oe)=>{let Te=oe.changedElements;for(let on of u)if(Te.includes(on.image))on.needsUpdate=!0},Mt.requestPaint();return}let ne;try{ne=Mt.getElementImageDefaultSize(nt)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;Mt.requestPaint();return}let Gt=Math.ceil(ne.width),Pt=Math.ceil(ne.height);if(Gt===0||Pt===0)return;if(It||P.__width!==Gt||P.__height!==Pt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Gt,Pt,0,t.RGBA,t.UNSIGNED_BYTE,null),P.__width=Gt,P.__height=Pt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,nt,{width:Gt,height:Pt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ot.length>0){if(bt&&It){let Mt=Ce(ot[0]);n.texStorage2D(t.TEXTURE_2D,Ft,F,Mt.width,Mt.height)}for(let Mt=0,ne=ot.length;Mt<ne;Mt++)if(tt=ot[Mt],bt){if(Dt)n.texSubImage2D(t.TEXTURE_2D,Mt,0,0,St,Xt,tt)}else n.texImage2D(t.TEXTURE_2D,Mt,F,St,Xt,tt);T.generateMipmaps=!1}else if(bt){if(It){let Mt=Ce(nt);n.texStorage2D(t.TEXTURE_2D,Ft,F,Mt.width,Mt.height)}if(Dt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,St,Xt,nt)}else n.texImage2D(t.TEXTURE_2D,0,F,St,Xt,nt);if(y(T)&&T.mipmapsAutoUpdate===!0)_(ct);if(wt.__version=_t.version,T.onUpdate)T.onUpdate(T)}P.__version=T.version}function U(P,T,W){if(T.image.length!==6)return;let ct=it(P,T),st=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,P.__webglTexture,t.TEXTURE0+W);let _t=i.get(st);if(st.version!==_t.__version||ct===!0){n.activeTexture(t.TEXTURE0+W);let wt=he.getPrimaries(he.workingColorSpace),K=T.colorSpace===Ni?null:he.getPrimaries(T.colorSpace),nt=T.colorSpace===Ni||wt===K?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let St=T.isCompressedTexture||T.image[0].isCompressedTexture,Xt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Pt=0;Pt<6;Pt++){if(!St&&!Xt)F[Pt]=M(T.image[Pt],!0,s.maxCubemapSize);else F[Pt]=Xt?T.image[Pt].image:T.image[Pt];F[Pt]=Vt(T,F[Pt])}let tt=F[0],ot=r.convert(T.format,T.colorSpace),bt=r.convert(T.type),It=E(T.internalFormat,ot,bt,T.normalized,T.colorSpace),Dt=T.isVideoTexture!==!0,Ft=_t.__version===void 0||ct===!0,Mt=st.dataReady,ne=S(T,tt);Zt(t.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(It=b(T.format===qn,T.type),Ft)if(Dt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,It,tt.width,tt.height);else for(let Pt=0;Pt<6;Pt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,tt.width,tt.height,0,ot,bt,null)}else if(St){if(Dt&&Ft)n.texStorage2D(t.TEXTURE_CUBE_MAP,ne,It,tt.width,tt.height);for(let Pt=0;Pt<6;Pt++){Gt=F[Pt].mipmaps;for(let oe=0;oe<Gt.length;oe++){let Te=Gt[oe];if(T.format!==Xn)if(ot!==null)if(Dt){if(Mt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,0,0,Te.width,Te.height,ot,Te.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,It,Te.width,Te.height,0,Te.data);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Dt){if(Mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,0,0,Te.width,Te.height,ot,bt,Te.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe,It,Te.width,Te.height,0,ot,bt,Te.data)}}}else{if(Gt=T.mipmaps,Dt&&Ft){if(Gt.length>0)ne++;let Pt=Ce(F[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ne,It,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Xt){if(Dt){if(Mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,F[Pt].width,F[Pt].height,ot,bt,F[Pt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,F[Pt].width,F[Pt].height,0,ot,bt,F[Pt].data);for(let oe=0;oe<Gt.length;oe++){let on=Gt[oe].image[Pt].image;if(Dt){if(Mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,0,0,on.width,on.height,ot,bt,on.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,It,on.width,on.height,0,ot,bt,on.data)}}else{if(Dt){if(Mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,ot,bt,F[Pt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,It,ot,bt,F[Pt]);for(let oe=0;oe<Gt.length;oe++){let Te=Gt[oe];if(Dt){if(Mt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,0,0,ot,bt,Te.image[Pt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,oe+1,It,ot,bt,Te.image[Pt])}}}if(y(T)&&T.mipmapsAutoUpdate===!0)_(t.TEXTURE_CUBE_MAP);if(_t.__version=st.version,T.onUpdate)T.onUpdate(T)}P.__version=T.version}function et(P,T,W,ct,st,_t){let wt=r.convert(W.format,W.colorSpace),K=r.convert(W.type),nt=E(W.internalFormat,wt,K,W.normalized,W.colorSpace),St=i.get(T),Xt=i.get(W);if(Xt.__renderTarget=T,!St.__hasExternalTextures){let F=Math.max(1,T.width>>_t),tt=Math.max(1,T.height>>_t);if(st===t.TEXTURE_3D||st===t.TEXTURE_2D_ARRAY)n.texImage3D(st,_t,nt,F,tt,T.depth,0,wt,K,null);else n.texImage2D(st,_t,nt,F,tt,0,wt,K,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,P),re(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ct,st,Xt.__webglTexture,0,gt(T));else if(st===t.TEXTURE_2D||st>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ct,st,Xt.__webglTexture,_t);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Y(P,T,W){if(t.bindRenderbuffer(t.RENDERBUFFER,P),T.depthBuffer){let ct=T.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,_t=b(T.stencilBuffer,st),wt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(re(T))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(T),_t,T.width,T.height);else if(W)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(T),_t,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,_t,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,wt,t.RENDERBUFFER,P)}else{let ct=T.textures;for(let st=0;st<ct.length;st++){let _t=ct[st],wt=r.convert(_t.format,_t.colorSpace),K=r.convert(_t.type),nt=E(_t.internalFormat,wt,K,_t.normalized,_t.colorSpace);if(re(T))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(T),nt,T.width,T.height);else if(W)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(T),nt,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,nt,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ht(P,T,W){let ct=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(T.depthTexture);st.__renderTarget=T;let _t=ct?T.depthTexture.image[0]:T.depthTexture.image;if(!st.__webglTexture||_t.width!==T.width||_t.height!==T.height)_t.width=T.width,_t.height=T.height,T.depthTexture.needsUpdate=!0;if(ct)rt(T.depthTexture,0);else at(T.depthTexture,0);let wt=st.__webglTexture,K=gt(T),nt=ct?t.TEXTURE_CUBE_MAP_POSITIVE_X+W:t.TEXTURE_2D,St=T.depthTexture.format===qn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Li)if(re(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,St,nt,wt,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,St,nt,wt,0);else if(T.depthTexture.format===qn)if(re(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,St,nt,wt,0,K);else t.framebufferTexture2D(t.FRAMEBUFFER,St,nt,wt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(P){let T=i.get(P),W=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ct=P.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(ct){let st=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),T.__depthDisposeCallback=st}T.__boundDepthTexture=ct}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(W)for(let ct=0;ct<6;ct++)ht(T.__webglFramebuffer[ct],P,ct);else if(P.texture.mipmaps.length>0)ht(T.__webglFramebuffer[0],P,0);else ht(T.__webglFramebuffer,P,0);else if(W){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=t.createRenderbuffer(),Y(T.__webglDepthbuffer[ct],P,!1);else{let st=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer[ct];t.bindRenderbuffer(t.RENDERBUFFER,_t),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,_t)}}else{if(P.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),Y(T.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_t=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_t),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,_t)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Kt(P,T,W){let ct=i.get(P);if(T!==void 0)et(ct.__webglFramebuffer,P,P.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(W!==void 0)Rt(P)}function O(P){let T=P.texture,W=i.get(P),ct=i.get(T);P.addEventListener("dispose",I),v(P);let st=P.textures,_t=P.isWebGLCubeRenderTarget===!0,wt=st.length>1;if(!wt){if(ct.__webglTexture===void 0)ct.__webglTexture=t.createTexture();ct.__version=T.version,o.memory.textures++}if(_t){W.__webglFramebuffer=[];for(let K=0;K<6;K++)if(T.mipmaps.length>0){W.__webglFramebuffer[K]=[];for(let nt=0;nt<T.mipmaps.length;nt++)W.__webglFramebuffer[K][nt]=t.createFramebuffer()}else W.__webglFramebuffer[K]=t.createFramebuffer()}else{if(T.mipmaps.length>0){W.__webglFramebuffer=[];for(let K=0;K<T.mipmaps.length;K++)W.__webglFramebuffer[K]=t.createFramebuffer()}else W.__webglFramebuffer=t.createFramebuffer();if(wt)for(let K=0,nt=st.length;K<nt;K++){let St=i.get(st[K]);if(St.__webglTexture===void 0)St.__webglTexture=t.createTexture(),o.memory.textures++}if(P.samples>0&&re(P)===!1){W.__webglMultisampledFramebuffer=t.createFramebuffer(),W.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let K=0;K<st.length;K++){let nt=st[K];W.__webglColorRenderbuffer[K]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,W.__webglColorRenderbuffer[K]);let St=r.convert(nt.format,nt.colorSpace),Xt=r.convert(nt.type),F=E(nt.internalFormat,St,Xt,nt.normalized,nt.colorSpace,P.isXRRenderTarget===!0),tt=gt(P);t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,F,P.width,P.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+K,t.RENDERBUFFER,W.__webglColorRenderbuffer[K])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),P.depthBuffer)W.__webglDepthRenderbuffer=t.createRenderbuffer(),Y(W.__webglDepthRenderbuffer,P,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_t){n.bindTexture(t.TEXTURE_CUBE_MAP,ct.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,T);for(let K=0;K<6;K++)if(T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)et(W.__webglFramebuffer[K][nt],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,nt);else et(W.__webglFramebuffer[K],P,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(y(T))_(t.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}else if(wt){for(let K=0,nt=st.length;K<nt;K++){let St=st[K],Xt=i.get(St),F=t.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)F=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(F,Xt.__webglTexture),Zt(F,St),et(W.__webglFramebuffer,P,St,t.COLOR_ATTACHMENT0+K,F,0),y(St))_(F)}n.unbindTexture()}else{let K=t.TEXTURE_2D;if(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)K=P.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(K,ct.__webglTexture),Zt(K,T),T.mipmaps.length>0)for(let nt=0;nt<T.mipmaps.length;nt++)et(W.__webglFramebuffer[nt],P,T,t.COLOR_ATTACHMENT0,K,nt);else et(W.__webglFramebuffer,P,T,t.COLOR_ATTACHMENT0,K,0);if(y(T))_(K);else if(T.mipmaps.length>0)t.texParameteri(K,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}if(P.depthBuffer)Rt(P)}function pe(P){let T=P.textures;for(let W=0,ct=T.length;W<ct;W++){let st=T[W];if(y(st)&&st.mipmapsAutoUpdate===!0){let _t=w(P),wt=i.get(st).__webglTexture;n.bindTexture(_t,wt),_(_t),n.unbindTexture()}}}let Ct=[];function Yt(P){if(P.samples>0){if(re(P)===!1){let{textures:T,width:W,height:ct}=P,st=t.COLOR_BUFFER_BIT,_t=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,wt=i.get(P),K=T.length>1;if(K)for(let St=0;St<T.length;St++)n.bindFramebuffer(t.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,wt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let St=0;St<T.length;St++){if(P.resolveDepthBuffer){if(P.depthBuffer)st|=t.DEPTH_BUFFER_BIT;if(P.stencilBuffer&&P.resolveStencilBuffer)st|=t.STENCIL_BUFFER_BIT}if(K){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Xt=i.get(T[St]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Xt,0)}if(t.blitFramebuffer(0,0,W,ct,0,0,W,ct,st,t.NEAREST),l===!0){if(Ct.length=0,Ct.push(t.COLOR_ATTACHMENT0+St),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1)Ct.push(_t);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ct)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),K)for(let St=0;St<T.length;St++){n.bindFramebuffer(t.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.RENDERBUFFER,wt.__webglColorRenderbuffer[St]);let Xt=i.get(T[St]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,wt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+St,t.TEXTURE_2D,Xt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function gt(P){return Math.min(s.maxSamples,P.samples)}function re(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Wt(P){let T=o.render.frame;if(h.get(P)!==T)h.set(P,T),P.update()}function Vt(P,T){let{colorSpace:W,format:ct,type:st}=P;if(P.isCompressedTexture===!0||P.isVideoTexture===!0)return T;if(W!==Pl&&W!==Ni)if(he.getTransfer(W)===xe){if(ct!==Xn||st!==xn)jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Jt("WebGLTextures: Unsupported texture color space:",W);return T}function Ce(P){if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement)c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height;else if(typeof VideoFrame<"u"&&P instanceof VideoFrame)c.width=P.displayWidth,c.height=P.displayHeight;else c.width=P.width,c.height=P.height;return c}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.getTextureUnits=dt,this.setTextureUnits=ut,this.setTexture2D=at,this.setTexture2DArray=yt,this.setTexture3D=mt,this.setTextureCube=rt,this.rebindTextures=Kt,this.setupRenderTarget=O,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=re,this.dispose=N}function kx(t,e){function n(i,s=Ni){let r,o=he.getTransfer(s);if(i===xn)return t.UNSIGNED_BYTE;if(i===Ya)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Za)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Eu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Tu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Su)return t.BYTE;if(i===wu)return t.SHORT;if(i===$s)return t.UNSIGNED_SHORT;if(i===$a)return t.INT;if(i===li)return t.UNSIGNED_INT;if(i===In)return t.FLOAT;if(i===Pn)return t.HALF_FLOAT;if(i===Au)return t.ALPHA;if(i===Ru)return t.RGB;if(i===Xn)return t.RGBA;if(i===Li)return t.DEPTH_COMPONENT;if(i===qn)return t.DEPTH_STENCIL;if(i===Cu)return t.RED;if(i===Ja)return t.RED_INTEGER;if(i===Di)return t.RG;if(i===Ka)return t.RG_INTEGER;if(i===ja)return t.RGBA_INTEGER;if(i===so||i===ro||i===oo||i===ao)if(o===xe)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Qa||i===tl||i===el||i===nl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===il||i===sl||i===rl||i===ol||i===al||i===lo||i===ll)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===il||i===sl)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===rl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ol)return r.COMPRESSED_R11_EAC;if(i===al)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return r.COMPRESSED_RG11_EAC;if(i===ll)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===bl||i===xl||i===yl||i===_l||i===vl||i===Ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===cl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ul)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ml)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sl||i===wl||i===El)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Sl)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===El)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Tl||i===Al||i===co||i===Rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Pi)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zx=`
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

}`;class Ud{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new vo(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Jn({vertexShader:Bx,fragmentShader:zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Fi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fd extends $n{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,p=null,g=typeof XRWebGLBinding<"u",x=new Ud,m={},f=e.getContextAttributes(),M=null,y=null,_=[],w=[],E=new xt,b=null,S=null,v=new Ze;v.viewport=new ve;let R=new Ze;R.viewport=new ve;let C=[v,R],I=new fc,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let Q=_[j];if(Q===void 0)Q=new Js,_[j]=Q;return Q.getTargetRaySpace()},this.getControllerGrip=function(j){let Q=_[j];if(Q===void 0)Q=new Js,_[j]=Q;return Q.getGripSpace()},this.getHand=function(j){let Q=_[j];if(Q===void 0)Q=new Js,_[j]=Q;return Q.getHandSpace()};function N(j){let Q=w.indexOf(j.inputSource);if(Q===-1)return;let at=_[Q];if(at!==void 0)at.update(j.inputSource,j.frame,l||r),at.dispatchEvent({type:j.type,data:j.inputSource})}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",k);for(let j=0;j<_.length;j++){let Q=w[j];if(Q===null)continue;w[j]=null,_[j].disconnect(Q)}D=null,L=null,x.reset();for(let j in m)delete m[j];if(t.setRenderTarget(M),d=null,u=null,h=null,i=null,y=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(E.width,E.height,!1),S!==null){let j=S.camera;j.fov=S.fov,j.zoom=S.zoom,j.updateProjectionMatrix(),S=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){if(s=j,n.isPresenting===!0)jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){if(o=j,n.isPresenting===!0)jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(M=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",k),f.xrCompatible!==!0)await e.makeXRCompatible();if(b=t.getPixelRatio(),t.getSize(E),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let at={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,at),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new cn(d.framebufferWidth,d.framebufferHeight,{format:Xn,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let at=null,yt=null,mt=null;if(f.depth)mt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=f.stencil?qn:Li,yt=f.stencil?Pi:li;let rt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(rt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new cn(u.textureWidth,u.textureHeight,{format:Xn,type:xn,depthTexture:new hi(u.textureWidth,u.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),ut.setContext(i),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(j){for(let Q=0;Q<j.removed.length;Q++){let at=j.removed[Q],yt=w.indexOf(at);if(yt>=0)w[yt]=null,_[yt].disconnect(at)}for(let Q=0;Q<j.added.length;Q++){let at=j.added[Q],yt=w.indexOf(at);if(yt===-1){for(let rt=0;rt<_.length;rt++)if(rt>=w.length){w.push(at),yt=rt;break}else if(w[rt]===null){w[rt]=at,yt=rt;break}if(yt===-1)break}let mt=_[yt];if(mt)mt.connect(at)}}function Z(j,Q){if(Q===null)j.matrixWorld.copy(j.matrix);else j.matrixWorld.multiplyMatrices(Q.matrixWorld,j.matrix);j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let{near:Q,far:at}=j;if(x.texture!==null){if(x.depthNear>0)Q=x.depthNear;if(x.depthFar>0)at=x.depthFar}if(I.near=R.near=v.near=Q,I.far=R.far=v.far=at,D!==I.near||L!==I.far)i.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,L=I.far;I.layers.mask=j.layers.mask|6,v.layers.mask=I.layers.mask&-5,R.layers.mask=I.layers.mask&-3;let yt=j.parent,mt=I.cameras;Z(I,yt);for(let rt=0;rt<mt.length;rt++)Z(mt[rt],yt);if(I.projectionMatrix.copy(v.projectionMatrix),I.projectionMatrixInverse.copy(v.projectionMatrixInverse),S===null&&j.isPerspectiveCamera)S={camera:j,fov:j.fov,zoom:j.zoom};G(j,I,yt)};function G(j,Q,at){if(at===null)j.matrix.copy(Q.matrixWorld);else j.matrix.copy(at.matrixWorld),j.matrix.invert(),j.matrix.multiply(Q.matrixWorld);if(j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(Q.projectionMatrix),j.projectionMatrixInverse.copy(Q.projectionMatrixInverse),j.isPerspectiveCamera)j.fov=Qr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1}this.getCamera=function(){return I},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(j){if(a=j,u!==null)u.fixedFoveation=j;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=j},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(j){return m[j]};let q=null;function dt(j,Q){if(c=Q.getViewerPose(l||r),p=Q,c!==null){let at=c.views;if(d!==null)t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y);let yt=!1;if(at.length!==I.cameras.length)I.cameras.length=0,yt=!0;for(let Ht=0;Ht<at.length;Ht++){let Ut=at[Ht],Zt=null;if(d!==null)Zt=d.getViewport(Ut);else{let ft=h.getViewSubImage(u,Ut);if(Zt=ft.viewport,Ht===0)t.setRenderTargetTextures(y,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(y)}let it=C[Ht];if(it===void 0)it=new Ze,it.layers.enable(Ht),it.viewport=new ve,C[Ht]=it;if(it.matrix.fromArray(Ut.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(Ut.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Ht===0)I.matrix.copy(it.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale);if(yt===!0)I.cameras.push(it)}let mt=i.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let Ht=h.getDepthInformation(at[0]);if(Ht&&Ht.isValid&&Ht.texture)x.init(Ht,i.renderState)}if(mt&&mt.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let Ht=0;Ht<at.length;Ht++){let Ut=at[Ht].camera;if(Ut){let Zt=m[Ut];if(!Zt)Zt=new vo,m[Ut]=Zt;let it=h.getCameraImage(Ut);Zt.sourceTexture=it}}}}for(let at=0;at<_.length;at++){let yt=w[at],mt=_[at];if(yt!==null&&mt!==void 0)mt.update(yt,Q,l||r)}if(q)q(j,Q);if(Q.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:Q});p=null}let ut=new yd;ut.setAnimationLoop(dt),this.setAnimationLoop=function(j){q=j},this.dispose=function(){}}}var Hx=new de,Od=new te;Od.set(-1,0,0,0,1,0,0,0,1);function Gx(t,e){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,Ql(t)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,M,y,_){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),u(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),h(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),d(m,f),f.isMeshPhysicalMaterial)p(m,f,_)}else if(f.isMeshMatcapMaterial)r(m,f),g(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),x(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(o(m,f),f.isLineDashedMaterial)a(m,f)}else if(f.isPointsMaterial)l(m,f,M,y);else if(f.isSpriteMaterial)c(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===je)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===je)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let M=e.get(f),{envMap:y,envMapRotation:_}=M;if(y){if(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(Hx.makeRotationFromEuler(_)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Od);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function o(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,y){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=y*.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function c(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function d(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function p(m,f,M){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===je)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,f){if(f.matcap)m.matcap.value=f.matcap}function x(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Wx(t,e,n,i){let s={},r={};function o(M,y){let _=y.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,y){let _=s[M.id];if(_===void 0)g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",m);let w=y.program;i.updateUBOMapping(M,w);let E=e.render.frame;if(r[M.id]!==E)c(M),r[M.id]=E}function l(M){let y=t.createBuffer(),{__size:_,usage:w}=M;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,_,w),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function c(M){let y=s[M.id],{uniforms:_,__cache:w}=M;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let E=0,b=_.length;E<b;E++){let S=_[E];if(Array.isArray(S))for(let v=0,R=S.length;v<R;v++)h(S[v],E,v,w);else h(S,E,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(M,y,_,w){if(d(M,y,_,w)===!0){let{__offset:E,value:b}=M;if(Array.isArray(b)){let S=0;for(let v=0;v<b.length;v++){let R=b[v],C=x(R,!0);u(R,M.__data,S),S+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(b,M.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,M.__data)}}function u(M,y,_){if(typeof M==="number"||typeof M==="boolean")y[_]=M;else if(M.isMatrix3)y[_]=M.elements[0],y[_+1]=M.elements[1],y[_+2]=M.elements[2],y[_+3]=0,y[_+4]=M.elements[3],y[_+5]=M.elements[4],y[_+6]=M.elements[5],y[_+7]=0,y[_+8]=M.elements[6],y[_+9]=M.elements[7],y[_+10]=M.elements[8],y[_+11]=0;else if(ArrayBuffer.isView(M))y.set(M.subarray(0,y.length-_),_);else M.toArray(y,_)}function d(M,y,_,w){let E=M.value,b=y+"_"+_;if(Array.isArray(E)){if(w[b]===void 0)w[b]=[];let S=w[b],v=!1;for(let R=0;R<E.length;R++)if(p(E[R],S,R)===!0)v=!0;return v}return p(E,w,b)}function p(M,y,_){if(y[_]===void 0){if(typeof M==="number"||typeof M==="boolean")y[_]=M;else if(ArrayBuffer.isView(M))y[_]=M.slice();else y[_]=M.clone();return!0}else{let w=y[_];if(typeof M==="number"||typeof M==="boolean"){if(w!==M)return y[_]=M,!0}else if(ArrayBuffer.isView(M))return!0;else if(w.equals(M)===!1)return w.copy(M),!0}return!1}function g(M){let y=M.uniforms,_=0,w=16;for(let b=0,S=y.length;b<S;b++){let v=Array.isArray(y[b])?y[b]:[y[b]];for(let R=0,C=v.length;R<C;R++){let I=v[R],D=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(y[b])||Array.isArray(I.value),N=_;for(let k=0,Z=D.length;k<Z;k++){let G=D[k],q=x(G,L),dt=_%w,ut=dt%q.boundary,j=dt+ut;if(_+=ut,j!==0&&w-j<q.storage)_+=w-j;if(k===0)N=_;_+=q.storage}let B=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new B((_-N)/Float32Array.BYTES_PER_ELEMENT),I.__offset=N}}let E=_%w;if(E>0)_+=w-E;return M.__size=_,M.__cache={},this}function x(M,y){let _={boundary:0,storage:0};if(typeof M==="number"||typeof M==="boolean")_.boundary=4,_.storage=4;else if(M.isVector2)_.boundary=8,_.storage=8;else if(M.isVector3||M.isColor)_.boundary=16,_.storage=12;else if(M.isVector4)_.boundary=16,_.storage=16;else if(M.isMatrix3)_.boundary=16,_.storage=48;else if(M.isMatrix4)_.boundary=16,_.storage=64;else if(M.isTexture)jt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(M))_.boundary=16,_.storage=M.byteLength;else jt("WebGLRenderer: Unsupported uniform value type.",M);if(y===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function m(M){let y=M.target;y.removeEventListener("dispose",m),t.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function f(){for(let M in s)t.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:f}}var Vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function Xx(){if(Ln===null)Ln=new bo(Vx,16,16,Di,Pn),Ln.name="DFG_LUT",Ln.minFilter=ln,Ln.magFilter=ln,Ln.wrapS=no,Ln.wrapT=no,Ln.generateMipmaps=!1,Ln.needsUpdate=!0;return Ln}class vc{constructor(t={}){let{canvas:e=Fu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let g=d,x=new Set([ja,Ka,Ja]),m=new Set([xn,li,$s,Pi,Ya,Za]),f=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},_=null,w=null,E=[],b=[],S=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1,C=null,I=null,D=null,L=null;this._outputColorSpace=Ys;let N=0,B=0,k=null,Z=-1,G=null,q=new ve,dt=new ve,ut=null,j=new Ot(0),Q=0,{width:at,height:yt}=e,mt=1,rt=null,At=null,Ht=new ve(0,0,at,yt),Ut=new ve(0,0,at,yt),Zt=!1,it=new Ai,ft=new xo,pt=!1,lt=!1,U=new de,et=new z,Y=new ve,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Kt(){return k===null?mt:1}let O=n;function pe(A,H){return e.getContext(A,H)}let Ct,Yt,gt,re,Wt,Vt,Ce,P,T,W,ct,st,_t,wt,K,nt,St,Xt,F,tt,ot,bt,It;try{let A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Gh}`);if(e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",ne,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),O===null){if(O=pe("webgl2",A),O===null)if(pe("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(A){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Jt("WebGLRenderer: "+A.message),A}function Dt(){if(Ct=new nb(O),Ct.init(),ot=new kx(O,Ct),Yt=new Xg(O,Ct,t,ot),gt=new Fx(O,Ct),Yt.reversedDepthBuffer&&u)gt.buffers.depth.setReversed(!0);I=O.createFramebuffer(),D=O.createFramebuffer(),L=O.createFramebuffer(),re=new rb(O),Wt=new Mx,Vt=new Ox(O,Ct,gt,Wt,Yt,ot,re),Ce=new eb(v),P=new s0(O),bt=new Wg(O,P),T=new ib(O,P,re,bt),W=new ab(O,T,P,bt,re),Xt=new ob(O,Yt,Vt),K=new qg(Wt),ct=new vx(v,Ce,Ct,Yt,bt,K),st=new Gx(v,Wt),_t=new wx,wt=new Ix(Ct),St=new Gg(v,Ce,gt,W,p,a),nt=new Ux(v,W,Yt),It=new Wx(O,re,Yt,gt),F=new Vg(O,Ct,re),tt=new sb(O,Ct,re),re.programs=ct.programs,v.capabilities=Yt,v.extensions=Ct,v.properties=Wt,v.renderLists=_t,v.shadowMap=nt,v.state=gt,v.info=re}if(g!==xn)S=new cb(g,e.width,e.height,o,i,s);let Ft=new Fd(v,O);this.xr=Ft,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Ct.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=Ct.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){if(A===void 0||A===mt)return;mt=A,this.setSize(at,yt,!1)},this.getSize=function(A){return A.set(at,yt)},this.setSize=function(A,H,J=!0){if(Ft.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(at=A,yt=H,e.width=Math.floor(A*mt),e.height=Math.floor(H*mt),J===!0)e.style.width=A+"px",e.style.height=H+"px";if(S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(at*mt,yt*mt).floor()},this.setDrawingBufferSize=function(A,H,J){if(at=A,yt=H,mt=J,e.width=Math.floor(A*J),e.height=Math.floor(H*J),S!==null)S.setSize(e.width,e.height);this.setViewport(0,0,A,H)},this.setEffects=function(A){if(g===xn){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}S.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,H,J,V){if(A.isVector4)Ht.set(A.x,A.y,A.z,A.w);else Ht.set(A,H,J,V);gt.viewport(q.copy(Ht).multiplyScalar(Kt()).round())},this.getScissor=function(A){return A.copy(Ut)},this.setScissor=function(A,H,J,V){if(A.isVector4)Ut.set(A.x,A.y,A.z,A.w);else Ut.set(A,H,J,V);gt.scissor(dt.copy(Ut).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(A){gt.setScissorTest(Zt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){At=A},this.getClearColor=function(A){return A.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor(...arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,J=!0){let V=0;if(A){let X=!1;if(k!==null){let Et=k.texture.format;X=x.has(Et)}if(X){let Et=k.texture.type,kt=m.has(Et),Tt=St.getClearColor(),Nt=St.getClearAlpha(),{r:qt,g:Qt,b:ce}=Tt;if(kt)f[0]=qt,f[1]=Qt,f[2]=ce,f[3]=Nt,O.clearBufferuiv(O.COLOR,0,f);else M[0]=qt,M[1]=Qt,M[2]=ce,M[3]=Nt,O.clearBufferiv(O.COLOR,0,M)}else V|=O.COLOR_BUFFER_BIT}if(H)V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){if(e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",ne,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),S!==null)S.dispose();St.dispose(),_t.dispose(),wt.dispose(),Vt.dispose(),Wt.dispose(),Ce.dispose(),W.dispose(),T.dispose(),bt.dispose(),It.dispose(),ct.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",jc),Ft.removeEventListener("sessionend",Qc),xi.stop()};function Mt(A){A.preventDefault(),Bl("WebGLRenderer: Context Lost."),R=!0}function ne(){Bl("WebGLRenderer: Context Restored."),R=!1;let A=re.autoReset,H=nt.enabled,J=nt.autoUpdate,V=nt.needsUpdate,X=nt.type;Dt(),re.autoReset=A,nt.enabled=H,nt.autoUpdate=J,nt.needsUpdate=V,nt.type=X}function Gt(A){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pt(A){let H=A.target;H.removeEventListener("dispose",Pt),oe(H)}function oe(A){Te(A),Wt.remove(A)}function Te(A){let H=Wt.get(A).programs;if(H!==void 0){if(H.forEach(function(J){ct.releaseProgram(J)}),A.isShaderMaterial||A.isNodeMaterial)ct.releaseShaderCache(A)}}this.renderBufferDirect=function(A,H,J,V,X,Et){if(H===null)H=ht;let kt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Tt=Wf(A,H,J,V,X);gt.setMaterial(V,kt);let Nt=J.index,qt=1;if(V.wireframe===!0){if(Nt=T.getWireframeAttribute(J),Nt===void 0)return;qt=2}let Qt=J.drawRange,ce=J.attributes.position,zt=Qt.start*qt,ae=(Qt.start+Qt.count)*qt;if(Et!==null)zt=Math.max(zt,Et.start*qt),ae=Math.min(ae,(Et.start+Et.count)*qt);if(Nt!==null)zt=Math.max(zt,0),ae=Math.min(ae,Nt.count);else if(ce!==void 0&&ce!==null)zt=Math.max(zt,0),ae=Math.min(ae,ce.count);let we=ae-zt;if(we<0||we===1/0)return;bt.setup(X,V,Tt,J,Nt);let ye,ge=F;if(Nt!==null)ye=P.get(Nt),ge=tt,ge.setIndex(ye);if(X.isMesh)if(V.wireframe===!0)gt.setLineWidth(V.wireframeLinewidth*Kt()),ge.setMode(O.LINES);else ge.setMode(O.TRIANGLES);else if(X.isLine){let He=V.linewidth;if(He===void 0)He=1;if(gt.setLineWidth(He*Kt()),X.isLineSegments)ge.setMode(O.LINES);else if(X.isLineLoop)ge.setMode(O.LINE_LOOP);else ge.setMode(O.LINE_STRIP)}else if(X.isPoints)ge.setMode(O.POINTS);else if(X.isSprite)ge.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(!Ct.get("WEBGL_multi_draw")){let{_multiDrawStarts:He,_multiDrawCounts:Bt,_multiDrawCount:Ye}=X,fe=Nt?P.get(Nt).bytesPerElement:1,yi=Wt.get(V).currentProgram.getUniforms();for(let Ge=0;Ge<Ye;Ge++)yi.setValue(O,"_gl_DrawID",Ge),ge.render(He[Ge]/fe,Bt[Ge])}else ge.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)ge.renderInstances(zt,we,X.count);else if(J.isInstancedBufferGeometry){let He=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Bt=Math.min(J.instanceCount,He);ge.renderInstances(zt,we,Bt)}else ge.render(zt,we)};function on(A,H,J,V){if(C!==null&&A.isNodeMaterial)C.setObject(V,A);if(pt===!0)K.setState(A,J,!1);if(A.transparent===!0&&A.side===Rn&&A.forceSinglePass===!1)A.side=je,A.needsUpdate=!0,As(A,H,V),A.side=ds,A.needsUpdate=!0,As(A,H,V),A.side=Rn;else As(A,H,V)}this.compile=function(A,H,J=null){if(J===null)J=A;if(C!==null)C.renderStart(A,H,J);if(w=wt.get(J),w.init(H),b.push(w),J.traverseVisible(function(X){if(X.isLight&&X.layers.test(H.layers)){if(w.pushLight(X),X.castShadow)w.pushShadow(X)}}),A!==J)A.traverseVisible(function(X){if(X.isLight&&X.layers.test(H.layers)){if(w.pushLight(X),X.castShadow)w.pushShadow(X)}});if(w.setupLights(),C!==null)C.updateLights(w.state.lightsArray);if(lt=this.localClippingEnabled,pt=K.init(this.clippingPlanes,lt),pt===!0)K.setGlobalState(this.clippingPlanes,H);if(C!==null)nt.render(w.state.shadowsArray,J,H);let V=new Set;if(A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Et=X.material;if(Et)if(Array.isArray(Et))for(let kt=0;kt<Et.length;kt++){let Tt=Et[kt];on(Tt,J,H,X),V.add(Tt)}else on(Et,J,H,X),V.add(Et)}),w=b.pop(),C!==null)C.renderEnd();return V},this.compileAsync=function(A,H,J=null){let V=this.compile(A,H,J);return new Promise((X)=>{function Et(){if(V.forEach(function(kt){let Nt=Wt.get(kt).currentProgram;if(Nt===void 0||Nt.isReady())V.delete(kt)}),V.size===0){X(A);return}setTimeout(Et,10)}if(Ct.get("KHR_parallel_shader_compile")!==null)Et();else setTimeout(Et,10)})};let ia=null;function Hf(A){if(ia)ia(A)}function jc(){xi.stop()}function Qc(){xi.start()}let xi=new yd;if(xi.setAnimationLoop(Hf),typeof self<"u")xi.setContext(self);this.setAnimationLoop=function(A){ia=A,Ft.setAnimationLoop(A),A===null?xi.stop():xi.start()},Ft.addEventListener("sessionstart",jc),Ft.addEventListener("sessionend",Qc),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C!==null)C.renderStart(A,H);let J=Ft.enabled===!0&&Ft.isPresenting===!0,V=S!==null&&(k===null||J)&&S.begin(v,k);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();if(Ft.enabled===!0&&Ft.isPresenting===!0&&(S===null||S.isCompositing()===!1)){if(Ft.cameraAutoUpdate===!0)Ft.updateCamera(H);H=Ft.getCamera()}if(A.isScene===!0)A.onBeforeRender(v,A,H,k);if(w=wt.get(A,b.length),w.init(H),w.state.textureUnits=Vt.getTextureUnits(),b.push(w),U.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera)ft.setFromArrayCamera(H);else it.setFromProjectionMatrix(U,kl,H.reversedDepth);if(lt=this.localClippingEnabled,pt=K.init(this.clippingPlanes,lt),_=_t.get(A,E.length),_.init(),E.push(_),this.info.render.frame++,Ft.enabled===!0&&Ft.isPresenting===!0){let kt=v.xr.getDepthSensingMesh();if(kt!==null)sa(kt,H,-1/0,v.sortObjects)}if(sa(A,H,0,v.sortObjects),_.finish(),C!==null)C.updateLights(w.state.lightsArray);if(v.sortObjects===!0)_.sort(rt,At);if(Rt=Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1,Rt)St.addToRenderList(_,A);if(this.info.autoReset===!0)this.info.reset();if(pt===!0)K.beginShadows();let X=w.state.shadowsArray;if(nt.render(X,A,H),pt===!0)K.endShadows();if((V&&S.hasRenderPass())===!1){let kt=_.opaque,Tt=_.transmissive;if(w.setupLights(),H.isArrayCamera){let Nt=H.cameras;if(Tt.length>0)for(let qt=0,Qt=Nt.length;qt<Qt;qt++){let ce=Nt[qt];eh(kt,Tt,A,ce)}if(Rt)St.render(A);for(let qt=0,Qt=Nt.length;qt<Qt;qt++){let ce=Nt[qt];th(_,A,ce,ce.viewport)}}else{if(Tt.length>0)eh(kt,Tt,A,H);if(Rt)St.render(A);th(_,A,H)}}if(k!==null&&B===0)Vt.updateMultisampleRenderTarget(k),Vt.updateRenderTargetMipmap(k);if(V)S.end(v);if(A.isScene===!0)A.onAfterRender(v,A,H);if(bt.resetDefaultState(),Z=-1,G=null,b.pop(),b.length>0){if(w=b[b.length-1],Vt.setTextureUnits(w.state.textureUnits),pt===!0)K.setGlobalState(v.clippingPlanes,w.state.camera)}else w=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null;if(C!==null)C.renderEnd()};function sa(A,H,J,V){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(H)}else if(A.isLight){if(w.pushLight(A),A.castShadow)w.pushShadow(A)}else if(A.isSprite){let kt=H.isArrayCamera?ft:it;if(!A.frustumCulled||A.intersectsFrustum(kt)){if(V)Y.setFromMatrixPosition(A.matrixWorld).applyMatrix4(U);let Tt=W.update(A),Nt=A.material;if(Nt.visible)_.push(A,Tt,Nt,J,Y.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let kt=H.isArrayCamera?ft:it;if(!A.frustumCulled||A.intersectsFrustum(kt)){let Tt=W.update(A),Nt=A.material;if(V){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();Y.copy(A.boundingSphere.center)}else{if(Tt.boundingSphere===null)Tt.computeBoundingSphere();Y.copy(Tt.boundingSphere.center)}Y.applyMatrix4(A.matrixWorld).applyMatrix4(U)}if(Array.isArray(Nt)){let qt=Tt.groups;for(let Qt=0,ce=qt.length;Qt<ce;Qt++){let zt=qt[Qt],ae=Nt[zt.materialIndex];if(ae&&ae.visible)_.push(A,Tt,ae,J,Y.z,zt,H)}}else if(Nt.visible)_.push(A,Tt,Nt,J,Y.z,null,H)}}}let Et=A.children;for(let kt=0,Tt=Et.length;kt<Tt;kt++)sa(Et[kt],H,J,V)}function th(A,H,J,V){let{opaque:X,transmissive:Et,transparent:kt}=A;if(w.setupLightsView(J),pt===!0)K.setGlobalState(v.clippingPlanes,J);if(V)gt.viewport(q.copy(V));if(X.length>0)Sr(X,H,J);if(Et.length>0)Sr(Et,H,J);if(kt.length>0)Sr(kt,H,J);gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function eh(A,H,J,V){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let zt=Ct.has("EXT_color_buffer_half_float")||Ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new cn(1,1,{generateMipmaps:!0,type:zt?Pn:xn,minFilter:ps,samples:Math.max(4,Yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Et=w.state.transmissionRenderTarget[V.id],kt=V.viewport||q;Et.setSize(kt.z*v.transmissionResolutionScale,kt.w*v.transmissionResolutionScale);let Tt=v.getRenderTarget(),Nt=v.getActiveCubeFace(),qt=v.getActiveMipmapLevel();if(v.setRenderTarget(Et),v.getClearColor(j),Q=v.getClearAlpha(),Q<1)v.setClearColor(16777215,.5);if(v.clear(),Rt)St.render(J);let Qt=v.toneMapping;v.toneMapping=Cn;let ce=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(w.setupLightsView(V),pt===!0)K.setGlobalState(v.clippingPlanes,V);if(Sr(A,J,V),Vt.updateMultisampleRenderTarget(Et),Vt.updateRenderTargetMipmap(Et),Ct.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let ae=0,we=H.length;ae<we;ae++){let ye=H[ae],{object:ge,geometry:He,material:Bt,group:Ye}=ye;if(Bt.side===Rn&&ge.layers.test(V.layers)){let fe=Bt.side;Bt.side=je,Bt.needsUpdate=!0,nh(ge,J,V,He,Bt,Ye),Bt.side=fe,Bt.needsUpdate=!0,zt=!0}}if(zt===!0)Vt.updateMultisampleRenderTarget(Et),Vt.updateRenderTargetMipmap(Et)}if(v.setRenderTarget(Tt,Nt,qt),v.setClearColor(j,Q),ce!==void 0)V.viewport=ce;v.toneMapping=Qt}function Sr(A,H,J){let V=H.isScene===!0?H.overrideMaterial:null;for(let X=0,Et=A.length;X<Et;X++){let kt=A[X],{object:Tt,geometry:Nt,group:qt}=kt,Qt=kt.material;if(Qt.allowOverride===!0&&V!==null)Qt=V;if(Tt.layers.test(J.layers))nh(Tt,H,J,Nt,Qt,qt)}}function nh(A,H,J,V,X,Et){if(C!==null&&X.isNodeMaterial)C.setObject(A,X);if(A.onBeforeRender(v,H,J,V,X,Et),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,H,J,V,A,Et),X.transparent===!0&&X.side===Rn&&X.forceSinglePass===!1)X.side=je,X.needsUpdate=!0,v.renderBufferDirect(J,H,V,X,A,Et),X.side=ds,X.needsUpdate=!0,v.renderBufferDirect(J,H,V,X,A,Et),X.side=Rn;else v.renderBufferDirect(J,H,V,X,A,Et);A.onAfterRender(v,H,J,V,X,Et)}function ih(A){let H=0;for(let J of A)if(J.texture!==null)H++;return H}function As(A,H,J){if(H.isScene!==!0)H=ht;let V=Wt.get(A),X=w.state.lights,Et=w.state.shadowsArray,kt=X.state.version,Tt=ct.getParameters(A,X.state,Et,H,J,w.state.lightProbeGridArray),Nt=ct.getProgramCacheKey(Tt),qt=V.programs;V.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,V.fog=H.fog;let Qt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(V.envMap=Ce.get(A.envMap||V.environment,Qt),V.envMapRotation=V.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,qt===void 0)A.addEventListener("dispose",Pt),qt=new Map,V.programs=qt,V.programVariants=new Map;let ce=qt.get(Nt);if(ce!==void 0){if(V.currentProgram===ce&&V.lightsStateVersion===kt)return rh(A,Tt),ce}else{if(Tt.uniforms=ct.getUniforms(A),C!==null&&A.isNodeMaterial)C.build(A,J,Tt);A.onBeforeCompile(Tt,v),ce=ct.acquireProgram(Tt,Nt),qt.set(Nt,ce),V.uniforms=Tt.uniforms}let zt=V.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)zt.clippingPlanes=K.uniform;if(rh(A,Tt),V.needsLights=Xf(A),V.lightsStateVersion=kt,V.needsLights)zt.ambientLightColor.value=X.state.ambient,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix;return V.numLightProbeGrids=ih(w.state.lightProbeGridArray),V.currentProgram=ce,V.uniformsList=null,ce}function Gf(A,H,J,V,X){let Et=Wt.get(A),kt=Et.currentProgram.id+","+V+","+X,Tt=Et.programVariants.get(kt);if(Tt===void 0)Tt=As(A,H,J),Et.programVariants.set(kt,Tt);else Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=V,Et.toneMapping=X;return Tt}function sh(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=hr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function rh(A,H){let J=Wt.get(A);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Wf(A,H,J,V,X){if(H.isScene!==!0)H=ht;Vt.resetTextureUnits();let Et=H.fog,kt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?H.environment:null,Tt=k===null?v.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:he.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,qt=Ce.get(V.envMap||kt,Nt),Qt=V.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ce=!!J.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!J.morphAttributes.position,ae=!!J.morphAttributes.normal,we=!!J.morphAttributes.color,ye=Cn;if(V.toneMapped){if(k===null||k.isXRRenderTarget===!0)ye=v.toneMapping}let ge=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,He=ge!==void 0?ge.length:0,Bt=Wt.get(V),Ye=w.state.lights;if(pt===!0){if(lt===!0||A!==G){let _e=A===G&&V.id===Z;K.setState(V,A,_e)}}let fe=!1,yi=!1;if(V.version===Bt.__version){if(Bt.needsLights&&Bt.lightsStateVersion!==Ye.state.version)fe=!0;else if(X.isBatchedMesh&&Bt.batching===!1)fe=!0;else if(!X.isBatchedMesh&&Bt.batching===!0)fe=!0;else if(X.isBatchedMesh&&Bt.batchingColor===!0&&X._colorsTexture===null)fe=!0;else if(X.isBatchedMesh&&Bt.batchingColor===!1&&X._colorsTexture!==null)fe=!0;else if(X.isInstancedMesh&&Bt.instancing===!1)fe=!0;else if(!X.isInstancedMesh&&Bt.instancing===!0)fe=!0;else if(X.isSkinnedMesh&&Bt.skinning===!1)fe=!0;else if(!X.isSkinnedMesh&&Bt.skinning===!0)fe=!0;else if(X.isInstancedMesh&&Bt.instancingColor===!0&&X.instanceColor===null)fe=!0;else if(X.isInstancedMesh&&Bt.instancingColor===!1&&X.instanceColor!==null)fe=!0;else if(X.isInstancedMesh&&Bt.instancingMorph===!0&&X.morphTexture===null)fe=!0;else if(X.isInstancedMesh&&Bt.instancingMorph===!1&&X.morphTexture!==null)fe=!0;else if(Bt.envMap!==qt)fe=!0;else if(V.fog===!0&&Bt.fog!==Et)fe=!0;else if(Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==K.numPlanes||Bt.numIntersection!==K.numIntersection))fe=!0;else if(Bt.vertexAlphas!==Qt)fe=!0;else if(Bt.vertexTangents!==ce)fe=!0;else if(Bt.morphTargets!==zt)fe=!0;else if(Bt.morphNormals!==ae)fe=!0;else if(Bt.morphColors!==we)fe=!0;else if(Bt.morphTargetsCount!==He)fe=!0;else if(Bt.numLightProbeGrids!==ih(w.state.lightProbeGridArray))fe=!0;else if(Bt.outputColorSpace!==Tt||Bt.toneMapping!==ye)yi=!0}else fe=!0,Bt.__version=V.version;let Ge=Bt.currentProgram;if(fe===!0||yi===!0){if(Ge=yi===!0?Gf(V,H,X,Tt,ye):As(V,H,X),C&&V.isNodeMaterial)C.onUpdateProgram(V,Ge,Bt)}let wr=!1,ei=!1,_i=!1,ue=Ge.getUniforms(),Ne=Bt.uniforms;if(gt.useProgram(Ge.program))wr=!0,ei=!0,_i=!0;if(V.id!==Z)Z=V.id,ei=!0;if(wr||G!==A){if(gt.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();ue.setValue(O,"projectionMatrix",A.projectionMatrix),ue.setValue(O,"viewMatrix",A.matrixWorldInverse);let Ie=ue.map.cameraPosition;if(Ie!==void 0)Ie.setValue(O,et.setFromMatrixPosition(A.matrixWorld));if(Yt.logarithmicDepthBuffer)ue.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)ue.setValue(O,"isOrthographic",A.isOrthographicCamera===!0);if(G!==A)G=A,ei=!0,_i=!0}if(Bt.needsLights){if(Ye.state.sunShadowMap.length>0)ue.setValue(O,"sunShadowMap",Ye.state.sunShadowMap,Vt);if(Ye.state.directionalShadowMap.length>0)ue.setValue(O,"directionalShadowMap",Ye.state.directionalShadowMap,Vt);if(Ye.state.spotShadowMap.length>0)ue.setValue(O,"spotShadowMap",Ye.state.spotShadowMap,Vt);if(Ye.state.pointShadowMap.length>0)ue.setValue(O,"pointShadowMap",Ye.state.pointShadowMap,Vt)}if(X.isSkinnedMesh){ue.setOptional(O,X,"bindMatrix"),ue.setOptional(O,X,"bindMatrixInverse");let _e=X.skeleton;if(_e){if(_e.boneTexture===null)_e.computeBoneTexture();ue.setValue(O,"boneTexture",_e.boneTexture,Vt)}}if(X.isBatchedMesh){if(ue.setOptional(O,X,"batchingTexture"),ue.setValue(O,"batchingTexture",X._matricesTexture,Vt),ue.setOptional(O,X,"batchingIdTexture"),ue.setValue(O,"batchingIdTexture",X._indirectTexture,Vt),ue.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null)ue.setValue(O,"batchingColorTexture",X._colorsTexture,Vt)}let fn=J.morphAttributes;if(fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)Xt.update(X,J,Ge);if(ei||Bt.receiveShadow!==X.receiveShadow)Bt.receiveShadow=X.receiveShadow,ue.setValue(O,"receiveShadow",X.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&H.environment!==null)Ne.envMapIntensity.value=H.environmentIntensity;if(Ne.dfgLUT!==void 0)Ne.dfgLUT.value=Xx();if(ei){if(ue.setValue(O,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights)Vf(Ne,_i);if(Et&&V.fog===!0)st.refreshFogUniforms(Ne,Et);if(st.refreshMaterialUniforms(Ne,V,mt,yt,w.state.transmissionRenderTarget[A.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let _e=y,Ie=0;for(let Mn of w.state.lightProbeGridArray){if(Mn.texture===null)continue;_e.textures[Ie]=Mn.texture,_e.min[Ie]=Mn.boundingBox.min,_e.max[Ie]=Mn.boundingBox.max,_e.resolution[Ie]=Mn.resolution,_e.intensity[Ie]=Mn.intensity,Ie++}for(let Mn in _e)_e[Mn].length=Ie;Ne.probesSH.value=_e.textures,Ne.probesMin.value=_e.min,Ne.probesMax.value=_e.max,Ne.probesResolution.value=_e.resolution,Ne.probesIntensity.value=_e.intensity}hr.upload(O,sh(Bt),Ne,Vt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)hr.upload(O,sh(Bt),Ne,Vt),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)ue.setValue(O,"center",X.center);if(ue.setValue(O,"modelViewMatrix",X.modelViewMatrix),ue.setValue(O,"normalMatrix",X.normalMatrix),ue.setValue(O,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let _e=V.uniformsGroups;for(let Ie=0,Mn=_e.length;Ie<Mn;Ie++){let ah=_e[Ie];It.update(ah,Ge),It.bind(ah,Ge)}}return Ge}function Vf(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Xf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,H,J){let V=Wt.get(A);if(V.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;Wt.get(A.texture).__webglTexture=H,Wt.get(A.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:J,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let J=Wt.get(A);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,J=0){k=A,N=H,B=J;let V=null,X=!1,Et=!1;if(A){let Tt=Wt.get(A);if(Tt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,Tt.__webglFramebuffer),q.copy(A.viewport),dt.copy(A.scissor),ut=A.scissorTest,gt.viewport(q),gt.scissor(dt),gt.setScissorTest(ut),Z=-1;return}else if(Tt.__webglFramebuffer===void 0)Vt.setupRenderTarget(A);else if(Tt.__hasExternalTextures)Vt.rebindTextures(A,Wt.get(A.texture).__webglTexture,Wt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Qt=A.depthTexture;if(Tt.__boundDepthTexture!==Qt){if(Qt!==null&&Wt.has(Qt)&&(A.width!==Qt.image.width||A.height!==Qt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(A)}}let Nt=A.texture;if(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)Et=!0;let qt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(qt[H]))V=qt[H][J];else V=qt[H];X=!0}else if(A.samples>0&&Vt.useMultisampledRTT(A)===!1)V=Wt.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(qt))V=qt[J];else V=qt;q.copy(A.viewport),dt.copy(A.scissor),ut=A.scissorTest}else q.copy(Ht).multiplyScalar(mt).round(),dt.copy(Ut).multiplyScalar(mt).round(),ut=Zt;if(J!==0)V=I;if(gt.bindFramebuffer(O.FRAMEBUFFER,V))gt.drawBuffers(A,V);if(gt.viewport(q),gt.scissor(dt),gt.setScissorTest(ut),X){let Tt=Wt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Tt.__webglTexture,J)}else if(Et){let Tt=H;for(let Nt=0;Nt<A.textures.length;Nt++){let qt=Wt.get(A.textures[Nt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Nt,qt.__webglTexture,J,Tt)}}else if(A!==null&&J!==0){let Tt=Wt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Tt.__webglTexture,J)}Z=-1};function oh(A){let H=Wt.get(A);if(H.__readFormat!==A.format||H.__readType!==A.type)H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Yt.textureFormatReadable(A.format),H.__typeReadable=Yt.textureTypeReadable(A.type);return H}if(this.readRenderTargetPixels=function(A,H,J,V,X,Et,kt,Tt=0){if(!(A&&A.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0)Nt=Nt[kt];if(Array.isArray(Nt))Nt=Nt[0];if(Nt){let qt=gt.getBoundFramebuffer(O.READ_FRAMEBUFFER);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);try{let Qt=A.textures[Tt],{format:ce,type:zt}=Qt;if(A.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let ae=oh(Qt);if(ae.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(H>=0&&H<=A.width-V&&(J>=0&&J<=A.height-X))O.readPixels(H,J,V,X,ot.convert(ce),ot.convert(zt),Et)}finally{gt.bindFramebuffer(O.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,H,J,V,X,Et,kt,Tt=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&kt!==void 0)Nt=Nt[kt];if(Array.isArray(Nt))Nt=Nt[0];if(Nt)if(H>=0&&H<=A.width-V&&(J>=0&&J<=A.height-X)){let qt=gt.getBoundFramebuffer(O.READ_FRAMEBUFFER);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Nt);let Qt=A.textures[Tt],{format:ce,type:zt}=Qt;if(A.textures.length>1)O.readBuffer(O.COLOR_ATTACHMENT0+Tt);let ae=oh(Qt);if(ae.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.bufferData(O.PIXEL_PACK_BUFFER,Et.byteLength,O.STREAM_READ),O.readPixels(H,J,V,X,ot.convert(ce),ot.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(O.READ_FRAMEBUFFER,qt);let ye=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ku(O,ye,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,we),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Et),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(we),O.deleteSync(ye),Et}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,J=0){let V=Math.pow(2,-J),X=Math.floor(A.image.width*V),Et=Math.floor(A.image.height*V),kt=H!==null?H.x:0,Tt=H!==null?H.y:0;Vt.setTexture2D(A,0),gt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,kt,Tt,X,Et),gt.unbindTexture()},this.copyTextureToTexture=function(A,H,J=null,V=null,X=0,Et=0){let kt,Tt,Nt,qt,Qt,ce,zt,ae,we,ye=A.isCompressedTexture?A.mipmaps[Et]:A.image;if(J!==null)kt=J.max.x-J.min.x,Tt=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,qt=J.min.x,Qt=J.min.y,ce=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-X);if(kt=Math.floor(A.width*ue),Tt=Math.floor(A.height*ue),A.isDataArrayTexture)Nt=ye.depth;else if(A.isData3DTexture)Nt=Math.floor(ye.depth*ue);else Nt=1;qt=0,Qt=0,ce=0}if(V!==null)zt=V.x,ae=V.y,we=V.z;else zt=0,ae=0,we=0;let ge=ot.convert(H.format),He=ot.convert(H.type),Bt;if(H.isData3DTexture)Vt.setTexture3D(H,0),Bt=O.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)Vt.setTexture2DArray(H,0),Bt=O.TEXTURE_2D_ARRAY;else Vt.setTexture2D(H,0),Bt=O.TEXTURE_2D;gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Ye=gt.getParameter(O.UNPACK_ROW_LENGTH),fe=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),yi=gt.getParameter(O.UNPACK_SKIP_PIXELS),Ge=gt.getParameter(O.UNPACK_SKIP_ROWS),wr=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,ye.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ye.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,qt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Qt),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,ce);let ei=A.isDataArrayTexture||A.isData3DTexture,_i=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let ue=Wt.get(A),Ne=Wt.get(H),fn=Wt.get(ue.__renderTarget),_e=Wt.get(Ne.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,fn.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Ie=0;Ie<Nt;Ie++){if(ei)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(A).__webglTexture,X,ce+Ie),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,Et,we+Ie);O.blitFramebuffer(qt,Qt,qt+kt,Qt+Tt,zt,ae,zt+kt,ae+Tt,O.DEPTH_BUFFER_BIT,O.NEAREST)}gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||A.isRenderTargetTexture||Wt.has(A)){let ue=Wt.get(A),Ne=Wt.get(H);gt.bindFramebuffer(O.READ_FRAMEBUFFER,D),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,L);for(let fn=0;fn<Nt;fn++){if(ei)O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ue.__webglTexture,X,ce+fn);else O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ue.__webglTexture,X);if(_i)O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ne.__webglTexture,Et,we+fn);else O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ne.__webglTexture,Et);if(X!==0)O.blitFramebuffer(qt,Qt,qt+kt,Qt+Tt,zt,ae,zt+kt,ae+Tt,O.COLOR_BUFFER_BIT,O.NEAREST);else if(_i)O.copyTexSubImage3D(Bt,Et,zt,ae,we+fn,qt,Qt,kt,Tt);else O.copyTexSubImage2D(Bt,Et,zt,ae,qt,Qt,kt,Tt)}gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(_i)if(A.isDataTexture||A.isData3DTexture)O.texSubImage3D(Bt,Et,zt,ae,we,kt,Tt,Nt,ge,He,ye.data);else if(H.isCompressedArrayTexture)O.compressedTexSubImage3D(Bt,Et,zt,ae,we,ye.width,ye.height,Nt,ge,ye.data);else O.texSubImage3D(Bt,Et,zt,ae,we,kt,Tt,Nt,ge,He,ye);else if(A.isDataTexture)O.texSubImage2D(O.TEXTURE_2D,Et,zt,ae,kt,Tt,ge,He,ye.data);else if(A.isCompressedTexture)O.compressedTexSubImage2D(O.TEXTURE_2D,Et,zt,ae,ye.width,ye.height,ge,ye.data);else O.texSubImage2D(O.TEXTURE_2D,Et,zt,ae,kt,Tt,ge,He,ye);if(gt.pixelStorei(O.UNPACK_ROW_LENGTH,Ye),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,fe),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,yi),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Ge),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,wr),Et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0)O.generateMipmap(Bt);gt.unbindTexture()},this.initRenderTarget=function(A){if(Wt.get(A).__webglFramebuffer===void 0)Vt.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Vt.setTextureCube(A,0);else if(A.isData3DTexture)Vt.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Vt.setTexture2DArray(A,0);else Vt.setTexture2D(A,0);gt.unbindTexture()},this.resetState=function(){N=0,B=0,k=null,gt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kl}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}function Bd(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return{n:new DataView(e.buffer,e.byteOffset).getUint32(0),d:e.subarray(4)}}var kd=(t)=>typeof t==="object"&&t!==null;function Mc(t,e){if(e===void 0)return t;if(!kd(e)||Array.isArray(e)||!kd(t))return e;let n=Array.isArray(t)?[...t]:{...t};for(let[i,s]of Object.entries(e))if(s===null)delete n[i];else n[i]=Mc(n[i],s);return n}class Ho{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(t){this.tickMs=t}push(t,e,n){if(this.queue.push({n:t,s:e}),this.late.push(n-t*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(t,e){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,e(this.b.s,this.b.n)},i=t-this.base-this.delay,s=Math.max(0,t-this.before);if(this.before=t,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,o=this.b,a=(o.n+.15)*this.tickMs;if(this.head>a)this.head=a;return o.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(o.n-r.n)):1}}var zd=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
* { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
[hidden] { display: none !important; }
html, body { margin: 0; height: 100%; overflow: hidden; background: var(--back); color: var(--ink); font: 16px/1.4 system-ui, sans-serif; user-select: none; -webkit-user-select: none; }
#view { position: fixed; inset: 0; width: 100%; height: 100%; }
#ui { position: fixed; inset: 0; overflow: auto; display: grid; place-items: safe center; padding: max(14px, env(safe-area-inset-top)) max(26px, env(safe-area-inset-right)) max(14px, env(safe-area-inset-bottom)) max(26px, env(safe-area-inset-left)); }
.playing #ui { pointer-events: none; }
.playing #ui > * { pointer-events: auto; }
h1, h2, .go, legend { font-family: var(--title); font-weight: 400; margin: 0; }
h1 { font-size: clamp(28px, 6vw, 46px); line-height: 1; color: var(--accent); }
h2 { font-size: 19px; }
button, input { font: inherit; color: inherit; }
button { min-height: 40px; padding: 6px 13px; border: 0; border-radius: var(--round); background: var(--btn); font-weight: 650; cursor: pointer; touch-action: manipulation; }
button:active { translate: 0 2px; }
button:focus-visible, a:focus-visible, input:focus-visible, summary:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.go { background: var(--accent); color: var(--on-accent); font-size: 23px; min-height: 54px; padding: 8px 30px; }
input { display: block; width: 100%; height: 48px; padding: 0 14px; margin-top: 4px; font-size: 18px; border: 2px solid var(--btn); border-radius: var(--round); background: var(--back); user-select: text; -webkit-user-select: text; }
a { color: var(--accent); }
ul, ol { list-style: none; margin: 0; padding: 0; }
p { margin: 0; }
.card { width: min(100%, 420px); display: grid; gap: 16px; padding: 22px; background: var(--card); border-radius: calc(var(--round) * 2); }
.door form { display: grid; grid-template-columns: 1fr auto; align-items: end; gap: 10px; }
.door form button { height: 48px; }
.lobby { width: min(100%, 1060px); }
.lobby header { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: end; gap: 6px 20px; }
.cols { display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr) auto; gap: 24px; align-items: start; }
.seats { display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px; }
.seats ul { display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; }
.seats li, .result li { display: flex; align-items: center; gap: 9px; min-height: 48px; padding: 4px 5px 4px 12px; border-radius: var(--round); background: var(--row); }
.seats li.me { box-shadow: inset 0 0 0 2px var(--accent); }
.seats li.off { opacity: .5; }
.seats li button { min-width: 40px; padding: 4px 9px; }
.who { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 650; }
.dot, .seats li button.dot { flex: none; width: 20px; height: 20px; min-width: 20px; min-height: 20px; padding: 0; border-radius: 50%; position: relative; }
.seats li button.dot { width: 28px; height: 28px; box-shadow: 0 0 0 3px var(--card), 0 0 0 5px var(--accent); margin: 0 4px 0 -2px; }
.seats li button.dot::after { content: ""; position: absolute; inset: -9px; }
.teams { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; align-items: start; }
.team { display: grid; grid-template-columns: minmax(0, 1fr); gap: 8px; min-width: 0; }
.team h2 { color: var(--team); border-bottom: 3px solid var(--team); padding-bottom: 5px; }
.add { width: 100%; background: transparent; box-shadow: inset 0 0 0 2px var(--btn); }
.add.mine { background: var(--team); color: #14141a; box-shadow: none; }
.hint, small { color: var(--soft); font-size: 14px; }
.opts { display: grid; gap: 14px; }
fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
legend { padding: 0; margin-bottom: 6px; font-size: 17px; }
.pick { display: flex; flex-wrap: wrap; gap: 7px; }
.pick button[aria-pressed=true] { background: var(--accent); color: var(--on-accent); }
.pick button:disabled { cursor: default; }
.pick button:disabled[aria-pressed=false] { opacity: .5; }
.slide { flex: 1; display: grid; gap: 4px; } .slide output { font-weight: 700; } .slide input { width: 100%; height: 40px; margin: 0; accent-color: var(--accent); }
.pick.maps { display: grid; grid-template-columns: repeat(3, 1fr); }
.pick.maps button { padding: 5px 5px 7px; font-size: 13px; display: flex; flex-direction: column; align-items: center; justify-content: end; gap: 4px; line-height: 1.1; }
.pre { width: 100%; }
.pre:empty { display: none; }
.pre canvas { display: block; width: 100%; border-radius: calc(var(--round) * .6); }
.qr { width: 170px; text-align: center; font-size: 14px; }
.qr svg { display: block; width: 100%; height: auto; border-radius: var(--round); margin-bottom: 6px; }
.lobby footer { display: grid; gap: 8px; position: sticky; bottom: -14px; padding: 8px 0; background: var(--card); z-index: 1; }
.lobby footer .go { justify-self: start; }
.lobby footer .err { color: var(--accent); font-weight: 700; }
summary { cursor: pointer; font-weight: 650; min-height: 40px; display: flex; align-items: center; }
details li { padding: 3px 0; }
.result { text-align: center; background: color-mix(in srgb, var(--card) 94%, transparent); }
.result ol { display: grid; gap: 6px; text-align: left; }
.result li { padding-right: 14px; min-height: 40px; }
.spect { align-self: end; padding: 8px 16px; border-radius: var(--round); background: var(--card); }
#menuBtn { position: fixed; top: max(6px, env(safe-area-inset-top)); right: max(8px, env(safe-area-inset-right)); width: 40px; padding: 8px; background: color-mix(in srgb, var(--card) 70%, transparent); }
#menuBtn svg { display: block; width: 24px; fill: none; stroke: var(--ink); stroke-width: 2.4; stroke-linecap: round; }
dialog { width: min(88vw, 320px); border: 0; padding: 20px; border-radius: calc(var(--round) * 2); background: var(--card); color: var(--ink); }
dialog::backdrop { background: #000a; }
dialog[open] { display: grid; gap: 10px; }
dialog a { min-height: 40px; display: grid; place-items: center; }
#net { position: fixed; left: 50%; bottom: 14px; translate: -50% 0; padding: 8px 16px; border-radius: var(--round); background: #b3261e; color: #fff; font-weight: 650; }
#pads { position: fixed; inset: auto 0 0; height: min(40vh, 300px); display: flex; touch-action: none; }
#left, #right { position: relative; flex: 1; touch-action: none; }
#left i, .stick i, #left b, .stick b { position: absolute; left: 0; top: 0; border-radius: 50%; pointer-events: none; }
#left i, .stick i { width: 112px; height: 112px; margin: -56px; border: 3px solid color-mix(in srgb, var(--ink) 40%, transparent); background: color-mix(in srgb, var(--ink) 7%, transparent); translate: 50% 50%; left: 50%; top: 50%; translate: 0 0; }
#left b, .stick b { width: 52px; height: 52px; margin: -26px; background: color-mix(in srgb, var(--ink) 55%, transparent); left: 50%; top: 50%; }
#left.on i, .stick.on i, #left.on b, .stick.on b { left: 0; top: 0; }
.stick b { background: var(--accent); }
.stick span { position: absolute; left: 0; right: 0; top: calc(50% + 66px); text-align: center; font-size: 13px; color: var(--soft); }
.stick.on span { opacity: 0; }
.round { position: absolute; right: 26px; bottom: 34px; width: 104px; height: 104px; padding: 4px; border-radius: 50%; background: var(--accent); color: var(--on-accent); font: 400 18px/1.05 var(--title); touch-action: none; }
.round.small { right: 116px; bottom: 118px; width: 82px; height: 82px; font-size: 14px; background: var(--second); }
.round.dim { opacity: .35; }
@media (pointer: fine) and (hover: hover) { #pads { opacity: 0; pointer-events: none; } }
@media (orientation: landscape) {
  #pads { height: 100%; justify-content: space-between; pointer-events: none; }
  #left, #right { flex: none; width: 34%; height: 78%; align-self: end; pointer-events: auto; }
  #left:not(.on) i, #left:not(.on) b { left: 76px; top: calc(100% - 88px); }
  .stick:not(.on) i, .stick:not(.on) b { left: calc(100% - 76px); top: calc(100% - 88px); }
  .stick span { display: none; }
  .round { right: 14px; bottom: 26px; width: 88px; height: 88px; font-size: 16px; }
  .round.small { right: 18px; bottom: 128px; width: 74px; height: 74px; font-size: 13px; }
  #left i, .stick i, #left b, .stick b { opacity: .7; }
}
/* Teamlisten brauchen Platz für ihre Knöpfe: sehr breit alles nebeneinander, sonst QR-Code unter den Listen, schmal alles untereinander */
.lobby:has(.teams) { width: min(100%, 1280px); }
.cols:has(.teams) { grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr) auto; }
.team li { gap: 6px; }
.team li button:not(.dot) { min-width: 36px; padding: 4px 8px; }
@media (max-width: 1339px) {
  .cols:has(.teams) { grid-template-columns: minmax(0, 1.9fr) minmax(0, 1fr); }
  .cols:has(.teams) .opts { grid-area: 1 / 2 / span 2; }
}
@media (max-width: 1000px) {
  .cols:has(.teams) { grid-template-columns: minmax(0, 1fr); }
  .cols:has(.teams) .opts { grid-area: auto; }
  .cols:has(.teams) .qr { display: none; }
}
@media (max-width: 860px) {
  .cols { grid-template-columns: 1fr 1fr; }
  .qr { display: none; }
}
@media (max-width: 600px) {
  .cols, .cols:has(.teams) { grid-template-columns: minmax(0, 1fr); gap: 18px; }
  .teams { gap: 8px; }
  .card { padding: 16px; }
  .team li { flex-wrap: wrap; gap: 5px; padding: 8px 6px 6px 9px; }
  .team li .who { flex-basis: 65%; }
  .team li button:not(.dot) { min-width: 36px; padding: 4px 6px; font-size: 14px; }
  .lobby footer .go { justify-self: stretch; }
}
#meter { position: fixed; left: 50%; top: 34px; translate: -50% 0; padding: 3px 10px; border-radius: 8px; background: rgba(8,12,18,.72); color: #dfeaf0; font: 600 11px/1.4 system-ui, sans-serif; white-space: nowrap; pointer-events: none; z-index: 5; }
/* Sehr schmal: Teams untereinander, sonst passen die Knöpfe nicht neben den Namen */
@media (max-width: 359px) { .teams { grid-template-columns: minmax(0, 1fr); gap: 14px; } }
/* Handy quer: wenig Höhe, darum Menü zweispaltig und Fußzeile flach */
@media (orientation: landscape) and (max-height: 460px) {
  dialog { width: min(94vw, 540px); padding: 14px 18px; }
  dialog button:not(.go) { padding: 4px 8px; font-size: 15px; }
  .lobby { gap: 10px; }
  .lobby h1 { font-size: 26px; }
  dialog[open] { grid-template-columns: 1fr 1fr; gap: 8px; }
  dialog h2, dialog .go { grid-column: 1 / -1; }
  dialog .go { min-height: 46px; padding: 4px 20px; }
  .lobby footer { padding: 5px 0; grid-auto-flow: column; justify-content: start; align-items: center; gap: 14px; }
  .lobby footer .go { min-height: 44px; font-size: 20px; padding: 4px 26px; order: -1; }
  .result { gap: 9px; padding: 14px 18px; }
  .result li { min-height: 34px; }
  .result .go { min-height: 46px; }
}
@media (orientation: landscape) and (max-height: 310px) { dialog h2 { display: none; } }
`;var Sc=()=>window.live,wc=()=>window.howFull,dn=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Ec=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],Hd=["","leicht","mittel","schwer"],ee=(t)=>t.replace(/[&<>"']/g,(e)=>`&#${e.charCodeAt(0)};`),fi={get:(t)=>{try{return localStorage.getItem(t)}catch{return null}},set:(t,e)=>{try{localStorage.setItem(t,e)}catch{}}},Gd=(t,e)=>Array.from({length:t},()=>e[Math.floor(Math.random()*e.length)]).join(""),Nn=(t)=>{try{navigator.vibrate?.(t)}catch{}},Je=null,Go=null,ur=fi.get("kit-mute")==="1";function Tc(){if(!Je)try{Je=new AudioContext}catch{return}if(Je.state!=="running")Je.resume()}function Ue(t,e,n,i,s=.2,r=0){if(!Je||ur||Je.state!=="running")return;let o=Je.currentTime+r,a=Je.createGain();if(a.gain.setValueAtTime(s,o),a.gain.exponentialRampToValueAtTime(.001,o+i),a.connect(Je.destination),t==="noise"){if(!Go){Go=Je.createBuffer(1,Je.sampleRate,Je.sampleRate);let h=Go.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=Je.createBufferSource(),c=Je.createBiquadFilter();l.buffer=Go,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(n,o+i),l.connect(c).connect(a),l.start(o),l.stop(o+i)}else{let l=Je.createOscillator();l.type=t,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(n,o+i),l.connect(a),l.start(o),l.stop(o+i)}}function Wd(t){let e=document.createElement("style");e.textContent=zd,document.head.prepend(e),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(U)=>document.querySelector(U),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),o=n("#pads"),a=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??fi.get("kit-pid")??Gd(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))fi.set("kit-pid",d);let p=u?"tv"+Gd(10,"abcdefghijkmnpqrstuvwxyz"):d,g=(h.get("name")??fi.get("kit-name")??"").slice(0,14),x=null,m=null,f=null,M=null,y=new Ho(50),_="",w=!1,E=0,b=0,S=(U)=>{if(x?.readyState===1)x.send(JSON.stringify(U))};function v(){M=null,b=performance.now(),S({t:"sync"})}setInterval(()=>{if(document.hidden||!m?.running||x?.readyState!==1)b=performance.now();else if(performance.now()-b>3e3)v()},1e3);function R(){x=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${t.id}?${new URLSearchParams({pid:p,name:g,...u?{watch:"1"}:{}})}`),x.binaryType="arraybuffer",x.onopen=()=>{n("#net").hidden=!0},x.onmessage=(et)=>{try{U(et)}catch(Y){if(Sc()?.fail(Y," (Stand)"),M)v()}};let U=(et)=>{let Y=typeof et.data==="string",ht=Y?JSON.parse(et.data):{t:"d",...Bd(et.data)};if(ht.t==="lobby"){let Rt=m?.running;if(m=ht,!m.running){if(f=M=null,Rt)c.close()}ut()}else if(ht.t==="start")f=M=null,E=0,y=new Ho(ht.ms),w=!1,t.view.start(ht,m),ut();else if(ht.t==="s"||ht.t==="d"&&M){let Rt=performance.now(),Kt=M=ht.t==="s"?ht.s:Y?Mc(M,ht.d):t.patch(M,ht.d);if(E=ht.n,b=Rt,m&&m.you<0&&E%3===0)S({t:"got",got:E});if(y.push(ht.n,Kt,Rt),I.got(Rt,Y?et.data.length:et.data.byteLength),t.view.fresh?.(ht.n,Kt,Rt),y.waiting>40)y.advance(Rt,C)}else if(ht.t==="pong")I.pong(performance.now()-ht.at)};x.onclose=()=>{n("#net").hidden=!1,setTimeout(R,1e3)}}function C(U,et){f=U;try{t.view.snap(U,m,et)}catch(Y){Sc()?.fail(Y," (Ereignis)")}if(U.over!==w)w=U.over,setTimeout(ut,1200);if(t.view.buttons&&t.right==="buttons")rt(t.view.buttons(U))}let I={on:fi.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(U,et,Y){if(U.push(et),U.length>Y)U.shift()},got(U,et){if(this.last)this.keep(this.gaps,U-this.last,200),this.keep(this.sizes,et,200);this.last=U},pong(U){this.keep(this.pings,U,10)},frame(U,et){if(!this.on)return;if(this.keep(this.frames,et,120),U-this.asked>1e3)this.asked=U,S({t:"ping",at:performance.now()});if(U-this.shown<500||!this.frames.length)return;this.shown=U;let Y=(Rt)=>Rt.reduce((Kt,O)=>Kt+O,0),ht=(Rt)=>Math.round([...Rt].sort((Kt,O)=>Kt-O)[Rt.length>>1]??0);n("#meter").textContent=`Ping ${ht(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(y.delay)} ms · ${Math.round(Y(this.sizes)/Math.max(1,Y(this.gaps)))} KB/s · ${Math.round(1e3/(Y(this.frames)/this.frames.length))} Bilder/s`}};function D(){let U=new URL(location.href);if(g)U.searchParams.set("name",g),fi.set("kit-name",g);history.replaceState(null,"",U),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((et)=>et.json()).then((et)=>{let Y=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(_=`${location.protocol}//${Y&&et.advertisedHost?et.advertisedHost:location.host}/join`,m)ut()}).catch(()=>{}),R()}let L=(U)=>`<span class="dot" style="background:${U}"></span>`;function N(){r.innerHTML=`<section class="card door"><h1>${ee(t.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${ee(g)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let B=()=>{g=(n("#name")?.value??g).trim().slice(0,14)};function k(U,et){let Y=U.seats[et],ht=et===U.you,Rt=(Y.team+1)%U.sides;return`<li class="${ht?"me":""} ${Y.on?"":"off"}">${ht?`<button class="dot" style="background:${dn[Y.color]}" data-do="color" aria-label="Andere Farbe"></button>`:L(dn[Y.color])}
      <span class="who">${ee(Y.name)}</span>
      ${Y.bot?U.boss?`<button data-do="bot" data-i="${et}" aria-label="Stärke ändern">${Hd[Y.bot]}</button>`:`<small>${Hd[Y.bot]}</small>`:""}
      ${U.teams&&!ht&&U.boss?`<button data-do="move" data-i="${et}" aria-label="In ${Ec[Rt].name} verschieben">⇄</button>`:""}
      ${U.boss&&!ht?`<button data-do="kick" data-i="${et}" aria-label="${ee(Y.name)} entfernen">×</button>`:""}</li>`}let Z="",G=(U,et)=>{let Y=Math.max(0,U.values.findIndex((ht)=>ht.v===et));return`<label class="slide"><output>${ee(U.values[Y].label)}</output><input type="range" data-slide="${U.key}" min="0" max="${U.values.length-1}" value="${Y}" aria-label="${ee(U.label)}" aria-valuetext="${ee(U.values[Y].label)}"></label>`},q=!1;r.addEventListener("input",(U)=>{let et=U.target,Y=m?.options.find((Rt)=>Rt.key===et.dataset.slide);if(!Y)return;q=!0;let ht=Y.values[Number(et.value)].label;et.previousElementSibling.textContent=ht,et.setAttribute("aria-valuetext",ht)}),r.addEventListener("change",(U)=>{let et=U.target,Y=m?.options.find((ht)=>ht.key===et.dataset.slide);if(!Y)return;q=!1,S({t:"set",key:Y.key,v:Y.values[Number(et.value)].v})});function dt(U){if(q&&r.querySelector("[data-slide]"))return;let et=U.seats[U.you],Y=U.seats.length>=U.max,ht=U.seats.find((Ct)=>!Ct.bot&&Ct.on),Rt=(Ct)=>U.boss&&!Y?`<button class="add" data-do="bot+" data-team="${Ct}">+ Computer</button>`:"",Kt=(Ct)=>U.seats.map((Yt,gt)=>!U.teams||Yt.team===Ct?k(U,gt):"").join("");if(!Z&&_&&"qrcode"in window){let Ct=window.qrcode(0,"M");Ct.addData(_),Ct.make(),Z=Ct.createSvgTag({cellSize:4,margin:2,scalable:!0})}let O=r.scrollTop,pe=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${ee(t.title)}</h1></header>
      <div class="cols">
        <div class="seats">${U.teams?`<div class="teams">${Array.from({length:U.sides},(Ct,Yt)=>`<div class="team" style="--team:${Ec[Yt].color}"><h2>${Ec[Yt].name}</h2><ul>${Kt(Yt)}</ul>${et&&et.team!==Yt?`<button class="add mine" data-do="team" data-team="${Yt}">Hierher wechseln</button>`:""}${Rt(Yt)}</div>`).join("")}</div>`:`<h2>Mit dabei (${U.seats.length} von ${U.max})</h2><ul>${Kt(0)}</ul>${Rt(0)}`}
          ${et?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${U.options.map((Ct)=>`<fieldset${U.boss?"":" disabled"}><legend>${ee(Ct.label)}</legend><div class="pick${t.preview?.(Ct.key,Ct.values[0].v)?" maps":""}">${Ct.slider?G(Ct,U.settings[Ct.key]):Ct.values.map((Yt)=>`<button data-do="set" data-key="${Ct.key}" data-v="${Yt.v}" aria-pressed="${U.settings[Ct.key]===Yt.v}"><span class="pre"></span>${ee(Yt.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${Z&&(u||U.boss)?`<div class="qr">${Z}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${U.error?`<p class="err">${ee(U.error)}</p>`:""}${U.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${ht?`${ee(ht.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${pe?" open":""}><summary>So wird gespielt</summary><ul>${t.how.map((Ct)=>`<li>${Ct}</li>`).join("")}</ul></details></section>`;for(let Ct of r.querySelectorAll("[data-do=set]")){let Yt=t.preview?.(Ct.dataset.key,Ct.dataset.v);if(Yt)Ct.querySelector(".pre").append(Yt)}r.scrollTop=O}function ut(){let U=m;if(!U)return;let et=U.running&&!(f?.over&&w);if(o.hidden=!et||u||U.you<0,n("#menuBtn").hidden=!U.running,document.body.classList.toggle("playing",U.running),!U.running)return dt(U);if(et||!f){r.innerHTML=U.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let Y=t.view.result(f,U);if(!Y)return;r.innerHTML=`<section class="card result"><h1>${ee(Y.title)}</h1><p>${ee(Y.text)}</p><ol>${Y.rows.map((ht)=>`<li>${L(ht.color)}<span class="who">${ee(ht.name)}</span><b>${ee(ht.value)}</b></li>`).join("")}</ol>
      ${U.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function j(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${ur?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${I.on?"ausblenden":"einblenden"}</button>
      ${t.option?`<button data-do="option">${ee(t.option.label())}</button>`:""}
      ${document.fullscreenEnabled||wc()?'<button data-do="full">Vollbild</button>':""}
      ${m?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(U)=>{Tc();let et=U.target.closest("[data-do],#menuBtn");if(!et)return;let Y=et.dataset,ht=Number(Y.i),Rt=Number(Y.team);if(et.id==="menuBtn")return j();if(Y.do==="join")return B(),D();if(Y.do==="mute")return ur=!ur,fi.set("kit-mute",ur?"1":"0"),Q();if(Y.do==="option")return t.option?.next(),Q();if(Y.do==="meter")return I.on=!I.on,fi.set("kit-meter",I.on?"1":"0"),n("#meter").hidden=!I.on,c.close();if(Y.do==="full"){if(wc())return c.close(),wc()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(Y.do==="close")return c.close();if(Y.do==="lobby")c.close();if(Y.do==="set")return S({t:"set",key:Y.key,v:Y.v});S({t:Y.do,i:ht,team:Rt})});let Q=()=>{c.close(),j()},at={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},yt=new Set;function mt(U,et){let Y=-1,ht=0,Rt=0,Kt=U.querySelector("i"),O=U.querySelector("b"),pe=(Yt,gt)=>{let re=U.getBoundingClientRect();Kt.style.translate=`${ht-re.left}px ${Rt-re.top}px`,O.style.translate=`${Yt-re.left}px ${gt-re.top}px`};U.addEventListener("pointerdown",(Yt)=>{if(Tc(),Y>=0)return;Y=Yt.pointerId;try{U.setPointerCapture(Y)}catch{}ht=Yt.clientX,Rt=Yt.clientY,U.classList.add("on"),pe(ht,Rt),et(0,0,!0)}),U.addEventListener("pointermove",(Yt)=>{if(Yt.pointerId!==Y)return;let gt=Yt.clientX-ht,re=Yt.clientY-Rt,Wt=Math.hypot(gt,re),Vt=46;if(Wt>Vt)ht+=gt*(1-Vt/Wt),Rt+=re*(1-Vt/Wt),gt*=Vt/Wt,re*=Vt/Wt;pe(Yt.clientX,Yt.clientY),et(gt/Vt,re/Vt,!0)});let Ct=(Yt)=>{if(Yt.pointerId!==Y)return;Y=-1,U.classList.remove("on"),Kt.style.translate=O.style.translate="",et(0,0,!1)};U.addEventListener("pointerup",Ct),U.addEventListener("pointercancel",Ct),document.addEventListener("visibilitychange",()=>{if(document.hidden&&Y>=0)Ct({pointerId:Y})})}if(mt(a,(U,et)=>{at.x=U,at.y=et}),t.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",mt(l,(U,et,Y)=>{at.ax=U,at.ay=et,at.aiming=Y});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[U,et]of[["#ba","aEdge"],["#bb","bEdge"]])n(U).addEventListener("pointerdown",(Y)=>{Y.preventDefault(),Tc(),at[et]=!0,Nn(12)})}let rt=(U)=>{let et=n("#ba"),Y=n("#bb");if(et.textContent!==U.a)et.textContent=U.a;if(Y.textContent!==U.b)Y.textContent=U.b;Y.classList.toggle("dim",!U.bOn)},At=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(U)=>{if(At()||!m?.running||c.open)return;if(U.code==="Space"||U.code.startsWith("Arrow"))U.preventDefault();if(U.repeat)return;if(yt.add(U.code),U.code==="Space")at.aEdge=!0;if(U.code==="KeyE"||U.code==="ShiftLeft"||U.code==="ShiftRight"||U.code==="Enter")at.bEdge=!0}),window.addEventListener("keyup",(U)=>yt.delete(U.code)),window.addEventListener("blur",()=>yt.clear()),window.addEventListener("pointermove",(U)=>{if(U.pointerType==="mouse")at.mouse={x:U.clientX,y:U.clientY,down:!!(U.buttons&1)}}),window.addEventListener("pointerdown",(U)=>{if(U.pointerType==="mouse")at.mouse={x:U.clientX,y:U.clientY,down:!0}}),window.addEventListener("pointerup",(U)=>{if(U.pointerType==="mouse"&&at.mouse)at.mouse.down=!1}),window.addEventListener("contextmenu",(U)=>{if(m?.running)U.preventDefault()}),document.addEventListener("touchmove",(U)=>{if(m?.running&&!c.open&&!U.target.closest?.(".card"))U.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(U)=>U.preventDefault());let Ht=40,Ut="",Zt=0,it=0;function ft(U){if(!m?.running||m.you<0||!f)return;let et=Number(yt.has("KeyD")||yt.has("ArrowRight"))-Number(yt.has("KeyA")||yt.has("ArrowLeft")),Y=Number(yt.has("KeyS")||yt.has("ArrowDown"))-Number(yt.has("KeyW")||yt.has("ArrowUp")),ht={...at,a:yt.has("Space")};if(et||Y){let Ct=Math.hypot(et,Y);ht.x=et/Ct,ht.y=Y/Ct}let Rt=ht.aEdge||ht.bEdge,Kt=performance.now(),O={t:"in",...t.view.input(ht)},pe=JSON.stringify(O);if(!Rt&&(pe===Ut||U-Zt<Ht)&&U-Zt<150)return;if(Ut=pe,Zt=U,at.aEdge=at.bEdge=!1,x?.readyState===1)x.send(JSON.stringify({...O,q:++it,got:E})),t.view.sent?.(it,O,Kt)}let pt=performance.now();function lt(U){requestAnimationFrame(lt);let et=Math.min(.1,(U-pt)/1e3),Y=Math.min(2,devicePixelRatio||1),ht=innerWidth,Rt=innerHeight;if(I.frame(U,U-pt),pt=U,i.width!==Math.round(ht*Y)||i.height!==Math.round(Rt*Y))i.width=Math.round(ht*Y),i.height=Math.round(Rt*Y);s.setTransform(Y,0,0,Y,0,0),s.clearRect(0,0,ht,Rt),ft(U);let Kt=m?.running?y.advance(performance.now(),C):null;if(Kt===null||!y.a||!y.b)return;let O=Rt>ht&&!o.hidden;try{t.view.draw(s,{x:0,y:0,w:ht,h:O?Rt-Math.min(Rt*.4,300):Rt},y.a.s,y.b.s,Kt,et)}catch(pe){i.width=0,Sc()?.fail(pe," (Zeichnen)")}}if(n("#meter").hidden=!I.on,requestAnimationFrame(lt),window.kit={ctl:at,send:S,get lobby(){return m},get snap(){return f}},u||g)D();else N()}var Gi=(t,e,n)=>t+(e-t)*n,Ac=(t,e,n)=>t+Math.atan2(Math.sin(e-t),Math.cos(e-t))*n;function xs(t,e){let n=parseInt(t.slice(1),16),i=(s)=>Math.round(e<0?s*(1+e):s+(255-s)*e);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function Rc(t,e,n){let i=document.createElement("canvas");return i.width=t,i.height=e,n(i.getContext("2d")),i}function ys(t,e,n,i,s,r,o="system-ui, sans-serif"){t.font=`700 ${s}px ${o}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=s*.3,t.strokeStyle="rgba(10,10,14,.75)",t.strokeText(e,n,i),t.fillStyle=r,t.fillText(e,n,i)}var Kn=new Ot,dr=new Ot,Cc=new de,$x=new Xe,Yx=new sn;class vt{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(t,e,n=0,i=0,s=0,r={}){let o={...this.base,...r},a=t.index?t.toNonIndexed():t,l=a.getAttribute("position"),c=a.getAttribute("normal"),h=new te;if(Cc.compose(new z(n,i,s),$x.setFromEuler(Yx.set(...o.rot??[0,0,0])),new z(...o.s??[1,1,1])),h.getNormalMatrix(Cc),Kn.set(e),o.top)dr.set(o.top);let u=new z,d=this.pos.length/3,p=o.pivot??[0,0,0],g=0,x=1,m=1;if(o.top){g=1/0,x=-1/0;for(let f=0;f<l.count;f++){let M=l.getY(f);g=Math.min(g,M),x=Math.max(x,M)}}for(let f=0;f<l.count;f++){let M=o.top?(l.getY(f)-g)/(x-g||1):0;if(u.fromBufferAttribute(l,f).applyMatrix4(Cc),o.jitter&&f%3===0)m=1+Math.sin(f*12.9+n*7+s*3+i*5)*.5*o.jitter;this.idx.push(d+f),this.pos.push(u.x,u.y,u.z),this.col.push((Kn.r+(dr.r-Kn.r)*M)*m,(Kn.g+(dr.g-Kn.g)*M)*m,(Kn.b+(dr.b-Kn.b)*M)*m),this.mat.push(o.team??0,o.glow??0),u.fromBufferAttribute(c,f).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(p[0],p[1],p[2],o.part?o.part+.98:0)}return this}skin(t){let e=this.pos.length/3,n=t.pos.length/3;for(let i of t.idx)this.idx.push(e+i);for(let[i,s]of[[this.pos,t.pos],[this.col,t.col],[this.nrm,t.nrm],[this.part,t.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(t,e,n,i,s,r,o,a){return this.add(new ui(t,e,n),i,s,r,o,a)}brick(t,e,n,i,s,r,o,a,l=.05){let c=Math.min(l,t/3,e/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let p of[-1,1])for(let g=0;g<3;g++)h.push(new z(u*t/2-(g===0?0:u*c),d*e/2-(g===1?0:d*c),p*n/2-(g===2?0:p*c)));return this.add(Zx(h),i,s,r,o,a)}cyl(t,e,n,i,s,r,o,a,l){return this.add(new Zn(t,e,n,i),s,r,o,a,l)}cone(t,e,n,i,s,r,o,a){return this.add(new tr(t,e,n),i,s,r,o,a)}ball(t,e,n,i,s,r){return this.add(new rr(t,t<.09?7:11,t<.09?5:8),e,n,i,s,r)}rock(t,e,n,i,s,r){return this.add(new er(t,0),e,n,i,s,r)}rod(t,e,n,i,s,r={},o=6){let a=new z(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=a.length(),c=new sn().setFromQuaternion(new Xe().setFromUnitVectors(new z(0,1,0),a.divideScalar(l)));return this.add(new Zn(i,n,l,o),s,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(t,e,n,i,s,r,o,a={}){let c=[...t],h=[...e];for(let u=0;u<5;u++){let d=Math.hypot(...h),p=c.map((x,m)=>x+h[m]/d*(i/5)),g=u/4;Kn.set(r).lerp(dr.set(o),g),this.rod(c,p,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Kn.getHexString(),a,7),c=p,h=h.map((x,m)=>x/d+n[m]/5)}return this}roof(t,e,n,i,s,r,o,a={},l=!1){let c=new sr(new ir([new xt(-e/2,0),new xt(e/2,0),new xt(0,n)]),{depth:t,bevelEnabled:!1});if(c.translate(0,0,-t/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,o,{...a});let h=4,u=Math.atan2(n,e/2),d=Math.hypot(n,e/2),p=new Ot;for(let g of[-1,1])for(let x=0;x<h;x++){let m=(x+.5)/h,f=g*(e/2)*(1-m),M=n*m+.03,y="#"+p.set(i).multiplyScalar(x%2?.8:.64).getHexString();this.box(l?d/h+.03:t+.06,.05,l?t+.06:d/h+.03,y,s+(l?f:0),r+M,o+(l?0:f),{...a,jitter:0,rot:l?[0,0,-g*(u-.07)]:[g*(u-.07),0,0]})}return this.box(l?.1:t+.1,.08,l?t+.1:.1,"#"+p.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,o,{...a,jitter:0})}flag(t,e,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",t,e+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",t+.21*s,e+i-.14*s,n,{team:1})}build(){let t=new Ee,e=(n,i,s)=>t.setAttribute(n,new be(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return e("position",this.pos,3),e("color",this.col,3),e("aMat",this.mat,2),e("aPart",this.part,4),e("normal",this.nrm,3),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function Zx(t){let e=[],n=t.length,i=t.reduce((c,h)=>c.add(h),new z).divideScalar(n),s=new Set,r=new z,o=new z,a=new z;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(a.crossVectors(r.subVectors(t[h],t[c]),o.subVectors(t[u],t[c])),a.lengthSq()<1e-12)continue;a.normalize();let d=a.dot(t[c]);if(a.dot(i)>d)a.negate();let p=a.dot(t[c]);if(t.some((y)=>a.dot(y)>p+1e-6))continue;let g=[a.x,a.y,a.z,p].map((y)=>Math.round(y*1e3)).join();if(s.has(g))continue;s.add(g);let x=t.filter((y)=>Math.abs(a.dot(y)-p)<1e-6),m=x.reduce((y,_)=>y.add(_),new z).divideScalar(x.length),f=x[0].clone().sub(m).normalize(),M=new z().crossVectors(a,f);x.sort((y,_)=>Math.atan2(y.clone().sub(m).dot(M),y.clone().sub(m).dot(f))-Math.atan2(_.clone().sub(m).dot(M),_.clone().sub(m).dot(f)));for(let y=1;y<x.length-1;y++)for(let _ of[x[0],x[y],x[y+1]])e.push(_.x,_.y,_.z)}let l=new Ee;return l.setAttribute("position",new be(e,3)),l.computeVertexNormals(),l}var Vd=[[],[[1,0]],[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]];function Xd(t,e,n,i){let s=[t,e,n,i],r=s.filter(Boolean).length;if(r===0)return[0,0];if(r===1)return[1,s.indexOf(!0)];if(r===4)return[5,0];if(r===3)return[4,(s.indexOf(!1)+1)%4];if(t&&n)return[2,0];if(e&&i)return[2,1];return[3,t&&e?0:e&&n?1:n&&i?2:3]}function Un(t,e,n,i,s,r,o,a,l,c={}){let h=new Zn(e,n,i,s).toNonIndexed();return h.computeVertexNormals(),t.add(h,r,o,a,l,c)}var Ic=(t)=>{let e=Math.sin(t*127.1+3.7)*43758.5;return e-Math.floor(e)},Jx=(t,e)=>Math.PI/2-(t+.5)/e*Math.PI*2,Qe=(t,e,n,i,s,r,o,a,l={},c=.02)=>c>.02?t.brick(s,r,o,a,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]},c):t.box(s,r,o,a,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]}),Kx=.76,jx=(t)=>.8+t*.1;function qd(t,e,n){let i=new vt,[s,r,o]=t.stone[e],a=jx(e),l=Vd[n],c=Kx,h=n!==2&&n!==4,u=(d,p,g,x,m)=>{let f=x-g,M=(g+x)/2,y=d!==0,_=(w,E,b,S,v,R,C,I,D)=>{let L=y?d*v:C,N=y?C:p*v;return D?i.brick(y?w:b,E,y?b:w,S,L,R,N,I,D):i.box(y?w:b,E,y?b:w,S,L,R,N,I)};if(_(f,a,c-.1,s,M,a/2,0),_(f,.16,c,o,M,.08,0),_(f,.07,c,r,M,a+.005,0),_(f,.02,c-.36,e<2?t.woodLight:o,M,a+.05,0),e>3)_(f,.045,c-.07,t.gold,M,a-.07,0,{glow:.12});for(let w of[-1,1]){let E=Math.round(f/.5);for(let b=0;b<E;b++){let S=g+(b+.5)*(f/E);_(.27,.22,.17,r,S,a+.14,w*(c/2-.085),{},.03);let v=Ic(m+b*5+w);_(.17,.11,.03,v>.5?r:o,S-.1+v*.2,.26+v*(a-.5),w*(c/2-.045),{},.012)}if(e>2)_(.18,a*.86,.08,o,M,a*.43,w*(c/2-.03),{},.03)}};if(n===2||n===4)u(1,0,-.5,.5,3);if(n===4)u(0,1,c/2-.1,.5,9);if(h){l.forEach(([g,x],m)=>u(g,x,.3,.5,20+m));let d=.5,p=a+.14;if(Un(i,d*.94,d,p,8,s,0,p/2,0,{rot:[0,.3927,0]}),Un(i,d+.02,d+.05,.16,8,o,0,.08,0,{rot:[0,.3927,0]}),Un(i,d+.03,d*.96,.1,8,r,0,p+.02,0,{rot:[0,.3927,0]}),Un(i,d*.72,d*.72,.03,8,e<2?t.woodLight:o,0,p+.075,0,{rot:[0,.3927,0]}),e>1)Un(i,.16,.16,.03,8,"#ffffff",0,p+.095,0,{team:1,rot:[0,.3927,0]});for(let g=0;g<8;g++)Qe(i,g/8*6.283,d-.06,p+.17,.15,.22,.2,r,{},.03);if(e>3)Un(i,d*.97,d*.97,.045,8,t.gold,0,p-.08,0,{rot:[0,.3927,0],glow:.12})}return i}function $d(t,e){let n=new vt,[i,s,r]=t.stone[0];if(Vd[e].forEach(([l,c],h)=>{let u=l!==0;for(let[d,p,g,x,m,f]of[[.25,.17,.5,.62,.34,0],[.25,.46,.5,.5332,.26,1]])n.box(u?g:x,m,u?x:g,f?i:r,l*d,p,c*d);for(let[d,p]of[[.13,.25],[.38,.23]]){let g=Ic(h*9+d*30);n.brick(u?p:.558,.13+g*.1,u?.558:p,g>.5?i:s,l*d,.63+g*.05,c*d,{rot:[0,(g-.5)*.16,0]},.04)}for(let d of[-1,1])n.brick(u?.2:.04,.13,u?.04:.2,s,u?l*.27:d*.62*.44,.44,u?d*.62*.44:c*.27,{},.015)}),e!==2&&e!==4)Un(n,.38,.43,.78,8,i,0,.39,0,{rot:[0,.3927,0]}),Un(n,.42,.42,.12,8,s,0,.82,0,{rot:[0,.3927,0]}),Un(n,.45,.47,.14,8,r,0,.07,0,{rot:[0,.3927,0]});return n}function Yd(t,e,n,i,s=.37){let[r,o,a]=e.stone[n],l=i+n*.12,h={rot:[0,Math.PI/8,0]},u=(f,M,y,_,w,E={})=>Un(t,f,M,y,8,_,0,w,0,{...h,...E}),d=(f)=>Jx(f,8)-Math.PI/8,p=n>=2,g=p?l:n===1?l*.52:0;if(g){let f=p?s*.9:s*.97;u(f,s,g,r,g/2),u(s+.05,s+.09,.13,a,.065);let M=p?9:4;for(let w=0;w<M;w++){let E=Ic(w*3+n+i*7),b=(w*3+1)%8,S=.24+(w+.5)/M*(g-.4),v=(s+(f-s)*(S/g))*Math.cos(Math.PI/8);Qe(t,d(b)+(E-.5)*.2,v,S,.05,.1,.17,w%2?o:a,{},.015)}let y=s*Math.cos(Math.PI/8),_=d(7);if(Qe(t,_,y+.01,.2,.05,.32,.2,e.woodDark,{},.012),Qe(t,_,y+.015,.385,.08,.06,.28,o,{},.015),Qe(t,_,y+.09,.03,.14,.06,.26,o,{},.015),p)for(let w of l>.95?[0,2,4,6,7]:[0,2,4,6]){let E=l*(w===7?.64:w%4?.58:.46),b=(s+(f-s)*(E/l))*Math.cos(Math.PI/8);Qe(t,d(w),b,E,.03,.2,.08,"#25222a",{},.01),Qe(t,d(w),b+.012,E-.125,.05,.035,.15,o,{},.01),Qe(t,d(w),b+.012,E+.12,.045,.035,.13,o,{},.01)}if(p&&n>2)for(let w of[1,3,5,7]){let E=d(w)+Math.PI/8;t.rod([Math.cos(E)*(s+.13),0,Math.sin(E)*(s+.13)],[Math.cos(E)*s*.9,l*.7,Math.sin(E)*s*.9],.085,.055,a,{},4)}if(p&&n>1)u(f+.035,f+.035,.05,n>3?e.gold:o,l*.76,{glow:n>3?.12:0})}if(!p){let f=g;if(g)u(s+.02,s+.02,.05,o,g);for(let w of[-1,1])for(let E of[-1,1])t.rod([w*(g?.27:.36),f,E*(g?.27:.36)],[w*.27,l,E*.27],.06,.055,e.woodDark,{},6);if(!g)for(let w of[-1,1]){t.rod([-.32,.1,w*.33],[.27,l*.58,w*.29000000000000004],.032,.032,e.woodLight,{},5).rod([w*.33,.1,.32],[w*.29000000000000004,l*.58,-.27],.032,.032,e.woodLight,{},5);for(let E=0;E<4;E++)t.box(.2,.03,.04,e.woodLight,0,.14+E*(l/5),.33-E*.012)}let y=g||l*.55,_=l-y;for(let w=0;w<3;w++)t.box(.5,_/3-.012,.5,w%2?e.wood:e.woodLight,0,y+(w+.5)*(_/3),0);t.box(.14,.13,.52,"#2b2018",0,y+_*.55,0).box(.52,.13,.14,"#2b2018",0,y+_*.55,0)}let x=Math.max(.45,s+.08),m=l+.1;for(let f=0;f<8;f++)Qe(t,d(f),x-.1,l-.02,.16,.11,.1,p?a:e.woodDark,{},.025);if(u(x+.03,x-.02,.1,p?o:e.wood,l+.07),u(x-.02,x-.02,.02,"#ffffff",l+.125,{team:1}),u(x-.1,x-.1,.02,p&&n>2?a:e.woodLight,l+.14),p)for(let f=0;f<8;f++)Qe(t,d(f),x-.045,m+.13,.12,.21,.21,o,{},.03);if(n>3)for(let f=0;f<8;f++)Qe(t,d(f),x-.045,m+.255,.14,.045,.23,e.gold,{glow:.12},.012);if(!p)for(let f=0;f<8;f++)Qe(t,d(f),x-.02,m+.11,.05,.17,.33,f%2?e.woodLight:e.wood,{},.012);for(let f of[1,3,5,7]){let M=d(f),y=x+.035;if(f===7&&p&&l>.95)continue;Qe(t,M,y,l-.1,.022,.32,.2,"#ffffff",{team:1},.008),Qe(t,M,y,l+.07,.04,.035,.25,n>2?e.gold:e.woodDark,{},.008)}return l+.15}var Jd=(t)=>t>=4;function pi(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Me(t,e,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(t),r=Math.floor(e),o=(c)=>c*c*(3-2*c),a=o(t-s),l=o(e-r);return(i(s,r)*(1-a)+i(s+1,r)*a)*(1-l)+(i(s,r+1)*(1-a)+i(s+1,r+1)*a)*l}var Zd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var Wo=(t)=>Uint8Array.from(t,(e)=>e.charCodeAt(0)-48);var Qx=2048,PM=Array.from({length:Qx},()=>[]);function Kd(t,e,n,i,s=!1){for(let r of i){let o=new Float64Array(e*e).fill(1/0),a=new Int32Array(e*e).fill(-1),l=[n];o[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%e,p=Math.floor(u/e);for(let g=0;g<4;g++){let x=d+Zd[g][0],m=p+Zd[g][1];if(x<2||m<2||x>=e-2||m>=e-2)continue;let f=m*e+x,M=t[f];if(M===7||M===8||M===10)continue;let y=o[u]+(M===3?.5:M<4?1:9);if(y<o[f]-1e-9)o[f]=y,a[f]=u,l.push(f)}}let c=(h)=>h%e>1&&h%e<e-2&&h>e*2&&h<e*(e-2)&&(t[h]===4||t[h]===5||t[h]===6);for(let h=a[r];h>=0&&h!==n;h=a[h]){let u=t[h];if(u>=4){for(let d of[h+1,h+e])if(c(d))t[d]=0}if(u>=4||s&&u!==2)t[h]=s?3:0}}}function jd(t,e,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((a)=>t[a]<4)),o=()=>{let a=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=a.get(u))h.push(u);return h}for(let h of[1,e,-1,-e]){let u=c+h;if(!a.has(u)&&t[u]<4&&!r.has(u))a.set(u,c),l.push(u)}}return null};for(let a=o(),l=0;a&&l<40;a=o(),l++)r.add(a.find((c)=>!s.has(c))??a[0]);for(let a of[...r])if(r.delete(a),o())r.add(a);i.gates=[...r]}var pr=3;var Vo=[60,40],Pc=50;function Qd(t,e,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=t.w||s+n.size>=t.h)return!1;if(n.vein&&!t.veins.some(([o,a])=>o===i&&a===s))return!1;let r=t.sockets.some(([o,a])=>i<o+2&&i+n.size>o&&s<a+2&&s+n.size>a);if(n.socket?!t.sockets.some(([o,a])=>o===i&&a===s):r)return!1;for(let o=0;o<n.size*n.size;o++){let a=(s+Math.floor(o/n.size))*t.w+i+o%n.size,l=t.tiles[a];if(e(a)||(n.vein?l!==7:Jd(l)||l===1))return!1}return!0}function tf(t,e,n,i){if(e.vein||e.socket){let s=(e.vein?t.veins:t.sockets).find(([r,o])=>n>=r-1&&n<=r+2&&i>=o-1&&i<=o+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(e.size-1)/2),Math.floor(i-(e.size-1)/2)]}var _s=(t,e,n=1)=>t.cost[e]?.map((i)=>Math.round(i*n))??null,Fn=(t,e)=>e.every((n,i)=>(t[i]??0)>=n);var ef=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
#view { touch-action: none; }
#right { display: none; }
#left { flex: none !important; width: 52% !important; }
.hud { position: fixed; z-index: 2; pointer-events: none; }
.hud > *, .b-sheet, .b-build { pointer-events: auto; }
.hud[hidden], .b-sheet[hidden], .b-build[hidden] { display: none; }
.b-top { left: max(8px, env(safe-area-inset-left)); right: 56px; top: max(6px, env(safe-area-inset-top)); display: flex; flex-wrap: wrap; align-items: start; gap: 6px; }
.chip { display: flex; align-items: center; gap: 9px; min-height: 40px; padding: 4px 11px; border-radius: 12px; background: color-mix(in srgb, var(--card) 86%, transparent); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--ink) 14%, transparent); font-weight: 750; font-size: 16px; font-variant-numeric: tabular-nums; }
.chip small { font-size: 12px; font-weight: 600; color: var(--soft); display: block; line-height: 1.15; }
.chip b { font-family: var(--title); font-weight: 400; font-size: 17px; line-height: 1.1; }
.good { display: inline-flex; align-items: center; gap: 3px; }
.good svg { width: 1.15em; height: 1.15em; flex: none; }
.good.miss { color: #ff8f7a; }
.b-tip { left: 122px; right: 12px; top: calc(max(6px, env(safe-area-inset-top)) + 98px); display: grid; justify-items: center; pointer-events: none; }
.b-tip p { max-width: 440px; padding: 7px 14px; border-radius: 12px; background: color-mix(in srgb, var(--card) 88%, transparent); font-weight: 600; font-size: 15px; line-height: 1.3; text-align: center; text-wrap: balance; }
.b-toast { left: 50%; top: 27%; translate: -50% -50%; text-align: center; pointer-events: none; width: 92vw; }
.b-toast p { font: 400 clamp(28px, 8vw, 54px)/1.02 var(--title); color: var(--accent); text-shadow: 0 2px 0 #0008, 0 0 22px #000a; text-wrap: balance; }
.b-toast small { display: block; margin-top: 6px; font: 700 clamp(15px, 4vw, 20px)/1.25 system-ui, sans-serif; color: #fff; text-shadow: 0 1px 6px #000; }
.b-toast.off { opacity: 0; transition: opacity .5s; }
.b-acts { right: max(14px, env(safe-area-inset-right)); bottom: max(18px, env(safe-area-inset-bottom)); display: grid; justify-items: end; gap: 12px; }
.b-acts button { border-radius: 50%; display: grid; place-items: center; align-content: center; gap: 1px; padding: 0; font: 400 15px/1 var(--title); touch-action: none; box-shadow: 0 3px 0 #0006, inset 0 0 0 2px #ffffff2e; }
.b-acts svg { width: 46%; height: auto; }
.b-acts .main { width: 96px; height: 96px; background: var(--accent); color: var(--on-accent); }
.b-acts .run { width: 70px; height: 70px; font-size: 13px; background: var(--second); color: var(--on-accent); position: relative; overflow: hidden; }
.b-acts .run.wait { opacity: .55; }
.b-acts .wide { border-radius: 16px; width: auto; min-height: 46px; padding: 0 16px; grid-auto-flow: column; gap: 8px; font-size: 17px; background: var(--card); color: var(--ink); }
.b-mode { left: 50%; bottom: max(18px, env(safe-area-inset-bottom)); translate: -50% 0; width: min(94vw, 460px); display: flex; gap: 10px; align-items: center; padding: 9px 10px 9px 14px; border-radius: 16px; background: var(--card); box-shadow: 0 4px 22px #0007; }
.b-mode div { flex: 1; min-width: 0; font-size: 14px; line-height: 1.25; }
.b-mode b { font: 400 18px/1.1 var(--title); display: block; color: var(--accent); }
.b-mode button { flex: none; min-height: 48px; background: var(--accent); color: var(--on-accent); font: 400 17px/1 var(--title); }
.b-build, .b-sheet { position: fixed; z-index: 3; left: 50%; bottom: 0; translate: -50% 0; width: min(100vw, 600px); max-height: 76vh; overflow: auto; overscroll-behavior: contain; padding: 12px 12px max(14px, env(safe-area-inset-bottom)); border-radius: 20px 20px 0 0; background: color-mix(in srgb, var(--card) 97%, transparent); box-shadow: 0 -6px 30px #0008; touch-action: pan-y; }
.b-build header, .b-sheet header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.b-build h2, .b-sheet h2 { font-size: 21px; color: var(--accent); }
.b-build header button, .b-sheet header button { min-width: 44px; min-height: 40px; padding: 0 12px; font-size: 20px; line-height: 1; }
.b-tabs { display: flex; gap: 6px; }
.b-build .b-tabs button { min-height: 44px; padding: 0 12px; white-space: nowrap; font: 400 15.5px/1 var(--title); background: var(--row); color: var(--soft); display: flex; align-items: center; gap: 7px; }
.b-build .b-tabs button[aria-pressed=true] { background: var(--accent); color: var(--on-accent); }
.b-tabs em, .b-acts em { font: 750 13px/20px system-ui, sans-serif; min-width: 20px; padding: 0 5px; border-radius: 10px; background: var(--ink); color: var(--back); text-align: center; }
.b-acts .main { position: relative; } .b-acts .main.up { font-size: 12.5px; } .b-acts em { position: absolute; right: 2px; top: 2px; min-width: 24px; line-height: 24px; border-radius: 12px; font-size: 14px; box-shadow: 0 0 0 2.5px var(--back); } .b-acts em[hidden] { display: none; }
.b-hint { display: flex; align-items: center; gap: 7px; margin: 0 2px 8px; font-size: 13px; line-height: 1.3; color: var(--soft); }
.b-hint i { flex: none; width: 16px; height: 12px; border-radius: 4px; box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent); }
.b-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(168px, 1fr)); gap: 7px; }
.b-grid > button { display: flex; align-items: center; gap: 5px; padding: 4px 6px 4px 3px; border-radius: 13px; background: var(--row); min-height: 66px; position: relative; text-align: left; opacity: 1; }
.b-grid > button > span { flex: 1; min-width: 0; display: grid; gap: 2px; }
.b-grid b { font-size: 14px; line-height: 1.1; } .b-grid small { font-size: 12px; line-height: 1.15; font-weight: 500; color: var(--soft); }
.b-grid canvas { flex: none; width: 48px; height: 48px; }
.b-grid .price { display: flex; flex-wrap: wrap; gap: 1px 8px; font-size: 13.5px; font-weight: 750; } .b-grid .price small { display: flex; gap: 4px; align-items: center; font-weight: 650; }
.b-grid .can { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent); }
.b-grid .no { background: color-mix(in srgb, var(--row) 55%, transparent); } .b-grid .no b { color: var(--soft); }
.b-grid .no canvas { filter: grayscale(.85) brightness(.72); }
.b-grow { display: grid; gap: 7px; margin: 0; padding: 0; list-style: none; }
.b-grow li { display: flex; align-items: center; gap: 8px; min-height: 66px; padding: 4px 6px 4px 4px; border-radius: 13px; background: var(--row); }
.b-grow li.can { box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 60%, transparent); } .b-grow li.off { opacity: .75; }
.b-grow li > span:not(.do) { flex: 1; min-width: 0; display: grid; gap: 1px; }
.b-grow b { font-size: 15px; line-height: 1.15; } .b-grow small { font-size: 12.5px; line-height: 1.2; font-weight: 500; color: var(--soft); } .b-grow .gain { color: var(--ink); font-weight: 650; }
.b-grow .look { flex: none; display: flex; padding: 0; min-height: 0; background: none; } .b-grow .look canvas { width: 46px; height: 46px; } .b-grow .look canvas + canvas { margin-left: -9px; }
.b-grow .do { flex: none; display: grid; gap: 4px; } .b-grow .do button { min-height: 44px; padding: 0 10px; display: flex; flex-wrap: wrap; justify-content: center; align-content: center; gap: 2px 6px; font-size: 13.5px; font-weight: 750; width: 138px; } .b-grow .do button span:first-child:not(.good) { width: 100%; }
.b-grow .do .yes { background: var(--btn); color: var(--ink); box-shadow: inset 0 0 0 1.5px color-mix(in srgb, var(--accent) 75%, transparent); } .b-grow .do .yes:disabled { box-shadow: none; opacity: 1; color: var(--soft); } .b-grow .do button:disabled:not(.yes) { opacity: .5; }
.b-grid kbd { position: absolute; right: 7px; top: 5px; font: 600 11px/1 system-ui; color: var(--soft); display: none; }
@media (pointer: fine) and (hover: hover) { .b-grid kbd { display: block; } }
.b-sheet p { font-size: 14.5px; line-height: 1.35; }
.steps { display: flex; gap: 6px; margin: 10px 0; }
.steps figure { position: relative; flex: 1 1 0; max-width: 96px; margin: 0; border-radius: 12px; background: var(--row); opacity: 0.72; }
.steps figure.on { opacity: 1; outline: 2.5px solid var(--accent); outline-offset: -1px; } .steps figure.done { opacity: 0.45; }
.steps canvas { display: block; width: 100%; height: auto; } .steps figcaption { position: absolute; left: 7px; top: 4px; font-size: 12.5px; font-weight: 750; }
.b-sheet .stats { display: flex; flex-wrap: wrap; gap: 5px; margin: 8px 0; }
.b-sheet .stats span { padding: 4px 9px; border-radius: 9px; background: var(--row); font-size: 13.5px; font-weight: 650; }
.b-sheet .stats i { font-style: normal; color: var(--accent); }
.b-sheet .row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9px; }
.b-sheet .row button { flex: 1 1 auto; min-height: 50px; display: flex; align-items: center; justify-content: center; gap: 9px; flex-wrap: wrap; }
.b-sheet .row .yes { background: var(--accent); color: var(--on-accent); }
.b-sheet button:disabled { opacity: .5; cursor: default; }
.b-sheet .row .yes .miss { color: #a3200c; }
.b-fork { margin: 10px 0 8px; color: var(--soft); } .b-fork b { color: var(--ink); }
.b-ways { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px; }
.b-ways article { display: flex; flex-direction: column; gap: 6px; padding: 8px; border-radius: 13px; background: var(--row); } .b-ways article > canvas { width: 92px; height: 92px; margin: -4px auto -6px; }
.b-ways article > div { min-width: 0; } .b-ways b { font: 400 clamp(13px, 3.9vw, 17px)/1.1 var(--title); } .b-ways p { font-size: 13px; margin: 3px 0 0; } .b-ways .stats { margin: 0; gap: 2px 8px; flex: 1; align-content: start; } .b-ways .stats span { padding: 0; background: none; font-size: 12.5px; color: var(--soft); }
.b-ways button { min-height: 48px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 2px 7px; font-size: 14px; } .b-ways .yes { background: var(--accent); color: var(--on-accent); }
.b-sheet ul { display: grid; gap: 6px; margin-top: 9px; }
.b-sheet li { display: flex; align-items: center; gap: 9px; padding: 6px 6px 6px 12px; border-radius: 12px; background: var(--row); }
.b-sheet li > span:first-child { flex: 1; min-width: 0; font-size: 13.5px; line-height: 1.25; }
.b-sheet li b { display: block; font-size: 15px; }
.b-sheet li button { flex: none; display: flex; align-items: center; gap: 7px; font-size: 14px; }
.b-grab { left: 50%; bottom: max(26px, env(safe-area-inset-bottom)); translate: -50% 0; width: min(88vw, 380px); }
.b-grab button { width: 100%; min-height: 108px; border-radius: 24px; background: var(--accent); color: var(--on-accent); font: 400 27px/1.05 var(--title); position: relative; overflow: hidden; touch-action: none; }
.b-grab i { position: absolute; left: 0; bottom: 0; height: 12px; background: var(--second); transition: width .15s; }
.b-list { right: 14px; top: 64px; display: grid; gap: 6px; width: 250px; }
.b-list div { display: flex; align-items: center; gap: 9px; padding: 6px 12px; border-radius: 11px; background: color-mix(in srgb, var(--card) 84%, transparent); font-weight: 700; }
.b-list div.out { opacity: .65; }
.b-list span:nth-child(2) { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
@media (orientation: landscape) { .b-tip { left: 140px; right: 140px; top: calc(max(6px, env(safe-area-inset-top)) + 50px); } .b-build, .b-sheet { max-height: 88vh; } .b-acts .main { width: 84px; height: 84px; } #left { width: 34% !important; } }
.b-sheet h2 small { font: 600 14px/1 system-ui, sans-serif; }
/* Kein Platz für Ansage und Tipp zugleich: die Ansage geht vor */
@media (orientation: landscape) and (max-height: 520px) {
  .b-build { width: min(100vw, 700px); }
  .card.result h1 { font-size: 27px; }
  .b-toast { scale: .62; transform-origin: top; }
  body:has(.b-toast:not(.off)) .b-tip { visibility: hidden; }
  .b-grid > button { min-height: 58px; } .b-grid canvas { width: 46px; height: 46px; }
  .b-grow { grid-template-columns: repeat(2, minmax(0, 1fr)); } .b-grow .look canvas { width: 40px; height: 40px; } .b-grow .do button { width: 116px; }
}
body:has(.card.result) .b-toast { display: none; }
`;var Lc="#e8b48a",e1="#8a5a33",n1="#4b3020",i1="#8d99a6";function sf(t){let e=new vt,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])e.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),e.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,Lc,.07,.41,s*.29,i(s));e.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,n1,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),e.ball(.165,Lc,.015,.87,0,{s:[1,1.05,1]}).ball(.035,Lc,.18,.86,0);for(let s of[-1,1])e.ball(.024,"#1c1512",.155,.905,s*.062);if(t==="stroh")e.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else e.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return e.rod([.05,.4,.29],[.3,.56,.3],.018,.018,e1,i(1)).brick(.1,.18,.1,i1,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function rf(){return{chip:()=>new vt().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new vt().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new vt().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new vt().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new vt().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new vt().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new vt().add(new vt().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new vt().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function Xo(t){let e=new vt;e.rock(.55,t,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,t,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,t,.35,.1,-.5,{jitter:.25}).rock(.3,t,-.45,.08,.5,{jitter:.25});for(let[i,s,r,o]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])e.add(new vt().rock(o,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return e}var of="#6b4c33";function qo(t,e,n,i,s=of,r=.78){let o=new vt().rod([0,0,0],[.04,t*.65,.02],.1,.06,s);for(let[a,l,c,h]of e){if(Math.hypot(a,c)>.2)o.rod([.03,t*.45,0],[a*.8,l*t-h*.3,c*.8],.045,.025,s);o.add(new vt().rock(h,n,0,0,0).build(),n,a,l*t,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,a*9,0]}).ball(h*.82,n,a,l*t+h*.16,c,{top:i,s:[1,r,1]})}return o}function $o(t,e,n,i=""){let s=new vt().cyl(.05,.09,t*.4,6,of,0,t*.18,0);for(let r=0;r<4;r++){let o=.52-r*.11,a=t*(.28+r*.19);if(s.cone(o,t*.34,8,e,0,a,0,{top:n,rot:[0,r*.7,0]}),i)s.cone(o*.74,t*.24,8,i,0,a+t*.065,0,{rot:[0,r*.7,0]})}return s}function jn(t,e,n=5,i=.22){let s=new vt;for(let r=0;r<n;r++){let o=r/n*6.3,a=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,t,Math.cos(o)*a,i*.4,Math.sin(o)*a,{top:e,rot:[Math.sin(o)*.35,0,-Math.cos(o)*.35]})}return s}function Yo(t,e,n){let i=new vt,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,o,a,l,c]of s)i.add(new vt().rock(l,t,0,0,0).build(),t,r,o,a,{top:e,s:c,jitter:.2,rot:[r*3,n+a*4,0]});return i}var Wi={uTime:{value:0}},s1=`
attribute vec2 aMat; attribute vec4 aPart; attribute vec3 iTeam;
attribute vec4 iAnim; // Wesen: Schrittphase, Gehstärke, Stoß 0..1, Treffer. Gebäude: Baufortschritt, Zielrichtung, Rückstoß, Treffer
uniform float uTime; varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;
vec2 rot2(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(c * v.x - s * v.y, s * v.x + c * v.y); }
void animate(inout vec3 p, inout vec3 n) {
  float k = floor(aPart.w + .001), wt = min(1., (aPart.w - k) / .98), ph = iAnim.x, w = iAnim.y, t = uTime + instanceMatrix[3].x * 3.;
  vec3 q = p, m = n;
  if (k < .5) return;
  if (k < 2.5) { float a = sin(ph + (k > 1.5 ? 3.1416 : 0.)) * .6 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); q.y += max(0., cos(ph + (k > 1.5 ? 3.1416 : 0.))) * .07 * w; }
  else if (k < 3.5) { float a = iAnim.z > 0. ? sin(iAnim.z * 3.1416) * .62 - .25 * (1. - iAnim.z) : sin(t * 1.4) * .04 + sin(ph * 2.) * .05 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 4.5) { float a = sin(t * 3.1 + p.y * 2.) * .35; q.yz = aPart.yz + rot2(q.yz - aPart.yz, a); }
  else if (k < 6.5) { float s = k < 5.5 ? 1. : -1., a = (sin(t * 9.) * .75 + .15) * s; q.zy = aPart.zy + rot2(q.zy - aPart.zy, a * s * sign(p.z - aPart.z) * 1.); m.zy = rot2(m.zy, a); }
  else if (k < 7.5) { float a = iAnim.z > 0. ? 1.9 - iAnim.z * 2.3 : sin(ph) * .5 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 8.5) { float a = -sin(ph) * .5 * w; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 20.5) { q.x -= iAnim.z * .14; q.xz = aPart.xz + rot2(q.xz - aPart.xz, iAnim.y); m.xz = rot2(m.xz, iAnim.y); }
  else if (k < 21.5) { float a = t * 1.3; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a); }
  else if (k < 22.5) { float a = -t * 5.; q.xy = aPart.xy + rot2(q.xy - aPart.xy, a); m.xy = rot2(m.xy, a); }
  else if (k < 23.5) { float a = t * .8; q.y += sin(t * 1.9) * .05 + .03; q.xz = aPart.xz + rot2(q.xz - aPart.xz, a); m.xz = rot2(m.xz, a); }
  else { float h = max(0., p.y - aPart.y); q.xz += vec2(sin(t * 9. + p.y * 7.), cos(t * 7.3 + p.y * 9.)) * h * .22; q.y = aPart.y + h * (1. + sin(t * 11.) * .14); }
  p = mix(p, q, wt); n = normalize(mix(n, m, wt));
}`;function Vi(t){let e=t.depth?new or({depthPacking:Cl}):new di({vertexColors:!0,transparent:!!t.clear,opacity:t.clear??1,depthWrite:!t.clear});return e.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Wi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+s1).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${t.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${t.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!t.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burg"+JSON.stringify(t),e}var r1=new Ot("#ffffff");class Dc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(t,e,n,i){this.geo=t;this.scene=e;if(this.mesh=new js(t,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),e.add(this.mesh)}grow(t){let e=(i,s)=>{let r=new Float32Array(t*s);if(i)r.set(i.array);let o=new oi(r,s);return o.setUsage(Fl),o};this.cap=t,this.mats=e(this.mats,16),this.team=e(this.team,3),this.anim=e(this.anim,4);let n=new Ee;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(t,e,n,i,s,r=r1,o=0,a=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,p=this.n*16,g=Math.cos(i),x=Math.sin(i),m=Math.cos(u),f=Math.sin(u);d[p]=g*m*s,d[p+1]=f*s,d[p+2]=-x*m*s,d[p+3]=0,d[p+4]=-g*f*h,d[p+5]=m*h,d[p+6]=x*f*h,d[p+7]=0,d[p+8]=x*s,d[p+9]=0,d[p+10]=g*s,d[p+11]=0,d[p+12]=t,d[p+13]=e,d[p+14]=n,d[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,o,a,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let t of[this.mats,this.team,this.anim])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}class vs{size;list=[];where=new Map;falling=[];group=new An;constructor(t=12){this.size=t}kind(t,e,n){return this.list.push({geo:t,mat:e,depth:n,chunks:new Map})-1}put(t,e,n,i,s,r,o,a=o){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[t].chunks,h=new de().compose(new z(n,i,s),new Xe().setFromAxisAngle(new z(0,1,0),r),new z(o,a,o)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:e,m:h})}finish(){for(let t of this.list)for(let e of t.chunks.values()){let n=new Ee;for(let s in t.geo.attributes)n.setAttribute(s,t.geo.attributes[s]);n.setIndex(t.geo.index),n.setAttribute("iTeam",new oi(new Float32Array(e.length*3).fill(1),3)),n.setAttribute("iAnim",new oi(new Float32Array(e.length*4),4));let i=new js(n,t.mat,e.length);if(e.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,t.depth)i.castShadow=!0,i.customDepthMaterial=t.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(t,e=!1){let n=this.where.get(t);if(!n)return;this.where.delete(t),this.falling.push({...n,t:e?1:0,dir:t*2.4})}tick(t){for(let e of this.falling){e.t+=t*1.1;let n=new z,i=new Xe,s=new z;if(e.m.decompose(n,i,s),e.t>=1)s.setScalar(0);else{let r=e.t*e.t*1.5;if(i.premultiply(new Xe().setFromAxisAngle(new z(Math.cos(e.dir),0,Math.sin(e.dir)),r)),e.t>.8)s.multiplyScalar((1-e.t)*5)}e.mesh.setMatrixAt(e.i,new de().compose(n,i,s)),e.mesh.instanceMatrix.needsUpdate=!0}for(let e=this.falling.length-1;e>=0;e--)if(this.falling[e].t>=1)this.falling.splice(e,1)}}var o1=.42;class Nc{theme;big;canvas=document.createElement("canvas");gl;scene=new po;cam=new Ze(36,1,1,260);sun=new Do;air=new Io;batches=new Map;world=new An;scenery=new vs;blocks=new vs;ground;chips=[];flights=[];mats={solid:Vi({}),rise:Vi({rise:!0}),sway:Vi({sway:!0}),clear:Vi({clear:.45}),depth:Vi({depth:!0}),depthRise:Vi({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(t,e){this.theme=t;this.big=e;this.gl=new vc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Ws,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=eo,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Ot(t.sky),this.scene.fog=new Ks(t.sky,...t.haze),this.sun.color.set(t.sun),this.sun.intensity=t.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(e?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(t.air),this.air.groundColor.set(t.earth),this.air.intensity=t.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(t,e,n="solid"){if(!this.batches.has(t))this.batches.set(t,new Dc(e().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(t){return this.batches.has(t)}at(t){return this.batches.get(t)}begin(){for(let t of this.batches.values())t.begin()}tile(t,e){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(t),o=Math.floor(e);return r<0||o<0||r>=n||o>=i?5:s[o*n+r]}height(t,e){let n=t-.5,i=e-.5,s=Math.floor(n),r=Math.floor(i),o=(h)=>h*h*(3-2*h),a=o(n-s),l=o(i-r),c=(h,u)=>this.tile(h,u)===2?o1:0;return(c(s,r)*(1-a)+c(s+1,r)*a)*(1-l)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*l}build(t){this.ground=t,this.world.traverse((I)=>{if(I instanceof ze)I.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:e,h:n,tiles:i,zone:s}=t,r=this.theme,o=11,a=2,l=e*a+1,c=n*a+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),p=[],g=(I)=>new Ot(I),x=r.soil.map((I)=>I.map(g)),m=r.hill.map((I)=>I.map(g)),f=r.rock.map(g),M=g(r.mud),y=g(r.road),_=g(r.bed),w=new Ot,E=new Ot;for(let I=0;I<c;I++)for(let D=0;D<l;D++){let L=D/a,N=I/a,B=I*l+D,k=Me(L/2.2,N/2.2,o),Z=Me(L/6,N/6,o+1),G=Me(L*1.7,N*1.7,o+2),q=!0,dt=!0,ut=0;w.setRGB(0,0,0);for(let[mt,rt]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let At=Math.max(0,Math.min(e-1,Math.floor(L+mt))),Ht=Math.max(0,Math.min(n-1,Math.floor(N+rt))),Ut=i[Ht*e+At],Zt=s[Ht*e+At]%x.length;if(Ut!==5)q=!1;if(Ut!==4)dt=!1;if(E.copy(x[Zt][0]).lerp(x[Zt][1],Math.max(0,Math.min(1,k*.75+Z*.7-.25))),Ut===2)E.copy(m[Zt][0]).lerp(m[Zt][1],k);else if(Ut===3)E.lerp(y,.55+G*.45);else if(Ut===1)E.lerp(M,.8+G*.2);else if(Ut===4)E.copy(_);else if(Ut===5)E.lerp(f[Zt],.8);w.add(E),ut++}w.multiplyScalar(1/ut*(.9+G*.2));let j=this.height(L,N)+(k-.5)*.07,Q=!q&&!dt&&this.touches(L,N,4),at=Q?(Me(L*1.1,N*1.1,o+3)-.5)*.8:0,yt=Q?(Me(L*1.1+30,N*1.1,o+4)-.5)*.8:0;if(h[B*3]=L+at,h[B*3+2]=N+yt,h[B*3+1]=q?j+.45+Z*.5+G*.3:dt?-.5:Q?-.06:j,u.set([w.r,w.g,w.b],B*3),d[B*2]=L/5,d[B*2+1]=N/5,D<l-1&&I<c-1)p.push(B,B+l,B+1,B+1,B+l,B+l+1)}let b=new Ee;b.setAttribute("position",new Be(h,3)),b.setAttribute("color",new Be(u,3)),b.setAttribute("uv",new Be(d,2)),b.setIndex(p),b.computeVertexNormals();let S=new ze(b,new di({vertexColors:!0,map:a1(this.gl)}));if(S.receiveShadow=!0,this.world.add(S),r.paving&&t.deco)this.pave(h,p,l,a);let v=new ze(new Fi(e*5,n*5).rotateX(-Math.PI/2),new di({color:f[0]}));v.position.set(e/2,-.3,n/2),this.world.add(v);let R=[],C=[];for(let I=0;I<n;I++)for(let D=0;D<e;D++){let L=!1;for(let B=-1;B<=1&&!L;B++)for(let k=-1;k<=1;k++)if(i[(I+B)*e+D+k]===4&&D+k>=0&&D+k<e)L=!0;if(!L)continue;let N=R.length/3;R.push(D,0,I,D,0,I+1,D+1,0,I,D+1,0,I+1),C.push(N,N+1,N+2,N+2,N+1,N+3)}if(C.length){let I=new Ee;I.setAttribute("position",new be(R,3)),I.setIndex(C),I.computeVertexNormals();let D=new ze(I,l1(r.water));D.position.y=-.15,D.receiveShadow=!0,this.world.add(D)}this.dress()}pave(t,e,n,i){let{w:s,h:r,tiles:o,zone:a}=this.ground,l=this.ground.deco,c=this.theme.paving,h=c.worn.map(([,p])=>new Ot(p)),u=t.length/3,d=this.world.children[0].geometry.getAttribute("normal");for(let p of c.types){let g=new Float32Array(u*4),x=new Float32Array(u*2),m=(w,E)=>w>=0&&E>=0&&w<s&&E<r&&l[E*s+w]===p&&o[E*s+w]<8&&o[E*s+w]!==4,f=[];for(let w=0;w<u;w++){let E=w%n/i,b=Math.floor(w/n)/i,S=Math.min(s-1,Math.floor(E)),v=Math.min(r-1,Math.floor(b)),R=a[v*s+S]%c.worn.length,C=[[0,0],[-1,0],[0,-1],[-1,-1]].filter(([D,L])=>{let N=Math.floor(E+(D?-.01:.01)),B=Math.floor(b+(L?-.01:.01));return!m(N,B)&&o[B*s+N]!==8&&o[B*s+N]!==10}).length,I=Me(E/1.8,b/1.8,33)*.75+Me(E/.7,b/.7,34)*.25;x[w*2]=E/4,x[w*2+1]=-b/4,g.set([h[R].r,h[R].g,h[R].b,Math.max(0,Math.min(1,(c.worn[R][0]-I)*5+.5))*(C?.45:1)],w*4)}for(let w=0;w<e.length;w+=6){let E=e[w];if(m(Math.floor(E%n/i+.01),Math.floor(Math.floor(E/n)/i+.01)))for(let b=0;b<6;b++)f.push(e[w+b])}if(!f.length)continue;let M=new Ee;M.setAttribute("position",new Be(t,3)),M.setAttribute("normal",d),M.setAttribute("color",new Be(g,4)),M.setAttribute("uv",new Be(x,2)),M.setIndex(f);let y=this.floors.get(p);if(!y)y=new Qs(c.draw(p)),y.wrapS=y.wrapT=qs,y.colorSpace=Ys,y.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.floors.set(p,y);let _=new ze(M,new di({vertexColors:!0,map:y,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));_.receiveShadow=!0,_.renderOrder=-1,this.world.add(_)}}floors=new Map;touches(t,e,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(t+i,e+s)===n)}dress(){let{w:t,h:e,tiles:n,zone:i}=this.ground,s=this.theme,r=pi(77),o=this.scenery=new vs,{solid:a,sway:l,depth:c}=this.mats,h=(y,_=a,w=c)=>y.map((E)=>o.kind(E().build(),_,w)),u=s.trees.map((y)=>h(y,l)),d=h(s.rocks),p=h(s.wall),[g,x,m]=h([s.prop,s.rubble,s.vein]),f=s.decor.map((y)=>h(y,l,null));for(let y=0;y<e;y++)for(let _=0;_<t;_++){let w=y*t+_,E=n[w],b=i[w],S=_+.5,v=y+.5,R=()=>(r()-.5)*.35,C=this.height(S,v);if(E===6){let I=u[b%u.length];o.put(I[Math.floor(r()*I.length)],w,S+R(),C,v+R(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(E===5){let I=3;for(let L=1;L<3&&I===3;L++)for(let[N,B]of[[L,0],[-L,0],[0,L],[0,-L]])if(this.tile(S+N,v+B)!==5){I=L;break}if(I>2&&r()<.45)continue;let D=.85+r()*.3+I*.1;o.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,S+R()*.5,I>1?.3:-.05,v+R()*.5,r()*6.3,D,D*(.8+I*.28+Me(_/3,y/3,5)*.7))}else if(s.dress&&(E===8||E===10))continue;else if(E===8){let I=Me(_/2.3,y/2.3,9);o.put(p[Math.min(p.length-1,Math.floor(I*1.15*p.length))],-1,S,C,v,Math.floor(r()*4)*Math.PI/2,1,.8+Me(_/1.7,y/1.7,4)*.65)}else if(E===10)o.put(g,-1,S,C,v,r()*6.3,1,.6+r()*.7);else if(E===9)o.put(x,w,S,C,v,r()*6.3,.9+r()*.25);else if(E<4&&E!==3&&E!==1&&r()<s.decorChance[b%s.decorChance.length]*(this.ground.deco?.[w]?.3:1)){let I=f[b%f.length];if(I.length)o.put(I[Math.floor(r()*I.length)],-1,S+R()*2,C,v+R()*2,r()*6.3,.7+r()*.6)}}for(let y=-7;y<e+7;y+=2)for(let _=-7;_<t+7;_+=2){if(_>-1&&y>-1&&_<t&&y<e)continue;let w=1.5+r()*.9;o.put(d[Math.floor(r()*d.length)],-1,_+r(),.1,y+r(),r()*6.3,w,w*(.9+r()*.7))}for(let[y,_]of this.ground.veins)o.put(m,_*t+y+1e6,y+1,this.height(y+1,_+1),_+1,r()*6.3,1);let M=this.blocks=new vs(18);s.dress?.({ground:this.ground,kind:(y,_)=>M.kind(y().build(),a,_?null:c),put:(y,_,w,E,b)=>M.put(y,-1,_,w,E,b,1),find:(y,_,w,E,b,S)=>M.put(y,_,w,E,b,S,1),height:(y,_)=>this.height(y,_)}),this.world.add(o.finish(),M.finish())}cover(t){this.blocks.drop(t,!0)}clear(t,e=!1){this.ground.tiles[t]=0,this.scenery.drop(t,e)}burst(t,e,n,i,s,r,o=.12,a=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=a*(.6+Math.random()*.6);this.chips.push({x:t,y:e,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:o*(.6+Math.random()*.7),color:new Ot(r[c%r.length]),g:l})}}effects(t){let e=this.at("chip");for(let n of this.chips){if(n.left-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=n.g*t,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)e.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=t*1e3;let s=Math.min(1,i.t/i.time),[r,o,a]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(o-i.y0)*s+l,u=i.z0+(a-i.z0)*s;if(s>=1){i.end?.(r,o,a),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,a-i.z0)||1,p=(o-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(a-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(p))}}render(t,e,n,i=0){if(Wi.uTime.value=(Wi.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(t*this.ratio)||this.canvas.height!==Math.round(e*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(t,e,!1);let s=this.eye,r=e-i,o=Math.tan(this.cam.fov*Math.PI/360),a=t/r,l=(a<1?s.span/a:s.span)/(2*o)*(e/r)*(a<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Wi.uTime.value*61)*c,u=Math.cos(Wi.uTime.value*53)*c;this.cam.aspect=t/e,this.cam.setViewOffset(t,e,0,i/2,t,e),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let p=Math.min(60,s.span*(a<1?.75/a:.75*a)+5),g=p*2/this.sun.shadow.mapSize.x,x=Math.round(s.x/g)*g,m=Math.round(s.y/g)*g,f=this.sun.shadow.camera;if(this.sun.position.set(x-22,40,m+13),this.sun.target.position.set(x,0,m),f.right!==p)f.left=f.bottom=-p,f.right=f.top=p,f.near=1,f.far=100,f.updateProjectionMatrix();this.scenery.tick(n),this.blocks.tick(n),this.effects(n);for(let M of this.batches.values())M.end();this.gl.render(this.scene,this.cam)}adapt(t){if(this.frames++,this.spent+=t,this.spent<2)return;let e=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=e<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new z;screen(t,e,n,i,s){return this.v.set(t,n,e).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(t,e,n,i){let s=0,r=0,o=0;for(let a=0;a<3;a++){this.v.set(t/n*2-1,-(e/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(o-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,o=this.height(s,r)}return[s,r]}portrait(t,e,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),o=this.at(t);r.width=r.height=e,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();o.begin(),o.add(0,0,0,-.5,1,new Ot(i),1,.6),o.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let a=o.mesh.geometry.boundingSphere??(o.mesh.geometry.computeBoundingSphere(),o.mesh.geometry.boundingSphere),l=new Ze(24,1,.1,60),c=a.radius*2.35/n+.4;return l.position.set(a.center.x+c*1.1,a.center.y+c*1.15,a.center.z+c*1.9),l.lookAt(a.center),this.gl.setPixelRatio(1),this.gl.setSize(e,e,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,o.begin(),o.end(),r}}function a1(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=pi(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(a,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(a+u>-c&&a+u<512+c&&l+d>-c&&l+d<512+c)h(a+u,l+d)};for(let a=0;a<120;a++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let p=i.createRadialGradient(u,d,0,u,d,l);p.addColorStop(0,`rgba(${c},${c},${c},${h})`),p.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=p,i.fillRect(u-l,d-l,l*2,l*2)})}for(let a=0;a<5200;a++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let o=new Qs(n);return o.wrapS=o.wrapT=qs,o.colorSpace=Ys,o.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),o}function l1(t){let e=new Ao({color:t,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return e.onBeforeCompile=(n)=>{n.uniforms.uTime=Wi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},e}var Fc=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],c1='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',h1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',Ms=(t,e)=>t.map((n,i)=>n?`<span class="good${e&&e[i]<n?" miss":""}">${Fc[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',u1='<svg viewBox="0 0 24 24" width="13" fill="currentColor" aria-hidden="true"><path d="M6 10V8a6 6 0 0 1 12 0v2h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm3 0h6V8a3 3 0 0 0-6 0z"/></svg>',mr=(t)=>t.toLocaleString("de",{maximumFractionDigits:1});class Oc{v;inset=0;ups=[];tab="new";held=!1;groups=[];root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(t){return this.root.querySelector(t)}constructor(t){this.v=t;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${h1}<span>Sprint</span></button><button class="main" data-b="menu">${c1}<span>Bauen</span><em hidden></em></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let e of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(e).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(e)=>{let n=e.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(e.preventDefault(),n.dataset.b==="run")t.send({c:"run"}),Nn(12);else if(n.dataset.c)t.send({c:n.dataset.c}),Nn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("pointerdown",()=>{this.held=!0},!0);for(let e of["pointerup","pointercancel"])window.addEventListener(e,()=>setTimeout(()=>{this.held=!1},80));this.root.addEventListener("click",(e)=>{this.held=!1;let n=e.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Ue("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="tab")this.tab=i.t==="up"?"up":"new",this.el(".b-build").scrollTop=0,this.show("build");else if(i.b==="look")t.picked=s,this.show("pick");else if(i.b==="grow")t.send({c:"up",id:s,...i.all?{all:1}:{}});else if(i.b==="path")t.send({c:"path",id:t.picked,k:s,...i.all?{all:1}:{}});else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")t.send({c:"up",id:t.picked});else if(i.b==="all")t.send({c:"up",id:t.picked,all:1});else if(i.b==="sell")t.send({c:"sell",id:t.picked}),this.cancel();else if(i.b==="tech")t.send({c:"tech",n:s});else if(i.b==="trade")t.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")t.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${t.name(Number(i.a))}`)})}set(t,e){let n=this.el(t);if(this.html.get(n)===e)return!1;return this.html.set(n,e),n.innerHTML=e,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let t of this.root.children)t.hidden=!t.classList.contains("b-toast");this.open=""}toast(t,e=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${ee(t)}</p>${e?`<small>${ee(e)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.tab="new",this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(t){let e=this.list()[t];if(e===void 0||!this.open_(e))return;this.v.choose(e),this.show("")}placed(){let t=this.v.game.defs.builds[this.v.placing];if(!t.shot||t.most)this.cancel()}show(t){if(this.open=t,t!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((t,e)=>t.hidden||t.from?[]:[e])}get gone_(){return this.s?.h[this.v.you]?.[5]===2}mine(t){let{builds:e}=this.v.game.defs;return Object.values(this.s.b).filter((n)=>(e[n[0]].id===t||e[n[0]].from===t)&&n[5]===this.v.you&&n[7]).length}open_(t){let e=this.v.game.defs.builds[t];return(!e.need||this.mine(e.need)>0)&&(!e.most||Object.values(this.s.b).filter((n)=>n[0]===t&&n[5]===this.v.you).length<e.most)&&!this.gone_}update(t){this.s=t,this.group(t);let e=this.v,{you:n,game:i}=e,s=i.defs,r=n>=0&&!t.over,o=i.info(t,e),a=t.r[n],l=r?i.grab?.(t,e)??null:null;if(this.el(".b-top").hidden=t.over,t.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(a?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${a.map((g,x)=>`<span class="good">${Fc[x]}${g}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${ee(o.title)}</b><small>${ee(o.text)}</small></span></div>`+(a?`<div class="chip" aria-label="Herzen">${d1(t.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||e.placing>=0||!!this.open,this.el(".b-acts .run").hidden=this.gone_,this.el(".b-acts .main").classList.toggle("up",this.gone_),this.el(".b-acts .main span").textContent=this.gone_?"Ausbauen":"Bauen";let c=n>=0?t.h[n][8]:0;this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0);let h=this.el(".b-acts .main em");if(h.hidden=!this.ups.length,h.textContent=String(this.ups.length),this.el(".b-grab").hidden=!l,l){let g=this.el(".b-grab button");if(g.dataset.c=l.c,this.set(".b-grab button",`${ee(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||e.placing>=0)e.placing=-1,this.open=""}let u=r&&!l?i.tip(t,e):"";if(u!==this.tipText)this.tipText=u,this.tipUntil=performance.now()+14e3,this.set(".b-tip",u?`<p>${ee(u)}</p>`:"");this.el(".b-tip").hidden=!u||performance.now()>this.tipUntil||!!this.open||e.placing>=0;let d=this.el(".b-list");if(d.hidden=n>=0,n<0)this.set(".b-list",t.h.map((g,x)=>`<div class="${g[5]?"out":""}"><span class="dot" style="background:${dn[e.lobby.seats[x]?.color??7]}"></span><span>${ee(e.name(x))}</span><small>${t.k[x][0]} erlegt</small></div>`).join(""));let p=this.el(".b-mode");if(p.hidden=!(r&&e.placing>=0&&!this.open),!p.hidden){let g=s.builds[e.placing],x=g.size===1&&!g.shot&&!g.lure;this.set(".b-mode",`<div><b>${ee(g.name)}</b>${Ms(_s(g,0,this.factor(e.placing,0)),a)} ${x?"Felder antippen oder Linie ziehen":g.vein?"Goldader antippen":g.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(t,e,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,t,e,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}group(t){let e=this.v,n=t.h[e.you],i=t.r[e.you],s=new Map;if(this.groups=[],this.ups=[],!n||e.you<0)return;let r=(o)=>Math.hypot(t.b[o][1]-n[0],t.b[o][2]-n[1]);for(let o in t.b){let a=Number(o),l=t.b[a],c=e.game.defs.builds[l[0]];if(l[5]!==e.you||!l[7])continue;let h=s.get(l[0])??{k:l[0],n:0,id:0,lv:0,same:0,busy:0,any:a,cost:null,path:0};if(s.set(l[0],h),h.n++,l[3]>t.b[h.any][3])h.any=a;if(l[6]<100){h.busy++;continue}if(!c.cost[l[3]+1]){if(c.into&&(!h.path||r(a)<r(h.path)))h.path=a;continue}if(!h.id||l[3]<h.lv)h.id=a,h.lv=l[3],h.same=1;else if(l[3]===h.lv){if(h.same++,r(a)<r(h.id))h.id=a}}for(let o of s.values()){if(o.id){let a=t.b[o.id];if(o.path=0,o.cost=_s(e.game.defs.builds[o.k],o.lv+1,this.factor(o.k,o.lv+1,a[1],a[2])),o.cost&&Fn(i,o.cost))this.ups.push(o.id)}else if(o.path&&this.ways(o.k,o.path).some(([,a])=>Fn(i,a)))this.ups.push(o.path);this.groups.push(o)}this.groups.sort((o,a)=>o.k-a.k)}ways(t,e){let{builds:n}=this.v.game.defs,i=this.s.b[e];return(n[t].into??[]).map((s)=>{let r=n.findIndex((o)=>o.id===s);return[r,_s(n[r],0,this.factor(r,0,i[1],i[2]))]})}build(t){let e=this.el(".b-build");if(e.hidden=!t||this.open!=="build",e.hidden||this.held)return;let n=this.v,i=n.game.defs,s=this.s.r[n.you],r=this.gone_?"up":this.tab,o=(h,u,d)=>`<button data-b="tab" data-t="${h}" aria-pressed="${r===h}">${u}${d?`<em>${d}</em>`:""}</button>`,a=e.scrollTop,l=`<header><div class="b-tabs">${this.gone_?"":o("new","Neu bauen",0)}${o("up","Ausbauen",this.ups.length)}</div><button data-b="close" aria-label="Schließen">×</button></header>`,c="";if(r==="new"){let h=0,u=this.list().map((d,p)=>{let g=i.builds[d],x=_s(g,0,this.factor(d,0)),m=this.open_(d),f=Fn(s,x),M=g.need&&!this.mine(g.need)?i.builds.find((_)=>_.id===g.need):null;if(m&&f)h++;let y=M?`<small>${u1}erst ${ee(M.name)} bauen</small>`:m?Ms(x,s):`<small>${(g.most??1)>1?`alle ${g.most} gebaut`:"hast du schon"}</small>`;return`<button data-b="pick" data-n="${p}" data-i="${d}-0" class="${m&&f?"can":"no"}"${m?"":" disabled"} title="${ee(g.text)}"><kbd>${p<10?(p+1)%10:""}</kbd><span><b>${ee(g.name)}</b>${g.short?`<small>${ee(g.short)}</small>`:""}<span class="price">${y}</span></span></button>`}).join("");c=`${l}<p class="b-hint">${h?"<i></i>Umrandet: kannst du jetzt bauen":"Dafür reicht es gerade nicht. Was fehlt, ist rot."}</p><div class="b-grid">${u}</div>`}else{let h=this.groups.map((u)=>{let d=i.builds[u.k],p=`${ee(d.name)}${u.n>1?` <small>×${u.n}</small>`:""}`;if(u.path){let _=this.s.b[u.path],w=this.ways(u.k,u.path);return`<li class="${w.some(([,b])=>Fn(s,b))?"can":""}"><button class="look" data-b="look" data-n="${u.path}" data-i="${u.k}-${_[3]}" aria-label="${ee(d.name)} ansehen"></button><span><b>${p}</b><small>Wird zu ${w.map(([b])=>ee(i.builds[b].name)).join(" oder ")}</small></span><span class="do"><button class="yes" data-b="look" data-n="${u.path}">Weg wählen</button></span></li>`}if(!u.id||!u.cost){let _=this.s.b[u.any];return`<li class="off"><button class="look" data-b="look" data-n="${u.any}" data-i="${u.k}-${_[3]}" aria-label="${ee(d.name)} ansehen"></button><span><b>${p}</b><small>${u.busy?"wird gerade ausgebaut":d.hp.length>1?`Stufe ${_[3]+1}, höchste Stufe`:"hat nur eine Stufe"}</small></span></li>`}let g=Fn(s,u.cost),x=this.stats(u.k,u.lv).filter((_)=>_[2]!==void 0&&_[2]!==_[1]),[m,f,M,y]=x.find((_)=>_[0]!=="Haltbarkeit"&&_[0]!=="Reichweite")??x[0]??["",0,0,""];return`<li class="${g?"can":""}"><button class="look" data-b="look" data-n="${u.id}" data-i="${u.k}-${u.lv},${u.k}-${u.lv+1}" aria-label="${ee(d.name)} ansehen"></button><span><b>${p}</b><small>Stufe ${u.lv+1} → ${u.lv+2}${u.same<u.n?` (${u.same} davon)`:""}</small><small class="gain">${m} ${mr(f)} → ${mr(M)}${y}</small></span><span class="do"><button class="yes" data-b="grow" data-n="${u.id}"${g?"":" disabled"} aria-label="${ee(d.name)} ausbauen"><span>Ausbauen</span>${Ms(u.cost,s)}</button>${u.same>1?`<button data-b="grow" data-all="1" data-n="${u.id}"${g?"":" disabled"}>Alle ${u.same} ausbauen</button>`:""}</span></li>`}).join("");c=`${l}<p class="b-hint">${h?"Mit dem Preis baust du eins aus, und zwar das nächste bei dir. Auch Antippen in der Burg geht.":"Hier steht alles, was du gebaut hast. Bau zuerst etwas."}</p><ul class="b-grow">${h}</ul>`}if(this.set(".b-build",c)){for(let h of e.querySelectorAll("[data-i]"))h.prepend(...h.dataset.i.split(",").map((u)=>{let[d,p]=u.split("-").map(Number);return Uc(n.icon(d,p))}));e.scrollTop=a}}stats(t,e){let n=this.v.game.defs.builds[t],i=!!n.cost[e+1],s=(r,o,a="")=>[r,o(e),i?o(e+1):void 0,a];return[s("Haltbarkeit",(r)=>n.hp[r]),s("Schaden",(r)=>n.shot?.[r].dmg),s("Reichweite",(r)=>n.shot?.[r].range),s(this.v.game.burn??"Gift je Sekunde",(r)=>{let o=n.shot?.[r].burn?.[0];return o&&Math.round(o)}),s("Schüsse je Sekunde",(r)=>n.shot&&Math.round(10/n.shot[r].every)/10),s("Ziele zugleich",(r)=>n.shot?.[r].multi),s("Springt weiter auf",(r)=>n.shot?.[r].chain),s("Umkreis",(r)=>n.shot?.[r].splash&&Math.round(n.shot[r].splash*10)/10),s("Betäubt",(r)=>n.shot?.[r].stun&&Math.round(n.shot[r].stun*10)/10," s"),s("Bremst um",(r)=>{let o=n.shot?.[r].slow?.[0];return o===void 0?void 0:Math.round((1-o)*100)}," %"),...this.v.game.defs.goods.map((r,o)=>s(`${r} je Sekunde`,(a)=>n.make?.[a][o]||void 0)),s(`${this.v.game.defs.goods[n.take?.good??1]} je Sekunde`,(r)=>n.take?.rate[r]),s("Flickt je Sekunde",(r)=>n.mend?n.mend.share[r]*100:void 0," %"),s("Türme: Schaden +",(r)=>n.aura?.dmg&&Math.round(n.aura.dmg[r]*100)," %"),s("Türme: Tempo +",(r)=>n.aura?.rate&&Math.round(n.aura.rate[r]*100)," %"),s("Türme: Reichweite +",(r)=>n.aura?.range&&Math.round(n.aura.range[r]*100)," %"),s("Stacheln",(r)=>n.thorns?.[r]),s("Türme schneller um",(r)=>n.drill?Math.round((n.drill[r]-1)*100):void 0," %")]}sheet(t){let e=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(e.hidden=!t||this.open!=="goods"&&!(this.open==="pick"&&n.picked),e.hidden||this.held)return;let r=i.r[n.you],o=n.game.lab(i,n),a=(b)=>`<header><h2>${b}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=e.scrollTop,c=()=>`<ul>${s.goods.flatMap((b,S)=>s.goods.map((v,R)=>S===R?"":`<li><span>${Vo[0]} ${b} gegen ${Vo[1]} ${v}</span><button data-b="trade" data-a="${S}" data-n="${R}"${o&&r[S]>=Vo[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let b=n.lobby.seats.map((S,v)=>v===n.you?"":`<li><span><b>${ee(S.name)}</b>${i.r[v].map((R,C)=>`${R} ${s.goods[C]}`).join(", ")}</span>${s.goods.map((R,C)=>`<button data-b="gift" data-a="${v}" data-n="${C}" aria-label="${Pc} ${s.goods[C]} schenken"${r[C]>0?"":" disabled"}>${Fc[C].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${a("Vorräte")}<p>${Pc} verschenken: auf den Rohstoff tippen.</p><ul>${b}</ul><p style="margin-top:12px">${o?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${o?c():""}`))e.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],p=h[5]===n.you,g=u.cost[d+1]?_s(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,x=p?Object.values(i.b).filter((b)=>b[0]===h[0]&&b[5]===n.you&&b[3]<=d).length:0,m=this.stats(h[0],d).map(([b,S,v,R])=>S===void 0?"":`<span>${b} ${mr(S)}${R}${v!==void 0&&v!==S?` <i>→ ${mr(v)}${R}</i>`:""}</span>`).join(""),f=p&&o&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${ee(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((b,S)=>{let v=i.tech[n.you][S],R=b.cost[v];return`<li><span><b>${ee(b.name)} ${v}/${b.cost.length}</b>${ee(b.text)}</span>${R?`<button data-b="tech" data-n="${S}"${Fn(r,R)?"":" disabled"}>${Ms(R,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",M=n.game.note?.(i,n,n.picked)??"",y=p&&!g,_=(b)=>this.stats(b,0).filter((S)=>S[1]!==void 0).map(([S,v,,R])=>`<span>${S} ${mr(v)}${R}</span>`).join(""),w=!u.into||!p?"":y?`<p class="b-fork">${h[6]<100?`Im Bau, ${h[6]} %`:"Wähl einen Weg. Danach gibt es kein Zurück, aber fünf weitere Stufen."}</p><div class="b-ways">${this.ways(h[0],n.picked).map(([b,S])=>{let v=s.builds[b],R=Fn(r,S)&&h[6]>=100,C=Object.values(i.b).filter((I)=>I[0]===h[0]&&I[5]===n.you&&!u.cost[I[3]+1]&&I[6]>=100).length;return`<article data-w="${b}-0"><div><b>${ee(v.name)}</b><p>${ee(v.text)}</p></div><div class="stats">${_(b)}</div><button class="yes" data-b="path" data-n="${b}"${R?"":" disabled"}>Wählen ${Ms(S,r)}</button>${C>1?`<button data-b="path" data-all="1" data-n="${b}"${R?"":" disabled"}>Für alle ${C}</button>`:""}</article>`}).join("")}</div>`:`<p class="b-fork">Nach Stufe ${u.hp.length} wählst du: <b>${u.into.map((b)=>ee(s.builds.find((S)=>S.id===b).name)).join("</b> oder <b>")}</b>.</p>`,E=`${a(`${ee(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${ee(u.text)}${M&&M!=="lab"?` ${ee(M)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${p?"":` Gehört ${ee(n.name(h[5]))}.`}</p>${u.hp.length>1?`<div class="steps">${u.hp.map((b,S)=>`<figure data-l="${S}"${S===d?' class="on"':S<d?' class="done"':""}><figcaption>${S+1}</figcaption></figure>`).join("")}</div>`:""}<div class="stats">${m}</div>${w}${p?`<div class="row">${g?`<button class="yes" data-b="up"${h[6]<100||!Fn(r,g)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${Ms(g,r)}`}</button>${x>1?`<button data-b="all"${Fn(r,g)?"":" disabled"}>Alle ${x} ausbauen</button>`:""}`:u.hp.length>1&&!u.into?`<button disabled>${h[6]<100?`Im Bau, ${h[6]} %`:"Höchste Stufe"}</button>`:""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${f}`;if(this.set(".b-sheet",E)){for(let b of e.querySelectorAll(".steps [data-l]"))b.prepend(Uc(n.icon(h[0],Number(b.dataset.l))));for(let b of e.querySelectorAll(".b-ways [data-w]"))b.prepend(Uc(n.icon(Number(b.dataset.w.split("-")[0]),4)));e.scrollTop=l}}}var Uc=(t)=>{let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e},d1=(t)=>Array.from({length:pr},(e,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${t>=n+.95?"#ff5470":t>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var kc=new Ot("#ffffff");class zc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];waves=[];me=null;constructor(t){this.game=t;let e=document.createElement("style");e.textContent=ef,document.head.append(e),window.burg=this}get you(){return this.lobby.you}send(t){window.kit.send({t:"in",...t})}name(t){return this.lobby.seats[t]?.name??"?"}start(t,e){this.lobby=e,this.seen=0,this.land={...t,tiles:Wo(t.tiles),zone:Wo(t.zone),deco:t.deco?Wo(t.deco):void 0},this.taken=new Int32Array(t.w*t.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=this.waves.length=0,this.placing=-1,this.picked=0,this.me=null;let n=e.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new Nc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[o,a]of Object.entries({...rf(),...this.game.more}))i.model(o,a);i.model("hero",()=>sf(this.game.hat)),r.forEach((o,a)=>i.model("m"+a,this.game.mobs[o.id])),s.forEach((o,a)=>{if(!o.from)i.model("g"+a,()=>this.game.build(o.id,0),"clear")}),this.panel??=new Oc(this),this.icons.clear(),s.forEach((o,a)=>{if(!o.from)this.icon(a,0)})}if(this.stage.build(this.land),this.drawMini(),this.colors=e.seats.map((i)=>new Ot(dn[i.color])),this.stage.eye.x=t.w/2,this.stage.eye.y=t.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}icon(t,e){let n=`b${t}-${e}`,i=this.icons.get(n);if(!i)this.stage.model(n,()=>this.game.build(this.game.defs.builds[t].id,e),"rise"),this.icons.set(n,i=this.stage.portrait(n,128,1.3,"#ffb52e"));return i}icons=new Map;snap(t,e){if(this.lobby=e,this.s=t,e.seats.length!==this.colors.length||this.seen===0)this.colors=e.seats.map((n)=>new Ot(dn[n.color]));for(let n in t.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in t.b){let i=t.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++){let o=(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size;this.taken[o]=Number(n),this.stage.cover(o)}}if(this.picked&&!t.b[this.picked])this.picked=0;for(let n of t.ev)this.happen(n,t);this.panel.update(t)}near(t,e){let n=Math.hypot(t-this.stage.eye.x,e-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(t,e,...n){let i=this.near(t,e);if(i>.06)Ue(n[0],n[1],n[2],n[3],n[4]*i)}float(t,e,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:t,y:e,z:s,text:n,color:i,t:0})}happen(t,e){let[n,i,s,r,o,a]=t,l=this.stage,c=this.game.defs;if(n==="shot"){let h=e.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,p=h[2]+u.size/2,g=this.tower(String(i)),x=this.game.fly[u.id],m=l.height(d,p)+(u.size>1?1.3:1.25+h[3]*.1);if(g.aim=Math.atan2(r-p,s-d),g.kick=1,!x){this.bolts.push({a:[d,m+.15,p],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,p,"sawtooth",1900,240,.16,.06);return}let[f,M,y]=x,_=(u.shot?.[h[3]].splash??0)>0,w=[s,.4,r];if(l.flights.push({kind:f,x0:d,y0:m,z0:p,arc:M*Math.min(1,Math.hypot(s-d,r-p)/5),t:0,time:Math.max(60,o),size:y,to:()=>{let E=this.bodies.get("m"+a);if(E)w[0]=E.x,w[2]=E.y,w[1]=l.height(E.x,E.y)+.45;return w},end:(E,b,S)=>{let v=f==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:f==="poison"?["#8be04a","#c9ff8a"]:f==="mud"?["#6b4a2b","#8a6238"]:f==="fire"?["#ff8a2a","#ffd24a","#5a3a2a"]:f==="bees"?["#ffd24a","#2b2118"]:_?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(E,b,S,_?12:3,_?3.2:1.6,v,_?.14:.07,.5),_)this.play(E,S,"noise",700,90,.28,.16)}}),u.size>1||M>1)this.play(d,p,"noise",420,120,.16,.1);else this.play(d,p,"triangle",520,210,.07,.05)}else if(n==="pulse"){let h=e.b[i];if(!h)return;let u=h[1]+.5,d=h[2]+.5;this.tower(String(i)).kick=1,this.waves.push({x:u,y:d,r:s,t:0}),l.burst(u,.15,d,10,3,["#e0cfa8","#c9ad7a"],.1,.45,1),this.play(u,d,"triangle",130,92,.7,.16),this.play(u,d,"sine",262,250,.5,.06)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,o)+.5,o],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),o===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),o===this.you)Nn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Ue("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${o} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Ue("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Ue("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(t,e,this)}tower(t){let e=this.towers.get(t);if(!e)this.towers.set(t,e={aim:.6,kick:0,hit:0,hp:100});return e}draw(t,e,n,i,s,r){if(!this.stage)return;let o=this.stage,a=innerWidth,l=innerHeight,c=l>a&&this.you>=0,h=c?l-e.h:0,u=this.game.defs;this.size={w:a,h:l,lift:h*.62},o.begin(),i.h.forEach((g,x)=>{let m=n.h[x]??g,f=Math.hypot(g[0]-m[0],g[1]-m[1])>3,M=f?g[0]:Gi(m[0],g[0],s),y=f?g[1]:Gi(m[1],g[1],s),_=this.body("h"+x,M,y,g[4],r,7.5),w=g[3];if(x===this.you)this.me=g[5]===2?this.castle(i)??{x:M,y}:{x:M,y};let E=this.standing(M,y),b=w>1?1-Xi()*(w===4?2.4:1.8)%1:0;if(w>1&&b<.12&&_.act<=0){_.act=.3;let v=M+Math.cos(g[2])*.7,R=y+Math.sin(g[2])*.7;o.burst(v,E+.5,R,2,1.3,w===2?["#c99a5c","#7da044"]:w===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(M,y,w===2?"noise":"triangle",w===2?800:900,w===2?200:500,.06,.07)}if(_.act-=r,!(g[6]&&!g[5]&&Math.sin(Xi()*22)>.2))o.at("hero").add(M,E,y,-Ac(m[2],g[2],s),1,this.colors[x]??kc,_.phase,_.walk,b,_.hit,1,g[5]&&this.game.lies?1.35:0);if(g[7]&&Math.random()<r*30)o.burst(M,.1,y,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let g in i.m){let x=i.m[g],m=n.m[g]??x,f=Gi(m[1],x[1],s),M=Gi(m[2],x[2],s),y=u.mobs[x[0]],_=this.body("m"+g,f,M,x[4],r,4.6/Math.sqrt(y.size+.2));if(d.add("m"+g),x[5]&16&&_.act<=0)_.act=1;if(_.act>0)_.act=Math.max(0,_.act-r*2.6);let w=x[5]&1?this.game.muddy?3:1.2:x[5]&2?2.2:Math.min(1,_.hit),E=o.height(f,M)+(y.fly?1.25+Math.sin(Xi()*2.5+Number(g))*.12:0);if(o.at("m"+x[0]).add(f,E,M,-Ac(m[3],x[3],s),1,kc,_.phase,_.walk,_.act,w,1,x[5]&4?Math.sin(Xi()*30)*.05:0),x[5]&8){if(Math.random()<.6)o.burst(f-Math.cos(x[3]),.15,M-Math.sin(x[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(y.size>.8&&_.walk>.5&&Math.sin(_.phase)>.97){let b=this.near(f,M);if(y.size>1)o.shake=Math.max(o.shake,.3*b);this.play(f,M,"sine",62,34,.14,.2)}}for(let g of this.bodies.keys())if(g[0]==="m"&&!d.has(g))this.bodies.delete(g);for(let g in i.b){let x=i.b[g],m=u.builds[x[0]],[f,M]=Bc(m)?this.joint(x[1],x[2]):[void 0,0],y=`b${x[0]}-${x[3]}${f===void 0?"":"-"+f}`,_=x[1]+m.size/2,w=x[2]+m.size/2,E=this.tower(g);if(!o.has(y))o.model(y,()=>this.game.build(m.id,x[3],f),"rise");E.kick=Math.max(0,E.kick-r*5),E.hit=Math.max(0,E.hit-r*5);let b=m.size>1&&!m.shot?-1.5708:M*-1.5708;o.at(y).add(_,o.height(_,w),w,b,1,this.colors[x[5]]??kc,x[7]?1:x[6]/100,E.aim,E.kick,E.hit*.7)}for(let g of this.towers.keys())if(!i.b[g])this.towers.delete(g);let p=i.q[this.you];if(p)for(let g=1;g<p.length;g+=3)this.phantom(p[g],p[g+1],p[g+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),o.render(a,l,r,this.size.lift),this.overlay(t,i,r)}castle(t){let e=0,n=0,i=0;for(let s in t.b){let r=t.b[s];if(r[5]===this.you)e++,n+=r[1],i+=r[2]}return e?{x:n/e+.5,y:i/e+.5}:null}joint(t,e){let{w:n,h:i,tiles:s}=this.land,r=(h,u)=>{if(h<0||u<0||h>=n||u>=i)return 2;let d=this.taken[u*n+h],p=d?this.game.defs.builds[this.s.b[d]?.[0]]:null;return p?Bc(p)?2:p.size===1?1:0:s[u*n+h]===8||s[u*n+h]===5?2:0},o=r(t+1,e),a=r(t,e+1),l=r(t-1,e),c=r(t,e-1);return Xd(o+Math.min(l,1)>1&&o>0,a+Math.min(c,1)>1&&a>0,l+Math.min(o,1)>1&&l>0,c+Math.min(a,1)>1&&c>0)}phantom(t,e,n,i){let s=this.game.defs.builds[t].size/2,r=Bc(this.game.defs.builds[t]);this.stage.at("g"+t).add(e+s,this.stage.height(e+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[t].shot?-1.5708:r?this.joint(e,n)[1]*-1.5708:0,1,new Ot(i),1,.6,0,0)}standing(t,e){let n=this.taken[Math.floor(e)*this.land.w+Math.floor(t)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(t%1,1-t%1,e%1,1-e%1)*4);return this.stage.height(t,e)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(t,e,n,i,s,r){let o=this.bodies.get(t);if(!o)this.bodies.set(t,o={x:e,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let a=Math.min(.5,Math.hypot(e-o.x,n-o.y)),l=a/Math.max(s,.001);return o.phase+=a*r,o.walk+=(Math.min(1,l/1.2)-o.walk)*Math.min(1,s*10),o.x=e,o.y=n,o.hit=i<o.hp?1:Math.max(0,o.hit-s*7),o.hp=i,o}keep(t,e,n){let i=Math.min(e/2,Math.max(0,n));return Math.max(i,Math.min(e-i,t))}camera(t,e){let n=this.stage.eye,i=(d)=>1-Math.exp(-e*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[p,g]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],x=Math.hypot(p-n.x,g-n.y)>14,m=x?1:i(this.fingers.size?30:9);n.x+=(p-n.x)*m,n.y+=(g-n.y)*m,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=e,s.until<=0||s.mob&&!t.m[s.mob]&&s.until>1.5){let d=1.5,p=s.mob;s.mob="";for(let g in t.m){let x=t.m[g],m=x[5]&16?1.5:0;for(let f in t.m){let M=t.m[f];if(Math.abs(M[1]-x[1])<6&&Math.abs(M[2]-x[2])<6)m+=r[M[0]].size}if(m<1)continue;for(let f in t.b){let M=t.b[f];if(Math.abs(M[1]-x[1])<4&&Math.abs(M[2]-x[2])<4){m+=2;break}}for(let f of t.h)if(!f[5]&&Math.hypot(f[0]-x[1],f[1]-x[2])<6)m+=2;if(g===p)m+=1;if(m>d)d=m,s.mob=g}if(!s.mob){s.i=(s.i+1)%t.h.length;for(let g=0;g<t.h.length&&t.h[s.i][5];g++)s.i=(s.i+1)%t.h.length}s.until=s.mob?6:9}let o=t.m[s.mob],a=[...t.h[s.i]??[]];if(!o&&!a.length)return;if(!o){let d=0,p=0,g=0;for(let x in t.b){let m=t.b[x];if(m[5]===s.i)d++,p+=m[1],g+=m[2]}if(d>2)a[0]=p/d+.5,a[1]=g/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(o?o[1]:a[0],this.land.w,l-5),h=this.keep(o?o[2]:a[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(t,e,n){return this.stage.screen(t,e,n+this.stage.height(t,e),this.size.w,this.size.h)}ring(t,e,n,i,s,r="",o=2,a=[]){t.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(e+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?t.lineTo(h.x,h.y):t.moveTo(h.x,h.y)}if(t.setLineDash(a),r)t.fillStyle=r,t.fill();t.lineWidth=o,t.strokeStyle=s,t.stroke(),t.setLineDash([])}guide(t,e,n,i,s,r=1.4){let o=this.at(e,n,r),{w:a,h:l,lift:c}=this.size,u=l-c-20,p=Math.max(13,Math.min(18,a/30));if(o.on&&o.x>26&&o.x<a-26&&o.y>96&&o.y<u){ys(t,i,o.x,o.y-8+Math.sin(Xi()*4)*3,p,s),t.fillStyle=s,t.beginPath(),t.moveTo(o.x-6,o.y+5),t.lineTo(o.x+6,o.y+5),t.lineTo(o.x,o.y+13),t.fill();return}if(!this.me)return;let g=Math.atan2(n-this.me.y,e-this.me.x),x=a/2,m=(96+u)/2,f=Math.min((a/2-26-14)/Math.max(.01,Math.abs(Math.cos(g))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(g)))),M=x+Math.cos(g)*f,y=m+Math.sin(g)*f;t.save(),t.translate(M,y),t.rotate(g),t.fillStyle=s,t.strokeStyle="rgba(0,0,0,.6)",t.lineWidth=3,t.beginPath(),t.moveTo(15,0),t.lineTo(-7,-11),t.lineTo(-2,0),t.lineTo(-7,11),t.closePath(),t.stroke(),t.fill(),t.restore();let _=t.measureText(i).width/2+8;ys(t,i,Math.max(_,Math.min(a-_,M-Math.cos(g)*30)),y-Math.sin(g)*26+(Math.abs(Math.sin(g))<.5?20:0),p*.85,s)}arrow(t,e,n,i){t.save(),t.globalAlpha=.75,t.lineCap=t.lineJoin="round";for(let[s,r]of[[i*1.1,"rgba(20,12,4,.5)"],[i*.5,"#ffeec2"]])t.lineWidth=s,t.strokeStyle=r,t.beginPath(),t.moveTo(e-i,n+i*.45),t.lineTo(e,n-i*.45),t.lineTo(e+i,n+i*.45),t.stroke();t.restore()}bar(t,e,n,i,s,r,o=5){t.fillStyle="rgba(10,8,6,.72)",t.beginPath(),t.roundRect(e-i/2-1,n-1,i+2,o+2,3),t.fill(),t.fillStyle=r,t.beginPath(),t.roundRect(e-i/2,n,Math.max(2,i*s),o,2),t.fill()}overlay(t,e,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&e.b[this.picked]){let r=e.b[this.picked],o=i.builds[r[0]],a=r[1]+o.size/2,l=r[2]+o.size/2,c=o.shot?.[r[3]],h=c?.range??o.take?.reach??o.mend?.reach??o.aura?.reach??o.lure;if(this.ring(t,a,l,o.size*.72,"#ffffff","",3),h)this.ring(t,a,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],o=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.aura?.reach??r.lure;if(this.grid(t,r.size),this.ghost&&o)this.ring(t,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,o,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[a,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+a])this.ring(t,a+1,l+1,1.25+Math.sin(Xi()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(e,this,t);for(let r=this.marks.length-1;r>=0;r--){let o=this.marks[r];if(o.t+=n*2.4,o.t>1){this.marks.splice(r,1);continue}this.ring(t,o.x,o.y,.5*(1-o.t)+.08,`rgba(160,255,140,${1-o.t})`,"",3)}for(let r in e.b){let o=e.b[r],a=i.builds[o[0]];if(o[4]>=99&&o[6]>=100)continue;let l=this.at(o[1]+a.size/2,o[2]+a.size/2,a.size>1?1.9:1.5);if(!l.on)continue;let c=(a.size>1?44:28)*s;if(o[4]<99)this.bar(t,l.x,l.y,c,o[4]/100,o[4]>55?"#8fd65c":o[4]>25?"#ffc640":"#ff5a3c");if(o[6]<100)this.bar(t,l.x,l.y-8,c,o[6]/100,"#7fc8ff",4)}if(!e.over&&this.placing<0&&!this.picked&&this.me)for(let r of this.panel.ups){let o=e.b[r];if(!o)continue;let a=i.builds[o[0]],l=o[1]+a.size/2,c=o[2]+a.size/2;if(Math.hypot(l-this.me.x,c-this.me.y)>4.5)continue;let h=this.at(l,c,a.size>1?1.5:1.2);if(h.on)this.arrow(t,h.x,h.y-(o[4]<99?13:0),4.5*s)}for(let r=this.waves.length-1;r>=0;r--){let o=this.waves[r];if(o.t+=n*2.2,o.t>=1){this.waves.splice(r,1);continue}this.ring(t,o.x,o.y,o.r*(.25+.75*o.t),`rgba(255,214,110,${.8*(1-o.t)})`,`rgba(255,214,110,${.12*(1-o.t)})`,4*(1-o.t)+1)}for(let r in e.m){let o=e.m[r],a=this.bodies.get("m"+r),l=i.mobs[o[0]];if(!a||o[4]>=100&&!l.boss)continue;let c=this.at(a.x,a.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(t,c.x,c.y,(20+l.size*42)*s,o[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)ys(t,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}e.h.forEach((r,o)=>{let a=this.bodies.get("h"+o);if(!a)return;let l=this.at(a.x,a.y,1.45+this.standing(a.x,a.y)-this.stage.height(a.x,a.y));if(!l.on)return;if(ys(t,this.name(o),l.x,l.y,Math.max(11,13.5*s),xs(dn[this.lobby.seats[o]?.color??7],.25)),!r[5]&&r[4]<pr)this.bar(t,l.x,l.y+10,34*s,r[4]/pr,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let o=this.bolts[r];if(o.t+=n*5,o.t>=1){this.bolts.splice(r,1);continue}let a=this.stage.screen(o.a[0],o.a[2],o.a[1],this.size.w,this.size.h),l=this.stage.screen(o.b[0],o.b[2],o.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-a.x,l.y-a.y)*.1;for(let[u,d]of[[7*s,`rgba(${this.game.spark?.[0]??"120,170,255"},${.35*(1-o.t)})`],[2.4*s,`rgba(${this.game.spark?.[1]??"235,245,255"},${1-o.t})`]]){t.beginPath(),t.moveTo(a.x,a.y);for(let p=1;p<c;p++)t.lineTo(Gi(a.x,l.x,p/c)+Math.sin(o.seed*7+p*12.9+Math.floor(o.t*4)*3)*h,Gi(a.y,l.y,p/c)+Math.cos(o.seed*5+p*7.7+Math.floor(o.t*4)*5)*h);t.lineTo(l.x,l.y),t.lineWidth=u,t.strokeStyle=d,t.lineJoin="round",t.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let o=this.floats[r];if(o.t+=n*.9,o.t>=1){this.floats.splice(r,1);continue}let a=this.at(o.x,o.y,o.z+o.t*.9);t.globalAlpha=Math.min(1,(1-o.t)*2),ys(t,o.text,a.x,a.y,Math.max(13,16*s),o.color),t.globalAlpha=1}if(!e.over)this.minimap(t,e)}grid(t,e){let n=this.ghost?{x:this.ghost[0]+e/2,y:this.ghost[1]+e/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);t.lineWidth=1;for(let o=r-i;o<=r+i;o++)for(let a=s-i;a<=s+i;a++){let l=o*this.land.w+a,c=Math.hypot(a+.5-n.x,o+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[a,o],[a+1,o],[a+1,o+1],[a,o+1]].map(([u,d])=>this.at(u,d,.03));t.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,t.beginPath(),h.forEach((u,d)=>d?t.lineTo(u.x,u.y):t.moveTo(u.x,u.y)),t.closePath(),t.stroke()}}drawMini(){this.mini=Hc(this.land,this.game.map)}minimap(t,e){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,o=i/this.land.w;this.miniAt={x:s,y:r,s:i},t.save(),t.beginPath(),t.roundRect(s,r,i,i,10),t.globalAlpha=.93,t.fillStyle="#000",t.fill(),t.clip(),t.imageSmoothingEnabled=!1,t.drawImage(this.mini,s,r,i,i),t.globalAlpha=1;for(let a in e.b){let l=e.b[a],c=this.game.defs.builds[l[0]].size;t.fillStyle=dn[this.lobby.seats[l[5]]?.color??7],t.fillRect(s+l[1]*o,r+l[2]*o,Math.max(1.6,c*o),Math.max(1.6,c*o))}if(Math.sin(Xi()*7)>-.3)for(let a of this.game.marks?.(e,this)??[])t.strokeStyle=a.c,t.lineWidth=n?4:2.5,t.beginPath(),t.arc(s+a.x*o,r+a.y*o,n?11:6,0,7),t.stroke();for(let a in e.m){let l=e.m[a],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);t.fillStyle="#ff2a1e",t.beginPath(),t.arc(s+l[1]*o,r+l[2]*o,c,0,7),t.fill()}e.h.forEach((a,l)=>{t.fillStyle=dn[this.lobby.seats[l]?.color??7],t.strokeStyle=l===this.you?"#fff":"#000",t.lineWidth=1.5,t.beginPath(),t.arc(s+a[0]*o,r+a[1]*o,l===this.you?4:n?5:3,0,7),t.fill(),t.stroke()}),t.restore(),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=1.5,t.beginPath(),t.roundRect(s,r,i,i,10),t.stroke()}allowed(t,e,n){let i=this.game.defs.builds[t];return Qd(this.land,(s)=>this.taken[s]>0,i,e,n)&&(this.game.may?.(this.s,this,t,e,n)??!0)}spot(t,e){return this.stage.pick(t,e,this.size.w,this.size.h)}aim(t,e){let[n,i]=this.spot(t,e),s=this.game.defs.builds[this.placing],r=tf(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[t,e]=this.ghost,n=e*this.land.w+t;if(this.painted.has(n))return;if(!this.allowed(this.placing,t,e)){if(!this.painted.size)this.float(t+.5,e+.5,"geht hier nicht","#ff8f7a",.6),Ue("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:t,y:e}),Nn(10)}choose(t){this.placing=t,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let t=this.game.defs.builds[this.placing];return t.size===1&&!t.shot&&!t.lure}listen(){let t=document.querySelector("#view"),e=this.fingers;t.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{t.setPointerCapture(i.pointerId)}catch{}if(e.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,e.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),t.addEventListener("pointermove",(i)=>{let s=e.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,o=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(e.size===2){let[a,l]=[...e.values()],c=Math.hypot(a.x-l.x,a.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let a=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*a)),this.look.y=Math.max(-16,Math.min(16,this.look.y-o*a*1.2))}});let n=(i,s)=>{let r=e.get(i.pointerId);e.delete(i.pointerId);let o=this.pinch>0;if(!r||o){if(!e.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let a=this.painted.size;if(this.place(),this.painted.size>a)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};t.addEventListener("pointerup",(i)=>n(i,!0)),t.addEventListener("pointercancel",(i)=>n(i,!1)),t.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(t,e){let n=this.miniAt;if(t>n.x&&t<n.x+n.s&&e>n.y&&e<n.y+n.s){let o=this.land.w/n.s;this.go((t-n.x)*o,(e-n.y)*o);return}let[i,s]=this.spot(t,e),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,o]=this.spot(t,e+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(o)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Ue("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(t,e){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:t,y:e}),this.marks.push({x:Math.floor(t)+.5,y:Math.floor(e)+.5,t:0}),this.look.x=this.look.y=0}input(t){if(t.aEdge)this.panel.menu();if(t.bEdge)this.send({c:"run"});if(Math.hypot(t.x,t.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(t.x*20)/20,y:Math.round(t.y*20)/20}}result(t,e){return this.lobby=e,this.s=t,this.panel.hide(),this.game.result(t,this)}zone(t,e){return this.land.zone[Math.floor(e)*this.land.w+Math.floor(t)]??0}}var Bc=(t)=>t.id==="wall"||t.from==="wall",Xi=()=>performance.now()/1e3;function Hc(t,e,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:o,veins:a}=t,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=e[o[h]%e.length];c.fillStyle=u===4?n:u===5?xs(d,-.5):u===6?xs(d,-.3):u===8||u===10?"#3b3a3d":u===1?xs(d,-.4):u===3?xs(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of a)c.fillRect(h*2,u*2,4,4);return l}var Ss=[{id:"turm",name:"Wachturm",perk:"Türme schießen 25 % weiter"},{id:"tempel",name:"Tempel",perk:"Magie-Türme machen 40 % mehr Schaden"},{id:"schmiede",name:"Schmiede",perk:"Bauen und Ausbauen 20 % billiger"},{id:"bergwerk",name:"Bergwerk",perk:"Zwei Adern, Goldminen bringen 50 % mehr"},{id:"kloster",name:"Kloster",perk:"Gebäude flicken sich von selbst"},{id:"wasser",name:"Wasserburg",perk:"Wassergraben, Mauern halten 50 % mehr aus"},{id:"arena",name:"Arena",perk:"60 % mehr Gold für erlegte Gegner"},{id:"archiv",name:"Archiv",perk:"Forschen ohne Werkstatt und zum halben Preis"}];var af=2;var lf=7,cf=["Moor","Frosthang","Wüste","Dornwald"],Gc=10.5,Zo=(t,e,n,i)=>Array.from({length:n},(s,r)=>{let o=Math.round(t*e**r);return{dmg:o,...i(o,r)}}),Jo={goods:["Gold","Holz","Stein"],start:[110,80,60],store:{6:110,7:4200,9:260},builds:[{id:"fire",name:"Herdfeuer",short:"Erobert eine Ruine",text:"Erobert eine Ruine. Nur im Umkreis könnt ihr bauen. Das erste ist umsonst.",size:2,secs:3,socket:!0,hp:[900,1800,3600],cost:[[180,90,90],[140,80,80],[360,180,180]]},{id:"wall",name:"Mauer",short:"Schließt Lücken",text:"Schließt Lücken. Gegner gehen lieber einen Umweg, solange es einen gibt.",size:1,secs:1,hp:[200,520,1200,2700,6e3],cost:[[0,0,7],[8,0,10],[22,0,18],[60,10,32],[140,20,65]]},{id:"bow",name:"Bogenturm",short:"Gegen Boden und Luft",text:"Trifft Boden und Luft. Schwach gegen Panzer.",size:1,secs:2.2,hp:[160,280,460,760,1200],cost:[[40,20,0],[40,20,5],[90,35,12],[190,60,25],[400,110,50]],shot:Zo(9,1.95,5,(t,e)=>({way:"pfeil",range:5.8+e*.25,every:.8,speed:15}))},{id:"mortar",name:"Mörser",short:"Sprengt Gruppen",text:"Sprengt Gruppen und knackt Panzer. Nur am Boden.",size:1,secs:3.4,hp:[200,340,560,900],cost:[[100,20,40],[120,20,45],[270,40,90],[560,80,170]],shot:Zo(30,2.05,4,(t,e)=>({way:"wucht",range:6.8+e*.3,every:2.2,speed:8,splash:1.5+e*.1,ground:!0}))},{id:"frost",name:"Frostkristall",short:"Bremst Gegner",text:"Bremst alles in der Nähe seines Ziels, auch in der Luft.",size:1,secs:2.8,hp:[150,260,430],cost:[[70,10,35],[95,15,40],[210,25,80]],shot:[[8,.6],[18,.5],[40,.4]].map(([t,e],n)=>({way:"magie",dmg:t,range:5.4+n*.4,every:1.5,speed:12,splash:1.3+n*.25,slow:[e,2.2]}))},{id:"rune",name:"Runenstein",short:"Blitze springen",text:"Blitze springen von Gegner zu Gegner. Gut gegen Geister und Dornen.",size:1,secs:3.4,hp:[180,300,500,820],cost:[[120,10,60],[140,10,60],[310,25,110],[640,50,210]],shot:Zo(20,2,4,(t,e)=>({way:"magie",range:5.6+e*.25,every:1.5,speed:0,chain:2+e}))},{id:"kettle",name:"Giftkessel",short:"Vergiftet lange",text:"Wirkt langsam, aber lange. Gut gegen alles mit viel Leben.",size:1,secs:2.8,hp:[170,290,480],cost:[[80,45,10],[110,50,15],[240,100,30]],shot:[[10,9],[22,21],[48,48]].map(([t,e],n)=>({way:"magie",dmg:t,range:5+n*.4,every:1.7,speed:9,splash:1.1+n*.2,burn:[e,4],ground:!0}))},{id:"shop",name:"Werkstatt",short:"Schaltet Neues frei",text:"Schaltet die Balliste, Forschung und Tauschen frei.",size:2,secs:5,most:1,hp:[360],cost:[[80,60,40]]},{id:"bolt",name:"Balliste",short:"Schießt weit und hart",text:"Sehr weit, sehr hart, langsam. Gut gegen Trolle und Könige.",size:1,secs:4,need:"shop",hp:[200,340,560,900],cost:[[150,60,30],[180,60,35],[380,120,70],[760,220,130]],shot:Zo(85,2.1,4,(t,e)=>({way:"pfeil",range:9+e*.5,every:2.7,speed:22}))},{id:"mine",name:"Goldmine",short:"Bringt Gold",text:"Muss auf eine Goldader.",size:2,secs:4,vein:!0,hp:[280,440,720,1150],cost:[[0,40,0],[60,30,10],[150,60,25],[330,110,50]],make:[[2.4,0,0],[4.4,0,0],[7.5,0,0],[12,0,0]]},{id:"saw",name:"Sägewerk",short:"Bringt Holz",text:"Fällt Bäume im Umkreis.",size:2,secs:4,hp:[260,420,700],cost:[[35,10,10],[55,25,10],[130,55,25]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:7.5}},{id:"quarry",name:"Steinmetz",short:"Bringt Stein",text:"Trägt Schutthaufen im Umkreis ab. Der Platz wird frei.",size:2,secs:4,hp:[280,450,750],cost:[[35,20,0],[60,30,5],[140,60,15]],take:{tile:9,good:2,rate:[1.4,2.5,4.2],reach:8.5}},{id:"hut",name:"Bauhütte",short:"Repariert von selbst",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[280,450,720],cost:[[70,40,30],[120,50,40],[260,90,80]],mend:{share:[.008,.015,.026],reach:5.5}}],mobs:[{id:"slime",name:"Schlickling",hp:78,speed:1.9,size:.42,dmg:14,every:1.2,gold:8,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"blob",name:"Schlicktropfen",hp:24,speed:2.5,size:.25,dmg:5,every:1,gold:2,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"wolf",name:"Frostwolf",hp:48,speed:3.5,size:.4,dmg:12,every:.9,gold:7,bite:1,soft:{pfeil:1.2}},{id:"troll",name:"Eistroll",hp:420,speed:1.5,size:.75,dmg:70,every:1.8,gold:38,bite:2,big:!0,soft:{pfeil:.85,magie:1.25}},{id:"beetle",name:"Panzerkäfer",hp:100,speed:2.05,size:.48,dmg:22,every:1.3,gold:11,bite:1,soft:{pfeil:.45,wucht:1.4}},{id:"scorpion",name:"Dünenskorpion",hp:300,speed:2.1,size:.7,dmg:48,every:1.3,gold:32,bite:1.5,big:!0,soft:{pfeil:.6,wucht:1.25}},{id:"thorn",name:"Dornling",hp:92,speed:2.3,size:.42,dmg:17,every:1.1,gold:9,bite:1,soft:{magie:1.3,wucht:.8}},{id:"raven",name:"Aschenkrähe",hp:46,speed:2.9,size:.35,dmg:11,every:1,gold:9,bite:.5,fly:!0},{id:"ghost",name:"Mauergeist",hp:130,speed:1.8,size:.42,dmg:24,every:1.4,gold:16,bite:1,fly:!0,soft:{pfeil:.35,magie:1.6}},{id:"king",name:"Steinkönig",hp:6500,speed:1.25,size:1.35,dmg:320,every:2.2,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.8,wucht:1.1}}],techs:[{id:"dmg",name:"Scharfe Spitzen",text:"Türme +18 % Schaden",cost:[[90,30,20],[220,70,50],[480,150,100],[950,280,200]]},{id:"wall",name:"Alter Mörtel",text:"Gebäude +22 % Haltbarkeit",cost:[[70,20,60],[180,50,130],[400,100,260],[820,200,450]]},{id:"yield",name:"Gute Werkzeuge",text:"Minen, Sägewerke, Steinmetze +20 %",cost:[[90,40,20],[220,90,50],[460,180,100]]},{id:"hero",name:"Langbogen",text:"Ihr selbst schießt 60 % stärker und lauft 6 % schneller",cost:[[60,30,10],[150,60,20],[320,120,50],[650,240,100]]}]};var hf=9;var uf=[{id:"vierlande",name:"Vier Lande",water:1,rough:1,hills:1},{id:"flut",name:"Nach der Flut",water:2.1,rough:.8,hills:.7},{id:"hochland",name:"Hochland",water:.4,rough:1.35,hills:1.9}];var f1=[["    #####    ","  ##^^^^##r  "," #^^^^^^^^#r "," #^^VV^^^^#  ","#^^^VV^^^^^# ","#^^^^^SS^^^# ","#^^^^^SS^^^# ","#^^^^^^^^^^# "," #^^^^^^^^#  "," r#^^^^^^#r  ","  ###^^##r   ","    r^^r     "],[" ##..#####..## "," #...........# ","r#.o..o.o..o.#r","r#...........# "," #X....SS..VV# ","  .....SS..VV# "," #...........# "," #.o..o.o..o.#r"," #...........#r"," ##r#######r## "],["########r    ","#......#rr   ","#.VV...######","#.VV........#","#F.....#....#","####.###.SS.#"," r#......SS.#","  #......#..#","rr..........#"," r#......#..#","  ###..#####r","    r..r     "],["  ######### "," ##......## ","##.VV..VV.##","#..VV..VV..#","#..........#","#r...SS...r#","##...SS...##"," #........# "," ##......## ","  ##r..r##  ","   #r..r#   "],["######.######","#...........#","#.C.C.C.C.C.#","#...r...r...#","#.C.......C.#","#.....SS....#","......SS.....","#.C.......C.#","#...r.VVr...#","#.C.C.VVC.C.#","#...........#","#############"],[" ~~~~~..~~~~~~ ","~~~####..####~~","~~##........##~","~~#..VV......#~","~~#..VV...r..#~","~~#.....SS...#~","~~#.r...SS...#~","~~#..........#~","~~##........##~","~~~#####..###~~"," ~~~~~~~..~~~~ "],["    ###..###    ","  ###......###  "," ##..........## "," #............# ","#.....r........#","#..........VV..#",".......SS..VV...",".......SS.......","#..............#","#....r.........#"," #.........r..# "," ##..........## ","  ###......###  ","    ###..###    "],["############ ","#..........# ","#.BBBB.BBB.#r","#..........#r","#.BBB..SS... ","#......SS... ","#.BBB......# ","#.......VV.# ","#.BBBB..VV.#r","#..........# ","#####..##### "]],p1=(t,e)=>{let n=t;for(let i=0;i<e;i++)n=Array.from({length:n[0].length},(s,r)=>n.map((o)=>o[r]).reverse().join(""));return n},m1=(t)=>t<=4?74:t<=6?82:90;function df(t,e,n){let i=uf.find((v)=>v.id===t)??uf[0],s=pi(n),r=m1(e),o=r/2,a=new Uint8Array(r*r),l=new Uint8Array(r*r),c=new Uint8Array(r*r),h=[],u=(v,R)=>R*r+v;for(let v=0;v<r;v++)for(let R=0;R<r;R++){let C=u(R,v),I=R+.5-o,D=v+.5-o,L=Math.hypot(I,D),N=Math.atan2(D,I)+(Me(R/8,v/8,n)-.5)*.9,B=L<7+Me(R/4,v/4,n+7)*3?4:N<-Math.PI/2||N>Math.PI?0:N<0?1:N<Math.PI/2?2:3;l[C]=B;let k=Math.min(R,v,r-1-R,r-1-v);if(k<2+Me(R/4,v/4,n+5)*2){a[C]=B===0&&k<2?4:5;continue}if(B===4){if(a[C]=L<7.5?3:0,L<7.5)c[C]=L<3.4?3:1;continue}let Z=Me(R/6,v/6,n+1),G=Me(R/5+50,v/5,n+2),q=Me(R/8,v/8+50,n+3),dt=[.3,.16,.05,.12][B]*i.water,ut=[.03,.13,.08,.03][B]*i.rough,j=[.26,.27,.1,.42][B],Q=[.02,.2,.2,.1][B]*i.hills;if(Z>1-dt-.1)a[C]=4;else if(B===0&&Z>.62-dt*.3)a[C]=1;else if(q>1-ut-.1)a[C]=5;else if(G>1-j-.1&&s()<(B===2?.5:.84))a[C]=6;else if(Me(R/9+20,v/9+20,n+4)>.86-Q)a[C]=2}let d=(v,R,C=0)=>{a[v]=R,c[v]=C};for(let v=4;v<r-4;v++)for(let[R,C]of[[v,4],[v,r-5],[4,v],[r-5,v]])if(Me(R/5,C/5,n+9)>.3)d(u(R,C),8,1);let p=Math.floor(o),g=Math.floor(s()*4);for(let v=0;v<4;v++)for(let R=7;R<p-4;R++)for(let C=-3;C<=2;C++){let I=v<2?p-1-R:p+R,D=v%2?I:p+C,L=v%2?p+C:I,N=u(D,L);if(!(C===-3||C===2)){d(N,3,1);continue}if(a[N]>=4)d(N,0);if((R-8)%3||R>p-8)continue;if(v===g&&C===-3)d(N,10),h.push([D+.5,L+.5,4,v%2]);else{let k=s();if(k<.72)d(N,10,6);else if(k<.9)d(N,9)}}for(let v=0;v<4;v++){let R=v<2?6:r-7,C=v%2===1;for(let I of[-3,2])d(C?u(R,p+I):u(p+I,R),10);h.push(C?[R+.5,p,5,1]:[p,R+.5,5,0])}for(let[v,R,C]of[[-6,-6,3],[5,-6,2],[-6,5,2],[5,5,3]])d(u(p+v,p+R),10),h.push([p+v+.5,p+R+.5,C,v<0?0:2]);let x=[0,1,2,3,4,6,7];for(let v=x.length-1;v>0;v--){let R=Math.floor(s()*(v+1));[x[v],x[R]]=[x[R],x[v]]}x.splice(Math.floor(s()*2),0,5);let m=(v)=>v===1||v===4||v===7,f=()=>{let v=[],R=(I,D,L,N)=>I>6&&D>6&&I+L<r-6&&D+N<r-6&&Math.hypot(Math.max(0,Math.abs(I+L/2-o)-L/2),Math.max(0,Math.abs(D+N/2-o)-N/2))>9&&(I>p+3||I+L<p-3)&&(D>p+3||D+N<p-3)&&!M.some((B)=>{let k=Math.max(I-B.x,0,B.x-I-L),Z=Math.max(D-B.y,0,B.y-D-N);return Math.hypot(k,Z)<B.r+1.6})&&![[6,6],[r-7,6],[r-7,r-7],[6,r-7]].some(([B,k])=>Math.hypot(Math.max(I-B,0,B-I-L),Math.max(D-k,0,k-D-N))<5)&&!v.some(([B,k,Z,G])=>I<B+Z+1&&B<I+L+1&&D<k+G+1&&k<D+N+1),C=(I,D,L,N)=>{v.push([I,D,L,N]);for(let B=D-1;B<=D+N;B++)for(let k=I-1;k<=I+L;k++){let Z=u(k,B);if(a[Z]>=4||a[Z]===2)d(Z,0)}};for(let I of[0,1,0,7])for(let D=0;D<60;D++){let L=8+Math.floor(s()*(r-18)),N=8+Math.floor(s()*(r-18));if(!R(L,N,2,2))continue;C(L,N,2,2);for(let[B,k]of[[0,0],[1,0],[0,1],[1,1]])d(u(L+B,N+k),10);h.push([L+1,N+1,I,Math.floor(s()*4)]);break}for(let I=0;I<r*9;I++){let D=4+Math.floor(s()*5),L=4+Math.floor(s()*4),N=7+Math.floor(s()*(r-14-D)),B=7+Math.floor(s()*(r-14-L));if(!R(N,B,D,L))continue;C(N,B,D,L);let k=[];for(let Q=0;Q<D;Q++)k.push([Q,0],[Q,L-1]);for(let Q=1;Q<L-1;Q++)k.push([0,Q],[D-1,Q]);let Z=D>6?3+Math.floor(s()*(D-6)):-1,G=1+Math.floor(s()*(L-2)),q=1+Math.floor(s()*(D-2)),dt=q===Z?q-1:q,ut=s()<.5?0:L-1,j=s()<.5?1+Math.floor(s()*(L-2)):-1;for(let Q=1;Q<L-1;Q++)for(let at=1;at<D-1;at++){let yt=s();d(u(N+at,B+Q),at===Z&&Q!==G?8:yt<.05?6:yt<.12?9:0,at===Z&&Q!==G?0:2)}for(let[Q,at]of k){if(at===ut&&Q===dt||Q===D-1&&at===j){d(u(N+Q,B+at),0,2);continue}let yt=Me((N+Q)/2.6,(B+at)/2.6,n+11);d(u(N+Q,B+at),yt>.24?8:yt>.17?9:0,yt>.24?0:0)}}},M=[],y=[],_=[];x.forEach((v,R)=>{let C=Math.floor(R/2),I=-Math.PI+(C+.5)*(Math.PI/2)+(R%2?.4:-.4)+(s()-.5)*.12,D=r*(.315+s()*.05),L=Math.floor(s()*4),N=p1(f1[v],L),B=N.length,k=N[0].length,Z=(mt,rt)=>Math.max(5,Math.min(r-5-rt,Math.round(mt-rt/2))),G=Z(o+Math.cos(I)*D,k),q=Z(o+Math.sin(I)*D,B),dt={x:0,y:0,r:Math.max(k,B)/2,kind:v,gates:[],inner:[]},ut=!1,j=[];for(let mt=q-2;mt<q+B+2;mt++)for(let rt=G-2;rt<G+k+2;rt++){let At=u(rt,mt);if(a[At]>=4&&a[At]!==10&&Me(rt/2,mt/2,n)<.75)d(At,0)}for(let mt=0;mt<B;mt++)for(let rt=0;rt<k;rt++){let At=N[mt][rt],Ht=u(G+rt,q+mt);if(At===" ")continue;let Ut=v===3||v===0?0:2,Zt=[2,3,0,0,0,2,5,3][v];if(At==="#")d(Ht,8,Zt);else if(At==="B")d(Ht,8,4);else if(At==="C"||At==="o")d(Ht,10,6);else if(At==="r")d(Ht,9,Ut);else if(At==="F"||At==="X")d(Ht,10),h.push([G+rt+.5,q+mt+.5,At==="F"?6:3,L]);else if(At==="^"||At==="~")d(Ht,At==="^"?2:4);else if(At==="V")d(Ht,7);else d(Ht,0,Ut);if(At==="V"&&!j.some(([it,ft])=>rt-it<2&&rt>=it&&mt-ft<2))y.push([G+rt,q+mt]),j.push([rt,mt]);if(At==="S"&&!ut)ut=!0,_.push([G+rt,q+mt]),dt.x=G+rt+1,dt.y=q+mt+1}let Q=(mt)=>{let rt=mt%r-G,At=Math.floor(mt/r)-q;return rt>0&&At>0&&rt<k-1&&At<B-1&&N[At][rt]!==" "&&N[At][rt]!=="~"},at=[u(dt.x,dt.y)],yt=new Set(at);for(let mt of at)for(let rt of[1,r,-1,-r]){let At=mt+rt;if(!yt.has(At)&&Q(At)&&a[At]<4)yt.add(At),at.push(At)}if(dt.inner=at,m(v))for(let mt=-3;mt<3;mt++)for(let rt=-3;rt<3;rt++){let At=u(dt.x+rt,dt.y+mt);if(a[At]===0&&c[At]===2&&Math.hypot(rt+.5,mt+.5)<3)c[At]=3}M.push(dt)}),f();let w=[[6,6],[r-7,6],[r-7,r-7],[6,r-7]],E=u(Math.floor(o),Math.floor(o));for(let[v,R]of w)for(let C=-2;C<=2;C++)for(let I=-2;I<=2;I++)a[u(v+I,R+C)]=0;let b=a.slice();Kd(a,r,E,[...w.map(([v,R])=>u(v,R)),...M.map((v)=>u(v.x,v.y))],!0);for(let v=0;v<r*r;v++)if(a[v]!==b[v])c[v]=a[v]===3?c[v]||1:0;for(let v of M){v.inner=v.inner.filter((R)=>a[R]<4);for(let R of v.inner)if(a[R]===3)a[R]=0;jd(a,r,E,v)}let S=Array.from({length:Math.max(8,e)},(v,R)=>{let C=R/Math.max(8,e)*Math.PI*2;return[o+Math.cos(C)*3,o+Math.sin(C)*3]});return{w:r,h:r,tiles:a,zone:l,veins:y,sockets:_,spots:M,starts:S,doors:w,deco:c,relics:h.filter(([v,R,C,I])=>(C===5?[-3,2]:[0]).every((D)=>{let L=u(Math.floor(v)+(I%2?0:D),Math.floor(R)+(I%2?D:0));return a[L]===10&&!c[L]}))}}var se="#bdac86",$t="#cfbf9b",Fe="#94855f",Wc="#71644c",Qn="#3d352b",De="#3d8780",gi="#6f9a82",tn="#b8704a",mi="#7a5a3c",On="#9b7750",bi="#efe3c2",qi=(t)=>{let e=Math.sin(t*127.1+11.3)*43758.5;return e-Math.floor(e)},$e=(t)=>{t(1),t(-1)};var ff=[.42,1,1.72,1.9],Vc={0:.46,1:.86,2:.64,3:.52,5:.6};function Es(t,e,n,i,s,r,o,a){let l=qi(a*3.7);if(e===1)t.brick(r*.96,.1,o*1.06,"#f3f8fc",n,i+.03,s,{},.045);else if(e===2){if(l>.5)t.ball(.3,"#dfbd7e",n+(l-.75)*.6,.02,s+o*.62,{s:[1.5,.55,1]})}else if(l>(e===4?.6:.3)){let c=e===3?"#4d5f2c":"#5f7f3c",h=e===3?"#7d8a40":"#98b75c";if(t.ball(.2,c,n+(l-.6)*.5,i,s,{top:h,s:[1.25,.4,o/.4*.9]}),l>.7)for(let u=0;u<4;u++){let d=n-r*.36+(u+qi(a*3+u)*.8)*r*.2,p=i*(.15+qi(a*5+u)*.6);t.box(.045,p,.03,c,d,i-p/2,s+o/2+.03);for(let g=.1;g<p;g+=.15)t.box(.12,.09,.03,(u+Math.round(g*9))%2?c:h,d+(qi(g*50+u)-.5)*.08,i-g,s+o/2+.05,{rot:[.2,0,.785]})}}}function g1(t,e,n,i,s){let r=new vt,o=Vc[e],a=ff[t]*(e===2?1.35:1),l=(d)=>qi(i*17+t*5+d),c=t===2?a*.42:a;if(r.box(s,.16,o+.12,Fe,0,.08,0),!(t===2||e===5&&t===3))r.box(s,a,o,se,0,a/2,0);else{let d=e===5?.3:c,p=s*.3,g=a*.72;r.box(s,d,o,se,0,d/2,0).box(.03,g,o*.5,Qn,0,g/2,0,{s:[p*2/.03,1,.1]}),$e((x)=>r.box(s/2-p,a-d,o,se,x*(s/4+p/2),d+(a-d)/2,0)),r.brick(p*2+.16,.08,o+.14,$t,0,d+.02,0,{},.02);for(let x=0;x<5;x++){let m=x/4*Math.PI;r.box(.13,.17,o+.07,x%2?Fe:$t,Math.cos(m)*(p+.03),g-.16+Math.sin(m)*.19,0,{rot:[0,0,m-1.571]})}r.box(s,a-g-.02,o,se,0,(a+g)/2+.06,0)}if(t===3&&e!==1)r.box(s,.15,o+.03,De,0,a*.78,0),$e((d)=>r.box(s,.045,o+.09,$t,0,a*.78+d*.1,0)),$e((d)=>{for(let p=0;p<3;p++)if(l(p+d*4)>.4)r.box(.09,.09,.02,bi,(p-1)*s*.3,a*.78,d*(o/2+.02),{rot:[0,0,.785]})});if(e===1){if(r.box(s,.1,o+.06,$t,0,a*.55,0),t>0)$e((d)=>r.box(.2,a*.9,.1,Fe,0,a*.45,d*(o/2+.03)))}if(e===2&&t===3)$e((d)=>r.box(.1,.5,.03,Qn,0,a*.5,d*(o/2+.005)));$e((d)=>{for(let p=0;p<2+t;p++){let g=l(p*3+d*7),x=(l(p+d)-.5)*s*.8,m=.24+g*Math.max(.05,c-.45);r.box(.2,.1,.04,g>.5?$t:Fe,x,m,d*(o/2+.005))}if(e===0&&t!==0&&l(20+d)>.45)for(let p=0;p<4;p++)r.box(.15,.065,.02,p%2?tn:"#a3603f",p%2*.1-.2*d,.34+p*.075,d*(o/2+.004))});let u=Math.round(s*4);for(let d=0;d<u;d++){let p=l(d*5+2),g=p*(t===0?.3:.44)-.1;if(g>.03)r[p>.55?"brick":"box"](s/u+.005,g+.08,o*(.72+l(d)*.26),p>.6?$t:se,(d+.5)*(s/u)-s/2,a+g/2-.02,(l(d+9)-.5)*.08,{},.03)}return Es(r,n,0,a+.02,0,s,o,i+t*7+e),r}function b1(t,e,n,i,s){let r=new vt,o=Vc[e]+(e===1?.2:.1),a=ff[t]*(e===2?1.35:1)+.07;r.box(o+.14,.2,o+.14,Fe,0,.1,0).brick(o,a,o,se,0,a/2,0,{},.03);for(let l=0;l*.34+.34<a;l++)r.box(o+.05,.15,o+.05,l%2?$t:se,0,.36+l*.34,0);if(t===3)r.brick(o+.14,.1,o+.14,$t,0,a+.02,0,{},.03);if(r.brick(o*.55,.22,o*.7,$t,-o*.16,a+.12,o*.08,{rot:[0,i,.06]},.04),i%2)r.brick(o*.4,.16,o*.4,se,o*.24,a+.06,-o*.2,{rot:[.1,.5,0]},.04);if(s)r.brick(.34,.24,.28,$t,o*.72,.12,o*.5,{rot:[.1,.7,0]},.04).brick(.24,.18,.22,se,-o*.6,.09,o*.72,{rot:[0,.3,.1]},.04);return Es(r,n,0,a+.05,0,o,o,i+t*3),r}var ws=(t,e,n,i,s,r,o=$t,a={})=>t.cyl(e,e,n,10,o,i,s,r,{jitter:.16,...a});function x1(t,e){let n=new vt().brick(.72,.14,.72,Fe,0,.07,0,{},.03).cyl(.29,.33,.1,12,$t,0,.19,0),i=[5,3,1][t];for(let r=0;r<i;r++)ws(n,.235-r*.006,.4,0,.44+r*.41,0,r%2?se:$t),n.cyl(.215,.215,.02,10,Fe,0,.645+r*.41,0);let s=.24+i*.41;if(t===0)n.cyl(.33,.23,.14,10,De,0,s+.07,0).brick(.66,.13,.66,$t,0,s+.2,0,{},.03),$e((r)=>n.cyl(.1,.1,.68,8,$t,r*.27,s+.1,0,{rot:[1.571,0,0]})),n.brick(.44,.16,.5,se,.05,s+.34,0,{rot:[0,.2,.05]},.04),Es(n,e,0,s+.43,0,.5,.5,5);else{if(n.cyl(.05,.225,.2,7,se,.06,s+.08,.03),ws(n,.22,.4,.5,.2,.34,se,{rot:[1.571,0,.5]}),t===2)ws(n,.22,.42,.28,.2,.72,$t,{rot:[1.571,0,.35]}),ws(n,.2,.34,-.5,.18,.3,$t,{rot:[1.571,0,-.7]});Es(n,e===1?4:e,0,s,0,.4,.4,9+t)}return n}function y1(t){let e=new vt,n=(o)=>qi(t*23+o),i=[4,3,2][t%3],s=i*.4+.1,r=[tn,De,bi,"#8c6a3f","#c9a860"];e.box(1,.12,.56,Fe,0,.06,0).box(1,s,.08,Wc,0,s/2,0),$e((o)=>e.brick(.09,s+n(o+2)*.3,.52,se,o*.46,s/2+.05,0,{},.02));for(let o=0;o<i;o++){let a=.12+o*.4,l=o===i-1||n(o)>.75;e.box(l?.5:.9,.055,.5,$t,l?-.2:0,a+.37,0,{rot:[0,0,l?-.16:0]}),$e((c)=>{for(let h=0;h<6;h++){let u=n(o*11+h*3+c*2);if(u<.3)continue;let d=r[Math.floor(u*50)%5],p=-.36+h*.145;if(u>.8)e.cyl(.05,.05,.19,7,bi,p,a+.06,c*.14,{rot:[1.571,0,0]});else e.box(.085,.2+u*.1,.17,d,p,a+.13+u*.05,c*.14,{rot:[0,0,u>.66?.28:0]})}})}return e}var Ko=(t,e,n,i,s,r=tn)=>t.brick(.2,.045,.28,r,e,n,i,s,.015).box(.13,.05,.03,"#7f4a30",e,n+.003,i,s),jo=(t,e,n,i,s,r,o={})=>{let a=(c)=>n+c*s,l={...o,pivot:[0,0,0]};t.cyl(.14*s,.07*s,.2*s,9,r,e,a(.1),i,l).cyl(.07*s,.14*s,.13*s,9,r,e,a(.265),i,l).cyl(.085*s,.065*s,.07*s,9,r,e,a(.36),i,l).cyl(.142*s,.142*s,.035*s,9,r===tn?bi:De,e,a(.19),i,l)},_1=(t,e,n,i)=>{for(let s=0;s<5;s++){let r=s*1.3;t.box(.11,.025,.08,s%2?i:"#9a5b3c",e+Math.cos(r)*.17,.03+s%2*.02,n+Math.sin(r)*.15,{rot:[.3,r,.35]})}},v1={shelf:()=>{let t=new vt;$e((e)=>t.brick(.06,1.15+e*.14,.26,mi,-.06,.6,e*.36-.02,{rot:[e*.05+.06,0,.05]},.012));for(let[e,n,i,s]of[[.24,.02,.72,0],[.62,-.28,.52,.13],[.96,.2,.44,-.16]])t.brick(.28,.045,i,On,-.05,e,s,{rot:[n,0,0]},.012);return t.brick(.05,.05,.6,On,.3,.04,.2,{rot:[0,.7,.04]},.01).box(.13,.2,.06,tn,-.05,.37,-.2).box(.13,.22,.06,De,-.05,.38,-.1,{rot:[.2,0,0]}),jo(t,-.05,.27,.18,.62,tn),t.cyl(.045,.045,.24,7,bi,.28,.05,-.2,{rot:[1.571,0,.5]}),Ko(t,.42,.04,-.02,{rot:[0,.5,.05]})},fallen:()=>{let t=new vt;$e((e)=>t.brick(1.05,.24,.06,mi,0,.14,e*.32,{rot:[0,.06,.03]},.012));for(let[e,n]of[[-.44,0],[-.1,.2],[.26,-.1]])t.brick(.045,.24,.6,On,e,.15,0,{rot:[0,n,n*.6]},.012);for(let e=0;e<4;e++)t.cyl(.045,.045,.24,7,e%2?bi:"#d8c596",.56+e%2*.12,.05,-.3+e*.19,{rot:[1.571,0,e*.9]});return Ko(t,-.27,.1,.05,{rot:[.1,.5,.1]}),Ko(t,.1,.12,-.08,{rot:[.2,1.1,0]},De)},jars:()=>{let t=new vt;return jo(t,-.16,0,-.1,1.5,tn),jo(t,.2,0,-.18,1.1,"#caa26a"),t.cyl(.17,.13,.3,9,tn,.1,.16,.25,{rot:[1.35,0,.6]}).cyl(.12,.12,.02,9,Qn,.18,.18,.4,{rot:[1.35,0,.6]}),_1(t,.34,.4,tn),t},table:()=>{let t=new vt().brick(.72,.06,.5,On,.02,.28,0,{rot:[0,.1,-.34]},.015);for(let[e,n,i]of[[-.26,.18,.4],[-.26,-.18,.4]])t.box(.06,i,.06,mi,e,i/2,n);return t.box(.34,.06,.06,mi,.44,.04,.26,{rot:[0,.6,0]}),jo(t,.46,0,-.2,.8,"#caa26a"),t.cyl(.13,.08,.05,9,gi,.1,.03,.42,{rot:[.2,0,.1]})},bench:()=>new vt().brick(.84,.1,.3,$t,.04,.32,0,{rot:[0,0,-.07]},.025).brick(.13,.3,.26,se,-.28,.15,0,{},.02).brick(.13,.24,.26,se,.3,.12,0,{rot:[0,.2,0]},.02).brick(.2,.12,.2,$t,.56,.06,.16,{rot:[0,.5,.1]},.03),tablets:()=>{let t=new vt;for(let[e,n,i,s]of[[0,.03,0,.1],[.02,.085,.01,.5],[-.01,.14,0,-.2],[.3,.03,.2,.8],[-.28,.03,.22,2]])Ko(t,e,n,i,{rot:[0,s,0]},n>.1?De:tn);for(let e=0;e<3;e++)t.cyl(.045,.045,.26,7,bi,-.1+e*.13,.05,-.3,{rot:[1.571,0,.3*e]});return t},bust:()=>new vt().brick(.34,.1,.34,Fe,-.16,.05,-.1,{},.02).brick(.3,.34,.28,$t,.06,.18,.05,{rot:[.5,.6,.35]},.07).brick(.08,.13,.07,se,.16,.25,.17,{rot:[.5,.6,.35]},.02).brick(.34,.1,.32,De,0,.32,-.03,{rot:[.5,.6,.35]},.03).brick(.15,.1,.13,$t,.4,.05,-.1,{rot:[0,.4,0]},.03),lamp:()=>{let t=new vt;for(let e=0;e<3;e++){let n=e*2.094;t.rod([Math.cos(n)*.24,0,Math.sin(n)*.24],[0,.62,0],.03,.025,gi)}return t.cyl(.26,.12,.14,10,gi,0,.68,0).cyl(.21,.21,.03,10,"#4a4038",0,.745,0).ball(.05,"#8d8578",.06,.76,.02)},tomb:()=>{let t=new vt().brick(1,.34,.52,se,0,.17,0,{},.03).box(.86,.02,.38,Qn,0,.345,0).brick(.94,.1,.54,$t,.12,.38,.14,{rot:[.14,.2,0]},.03);return $e((e)=>t.box(.86,.07,.02,De,0,.2,e*.262)),t},anvil:()=>new vt().brick(.34,.3,.3,mi,0,.15,0,{},.03).brick(.5,.13,.2,"#5d646c",.02,.37,0,{},.03).cone(.08,.2,6,"#5d646c",.34,.38,0,{rot:[0,0,-1.571]}).brick(.16,.1,.1,"#4a5058",.4,.05,.3,{rot:[0,.6,0]},.02).rod([.1,.03,.42],[.42,.05,.28],.02,.02,On).brick(.14,.05,.08,"#c98a4a",-.3,.03,.28,{},.01).brick(.14,.05,.08,"#c98a4a",-.34,.08,.3,{rot:[0,.5,0]},.01),arms:()=>{let t=new vt().cyl(.27,.27,.05,12,gi,.1,.1,.1,{rot:[.35,0,.1]}).cyl(.08,.08,.04,8,"#c9a860",.1,.145,.115,{rot:[.35,0,.1]});return t.rod([-.5,.03,-.1],[.3,.05,-.4],.02,.02,On).cone(.045,.16,5,"#8d98a0",.38,.05,-.43,{rot:[0,.36,-1.571]}),t.rod([-.34,.03,.3],[-.16,.03,.06],.02,.02,On)},crate:()=>{let t=new vt().brick(.4,.34,.36,On,-.12,.17,-.06,{rot:[0,.2,0]},.015).box(.42,.045,.38,mi,-.12,.24,-.06,{rot:[0,.2,0]}).cyl(.15,.15,.36,9,mi,.3,.15,.18,{rot:[1.571,0,.4]});for(let e of[-.11,.11])t.cyl(.158,.158,.03,9,"#5d646c",.3-e*.4,.15,.18+e,{rot:[1.571,0,.4]});return t.brick(.4,.03,.09,On,-.1,.02,.36,{rot:[0,-.4,0]},.01)},oven:()=>new vt().ball(.36,tn,0,.1,0,{s:[1,.95,1],jitter:.1}).cyl(.42,.46,.14,10,Fe,0,.07,0).box(.05,.2,.22,Qn,.34,.22,0).cyl(.07,.09,.2,7,"#9a5b3c",-.1,.48,0).brick(.16,.1,.13,tn,.44,.05,.3,{rot:[0,.5,0]},.02),bed:()=>new vt().brick(.95,.07,.5,mi,0,.17,0,{rot:[.05,0,-.1]},.015).brick(.07,.5,.52,On,-.46,.25,0,{rot:[0,0,.08]},.015).brick(.7,.05,.46,"#7f9a94",.06,.215,.03,{rot:[.05,.06,-.1]},.02).brick(.18,.08,.34,bi,-.32,.27,0,{rot:[0,0,-.1]},.03),drums:()=>{let t=new vt;return ws(t,.22,.34,-.1,.2,0,$t,{rot:[1.571,0,.3]}),ws(t,.21,.3,.34,.19,.22,se,{rot:[1.571,0,1.1]}),t.brick(.44,.14,.44,$t,-.3,.1,.42,{rot:[.2,.5,.1]},.03)},bones:()=>{let t=new vt().ball(.1,"#e9dfc8",-.2,.09,0,{s:[1.15,.95,1]}).ball(.028,Qn,-.11,.1,.04).ball(.028,Qn,-.11,.1,-.04);for(let e=0;e<4;e++)t.rod([.02+e*.09,.02,-.13],[.04+e*.09,.1,.02],.016,.014,"#e3d7bb").rod([.04+e*.09,.1,.02],[.03+e*.09,.02,.14],.014,.012,"#e3d7bb");return t}},M1=[[["crate"],["arms","crate","bones"]],[["bust","lamp"],["lamp","drums","bust","jars"]],[["shelf","crate"],["anvil","crate","arms"]],[["crate"],["crate","drums"]],[["bench","tomb","shelf"],["bench","tablets","tomb"]],[["jars","crate"],["jars","crate","arms"]],[["bench"],["arms","bones","drums","bench"]],[["shelf","fallen","tablets"],["fallen","tablets","tablets","table"]],[["shelf","jars","bed","oven","shelf"],["table","jars","fallen","crate","bones","tablets"]]];function S1(){let t=new vt,e=(i,s)=>[i*Math.cos(.5)-s*Math.sin(.5),i*Math.sin(.5)+s*Math.cos(.5)+.1],n=(i,s,r,o,a,l,c,h,u=0)=>{let[d,p]=e(a,l);t.brick(i,s,r,o,d,p,c,{rot:[0,0,.5+u]},h)};return n(1.3,1.7,1.5,$t,0,.55,0,.3),n(.9,.5,1.1,se,.3,-.18,0,.18),n(.22,.2,1.24,se,.66,.98,0,.08),n(.34,.56,.28,$t,.76,.62,0,.1,.12),n(.16,.1,.6,Fe,.71,.19,0,.04),n(.16,.1,.5,se,.7,.08,0,.04),$e((i)=>{n(.1,.17,.34,Qn,.64,.79,i*.38,.05),n(.12,.08,.28,$t,.68,.76,i*.38,.03),n(.5,1.5,.16,De,-.1,.45,i*.83,.06);for(let s of[.1,.45,.8])n(.53,.1,.19,$t,-.1,s,i*.83,.03)}),n(1,.16,1.66,De,-.06,1.3,0,.06),n(.9,.22,1.5,$t,-.14,1.46,0,.1),t.base={},t.brick(.4,.28,.34,$t,.75,.13,.75,{rot:[.1,.6,.1]},.06).brick(.3,.2,.26,se,-.6,.1,.85,{rot:[0,.3,.1]},.05).brick(.32,.2,.34,De,.5,.1,-.88,{rot:[.1,.9,0]},.05)}function w1(){let t=new vt;t.brick(.56,.9,.95,se,-.1,.42,0,{rot:[0,0,.1]},.14).brick(.64,.14,1,De,-.04,.2,0,{rot:[0,0,.1]},.05);for(let e=0;e<4;e++){let n=-.36+e*.24,i=[.5,.62,.58,.3][e];if(t.brick(.24,i,.2,$t,-.12,.84+i/2,n,{rot:[0,0,-.1]},.06),e<3)t.brick(.22,.36,.19,$t,.03,.9+i+.06,n,{rot:[0,0,-.85]},.06)}return t.brick(.24,.55,.24,$t,.2,.72,.52,{rot:[-.5,0,-.5]},.07).brick(.24,.3,.2,$t,.72,.1,-.3,{rot:[1.4,.4,0]},.06).brick(.3,.2,.3,se,.6,.1,.6,{rot:[.1,.5,0]},.05)}function E1(t){let e=new vt().brick(.94,.2,.94,Fe,0,.1,0,{},.04).brick(.78,.5,.78,se,0,.44,0,{},.04).brick(.88,.1,.88,$t,0,.72,0,{},.03);return $e((n)=>e.box(.5,.12,.02,De,0,.45,n*.395).box(.02,.12,.5,De,n*.395,.45,0)),e.cyl(.2,.32,.8,8,$t,0,1.16,0,{jitter:.12}).cyl(.225,.225,.06,8,gi,0,1.5,0).brick(.3,.42,.52,$t,0,1.75,0,{},.09).rod([0,1.88,.27],[.24,1.6,.34],.085,.07,se).rod([.26,.78,.36],[.26,t?2.3:1.9,.36],.03,.03,gi).rod([0,1.9,-.25],[.02,1.76,-.34],.085,.08,se),t?e.brick(.28,.32,.26,$t,.03,2.14,0,{},.07).brick(.32,.12,.32,De,0,2.3,0,{},.04):e.cyl(.05,.1,.08,6,Fe,0,1.99,0).brick(.26,.3,.26,$t,.62,.14,.3,{rot:[1.2,.5,.2]},.07)}var T1=()=>{let t=new vt().brick(.86,.22,.86,Fe,0,.11,0,{},.04).brick(.64,.2,.64,se,0,.32,0,{},.03).cyl(.22,.36,2.3,4,$t,0,1.56,0,{rot:[0,.785,.03]});for(let e=0;e<5;e++){let n=.75+e*.36,i=.262-e*.0155;for(let s of[0,1,2,3])t.box(.03,.09,.16-e%2*.07,De,Math.cos(s*1.571)*i-.03*(n-1.5),n,Math.sin(s*1.571)*i,{rot:[0,-s*1.571,.03]})}return t.cone(.22,.34,4,gi,-.045,2.87,0,{rot:[0,.785,.03]})};function A1(t,e){let n=new vt;n.brick(.86,.3,.8,Fe,0,.15,0,{},.04).brick(.66,2,.6,se,0,1.25,0,{},.04).brick(.8,.12,.74,$t,0,1.62,0,{},.03);let s=9,r=(o,a)=>n.box(.62,.3,a,se,0,2.95,o).box(.74,.08,a,$t,0,2.8,o).box(.34,.04,a,Wc,0,3.115,o);for(let o=0;o<s;o++){let a=(o+.5)/s*Math.PI,l=1.5-Math.cos(a)*1.27;if(!t&&o>2){if(o<s-2)continue}n.brick(.6,.3,.5,o%2?$t:se,0,1.68+Math.sin(a)*1.04,l,{rot:[a-1.571+Math.PI,0,0]},.03)}if(t)r(1.5,3),$e((o)=>n.box(.56,.5,.5,se,0,2.6,o>0?.4:2.6));else r(.3,.9),r(2.75,.55),n.box(.56,.5,.5,se,0,2.6,.35),n.brick(.5,.4,.6,$t,.7,.2,1.3,{rot:[.3,.4,.1]},.05);return Es(n,e,0,3.12,.3,.6,.6,t?4:2),n}function R1(t){let e=new vt;for(let[i,s]of[[-1,2.7],[1,2.2]]){e.brick(1.1,.34,1.1,Fe,i*2.5,.17,0,{},.05).brick(.94,s,.94,se,i*2.5,s/2,0,{},.05).brick(1.06,.12,1.06,$t,i*2.5,1.5,0,{},.03).box(.97,.24,.97,De,i*2.5,1.74,0).brick(1.06,.1,1.06,$t,i*2.5,1.94,0,{},.03),$e((r)=>e.box(.3,.7,.03,Wc,i*2.5,.85,r*.48).box(.2,.2,.03,gi,i*2.5,.95,r*.5,{rot:[0,0,.785]}));for(let r=0;r<(i<0?3:2);r++){let o=(r+.4)*.36;e.brick(.42,.5,.7,r%2?se:$t,i*(2.15-r*.34),1.95+Math.sin(o)*.75,0,{rot:[0,0,i*(1.2-o)]},.05)}for(let[r,o]of[[-.3,.3],[.3,-.3],[.3,.3]])e.brick(.3,.28,.3,$t,i*2.5+r,s+.1,o,{},.05);Es(e,t,i*2.5,s+.04,0,.7,.7,i+3)}return e}var C1=()=>new vt().brick(.98,.9,.98,tn,0,.45,0,{},.06).brick(1.06,.12,1.06,Fe,0,.06,0,{},.03).brick(1.04,.1,1.04,se,0,.92,0,{},.03).box(.05,.4,.5,Qn,.48,.36,0).brick(.08,.1,.62,se,.5,.6,0,{},.02).cyl(.26,.38,1,6,"#a3603f",-.1,1.45,0,{jitter:.1}).cyl(.3,.3,.1,6,se,-.1,1.72,0).brick(.26,.16,.2,tn,.6,.08,.4,{rot:[0,.5,0]},.03),I1=()=>new vt().cyl(.96,1.02,.16,8,Fe,0,.08,0).cyl(.9,.9,.3,8,se,0,.3,0).cyl(.95,.95,.08,8,$t,0,.48,0).cyl(.76,.76,.02,8,"#4f7f7a",0,.525,0).cyl(.14,.2,.7,8,$t,0,.8,0).cyl(.42,.14,.18,8,De,.03,1.2,0,{rot:[0,0,.12]}).brick(.4,.24,.3,$t,.8,.12,.75,{rot:[.1,.7,0]},.05).brick(.3,.16,.24,$t,.5,.6,.66,{rot:[.3,.8,.2]},.04);function pf(t){let{w:e,h:n,tiles:i,zone:s}=t.ground,r=t.ground.deco,o=pi(91),a=(m,f)=>m<0||f<0||m>=e||f>=n?-1:f*e+m,l=(m,f)=>{let M=a(m,f);return M>=0&&i[M]===8},c=new Map,h=(m,f,M=!1)=>{let y=c.get(m);if(y===void 0)c.set(m,y=t.kind(f,M));return y},u=(m,f)=>{let M=a(m,f);return M>=0&&i[M]!==8&&(r[M]===2||r[M]===3)},d=(m,f)=>{let M=a(m,f),y=r[M],_=Me(m/2.4,f/2.4,21)+(y===0?0:.16),w=u(m,f-1)||y===2&&i[a(m,f-1)]===2||y===5&&u(m,f-2);if(y===1)return _<.34?0:_<.6||f>n-8?1:3;if(w&&!u(m,f+1))return _<.5?0:1;return _<.24?0:_<.44?1:_<.68?2:3},p=(t.ground.relics??[]).map(([m,f,M,y])=>({x:m,y:f,k:M,turn:y})),g=new Set;for(let m of p)for(let[f,M]of m.k===0||m.k===1||m.k===7?[[-1,-1],[0,-1],[-1,0],[0,0]]:m.k===5?m.turn?[[0,-3],[0,2]]:[[-3,0],[2,0]]:[[0,0]])g.add(a(Math.floor(m.x)+f,Math.floor(m.y)+M));for(let m=0;m<n;m++)for(let f=0;f<e;f++){let M=a(f,m),y=i[M],_=s[M]%5,w=f+.5,E=m+.5,b=r[M];if(y===8){let S=[[1,0],[0,1],[1,1],[-1,1]],v=d(f,m);if(b===4){let N=l(f+1,m)||l(f-1,m),B=Math.floor(o()*3);t.put(h(`rack${B}`,()=>y1(B)),w,0,E,N?0:1.571);continue}for(let[N,B]of S){if(!l(f+N,m+B)||r[a(f+N,m+B)]===4)continue;let k=N!==0&&B!==0;if(k&&(l(f+N,m)||l(f,m+B)))continue;let Z=Math.min(v,d(f+N,m+B)),G=o()<.5?Math.PI:0,q=Vc[b]===void 0?0:b;t.put(h(`w${Z}${q}${_}${k}`,()=>g1(Z,q,_,Z+1,k?1.414:1)),w+N/2,0,E+B/2,Math.atan2(-B,N)+G)}let R=[l(f+1,m),l(f,m+1),l(f-1,m),l(f,m-1)],C=R.filter(Boolean).length,I=C===2&&R[0]===R[2],D=v%2,L=C===0&&!l(f+1,m+1)&&!l(f-1,m+1)&&!l(f+1,m-1)&&!l(f-1,m-1);if(!I||b===1&&(f+m)%5===0)t.put(h(`p${v}${b}${_}${L}`,()=>b1(v,b,_,D+1,L)),w,0,E,Math.floor(o()*4)*1.571)}else if(y===10&&!g.has(M)){let S=o(),v=S<(u(f,m-1)?.34:.52)?0:S<.84?1:2;t.put(h(`c${v}${_}`,()=>x1(v,_)),w,t.height(w,E),E,Math.floor(o()*4)*1.571)}else if(y===0&&(b===2||b===3)){let S=t.ground.spots.findIndex((B)=>Math.hypot(B.x-w,B.y-E)<B.r+.5),v=t.ground.spots[S];if(v&&Math.hypot(v.x-w,v.y-E)<2.2)continue;let C=M1[v?v.kind:8],I=[l(f-1,m),l(f,m-1),l(f+1,m),l(f,m+1)].indexOf(!0),D=I>=0;if(o()>(D?.26:.09))continue;let L=C[D?0:1],N=L[Math.floor(o()*L.length)];t.find(h(N,v1[N],N!=="shelf"&&N!=="oven"&&N!=="tomb"),M,w-(I===0?.16:I===2?-.16:0),t.height(w,E),E-(I===1?.16:I===3?-.16:0),D?-I*1.571:o()*6.3)}}let x=p.filter((m)=>m.k===4);for(let m of p){let f=s[a(Math.floor(m.x),Math.floor(m.y))]%5,M=m.turn*1.571;if(m.k===4){let y=x.some((w)=>m.turn?w.x===m.x+3&&w.y===m.y:w.y===m.y+3&&w.x===m.x),_=y&&qi(m.x*3+m.y)>.42;t.put(h(`aq${_}${f}`,()=>A1(_,f)),m.x,0,m.y,m.turn?1.571:0)}else if(m.k===5)t.put(h(`gate${f}`,()=>R1(f)),m.x,0,m.y,m.turn?1.571:0);else{let y=Math.floor(m.x+m.y)%2,[_,w]=m.k===0?["head",S1]:m.k===1?["hand",w1]:m.k===2?["ob",T1]:m.k===6?["furnace",C1]:m.k===7?["fountain",I1]:[`st${y}`,()=>E1(y)];t.put(h(_,w),m.x,0,m.y,m.k===2?0:m.k===0||m.k===1?-1.15-m.turn*.28:-1.571+(M>3?.4:0))}}}function mf(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=pi(t*7+3),r=128,o=(a,l,c,h,u,d)=>{if(s()<d)return;i.save(),i.translate(a+c/2,l+h/2),i.rotate((s()-.5)*.03);let p=c-5,g=h-5;i.fillStyle="rgba(60,50,36,.55)",i.fillRect(-p/2-1,-g/2-1,p+4,g+4),i.fillStyle=u,i.beginPath(),i.roundRect(-p/2,-g/2,p,g,5),i.fill();let x=s();if(i.fillStyle=x>.5?`rgba(255,246,220,${(x-.5)*.5})`:`rgba(70,55,35,${(.5-x)*.45})`,i.fill(),i.fillStyle="rgba(255,255,255,.22)",i.fillRect(-p/2+2,-g/2+1,p-4,3),s()<.16)i.strokeStyle="rgba(60,48,32,.6)",i.lineWidth=2,i.beginPath(),i.moveTo(-p/2,(s()-.5)*g),i.lineTo((s()-.5)*p*.4,(s()-.5)*g*.5),i.lineTo(p/2,(s()-.5)*g),i.stroke();i.restore()};if(t===1)for(let a=0;a<8;a++){let l=0,c=[[1,.75,1.25,1],[.75,1.25,.75,1.25],[1.25,1,.75,1]][a%3];for(let h of c)o(l*r,a*r/2,h*r,r/2,["#b9ab8b","#c6b896","#ada082"][Math.floor(s()*3)],.05),l+=h}else if(t===2)for(let a=0;a<8;a++)for(let l=0;l<8;l++)o(l*r/2,a*r/2,r/2,r/2,(l+a)%2?"#c9b891":"#b98f68",.13);else{for(let c=0;c<32;c++)for(let h=0;h<32;h++){let u=Math.abs(h%16-7.5),d=Math.abs(c%16-7.5),p=u+d;if(s()<.07)continue;i.fillStyle=u>7||d>7?"#4f8f88":p<3?"#c07a4c":p<6?"#ded0aa":p<7.5?"#4f8f88":"#cdbd94",i.globalAlpha=.8+s()*.2,i.fillRect(h*16+1,c*16+1,14,14)}i.globalAlpha=1}return n}var Xc=(t,e,n)=>Math.sin(t*9.1+Math.sin(n*13.7)*1.3)*Math.sin(e*11.3+t*4.1)*Math.sin(n*12.7+e*5.3);function qc(t,e){let n=t.length,{cell:i,blend:s}=e,r=e.shag??0,o=new Float64Array(n),a=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let v of t)for(let R of[v.a,v.b])for(let C=0;C<3;C++){let I=Math.max(...v.r)*(C===2?Math.max(1,v.wide??1):1)+s+i*2;a[C]=Math.min(a[C],R[C]-I),l[C]=Math.max(l[C],R[C]+I)}a[1]=Math.max(a[1],-i*2);let c=10,h=new Float64Array(n*c);t.forEach((v,R)=>{let C=v.wide??1,I=v.b[0]-v.a[0],D=v.b[1]-v.a[1],L=(v.b[2]-v.a[2])/C;h.set([...v.a,I,D,L,1/(I*I+D*D+L*L||1),v.r[0],v.r[1]-v.r[0],1/C],R*c)});let u=(v,R,C)=>{let I=1e9;for(let L=0;L<n;L++){let N=L*c,B=v-h[N],k=R-h[N+1],Z=(C-h[N+2])*h[N+9],G=h[N+3],q=h[N+4],dt=h[N+5],ut=(B*G+k*q+Z*dt)*h[N+6];ut=ut<0?0:ut>1?1:ut;let j=B-G*ut,Q=k-q*ut,at=Z-dt*ut,yt=Math.sqrt(j*j+Q*Q+at*at)-h[N+7]-h[N+8]*ut;if(o[L]=yt,yt<I)I=yt}let D=0;for(let L=0;L<n;L++)if(o[L]-I<s*6)D+=Math.exp((I-o[L])/s);return I-s*(Math.log(D)-.2)+(r?r*Xc(v*1.4,R*2.6,C*2.6):0)},d=[0,1,2].map((v)=>Math.ceil((l[v]-a[v])/i/4)*4+1),[p,g,x]=d,m=new Float32Array(p*g*x),f=(v,R,C)=>(C*g+R)*p+v;for(let v=0;v<x;v+=4)for(let R=0;R<g;R+=4)for(let C=0;C<p;C+=4){let I=u(a[0]+(C+1.5)*i,a[1]+(R+1.5)*i,a[2]+(v+1.5)*i),D=Math.abs(I)<i*4.2+r;for(let L=v;L<Math.min(x,v+4);L++)for(let N=R;N<Math.min(g,R+4);N++)for(let B=C;B<Math.min(p,C+4);B++)m[f(B,N,L)]=D?u(a[0]+B*i,a[1]+N*i,a[2]+L*i):I}let M={pos:[],nrm:[],col:[],part:[],idx:[]},y=new Int32Array(p*g*x).fill(-1),_=t.map((v)=>new Ot(v.c)),w=new Ot(e.belly??"#888"),E=new Ot(e.back??"#888"),b=new Ot;for(let v=0;v<x-1;v++)for(let R=0;R<g-1;R++)for(let C=0;C<p-1;C++){let I=0,D=0,L=0,N=0,B=(lt)=>m[f(C+(lt&1),R+(lt>>1&1),v+(lt>>2))];for(let lt=0;lt<8;lt++)for(let U of[1,2,4]){if(lt&U)continue;let et=B(lt),Y=B(lt|U);if(et<0===Y<0)continue;let ht=et/(et-Y);I+=(lt&1)+(U===1?ht:0),D+=(lt>>1&1)+(U===2?ht:0),L+=(lt>>2)+(U===4?ht:0),N++}if(!N)continue;let k=a[0]+(C+I/N)*i,Z=a[1]+(R+D/N)*i,G=a[2]+(v+L/N)*i;y[f(C,R,v)]=M.pos.length/3,M.pos.push(k,Math.max(0,Z),G);let q=0,dt=0,ut=0;for(let lt=0;lt<8;lt++){let U=B(lt);q+=lt&1?U:-U,dt+=lt&2?U:-U,ut+=lt&4?U:-U}let j=Math.hypot(q,dt,ut)||1;q/=j,dt/=j,ut/=j,M.nrm.push(q,dt,ut),u(k,Z,G);let Q=0,at=0,yt=0,mt=0,rt=0,At=-1,Ht=0,Ut=Math.min(...o),Zt=new Map;for(let lt=0;lt<n;lt++){let U=Math.exp((Ut-o[lt])/(s*.8));if(U<.01)continue;Q+=U,at+=_[lt].r*U,yt+=_[lt].g*U,mt+=_[lt].b*U;let et=t[lt];if(!et.part){rt+=U;continue}let Y=et.part+"|"+et.pivot.join(),ht=(Zt.get(Y)??0)+U;if(Zt.set(Y,ht),ht>Ht)Ht=ht,At=lt}b.setRGB(at/Q,yt/Q,mt/Q);let it=Math.min(1,rt/Q+.35);b.lerp(E,Math.max(0,dt-.35)*.85*it).lerp(w,Math.max(0,-dt-.1)*.8*it);let ft=1+Xc(k*3.1+2,Z*3.7,G*3.3)*.16+Xc(k*.9,Z*1.3+1,G)*.14,pt=1-Math.max(0,-dt)*.22;if(M.col.push(b.r*ft*pt,b.g*ft*pt,b.b*ft*pt),At<0)M.part.push(0,0,0,0);else{let lt=t[At];M.part.push(...lt.pivot,lt.part+.98*(Ht/(Ht+rt)))}}let S=(v,R,C,I,D)=>{if(v<0||R<0||C<0||I<0)return;if(D)M.idx.push(v,C,R,R,C,I);else M.idx.push(v,R,C,R,I,C)};for(let v=1;v<x-1;v++)for(let R=1;R<g-1;R++)for(let C=1;C<p-1;C++){let I=m[f(C,R,v)]<0;if(I!==m[f(C+1,R,v)]<0)S(y[f(C,R-1,v-1)],y[f(C,R,v-1)],y[f(C,R-1,v)],y[f(C,R,v)],!I);if(I!==m[f(C,R+1,v)]<0)S(y[f(C-1,R,v-1)],y[f(C,R,v-1)],y[f(C-1,R,v)],y[f(C,R,v)],I);if(I!==m[f(C,R,v+1)]<0)S(y[f(C-1,R-1,v)],y[f(C,R-1,v)],y[f(C-1,R,v)],y[f(C,R,v)],!I)}return M}var Qo="#1d1612",P1="#dfe6ec",ti=(t)=>{t(1),t(-1)},ta=(t,e,n)=>t.stone[e>=n?4:e+1];function gf(t,e,n,i,s,r,o){let a=Math.atan2(i,n/2),l=Math.hypot(i,n/2)+.06;ti((c)=>{t.box(e,.035,l,"#ffffff",s,i/2+.02,r+c*n/4,{team:.82,rot:[c*a,0,0]});for(let h of[-1,1])t.rod([s+h*e/2,0,r+c*(n/2+.03)],[s+h*e/2,i+.12,r-c*.05],.03,.025,o.woodDark)}),t.rod([s-e/2-.08,i+.03,r],[s+e/2+.08,i+.03,r],.03,.03,o.woodLight)}function Yc(t,e,[n,i,s],r,o=22,a=r.woodDark){let l={part:o,pivot:[n,i,s]};for(let c=0;c<10;c++){let h=c/10*6.283;t.box(.09,6.4*e/10,.09,a,n+Math.cos(h)*e,i+Math.sin(h)*e,s,{...l,rot:[0,0,h]})}for(let c=0;c<3;c++)t.box(e*2,.05,.05,r.woodLight,n,i,s,{...l,rot:[0,0,c/3*Math.PI]});t.cyl(.07,.07,.15,8,r.iron,n,i,s,{...l,rot:[1.571,0,0]})}var $c=(t,e,n,i,s)=>{t.brick(.36,.2,.28,s.iron,e,.21,n,{},.03);for(let r of[-.11,.11])ti((o)=>t.cyl(.065,.065,.04,8,"#39424c",e+r,.07,n+o*.15,{rot:[1.571,0,0]}));for(let r=0;r<i;r++)t.rock(.08,"#ffcf3f",e-.1+r%3*.1,.33+Math.floor(r/3)*.07,n-.06+r%2*.12,{glow:.28})};function bf(t,e,n){let i=Xo(n),[s,r,o]=ta(t,e-1,2);if(e===0)return ti((d)=>i.rod([.1,0,d*.5],[0,1.02,d*.34],.06,.05,t.woodDark).rod([-.3,.2,d*.44],[0,1,d*.34],.045,.04,t.woodLight)),i.cyl(.1,.1,.8,8,t.wood,0,.98,0,{rot:[1.571,0,0],part:22,pivot:[0,.98,0]}).rod([0,.94,0],[0,.5,0],.015,.015,t.woodLight).cyl(.13,.1,.18,9,t.woodLight,0,.45,0),$c(i,.74,.1,2,t),i;let a=e>1,l=.72+e*.06;if(i.box(.1,l-.12,.5,Qo,.5,(l-.12)/2,0),a)ti((d)=>i.brick(.5,l,.22,s,.36,l/2,d*.37,{},.03).brick(.56,.14,.28,o,.36,.07,d*.37,{},.03)),i.brick(.56,.16,1.02,r,.36,l+.03,0,{},.03).roof(.72,1.2,.36,"#ffffff",.32,l+.1,0,{team:.85});else ti((d)=>i.rod([.55,0,d*.36],[.5,l,d*.3],.07,.06,t.woodDark)),i.brick(.14,.12,.84,t.wood,.5,l+.02,0).roof(.5,.96,.24,t.woodLight,.36,l+.08,0);let c=1.16+e*.18,h=.2+e*.03,u=e>2?t.gold:t.woodDark;for(let d of[-.72,-.22])ti((p)=>i.rod([d,.1,p*.34],[-.47,c,p*.15],.055,.045,a?t.wood:t.woodDark));i.box(.5,.05,.05,t.woodLight,-.47,c*.55,.26).box(.5,.05,.05,t.woodLight,-.47,c*.55,-.26);for(let d of e>2?[-.1,.1]:[0])Yc(i,h,[-.47,c+.05,d],t,22,u);if(e>2)i.brick(.8,.2,.86,s,-.47,.2,0,{},.03).brick(.86,.06,.92,t.gold,-.47,.32,0,{glow:.1},.02);if(ti((d)=>i.box(.5,.03,.03,t.iron,.78,.02,d*.1)),$c(i,.78,0,2+e*2,t),e>1)$c(i,.66,.66,e*2,t);return i}function xf(t,e){let n=new vt,[i,s,r]=ta(t,e,9),o=[e?.52:.1,.5+e*.06,e?-.3:-.2],a=.3+e*.07,l={part:22,pivot:o},c=e>1?.14:.07;if(e>1)n.brick(1.86,c,1.86,r,0,c/2,0,{},.04);else if(e)for(let u=0;u<6;u++)n.brick(1.8,c,.285,u%2?t.wood:t.woodLight,0,c/2,(u-2.5)*.3,{},.02);n.cyl(a,a,.03,20,P1,...o,{...l,rot:[1.571,0,0]}).cyl(.07,.07,.1,8,e>1?t.gold:t.iron,...o,{...l,rot:[1.571,0,0]});for(let u=0;u<12;u++){let d=u/12*6.283;n.box(.08,.08,.03,"#aab6c0",o[0]+Math.cos(d)*a,o[1]+Math.sin(d)*a,o[2],{...l,rot:[0,0,d+.6]})}n.brick(.8,.12,.17,t.wood,o[0],o[1]-.06,o[2]+.15).brick(.8,.12,.17,t.wood,o[0],o[1]-.06,o[2]-.15);for(let u of[-.3,.3])ti((d)=>n.rod([o[0]+u,0,o[2]+d*.24],[o[0]+u,o[1]-.08,o[2]+d*.14],.04,.04,t.woodDark));if(n.cyl(.1,.1,.7,9,t.woodLight,o[0]-.16,o[1]+.08,o[2]+.15,{rot:[0,0,1.571]}),e===0)gf(n,.8,.8,.62,-.45,-.3,t);if(e===1){for(let u of[-.8,.1])for(let d of[-.78,.2])n.rod([u,0,d],[u,.95,d],.06,.055,t.woodDark);n.roof(1.16,1.26,.42,t.woodLight,-.34,.92,-.29).box(1,.16,.03,"#ffffff",-.34,.86,.33,{team:1})}if(e===2)n.brick(1,.86,1.1,i,-.36,.55,-.28,{},.03).brick(1.06,.1,1.16,s,-.36,.98,-.28,{},.03).roof(1.24,1.36,.56,"#ffffff",-.36,1.02,-.28,{team:.85}).box(.03,.56,.6,Qo,.145,.43,-.3).brick(.06,.08,.76,t.wood,.17,.75,-.3),n.box(.24,.24,.02,"#ffd985",-.5,.6,.275,{glow:.4}).brick(.22,1.5,.22,s,-.7,.85,-.62,{},.03),Yc(n,.34,[-.36,.52,.4],t,22,t.gold);let h=[[3,0],[2,1],[1,2]].slice(0,e+1);for(let[u,d]of h)for(let p=0;p<u;p++)n.cyl(.105,.105,.8,8,(p+d)%2?t.woodLight:t.wood,.3,c+.1+d*.18,.66+(p-(u-1)/2)*.21,{rot:[0,0,1.571]});return n}function yf(t,e){let n=new vt,[i,s,r]=ta(t,e,9),o=1.15+e*.3,a=[-.35,o,-.35],l={part:21,pivot:a},c=["#cfcabb","#b9b4a5"];if(e)n.brick(1.86,.1+e*.02,1.86,e>1?r:t.wood,0,.05+e*.01,0,{},.03);if(e<2)for(let p=0;p<3;p++){let g=p*2.094+.4;n.rod([a[0]+Math.cos(g)*.36,0,a[2]+Math.sin(g)*.36],[a[0],o,a[2]],.05,.045,t.woodDark)}else n.brick(.6,.62,.6,i,a[0],.42,a[2],{},.03).brick(.68,.1,.68,s,a[0],.76,a[2],{},.03).rod([a[0],.7,a[2]],[a[0],o,a[2]],.1,.08,t.woodDark),Yc(n,.28,[a[0],.5,a[2]+.36],t,22,t.gold);let h=.7+e*.12;n.rod([a[0]-.4,o-.02,a[2]],[a[0]+h,o+.12,a[2]],.055,.045,t.wood,l).rod([a[0]+h-.04,o+.1,a[2]],[a[0]+h-.04,.9,a[2]],.014,.014,"#eee6d0",l).brick(.26,.22,.26,c[0],a[0]+h-.04,.8,a[2],l,.03).brick(.22,.2,.22,t.iron,a[0]-.36,o-.06,a[2],l,.03);let u=3+e*3,d=e?.12:0;for(let p=0;p<u;p++)n.brick(.34,.22,.28,c[p%2],.18+p%3*.3*(e?1.05:1),d+.11+Math.floor(p/3)*.225,.66-(e?0:p%2*.22),{rot:[0,e>1?0:p%3*.16-.1,0]},.03);if(e===0)n.brick(.4,.3,.34,c[0],.45,.15,-.25,{rot:[0,.3,0]},.04).rod([.5,.3,-.2],[.72,.56,-.1],.02,.02,t.woodLight).box(.35,.02,.35,"#ffffff",-.55,.02,.5,{team:1,rot:[0,.3,0]});else L1(n,t,e,d);return n}function L1(t,e,n,i){for(let s of[-.82,-.2])for(let r of[.3,.86])t.rod([s,i,r],[s,.72,r],.04,.04,e.woodDark);if(n>1)t.roof(.84,.84,.34,"#ffffff",-.51,.7,.58,{team:.85});else t.box(.8,.035,.74,"#ffffff",-.51,.75,.58,{team:.85,rot:[.16,0,0]});t.brick(.36,.3,.32,"#cfcabb",-.5,i+.15,.58,{},.03)}function _f(t,e){let n=new vt,[i,s,r]=ta(t,e,9);if(e===0)gf(n,1.3,1.3,.98,-.15,0,t),n.box(.02,.6,.4,Qo,.3,.32,0).brick(.34,.26,.5,t.wood,.68,.13,.55).cyl(.13,.13,.3,9,t.woodLight,.7,.15,-.55);if(e===1){n.cyl(.7,.76,.66,12,t.woodLight,-.1,.33,0).cyl(.74,.74,.08,12,"#ffffff",-.1,.58,0,{team:1});for(let o=0;o<8;o++){let a=o/8*6.283+.39;n.rod([-.1+Math.cos(a)*.77,0,Math.sin(a)*.77],[-.1+Math.cos(a)*.72,.68,Math.sin(a)*.72],.05,.045,t.woodDark)}n.cone(1,.52,12,"#c59a50",-.1,.92,0,{top:"#dcbc74"}).cone(.68,.5,12,"#d3ab60",-.1,1.2,0,{top:"#efd592"}).box(.05,.48,.34,Qo,.66,.26,0).brick(.06,.06,.46,t.woodDark,.68,.52,0)}if(e===2)n.brick(1.72,.12,1.6,r,-.05,.06,0,{},.03).brick(1.3,.8,1.2,i,-.15,.5,0,{},.03).brick(1.36,.09,1.26,s,-.15,.9,0,{},.03).roof(1.5,1.5,.7,"#ffffff",-.15,.94,0,{team:.85}).box(.04,.52,.34,t.woodDark,.505,.4,.1).brick(.08,.08,.46,s,.52,.7,.1),ti((o)=>n.box(.04,.24,.2,"#ffd985",.505,.55,o*.4,{glow:.45})),n.brick(.3,1.5,.3,s,-.5,.95,-.5,{},.03).ball(.1,"#ff8a3a",-.5,1.74,-.5,{glow:.9,part:24,pivot:[-.5,1.7,-.5]}).brick(.34,.12,.18,t.iron,.74,.36,-.5).brick(.2,.24,.2,t.woodDark,.74,.18,-.5);return n.rod([.84,0,.72],[.84,.86,.72],.035,.03,t.woodDark).brick(.05,.3,.36,t.woodLight,.86,.82,.72,{},.02).box(.03,.2,.05,t.woodDark,.895,.79,.72).box(.03,.08,.2,e>1?t.gold:t.iron,.9,.9,.72),n}var yr=(t,e)=>{let n=t.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*e,i.getY(r)*e,i.getZ(r)*e),s.setXYZW(r,s.getX(r)*e,s.getY(r)*e,s.getZ(r)*e,s.getW(r));return Object.assign(new vt,{build:()=>n})},Oe=(t)=>{t(1),t(-1)};function vf(t,e){let n={part:3,pivot:[0,0,0]},i=new vt().ball(t,"#4f8f3a",0,t*.62,0,{...n,top:"#a8dc5c",s:[1.1,.8,1],glow:.12}).ball(t*.62,"#3c7431",-t*.55,t*.34,0,{...n,top:"#7fbf48",s:[1.3,.7,1.1]}).cyl(t*1.05,t*1.35,.06,14,"#3c7431",-t*.1,.03,0);Oe((s)=>{i.ball(t*.24,"#f4f7dc",t*.72,t*.95,s*t*.4,n).ball(t*.13,"#1b2412",t*.92,t*.97,s*t*.41,n)});for(let s=0;s<e;s++)i.ball(t*(.16+s%3*.05),"#c8f07a",Math.sin(s*2.4)*t*.6,t*(1.05+s%2*.16),Math.cos(s*2.4)*t*.5,{...n,glow:.35});return e?i.rod([-t*.2,t*1.2,t*.1],[-t*.45,t*1.85,t*.15],.02,.014,"#5d6d32",n).ball(t*.2,"#7c5a34",-t*.46,t*2,t*.15,{...n,s:[.6,1.3,.6]}):i}function D1(){let t=[],n={part:3,pivot:[.36,.62,0]},i=(r,o,a,l,c={})=>t.push({a:r,b:o,r:[a,l],c:"#8ea3b8",...c});i([.3,.6,0],[0,.6,0],.21,.17),i([0,.6,0],[-.36,.6,0],.16,.15),i([.3,.68,0],[.5,.82,0],.17,.12,n),i([.5,.82,0],[.64,.82,0],.135,.1,n),i([.64,.79,0],[.86,.74,0],.075,.048,n),i([-.44,.64,0],[-.74,.46,0],.06,.1,{part:4,pivot:[-.44,.64,0]}),i([-.74,.46,0],[-.92,.4,0],.09,.02,{part:4,pivot:[-.44,.64,0],c:"#dfe9f2"}),Oe((r)=>{for(let[o,a]of[[.27,r>0?1:2],[-.34,r>0?2:1]]){let l={part:a,pivot:[o,.55,0]};i([o,.52,r*.11],[o+(o<0?-.07:.02),.26,r*.12],.1,.048,l),i([o+(o<0?-.07:.02),.26,r*.12],[o+.03,.05,r*.12],.045,.042,l)}});let s=new vt().skin(qc(t,{cell:.048,blend:.03,belly:"#e3edf5",back:"#5e7388",shag:.018}));Oe((r)=>{s.cone(.06,.19,5,"#5e7388",.49,.99,r*.085,{...n,rot:[r*.2,0,.15],s:[.6,1,1]}).ball(.026,"#9ff0ff",.66,.87,r*.07,{...n,glow:1}).cone(.014,.06,4,"#ffffff",.82,.69,r*.035,{...n,rot:[3.14,0,0]})}),s.ball(.034,"#20262c",.9,.755,0,n);for(let r=0;r<5;r++)s.cone(.05,.2-r*.02,4,"#c9f0ff",.32-r*.14,.86-r*.03,0,{rot:[0,0,.5],glow:.3});return yr(s,.92)}function Cf(t){let e=[],n={part:3,pivot:[.12,1.42,0]},i=(o)=>({part:o>0?7:8,pivot:[.02,1.34,o*.42]}),s=(o,a,l,c,h={})=>e.push({a:o,b:a,r:[l,c],c:t.skin,...h});s([-.04,.72,0],[.02,1,0],.32,.36,{wide:1.15}),s([.02,1.02,0],[.04,1.3,0],.37,.34,{wide:1.3}),s([-.1,1.38,0],[-.12,1.3,0],.26,.28,{wide:1.3}),s([.14,1.46,0],[.26,1.56,0],.19,.2,n),s([.3,1.47,0],[.42,1.43,0],.15,.12,{...n,wide:1.2}),Oe((o)=>{let a=i(o),l={part:o>0?1:2,pivot:[0,.72,0]};s([.02,1.34,o*.42],[.1,.94,o*.56],.19,.13,a),s([.1,.94,o*.56],[.24,.6,o*.55],.135,.15,a),s([.25,.56,o*.55],[.3,.48,o*.54],.15,.12,a),s([0,.66,o*.2],[.03,.36,o*.24],.2,.14,l),s([.03,.36,o*.24],[.02,.1,o*.24],.13,.13,l),s([.02,.09,o*.24],[.17,.07,o*.25],.12,.08,l)});let r=new vt().skin(qc(e,{cell:t.cell,blend:.05,belly:t.belly,back:t.back,shag:t.shag}));return Oe((o)=>{r.ball(.036,t.eye,.43,1.6,o*.09,{...n,glow:1})}),t.extra(r,n,i),yr(r,t.scale)}var N1=()=>Cf({skin:"#6f93ad",back:"#8fb4c9",belly:"#c6dbe6",shag:.022,scale:.98,cell:.066,eye:"#ffe08a",extra(t,e,n){Oe((i)=>{t.horn([.34,1.4,i*.15],[.35,1,i*.2],[-.2,.3,0],.24,.045,"#d9cfae","#fff8e0",e).horn([.18,1.72,i*.13],[-.1,.8,i*.9],[.5,.5,0],.34,.06,"#4d6475","#cfeeff",e);for(let[s,r,o,a]of[[-.16,1.62,.3,.14],[-.26,1.5,.12,.17],[-.02,1.58,.44,.1]])t.cone(a,a*3.2,5,"#b9ecff",s,r,i*o,{rot:[i*.5,0,.5],glow:.35})}),t.box(.05,.05,.3,"#3b5060",.45,1.67,0,e).rod([.28,.55,.54],[.95,.95,.5],.06,.13,"#6b4c33",n(1)).cone(.08,.2,5,"#cfeeff",.95,1.1,.5,{...n(1),glow:.3}).cone(.07,.18,5,"#cfeeff",.82,.78,.5,{...n(1),rot:[3.1,0,0],glow:.3})}}),U1=()=>Cf({skin:"#77756f",back:"#8d8a80",belly:"#9a968a",shag:.03,scale:1.78,cell:.058,eye:"#7ff0c8",extra(t,e,n){t.cyl(.24,.22,.12,10,"#c9a23c",.22,1.77,0,{...e,glow:.12});for(let i=0;i<7;i++){let s=i/7*6.283;t.cone(.055,.26,4,"#e6c25a",.22+Math.cos(s)*.2,1.93,Math.sin(s)*.2,{...e,glow:.15})}Oe((i)=>{t.brick(.5,.26,.46,"#8f8b80",-.02,1.52,i*.5,{rot:[i*.25,0,0],jitter:.1});for(let s of[-.16,.12])t.brick(.17,.17,.2,"#a5a092",s,1.72,i*.56,{rot:[i*.25,0,0]});t.box(.03,.34,.035,"#4fe0ac",.4,1.12,i*.14,{rot:[0,0,i*.1],glow:1.1}).brick(.26,.3,.3,"#6b6962",.22,.66,i*.56,{...n(i),rot:[.1,.2,-.3]}).ball(.13,"#4d6b3a",-.32,1.28,i*.26,{top:"#86a85a",s:[.7,1,1.2]})}),t.box(.03,.035,.34,"#4fe0ac",.415,1.04,0,{glow:1.1}).rod([.28,.5,.54],[1,1.1,.5],.05,.05,"#5a4632",n(1)).brick(.3,.3,.62,"#8f8b80",1.02,1.14,.5,{...n(1),rot:[0,0,.7],jitter:.12}).box(.32,.06,.64,"#c9a23c",1.02,1.14,.5,{...n(1),rot:[0,0,.7]});for(let i=0;i<6;i++)t.brick(.16,.34+i%2*.12,.13,"#5f4a5e",-.38,.72-i%2*.05,-.38+i*.152,{rot:[0,0,-.14]})}});function If(t,e,n,i,s,r){for(let o=0;o<e;o++)Oe((a)=>{let l=(o/(e-1)-.5)*r,c=(o+(a>0?1:0))%2?1:2,h={part:c,pivot:[l,s,0]},u=(o/(e-1)-.5)*.35;t.rod([l,s,a*i*.3],[l+u*.5,s+.12,a*i*.66],.045,.035,n,h).rod([l+u*.5,s+.12,a*i*.66],[l+u,.01,a*i],.035,.012,n,h)})}function F1(){let t=new vt,e={part:3,pivot:[.3,.3,0]};return If(t,3,"#3d2a1c",.55,.24,.5),t.ball(.4,"#8a4a1e",-.1,.34,0,{top:"#e09a3c",s:[1.15,.78,.95]}).box(.86,.02,.03,"#3d2313",-.12,.655,0).ball(.26,"#5c3216",.34,.3,0,{...e,top:"#a8622a",s:[.8,.85,1.1]}).ball(.16,"#3d2313",.54,.25,0,{...e,s:[1,.8,1.15]}),Oe((n)=>{t.horn([.62,.22,n*.1],[1,.2,n*.9],[.6,0,-n*2.4],.32,.04,"#2c1a0e","#c98a4a",e).ball(.04,"#ffdf6a",.62,.34,n*.11,{...e,glow:.8});for(let[i,s]of[[.08,.2],[-.2,.24],[-.38,.14]])t.ball(.065,"#4d2a12",i,.58-Math.abs(i+.1)*.25,n*s,{s:[1,.45,1]})}),t.horn([.5,.36,0],[.8,.9,0],[.3,.2,0],.34,.055,"#3d2313","#e0aa62",e)}function O1(){let t=new vt;If(t,4,"#7d4c22",.72,.3,.7);for(let o=0;o<4;o++)t.ball(.3-o*.03,"#b5783a",.24-o*.22,.34,0,{top:"#e9b668",s:[.75,.62,1.15-o*.08]});let s={part:3,pivot:[-.5,.36,0]},r=[-.55,.38,0];for(let o=0;o<6;o++){let a=2.5-o*.48,l=[r[0]+Math.cos(a)*.22,r[1]+Math.sin(a)*.22,0];t.rod(r,l,.1-o*.008,.085-o*.008,o%2?"#b5783a":"#7d4c22",s).ball(.1-o*.008,"#e9b668",...l,s),r=l}return t.cone(.07,.26,6,"#3b2210",r[0]+.12,r[1]-.07,0,{...s,rot:[0,0,-2.1]}).ball(.045,"#8be04a",r[0]+.22,r[1]-.14,0,{...s,glow:.9}),Oe((o)=>{let a={part:o>0?7:8,pivot:[.35,.3,o*.25]};t.rod([.35,.32,o*.25],[.62,.34,o*.52],.07,.06,"#7d4c22",a).ball(.16,"#b5783a",.78,.34,o*.5,{...a,top:"#e9b668",s:[1.3,.7,.85]}).horn([.9,.35,o*.56],[1,0,o*.1],[0,0,-o*.9],.3,.06,"#7d4c22","#e9b668",a).horn([.9,.35,o*.44],[1,0,-o*.5],[0,0,o*.9],.24,.05,"#7d4c22","#e9b668",a).ball(.035,"#ff5a3c",.45,.5,o*.08,{glow:.9})}),t}function k1(){let t=new vt,e={part:3,pivot:[.05,.72,0]};Oe((s)=>{let r={part:s>0?1:2,pivot:[0,.42,s*.1]},o={part:s>0?7:8,pivot:[0,.72,s*.18]};t.rod([0,.44,s*.09],[.05,.2,s*.15],.07,.05,"#4b3a2c",r).rod([.05,.2,s*.15],[.02,0,s*.14],.05,.065,"#4b3a2c",r).rod([0,.72,s*.17],[.1,.5,s*.34],.055,.045,"#4b3a2c",o).rod([.1,.5,s*.34],[.32,.42,s*.32],.045,.03,"#4b3a2c",o);for(let a of[-1,0,1])t.cone(.022,.16,4,"#d9c79a",.38,.41+a*.03,s*.32+a*.045,{...o,rot:[0,0,-1.57]});t.ball(.04,"#ff7a3c",.17,.9,s*.07,{...e,glow:1})}),t.cyl(.17,.12,.42,7,"#4b3a2c",0,.6,0,{jitter:.2,top:"#6e5840"}).rock(.18,"#4b3a2c",.02,.88,0,{...e,top:"#7a6448",jitter:.2});for(let s=0;s<9;s++){let r=s*2.4;t.cone(.03,.24,4,"#d9c79a",Math.cos(r)*.13-.05,.5+s%4*.12,Math.sin(r)*.13*1.3,{rot:[Math.sin(r)*1.2,0,-Math.cos(r)*1.2]})}for(let[s,r,o,a]of[[-.04,1.05,0,.15],[-.12,.98,.12,.11],[-.12,.98,-.12,.11]])t.rock(a,"#5f7a2c",s,r,o,{...e,top:"#a3c04e",jitter:.2});return t.ball(.05,"#d8345a",.06,1.15,.08,e)}function B1(){let t=new vt;return t.ball(.17,"#2f3038",0,0,0,{top:"#565a6b",s:[1.6,.85,.9]}).ball(.12,"#2f3038",.3,.09,0,{top:"#565a6b"}).cone(.055,.2,5,"#e0a23c",.48,.07,0,{rot:[0,0,-1.65]}).box(.34,.03,.22,"#2f3038",-.36,.02,0),Oe((i)=>{let s={part:i>0?5:6,pivot:[0,.05,i*.1]};t.box(.32,.03,.36,"#2f3038",0,.06,i*.28,s).box(.25,.028,.26,"#565a6b",-.03,.06,i*.56,s);for(let r=0;r<3;r++)t.box(.07,.022,.26,"#2f3038",.05-r*.09,.06,i*(.76-r*.03),{...s,rot:[0,i*(.1+r*.16),0]});t.ball(.028,"#ff6a3c",.38,.13,i*.07,{glow:1})}),t}function z1(){let t=(n,i,s)=>({top:i,glow:s,part:3,pivot:[0,0,0]}),e=new vt;e.cone(.34,.8,9,"#3d7f8c",-.06,.02,0,{top:"#c9fff2",glow:.35,rot:[0,0,-.16]}).ball(.24,"#8fe3da",.04,.4,0,{top:"#eafff9",glow:.35}).ball(.16,"#12303a",.15,.38,0,{s:[.9,1.05,.95]});for(let n=0;n<5;n++)e.cone(.09,.4,5,"#2f6b78",-.12-n%2*.1,-.4,-.24+n*.12,{top:"#7fd6cf",glow:.25,rot:[3.14,0,.35]});return Oe((n)=>{e.ball(.036,"#f4ffb0",.28,.42,n*.065,{glow:1.2});let i={part:n>0?7:8,pivot:[0,.16,n*.2]};e.rod([0,.16,n*.2],[.34,.1,n*.3],.09,.05,"#7fd6cf",{...i,glow:.3}).ball(.065,"#dffff6",.38,.1,n*.3,{...i,glow:.4})}),e}var Pf={slime:()=>vf(.42,5),blob:()=>vf(.25,0),wolf:D1,troll:N1,beetle:F1,scorpion:O1,thorn:k1,raven:B1,ghost:z1,king:U1},_r="#a7a395",vr="#87847a",ea="#5d5c5e",H1="#6e7686",Zc="#7d5a3a",gr="#5a3f29",xr="#a37c50",yn="#59626e",_n="#e9bd4a",Re={part:20,pivot:[0,0,0]},Mf=(t)=>t<2?[_r,vr]:t<4?["#98a0aa","#757e8a"]:["#6b7180","#525866"],$i={stone:[["#99958a","#b4b0a3","#77746b"],["#a39f93","#bfbbad","#7f7c72"],["#bdb8a9","#d8d3c4","#96917f"],["#8c97a8","#b0bac9","#667182"],["#555d74","#757f99","#3b4154"]],wood:"#8d6340",woodLight:"#b98a5a",woodDark:"#5f432c",iron:yn,gold:_n},G1=(t,e)=>t?qd($i,t,e):$d($i,e),br=(t,e,n,i=.37)=>Yd(t,$i,e,n,i),W1={fire(t){let e=new vt;e.cyl(.98,1.05,.14,12,vr,0,.07,0,{jitter:.1}).cyl(.76,.84,.14,12,_r,0,.2,0,{jitter:.1}).cyl(.44,.34,.34,10,ea,0,.42,0).cyl(.48,.48,.08,10,t?_n:yn,0,.58,0,{glow:t?.15:0});let n=4+t*2;for(let i=0;i<n;i++){let s=i/n*6.283+.39,r=Math.cos(s)*.84,o=Math.sin(s)*.84;e.brick(.18,.5+t*.18,.18,_r,r,.36+t*.09,o,{rot:[0,-s,0]}).cone(.12,.2,4,"#ffffff",r,.72+t*.18,o,{team:1,rot:[0,.785-s,0]})}for(let[i,s,r,o]of[[0,0,.75,"#ff7a1e"],[.13,.08,.5,"#ffae2e"],[-.14,.05,.55,"#ff9326"],[.02,-.13,.5,"#ffae2e"],[0,.02,.42,"#ffe27a"]])e.cone(.15+t*.03,r*(1+t*.25),6,o,i,.56+r*(1+t*.25)/2,s,{glow:1.3,part:24,pivot:[0,.56,0]});return e},bow(t){let e=new vt,n=br(e,t,.86),i=1+t*.06;return e.rod([0,n,0],[0,n+.26,0],.06,.05,yn,Re).brick(.6*i,.08,.11,xr,.06,n+.31,0,Re),Oe((s)=>{e.rod([.3*i,n+.32,0],[.2,n+.34,s*.26*i],.035,.028,t>2?_n:Zc,Re).rod([.2,n+.34,s*.25*i],[.02,n+.33,s*.38*i],.028,.016,t>2?_n:Zc,Re).rod([.02,n+.33,s*.37*i],[-.2,n+.34,0],.009,.009,"#eee6d0",Re)}),e.rod([-.2,n+.38,0],[.42*i,n+.38,0],.015,.015,xr,Re).cone(.035,.11,5,"#e6edf3",.46*i,n+.38,0,{...Re,rot:[0,0,-1.57]})},mortar(t){let e=new vt,n=br(e,t,.5,.43),i=1+t*.08,s=.3*i,r=.44*i;Oe((o)=>{e.brick(.3,.26,.08,gr,0,n+.14,o*.22,Re)}),e.ball(.2*i,ea,-.04,n+.18,0,Re).rod([-.04,n+.16,0],[s,n+r,0],.18*i,.21*i,"#4a4f5a",Re,12).rod([s-.05,n+r-.06,0],[s+.02,n+r+.03,0],.235*i,.235*i,t>2?_n:yn,Re,12).rod([s+.01,n+r+.02,0],[s+.03,n+r+.045,0],.15*i,.15*i,"#15151a",Re,10);for(let o=0;o<3;o++)e.ball(.09,"#2c2f36",-.33,n+.06+(o>1?.13:0),(o-.5)*.18-(o>1?.18:0));return e},frost(t){let e=new vt,n=br(e,t,.52),i={part:23,pivot:[0,0,0],glow:.55},s=1+t*.18;for(let r=0;r<4;r++){let o=r*1.571+.785;e.horn([Math.cos(o)*.4,n,Math.sin(o)*.4],[Math.cos(o)*.3,1,Math.sin(o)*.3],[-Math.cos(o)*1.2,0,-Math.sin(o)*1.2],.42*s,.07,Mf(t)[1],"#c8f0ff")}e.cone(.17*s,.42*s,6,"#6fd0ff",0,n+.5*s,0,{...i,top:"#f2fdff"}).cone(.17*s,.26*s,6,"#4fb4ee",0,n+.16*s,0,{...i,rot:[3.1416,0,0]});for(let r=0;r<=t+1;r++){let o=r/(t+2)*6.283;e.add(new vt().cone(.045,.16,5,"#a8e6ff",0,0,0).build(),"#a8e6ff",Math.cos(o)*.34,n+.34,Math.sin(o)*.34,i)}return e},rune(t){let e=new vt,[i,s]=Mf(t),r=1.15+t*.16;e.cyl(.46,.52,.16,8,s,0,.08,0,{rot:[0,.39,0],jitter:.1}).cyl(.42,.42,.06,8,"#ffffff",0,.19,0,{team:1,rot:[0,.39,0]}).cyl(.17,.3,r,5,i,0,.18+r/2,0,{jitter:.2,rot:[0,.3,.02]});for(let a=0;a<5;a++){let l=a*1.2566+.93,c=.42+a%3*.28;for(let[h,u]of[[.08,.6],[-.08,-.6]])e.box(.03,.2,.045,"#9a7bff",Math.cos(l)*(.3-c*.085),c+h,Math.sin(l)*(.3-c*.085),{rot:[u,-l,0],glow:1.3})}let o={part:23,pivot:[0,0,0]};e.rock(.13+t*.025,"#c9b8ff",0,r+.42,0,{...o,glow:1});for(let a=0;a<2+t;a++){let l=a/(2+t)*6.283;e.rock(.075,s,Math.cos(l)*.32,r+.3,Math.sin(l)*.32,{...o,jitter:.2})}return t>2?e.cyl(.22,.22,.05,8,_n,0,r+.13,0,{glow:.2}):e},kettle(t){let e=new vt,n=br(e,t,.34,.42),i=1+t*.1;for(let r=0;r<3;r++){let o=r*2.094+.5;e.rod([Math.cos(o)*.42,n,Math.sin(o)*.42],[0,n+1.02*i,0],.035,.03,gr)}e.ball(.06,yn,0,n+1.02*i,0).rod([0,n+1*i,0],[0,n+.5*i,0],.012,.012,yn).ball(.3*i,"#3a3d45",0,n+.34*i,0,{s:[1,.82,1]}).cyl(.29*i,.29*i,.07,12,t>1?_n:yn,0,n+.5*i,0).cyl(.24*i,.24*i,.04,12,"#8be04a",0,n+.535*i,0,{glow:.9});for(let r=0;r<4+t;r++)e.ball(.05+r%2*.025,"#c9ff8a",Math.cos(r*2.4)*.14*i,n+(.58+r%3*.1)*i,Math.sin(r*2.4)*.14*i,{glow:.9,part:24,pivot:[0,n+.5*i,0]});return e},bolt(t){let e=new vt,n=br(e,t,1.06),i=1+t*.09;return e.cyl(.14,.18,.22,8,yn,0,n+.11,0,Re).brick(1*i,.12,.2,gr,.05,n+.28,0,Re).brick(.16,.2,.34,yn,.36*i,n+.3,0,Re),Oe((s)=>{e.rod([.36*i,n+.34,s*.1],[.14,n+.38,s*.62*i],.06,.03,t>2?_n:yn,Re).rod([.14,n+.38,s*.61*i],[-.36,n+.38,0],.013,.013,"#eee6d0",Re)}),e.rod([-.36,n+.4,0],[.64*i,n+.4,0],.03,.03,xr,Re).cone(.07,.24,6,t>1?"#9ff0e0":"#e6edf3",.74*i,n+.4,0,{...Re,rot:[0,0,-1.57],glow:t>1?.5:0}).cyl(.13,.13,.05,10,xr,-.36,n+.28,.14,{...Re,rot:[1.57,0,0]})},shop(){let t=new vt;t.brick(1.84,.14,1.76,vr,0,.07,0).brick(1.5,.78,1.3,"#b3aa96",-.05,.5,0,{jitter:.1}).roof(1.72,1.66,.86,"#f0ece6",-.05,.88,0,{team:.85});for(let[e,n]of[[-.82,-.68],[.72,-.68],[-.82,.68],[.72,.68]])t.brick(.2,.98,.2,_r,e,.5,n).cone(.14,.26,4,H1,e,1.1,n,{rot:[0,.785,0]});return Oe((e)=>{t.box(.05,.3,.2,"#ffd27a",.72,.56,e*.42,{glow:.6}).cone(.14,.16,4,"#ffd27a",.715,.78,e*.42,{glow:.6,s:[.2,1,1],rot:[0,.785,0]})}),t.box(.06,.56,.34,gr,.72,.42,0).cyl(.2,.2,.05,14,_n,.82,1.2,0,{rot:[0,0,1.571],glow:.15}).brick(.28,1.2,.28,vr,-.52,1.25,-.34).ball(.1,"#8a7bff",-.52,1.88,-.34,{glow:1,part:24,pivot:[-.52,1.84,-.34]}),t.brick(.3,.2,.18,yn,.5,.4,.98).brick(.2,.3,.14,gr,.5,.15,.98)},mine:(t)=>bf($i,t,"#7f7d78"),saw:(t)=>xf($i,t),quarry:(t)=>yf($i,t),hut:(t)=>_f($i,t)},Lf=(t,e,n=2)=>t==="wall"?G1(e,n):W1[t](e),Df={chest:()=>{let t=new vt().brick(.62,.3,.44,Zc,0,.16,0).cyl(.22,.22,.62,10,xr,0,.3,0,{rot:[0,0,1.571]});for(let e of[-.24,0,.24])t.box(.06,.34,.46,_n,e,.17,0,{glow:.15}).cyl(.23,.23,.06,10,_n,e,.3,0,{rot:[0,0,1.571],glow:.15});return t.brick(.12,.14,.05,"#fff0b0",0,.28,.24,{glow:.5})},hearth:()=>{let t=new vt().cyl(.98,1.05,.1,12,vr,0,.05,0,{jitter:.14});for(let e=0;e<9;e++){let n=e/9*6.283;t.brick(.3,.2,.24,_r,Math.cos(n)*.72,.17,Math.sin(n)*.72,{rot:[0,-n,.1*(e%3)],jitter:.1})}return t.cyl(.55,.55,.05,10,"#3a3532",0,.12,0).rod([-.3,.2,-.1],[.3,.2,.15],.06,.05,"#2e241d").rod([-.2,.22,.25],[.15,.22,-.3],.055,.05,"#392c22")},gate:()=>{let t=new vt;return Oe((e)=>{t.brick(.6,2.4,.6,ea,0,1.2,e*1.35,{jitter:.14}).brick(.74,.3,.74,"#494a50",0,.15,e*1.35).horn([0,2.3,e*1.35],[0,1,-e*.5],[0,-.2,-e*1.6],1.5,.3,ea,"#2f2f38")}),t.cyl(1.1,1.1,.08,16,"#c43bff",0,1.15,0,{rot:[0,0,1.571],glow:.9,top:"#4a1a7a"})}},Sf=(t)=>{let e=qo(1.45+t*.15,[[0,.95,0,.5],[.34,.82,.14,.36],[-.32,.84,-.1,.38]],"#3f5f3a","#7f9a55","#4d4234",.7);for(let n=0;n<11;n++){let i=n/11*6.283,s=.5+n%3*.08;e.rod([Math.cos(i)*s,1.3,Math.sin(i)*s],[Math.cos(i)*(s+.1),.55+n%3*.14,Math.sin(i)*(s+.1)],.055,.015,n%2?"#5c7a46":"#6f8c4e")}return e},wf=(t,e=1.3)=>{let n=new vt().rod([0,0,0],[.08,e*.6,0],.11,.07,t);for(let[i,s,r]of[[.45,1,.1],[-.35,1.05,.2],[.05,1.15,-.38],[-.15,.85,-.3]])n.rod([.07,e*.52,0],[i,e*s,r],.045,.012,t).rod([i*.6,e*s*.78,r*.6],[i*.9,e*(s+.16),r*.3],.02,.006,t);return n},Ef=(t)=>{let e=new vt;e.cyl(.15,.17,1.2+t*.2,9,"#4d7a42",0,.6+t*.1,0,{top:"#8db05a"}).ball(.15,"#8db05a",0,1.2+t*.2,0);for(let[s,r]of t?[[1,.6],[-1,.8]]:[[1,.7]])e.rod([0,r,0],[s*.34,r+.06,0],.09,.09,"#4d7a42",{},8).rod([s*.34,r,0],[s*.34,r+.42,0],.095,.085,"#4d7a42",{top:"#8db05a"},8).ball(.085,"#8db05a",s*.34,r+.42,0);return e.ball(.06,"#ff7a8c",.05,1.34+t*.2,.03)},Tf=(t)=>{let e=new vt;for(let i=0;i<5;i++){let s=i*1.257+t,r=.3+i%2*.12;e.horn([Math.cos(s)*r,0,Math.sin(s)*r],[Math.cos(s)*.5,1,Math.sin(s)*.5],[-Math.cos(s+.6)*2,.1,-Math.sin(s+.6)*2],1.5+i%3*.2,.09,"#43302c","#7a4f4a");for(let o=1;o<4;o++)e.cone(.03,.16,4,"#c9a98a",Math.cos(s)*(r+.1),o*.3,Math.sin(s)*(r+.1),{rot:[Math.sin(s)*1.3,0,-Math.cos(s)*1.3]})}for(let[i,s,r,o]of[[.1,1.05,.1,.34],[-.25,.8,-.15,.28],[.2,.7,-.25,.26]])e.rock(o,"#3c4a2c",i,s,r,{top:"#6f8040",jitter:.2,s:[1,.75,1]});return e.ball(.06,"#c42a4a",.25,1.1,.3).ball(.055,"#c42a4a",-.3,.95,.1)},Af=()=>{let t=new vt;for(let[e,n,i]of[[0,0,.26],[.14,.08,.17],[-.1,.1,.14]])t.cyl(.025,.035,i,5,"#e6dcc4",e,i/2,n).ball(.09,"#7f4fa8",e,i,n,{top:"#c38ae6",s:[1,.6,1],glow:.25});return t},V1=()=>jn("#4f6238","#93a558",6,.4).rod([.03,0,0],[.06,.52,.02],.01,.008,"#6d7a3c").cyl(.028,.028,.14,6,"#6b4426",.06,.54,.02),X1=()=>new vt().ball(.11,"#e9dfc8",0,.08,0,{s:[1.2,.9,1]}).ball(.03,"#2a2320",.1,.1,.05).ball(.03,"#2a2320",.1,.1,-.05).rod([-.25,.03,.2],[.05,.04,.28],.02,.02,"#e9dfc8"),q1=()=>{let t=new vt().brick(.66,.16,.66,"#8f8b82",0,.08,0).cyl(.23,.26,1.5,10,"#b5b0a2",0,.9,0,{jitter:.1});for(let e of[.55,1.05])t.cyl(.255,.255,.03,10,"#8f8b82",0,e,0);return t.brick(.6,.16,.6,"#a19c8e",.02,1.7,0,{rot:[.05,.1,.06]}).ball(.16,"#4d6b3a",.1,1.8,.05,{top:"#86a85a",s:[1.3,.4,1.2]})},Rf=()=>{let t=new vt;for(let[e,n,i,s,r]of[[-.18,.13,-.15,.4,.4],[.2,.12,.08,.36,-.3],[-.08,.11,.26,.32,.9],[.04,.32,-.02,.32,1.3],[.3,.09,-.28,.24,.2]])t.brick(s,s*.62,s*.72,n>.3?"#cdbd99":"#a89876",e,n,i,{rot:[r*.2,r,r*.25],jitter:.16});return t.cyl(.13,.13,.36,8,"#e2d5b5",-.28,.13,.1,{rot:[1.571,0,.7]})},Nf=(t)=>{let e=t==="hochland",n=t==="flut";return{sky:n?"#a9bdc6":e?"#c9cfe0":"#bccbc9",haze:[16,58],sun:e?"#fff0d8":"#ffe9c8",sunPower:2.7,air:"#cfdcff",earth:"#6f6a58",airPower:1.55,water:n?"#3f7f86":"#3a7780",soil:[["#5f6f3a","#7f8a4a"],["#eef3f8","#ffffff"],["#d9b06c","#e8c888"],["#54602f","#6f7238"],["#8f9866","#a8ab78"]],rock:["#5f6156","#8b97a6","#b07f50","#5a5348","#77756c"],mud:"#413c26",road:"#a39a84",hill:[["#748048","#8d9656"],["#c6d3e0","#e3ecf4"],["#c4945a","#d6ac70"],["#656a3a","#7f8046"],["#9ea676","#b2b584"]],bed:"#6b6a4a",trees:[[()=>Sf(0),()=>Sf(1),()=>wf("#5b5142")],[()=>$o(1.7,"#2f5d55","#4f8272","#f4fafd"),()=>$o(2.1,"#2b544f","#48786b","#f4fafd"),()=>$o(1.3,"#34655a","#568a78","#eef6fb")],[()=>Ef(0),()=>Ef(1),()=>wf("#a98a62",1)],[()=>Tf(0),()=>Tf(1.4),()=>qo(1.5,[[0,1,0,.5],[.3,.8,.2,.36],[-.3,.84,-.1,.38]],"#2f4426","#61762f","#3d2d26",.85)],[()=>qo(1.4,[[0,1,0,.48],[.28,.82,.1,.34]],"#55793a","#a3bd5c")]],rocks:[0,1,2].map((i)=>()=>Yo("#63656b","#a2a4a6",i)),wall:[],dress:pf,paving:{types:[1,2,3],draw:mf,worn:[[.66,"#c3c8a8"],[.56,"#eef4fb"],[.62,"#fff0cf"],[.64,"#c2c29c"],[.84,"#f4f0e2"]]},prop:q1,rubble:Rf,vein:()=>Xo("#7f7d78"),decor:[[V1,()=>jn("#4f6238","#93a558"),Af,()=>jn("#5f7040","#a5b262",7,.3)],[()=>jn("#8fa5b0","#eef6fb",4,.16),()=>Yo("#9fb0c0","#f4fafd",1)].map((i,s)=>s?()=>yr(i(),.3):i),[()=>jn("#a08a4a","#e0cc88",4,.2),X1,()=>yr(Yo("#b58452","#e8c088",2),.3)],[()=>jn("#4a5a2a","#8a9a44",6,.28),Af,()=>jn("#5a3a34","#9a5a4a",5,.3)],[()=>jn("#6f8a44","#b9c878"),()=>yr(Rf(),.6)]],decorChance:[.36,.1,.13,.36,.16]}};var zf=["#6f7d42","#dfe7ee","#d9b272","#5b6634","#a3a886"],Mr=Jo.builds.findIndex((t)=>t.id==="fire"),vn=(t,e,n)=>{let i=Jo.builds.findIndex((s)=>s.id===n);return Object.values(t.b).filter((s)=>s[0]===i&&s[5]===e.you)},Uf=(t)=>t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`:`${t} s`,Ts=(t,e,n)=>{let i=e.land.spots[n],s=t.b[e.taken[Math.floor(i.y)*e.land.w+Math.floor(i.x)]];return s?.[0]===Mr?s:void 0};function Ff(t,e,n,i){let s=-1,r=Gc;return e.land.spots.forEach((o,a)=>{if(!Ts(t,e,a)?.[7])return;let l=Math.hypot(o.x-n,o.y-i);if(l<r)r=l,s=a}),s}var Of=(t,e)=>e.land.spots.some((n,i)=>{let s=Ts(t,e,i);return n.kind===lf&&s?.[5]===e.you&&s[7]}),kf=(t)=>t.map((e,n)=>(n===0?"":n===t.length-1?" und ":", ")+cf[e]).join(""),Kc=!1,Jc=new Ot("#ffffff"),$1={defs:Jo,hat:"kapuze",theme:Nf,build:Lf,mobs:Pf,more:Df,map:zf,lies:!0,fly:{bow:["arrow",.35,1],mortar:["boulder",2.4,1],frost:["frost",.5,1],rune:null,kettle:["poison",1.5,1],bolt:["spear",.15,1]},info:(t)=>({title:t.final?"Der Steinkönig ist da":t.wave?`Welle ${t.wave} von ${t.waves}`:"Noch ist es still",text:t.final?`noch ${Uf(t.next)} durchhalten`:`in ${Uf(t.next)} aus ${t.from.length===4?"allen Landen":kf(t.from)}`}),lab:(t,e)=>vn(t,e,"shop").some((n)=>n[7])||Of(t,e),study:(t,e)=>Of(t,e)?"Im Archiv bekommst du die Hälfte der Kosten zurück.":"",tip(t,e){if(!vn(t,e,"fire").length)return"Such dir eine Ruine aus. Jede hat einen Vorteil. Dort Bauen, dann Herdfeuer: Das erste ist umsonst.";if(!vn(t,e,"fire").some((n)=>n[7]))return"Bleib beim Herdfeuer, bis es brennt.";if(!vn(t,e,"mine").length)return"Setz eine Goldmine auf die Ader in deiner Ruine.";if(!vn(t,e,"bow").length)return"Ein Bogenturm neben ein Tor: Dort müssen die Gegner durch.";if(vn(t,e,"wall").length<2)return"Mauer Lücken zu. Lass einen Weg offen, dann laufen sie dort an deinen Türmen vorbei.";if(!vn(t,e,"quarry").length&&t.r[e.you][2]<40)return"Stein wird knapp. Ein Steinmetz trägt Schutthaufen ab, oder tipp selbst auf einen.";if(t.wave>=2&&vn(t,e,"bow").every((n)=>n[3]===0))return"Tipp auf einen Turm und bau ihn aus.";if(t.wave>=4&&!vn(t,e,"shop").length)return"Die Werkstatt schaltet die Balliste und die Forschung frei.";if(t.wave>=5&&vn(t,e,"fire").length<2&&e.land.spots.some((n,i)=>!Ts(t,e,i)))return"Genug Vorräte? Erobere mit einem zweiten Herdfeuer eine weitere Ruine.";return""},may:(t,e,n,i,s)=>n===Mr||Ff(t,e,i+.5,s+.5)>=0,cost(t,e,n,i,s,r){if(n===Mr&&i===0&&!Kc)return 0;let o=Ff(t,e,s,r);return o>=0&&e.land.spots[o].kind===af?.8:1},note(t,e,n){let i=t.b[n];if(i[0]!==Mr)return"";let s=e.land.spots.findIndex((o)=>Math.floor(o.x)===i[1]+1&&Math.floor(o.y)===i[2]+1),r=Ss[e.land.spots[s]?.kind];return!r?"":r.id==="archiv"&&i[5]===e.you?"lab":`${r.name}: ${r.perk}`},grab:(t,e)=>t.down[e.you]?{text:`Gleich wieder auf den Beinen: ${t.down[e.you]} s`,done:1-t.down[e.you]/10,c:""}:null,marks:(t,e)=>t.from.map((n)=>({x:e.land.doors[n][0],y:e.land.doors[n][1],c:"#ff6ae0"})),props(t,e){e.land.spots.forEach((n,i)=>{if(Ts(t,e,i))return;let s=e.stage.height(n.x,n.y);if(e.stage.at("hearth").add(n.x,s,n.y,0,1,Jc),t.chest[i])e.stage.at("chest").add(n.x,s+.12,n.y,i*1.3,1,Jc)});for(let[n,i]of e.land.doors)e.stage.at("gate").add(n+.5,0,i+.5,-Math.atan2(e.land.h/2-i,e.land.w/2-n),1,Jc)},overlay(t,e,n){let i=t.h[e.you],s=e.you>=0&&!vn(t,e,"fire").length;if(e.land.spots.forEach((r,o)=>{let a=Ss[r.kind],l=Ts(t,e,o),c=i?Math.hypot(r.x-i[0],r.y-i[1]):0;if(l?.[7]&&e.placing>=0&&e.placing!==Mr&&c<24)e.ring(n,r.x,r.y,Gc,"rgba(255,190,90,.85)","",3,[12,8]);if(l)return;let h=e.at(r.x,r.y,1.1);if(h.on&&(e.you<0||c<14))Y1(n,h.x,h.y,a.name,a.perk,e.you<0?1.15:1)}),s&&e.placing<0){let r=e.land.spots.map((o,a)=>({p:o,n:a,d:Math.hypot(o.x-i[0],o.y-i[1])})).filter((o)=>!Ts(t,e,o.n)).sort((o,a)=>o.d-a.d);for(let o of r.slice(0,3))if(o.d>9)e.guide(n,o.p.x,o.p.y,Ss[o.p.kind].name,"#ffcf7a",.3)}for(let r in t.m)if(t.m[r][0]===hf&&e.you>=0)e.guide(n,t.m[r][1],t.m[r][2],"","#7ff0c8",3.4)},event(t,e,n){let[i,s,r,o]=t,a=n.you;if(i==="wave"){let l=s===e.waves,c=t.slice(2);n.panel.toast(l?"Der Steinkönig kommt":`Welle ${s}`,l?"Erlegt ihn oder haltet durch":c.length===4?"aus allen Landen":`aus ${kf(c)}`),[0,.22].forEach((h,u)=>{Ue("sawtooth",l?92:147,l?90:145,.7,.1,h),Ue("triangle",(l?92:147)*(u?1.5:1),(l?92:147)*(u?1.49:1),.9,.16,h)})}else if(i==="lit"){if(s===a)Kc=!0;let l=n.land.spots[r];if(!l)return;if(n.stage.burst(l.x,.8,l.y,26,3.2,["#ff9326","#ffe27a","#ff5a1e"],.12,1.1,2),s===a)n.panel.toast(Ss[l.kind].name,Ss[l.kind].perk);[392,494,587].forEach((c,h)=>Ue("triangle",c,c,.24,s===a?.13:.05,h*.1))}else if(i==="lost")n.panel.toast("Herdfeuer erloschen",s===a?"Deine Ruine ist gefallen":`Die Ruine von ${n.name(s)} ist gefallen`),[330,262,196].forEach((l,c)=>Ue("triangle",l,l*.97,.32,.14,c*.16));else if(i==="loot"){if(n.stage.burst(r,.5,o,16,2.6,["#ffd75a","#fff0b0"],.1,.9),s===a)n.float(r,o,`+${t[4]} Gold, Holz und Stein`,"#ffd75a",1.6),[660,880,990].forEach((l,c)=>Ue("triangle",l,l,.12,.1,c*.06))}else if(i==="bow"){let l=e.h[s];if(!l)return;n.stage.flights.push({kind:"arrow",x0:l[0],y0:.7+n.stage.height(l[0],l[1]),z0:l[1],to:()=>[r,.5,o],arc:.15,t:0,time:Math.max(60,Math.hypot(r-l[0],o-l[1])*60),size:.8}),n.play(l[0],l[1],"triangle",620,260,.06,.05)}else if(i==="bite"){let l=e.h[s];if(n.stage.burst(l[0],.7,l[1],8,2.4,["#ff5470","#ffd0d8"],.09,.6),s===a)Nn(90),n.stage.shake=.9,Ue("square",210,70,.25,.14)}else if(i==="down"){if(s===a)n.panel.toast("Niedergeschlagen","Gleich stehst du wieder am Herdfeuer"),Nn(250),Ue("triangle",420,110,.6,.16)}else if(i==="run"){let l=e.h[s];n.stage.burst(l[0],.1,l[1],8,1.8,["#d8d0b8"],.16,.5,2),n.play(l[0],l[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,494,587,784]:[330,277,220,165]).forEach((l,c)=>Ue("triangle",l,l,.34,.16,c*.17))},result(t,e){let n=t.h.map((i,s)=>s).sort((i,s)=>t.k[s][0]-t.k[i][0]);return{title:t.win?"Die Mauern halten":"Das letzte Feuer ist aus",text:t.win?`${t.waves} Wellen überstanden, der Morgen graut.`:`In Welle ${t.wave} von ${t.waves} fiel die letzte Ruine.`,rows:n.map((i)=>({name:e.name(i),color:dn[e.lobby.seats[i]?.color??7],value:`${t.k[i][0]} erlegt, ${t.k[i][4]} gebaut`}))}}};function Y1(t,e,n,i,s,r){t.textAlign="center",t.textBaseline="middle",t.font=`400 ${17*r}px "New Rocker", serif`;let o=t.measureText(i).width;t.font=`600 ${12.5*r}px system-ui, sans-serif`;let a=Math.max(o,t.measureText(s).width)+20*r;t.fillStyle="rgba(24,26,34,.82)",t.beginPath(),t.roundRect(e-a/2,n-21*r,a,42*r,9*r),t.fill(),t.fillStyle="#dfe3ea",t.fillText(s,e,n+9*r),t.font=`400 ${17*r}px "New Rocker", serif`,t.fillStyle="#ffcf7a",t.fillText(i,e,n-8*r)}var Bf=new Map;function Z1(t,e){if(t!=="map")return null;let n=Bf.get(e);if(!n){let i=Hc(df(e,4,5),zf);Bf.set(e,n=Rc(148,92,(s)=>s.drawImage(i,0,28,148,92,0,0,148,92)))}return Rc(148,92,(i)=>i.drawImage(n,0,0))}var na=new zc($1),J1=na.start.bind(na);na.start=(t,e)=>{Kc=!1,J1(t,e)};Wd({id:"alte-mauern",title:"Alte Mauern",right:"buttons",view:na,preview:Z1,how:["<b>Gemeinsam:</b> Aus Moor, Frosthang, Wüste und Dornwald kommen Wellen und wollen eure Herdfeuer löschen. Solange eins brennt, seid ihr im Spiel.","<b>Ruine wählen:</b> Acht Ruinen, jede mit eigenem Grundriss und Vorteil. Ein Herdfeuer macht sie zu deiner, das erste ist umsonst. Gebaut wird nur im Umkreis.","<b>Gegner lenken:</b> Sie nehmen den kürzesten offenen Weg. Mauer Lücken zu, lass ein Tor frei und stell dort die Türme auf. Ist alles dicht, brechen sie durch.","<b>Türme mischen:</b> Panzerkäfer brauchen Mörser, Geister brauchen Magie, und nur Bogen, Balliste, Frost und Runen treffen in die Luft.","<b>Gold, Holz, Stein:</b> Goldmine auf eine Ader, Sägewerk an den Wald, Steinmetz zu den Schutthaufen. In leeren Ruinen stehen Kisten.","<b>Laufen und Bauen:</b> Links ziehen oder auf den Boden tippen. Auf ein eigenes Gebäude tippen, um es auszubauen. Anhöhen geben Türmen mehr Reichweite.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
