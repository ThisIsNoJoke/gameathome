var kh="188";var Bh=0,Na=1,zh=2;var ks=1,jr=2,hs=3,us=0,je=1,Rn=2,Ri=0,Bs=1,Ua=2,Fa=3,Oa=4,Hh=5;var ds=100,Gh=101,Wh=102,Vh=103,Xh=104,qh=200,$h=201,Yh=202,Zh=203,Jh=204,Kh=205,jh=206,Qh=207,tu=208,eu=209,nu=210,iu=211,su=212,ru=213,ou=214,au=0,lu=1,cu=2,ka=3,hu=4,uu=5,du=6,fu=7,pu=0,mu=1,gu=2,Cn=0,Ba=1,za=2,Ha=3,zs=4,Ga=5,Wa=6,Va=7;var Ci=301,oi=302,Hs=303,Gs=304,Ws=1e3,Qr=1001,xu=1002,rn=1003,to=1004;var Xa=1005;var ln=1006,bu=1007;var fs=1008;var bn=1009,_u=1010,yu=1011,Vs=1012,qa=1013,ai=1014,In=1015,Pn=1016,$a=1017,Ya=1018,Ii=1020,vu=35902,Mu=35899,Su=1021,wu=1022,Vn=1023,Pi=1026,Xn=1027,Eu=1028,Za=1029,Li=1030,Ja=1031;var Ka=1033,eo=33776,no=33777,io=33778,so=33779,ja=35840,Qa=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,ro=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,dl=37812,fl=37813,pl=37814,ml=37815,gl=37816,xl=37817,bl=37818,_l=37819,yl=37820,vl=37821,Ml=36492,Sl=36494,wl=36495,El=36283,Tl=36284,oo=36285,Al=36286;var Rl=3201;var Cl=0,Tu=1,Di="",Xs="srgb",Il="srgb-linear",Pl="linear",be="srgb";var Au=512,Ru=513,Cu=514,Ll=515,Iu=516,Pu=517,Dl=518,Nl=519;var Ul=35048;var Fl="300 es",Ol=2e3;function Vf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Xf.Float16Array=Float16Array;function qf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function Ns(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Lu(){let t=Ns("canvas");return t.style.display="block",t}var sh={},ls=null;function kl(...t){let e="THREE."+t.shift();if(ls)ls("log",e,...t);else console.log(e,...t)}function Du(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Zt(...t){t=Du(t);let e="THREE."+t.shift();if(ls)ls("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function $t(...t){t=Du(t);let e="THREE."+t.shift();if(ls)ls("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function Tn(...t){let e=t.join(" ");if(e in sh)return;sh[e]=!0,Zt(...t)}function Nu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Uu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class qn{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var sa=Math.PI/180,Jr=180/Math.PI;function ps(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[t&255]+We[t>>8&255]+We[t>>16&255]+We[t>>24&255]+"-"+We[e&255]+We[e>>8&255]+"-"+We[e>>16&15|64]+We[e>>24&255]+"-"+We[n&63|128]+We[n>>8&255]+"-"+We[n>>16&255]+We[n>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function re(t,e,n){return Math.max(e,Math.min(n,t))}function $f(t,e){return(t%e+e)%e}function ra(t,e,n){return(1-n)*t+n*e}function ao(t){return Math.pow(2,Math.floor(Math.log2(t)))}function Bl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Bl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function Zf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=Bl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class pt{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,o){let a=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],f=s[r+2],g=s[r+3];if(h!==g||a!==u||l!==d||c!==f){let _=a*u+l*d+c*f+h*g;if(_<0)u=-u,d=-d,f=-f,g=-g,_=-_;let m=1-o;if(_<.9995){let p=Math.acos(_),S=Math.sin(p);m=Math.sin(m*p)/S,o=Math.sin(o*p)/S,a=a*m+u*o,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o}else{a=a*m+u*o,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o;let p=1/Math.sqrt(a*a+l*l+c*c+h*h);a*=p,l*=p,c*=p,h*=p}}t[e]=a,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let o=n[i],a=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],f=s[r+3];return t[e]=o*f+c*h+a*d-l*u,t[e+1]=a*f+c*u+l*h-o*d,t[e+2]=l*f+c*d+o*u-a*h,t[e+3]=c*f-o*h-a*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:o,sin:a}=Math,l=o(n/2),c=o(i/2),h=o(s/2),u=a(n/2),d=a(i/2),f=a(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"YXZ":this._x=u*c*h+l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"ZXY":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h-u*d*f;break;case"ZYX":this._x=u*c*h-l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h+u*d*f;break;case"YZX":this._x=u*c*h+l*d*f,this._y=l*d*h+u*c*f,this._z=l*c*f-u*d*h,this._w=l*c*h-u*d*f;break;case"XZY":this._x=u*c*h-l*d*f,this._y=l*d*h-u*c*f,this._z=l*c*f+u*d*h,this._w=l*c*h+u*d*f;break;default:Zt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10],u=n+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-a)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>o&&n>h){let d=2*Math.sqrt(1+n-o-h);this._w=(c-a)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(o>h){let d=2*Math.sqrt(1+o-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(a+c)/d}else{let d=2*Math.sqrt(1+h-n-o);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(a+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<1e-8)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:o,_y:a,_z:l,_w:c}=e;return this._x=n*c+r*o+i*l-s*a,this._y=i*c+r*a+s*o-n*l,this._z=s*c+r*l+n*a-i*o,this._w=r*c-n*o-i*a-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,o=this.dot(t);if(o<0)n=-n,i=-i,s=-s,r=-r,o=-o;let a=1-e;if(o<.9995){let l=Math.acos(o),c=Math.sin(l);a=Math.sin(a*l)/c,e=Math.sin(e*l)/c,this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+i*e,this._z=this._z*a+s*e,this._w=this._w*a+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:o,w:a}=t,l=2*(r*i-o*n),c=2*(o*e-s*i),h=2*(s*n-r*e);return this.x=e+a*l+r*h-o*c,this.y=n+a*c+o*l-s*h,this.z=i+a*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:o,z:a}=e;return this.x=i*a-s*o,this.y=s*r-n*a,this.z=n*o-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oa.copy(this).projectOnVector(t),this.sub(oa)}reflect(t){return this.sub(oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var oa=new z,rh=new Xe;class jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,o,a,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l)}set(t,e,n,i,s,r,o,a,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=o,c[3]=e,c[4]=s,c[5]=a,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[3],a=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],f=n[8],g=i[0],_=i[3],m=i[6],p=i[1],S=i[4],b=i[7],v=i[2],M=i[5],E=i[8];return s[0]=r*g+o*p+a*v,s[3]=r*_+o*S+a*M,s[6]=r*m+o*b+a*E,s[1]=l*g+c*p+h*v,s[4]=l*_+c*S+h*M,s[7]=l*m+c*b+h*E,s[2]=u*g+d*p+f*v,s[5]=u*_+d*S+f*M,s[8]=u*m+d*b+f*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8];return e*r*c-e*o*l-n*s*c+n*o*a+i*s*l-i*r*a}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=c*r-o*l,u=o*a-c*s,d=l*s-r*a,f=e*h+n*u+i*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=h*g,t[1]=(i*l-c*n)*g,t[2]=(o*n-i*r)*g,t[3]=u*g,t[4]=(c*e-i*a)*g,t[5]=(i*s-o*e)*g,t[6]=d*g,t[7]=(n*a-l*e)*g,t[8]=(r*e-n*s)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,o){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*r+l*o)+r+t,-i*l,i*a,-i*(-l*r+a*o)+o+e,0,0,1),this}scale(t,e){return Tn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(aa.makeScale(t,e)),this}rotate(t){return Tn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(aa.makeRotation(-t)),this}translate(t,e){return Tn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(aa.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var aa=new jt,oh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ah=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jf(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){if(this.enabled===!1||r===o||!r||!o)return s;if(this.spaces[r].transfer==="srgb")s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b);if(this.spaces[r].primaries!==this.spaces[o].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ);if(this.spaces[o].transfer==="srgb")s.r=as(s.r),s.g=as(s.g),s.b=as(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:oh,fromXYZ:ah,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:oh,fromXYZ:ah,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var ae=Jf();function Wn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function as(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var $i;class zl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if($i===void 0)$i=Ns("canvas");$i.width=t.width,$i.height=t.height;let i=$i.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=$i}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ns("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Wn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Wn(e[n]/255)*255);else e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return Zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Kf=0;class qs{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)if(i[r].isDataTexture)s.push(la(i[r].image));else s.push(la(i[r]))}else s=la(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function la(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return zl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return Zt("Texture: Unable to serialize Texture."),{}}var jf=0,ca=new z;class ke extends qn{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,o=1023,a=1009,l=ke.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=ps(),this.name="",this.source=new qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=a,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ca).x}get height(){return this.source.getSize(ca).y}get depth(){return this.source.getSize(ca).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=300;ke.DEFAULT_ANISOTROPY=1;class ve{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=re(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=.01,o=.1,a=t.elements,l=a[0],c=a[4],h=a[8],u=a[1],d=a[5],f=a[9],g=a[2],_=a[6],m=a[10];if(Math.abs(c-u)<.01&&Math.abs(h-g)<.01&&Math.abs(f-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+g)<.1&&Math.abs(f+_)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(l+1)/2,b=(d+1)/2,v=(m+1)/2,M=(c+u)/4,E=(h+g)/4,x=(f+_)/4;if(S>b&&S>v)if(S<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(S),i=M/n,s=E/n;else if(b>v)if(b<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(b),n=M/i,s=x/i;else if(v<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(v),n=E/s,i=x/s;return this.set(n,i,s,e),this}let p=Math.sqrt((_-f)*(_-f)+(h-g)*(h-g)+(u-c)*(u-c));if(Math.abs(p)<.001)p=1;return this.x=(_-f)/p,this.y=(h-g)/p,this.z=(u-c)/p,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=re(this.x,t.x,e.x),this.y=re(this.y,t.y,e.y),this.z=re(this.z,t.z,e.z),this.w=re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=re(this.x,t,e),this.y=re(this.y,t,e),this.z=re(this.z,t,e),this.w=re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hl extends qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new ke({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let o=this.textures[s],a=o.images?o.images[0]:o.image;if(a.width=t,a.height=e,a.depth=n,o.isData3DTexture!==!0)o.isArrayTexture=a.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new qs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cn extends Hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lo extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gl extends ke{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class ce{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,o,a,l,c,h,u,d,f,g,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,o,a,l,c,h,u,d,f,g,_)}set(t,e,n,i,s,r,o,a,l,c,h,u,d,f,g,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=o,m[13]=a,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=f,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Yi.setFromMatrixColumn(t,0).length(),s=1/Yi.setFromMatrixColumn(t,1).length(),r=1/Yi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),o=Math.sin(n),a=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,f=o*c,g=o*h;e[0]=a*c,e[4]=-a*h,e[8]=l,e[1]=d+f*l,e[5]=u-g*l,e[9]=-o*a,e[2]=g-u*l,e[6]=f+d*l,e[10]=r*a}else if(t.order==="YXZ"){let u=a*c,d=a*h,f=l*c,g=l*h;e[0]=u+g*o,e[4]=f*o-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-o,e[2]=d*o-f,e[6]=g+u*o,e[10]=r*a}else if(t.order==="ZXY"){let u=a*c,d=a*h,f=l*c,g=l*h;e[0]=u-g*o,e[4]=-r*h,e[8]=f+d*o,e[1]=d+f*o,e[5]=r*c,e[9]=g-u*o,e[2]=-r*l,e[6]=o,e[10]=r*a}else if(t.order==="ZYX"){let u=r*c,d=r*h,f=o*c,g=o*h;e[0]=a*c,e[4]=f*l-d,e[8]=u*l+g,e[1]=a*h,e[5]=g*l+u,e[9]=d*l-f,e[2]=-l,e[6]=o*a,e[10]=r*a}else if(t.order==="YZX"){let u=r*a,d=r*l,f=o*a,g=o*l;e[0]=a*c,e[4]=g-u*h,e[8]=f*h+d,e[1]=h,e[5]=r*c,e[9]=-o*c,e[2]=-l*c,e[6]=d*h+f,e[10]=u-g*h}else if(t.order==="XZY"){let u=r*a,d=r*l,f=o*a,g=o*l;e[0]=a*c,e[4]=-h,e[8]=l*c,e[1]=u*h+g,e[5]=r*c,e[9]=d*h-f,e[2]=f*h-d,e[6]=o*c,e[10]=g*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Qf,t,tp)}lookAt(t,e,n){let i=this.elements;if(en.subVectors(t,e),en.lengthSq()===0)en.z=1;if(en.normalize(),ei.crossVectors(n,en),ei.lengthSq()===0){if(Math.abs(n.z)===1)en.x+=1e-4;else en.z+=1e-4;en.normalize(),ei.crossVectors(n,en)}return ei.normalize(),Mr.crossVectors(en,ei),i[0]=ei.x,i[4]=Mr.x,i[8]=en.x,i[1]=ei.y,i[5]=Mr.y,i[9]=en.y,i[2]=ei.z,i[6]=Mr.z,i[10]=en.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],o=n[4],a=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],f=n[2],g=n[6],_=n[10],m=n[14],p=n[3],S=n[7],b=n[11],v=n[15],M=i[0],E=i[4],x=i[8],w=i[12],y=i[1],R=i[5],C=i[9],P=i[13],D=i[2],L=i[6],U=i[10],k=i[14],O=i[3],Z=i[7],W=i[11],Y=i[15];return s[0]=r*M+o*y+a*D+l*O,s[4]=r*E+o*R+a*L+l*Z,s[8]=r*x+o*C+a*U+l*W,s[12]=r*w+o*P+a*k+l*Y,s[1]=c*M+h*y+u*D+d*O,s[5]=c*E+h*R+u*L+d*Z,s[9]=c*x+h*C+u*U+d*W,s[13]=c*w+h*P+u*k+d*Y,s[2]=f*M+g*y+_*D+m*O,s[6]=f*E+g*R+_*L+m*Z,s[10]=f*x+g*C+_*U+m*W,s[14]=f*w+g*P+_*k+m*Y,s[3]=p*M+S*y+b*D+v*O,s[7]=p*E+S*R+b*L+v*Z,s[11]=p*x+S*C+b*U+v*W,s[15]=p*w+S*P+b*k+v*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],o=t[5],a=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],f=t[3],g=t[7],_=t[11],m=t[15],p=a*d-l*u,S=o*d-l*h,b=o*u-a*h,v=r*d-l*c,M=r*u-a*c,E=r*h-o*c;return e*(g*p-_*S+m*b)-n*(f*p-_*v+m*M)+i*(f*S-g*v+m*E)-s*(f*b-g*M+_*E)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],o=t[9],a=t[2],l=t[6],c=t[10];return e*(r*c-o*l)-n*(s*c-o*a)+i*(s*l-r*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],o=t[5],a=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],f=t[12],g=t[13],_=t[14],m=t[15],p=e*o-n*r,S=e*a-i*r,b=e*l-s*r,v=n*a-i*o,M=n*l-s*o,E=i*l-s*a,x=c*g-h*f,w=c*_-u*f,y=c*m-d*f,R=h*_-u*g,C=h*m-d*g,P=u*m-d*_,D=p*P-S*C+b*R+v*y-M*w+E*x;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=(o*P-a*C+l*R)*L,t[1]=(i*C-n*P-s*R)*L,t[2]=(g*E-_*M+m*v)*L,t[3]=(u*M-h*E-d*v)*L,t[4]=(a*y-r*P-l*w)*L,t[5]=(e*P-i*y+s*w)*L,t[6]=(_*b-f*E-m*S)*L,t[7]=(c*E-u*b+d*S)*L,t[8]=(r*C-o*y+l*x)*L,t[9]=(n*y-e*C-s*x)*L,t[10]=(f*M-g*b+m*p)*L,t[11]=(h*b-c*M-d*p)*L,t[12]=(o*w-r*R-a*x)*L,t[13]=(e*R-n*w+i*x)*L,t[14]=(g*S-f*v-_*p)*L,t[15]=(c*v-h*S+u*p)*L,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:o,z:a}=t,l=s*r,c=s*o;return this.set(l*r+n,l*o-i*a,l*a+i*o,0,l*o+i*a,c*o+n,c*a-i*r,0,l*a-i*o,c*a+i*r,s*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:o,_w:a}=e,l=s+s,c=r+r,h=o+o,u=s*l,d=s*c,f=s*h,g=r*c,_=r*h,m=o*h,p=a*l,S=a*c,b=a*h,{x:v,y:M,z:E}=n;return i[0]=(1-(g+m))*v,i[1]=(d+b)*v,i[2]=(f-S)*v,i[3]=0,i[4]=(d-b)*M,i[5]=(1-(u+m))*M,i[6]=(_+p)*M,i[7]=0,i[8]=(f+S)*E,i[9]=(_-p)*E,i[10]=(1-(u+g))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Yi.set(i[0],i[1],i[2]).length(),o=Yi.set(i[4],i[5],i[6]).length(),a=Yi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;pn.copy(this);let l=1/r,c=1/o,h=1/a;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=c,pn.elements[5]*=c,pn.elements[6]*=c,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),f,g;if(a)f=s/(r-s),g=r*s/(r-s);else if(o===2e3)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(o===2001)f=-r/(r-s),g=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,o=2e3,a=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),f,g;if(a)f=1/(r-s),g=r/(r-s);else if(o===2e3)f=-2/(r-s),g=-(r+s)/(r-s);else if(o===2001)f=-1/(r-s),g=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Yi=new z,pn=new ce,Qf=new z(0,0,0),tp=new z(1,1,1),ei=new z,Mr=new z,en=new z,lh=new ce,ch=new Xe;class sn{constructor(t=0,e=0,n=0,i=sn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],o=i[8],a=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(re(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-re(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(o,d),this._z=Math.atan2(a,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(re(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(a,s);break;case"ZYX":if(this._y=Math.asin(-re(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(a,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(re(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(o,d);break;case"XZY":if(this._z=Math.asin(-re(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(o,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:Zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}sn.DEFAULT_ORDER="XYZ";class co{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var ep=0,hh=new z,Zi=new Xe,On=new ce,Sr=new z,Es=new z,np=new z,ip=new Xe,uh=new z(1,0,0),dh=new z(0,1,0),fh=new z(0,0,1),ph={type:"added"},sp={type:"removed"},Ji={type:"childadded",child:null},ha={type:"childremoved",child:null},ua=!0,da=!0;class Ke extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ke.DEFAULT_UP.clone();let t=new z,e=new sn,n=new Xe,i=new z(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ce},normalMatrix:{value:new jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=ua,this.matrixWorldAutoUpdate=da,this.matrixWorldNeedsUpdate=!1,this.layers=new co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(t,e){return Zi.setFromAxisAngle(t,e),this.quaternion.premultiply(Zi),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(On.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)Sr.copy(t);else Sr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)On.lookAt(Es,Sr,this.up);else On.lookAt(Sr,Es,this.up);if(this.quaternion.setFromRotationMatrix(On),i)On.extractRotation(i.matrixWorld),Zi.setFromRotationMatrix(On),this.quaternion.premultiply(Zi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return $t("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null;else $t("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(sp),ha.child=t,this.dispatchEvent(ha),ha.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),On.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),On.multiply(t.parent.matrixWorld);return t.applyMatrix4(On),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),Ji.child=t,this.dispatchEvent(Ji),Ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,np),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,ip,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((o)=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((o)=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(o,a){if(o[a.uuid]===void 0)o[a.uuid]=a.toJSON(t);return a.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let a=o.shapes;if(Array.isArray(a))for(let l=0,c=a.length;l<c;l++){let h=a[l];s(t.shapes,h)}else s(t.shapes,a)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let a=0,l=this.material.length;a<l;a++)o.push(s(t.materials,this.material[a]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let a=this.animations[o];i.animations.push(s(t.animations,a))}}if(e){let o=r(t.geometries),a=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),f=r(t.nodes);if(o.length>0)n.geometries=o;if(a.length>0)n.materials=a;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(f.length>0)n.nodes=f}return n.object=i,n;function r(o){let a=[];for(let l in o){let c=o[l];delete c.metadata,a.push(c)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ua=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),da}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Tn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),da=t}}Ke.DEFAULT_UP=new z(0,1,0);class An extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}var rp={type:"move"};class $s{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,o=this._targetRay,a=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let g of t.hand.values()){let _=e.getJointPose(g,n),m=this._getHandJoint(l,g);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,f=.005;if(l.inputState.pinching&&u>d+f)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-f)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(a!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity);else a.hasLinearVelocity=!1;if(s.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity);else a.hasAngularVelocity=!1;if(a.eventsEnabled)a.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(o!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity);else o.hasLinearVelocity=!1;if(i.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity);else o.hasAngularVelocity=!1;this.dispatchEvent(rp)}}}if(o!==null)o.visible=i!==null;if(a!==null)a.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mn={h:0,s:0,l:0},yi={h:0,s:0,l:0};function fa(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return t+(e-t)*6*n;if(n<.5)return e;if(n<.6666666666666666)return t+(e-t)*6*(.6666666666666666-n);return t}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=$f(t,1),e=re(e,0,1),n=re(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=fa(r,s,t+.3333333333333333),this.g=fa(r,s,t),this.b=fa(r,s,t-.3333333333333333)}return ae.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)Zt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:Zt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else Zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=Fu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else Zt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return ae.workingToColorSpace(Ve.copy(this),t),Math.round(re(Ve.r*255,0,255))*65536+Math.round(re(Ve.g*255,0,255))*256+Math.round(re(Ve.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(Ve.copy(this),e);let{r:n,g:i,b:s}=Ve,r=Math.max(n,i,s),o=Math.min(n,i,s),a,l,c=(o+r)/2;if(o===r)a=0,l=0;else{let h=r-o;switch(l=c<=.5?h/(r+o):h/(2-r-o),r){case n:a=(i-s)/h+(i<s?6:0);break;case i:a=(s-n)/h+2;break;case s:a=(n-i)/h+4;break}a/=6}return t.h=a,t.s=l,t.l=c,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t="srgb"){ae.workingToColorSpace(Ve.copy(this),t);let{r:e,g:n,b:i}=Ve;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(mn),this.setHSL(mn.h+t,mn.s+e,mn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(mn),t.getHSL(yi),mn.s===0)mn.h=yi.h;if(yi.s===0)yi.h=mn.h;let n=ra(mn.h,yi.h,e),i=ra(mn.s,yi.s,e),s=ra(mn.l,yi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Ve=new Ut;Ut.NAMES=Fu;class Ys{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new Ys(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ho extends Ke{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var gn=new z,kn=new z,pa=new z,Bn=new z,Ki=new z,ji=new z,mh=new z,ma=new z,ga=new z,xa=new z,ba=new ve,_a=new ve,ya=new ve;class Gn{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){gn.subVectors(i,e),kn.subVectors(n,e),pa.subVectors(t,e);let r=gn.dot(gn),o=gn.dot(kn),a=gn.dot(pa),l=kn.dot(kn),c=kn.dot(pa),h=r*l-o*o;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*a-o*c)*u,f=(r*c-o*a)*u;return s.set(1-d-f,f,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Bn)===null)return!1;return Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,i,s,r,o,a){if(this.getBarycoord(t,e,n,i,Bn)===null){if(a.x=0,a.y=0,"z"in a)a.z=0;if("w"in a)a.w=0;return null}return a.setScalar(0),a.addScaledVector(s,Bn.x),a.addScaledVector(r,Bn.y),a.addScaledVector(o,Bn.z),a}static getInterpolatedAttribute(t,e,n,i,s,r){return ba.setScalar(0),_a.setScalar(0),ya.setScalar(0),ba.fromBufferAttribute(t,e),_a.fromBufferAttribute(t,n),ya.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(ba,s.x),r.addScaledVector(_a,s.y),r.addScaledVector(ya,s.z),r}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),kn.subVectors(t,e),gn.cross(kn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),gn.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,o;Ki.subVectors(i,n),ji.subVectors(s,n),ma.subVectors(t,n);let a=Ki.dot(ma),l=ji.dot(ma);if(a<=0&&l<=0)return e.copy(n);ga.subVectors(t,i);let c=Ki.dot(ga),h=ji.dot(ga);if(c>=0&&h<=c)return e.copy(i);let u=a*h-c*l;if(u<=0&&a>=0&&c<=0&&a-c>0)return r=a/(a-c),e.copy(n).addScaledVector(Ki,r);xa.subVectors(t,s);let d=Ki.dot(xa),f=ji.dot(xa);if(f>=0&&d<=f)return e.copy(s);let g=d*l-a*f;if(g<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(ji,o);let _=c*f-d*h;if(_<=0&&h-c>=0&&d-f>=0)return mh.subVectors(s,i),o=(h-c)/(h-c+(d-f)),e.copy(i).addScaledVector(mh,o);let m=1/(_+g+u);return r=g*m,o=u*m,e.copy(n).addScaledVector(Ki,r).addScaledVector(ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class $n{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,o=s.count;r<o;r++){if(t.isMesh===!0)t.getVertexPosition(r,xn);else xn.fromBufferAttribute(s,r);xn.applyMatrix4(t.matrixWorld),this.expandByPoint(xn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();wr.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();wr.copy(n.boundingBox)}wr.applyMatrix4(t.matrixWorld),this.union(wr)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,xn),xn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(Ts),Er.subVectors(this.max,Ts),Qi.subVectors(t.a,Ts),ts.subVectors(t.b,Ts),es.subVectors(t.c,Ts),!va(op,Qi,ts,es,Er))return!1;ni.subVectors(ts,Qi),ii.subVectors(es,ts),vi.subVectors(Qi,es);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-vi.z,vi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,vi.z,0,-vi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-vi.y,vi.x,0];if(!va(e,Qi,ts,es,Er))return!1;return Tr.crossVectors(ni,ii),e=[Tr.x,Tr.y,Tr.z],va(e,Qi,ts,es,Er)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(xn).length()*.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var zn=[new z,new z,new z,new z,new z,new z,new z,new z],xn=new z,wr=new $n,Qi=new z,ts=new z,es=new z,ni=new z,ii=new z,vi=new z,Ts=new z,Er=new z,Tr=new z,Mi=new z,op=[1,0,0,0,1,0,0,0,1];function va(t,e,n,i,s){for(let r=0,o=t.length-3;r<=o;r+=3){Mi.fromArray(t,r);let a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),l=e.dot(Mi),c=n.dot(Mi),h=i.dot(Mi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ae=new z,Ar=new pt,ap=0;class Be extends qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ar.fromBufferAttribute(this,e),Ar.applyMatrix3(t),this.setXY(e,Ar.x,Ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zf(t,this.array)}}class uo extends Be{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fo extends Be{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class xe extends Be{constructor(t,e,n){super(new Float32Array(t),e,n)}}var lp=new $n,As=new z,Ma=new z;class Ni{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else lp.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;As.subVectors(t,this.center);let e=As.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(As.copy(t.center).add(Ma)),this.expandByPoint(As.copy(t.center).sub(Ma));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var cp=0,an=new ce,Sa=new Ke,ns=new z,nn=new $n,Rs=new $n,Sn=new z,Rr=new z,Cr=new z;class Ee extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(Vf(t)?fo:uo)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return an.makeRotationFromQuaternion(t),this.applyMatrix4(an),this}rotateX(t){return an.makeRotationX(t),this.applyMatrix4(an),this}rotateY(t){return an.makeRotationY(t),this.applyMatrix4(an),this}rotateZ(t){return an.makeRotationZ(t),this.applyMatrix4(an),this}translate(t,e,n){return an.makeTranslation(t,e,n),this.applyMatrix4(an),this}scale(t,e,n){return an.makeScale(t,e,n),this.applyMatrix4(an),this}lookAt(t){return Sa.lookAt(t),Sa.updateMatrix(),this.applyMatrix4(Sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)Zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new $n;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(nn.setFromBufferAttribute(s),this.morphTargetsRelative)Rr.addVectors(this.boundingBox.min,nn.min),Cr.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Rr),this.boundingBox.expandByPoint(Cr);else this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new Ni;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let o=e[s];if(Rs.setFromBufferAttribute(o),this.morphTargetsRelative)Rr.addVectors(nn.min,Rs.min),Cr.addVectors(nn.max,Rs.max),nn.expandByPoint(Rr),nn.expandByPoint(Cr);else nn.expandByPoint(Rs.min),nn.expandByPoint(Rs.max)}nn.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)Sn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(Sn));if(e)for(let s=0,r=e.length;s<r;s++){let o=e[s],a=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++){if(Sn.fromBufferAttribute(o,l),a)ns.fromBufferAttribute(t,l),Sn.add(ns);i=Math.max(i,n.distanceToSquared(Sn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Be(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let o=[],a=[],l=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new z,a[w]=new z;let c=new z,h=new z,u=new z,d=new pt,f=new pt,g=new pt,_=new z,m=new z;function p(w,y,R){l[w]=l[y]=l[R]=1,c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,R),d.fromBufferAttribute(s,w),f.fromBufferAttribute(s,y),g.fromBufferAttribute(s,R),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);if(!isFinite(C))return;_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[w].add(_),o[y].add(_),o[R].add(_),a[w].add(m),a[y].add(m),a[R].add(m)}let S=this.groups;if(S.length===0)S=[{start:0,count:t.count}];for(let w=0,y=S.length;w<y;++w){let R=S[w],{start:C,count:P}=R;for(let D=C,L=Math.min(t.count,C+P);D<L;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let b=new z,v=new z,M=new z,E=new z;function x(w){M.fromBufferAttribute(i,w),E.copy(M);let y=o[w];if(b.copy(y),b.sub(M.multiplyScalar(M.dot(y))).normalize(),b.lengthSq()===0){if(Math.abs(E.x)<.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(E,b).normalize()}v.crossVectors(E,y);let C=v.dot(a[w])<0?-1:1;r.setXYZW(w,b.x,b.y,b.z,C)}for(let w=0,y=n.count;w<y;++w)if(l[w])x(w);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new z,s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let f=t.getX(u+0),g=t.getX(u+1),_=t.getX(u+2);i.fromBufferAttribute(e,f),s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),o.fromBufferAttribute(n,f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),o.add(c),a.add(c),l.add(c),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(o,a){let{array:l,itemSize:c,normalized:h}=o,u=new l.constructor(a.length*c),d=0,f=0;for(let g=0,_=a.length;g<_;g++){if(o.isInterleavedBufferAttribute)d=a[g]*o.data.stride+o.offset;else d=a[g]*c;for(let m=0;m<c;m++)u[f++]=l[d++]}return new Be(u,c,h)}if(this.index===null)return Zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Ee,n=this.index.array,i=this.attributes;for(let o in i){let a=i[o],l=t(a,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let a=[],l=s[o];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);a.push(d)}e.morphAttributes[o]=a}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,a=r.length;o<a;o++){let l=r[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)if(a[l]!==void 0)t[l]=a[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let a in n){let l=n[a];t.data.attributes[a]=l.toJSON(t.data)}let i={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[a]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let o=this.boundingSphere;if(o!==null)t.data.boundingSphere=o.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;if(o!==null)this.boundingBox=o.clone();let a=t.boundingSphere;if(a!==null)this.boundingSphere=a.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var wa=new z,hp=new z,up=new jt;class En{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=wa.subVectors(n,e).cross(hp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(wa),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||up.getNormalMatrix(t),i=this.coplanarPoint(wa).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var dp=0;class li extends qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){Zt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let o in s){let a=s[o];delete a.metadata,r.push(a)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Ut().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new En().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new pt().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new pt().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Hn=new z,Ea=new z,Ir=new z,Pr=new z;class Wl{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){Ea.copy(t).add(e).multiplyScalar(.5),Ir.copy(e).sub(t).normalize(),Pr.copy(this.origin).sub(Ea);let s=t.distanceTo(e)*.5,r=-this.direction.dot(Ir),o=Pr.dot(this.direction),a=-Pr.dot(Ir),l=Pr.lengthSq(),c=Math.abs(1-r*r),h,u,d,f;if(c>0)if(h=r*a-o,u=r*o-a,f=s*c,h>=0)if(u>=-f)if(u<=f){let g=1/c;h*=g,u*=g,d=h*(h+r*u+2*o)+u*(r*h+u+2*a)+l}else u=s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else u=-s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;else if(u<=-f)h=Math.max(0,-(-r*s+o)),u=h>0?-s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else if(u<=f)h=0,u=Math.min(Math.max(-s,-a),s),d=u*(u+2*a)+l;else h=Math.max(0,-(r*s+o)),u=h>0?s:Math.min(Math.max(-s,-a),s),d=-h*h+u*(u+2*a)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+o)),d=-h*h+u*(u+2*a)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Ea).addScaledVector(Ir,u);return d}intersectSphere(t,e){if(t.radius<0)return null;Hn.subVectors(t.center,this.origin);let n=Hn.dot(this.direction),i=Hn.dot(Hn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,a=n+r;if(a<0)return null;if(o<0)return this.at(a,e);return this.at(o,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,o,a,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)o=(t.min.z-u.z)*h,a=(t.max.z-u.z)*h;else o=(t.max.z-u.z)*h,a=(t.min.z-u.z)*h;if(n>a||o>i)return null;if(o>n||n!==n)n=o;if(a<i||i!==i)i=a;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,o=this.direction,{x:a,y:l,z:c}=o,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,f=e.x-r.x,g=e.y-r.y,_=e.z-r.z,m=n.x-r.x,p=n.y-r.y,S=n.z-r.z,b=Math.abs(a),v=Math.abs(l),M=Math.abs(c),E,x,w,y,R,C,P,D,L,U,k,O;if(b>=v&&b>=M)if(w=a,C=h,L=f,O=m,a>=0)E=l,x=c,y=u,R=d,P=g,D=_,U=p,k=S;else E=c,x=l,y=d,R=u,P=_,D=g,U=S,k=p;else if(v>=M)if(w=l,C=u,L=g,O=p,l>=0)E=c,x=a,y=d,R=h,P=_,D=f,U=S,k=m;else E=a,x=c,y=h,R=d,P=f,D=_,U=m,k=S;else if(w=c,C=d,L=_,O=S,c>=0)E=a,x=l,y=h,R=u,P=f,D=g,U=m,k=p;else E=l,x=a,y=u,R=h,P=g,D=f,U=p,k=m;if(w===0)return null;let Z=E/w,W=x/w,Y=1/w,at=y-Z*C,lt=R-W*C,tt=P-Z*L,et=D-W*L,ut=U-Z*O,Tt=k-W*O,dt=ut*et-Tt*tt,rt=at*Tt-lt*ut,St=tt*lt-et*at;if(i){if(dt<0||rt<0||St<0)return null}else if((dt<0||rt<0||St<0)&&(dt>0||rt>0||St>0))return null;let zt=dt+rt+St;if(zt===0)return null;let Dt=Y*(dt*C+rt*L+St*O);if(zt>0?Dt<0:Dt>0)return null;return this.at(Dt/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Vl extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var gh=new ce,Si=new Wl,Lr=new Ni,xh=new z,Dr=new z,Nr=new z,Ur=new z,bh=new z,_h=new z,yh=new z,Fr=new pt,Or=new pt,kr=new pt,Ta=new ve,Br=new ve,vh=new z,zr=new z;class ze extends Ke{constructor(t=new Ee,e=new Vl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],o=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Br.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=a[l];if(h===0)continue;if(Ta.fromBufferAttribute(r[l],e),o)Br.addScaledVector(Ta,h);else Br.addScaledVector(Ta.sub(n),h)}n.add(Br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(Lr.copy(n.boundingSphere),Lr.applyMatrix4(s),Si.copy(t.ray).recast(t.near),Lr.containsPoint(Si.origin)===!1){if(Si.intersectSphere(Lr,xh)===null)return;if(Si.origin.distanceToSquared(xh)>(t.far-t.near)**2)return}if(gh.copy(s).invert(),Si.copy(t.ray).applyMatrix4(gh),n.boundingBox!==null){if(Si.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,Si)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,o=s.index,a=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(o!==null)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let _=u[f],m=r[_.materialIndex],p=Math.max(_.start,d.start),S=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let b=p,v=S;b<v;b+=3){let M=o.getX(b),E=o.getX(b+1),x=o.getX(b+2);if(i=Hr(this,m,t,n,l,c,h,M,E,x),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=f,m=g;_<m;_+=3){let p=o.getX(_),S=o.getX(_+1),b=o.getX(_+2);if(i=Hr(this,r,t,n,l,c,h,p,S,b),i)i.faceIndex=Math.floor(_/3),e.push(i)}}else if(a!==void 0)if(Array.isArray(r))for(let f=0,g=u.length;f<g;f++){let _=u[f],m=r[_.materialIndex],p=Math.max(_.start,d.start),S=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let b=p,v=S;b<v;b+=3){let M=b,E=b+1,x=b+2;if(i=Hr(this,m,t,n,l,c,h,M,E,x),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let f=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let _=f,m=g;_<m;_+=3){let p=_,S=_+1,b=_+2;if(i=Hr(this,r,t,n,l,c,h,p,S,b),i)i.faceIndex=Math.floor(_/3),e.push(i)}}}}function fp(t,e,n,i,s,r,o,a){let l;if(e.side===1)l=i.intersectTriangle(o,r,s,!0,a);else l=i.intersectTriangle(s,r,o,e.side===0,a);if(l===null)return null;zr.copy(a),zr.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(zr);if(c<n.near||c>n.far)return null;return{distance:c,point:zr.clone(),object:t}}function Hr(t,e,n,i,s,r,o,a,l,c){t.getVertexAttribute("position",a,Dr),t.getVertexAttribute("position",l,Nr),t.getVertexAttribute("position",c,Ur);let h=fp(t,e,n,i,Dr,Nr,Ur,vh);if(h){let u=new z;if(Gn.getBarycoord(vh,Dr,Nr,Ur,u),s)t.getVertexAttribute("uv",a,Fr),t.getVertexAttribute("uv",l,Or),t.getVertexAttribute("uv",c,kr),h.uv=new pt().addScaledVector(Fr,u.x).addScaledVector(Or,u.y).addScaledVector(kr,u.z);if(r)t.getVertexAttribute("uv1",a,Fr),t.getVertexAttribute("uv1",l,Or),t.getVertexAttribute("uv1",c,kr),h.uv1=new pt().addScaledVector(Fr,u.x).addScaledVector(Or,u.y).addScaledVector(kr,u.z);if(o){if(t.getVertexAttribute("normal",a,bh),t.getVertexAttribute("normal",l,_h),t.getVertexAttribute("normal",c,yh),h.normal=new z().addScaledVector(bh,u.x).addScaledVector(_h,u.y).addScaledVector(yh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a,b:l,c,normal:new z,materialIndex:0};Gn.getNormal(Dr,Nr,Ur,d.normal),h.face=d,h.barycoord=u}return h}class po extends ke{constructor(t=null,e=1,n=1,i,s,r,o,a,l=1003,c=1003,h,u){super(null,r,o,a,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ri extends Be{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var is=new ce,Mh=new ce,Gr=[],Sh=new $n,pp=new ce,Cs=new ze,Is=new Ni;class Zs extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ri(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,pp)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new $n;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Sh.copy(t.boundingBox).applyMatrix4(is),this.boundingBox.union(Sh)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new Ni;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,is),Is.copy(t.boundingSphere).applyMatrix4(is),this.boundingSphere.union(Is)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(Is.copy(this.boundingSphere),Is.applyMatrix4(n),t.ray.intersectsSphere(Is)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,is),Mh.multiplyMatrices(n,is),Cs.matrixWorld=Mh,Cs.raycast(t,Gr);for(let r=0,o=Gr.length;r<o;r++){let a=Gr[r];a.instanceId=s,a.object=this,e.push(a)}Gr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new ri(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new po(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let o=this.geometry.morphTargetsRelative?1:1-r,a=i*t;return s[a]=o,s.set(n,a+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var wi=new Ni,mp=new pt(.5,.5),Wr=new z;class Ti{constructor(t=new En,e=new En,n=new En,i=new En,s=new En,r=new En){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],S=s[13],b=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,m-f,v-p).normalize(),i[1].setComponents(l+r,d+c,m+f,v+p).normalize(),i[2].setComponents(l+o,d+h,m+g,v+S).normalize(),i[3].setComponents(l-o,d-h,m-g,v-S).normalize(),n)i[4].setComponents(a,u,_,b).normalize(),i[5].setComponents(l-a,d-u,m-_,v-b).normalize();else if(i[4].setComponents(l-a,d-u,m-_,v-b).normalize(),e===2e3)i[5].setComponents(l+a,d+u,m+_,v+b).normalize();else if(e===2001)i[5].setComponents(a,u,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();wi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();wi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(t){wi.center.set(0,0,0);let e=mp.distanceTo(t.center);return wi.radius=.7071067811865476+e,wi.applyMatrix4(t.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Wr.x=i.normal.x>0?t.max.x:t.min.x,Wr.y=i.normal.y>0?t.max.y:t.min.y,Wr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var wh=new ce;class mo{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ti;n[i].setFromProjectionMatrix(wh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new Ti;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new mo().copy(this)}}class go extends ke{constructor(t=[],e=301,n,i,s,r,o,a,l,c){super(t,e,n,i,s,r,o,a,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Js extends ke{constructor(t,e,n,i,s,r,o,a,l){super(t,e,n,i,s,r,o,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ci extends ke{constructor(t,e,n=1014,i,s,r,o=1003,a=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,o,a,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class xo extends ci{constructor(t,e=1014,n=301,i,s,r=1003,o=1003,a,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,o,a,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class bo extends ke{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class hi extends Ee{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let a=[],l=[],c=[],h=[],u=0,d=0;f("z","y","x",-1,-1,n,e,t,r,s,0),f("z","y","x",1,-1,n,e,-t,r,s,1),f("x","z","y",1,1,t,n,e,i,r,2),f("x","z","y",1,-1,t,n,-e,i,r,3),f("x","y","z",1,-1,t,e,n,i,s,4),f("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(a),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(h,2));function f(g,_,m,p,S,b,v,M,E,x,w){let y=b/E,R=v/x,C=b/2,P=v/2,D=M/2,L=E+1,U=x+1,k=0,O=0,Z=new z;for(let W=0;W<U;W++){let Y=W*R-P;for(let at=0;at<L;at++){let lt=at*y-C;Z[g]=lt*p,Z[_]=Y*S,Z[m]=D,l.push(Z.x,Z.y,Z.z),Z[g]=0,Z[_]=0,Z[m]=M>0?1:-1,c.push(Z.x,Z.y,Z.z),h.push(at/E),h.push(1-W/x),k+=1}}for(let W=0;W<x;W++)for(let Y=0;Y<E;Y++){let at=u+Y+L*W,lt=u+Y+L*(W+1),tt=u+(Y+1)+L*(W+1),et=u+(Y+1)+L*W;a.push(at,lt,et),a.push(lt,tt,et),O+=6}o.addGroup(d,O,w),d+=O,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Yn extends Ee{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],f=0,g=[],_=n/2,m=0;if(p(),r===!1){if(t>0)S(!0);if(e>0)S(!1)}this.setIndex(c),this.setAttribute("position",new xe(h,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function p(){let b=new z,v=new z,M=0,E=(e-t)/n;for(let x=0;x<=s;x++){let w=[],y=x/s,R=y*(e-t)+t;for(let C=0;C<=i;C++){let P=C/i,D=P*a+o,L=Math.sin(D),U=Math.cos(D);v.x=R*L,v.y=-y*n+_,v.z=R*U,h.push(v.x,v.y,v.z),b.set(L,E,U).normalize(),u.push(b.x,b.y,b.z),d.push(P,1-y),w.push(f++)}g.push(w)}for(let x=0;x<i;x++)for(let w=0;w<s;w++){let y=g[w][x],R=g[w+1][x],C=g[w+1][x+1],P=g[w][x+1];if(t>0||w!==0)c.push(y,R,P),M+=3;if(e>0||w!==s-1)c.push(R,C,P),M+=3}l.addGroup(m,M,0),m+=M}function S(b){let v=f,M=new pt,E=new z,x=0,w=b===!0?t:e,y=b===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,_*y,0),u.push(0,y,0),d.push(.5,.5),f++;let R=f;for(let C=0;C<=i;C++){let D=C/i*a+o,L=Math.cos(D),U=Math.sin(D);E.x=w*U,E.y=_*y,E.z=w*L,h.push(E.x,E.y,E.z),u.push(0,y,0),M.x=L*.5+.5,M.y=U*.5*y+.5,d.push(M.x,M.y),f++}for(let C=0;C<i;C++){let P=v+C,D=R+C;if(b===!0)c.push(D,D+1,P);else c.push(D+1,D,P);x+=3}l.addGroup(m,x,b===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends Yn{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,n,i,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _o extends Ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(o(i),l(n),c(),this.setAttribute("position",new xe(s,3)),this.setAttribute("normal",new xe(s.slice(),3)),this.setAttribute("uv",new xe(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function o(p){let S=new z,b=new z,v=new z;for(let M=0;M<e.length;M+=3)d(e[M+0],S),d(e[M+1],b),d(e[M+2],v),a(S,b,v,p)}function a(p,S,b,v){let M=v+1,E=[];for(let x=0;x<=M;x++){E[x]=[];let w=p.clone().lerp(b,x/M),y=S.clone().lerp(b,x/M),R=M-x;for(let C=0;C<=R;C++)if(C===0&&x===M)E[x][C]=w;else E[x][C]=w.clone().lerp(y,C/R)}for(let x=0;x<M;x++)for(let w=0;w<2*(M-x)-1;w++){let y=Math.floor(w/2);if(w%2===0)u(E[x][y+1]),u(E[x+1][y]),u(E[x][y]);else u(E[x][y+1]),u(E[x+1][y+1]),u(E[x+1][y])}}function l(p){let S=new z;for(let b=0;b<s.length;b+=3)S.x=s[b+0],S.y=s[b+1],S.z=s[b+2],S.normalize().multiplyScalar(p),s[b+0]=S.x,s[b+1]=S.y,s[b+2]=S.z}function c(){let p=new z;for(let S=0;S<s.length;S+=3){p.x=s[S+0],p.y=s[S+1],p.z=s[S+2];let b=_(p)/2/Math.PI+.5,v=m(p)/Math.PI+.5;r.push(b,1-v)}f(),h()}function h(){for(let p=0;p<r.length;p+=6){let S=r[p+0],b=r[p+2],v=r[p+4],M=Math.max(S,b,v),E=Math.min(S,b,v);if(M>.9&&E<.1){if(S<.2)r[p+0]+=1;if(b<.2)r[p+2]+=1;if(v<.2)r[p+4]+=1}}}function u(p){s.push(p.x,p.y,p.z)}function d(p,S){let b=p*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function f(){let p=new z,S=new z,b=new z,v=new z,M=new pt,E=new pt,x=new pt;for(let w=0,y=0;w<s.length;w+=9,y+=6){p.set(s[w+0],s[w+1],s[w+2]),S.set(s[w+3],s[w+4],s[w+5]),b.set(s[w+6],s[w+7],s[w+8]),M.set(r[y+0],r[y+1]),E.set(r[y+2],r[y+3]),x.set(r[y+4],r[y+5]),v.copy(p).add(S).add(b).divideScalar(3);let R=_(v);g(M,y+0,p,R),g(E,y+2,S,R),g(x,y+4,b,R)}}function g(p,S,b,v){if(v<0&&p.x===1)r[S]=p.x-1;if(b.x===0&&b.z===0)r[S]=v/2/Math.PI+.5}function _(p){return Math.atan2(p.z,-p.x)}function m(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.vertices,t.indices,t.radius,t.detail)}}class js extends _o{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new js(t.radius,t.detail)}}class hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Zt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let o=0,a=s-1,l;while(o<=a)if(i=Math.floor(o+(a-o)/2),l=n[i]-r,l<0)o=i+1;else if(l>0)a=i-1;else{a=i;break}if(i=a,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),o=this.getPoint(s),a=e||(r.isVector2?new pt:new z);return a.copy(o).sub(r).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new z,i=[],s=[],r=[],o=new z,a=new ce;for(let d=0;d<=t;d++){let f=d/t;i[d]=this.getTangentAt(f,new z)}s[0]=new z,r[0]=new z;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);o.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],o),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();let f=Math.acos(re(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(o,f))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(re(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(o.crossVectors(s[0],s[t]))>0)d=-d;for(let f=1;f<=t;f++)s[f].applyMatrix4(a.makeRotationAxis(i[f],d*f)),r[f].crossVectors(i[f],s[f])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Qs extends hn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,o=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=a}getPoint(t,e=new pt){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let o=this.aStartAngle+t*s,a=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=a-this.aX,d=l-this.aY;a=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(a,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xl extends Qs{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ql(){let t=0,e=0,n=0,i=0;function s(r,o,a,l){t=r,e=a,n=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return t+e*r+n*o+i*a}}}var Eh=new z,Th=new z,Aa=new ql,Ra=new ql,Ca=new ql;class $l extends hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,o=Math.floor(r),a=r-o;if(this.closed)o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s;else if(a===0&&o===s-1)o=s-2,a=1;let l,c;if(this.closed||o>0)l=i[(o-1)%s];else Th.subVectors(i[0],i[1]).add(i[0]),l=Th;let h=i[o%s],u=i[(o+1)%s];if(this.closed||o+2<s)c=i[(o+2)%s];else Eh.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Eh;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,f=Math.pow(l.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(g<1e-4)g=1;if(f<1e-4)f=g;if(_<1e-4)_=g;Aa.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,f,g,_),Ra.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,f,g,_),Ca.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,f,g,_)}else if(this.curveType==="catmullrom")Aa.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),Ra.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),Ca.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(Aa.calc(a),Ra.calc(a),Ca.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ah(t,e,n,i,s){let r=(i-e)*.5,o=(s-n)*.5,a=t*t,l=t*a;return(2*n-2*i+r+o)*l+(-3*n+3*i-2*r-o)*a+r*t+n}function gp(t,e){let n=1-t;return n*n*e}function xp(t,e){return 2*(1-t)*t*e}function bp(t,e){return t*t*e}function Ls(t,e,n,i){return gp(t,e)+xp(t,n)+bp(t,i)}function _p(t,e){let n=1-t;return n*n*n*e}function yp(t,e){let n=1-t;return 3*n*n*t*e}function vp(t,e){return 3*(1-t)*t*t*e}function Mp(t,e){return t*t*t*e}function Ds(t,e,n,i,s){return _p(t,e)+yp(t,n)+vp(t,i)+Mp(t,s)}class yo extends hn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Ds(t,i.x,s.x,r.x,o.x),Ds(t,i.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Yl extends hn{constructor(t=new z,e=new z,n=new z,i=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Ds(t,i.x,s.x,r.x,o.x),Ds(t,i.y,s.y,r.y,o.y),Ds(t,i.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vo extends hn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Zl extends hn{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mo extends hn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Ls(t,i.x,s.x,r.x),Ls(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jl extends hn{constructor(t=new z,e=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new z){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(Ls(t,i.x,s.x,r.x),Ls(t,i.y,s.y,r.y),Ls(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class So extends hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),o=s-r,a=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(Ah(o,a.x,l.x,c.x,h.x),Ah(o,a.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var Pa=Object.freeze({__proto__:null,ArcCurve:Xl,CatmullRomCurve3:$l,CubicBezierCurve:yo,CubicBezierCurve3:Yl,EllipseCurve:Qs,LineCurve:vo,LineCurve3:Zl,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:Jl,SplineCurve:So});class Kl extends hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pa[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,o=this.curves[s],a=o.getLength(),l=a===0?0:1-r/a;return o.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,a=r.getPoints(o);for(let l=0;l<a.length;l++){let c=a[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Pa[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Kr extends Kl{constructor(t){if(super(),this.type="Path",this.currentPoint=new pt,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new vo(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new Mo(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let o=new yo(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new So(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let o=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+o,e+a,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,o,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,o,a),this}absellipse(t,e,n,i,s,r,o,a){let l=new Qs(t,e,n,i,s,r,o,a);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class tr extends Kr{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Kr().fromJSON(i))}return this}}function Sp(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=Ou(t,0,s,n,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i)r=Rp(t,e,r,n);if(t.length>80*n){a=t[0],l=t[1];let h=a,u=l;for(let d=n;d<s;d+=n){let f=t[d],g=t[d+1];if(f<a)a=f;if(g<l)l=g;if(f>h)h=f;if(g>u)u=g}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Us(r,o,n,a,l,c,0),o}function Ou(t,e,n,i,s){let r;if(s===Bp(t,e,n,i)>0)for(let o=e;o<n;o+=i)r=Rh(o/i|0,t[o],t[o+1],r);else for(let o=n-i;o>=e;o-=i)r=Rh(o/i|0,t[o],t[o+1],r);if(r&&cs(r,r.next))Os(r),r=r.next;return r}function Ai(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(cs(n,n.next)||Se(n.prev,n,n.next)===0)){if(Os(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function Us(t,e,n,i,s,r,o){if(!t)return;if(!o&&r)Dp(t,i,s,r);let a=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Ep(t,i,s,r):wp(t)){e.push(l.i,t.i,c.i),Os(t),t=c.next,a=c.next;continue}if(t=c,t===a){if(!o)Us(Ai(t),e,n,i,s,r,1);else if(o===1)t=Tp(Ai(t),e),Us(t,e,n,i,s,r,2);else if(o===2)Ap(t,e,n,i,s,r);break}}}function wp(t){let e=t.prev,n=t,i=t.next;if(Se(e,n,i)>=0)return!1;let s=e.x,r=n.x,o=i.x,a=e.y,l=n.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),g=i.next;while(g!==e){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ps(s,a,r,l,o,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ep(t,e,n,i){let s=t.prev,r=t,o=t.next;if(Se(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),g=Math.min(h,u,d),_=Math.max(a,l,c),m=Math.max(h,u,d),p=La(f,g,e,n,i),S=La(_,m,e,n,i),{prevZ:b,nextZ:v}=t;while(b&&b.z>=p&&v&&v.z<=S){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ps(a,h,l,u,c,d,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ps(a,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}while(b&&b.z>=p){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ps(a,h,l,u,c,d,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(v&&v.z<=S){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==o&&Ps(a,h,l,u,c,d,v.x,v.y)&&Se(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Tp(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!cs(i,s)&&Bu(i,n,n.next,s)&&Fs(i,s)&&Fs(s,i))e.push(i.i,n.i,s.i),Os(n),Os(n.next),n=t=s;n=n.next}while(n!==t);return Ai(n)}function Ap(t,e,n,i,s,r){let o=t;do{let a=o.next.next;while(a!==o.prev){if(o.i!==a.i&&Fp(o,a)){let l=zu(o,a);o=Ai(o,o.next),l=Ai(l,l.next),Us(o,e,n,i,s,r,0),Us(l,e,n,i,s,r,0);return}a=a.next}o=o.next}while(o!==t)}function Rp(t,e,n,i){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*i,l=r<o-1?e[r+1]*i:t.length,c=Ou(t,a,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Up(c))}s.sort(Cp);for(let r=0;r<s.length;r++)n=Ip(s[r],n);return n}function Cp(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function Ip(t,e){let n=Pp(t,e);if(!n)return e;let i=zu(n,t);return Ai(i,i.next),Ai(n,n.next)}function Pp(t,e){let n=e,{x:i,y:s}=t,r=-1/0,o;if(cs(t,n))return n;do{if(cs(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,o=n.x<n.next.x?n:n.next,u===i)return o}}n=n.next}while(n!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;n=o;do{if(i>=n.x&&n.x>=l&&i!==n.x&&ku(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Fs(n,t)&&(u<h||u===h&&(n.x>o.x||n.x===o.x&&Lp(o,n))))o=n,h=u}n=n.next}while(n!==a);return o}function Lp(t,e){return Se(t.prev,t,e.prev)<0&&Se(e.next,t,t.next)<0}function Dp(t,e,n,i){let s=t;do{if(s.z===0)s.z=La(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let o=i,a=0;for(let c=0;c<n;c++)if(a++,o=o.nextZ,!o)break;let l=n;while(a>0||l>0&&o){if(a!==0&&(l===0||!o||i.z<=o.z))s=i,i=i.nextZ,a--;else s=o,o=o.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=o}r.nextZ=null,n*=2}while(e>1);return t}function La(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Up(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function ku(t,e,n,i,s,r,o,a){return(s-o)*(e-a)>=(t-o)*(r-a)&&(t-o)*(i-a)>=(n-o)*(e-a)&&(n-o)*(r-a)>=(s-o)*(i-a)}function Ps(t,e,n,i,s,r,o,a){return!(t===o&&e===a)&&ku(t,e,n,i,s,r,o,a)}function Fp(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Op(t,e)&&(Fs(t,e)&&Fs(e,t)&&kp(t,e)&&(Se(t.prev,t,e.prev)||Se(t,e.prev,e))||cs(t,e)&&Se(t.prev,t,t.next)>0&&Se(e.prev,e,e.next)>0)}function Se(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function cs(t,e){return t.x===e.x&&t.y===e.y}function Bu(t,e,n,i){let s=Xr(Se(t,e,n)),r=Xr(Se(t,e,i)),o=Xr(Se(n,i,t)),a=Xr(Se(n,i,e));if(s!==r&&o!==a)return!0;if(s===0&&Vr(t,n,e))return!0;if(r===0&&Vr(t,i,e))return!0;if(o===0&&Vr(n,t,i))return!0;if(a===0&&Vr(n,e,i))return!0;return!1}function Vr(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Xr(t){return t>0?1:t<0?-1:0}function Op(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Bu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Fs(t,e){return Se(t.prev,t,t.next)<0?Se(t,e,t.next)>=0&&Se(t,t.prev,e)>=0:Se(t,e,t.prev)<0||Se(t,t.next,e)<0}function kp(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function zu(t,e){let n=Da(t.i,t.x,t.y),i=Da(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Rh(t,e,n,i){let s=Da(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Os(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function Da(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bp(t,e,n,i){let s=0;for(let r=e,o=n-i;r<n;r+=i)s+=(t[o]-t[r])*(t[r+1]+t[o+1]),o=r;return s}class Hu{static triangulate(t,e,n=2){return Sp(t,e,n)}}class Ei{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return Ei.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];Ch(t),Ih(n,t);let r=t.length;e.forEach(Ch);for(let a=0;a<e.length;a++)i.push(r),r+=e[a].length,Ih(n,e[a]);let o=Hu.triangulate(n,i);for(let a=0;a<o.length;a+=3)s.push(o.slice(a,a+3));return s}}function Ch(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function Ih(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class er extends Ee{constructor(t=new tr([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let o=0,a=t.length;o<a;o++){let l=t[o];r(l)}this.setAttribute("position",new xe(i,3)),this.setAttribute("uv",new xe(s,2)),this.computeVertexNormals();function r(o){let a=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,p=e.UVGenerator!==void 0?e.UVGenerator:zp,S,b=!1,v,M,E,x;if(m){S=m.getSpacedPoints(c),b=!0,u=!1;let N=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(c,N),M=new z,E=new z,x=new z}if(!u)_=0,d=0,f=0,g=0;let w=o.extractPoints(l),{shape:y,holes:R}=w;if(!Ei.isClockWise(y))y=y.reverse();for(let N=0,J=R.length;N<J;N++){let G=R[N];if(Ei.isClockWise(G))R[N]=G.reverse()}function P(N){let j=N[0];for(let st=1;st<=N.length;st++){let Et=st%N.length,wt=N[Et],Gt=wt.x-j.x,Lt=wt.y-j.y,kt=Gt*Gt+Lt*Lt,B=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(j.x),Math.abs(j.y)),de=10000000000000001e-36*B*B;if(kt<=de){N.splice(Et,1),st--;continue}j=wt}}P(y),R.forEach(P);let D=R.length,L=y;for(let N=0;N<D;N++){let J=R[N];y=y.concat(J)}function U(N,J,G){if(!J)$t("ExtrudeGeometry: vec does not exist");return N.clone().addScaledVector(J,G)}let k=y.length;function O(N,J,G){let j,st,Et,wt=N.x-J.x,Gt=N.y-J.y,Lt=G.x-N.x,kt=G.y-N.y,B=wt*wt+Gt*Gt,de=wt*kt-Gt*Lt;if(Math.abs(de)>Number.EPSILON){let Jt=Math.sqrt(B),fe=Math.sqrt(Lt*Lt+kt*kt),_t=J.x-Gt/Jt,pe=J.y+wt/Jt,qt=G.x-kt/fe,Qt=G.y+Lt/fe,Ce=((qt-_t)*kt-(Qt-pe)*Lt)/(wt*kt-Gt*Lt);j=_t+wt*Ce-N.x,st=pe+Gt*Ce-N.y;let I=j*j+st*st;if(I<=2)return new pt(j,st);else Et=Math.sqrt(I/2)}else{let Jt=!1;if(wt>Number.EPSILON){if(Lt>Number.EPSILON)Jt=!0}else if(wt<-Number.EPSILON){if(Lt<-Number.EPSILON)Jt=!0}else if(Math.sign(Gt)===Math.sign(kt))Jt=!0;if(Jt)j=-Gt,st=wt,Et=Math.sqrt(B);else j=wt,st=Gt,Et=Math.sqrt(B/2)}return new pt(j/Et,st/Et)}let Z=[];for(let N=0,J=L.length,G=J-1,j=N+1;N<J;N++,G++,j++){if(G===J)G=0;if(j===J)j=0;Z[N]=O(L[N],L[G],L[j])}let W=[],Y,at=Z.concat();for(let N=0,J=D;N<J;N++){let G=R[N];Y=[];for(let j=0,st=G.length,Et=st-1,wt=j+1;j<st;j++,Et++,wt++){if(Et===st)Et=0;if(wt===st)wt=0;Y[j]=O(G[j],G[Et],G[wt])}W.push(Y),at=at.concat(Y)}let lt;if(_===0)lt=Ei.triangulateShape(L,R);else{let N=[],J=[];for(let G=0;G<_;G++){let j=G/_,st=d*Math.cos(j*Math.PI/2),Et=f*Math.sin(j*Math.PI/2)+g;for(let wt=0,Gt=L.length;wt<Gt;wt++){let Lt=U(L[wt],Z[wt],Et);if(rt(Lt.x,Lt.y,-st),j===0)N.push(Lt)}for(let wt=0,Gt=D;wt<Gt;wt++){let Lt=R[wt];Y=W[wt];let kt=[];for(let B=0,de=Lt.length;B<de;B++){let Jt=U(Lt[B],Y[B],Et);if(rt(Jt.x,Jt.y,-st),j===0)kt.push(Jt)}if(j===0)J.push(kt)}}lt=Ei.triangulateShape(N,J)}let tt=lt.length,et=f+g;for(let N=0;N<k;N++){let J=u?U(y[N],at[N],et):y[N];if(!b)rt(J.x,J.y,0);else E.copy(v.normals[0]).multiplyScalar(J.x),M.copy(v.binormals[0]).multiplyScalar(J.y),x.copy(S[0]).add(E).add(M),rt(x.x,x.y,x.z)}for(let N=1;N<=c;N++)for(let J=0;J<k;J++){let G=u?U(y[J],at[J],et):y[J];if(!b)rt(G.x,G.y,h/c*N);else E.copy(v.normals[N]).multiplyScalar(G.x),M.copy(v.binormals[N]).multiplyScalar(G.y),x.copy(S[N]).add(E).add(M),rt(x.x,x.y,x.z)}for(let N=_-1;N>=0;N--){let J=N/_,G=d*Math.cos(J*Math.PI/2),j=f*Math.sin(J*Math.PI/2)+g;for(let st=0,Et=L.length;st<Et;st++){let wt=U(L[st],Z[st],j);rt(wt.x,wt.y,h+G)}for(let st=0,Et=R.length;st<Et;st++){let wt=R[st];Y=W[st];for(let Gt=0,Lt=wt.length;Gt<Lt;Gt++){let kt=U(wt[Gt],Y[Gt],j);if(!b)rt(kt.x,kt.y,h+G);else rt(kt.x,kt.y+S[c-1].y,S[c-1].x+G)}}}ut(),Tt();function ut(){let N=i.length/3;if(u){let J=0,G=k*J;for(let j=0;j<tt;j++){let st=lt[j];St(st[2]+G,st[1]+G,st[0]+G)}J=c+_*2,G=k*J;for(let j=0;j<tt;j++){let st=lt[j];St(st[0]+G,st[1]+G,st[2]+G)}}else{for(let J=0;J<tt;J++){let G=lt[J];St(G[2],G[1],G[0])}for(let J=0;J<tt;J++){let G=lt[J];St(G[0]+k*c,G[1]+k*c,G[2]+k*c)}}n.addGroup(N,i.length/3-N,0)}function Tt(){let N=i.length/3,J=0;dt(L,J),J+=L.length;for(let G=0,j=R.length;G<j;G++){let st=R[G];dt(st,J),J+=st.length}n.addGroup(N,i.length/3-N,1)}function dt(N,J){let G=N.length;while(--G>=0){let j=G,st=G-1;if(st<0)st=N.length-1;for(let Et=0,wt=c+_*2;Et<wt;Et++){let Gt=k*Et,Lt=k*(Et+1),kt=J+j+Gt,B=J+st+Gt,de=J+st+Lt,Jt=J+j+Lt;zt(kt,B,de,Jt)}}}function rt(N,J,G){a.push(N),a.push(J),a.push(G)}function St(N,J,G){Dt(N),Dt(J),Dt(G);let j=i.length/3,st=p.generateTopUV(n,i,j-3,j-2,j-1);Yt(st[0]),Yt(st[1]),Yt(st[2])}function zt(N,J,G,j){Dt(N),Dt(J),Dt(j),Dt(J),Dt(G),Dt(j);let st=i.length/3,Et=p.generateSideWallUV(n,i,st-6,st-3,st-2,st-1);Yt(Et[0]),Yt(Et[1]),Yt(Et[3]),Yt(Et[1]),Yt(Et[2]),Yt(Et[3])}function Dt(N){i.push(a[N*3+0]),i.push(a[N*3+1]),i.push(a[N*3+2])}function Yt(N){s.push(N.x),s.push(N.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Hp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new Pa[i.type]().fromJSON(i);return new er(n,t.options)}}var zp={generateTopUV:function(t,e,n,i,s){let r=e[n*3],o=e[n*3+1],a=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new pt(r,o),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let o=e[n*3],a=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];if(Math.abs(a-h)<Math.abs(o-c))return[new pt(o,1-l),new pt(c,1-u),new pt(d,1-g),new pt(_,1-p)];else return[new pt(a,1-l),new pt(h,1-u),new pt(f,1-g),new pt(m,1-p)]}};function Hp(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Ui extends Ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,o=Math.floor(n),a=Math.floor(i),l=o+1,c=a+1,h=t/o,u=e/a,d=[],f=[],g=[],_=[];for(let m=0;m<c;m++){let p=m*u-r;for(let S=0;S<l;S++){let b=S*h-s;f.push(b,-p,0),g.push(0,0,1),_.push(S/o),_.push(1-m/a)}}for(let m=0;m<a;m++)for(let p=0;p<o;p++){let S=p+l*m,b=p+l*(m+1),v=p+1+l*(m+1),M=p+1+l*m;d.push(S,b,M),d.push(b,v,M)}this.setIndex(d),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ui(t.width,t.height,t.widthSegments,t.heightSegments)}}class nr extends Ee{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(r+o,Math.PI),l=0,c=[],h=new z,u=new z,d=[],f=[],g=[],_=[];for(let m=0;m<=n;m++){let p=[],S=m/n,b=r+S*o,v=t*Math.cos(b),M=Math.sqrt(t*t-v*v),E=0;if(m===0&&r===0)E=.5/e;else if(m===n&&a===Math.PI)E=-.5/e;for(let x=0;x<=e;x++){let w=x/e,y=i+w*s;h.x=-M*Math.cos(y),h.y=v,h.z=M*Math.sin(y),f.push(h.x,h.y,h.z),u.copy(h).normalize(),g.push(u.x,u.y,u.z),_.push(w+E,1-S),p.push(l++)}c.push(p)}for(let m=0;m<n;m++)for(let p=0;p<e;p++){let S=c[m][p+1],b=c[m][p],v=c[m+1][p],M=c[m+1][p+1];if(m!==0||r>0)d.push(S,b,M);if(m!==n-1||a<Math.PI)d.push(b,v,M)}this.setIndex(d),this.setAttribute("position",new xe(f,3)),this.setAttribute("normal",new xe(g,3)),this.setAttribute("uv",new xe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Fi(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(Ph(s))if(s.isRenderTargetTexture)Zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(Ph(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function qe(t){let e={};for(let n=0;n<t.length;n++){let i=Fi(t[n]);for(let s in i)e[s]=i[s]}return e}function Ph(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Gp(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function jl(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return ae.workingColorSpace}var Gu={clone:Fi,merge:qe},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zn extends li{constructor(t){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fi(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new pt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new z().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ve().fromArray(i.value);break;case"m3":this.uniforms[n].value=new jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ce().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Ql extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wo extends li{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ut(16777215),this.specular=new Ut(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ui extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ir extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class tc extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function ss(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function qr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Oi{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let o=e[1];if(t<o)n=2,s=o;for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let o=n+r>>>1;if(t<e[o])r=o;else n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class ec extends Oi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,o=i[s],a=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,o=2*e-n;break;case 2402:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(a===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,a=2*n-e;break;case 2402:r=1,a=n+i[1]-i[0];break;default:r=t-1,a=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(a-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,f=(n-e)/(i-e),g=f*f,_=g*f,m=-u*_+2*u*g-u*f,p=(1+u)*_+(-1.5-2*u)*g+(-.5+u)*f+1,S=(-1-d)*_+(1.5+d)*g+.5*f,b=d*_-d*g;for(let v=0;v!==o;++v)s[v]=m*r[c+v]+p*r[l+v]+S*r[a+v]+b*r[h+v];return s}}class nc extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==o;++u)s[u]=r[l+u]*h+r[a+u]*c;return s}}class ic extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class sc extends Oi{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=t*o,l=a-o,c=this.inTangents,h=this.outTangents;if(!c||!h){let f=(n-e)/(i-e),g=1-f;for(let _=0;_!==o;++_)s[_]=r[l+_]*g+r[a+_]*f;return s}let u=o*2,d=t-1;for(let f=0;f!==o;++f){let g=r[l+f],_=r[a+f],m=d*u+f*2,p=h[m],S=h[m+1],b=t*u+f*2,v=c[b],M=c[b+1],E=qp(n,e,p,v,i);s[f]=Wu(E,g,S,M,_)}return s}}function Wu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Xp(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function qp(t,e,n,i,s){let r=(t-e)/(s-e);for(let o=0;o<8;o++){let a=Wu(r,e,n,i,s)-t;if(Math.abs(a)<1e-10)break;let l=Xp(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}class un{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ss(e,this.TimeBufferType),this.values=ss(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ss(t.times,Array),values:ss(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(qr(t.settings))n.settings={inTangents:ss(t.settings.inTangents,Array),outTangents:ss(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ic(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new nc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ec(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new sc(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return Zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(qr(this.settings))Lh(this.settings.inTangents,t),Lh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(qr(this.settings))Dh(this.settings.inTangents,t),Dh(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)$t("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)$t("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let o=0;o!==s;o++){let a=n[o];if(typeof a==="number"&&isNaN(a)){$t("KeyframeTrack: Time is not a valid number.",this,o,a),t=!1;break}if(r!==null&&r>a){$t("KeyframeTrack: Out of order keys.",this,o,a,r),t=!1;break}r=a}if(i!==void 0){if(qf(i))for(let o=0,a=i.length;o!==a;++o){let l=i[o];if(isNaN(l)){$t("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let o=1;o<s;++o){let a=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(!i){let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let g=e[h+f];if(g!==e[u+f]||g!==e[d+f]){a=!0;break}}}else a=!0;if(a){if(o!==r){t[r]=t[o];let h=o*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let o=s*n,a=r*n,l=0;l!==n;++l)e[a+l]=e[o+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,qr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Lh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function Dh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}un.prototype.ValueTypeName="";un.prototype.TimeBufferType=Float32Array;un.prototype.ValueBufferType=Float32Array;un.prototype.DefaultInterpolation=2301;class ki extends un{constructor(t,e,n){super(t,e,n)}}ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=2300;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;class rc extends un{constructor(t,e,n,i){super(t,e,n,i)}}rc.prototype.ValueTypeName="color";class oc extends un{constructor(t,e,n,i){super(t,e,n,i)}}oc.prototype.ValueTypeName="number";class ac extends Oi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,a=(n-e)/(i-e),l=t*o;for(let c=l+o;l!==c;l+=4)Xe.slerpFlat(s,0,r,l-o,r,l,a);return s}}class Eo extends un{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ac(this.times,this.values,this.getValueSize(),t)}}Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;class Bi extends un{constructor(t,e,n){super(t,e,n)}}Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=2300;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;class lc extends un{constructor(t,e,n,i){super(t,e,n,i)}}lc.prototype.ValueTypeName="vector";class cc{constructor(t,e,n){let i=this,s=!1,r=0,o=0,a=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(o++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,o)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,o);if(r===o){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),a)return a(c);return c},this.setURLModifier=function(c){return a=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],f=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Vu=new cc;class hc{constructor(t){if(this.manager=t!==void 0?t:Vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}hc.DEFAULT_MATERIAL_NAME="__DEFAULT";class To extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class Ao extends To{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var Ia=new ce,Nh=new z,Uh=new z;class uc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Nh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Ia.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ia,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,o=i?i.w/s.y:1,a=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1);else e.set(.5*r,0,0,.5*r+a,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1);e.multiply(Ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var $r=new z,Yr=new Xe,wn=new z;class Ro extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose($r,Yr,wn),wn.x===1&&wn.y===1&&wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose($r,Yr,wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose($r,Yr,wn),wn.x===1&&wn.y===1&&wn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose($r,Yr,wn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var si=new z,Fh=new pt,Oh=new pt;class Ze extends Ro{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(si.x,si.y).multiplyScalar(-t/si.z),si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(si.x,si.y).multiplyScalar(-t/si.z)}getViewSize(t,e){return this.getViewBounds(t,Fh,Oh),e.subVectors(Oh,Fh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(sa*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:a,fullHeight:l}=r;s+=r.offsetX*i/a,e-=r.offsetY*n/l,i*=r.width/a,n*=r.height/l}let o=this.filmOffset;if(o!==0)s+=t*o/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class Co extends Ro{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,o=i+e,a=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,o-=c*this.view.offsetY,a=o-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Xu extends uc{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Io extends To{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Xu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var rs=-90,os=1;class sr extends Ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ze(rs,os,t,e);i.layers=this.layers,this.add(i);let s=new Ze(rs,os,t,e);s.layers=this.layers,this.add(s);let r=new Ze(rs,os,t,e);r.layers=this.layers,this.add(r);let o=new Ze(rs,os,t,e);o.layers=this.layers,this.add(o);let a=new Ze(rs,os,t,e);a.layers=this.layers,this.add(a);let l=new Ze(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,o,a]=e;for(let l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,o,a,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(t.isWebGLRenderer===!0)_=t.state.buffers.depth.getReversed();else _=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,3,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,4,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,i),_&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class dc extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var fc="\\[\\]\\.:\\/",$p=new RegExp("["+fc+"]","g"),pc="[^"+fc+"]",Yp="[^"+fc.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",pc),Jp=/(WCOD+)?/.source.replace("WCOD",Yp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",pc),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",pc),Qp=new RegExp("^"+Zp+Jp+Kp+jp+"$"),t0=["material","materials","bones","map"],Zr=["__proto__","constructor","prototype"];class qu{constructor(t,e,n){let i=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class me{constructor(t,e,n){this.path=e,this.parsedPath=n||me.parseTrackName(e),this.node=me.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new me(t,e,n);else return new me.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=Qp.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(t0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===e||o.uuid===e)return o;let a=n(o.children);if(a)return a}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=me.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zr.includes(n)||Zr.includes(e.objectIndex)||Zr.includes(i)||Zr.includes(s)){$t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)o=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)o=this.Versioning.MatrixWorldNeedsUpdate;let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){$t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)a=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))a=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}me.Composite=qu;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y_=new Float32Array(1);class $u{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function mc(t,e,n,i){let s=e0(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function e0(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)Zt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function md(){let t=null,e=!1,n=null,i=null;function s(r,o){i=t.requestAnimationFrame(s),n(r,o)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function n0(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,f=t.createBuffer();t.bindBuffer(c,f),t.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=t.HALF_FLOAT;else if(h instanceof Uint16Array)g=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=t.SHORT;else if(h instanceof Uint32Array)g=t.UNSIGNED_INT;else if(h instanceof Int32Array)g=t.INT;else if(h instanceof Int8Array)g=t.BYTE;else if(h instanceof Uint8Array)g=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],m=d[g];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++f,d[f]=m}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let m=d[g];t.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function o(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function a(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,x0=`#ifdef USE_BUMPMAP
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`vec3 transformedNormal = objectNormal;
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
#endif`,R0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L0="gl_FragColor = linearToOutputTexel( gl_FragColor );",D0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,k0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Y0=`#ifdef USE_ANISOTROPY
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,j0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q0=`PhysicalMaterial material;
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
#endif`,tm=`uniform sampler2D dfgLUT;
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
}`,em=`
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,im=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,am=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,um=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,fm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gm=`#if defined( USE_MORPHCOLORS )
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
#endif`,xm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,_m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Am=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Om=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hm=`float getShadowMask() {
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Vm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jm=`#ifdef USE_TRANSMISSION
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
#endif`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ig=`uniform sampler2D t2D;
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
}`,sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rg=`uniform float backgroundBlurriness;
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
}`,og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`#include <common>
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
}`,cg=`#if DEPTH_PACKING == 3200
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
}`,hg=`#define DISTANCE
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
}`,ug=`#define DISTANCE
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
}`,dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`uniform float scale;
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
}`,mg=`uniform vec3 diffuse;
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
}`,gg=`#include <common>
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
}`,xg=`uniform vec3 diffuse;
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
}`,bg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,yg=`#define MATCAP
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
}`,vg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,wg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define STANDARD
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
}`,Rg=`#define TOON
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
}`,Cg=`#define TOON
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
}`,Ig=`uniform float size;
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#include <common>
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
}`,Dg=`uniform vec3 color;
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
}`,Ng=`uniform float rotation;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:l0,aomap_fragment:c0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:x0,clipping_planes_fragment:b0,clipping_planes_pars_fragment:_0,clipping_planes_pars_vertex:y0,clipping_planes_vertex:v0,color_fragment:M0,color_pars_fragment:S0,color_pars_vertex:w0,color_vertex:E0,common:T0,defaultnormal_vertex:A0,displacementmap_pars_vertex:R0,displacementmap_vertex:C0,emissivemap_fragment:I0,emissivemap_pars_fragment:P0,colorspace_fragment:L0,colorspace_pars_fragment:D0,envmap_fragment:N0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:O0,envmap_physical_pars_fragment:Y0,envmap_vertex:k0,fog_vertex:B0,fog_pars_vertex:z0,fog_fragment:H0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:V0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:$0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:K0,lights_phong_pars_fragment:j0,lights_physical_fragment:Q0,lights_physical_pars_fragment:tm,lights_fragment_begin:em,lights_fragment_maps:nm,lights_fragment_end:im,lightprobes_pars_fragment:sm,logdepthbuf_fragment:rm,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:am,logdepthbuf_vertex:lm,map_fragment:cm,map_pars_fragment:hm,map_particle_fragment:um,map_particle_pars_fragment:dm,metalnessmap_fragment:fm,metalnessmap_pars_fragment:pm,morphinstance_vertex:mm,morphcolor_vertex:gm,morphnormal_vertex:xm,morphtarget_pars_vertex:bm,morphtarget_vertex:_m,normal_fragment_begin:ym,normal_fragment_maps:vm,normal_pars_fragment:Mm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Am,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Cm,opaque_fragment:Im,packing:Pm,premultiplied_alpha_fragment:Lm,project_vertex:Dm,dithering_fragment:Nm,dithering_pars_fragment:Um,roughnessmap_fragment:Fm,roughnessmap_pars_fragment:Om,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Bm,shadowmap_vertex:zm,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:Wm,skinning_vertex:Vm,skinnormal_vertex:Xm,specularmap_fragment:qm,specularmap_pars_fragment:$m,tonemapping_fragment:Ym,tonemapping_pars_fragment:Zm,transmission_fragment:Jm,transmission_pars_fragment:Km,uv_pars_fragment:jm,uv_pars_vertex:Qm,uv_vertex:tg,worldpos_vertex:eg,background_vert:ng,background_frag:ig,backgroundCube_vert:sg,backgroundCube_frag:rg,cube_vert:og,cube_frag:ag,depth_vert:lg,depth_frag:cg,distance_vert:hg,distance_frag:ug,equirect_vert:dg,equirect_frag:fg,linedashed_vert:pg,linedashed_frag:mg,meshbasic_vert:gg,meshbasic_frag:xg,meshlambert_vert:bg,meshlambert_frag:_g,meshmatcap_vert:yg,meshmatcap_frag:vg,meshnormal_vert:Mg,meshnormal_frag:Sg,meshphong_vert:wg,meshphong_frag:Eg,meshphysical_vert:Tg,meshphysical_frag:Ag,meshtoon_vert:Rg,meshtoon_frag:Cg,points_vert:Ig,points_frag:Pg,shadow_vert:Lg,shadow_frag:Dg,sprite_vert:Ng,sprite_frag:Ug};class Uo extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new hi(5,5,5),s=new Zn({name:"CubemapFromEquirect",uniforms:Fi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:Ri});s.uniforms.tEquirect.value=e;let r=new ze(i,s),o=e.minFilter;if(e.minFilter===fs)e.minFilter=ln;return new sr(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class _c{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new ze(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===Ci||t.mapping===oi){if(this._cubemapMaterial===null)this._cubemapMaterial=Zu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Yu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Zu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Yu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function Do(t,e,n){return new Uo(t,{minFilter:fs,generateMipmaps:e,type:Pn,colorSpace:Il,depthBuffer:n})}function ms(t,e,n){return new Zn({name:t,uniforms:e,vertexShader:ee.cube_vert,fragmentShader:n,side:je,blending:Ri,depthTest:!1,depthWrite:!1})}function Yu(t){return ms(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Zu(t){return ms(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Fg=256,Ju=256,Og=512;class gd{constructor(t){this._cubeMapGenerator=new _c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(ao(6/s),16),Fg),o=Math.min(2*r,Ju),a=2/o,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=Do(r,!1,!1),n.texture.minFilter=ln;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=kg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/o),u.sourceSize.value=o,u.radius.value=r>16?Math.ceil(4*c/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Ci||t.mapping===oi?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(ao(i),Ju),Og);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=Do(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function kg(){return ms("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ct={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Dn={basic:{uniforms:qe([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:qe([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:qe([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:qe([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:qe([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Ut(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:qe([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:qe([Ct.points,Ct.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:qe([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:qe([Ct.common,Ct.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:qe([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:qe([Ct.sprite,Ct.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distance:{uniforms:qe([Ct.common,Ct.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distance_vert,fragmentShader:ee.distance_frag},shadow:{uniforms:qe([Ct.lights,Ct.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Dn.physical={uniforms:qe([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Po={r:0,b:0,g:0},Bg=new ce,xd=new jt;xd.set(-1,0,0,0,1,0,0,0,1);function zg(t,e,n,i,s,r){let o=new Ut(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(M){let E=M.isScene===!0?M.background:null;if(E&&E.isTexture){let x=E.mapping;if((x===Ci||x===oi||x===Hs||x===Gs)&&M.backgroundBlurriness>0&&E.isPMREMTexture===!1)E=m(M);else E=e.get(E)}return E}function m(M){let E=M.background,x=f.get(M);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(M,x);let w=M.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==w){let y=E.image;if(!(y&&(E.isCubeTexture===!0?y.length===6&&y.includes(void 0)===!1:y.height>0)))return null;if(g===null)g=new gd(t);if(x.renderTarget=g.fromTexture(E,w,x.renderTarget),x.texture!==E){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);E.addEventListener("dispose",x.onTextureDispose),x.texture=E}x.version=E.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function p(M){let E=!1,x=_(M);if(x===null)b(o,a);else if(x&&x.isColor)b(x,1),E=!0;let w=t.xr.getEnvironmentBlendMode();if(w==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(w==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||E)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function S(M,E){let x=_(E);if(x&&x.isCubeTexture){if(c===void 0)c=new ze(new hi(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:Fi(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,y,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(xd);if(c.material.toneMapped=ae.getTransfer(x.colorSpace)!==be,h!==x||u!==x.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=x,u=x.version,d=t.toneMapping;c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new ze(new Ui(2,2),new Zn({name:"BackgroundMaterial",uniforms:Fi(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ae.getTransfer(x.colorSpace)!==be,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||u!==x.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=x,u=x.version,d=t.toneMapping;l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)}}function b(M,E){M.getRGB(Po,jl(t)),n.buffers.color.setClear(Po.r,Po.g,Po.b,E,r)}function v(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(f=new WeakMap,g!==null)g.dispose(),g=null}return{getClearColor:function(){return o},setClearColor:function(M,E=1){o.set(M),a=E,b(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,b(o,a)},render:p,addToRenderList:S,dispose:v}}function Hg(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(C,P,D,L,U){let k=!1,O=u(C,L,D,P);if(r!==O)r=O,c(r.object);if(k=f(C,L,D,U),k)g(C,L,D,U);if(U!==null)e.update(U,t.ELEMENT_ARRAY_BUFFER);if(k||o){if(o=!1,v(C,P,D,L),U!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function u(C,P,D,L){let U=L.wireframe===!0,k=i[P.id];if(k===void 0)k={},i[P.id]=k;let O=C.isInstancedMesh===!0?C.id:0,Z=k[O];if(Z===void 0)Z={},k[O]=Z;let W=Z[D.id];if(W===void 0)W={},Z[D.id]=W;let Y=W[U];if(Y===void 0)Y=d(l()),W[U]=Y;return Y}function d(C){let P=[],D=[],L=[];for(let U=0;U<n;U++)P[U]=0,D[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:L,object:C,attributes:{},index:null}}function f(C,P,D,L){let U=r.attributes,k=P.attributes,O=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let at=U[W],lt=k[W];if(lt===void 0){if(W==="instanceMatrix"&&C.instanceMatrix)lt=C.instanceMatrix;if(W==="instanceColor"&&C.instanceColor)lt=C.instanceColor}if(at===void 0)return!0;if(at.attribute!==lt)return!0;if(lt&&at.data!==lt.data)return!0;O++}if(r.attributesNum!==O)return!0;if(r.index!==L)return!0;return!1}function g(C,P,D,L){let U={},k=P.attributes,O=0,Z=D.getAttributes();for(let W in Z)if(Z[W].location>=0){let at=k[W];if(at===void 0){if(W==="instanceMatrix"&&C.instanceMatrix)at=C.instanceMatrix;if(W==="instanceColor"&&C.instanceColor)at=C.instanceColor}let lt={};if(lt.attribute=at,at&&at.data)lt.data=at.data;U[W]=lt,O++}r.attributes=U,r.attributesNum=O,r.index=L}function _(){let C=r.newAttributes;for(let P=0,D=C.length;P<D;P++)C[P]=0}function m(C){p(C,0)}function p(C,P){let D=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;if(D[C]=1,L[C]===0)t.enableVertexAttribArray(C),L[C]=1;if(U[C]!==P)t.vertexAttribDivisor(C,P),U[C]=P}function S(){let C=r.newAttributes,P=r.enabledAttributes;for(let D=0,L=P.length;D<L;D++)if(P[D]!==C[D])t.disableVertexAttribArray(D),P[D]=0}function b(C,P,D,L,U,k,O){if(O===!0)t.vertexAttribIPointer(C,P,D,U,k);else t.vertexAttribPointer(C,P,D,L,U,k)}function v(C,P,D,L){_();let U=L.attributes,k=D.getAttributes(),O=P.defaultAttributeValues;for(let Z in k){let W=k[Z];if(W.location>=0){let Y=U[Z];if(Y===void 0){if(Z==="instanceMatrix"&&C.instanceMatrix)Y=C.instanceMatrix;if(Z==="instanceColor"&&C.instanceColor)Y=C.instanceColor}if(Y!==void 0){let at=Y.normalized,lt=Y.itemSize,tt=e.get(Y);if(tt===void 0)continue;let{buffer:et,type:ut,bytesPerElement:Tt}=tt,dt=ut===t.INT||ut===t.UNSIGNED_INT||Y.gpuType===qa;if(Y.isInterleavedBufferAttribute){let rt=Y.data,St=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,zt=Y.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)p(W.location+Dt,rt.meshPerAttribute);if(C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=rt.meshPerAttribute*rt.count}else for(let Dt=0;Dt<W.locationSize;Dt++)m(W.location+Dt);t.bindBuffer(t.ARRAY_BUFFER,et);for(let Dt=0;Dt<W.locationSize;Dt++)b(W.location+Dt,lt/W.locationSize,ut,at,St*Tt,(zt+lt/W.locationSize*Dt)*Tt,dt)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<W.locationSize;rt++)p(W.location+rt,Y.meshPerAttribute);if(C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0)L._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let rt=0;rt<W.locationSize;rt++)m(W.location+rt);t.bindBuffer(t.ARRAY_BUFFER,et);for(let rt=0;rt<W.locationSize;rt++)b(W.location+rt,lt/W.locationSize,ut,at,lt*Tt,lt/W.locationSize*rt*Tt,dt)}}else if(O!==void 0){let at=O[Z];if(at!==void 0)switch(at.length){case 2:t.vertexAttrib2fv(W.location,at);break;case 3:t.vertexAttrib3fv(W.location,at);break;case 4:t.vertexAttrib4fv(W.location,at);break;default:t.vertexAttrib1fv(W.location,at)}}}}S()}function M(){y();for(let C in i){let P=i[C];for(let D in P){let L=P[D];for(let U in L){let k=L[U];for(let O in k)h(k[O].object),delete k[O];delete L[U]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;let P=i[C.id];for(let D in P){let L=P[D];for(let U in L){let k=L[U];for(let O in k)h(k[O].object),delete k[O];delete L[U]}}delete i[C.id]}function x(C){for(let P in i){let D=i[P];for(let L in D){let U=D[L];if(U[C.id]===void 0)continue;let k=U[C.id];for(let O in k)h(k[O].object),delete k[O];delete U[C.id]}}}function w(C){for(let P in i){let D=i[P],L=C.isInstancedMesh===!0?C.id:0,U=D[L];if(U===void 0)continue;for(let k in U){let O=U[k];for(let Z in O)h(O[Z].object),delete O[Z];delete U[k]}if(delete D[L],Object.keys(D).length===0)delete i[P]}}function y(){if(R(),o=!0,r===s)return;r=s,c(r.object)}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:y,resetDefaultState:R,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Gg(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function o(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Wg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){if(x!==Vn&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function a(x){let w=x===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(x!==bn&&x!==In&&!w&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)Zt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)Zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)Zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),S=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),v=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:v,maxSamples:M,samples:E}}function Vg(t){let e=this,n=null,i=0,s=!1,r=!1,o=new En,a=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,f){let{clippingPlanes:g,clipIntersection:_,clipShadows:m}=u,p=t.get(u);if(!s||g===null||g.length===0||r&&!m)if(r)h(null);else c();else{let S=r?0:i,b=S*4,v=p.clippingState||null;l.value=v,v=h(g,d,b,f);for(let M=0;M!==b;++M)v[M]=n[M];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,S=d.matrixWorldInverse;if(a.getNormalMatrix(S),m===null||m.length<p)m=new Float32Array(p);for(let b=0,v=f;b!==_;++b,v+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ku=256,Xg=3,qg=20,bd=256,_d=16,$g=3,Yg=new z,Zg=new Ut;class No{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:o=Yg}=s,a=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:f}=a,g=t.background;if(a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,g===null)t.background=a.getClearColor(Zg);let _=new sr(n,i,c);if(_.position.copy(o),_.update(a,t),a.autoClear=h,a.autoClearColor=u,a.autoClearDepth=d,a.autoClearStencil=f,t.background=g,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,ao(t))}_fromTexture(t,e){if(t.mapping===Ci||t.mapping===oi)this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Do(t,!1,!1),n=Math.log2(t)-Xg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=Do(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Jg(),this._integrationMaterial=Kg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/_d);for(let r=0;r<=n;r++){let o=No.lodToRoughness(r,n);if(r>n-$g)s.roughness.value=o,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let a=o>0?Math.log2(e)+.5*Math.log2(6/(bd*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=a,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=jg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Jg(){return ms("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bd}u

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
	`)}function Kg(){return ms("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_d}},`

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
	`)}function jg(){return ms("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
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
	`)}function Qg(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,f=!1){if(d===null||d===void 0)return null;if(f)return o(d);return r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Hs||f===Gs)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Uo(g.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Hs||f===Gs,_=f===Ci||f===oi;if(g||_){let m=n.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p){if(i===null)i=new No(t);return m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let S=d.image;if(g&&S&&S.height>0||_&&S&&l(S)){if(i===null)i=new No(t);return m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function a(d,f){if(f===Hs)d.mapping=Ci;else if(f===Gs)d.mapping=oi;return d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)if(d[_]!==void 0)f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);if(g!==void 0)e.delete(f),g.dispose()}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=n.get(f);if(g!==void 0)n.delete(f),g.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function tx(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Tn("WebGLRenderer: "+i+" extension not supported.");return s}}}function ex(t,e,n,i){let s={},r=new WeakMap,o=new FinalizationRegistry((g)=>delete s[g]);function a(g){l(g.target)}function l(g){if(g.index!==null)e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);if(_)e.remove(_),r.delete(g);if(i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0)delete g._maxInstanceCount;n.memory.geometries--}function c(g,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),n.memory.geometries++,_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],t.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let S=_!==null?_.count:m.count-1,v=new(m.count>=65535?fo:uo)(Math.ceil(S/3)*6,1),M=v.array;if(_!==null){let x=_.array;p=_.version;for(let w=0,y=0;w<S;w+=3){let R=x[w+0],C=x[w+1],P=x[w+2];M[y++]=R,M[y++]=C,M[y++]=C,M[y++]=P,M[y++]=P,M[y++]=R}}else{p=m.version;for(let x=0,w=0;x<S;x+=3){let y=x+0,R=x+1,C=x+2;M[w++]=y,M[w++]=R,M[w++]=R,M[w++]=C,M[w++]=C,M[w++]=y}}v.version=p;let E=r.get(g);if(E)e.remove(E);r.set(g,v)}function d(g){let _=r.get(g);if(_){let m=g.index;if(m!==null){if(_.version<m.version)u(g)}}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function nx(t,e,n){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*o),n.update(d,i,1)}function c(u,d,f){if(f===0)return;t.drawElementsInstanced(i,d,r,u*o,f),n.update(d,i,f)}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];n.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ix(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(r/3);break;case t.LINES:n.lines+=a*(r/2);break;case t.LINE_STRIP:n.lines+=a*(r-1);break;case t.LINE_LOOP:n.lines+=a*r;break;case t.POINTS:n.points+=a*r;break;default:$t("WebGLInfo: Unknown draw mode:",o);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function sx(t,e,n){let i=new WeakMap,s=new ve;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let y=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",y)};if(d!==void 0)d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;if(f===!0)b=1;if(g===!0)b=2;if(_===!0)b=3;let v=a.attributes.position.count*b,M=1;if(v>e.maxTextureSize)M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize;let E=new Float32Array(v*M*4*u),x=new lo(E,v,M,u);x.type=In,x.needsUpdate=!0;let w=b*4;for(let R=0;R<u;R++){let C=m[R],P=p[R],D=S[R],L=v*M*4*R;for(let U=0;U<C.count;U++){let k=U*w;if(f===!0)s.fromBufferAttribute(C,U),E[L+k+0]=s.x,E[L+k+1]=s.y,E[L+k+2]=s.z,E[L+k+3]=0;if(g===!0)s.fromBufferAttribute(P,U),E[L+k+4]=s.x,E[L+k+5]=s.y,E[L+k+6]=s.z,E[L+k+7]=0;if(_===!0)s.fromBufferAttribute(D,U),E[L+k+8]=s.x,E[L+k+9]=s.y,E[L+k+10]=s.z,E[L+k+11]=D.itemSize===4?s.w:1}}d={count:u,texture:x,size:new pt(v,M)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function rx(t,e,n,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let f=c.skeleton;if(r.get(f)!==h)f.update(),r.set(f,h)}return d}function a(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:o,dispose:a}}var ox={[Ba]:"LINEAR_TONE_MAPPING",[za]:"REINHARD_TONE_MAPPING",[Ha]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[Wa]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[Ga]:"CUSTOM_TONE_MAPPING"};function ax(t,e,n,i,s,r){let o=new cn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ee;h.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new xe([0,2,0,0,2,0],2));let u=new Ql({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),f=new Co(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,S=null,b=[],v=!1,M=performance.now();this.setSize=function(E,x){if(o.setSize(E,x),a!==null)a.setSize(E,x);if(l!==null)l.setSize(E,x);for(let w=0;w<b.length;w++){let y=b[w];if(y.setSize)y.setSize(E,x)}},this.setEffects=function(E){b=E,v=b.length>0&&b[0].isRenderPass===!0;let{width:x,height:w}=o;if(b.length>0&&a===null)a=new cn(x,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1});let y=s===!0&&b.some((R)=>R.needsDepthTexture===!0);if(y!==(o.depthTexture!==null)){if(y===!0&&c===null){if(c=new ci(x,w),r===!0)c.format=Xn,c.type=Ii}o.dispose(),o.depthTexture=y?c:null,o.resolveDepthBuffer=y,o.storeMultisampledDepthBuffer=y}for(let R=0;R<b.length;R++){let C=b[R];if(C.setSize)C.setSize(x,w);if(y&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(E,x){if(m)return!1;if(E.toneMapping===Cn&&b.length===0)return!1;if(S=x,x!==null){let{width:w,height:y}=x;if(o.width!==w||o.height!==y)this.setSize(w,y)}if(v===!1)E.setRenderTarget(o);return p=E.toneMapping,E.toneMapping=Cn,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=p,m=!0;let x=performance.now(),w=(x-M)/1e3;M=x;let y=o,R=a;for(let C=0;C<b.length;C++){let P=b[C];if(P.enabled===!1)continue;if(P.render(E,R,y,w),P.needsSwap!==!1)y=R,R=R===a?l:a}if(g!==E.outputColorSpace||_!==E.toneMapping){if(g=E.outputColorSpace,_=E.toneMapping,u.defines={},ae.getTransfer(g)===be)u.defines.SRGB_TRANSFER="";let C=ox[_];if(C)u.defines[C]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(S),E.render(d,f),S=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(o.dispose(),a!==null)a.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var yd=new ke,vd=new ci(1,1),Md=new xo(1),Sd=new lo,wd=new Gl,Ed=new go,ju=[],Qu=[],td=new Float32Array(16),ed=new Float32Array(9),nd=new Float32Array(4);function gs(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=ju[s];if(r===void 0)r=new Float32Array(s),ju[s]=r;if(e!==0){i.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(r,a)}return r}function Pe(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Le(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Fo(t,e){let n=Qu[e];if(n===void 0)n=new Int32Array(e),Qu[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function lx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function cx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2fv(this.addr,e),Le(n,e)}}function hx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Pe(n,e))return;t.uniform3fv(this.addr,e),Le(n,e)}}function ux(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4fv(this.addr,e),Le(n,e)}}function dx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;nd.set(i),t.uniformMatrix2fv(this.addr,!1,nd),Le(n,i)}}function fx(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;ed.set(i),t.uniformMatrix3fv(this.addr,!1,ed),Le(n,i)}}function px(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Pe(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Le(n,e)}else{if(Pe(n,i))return;td.set(i),t.uniformMatrix4fv(this.addr,!1,td),Le(n,i)}}function mx(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function gx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2iv(this.addr,e),Le(n,e)}}function xx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Pe(n,e))return;t.uniform3iv(this.addr,e),Le(n,e)}}function bx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4iv(this.addr,e),Le(n,e)}}function _x(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function yx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Pe(n,e))return;t.uniform2uiv(this.addr,e),Le(n,e)}}function vx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Pe(n,e))return;t.uniform3uiv(this.addr,e),Le(n,e)}}function Mx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Pe(n,e))return;t.uniform4uiv(this.addr,e),Le(n,e)}}function Oo(t){if(t.version===0)t.compareFunction=Nl,t.needsUpdate=!0;return t}function Sx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=Oo(vd);else r=yd;n.setTexture2D(e||r,s)}function wx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||wd,s)}function Ex(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=Oo(Md);else r=Ed;n.setTextureCube(e||r,s)}function Tx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||Sd,s)}function Ax(t){switch(t){case 5126:return lx;case 35664:return cx;case 35665:return hx;case 35666:return ux;case 35674:return dx;case 35675:return fx;case 35676:return px;case 5124:case 35670:return mx;case 35667:case 35671:return gx;case 35668:case 35672:return xx;case 35669:case 35673:return bx;case 5125:return _x;case 36294:return yx;case 36295:return vx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return Tx}}function Rx(t,e){t.uniform1fv(this.addr,e)}function Cx(t,e){let n=gs(e,this.size,2);t.uniform2fv(this.addr,n)}function Ix(t,e){let n=gs(e,this.size,3);t.uniform3fv(this.addr,n)}function Px(t,e){let n=gs(e,this.size,4);t.uniform4fv(this.addr,n)}function Lx(t,e){let n=gs(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Dx(t,e){let n=gs(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Nx(t,e){let n=gs(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Ux(t,e){t.uniform1iv(this.addr,e)}function Fx(t,e){t.uniform2iv(this.addr,e)}function Ox(t,e){t.uniform3iv(this.addr,e)}function kx(t,e){t.uniform4iv(this.addr,e)}function Bx(t,e){t.uniform1uiv(this.addr,e)}function zx(t,e){t.uniform2uiv(this.addr,e)}function Hx(t,e){t.uniform3uiv(this.addr,e)}function Gx(t,e){t.uniform4uiv(this.addr,e)}function Wx(t,e,n){let i=this.cache,s=e.length,r=Fo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);let o;if(this.type===t.SAMPLER_2D_SHADOW)o=Oo(vd);else o=yd;for(let a=0;a!==s;++a)n.setTexture2D(e[a]||o,r[a])}function Vx(t,e,n){let i=this.cache,s=e.length,r=Fo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let o=0;o!==s;++o)n.setTexture3D(e[o]||wd,r[o])}function Xx(t,e,n){let i=this.cache,s=e.length,r=Fo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);let o;if(this.type===t.SAMPLER_CUBE_SHADOW)o=Oo(Md);else o=Ed;for(let a=0;a!==s;++a)n.setTextureCube(e[a]||o,r[a])}function qx(t,e,n){let i=this.cache,s=e.length,r=Fo(n,s);if(!Pe(i,r))t.uniform1iv(this.addr,r),Le(i,r);for(let o=0;o!==s;++o)n.setTexture2DArray(e[o]||Sd,r[o])}function $x(t){switch(t){case 5126:return Rx;case 35664:return Cx;case 35665:return Ix;case 35666:return Px;case 35674:return Lx;case 35675:return Dx;case 35676:return Nx;case 5124:case 35670:return Ux;case 35667:case 35671:return Fx;case 35668:case 35672:return Ox;case 35669:case 35673:return kx;case 5125:return Bx;case 36294:return zx;case 36295:return Hx;case 36296:return Gx;case 35678:case 36198:case 36298:case 36306:case 35682:return Wx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Xx;case 36289:case 36303:case 36311:case 36292:return qx}}class Td{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ax(e.type)}}class Ad{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$x(e.type)}}class Rd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(t,e[o.id],n)}}}var gc=/(\w+)(\])?(\[|\.)?/g;function id(t,e){t.seq.push(e),t.map[e.id]=e}function Yx(t,e,n){let i=t.name,s=i.length;gc.lastIndex=0;while(!0){let r=gc.exec(i),o=gc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l)a=a|0;if(c===void 0||c==="["&&o+2===s){id(n,c===void 0?new Td(a,t,e):new Ad(a,t,e));break}else{let u=n.map[a];if(u===void 0)u=new Rd(a),id(n,u);n=u}}}class ar{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=t.getActiveUniform(e,r),a=t.getUniformLocation(e,o.name);Yx(o,a,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let o=e[s],a=n[o.id];if(a.needsUpdate!==!1)o.setValue(t,a.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function sd(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Zx=37297,Jx=0;function Kx(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}var rd=new jt;function jx(t){ae._getMatrix(rd,ae.workingColorSpace,t);let e=`mat3( ${rd.elements.map((n)=>n.toFixed(4))} )`;switch(ae.getTransfer(t)){case Pl:return[e,"LinearTransferOETF"];case be:return[e,"sRGBTransferOETF"];default:return Zt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function od(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return n.toUpperCase()+`

`+r+`

`+Kx(t.getShaderSource(e),a)}else return r}function Qx(t,e){let n=jx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tb={[Ba]:"Linear",[za]:"Reinhard",[Ha]:"Cineon",[zs]:"ACESFilmic",[Wa]:"AgX",[Va]:"Neutral",[Ga]:"Custom"};function eb(t,e){let n=tb[e];if(n===void 0)return Zt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lo=new z;function nb(){ae.getLuminanceCoefficients(Lo);let t=Lo.x.toFixed(4),e=Lo.y.toFixed(4),n=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function ib(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function sb(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function rb(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),o=r.name,a=1;if(r.type===t.FLOAT_MAT2)a=2;if(r.type===t.FLOAT_MAT3)a=3;if(r.type===t.FLOAT_MAT4)a=4;n[o]={type:r.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function or(t){return t!==""}function ad(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ld(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ob=/^[ \t]*#include +<([\w\d./]+)>/gm;function bc(t){return t.replace(ob,ab)}function ab(t,e){let n=ee[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bc(n)}var lb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cd(t){return t.replace(lb,cb)}function cb(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hd(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var hb={[ks]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function ub(t){return hb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var db={[oi]:"ENVMAP_MODE_REFRACTION"};function fb(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return db[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pb={[pu]:"ENVMAP_BLENDING_MULTIPLY",[mu]:"ENVMAP_BLENDING_MIX",[gu]:"ENVMAP_BLENDING_ADD"};function mb(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return pb[t.combine]||"ENVMAP_BLENDING_NONE"}function gb(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:o,fragmentShader:a}=n,l=ub(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fb(n),u=mb(n),d=ib(n),f=sb(r),g=s.createProgram(),_,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(or).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(or).join(`
`),m.length>0)m+=`
`}else _=[hd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),m=[hd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Cn?"#define TONE_MAPPING":"",n.toneMapping!==Cn?ee.tonemapping_pars_fragment:"",n.toneMapping!==Cn?eb("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Qx("linearToOutputTexel",n.outputColorSpace),nb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(or).join(`
`);if(o=bc(o),o=ad(o,n),o=ld(o,n),a=bc(a),a=ad(a,n),a=ld(a,n),o=cd(o),a=cd(a),n.isRawShaderMaterial!==!0)p=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let S=p+_+o,b=p+m+a,v=sd(s,s.VERTEX_SHADER,S),M=sd(s,s.FRAGMENT_SHADER,b);if(s.attachShader(g,v),s.attachShader(g,M),n.index0AttributeName!==void 0)s.bindAttribLocation(g,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(g,0,"position");s.linkProgram(g);function E(R){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",P=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(M)||"",L=C.trim(),U=P.trim(),k=D.trim(),O=!0,Z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,g,v,M);else{let W=od(s,v,"vertex"),Y=od(s,M,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+W+`
`+Y)}else if(L!=="")Zt("WebGLProgram: Program Info Log:",L);else if(U===""||k==="")Z=!1;if(Z)R.diagnostics={runnable:O,programLog:L,vertexShader:{log:U,prefix:_},fragmentShader:{log:k,prefix:m}}}s.deleteShader(v),s.deleteShader(M),x=new ar(s,g),w=rb(s,g)}let x;this.getUniforms=function(){if(x===void 0)E(this);return x};let w;this.getAttributes=function(){if(w===void 0)E(this);return w};let y=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(y===!1)y=s.getProgramParameter(g,Zx);return y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Jx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=M,this}var xb=0;class Cd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new Id(t),e.set(t,n);return n}}class Id{constructor(t){this.id=xb++,this.code=t,this.usedTimes=0}}function bb(t){return t===Li||t===ro||t===oo}function _b(t,e,n,i,s,r){let o=new co,a=new Cd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function g(x,w,y,R,C,P){let D=R.fog,L=C.geometry,U=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=e.get(x.envMap||U,k),Z=d[x.type],W=i.precision;if(x.precision!==null){if(W=i.getMaxPrecision(x.precision),W!==x.precision)Zt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead.")}let Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,at=Y!==void 0?Y.length:0,lt=0;if(L.morphAttributes.position!==void 0)lt=1;if(L.morphAttributes.normal!==void 0)lt=2;if(L.morphAttributes.color!==void 0)lt=3;let tt,et,ut,Tt;if(Z){let Rt=Dn[Z];tt=Rt.vertexShader,et=Rt.fragmentShader}else{tt=x.vertexShader,et=x.fragmentShader;let Rt=a.getVertexShaderStage(x),ie=a.getFragmentShaderStage(x);a.update(x,Rt,ie),ut=Rt.id,Tt=ie.id}let dt=t.getRenderTarget(),rt=t.state.buffers.depth.getReversed(),St=C.isInstancedMesh===!0,zt=C.isBatchedMesh===!0,Dt=!!x.map,Yt=!!x.matcap,N=!!O,J=N&&O.isPMREMTexture===!0,G=!!x.aoMap,j=!!x.lightMap,st=!!x.bumpMap&&x.wireframe===!1,Et=!!x.normalMap,wt=!!x.displacementMap,Gt=!!x.emissiveMap,Lt=!!x.metalnessMap,kt=!!x.roughnessMap,B=x.anisotropy>0,de=x.clearcoat>0,Jt=x.diffuseRoughness>0,fe=x.dispersion>0,_t=x.retroreflectivity>0,pe=x.iridescence>0,qt=x.sheen>0,Qt=x.transmission>0,Ce=B&&!!x.anisotropyMap,I=de&&!!x.clearcoatMap,T=de&&!!x.clearcoatNormalMap,V=de&&!!x.clearcoatRoughnessMap,ht=Jt&&!!x.diffuseRoughnessMap,ot=pe&&!!x.iridescenceMap,mt=pe&&!!x.iridescenceThicknessMap,yt=qt&&!!x.sheenColorMap,Q=qt&&!!x.sheenRoughnessMap,it=!!x.specularMap,bt=!!x.specularColorMap,Wt=!!x.specularIntensityMap,F=Qt&&!!x.transmissionMap,nt=Qt&&!!x.thicknessMap,ct=!!x.gradientMap,ft=!!x.alphaMap,At=x.alphaTest>0,It=!!x.alphaHash,Nt=!!x.extensions,xt=Cn;if(x.toneMapped){if(dt===null||dt.isXRRenderTarget===!0)xt=t.toneMapping}let te=J?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Ht={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:et,defines:x.defines,customVertexShaderID:ut,customFragmentShaderID:Tt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:zt,batchingColor:zt&&C._colorsTexture!==null,instancing:St,instancingColor:St&&C.instanceColor!==null,instancingMorph:St&&C.morphTexture!==null,outputColorSpace:dt===null?t.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Dt,matcap:Yt,envMap:N,envMapMode:N&&O.mapping,envMapPMREM:J,envMapMaxLod:J?te.length-1:null,envMapSize:J?te[0].width:null,aoMap:G,lightMap:j,bumpMap:st,normalMap:Et,displacementMap:wt,emissiveMap:Gt,normalMapObjectSpace:Et&&x.normalMapType===Tu,normalMapTangentSpace:Et&&x.normalMapType===Cl,packedNormalMap:Et&&x.normalMapType===Cl&&bb(x.normalMap.format),metalnessMap:Lt,roughnessMap:kt,anisotropy:B,anisotropyMap:Ce,clearcoat:de,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Jt,diffuseRoughnessMap:ht,dispersion:fe,retroreflection:_t,iridescence:pe,iridescenceMap:ot,iridescenceThicknessMap:mt,sheen:qt,sheenColorMap:yt,sheenRoughnessMap:Q,specularMap:it,specularColorMap:bt,specularIntensityMap:Wt,transmission:Qt,transmissionMap:F,thicknessMap:nt,gradientMap:ct,opaque:x.transparent===!1&&x.blending===Bs&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:At,alphaHash:It,combine:x.combine,mapUv:Dt&&f(x.map.channel),aoMapUv:G&&f(x.aoMap.channel),lightMapUv:j&&f(x.lightMap.channel),bumpMapUv:st&&f(x.bumpMap.channel),normalMapUv:Et&&f(x.normalMap.channel),displacementMapUv:wt&&f(x.displacementMap.channel),emissiveMapUv:Gt&&f(x.emissiveMap.channel),metalnessMapUv:Lt&&f(x.metalnessMap.channel),roughnessMapUv:kt&&f(x.roughnessMap.channel),anisotropyMapUv:Ce&&f(x.anisotropyMap.channel),clearcoatMapUv:I&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ht&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:it&&f(x.specularMap.channel),specularColorMapUv:bt&&f(x.specularColorMap.channel),specularIntensityMapUv:Wt&&f(x.specularIntensityMap.channel),transmissionMapUv:F&&f(x.transmissionMap.channel),thicknessMapUv:nt&&f(x.thicknessMap.channel),alphaMapUv:ft&&f(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Et||B),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Dt||ft),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Et===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:rt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:lt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter((Rt)=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&y.length>0,shadowMapType:t.shadowMap.type,toneMapping:xt,decodeVideoTexture:Dt&&x.map.isVideoTexture===!0&&ae.getTransfer(x.map.colorSpace)===be,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&ae.getTransfer(x.emissiveMap.colorSpace)===be,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Rn,flipSided:x.side===je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function _(x){let w=[];if(x.shaderID)w.push(x.shaderID);else w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let y in x.defines)w.push(y),w.push(x.defines[y]);if(x.isRawShaderMaterial===!1)m(w,x),p(w,x);return w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){if(o.disableAll(),w.instancing)o.enable(0);if(w.instancingColor)o.enable(1);if(w.instancingMorph)o.enable(2);if(w.matcap)o.enable(3);if(w.envMap)o.enable(4);if(w.normalMapObjectSpace)o.enable(5);if(w.normalMapTangentSpace)o.enable(6);if(w.clearcoat)o.enable(7);if(w.iridescence)o.enable(8);if(w.alphaTest)o.enable(9);if(w.vertexColors)o.enable(10);if(w.vertexAlphas)o.enable(11);if(w.vertexUv1s)o.enable(12);if(w.vertexUv2s)o.enable(13);if(w.vertexUv3s)o.enable(14);if(w.vertexTangents)o.enable(15);if(w.anisotropy)o.enable(16);if(w.alphaHash)o.enable(17);if(w.batching)o.enable(18);if(w.dispersion)o.enable(19);if(w.retroreflection)o.enable(24);if(w.diffuseRoughness)o.enable(25);if(w.batchingColor)o.enable(20);if(w.gradientMap)o.enable(21);if(w.packedNormalMap)o.enable(22);if(w.vertexNormals)o.enable(23);if(x.push(o.mask),o.disableAll(),w.fog)o.enable(0);if(w.useFog)o.enable(1);if(w.flatShading)o.enable(2);if(w.logarithmicDepthBuffer)o.enable(3);if(w.reversedDepthBuffer)o.enable(4);if(w.skinning)o.enable(5);if(w.morphTargets)o.enable(6);if(w.morphNormals)o.enable(7);if(w.morphColors)o.enable(8);if(w.premultipliedAlpha)o.enable(9);if(w.shadowMapEnabled)o.enable(10);if(w.doubleSided)o.enable(11);if(w.flipSided)o.enable(12);if(w.useDepthPacking)o.enable(13);if(w.dithering)o.enable(14);if(w.transmission)o.enable(15);if(w.sheen)o.enable(16);if(w.opaque)o.enable(17);if(w.pointsUvs)o.enable(18);if(w.decodeVideoTexture)o.enable(19);if(w.decodeVideoTextureEmissive)o.enable(20);if(w.alphaToCoverage)o.enable(21);if(w.numLightProbeGrids>0)o.enable(22);if(w.hasPositionAttribute)o.enable(23);x.push(o.mask)}function S(x){let w=d[x.type],y;if(w){let R=Dn[w];y=Gu.clone(R.uniforms)}else y=x.uniforms;return y}function b(x,w){let y=h.get(w);if(y!==void 0)++y.usedTimes;else y=new gb(t,w,x,s),c.push(y),h.set(w,y);return y}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){a.remove(x)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:S,acquireProgram:b,releaseProgram:v,releaseShaderCache:M,programs:c,dispose:E}}function yb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);if(a===void 0)a={},t.set(o,a);return a}function i(o){t.delete(o)}function s(o,a,l){t.get(o)[a]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function vb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function ud(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function dd(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function o(d){let f=0;if(d.isInstancedMesh)f+=2;if(d.isSkinnedMesh)f+=1;return f}function a(d,f,g,_,m,p){let S=t[e];if(S===void 0)S={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:p},t[e]=S;else S.id=d.id,S.object=d,S.geometry=f,S.material=g,S.materialVariant=o(d),S.groupOrder=_,S.renderOrder=d.renderOrder,S.z=m,S.group=p;return e++,S}function l(d,f,g,_,m,p,S){if(S.reversedDepth===!0)m=-m;let b=a(d,f,g,_,m,p);if(g.transmission>0)i.push(b);else if(g.transparent===!0)s.push(b);else n.push(b)}function c(d,f,g,_,m,p){let S=a(d,f,g,_,m,p);if(g.transmission>0)i.unshift(S);else if(g.transparent===!0)s.unshift(S);else n.unshift(S)}function h(d,f){if(n.length>1)n.sort(d||vb);if(i.length>1)i.sort(f||ud);if(s.length>1)s.sort(f||ud)}function u(){for(let d=e,f=t.length;d<f;d++){let g=t[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Mb(){let t=new WeakMap;function e(i,s){let r=t.get(i),o;if(r===void 0)o=new dd,t.set(i,[o]);else if(s>=r.length)o=new dd,r.push(o);else o=r[s];return o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Sb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new z,color:new Ut};break;case"SpotLight":n={position:new z,direction:new z,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new z,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":n={direction:new z,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":n={color:new Ut,position:new z,halfWidth:new z,halfHeight:new z};break}return t[e.id]=n,n}}}function wb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Eb=0;function Tb(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ab(t){let e=new Sb,n=wb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new ce,o=new ce;function a(c){let h=0,u=0,d=0,f=0,g=0,_=0,m=0,p=0,S=0,b=0,v=0,M=0,E=0,x=0,w=0,y=0;c.sort(Tb);for(let C=0,P=c.length;C<P;C++){let D=c[C],{color:L,intensity:U,distance:k}=D,O=null;if(D.shadow&&D.shadow.map)if(D.shadow.map.texture.format===Li)O=D.shadow.map.texture;else O=D.shadow.map.depthTexture||D.shadow.map.texture;if(D.isAmbientLight)h+=L.r*U,u+=L.g*U,d+=L.b*U;else if(D.isSunLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Y=n.get(D);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=O;let at=W.getViewportCount();for(let lt=0;lt<at;lt++)i.sunShadowMatrix[_+lt]=W.getMatrix(lt),i.sunShadowCascade[_+lt]=W._cascadeData[lt];_+=at,g++}i.sun[f]=Z,f++}else if(D.isDirectionalLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let W=D.shadow,Y=n.get(D);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=D.shadow.matrix,M++}i.directional[m]=Z,m++}else if(D.isSpotLight){let Z=e.get(D);Z.position.setFromMatrixPosition(D.matrixWorld),Z.color.copy(L).multiplyScalar(U),Z.distance=k,Z.coneCos=Math.cos(D.angle),Z.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Z.decay=D.decay,i.spot[S]=Z;let W=D.shadow;if(D.map){if(i.spotLightMap[w]=D.map,w++,W.updateMatrices(D),D.castShadow)y++}if(i.spotLightMatrix[S]=W.matrix,D.castShadow){let Y=n.get(D);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,i.spotShadow[S]=Y,i.spotShadowMap[S]=O,x++}S++}else if(D.isRectAreaLight){let Z=e.get(D);Z.color.copy(L).multiplyScalar(U),Z.halfWidth.set(D.width*.5,0,0),Z.halfHeight.set(0,D.height*.5,0),i.rectArea[b]=Z,b++}else if(D.isPointLight){let Z=e.get(D);if(Z.color.copy(D.color).multiplyScalar(D.intensity),Z.distance=D.distance,Z.decay=D.decay,D.castShadow){let W=D.shadow,Y=n.get(D);Y.shadowIntensity=W.intensity,Y.shadowBias=W.bias,Y.shadowNormalBias=W.normalBias,Y.shadowRadius=W.radius,Y.shadowMapSize=W.mapSize,Y.shadowCameraNear=W.camera.near,Y.shadowCameraFar=W.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=D.shadow.matrix,E++}i.point[p]=Z,p++}else if(D.isHemisphereLight){let Z=e.get(D);Z.skyColor.copy(D.color).multiplyScalar(U),Z.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[v]=Z,v++}}if(b>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ct.LTC_FLOAT_1,i.rectAreaLTC2=Ct.LTC_FLOAT_2;else i.rectAreaLTC1=Ct.LTC_HALF_1,i.rectAreaLTC2=Ct.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;if(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==S||R.rectAreaLength!==b||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==M||R.numPointShadows!==E||R.numSpotShadows!==x||R.numSpotMaps!==w)i.sun.length=f,i.directional.length=m,i.spot.length=S,i.rectArea.length=b,i.point.length=p,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-y,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=y,R.sunLength=f,R.directionalLength=m,R.pointLength=p,R.spotLength=S,R.rectAreaLength=b,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=M,R.numPointShadows=E,R.numSpotShadows=x,R.numSpotMaps=w,i.version=Eb++}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let S=0,b=c.length;S<b;S++){let v=c[S];if(v.isSunLight){let M=i.sun[u];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),u++}else if(v.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),d++}else if(v.isSpotLight){let M=i.spot[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let M=i.rectArea[_];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let M=i.hemi[m];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:a,setupView:l,state:i}}function fd(t){let e=new Ab(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function o(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function a(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Rb(t){let e=new WeakMap;function n(s,r=0){let o=e.get(s),a;if(o===void 0)a=new fd(t),e.set(s,[a]);else if(r>=o.length)a=new fd(t),o.push(a);else a=o[r];return a}function i(){e=new WeakMap}return{get:n,dispose:i}}var Cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ib=`uniform sampler2D shadow_pass;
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
}`,Pb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Lb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],pd=new ce,rr=new z,xc=new z;function Db(t,e,n){let i=new Ti,s=new pt,r=new pt,o=new ve,a=new ir,l=new tc,c={},h=n.maxTextureSize,u={[us]:je,[je]:us,[Rn]:Rn},d=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:Cb,fragmentShader:Ib}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ks;let p=this.type;this.render=function(E,x,w){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(E.length===0)return;if(this.type===jr)Zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ks;let y=t.getRenderTarget(),R=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),P=t.state;if(P.setBlending(Ri),P.buffers.depth.getReversed()===!0)P.buffers.color.setClear(0,0,0,0);else P.buffers.color.setClear(1,1,1,1);P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==this.type;if(D)x.traverse(function(L){if(L.material)if(Array.isArray(L.material))L.material.forEach((U)=>U.needsUpdate=!0);else L.material.needsUpdate=!0});for(let L=0,U=E.length;L<U;L++){let k=E[L],O=k.shadow;if(O===void 0){Zt("WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();if(s.multiply(Z),r.copy(O.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y}let W=t.state.buffers.depth.getReversed();if(O.camera._reversedDepth=W,O.map===null||D===!0){if(O.map!==null){if(O.map.depthTexture!==null)O.map.depthTexture.dispose(),O.map.depthTexture=null;O.map.dispose()}if(this.type===hs){if(k.isPointLight){Zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(s.x,s.y,{format:Li,type:Pn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),O.map.texture.name=k.name+".shadowMap",O.map.depthTexture=new ci(s.x,s.y,In),O.map.depthTexture.name=k.name+".shadowMapDepth",O.map.depthTexture.format=Pi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn}else{if(k.isPointLight)O.map=new Uo(s.x),O.map.depthTexture=new xo(s.x,ai);else O.map=new cn(s.x,s.y),O.map.depthTexture=new ci(s.x,s.y,ai);if(O.map.depthTexture.name=k.name+".shadowMap",O.map.depthTexture.format=Pi,this.type===ks)O.map.depthTexture.compareFunction=W?Dl:Ll,O.map.depthTexture.minFilter=ln,O.map.depthTexture.magFilter=ln;else O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rn,O.map.depthTexture.magFilter=rn}O.camera.updateProjectionMatrix()}if(O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y))O.map.setSize(s.x,s.y);let Y=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();if(k.isPointLight!==!0)O.updateMatrices(k,w);let at=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let lt=0;lt<Y;lt++){let tt=O.getCamera(lt);if(k.isPointLight){let{camera:et,matrix:ut}=O,Tt=k.distance||et.far;if(Tt!==et.far)et.far=Tt,et.updateProjectionMatrix();rr.setFromMatrixPosition(k.matrixWorld),et.position.copy(rr),xc.copy(et.position),xc.add(Pb[lt]),et.up.copy(Lb[lt]),et.lookAt(xc),et.updateMatrixWorld(),ut.makeTranslation(-rr.x,-rr.y,-rr.z),pd.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),O._frustum.setFromProjectionMatrix(pd,et.coordinateSystem,et.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)t.setRenderTarget(O.map,lt),t.clear();else{if(lt===0)t.setRenderTarget(O.map),t.clear();let et=O.getViewport(lt);o.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),P.viewport(o)}i=O.getFrustum(lt),v(x,w,tt,k,at,this.type)}if(O.isPointLightShadow!==!0&&this.type===hs)S(O,w);O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(y,R,C)};function S(E,x){let w=e.update(_);if(d.defines.VSM_SAMPLES!==E.blurSamples)d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0;if(E.mapPass===null)E.mapPass=new cn(s.x,s.y,{format:Li,type:Pn});else if(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)E.mapPass.setSize(E.map.width,E.map.height);d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(x,null,w,d,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(x,null,w,f,_,null)}function b(E,x,w,y){let R=null,C=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)R=C;else if(R=w.isPointLight===!0?l:a,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let P=R.uuid,D=x.uuid,L=c[P];if(L===void 0)L={},c[P]=L;let U=L[D];if(U===void 0)U=R.clone(),L[D]=U,x.addEventListener("dispose",M);R=U}if(R.visible=x.visible,R.wireframe=x.wireframe,y===hs)R.side=x.shadowSide!==null?x.shadowSide:x.side;else R.side=x.shadowSide!==null?x.shadowSide:u[x.side];if(R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let P=t.properties.get(R);P.light=w}return R}function v(E,x,w,y,R,C){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)){if((E.castShadow||E.receiveShadow&&C===hs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let L=e.update(E),U=E.material;if(Array.isArray(U)){let k=L.groups;for(let O=0,Z=k.length;O<Z;O++){let W=k[O],Y=U[W.materialIndex];if(Y&&Y.visible){let at=b(E,Y,y,C);E.onBeforeShadow(t,E,x,w,L,at,W),t.renderBufferDirect(w,null,L,at,E,W),E.onAfterShadow(t,E,x,w,L,at,W)}}}else if(U.visible){let k=b(E,U,y,C);E.onBeforeShadow(t,E,x,w,L,k,null),t.renderBufferDirect(w,null,L,k,E,null),E.onAfterShadow(t,E,x,w,L,k,null)}}}let D=E.children;for(let L=0,U=D.length;L<U;L++)v(D[L],x,w,y,R,C)}function M(E){E.target.removeEventListener("dispose",M);for(let w in c){let y=c[w],R=E.target.uuid;if(R in y)y[R].dispose(),delete y[R]}}}function Nb(t,e){function n(){let F=!1,nt=new ve,ct=null,ft=new ve(0,0,0,0);return{setMask:function(At){if(ct!==At&&!F)t.colorMask(At,At,At,At),ct=At},setLocked:function(At){F=At},setClear:function(At,It,Nt,xt,te){if(te===!0)At*=xt,It*=xt,Nt*=xt;if(nt.set(At,It,Nt,xt),ft.equals(nt)===!1)t.clearColor(At,It,Nt,xt),ft.copy(nt)},reset:function(){F=!1,ct=null,ft.set(-1,0,0,0)}}}function i(){let F=!1,nt=!1,ct=null,ft=null,At=null;return{setReversed:function(It){if(nt!==It){let Nt=e.get("EXT_clip_control");if(It)Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT);else Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);nt=It;let xt=At;At=null,this.setClear(xt)}},getReversed:function(){return nt},setTest:function(It){if(It)rt(t.DEPTH_TEST);else St(t.DEPTH_TEST)},setMask:function(It){if(ct!==It&&!F)t.depthMask(It),ct=It},setFunc:function(It){if(nt)It=Uu[It];if(ft!==It){switch(It){case au:t.depthFunc(t.NEVER);break;case lu:t.depthFunc(t.ALWAYS);break;case cu:t.depthFunc(t.LESS);break;case ka:t.depthFunc(t.LEQUAL);break;case hu:t.depthFunc(t.EQUAL);break;case uu:t.depthFunc(t.GEQUAL);break;case du:t.depthFunc(t.GREATER);break;case fu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ft=It}},setLocked:function(It){F=It},setClear:function(It){if(At!==It){if(At=It,nt)It=1-It;t.clearDepth(It)}},reset:function(){F=!1,ct=null,ft=null,At=null,nt=!1}}}function s(){let F=!1,nt=null,ct=null,ft=null,At=null,It=null,Nt=null,xt=null,te=null;return{setTest:function(Ht){if(!F)if(Ht)rt(t.STENCIL_TEST);else St(t.STENCIL_TEST)},setMask:function(Ht){if(nt!==Ht&&!F)t.stencilMask(Ht),nt=Ht},setFunc:function(Ht,Rt,ie){if(ct!==Ht||ft!==Rt||At!==ie)t.stencilFunc(Ht,Rt,ie),ct=Ht,ft=Rt,At=ie},setOp:function(Ht,Rt,ie){if(It!==Ht||Nt!==Rt||xt!==ie)t.stencilOp(Ht,Rt,ie),It=Ht,Nt=Rt,xt=ie},setLocked:function(Ht){F=Ht},setClear:function(Ht){if(te!==Ht)t.clearStencil(Ht),te=Ht},reset:function(){F=!1,nt=null,ct=null,ft=null,At=null,It=null,Nt=null,xt=null,te=null}}}let r=new n,o=new i,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,m=!1,p=null,S=null,b=null,v=null,M=null,E=null,x=null,w=new Ut(0,0,0),y=0,R=!1,C=null,P=null,D=null,L=null,U=null,k=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,W=t.getParameter(t.VERSION);if(W.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),O=Z>=1;else if(W.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),O=Z>=2;let Y=null,at={},lt=t.getParameter(t.SCISSOR_BOX),tt=t.getParameter(t.VIEWPORT),et=new ve().fromArray(lt),ut=new ve().fromArray(tt);function Tt(F,nt,ct,ft){let At=new Uint8Array(4),It=t.createTexture();t.bindTexture(F,It),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Nt=0;Nt<ct;Nt++)if(F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY)t.texImage3D(nt,0,t.RGBA,1,1,ft,0,t.RGBA,t.UNSIGNED_BYTE,At);else t.texImage2D(nt+Nt,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,At);return It}let dt={};dt[t.TEXTURE_2D]=Tt(t.TEXTURE_2D,t.TEXTURE_2D,1),dt[t.TEXTURE_CUBE_MAP]=Tt(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[t.TEXTURE_2D_ARRAY]=Tt(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),dt[t.TEXTURE_3D]=Tt(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(t.DEPTH_TEST),o.setFunc(ka),Et(!1),wt(Na),rt(t.CULL_FACE),j(Ri);function rt(F){if(h[F]!==!0)t.enable(F),h[F]=!0}function St(F){if(h[F]!==!1)t.disable(F),h[F]=!1}function zt(F,nt){if(F===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===nt&&d[t.READ_FRAMEBUFFER]===nt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,nt),d[t.DRAW_FRAMEBUFFER]=nt,d[t.READ_FRAMEBUFFER]=nt,!0}if(d[F]===nt)return!1;return t.bindFramebuffer(F,nt),d[F]=nt,!0}function Dt(F){if(F===t.FRAMEBUFFER)F=t.DRAW_FRAMEBUFFER;return d[F]||null}function Yt(F,nt){let ct=g,ft=!1;if(F){if(ct=f.get(nt),ct===void 0)ct=[],f.set(nt,ct);let At=F.textures;if(ct.length!==At.length||ct[0]!==t.COLOR_ATTACHMENT0){for(let It=0,Nt=At.length;It<Nt;It++)ct[It]=t.COLOR_ATTACHMENT0+It;ct.length=At.length,ft=!0}}else if(ct[0]!==t.BACK)ct[0]=t.BACK,ft=!0;if(ft)t.drawBuffers(ct)}function N(F){if(_!==F)return t.useProgram(F),_=F,!0;return!1}let J={[ds]:t.FUNC_ADD,[Gh]:t.FUNC_SUBTRACT,[Wh]:t.FUNC_REVERSE_SUBTRACT};J[Vh]=t.MIN,J[Xh]=t.MAX;let G={[qh]:t.ZERO,[$h]:t.ONE,[Yh]:t.SRC_COLOR,[Jh]:t.SRC_ALPHA,[nu]:t.SRC_ALPHA_SATURATE,[tu]:t.DST_COLOR,[jh]:t.DST_ALPHA,[Zh]:t.ONE_MINUS_SRC_COLOR,[Kh]:t.ONE_MINUS_SRC_ALPHA,[eu]:t.ONE_MINUS_DST_COLOR,[Qh]:t.ONE_MINUS_DST_ALPHA,[iu]:t.CONSTANT_COLOR,[su]:t.ONE_MINUS_CONSTANT_COLOR,[ru]:t.CONSTANT_ALPHA,[ou]:t.ONE_MINUS_CONSTANT_ALPHA};function j(F,nt,ct,ft,At,It,Nt,xt,te,Ht){if(F===Ri){if(m===!0)St(t.BLEND),m=!1;return}if(m===!1)rt(t.BLEND),m=!0;if(F!==Hh){if(F!==p||Ht!==R){if(S!==ds||M!==ds)t.blendEquation(t.FUNC_ADD),S=ds,M=ds;if(Ht)switch(F){case Bs:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ua:t.blendFunc(t.ONE,t.ONE);break;case Fa:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Oa:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:$t("WebGLState: Invalid blending: ",F);break}else switch(F){case Bs:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ua:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Fa:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oa:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",F);break}b=null,v=null,E=null,x=null,w.set(0,0,0),y=0,p=F,R=Ht}return}if(At=At||nt,It=It||ct,Nt=Nt||ft,nt!==S||At!==M)t.blendEquationSeparate(J[nt],J[At]),S=nt,M=At;if(ct!==b||ft!==v||It!==E||Nt!==x)t.blendFuncSeparate(G[ct],G[ft],G[It],G[Nt]),b=ct,v=ft,E=It,x=Nt;if(xt.equals(w)===!1||te!==y)t.blendColor(xt.r,xt.g,xt.b,te),w.copy(xt),y=te;p=F,R=!1}function st(F,nt){F.side===Rn?St(t.CULL_FACE):rt(t.CULL_FACE);let ct=F.side===je;if(nt)ct=!ct;Et(ct),F.blending===Bs&&F.transparent===!1?j(Ri):j(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let ft=F.stencilWrite;if(a.setTest(ft),ft)a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass);Lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?rt(t.SAMPLE_ALPHA_TO_COVERAGE):St(t.SAMPLE_ALPHA_TO_COVERAGE)}function Et(F){if(C!==F){if(F)t.frontFace(t.CW);else t.frontFace(t.CCW);C=F}}function wt(F){if(F!==Bh){if(rt(t.CULL_FACE),F!==P)if(F===Na)t.cullFace(t.BACK);else if(F===zh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else St(t.CULL_FACE);P=F}function Gt(F){if(F!==D){if(O)t.lineWidth(F);D=F}}function Lt(F,nt,ct){if(F){if(rt(t.POLYGON_OFFSET_FILL),L!==nt||U!==ct){if(L=nt,U=ct,o.getReversed())nt=-nt,ct=-ct;t.polygonOffset(nt,ct)}}else St(t.POLYGON_OFFSET_FILL)}function kt(F){if(F)rt(t.SCISSOR_TEST);else St(t.SCISSOR_TEST)}function B(F){if(F===void 0)F=t.TEXTURE0+k-1;if(Y!==F)t.activeTexture(F),Y=F}function de(F,nt,ct){if(ct===void 0)if(Y===null)ct=t.TEXTURE0+k-1;else ct=Y;let ft=at[ct];if(ft===void 0)ft={type:void 0,texture:void 0},at[ct]=ft;if(ft.type!==F||ft.texture!==nt){if(Y!==ct)t.activeTexture(ct),Y=ct;t.bindTexture(F,nt||dt[F]),ft.type=F,ft.texture=nt}}function Jt(){let F=at[Y];if(F!==void 0&&F.type!==void 0)t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0}function fe(){try{t.compressedTexImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function pe(){try{t.texSubImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function qt(){try{t.texSubImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function Qt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function I(){try{t.texStorage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function T(){try{t.texStorage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function V(){try{t.texImage2D(...arguments)}catch(F){$t("WebGLState:",F)}}function ht(){try{t.texImage3D(...arguments)}catch(F){$t("WebGLState:",F)}}function ot(F){if(u[F]!==void 0)return u[F];else return t.getParameter(F)}function mt(F,nt){if(u[F]!==nt)t.pixelStorei(F,nt),u[F]=nt}function yt(F){if(et.equals(F)===!1)t.scissor(F.x,F.y,F.z,F.w),et.copy(F)}function Q(F){if(ut.equals(F)===!1)t.viewport(F.x,F.y,F.z,F.w),ut.copy(F)}function it(F,nt){let ct=c.get(nt);if(ct===void 0)ct=new WeakMap,c.set(nt,ct);let ft=ct.get(F);if(ft===void 0)ft=t.getUniformBlockIndex(nt,F.name),t.uniformBlockBinding(nt,ft,ft),ct.set(F,ft)}function bt(F,nt,ct){let At=c.get(nt).get(F);if(l[At]!==ct)t.bindBufferBase(t.UNIFORM_BUFFER,At,ct),l[At]=ct}function Wt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,at={},d={},l={},f=new WeakMap,g=[],_=null,m=!1,p=null,S=null,b=null,v=null,M=null,E=null,x=null,w=new Ut(0,0,0),y=0,R=!1,C=null,P=null,D=null,L=null,U=null,et.set(0,0,t.canvas.width,t.canvas.height),ut.set(0,0,t.canvas.width,t.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:St,bindFramebuffer:zt,getBoundFramebuffer:Dt,drawBuffers:Yt,useProgram:N,setBlending:j,setMaterial:st,setFlipSided:Et,setCullFace:wt,setLineWidth:Gt,setPolygonOffset:Lt,setScissorTest:kt,activeTexture:B,bindTexture:de,unbindTexture:Jt,compressedTexImage2D:fe,compressedTexImage3D:_t,texImage2D:V,texImage3D:ht,pixelStorei:mt,getParameter:ot,updateUBOMapping:it,uniformBlockBinding:bt,texStorage2D:I,texStorage3D:T,texSubImage2D:pe,texSubImage3D:qt,compressedTexSubImage2D:Qt,compressedTexSubImage3D:Ce,scissor:yt,viewport:Q,reset:Wt}}function Ub(t,e,n,i,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry((I)=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function p(I,T){return m?new OffscreenCanvas(I,T):Ns("canvas")}function S(I,T,V){let ht=1,ot=Ce(I);if(ot.width>V||ot.height>V)ht=V/Math.max(ot.width,ot.height);if(ht<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let mt=Math.floor(ht*ot.width),yt=Math.floor(ht*ot.height);if(d===void 0)d=p(mt,yt);let Q=T?p(mt,yt):d;return Q.width=mt,Q.height=yt,Q.getContext("2d").drawImage(I,0,0,mt,yt),Zt("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+mt+"x"+yt+")."),Q}else{if("data"in I)Zt("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+").");return I}return I}function b(I){if(I.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return I.generateMipmaps}function v(I){t.generateMipmap(I)}function M(I){if(I.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(I.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function E(I,T,V,ht,ot,mt=!1){if(I!==null){if(t[I]!==void 0)return t[I];Zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let yt;if(ht){if(yt=e.get("EXT_texture_norm16"),!yt)Zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=T;if(T===t.RED){if(V===t.FLOAT)Q=t.R32F;if(V===t.HALF_FLOAT)Q=t.R16F;if(V===t.UNSIGNED_BYTE)Q=t.R8;if(V===t.UNSIGNED_SHORT&&yt)Q=yt.R16_EXT;if(V===t.SHORT&&yt)Q=yt.R16_SNORM_EXT}if(T===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.R8UI;if(V===t.UNSIGNED_SHORT)Q=t.R16UI;if(V===t.UNSIGNED_INT)Q=t.R32UI;if(V===t.BYTE)Q=t.R8I;if(V===t.SHORT)Q=t.R16I;if(V===t.INT)Q=t.R32I}if(T===t.RG){if(V===t.FLOAT)Q=t.RG32F;if(V===t.HALF_FLOAT)Q=t.RG16F;if(V===t.UNSIGNED_BYTE)Q=t.RG8;if(V===t.UNSIGNED_SHORT&&yt)Q=yt.RG16_EXT;if(V===t.SHORT&&yt)Q=yt.RG16_SNORM_EXT}if(T===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RG8UI;if(V===t.UNSIGNED_SHORT)Q=t.RG16UI;if(V===t.UNSIGNED_INT)Q=t.RG32UI;if(V===t.BYTE)Q=t.RG8I;if(V===t.SHORT)Q=t.RG16I;if(V===t.INT)Q=t.RG32I}if(T===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGB8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGB16UI;if(V===t.UNSIGNED_INT)Q=t.RGB32UI;if(V===t.BYTE)Q=t.RGB8I;if(V===t.SHORT)Q=t.RGB16I;if(V===t.INT)Q=t.RGB32I}if(T===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGBA16UI;if(V===t.UNSIGNED_INT)Q=t.RGBA32UI;if(V===t.BYTE)Q=t.RGBA8I;if(V===t.SHORT)Q=t.RGBA16I;if(V===t.INT)Q=t.RGBA32I}if(T===t.RGB){if(V===t.UNSIGNED_SHORT&&yt)Q=yt.RGB16_EXT;if(V===t.SHORT&&yt)Q=yt.RGB16_SNORM_EXT;if(V===t.UNSIGNED_INT_5_9_9_9_REV)Q=t.RGB9_E5;if(V===t.UNSIGNED_INT_10F_11F_11F_REV)Q=t.R11F_G11F_B10F}if(T===t.RGBA){let it=mt?Pl:ae.getTransfer(ot);if(V===t.FLOAT)Q=t.RGBA32F;if(V===t.HALF_FLOAT)Q=t.RGBA16F;if(V===t.UNSIGNED_BYTE)Q=it===be?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT&&yt)Q=yt.RGBA16_EXT;if(V===t.SHORT&&yt)Q=yt.RGBA16_SNORM_EXT;if(V===t.UNSIGNED_SHORT_4_4_4_4)Q=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)Q=t.RGB5_A1}if(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)e.get("EXT_color_buffer_float");return Q}function x(I,T){let V;if(I){if(T===null||T===ai||T===Ii)V=t.DEPTH24_STENCIL8;else if(T===In)V=t.DEPTH32F_STENCIL8;else if(T===Vs)V=t.DEPTH24_STENCIL8,Zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(T===null||T===ai||T===Ii)V=t.DEPTH_COMPONENT24;else if(T===In)V=t.DEPTH_COMPONENT32F;else if(T===Vs)V=t.DEPTH_COMPONENT16;return V}function w(I,T){if(b(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==ln)return Math.log2(Math.max(T.width,T.height))+1;else if(I.mipmaps.length>0)return I.mipmaps.length;else if(I.isCompressedTexture&&Array.isArray(I.image))return T.mipmaps.length;else return 1}function y(I){let T=new WeakRef(I);i.get(I).__ref=T,g.add(T),_.register(I,T,T)}function R(I){let T=i.get(I).__ref;if(T===void 0)return;g.delete(T),_.unregister(T)}function C(I){D(I.target)}function P(I){L(I.target)}function D(I){if(I.removeEventListener("dispose",C),R(I),k(I),I.isVideoTexture)h.delete(I);if(I.isHTMLTexture)u.delete(I)}function L(I){I.removeEventListener("dispose",P),R(I),Z(I)}function U(){for(let I of g){let T=I.deref();if(T===void 0)continue;if(T.isRenderTarget===!0)L(T);else D(T)}g.clear(),u.clear()}function k(I){let T=i.get(I);if(T.__webglInit===void 0)return;let V=I.source,ht=f.get(V);if(ht){let ot=ht[T.__cacheKey];if(ot.usedTimes--,ot.usedTimes===0)O(I);if(Object.keys(ht).length===0)f.delete(V)}i.remove(I)}function O(I){let T=i.get(I);t.deleteTexture(T.__webglTexture);let V=I.source,ht=f.get(V);delete ht[T.__cacheKey],o.memory.textures--}function Z(I){let T=i.get(I);if(T.__depthDisposeCallback)T.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I)D(V);if(I.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(T.__webglFramebuffer[ot]))for(let mt=0;mt<T.__webglFramebuffer[ot].length;mt++)t.deleteFramebuffer(T.__webglFramebuffer[ot][mt]);else t.deleteFramebuffer(T.__webglFramebuffer[ot]);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer[ot])}else{if(Array.isArray(T.__webglFramebuffer))for(let ot=0;ot<T.__webglFramebuffer.length;ot++)t.deleteFramebuffer(T.__webglFramebuffer[ot]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer)t.deleteRenderbuffer(T.__webglDepthbuffer);if(T.__webglMultisampledFramebuffer)t.deleteFramebuffer(T.__webglMultisampledFramebuffer);if(T.__webglColorRenderbuffer){for(let ot=0;ot<T.__webglColorRenderbuffer.length;ot++)if(T.__webglColorRenderbuffer[ot])t.deleteRenderbuffer(T.__webglColorRenderbuffer[ot])}if(T.__webglDepthRenderbuffer)t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ht=I.textures;for(let ot=0,mt=ht.length;ot<mt;ot++){let yt=i.get(ht[ot]);if(yt.__webglTexture)t.deleteTexture(yt.__webglTexture),o.memory.textures--;i.remove(ht[ot])}i.remove(I)}let W=0;function Y(){W=0}function at(){return W}function lt(I){W=I}function tt(){let I=W;if(I>=s.maxTextures)Zt("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures);return W+=1,I}function et(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ut(I,T){let V=i.get(I);if(I.isVideoTexture)qt(I);if(I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let ht=I.image;if(ht===null)Zt("WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)Zt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,I,T);return}}else if(I.isExternalTexture)V.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+T)}function Tt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){j(V,I,T);return}else if(I.isExternalTexture)V.__webglTexture=I.sourceTexture?I.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+T)}function dt(I,T){let V=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){j(V,I,T);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+T)}function rt(I,T){let V=i.get(I);if(I.version>0&&V.__version!==I.version){st(V,I,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+T)}let St={[Ws]:t.REPEAT,[Qr]:t.CLAMP_TO_EDGE,[xu]:t.MIRRORED_REPEAT},zt={[rn]:t.NEAREST,[to]:t.NEAREST_MIPMAP_NEAREST,[Xa]:t.NEAREST_MIPMAP_LINEAR,[ln]:t.LINEAR,[bu]:t.LINEAR_MIPMAP_NEAREST,[fs]:t.LINEAR_MIPMAP_LINEAR},Dt={[Au]:t.NEVER,[Nl]:t.ALWAYS,[Ru]:t.LESS,[Ll]:t.LEQUAL,[Cu]:t.EQUAL,[Dl]:t.GEQUAL,[Iu]:t.GREATER,[Pu]:t.NOTEQUAL};function Yt(I,T){let{magFilter:V,minFilter:ht}=T;if(T.type===In&&T.format!==Pi&&T.format!==Xn&&e.has("OES_texture_float_linear")===!1){if(V!==rn||ht!==rn&&ht!==to)Tn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=rn,ht=ht!==rn&&ht!==ln&&T.mipmaps.length>0?to:rn}if(t.texParameteri(I,t.TEXTURE_WRAP_S,St[T.wrapS]),t.texParameteri(I,t.TEXTURE_WRAP_T,St[T.wrapT]),I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY)t.texParameteri(I,t.TEXTURE_WRAP_R,St[T.wrapR]);if(t.texParameteri(I,t.TEXTURE_MAG_FILTER,zt[V]),t.texParameteri(I,t.TEXTURE_MIN_FILTER,zt[ht]),T.compareFunction)t.texParameteri(I,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(I,t.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn)return;if(T.minFilter!==Xa&&T.minFilter!==fs)return;if(T.type===In&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ot=e.get("EXT_texture_filter_anisotropic");t.texParameterf(I,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function N(I,T){let V=!1;if(I.__webglInit===void 0)I.__webglInit=!0,T.addEventListener("dispose",C),y(T);let ht=T.source,ot=f.get(ht);if(ot===void 0)ot={},f.set(ht,ot);let mt=et(T);if(mt!==I.__cacheKey){if(ot[mt]===void 0)ot[mt]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,V=!0;ot[mt].usedTimes++;let yt=ot[I.__cacheKey];if(yt!==void 0){if(ot[I.__cacheKey].usedTimes--,yt.usedTimes===0)O(T)}I.__cacheKey=mt,I.__webglTexture=ot[mt].texture}return V}function J(I,T,V){return Math.floor(Math.floor(I/V)/T)}function G(I,T,V,ht){let mt=I.updateRanges;if(mt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,V,ht,T.data);else{mt.sort((Wt,F)=>Wt.start-F.start);let yt=0;for(let Wt=1;Wt<mt.length;Wt++){let F=mt[yt],nt=mt[Wt],ct=F.start+F.count,ft=J(nt.start,T.width,4),At=J(F.start,T.width,4);if(nt.start<=ct+1&&ft===At&&J(nt.start+nt.count-1,T.width,4)===ft)F.count=Math.max(F.count,nt.start+nt.count-F.start);else++yt,mt[yt]=nt}mt.length=yt+1;let Q=n.getParameter(t.UNPACK_ROW_LENGTH),it=n.getParameter(t.UNPACK_SKIP_PIXELS),bt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let Wt=0,F=mt.length;Wt<F;Wt++){let nt=mt[Wt],ct=Math.floor(nt.start/4),ft=Math.ceil(nt.count/4),At=ct%T.width,It=Math.floor(ct/T.width),Nt=ft,xt=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,At),n.pixelStorei(t.UNPACK_SKIP_ROWS,It),n.texSubImage2D(t.TEXTURE_2D,0,At,It,Nt,1,V,ht,T.data)}I.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,it),n.pixelStorei(t.UNPACK_SKIP_ROWS,bt)}}function j(I,T,V){let ht=t.TEXTURE_2D;if(T.isDataArrayTexture||T.isCompressedArrayTexture)ht=t.TEXTURE_2D_ARRAY;if(T.isData3DTexture)ht=t.TEXTURE_3D;let ot=N(I,T),mt=T.source;n.bindTexture(ht,I.__webglTexture,t.TEXTURE0+V);let yt=i.get(mt);if(mt.version!==yt.__version||ot===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xt=ae.getPrimaries(ae.workingColorSpace),te=T.colorSpace===Di?null:ae.getPrimaries(T.colorSpace),Ht=T.colorSpace===Di||xt===te?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let it=S(T.image,!1,s.maxTextureSize);it=Qt(T,it);let bt=r.convert(T.format,T.colorSpace),Wt=r.convert(T.type),F=E(T.internalFormat,bt,Wt,T.normalized,T.colorSpace,T.isVideoTexture);Yt(ht,T);let nt,ct=T.mipmaps,ft=T.isVideoTexture!==!0,At=yt.__version===void 0||ot===!0,It=mt.dataReady,Nt=w(T,it);if(T.isDepthTexture){if(F=x(T.format===Xn,T.type),At)if(ft)n.texStorage2D(t.TEXTURE_2D,1,F,it.width,it.height);else n.texImage2D(t.TEXTURE_2D,0,F,it.width,it.height,0,bt,Wt,null)}else if(T.isDataTexture)if(ct.length>0){if(ft&&At)n.texStorage2D(t.TEXTURE_2D,Nt,F,ct[0].width,ct[0].height);for(let xt=0,te=ct.length;xt<te;xt++)if(nt=ct[xt],ft){if(It)n.texSubImage2D(t.TEXTURE_2D,xt,0,0,nt.width,nt.height,bt,Wt,nt.data)}else n.texImage2D(t.TEXTURE_2D,xt,F,nt.width,nt.height,0,bt,Wt,nt.data);T.generateMipmaps=!1}else if(ft){if(At)n.texStorage2D(t.TEXTURE_2D,Nt,F,it.width,it.height);if(It)G(T,it,bt,Wt)}else n.texImage2D(t.TEXTURE_2D,0,F,it.width,it.height,0,bt,Wt,it.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){if(ft&&At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Nt,F,ct[0].width,ct[0].height,it.depth);for(let xt=0,te=ct.length;xt<te;xt++)if(nt=ct[xt],T.format!==Vn)if(bt!==null)if(ft){if(It)if(T.layerUpdates.size>0){let Ht=mc(nt.width,nt.height,T.format,T.type);for(let Rt of T.layerUpdates){let ie=nt.data.subarray(Rt*Ht/nt.data.BYTES_PER_ELEMENT,(Rt+1)*Ht/nt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xt,0,0,Rt,nt.width,nt.height,1,bt,ie)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,it.depth,bt,nt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,xt,F,nt.width,nt.height,it.depth,0,nt.data,0,0);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ft){if(It)n.texSubImage3D(t.TEXTURE_2D_ARRAY,xt,0,0,0,nt.width,nt.height,it.depth,bt,Wt,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,xt,F,nt.width,nt.height,it.depth,0,bt,Wt,nt.data);if(T.layerUpdates.size>0)T.clearLayerUpdates()}else{if(ft&&At)n.texStorage2D(t.TEXTURE_2D,Nt,F,ct[0].width,ct[0].height);for(let xt=0,te=ct.length;xt<te;xt++)if(nt=ct[xt],T.format!==Vn)if(bt!==null)if(ft){if(It)n.compressedTexSubImage2D(t.TEXTURE_2D,xt,0,0,nt.width,nt.height,bt,nt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,xt,F,nt.width,nt.height,0,nt.data);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ft){if(It)n.texSubImage2D(t.TEXTURE_2D,xt,0,0,nt.width,nt.height,bt,Wt,nt.data)}else n.texImage2D(t.TEXTURE_2D,xt,F,nt.width,nt.height,0,bt,Wt,nt.data)}else if(T.isDataArrayTexture)if(ft){if(At)n.texStorage3D(t.TEXTURE_2D_ARRAY,Nt,F,it.width,it.height,it.depth);if(It)if(T.layerUpdates.size>0){let xt=mc(it.width,it.height,T.format,T.type);for(let te of T.layerUpdates){let Ht=it.data.subarray(te*xt/it.data.BYTES_PER_ELEMENT,(te+1)*xt/it.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,te,it.width,it.height,1,bt,Wt,Ht)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,bt,Wt,it.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,F,it.width,it.height,it.depth,0,bt,Wt,it.data);else if(T.isData3DTexture)if(ft){if(At)n.texStorage3D(t.TEXTURE_3D,Nt,F,it.width,it.height,it.depth);if(It)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,bt,Wt,it.data)}else n.texImage3D(t.TEXTURE_3D,0,F,it.width,it.height,it.depth,0,bt,Wt,it.data);else if(T.isFramebufferTexture){if(At)if(ft)n.texStorage2D(t.TEXTURE_2D,Nt,F,it.width,it.height);else{let xt=it.width,te=it.height;for(let Ht=0;Ht<Nt;Ht++)n.texImage2D(t.TEXTURE_2D,Ht,F,xt,te,0,bt,Wt,null),xt>>=1,te>>=1}}else if(T.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let xt=t.canvas;if(xt.getAttribute("content")!=="drawable")xt.setAttribute("content","drawable");if(!it.hasAttribute("drawable"))it.setAttribute("drawable","");if(it.parentNode!==xt){xt.appendChild(it),u.add(T),xt.onpaint=(ie)=>{let Te=ie.changedElements;for(let on of u)if(Te.includes(on.image))on.needsUpdate=!0},xt.requestPaint();return}let te;try{te=xt.getElementImageDefaultSize(it)}catch(ie){if(ie.name!=="InvalidStateError")throw ie;xt.requestPaint();return}let Ht=Math.ceil(te.width),Rt=Math.ceil(te.height);if(Ht===0||Rt===0)return;if(At||I.__width!==Ht||I.__height!==Rt)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Ht,Rt,0,t.RGBA,t.UNSIGNED_BYTE,null),I.__width=Ht,I.__height=Rt;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,it,{width:Ht,height:Rt}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(ct.length>0){if(ft&&At){let xt=Ce(ct[0]);n.texStorage2D(t.TEXTURE_2D,Nt,F,xt.width,xt.height)}for(let xt=0,te=ct.length;xt<te;xt++)if(nt=ct[xt],ft){if(It)n.texSubImage2D(t.TEXTURE_2D,xt,0,0,bt,Wt,nt)}else n.texImage2D(t.TEXTURE_2D,xt,F,bt,Wt,nt);T.generateMipmaps=!1}else if(ft){if(At){let xt=Ce(it);n.texStorage2D(t.TEXTURE_2D,Nt,F,xt.width,xt.height)}if(It)n.texSubImage2D(t.TEXTURE_2D,0,0,0,bt,Wt,it)}else n.texImage2D(t.TEXTURE_2D,0,F,bt,Wt,it);if(b(T)&&T.mipmapsAutoUpdate===!0)v(ht);if(yt.__version=mt.version,T.onUpdate)T.onUpdate(T)}I.__version=T.version}function st(I,T,V){if(T.image.length!==6)return;let ht=N(I,T),ot=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,I.__webglTexture,t.TEXTURE0+V);let mt=i.get(ot);if(ot.version!==mt.__version||ht===!0){n.activeTexture(t.TEXTURE0+V);let yt=ae.getPrimaries(ae.workingColorSpace),Q=T.colorSpace===Di?null:ae.getPrimaries(T.colorSpace),it=T.colorSpace===Di||yt===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let bt=T.isCompressedTexture||T.image[0].isCompressedTexture,Wt=T.image[0]&&T.image[0].isDataTexture,F=[];for(let Rt=0;Rt<6;Rt++){if(!bt&&!Wt)F[Rt]=S(T.image[Rt],!0,s.maxCubemapSize);else F[Rt]=Wt?T.image[Rt].image:T.image[Rt];F[Rt]=Qt(T,F[Rt])}let nt=F[0],ct=r.convert(T.format,T.colorSpace),ft=r.convert(T.type),At=E(T.internalFormat,ct,ft,T.normalized,T.colorSpace),It=T.isVideoTexture!==!0,Nt=mt.__version===void 0||ht===!0,xt=ot.dataReady,te=w(T,nt);Yt(t.TEXTURE_CUBE_MAP,T);let Ht;if(T.isDepthTexture){if(At=x(T.format===Xn,T.type),Nt)if(It)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,At,nt.width,nt.height);else for(let Rt=0;Rt<6;Rt++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,nt.width,nt.height,0,ct,ft,null)}else if(bt){if(It&&Nt)n.texStorage2D(t.TEXTURE_CUBE_MAP,te,At,nt.width,nt.height);for(let Rt=0;Rt<6;Rt++){Ht=F[Rt].mipmaps;for(let ie=0;ie<Ht.length;ie++){let Te=Ht[ie];if(T.format!==Vn)if(ct!==null)if(It){if(xt)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,0,0,Te.width,Te.height,ct,Te.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,At,Te.width,Te.height,0,Te.data);else Zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(It){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,0,0,Te.width,Te.height,ct,ft,Te.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie,At,Te.width,Te.height,0,ct,ft,Te.data)}}}else{if(Ht=T.mipmaps,It&&Nt){if(Ht.length>0)te++;let Rt=Ce(F[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,te,At,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(Wt){if(It){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,F[Rt].width,F[Rt].height,ct,ft,F[Rt].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,F[Rt].width,F[Rt].height,0,ct,ft,F[Rt].data);for(let ie=0;ie<Ht.length;ie++){let on=Ht[ie].image[Rt].image;if(It){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,0,0,on.width,on.height,ct,ft,on.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,At,on.width,on.height,0,ct,ft,on.data)}}else{if(It){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ct,ft,F[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,At,ct,ft,F[Rt]);for(let ie=0;ie<Ht.length;ie++){let Te=Ht[ie];if(It){if(xt)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,0,0,ct,ft,Te.image[Rt])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ie+1,At,ct,ft,Te.image[Rt])}}}if(b(T)&&T.mipmapsAutoUpdate===!0)v(t.TEXTURE_CUBE_MAP);if(mt.__version=ot.version,T.onUpdate)T.onUpdate(T)}I.__version=T.version}function Et(I,T,V,ht,ot,mt){let yt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),it=E(V.internalFormat,yt,Q,V.normalized,V.colorSpace),bt=i.get(T),Wt=i.get(V);if(Wt.__renderTarget=T,!bt.__hasExternalTextures){let F=Math.max(1,T.width>>mt),nt=Math.max(1,T.height>>mt);if(ot===t.TEXTURE_3D||ot===t.TEXTURE_2D_ARRAY)n.texImage3D(ot,mt,it,F,nt,T.depth,0,yt,Q,null);else n.texImage2D(ot,mt,it,F,nt,0,yt,Q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,I),pe(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ht,ot,Wt.__webglTexture,0,_t(T));else if(ot===t.TEXTURE_2D||ot>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,ht,ot,Wt.__webglTexture,mt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function wt(I,T,V){if(t.bindRenderbuffer(t.RENDERBUFFER,I),T.depthBuffer){let ht=T.depthTexture,ot=ht&&ht.isDepthTexture?ht.type:null,mt=x(T.stencilBuffer,ot),yt=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(pe(T))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(T),mt,T.width,T.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(T),mt,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,mt,T.width,T.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,yt,t.RENDERBUFFER,I)}else{let ht=T.textures;for(let ot=0;ot<ht.length;ot++){let mt=ht[ot],yt=r.convert(mt.format,mt.colorSpace),Q=r.convert(mt.type),it=E(mt.internalFormat,yt,Q,mt.normalized,mt.colorSpace);if(pe(T))a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(T),it,T.width,T.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(T),it,T.width,T.height);else t.renderbufferStorage(t.RENDERBUFFER,it,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Gt(I,T,V){let ht=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=i.get(T.depthTexture);ot.__renderTarget=T;let mt=ht?T.depthTexture.image[0]:T.depthTexture.image;if(!ot.__webglTexture||mt.width!==T.width||mt.height!==T.height)mt.width=T.width,mt.height=T.height,T.depthTexture.needsUpdate=!0;if(ht)rt(T.depthTexture,0);else ut(T.depthTexture,0);let yt=ot.__webglTexture,Q=_t(T),it=ht?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,bt=T.depthTexture.format===Xn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Pi)if(pe(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,bt,it,yt,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,bt,it,yt,0);else if(T.depthTexture.format===Xn)if(pe(T))a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,bt,it,yt,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,bt,it,yt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Lt(I){let T=i.get(I),V=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ht=I.depthTexture;if(T.__depthDisposeCallback)T.__depthDisposeCallback();if(ht){let ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ht.removeEventListener("dispose",ot)};ht.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=ht}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ht=0;ht<6;ht++)Gt(T.__webglFramebuffer[ht],I,ht);else if(I.texture.mipmaps.length>0)Gt(T.__webglFramebuffer[0],I,0);else Gt(T.__webglFramebuffer,I,0);else if(V){T.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[ht]),T.__webglDepthbuffer[ht]===void 0)T.__webglDepthbuffer[ht]=t.createRenderbuffer(),wt(T.__webglDepthbuffer[ht],I,!1);else{let ot=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer[ht];t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ot,t.RENDERBUFFER,mt)}}else{if(I.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer);if(T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),wt(T.__webglDepthbuffer,I,!1);else{let ot=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,mt=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,mt),t.framebufferRenderbuffer(t.FRAMEBUFFER,ot,t.RENDERBUFFER,mt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function kt(I,T,V){let ht=i.get(I);if(T!==void 0)Et(ht.__webglFramebuffer,I,I.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)Lt(I)}function B(I){let T=I.texture,V=i.get(I),ht=i.get(T);I.addEventListener("dispose",P),y(I);let ot=I.textures,mt=I.isWebGLCubeRenderTarget===!0,yt=ot.length>1;if(!yt){if(ht.__webglTexture===void 0)ht.__webglTexture=t.createTexture();ht.__version=T.version,o.memory.textures++}if(mt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let it=0;it<T.mipmaps.length;it++)V.__webglFramebuffer[Q][it]=t.createFramebuffer()}else V.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[Q]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(yt)for(let Q=0,it=ot.length;Q<it;Q++){let bt=i.get(ot[Q]);if(bt.__webglTexture===void 0)bt.__webglTexture=t.createTexture(),o.memory.textures++}if(I.samples>0&&pe(I)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<ot.length;Q++){let it=ot[Q];V.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let bt=r.convert(it.format,it.colorSpace),Wt=r.convert(it.type),F=E(it.internalFormat,bt,Wt,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),nt=_t(I);t.renderbufferStorageMultisample(t.RENDERBUFFER,nt,F,I.width,I.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),I.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),wt(V.__webglDepthRenderbuffer,I,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(mt){n.bindTexture(t.TEXTURE_CUBE_MAP,ht.__webglTexture),Yt(t.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)Et(V.__webglFramebuffer[Q][it],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,it);else Et(V.__webglFramebuffer[Q],I,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(b(T))v(t.TEXTURE_CUBE_MAP);else if(T.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}else if(yt){for(let Q=0,it=ot.length;Q<it;Q++){let bt=ot[Q],Wt=i.get(bt),F=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)F=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(F,Wt.__webglTexture),Yt(F,bt),Et(V.__webglFramebuffer,I,bt,t.COLOR_ATTACHMENT0+Q,F,0),b(bt))v(F)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)Q=I.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,ht.__webglTexture),Yt(Q,T),T.mipmaps.length>0)for(let it=0;it<T.mipmaps.length;it++)Et(V.__webglFramebuffer[it],I,T,t.COLOR_ATTACHMENT0,Q,it);else Et(V.__webglFramebuffer,I,T,t.COLOR_ATTACHMENT0,Q,0);if(b(T))v(Q);else if(T.mipmaps.length>0)t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1);n.unbindTexture()}if(I.depthBuffer)Lt(I)}function de(I){let T=I.textures;for(let V=0,ht=T.length;V<ht;V++){let ot=T[V];if(b(ot)&&ot.mipmapsAutoUpdate===!0){let mt=M(I),yt=i.get(ot).__webglTexture;n.bindTexture(mt,yt),v(mt),n.unbindTexture()}}}let Jt=[];function fe(I){if(I.samples>0){if(pe(I)===!1){let{textures:T,width:V,height:ht}=I,ot=t.COLOR_BUFFER_BIT,mt=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,yt=i.get(I),Q=T.length>1;if(Q)for(let bt=0;bt<T.length;bt++)n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+bt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+bt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let bt=0;bt<T.length;bt++){if(I.resolveDepthBuffer){if(I.depthBuffer)ot|=t.DEPTH_BUFFER_BIT;if(I.stencilBuffer&&I.resolveStencilBuffer)ot|=t.STENCIL_BUFFER_BIT}if(Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,yt.__webglColorRenderbuffer[bt]);let Wt=i.get(T[bt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Wt,0)}if(t.blitFramebuffer(0,0,V,ht,0,0,V,ht,ot,t.NEAREST),l===!0){if(Jt.length=0,Jt.push(t.COLOR_ATTACHMENT0+bt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1)Jt.push(mt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Jt)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let bt=0;bt<T.length;bt++){n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+bt,t.RENDERBUFFER,yt.__webglColorRenderbuffer[bt]);let Wt=i.get(T[bt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,yt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+bt,t.TEXTURE_2D,Wt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function _t(I){return Math.min(s.maxSamples,I.samples)}function pe(I){let T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function qt(I){let T=o.render.frame;if(h.get(I)!==T)h.set(I,T),I.update()}function Qt(I,T){let{colorSpace:V,format:ht,type:ot}=I;if(I.isCompressedTexture===!0||I.isVideoTexture===!0)return T;if(V!==Il&&V!==Di)if(ae.getTransfer(V)===be){if(ht!==Vn||ot!==bn)Zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else $t("WebGLTextures: Unsupported texture color space:",V);return T}function Ce(I){if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement)c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height;else if(typeof VideoFrame<"u"&&I instanceof VideoFrame)c.width=I.displayWidth,c.height=I.displayHeight;else c.width=I.width,c.height=I.height;return c}this.allocateTextureUnit=tt,this.resetTextureUnits=Y,this.getTextureUnits=at,this.setTextureUnits=lt,this.setTexture2D=ut,this.setTexture2DArray=Tt,this.setTexture3D=dt,this.setTextureCube=rt,this.rebindTextures=kt,this.setupRenderTarget=B,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=pe,this.dispose=U}function Fb(t,e){function n(i,s=Di){let r,o=ae.getTransfer(s);if(i===bn)return t.UNSIGNED_BYTE;if(i===$a)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Ya)return t.UNSIGNED_SHORT_5_5_5_1;if(i===vu)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Mu)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===_u)return t.BYTE;if(i===yu)return t.SHORT;if(i===Vs)return t.UNSIGNED_SHORT;if(i===qa)return t.INT;if(i===ai)return t.UNSIGNED_INT;if(i===In)return t.FLOAT;if(i===Pn)return t.HALF_FLOAT;if(i===Su)return t.ALPHA;if(i===wu)return t.RGB;if(i===Vn)return t.RGBA;if(i===Pi)return t.DEPTH_COMPONENT;if(i===Xn)return t.DEPTH_STENCIL;if(i===Eu)return t.RED;if(i===Za)return t.RED_INTEGER;if(i===Li)return t.RG;if(i===Ja)return t.RG_INTEGER;if(i===Ka)return t.RGBA_INTEGER;if(i===eo||i===no||i===io||i===so)if(o===be)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===no)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ja||i===Qa||i===tl||i===el)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nl||i===il||i===sl||i===rl||i===ol||i===ro||i===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nl||i===il)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rl)return r.COMPRESSED_R11_EAC;if(i===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ro)return r.COMPRESSED_RG11_EAC;if(i===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===xl||i===bl||i===_l||i===yl||i===vl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===_l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ml||i===Sl||i===wl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Ml)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===El||i===Tl||i===oo||i===Al)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===El)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Al)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===Ii)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kb=`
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

}`;class Pd{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new bo(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Zn({vertexShader:Ob,fragmentShader:kb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Ui(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ld extends qn{constructor(t,e){super();let n=this,i=null,s=1,r=null,o="local-floor",a=1,l=null,c=null,h=null,u=null,d=null,f=null,g=typeof XRWebGLBinding<"u",_=new Pd,m={},p=e.getContextAttributes(),S=null,b=null,v=[],M=[],E=new pt,x=null,w=null,y=new Ze;y.viewport=new ve;let R=new Ze;R.viewport=new ve;let C=[y,R],P=new dc,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let et=v[tt];if(et===void 0)et=new $s,v[tt]=et;return et.getTargetRaySpace()},this.getControllerGrip=function(tt){let et=v[tt];if(et===void 0)et=new $s,v[tt]=et;return et.getGripSpace()},this.getHand=function(tt){let et=v[tt];if(et===void 0)et=new $s,v[tt]=et;return et.getHandSpace()};function U(tt){let et=M.indexOf(tt.inputSource);if(et===-1)return;let ut=v[et];if(ut!==void 0)ut.update(tt.inputSource,tt.frame,l||r),ut.dispatchEvent({type:tt.type,data:tt.inputSource})}function k(){i.removeEventListener("select",U),i.removeEventListener("selectstart",U),i.removeEventListener("selectend",U),i.removeEventListener("squeeze",U),i.removeEventListener("squeezestart",U),i.removeEventListener("squeezeend",U),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",O);for(let tt=0;tt<v.length;tt++){let et=M[tt];if(et===null)continue;M[tt]=null,v[tt].disconnect(et)}D=null,L=null,_.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(S),d=null,u=null,h=null,i=null,b=null,lt.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(E.width,E.height,!1),w!==null){let tt=w.camera;tt.fov=w.fov,tt.zoom=w.zoom,tt.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){if(s=tt,n.isPresenting===!0)Zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){if(o=tt,n.isPresenting===!0)Zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&g)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return f},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(S=t.getRenderTarget(),i.addEventListener("select",U),i.addEventListener("selectstart",U),i.addEventListener("selectend",U),i.addEventListener("squeeze",U),i.addEventListener("squeezestart",U),i.addEventListener("squeezeend",U),i.addEventListener("end",k),i.addEventListener("inputsourceschange",O),p.xrCompatible!==!0)await e.makeXRCompatible();if(x=t.getPixelRatio(),t.getSize(E),!(g&&("createProjectionLayer"in XRWebGLBinding.prototype))){let ut={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,ut),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new cn(d.framebufferWidth,d.framebufferHeight,{format:Vn,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut=null,Tt=null,dt=null;if(p.depth)dt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=p.stencil?Xn:Pi,Tt=p.stencil?Ii:ai;let rt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(rt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new cn(u.textureWidth,u.textureHeight,{format:Vn,type:bn,depthTexture:new ci(u.textureWidth,u.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),l=null,r=await i.requestReferenceSpace(o),lt.setContext(i),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(tt){for(let et=0;et<tt.removed.length;et++){let ut=tt.removed[et],Tt=M.indexOf(ut);if(Tt>=0)M[Tt]=null,v[Tt].disconnect(ut)}for(let et=0;et<tt.added.length;et++){let ut=tt.added[et],Tt=M.indexOf(ut);if(Tt===-1){for(let rt=0;rt<v.length;rt++)if(rt>=M.length){M.push(ut),Tt=rt;break}else if(M[rt]===null){M[rt]=ut,Tt=rt;break}if(Tt===-1)break}let dt=v[Tt];if(dt)dt.connect(ut)}}function Z(tt,et){if(et===null)tt.matrixWorld.copy(tt.matrix);else tt.matrixWorld.multiplyMatrices(et.matrixWorld,tt.matrix);tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let{near:et,far:ut}=tt;if(_.texture!==null){if(_.depthNear>0)et=_.depthNear;if(_.depthFar>0)ut=_.depthFar}if(P.near=R.near=y.near=et,P.far=R.far=y.far=ut,D!==P.near||L!==P.far)i.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,L=P.far;P.layers.mask=tt.layers.mask|6,y.layers.mask=P.layers.mask&-5,R.layers.mask=P.layers.mask&-3;let Tt=tt.parent,dt=P.cameras;Z(P,Tt);for(let rt=0;rt<dt.length;rt++)Z(dt[rt],Tt);if(P.projectionMatrix.copy(y.projectionMatrix),P.projectionMatrixInverse.copy(y.projectionMatrixInverse),w===null&&tt.isPerspectiveCamera)w={camera:tt,fov:tt.fov,zoom:tt.zoom};W(tt,P,Tt)};function W(tt,et,ut){if(ut===null)tt.matrix.copy(et.matrixWorld);else tt.matrix.copy(ut.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(et.matrixWorld);if(tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(et.projectionMatrix),tt.projectionMatrixInverse.copy(et.projectionMatrixInverse),tt.isPerspectiveCamera)tt.fov=Jr*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1}this.getCamera=function(){return P},this.getFoveation=function(){if(u===null&&d===null)return;return a},this.setFoveation=function(tt){if(a=tt,u!==null)u.fixedFoveation=tt;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=tt},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(P)},this.getCameraTexture=function(tt){return m[tt]};let Y=null;function at(tt,et){if(c=et.getViewerPose(l||r),f=et,c!==null){let ut=c.views;if(d!==null)t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b);let Tt=!1;if(ut.length!==P.cameras.length)P.cameras.length=0,Tt=!0;for(let zt=0;zt<ut.length;zt++){let Dt=ut[zt],Yt=null;if(d!==null)Yt=d.getViewport(Dt);else{let J=h.getViewSubImage(u,Dt);if(Yt=J.viewport,zt===0)t.setRenderTargetTextures(b,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(b)}let N=C[zt];if(N===void 0)N=new Ze,N.layers.enable(zt),N.viewport=new ve,C[zt]=N;if(N.matrix.fromArray(Dt.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(Dt.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),zt===0)P.matrix.copy(N.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale);if(Tt===!0)P.cameras.push(N)}let dt=i.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){h=n.getBinding();let zt=h.getDepthInformation(ut[0]);if(zt&&zt.isValid&&zt.texture)_.init(zt,i.renderState)}if(dt&&dt.includes("camera-access")&&g){t.state.unbindTexture(),h=n.getBinding();for(let zt=0;zt<ut.length;zt++){let Dt=ut[zt].camera;if(Dt){let Yt=m[Dt];if(!Yt)Yt=new bo,m[Dt]=Yt;let N=h.getCameraImage(Dt);Yt.sourceTexture=N}}}}for(let ut=0;ut<v.length;ut++){let Tt=M[ut],dt=v[ut];if(Tt!==null&&dt!==void 0)dt.update(Tt,et,l||r)}if(Y)Y(tt,et);if(et.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:et});f=null}let lt=new md;lt.setAnimationLoop(at),this.setAnimationLoop=function(tt){Y=tt},this.dispose=function(){}}}var Bb=new ce,Dd=new jt;Dd.set(-1,0,0,0,1,0,0,0,1);function zb(t,e){function n(m,p){if(m.matrixAutoUpdate===!0)m.updateMatrix();p.value.copy(m.matrix)}function i(m,p){if(p.color.getRGB(m.fogColor.value,jl(t)),p.isFog)m.fogNear.value=p.near,m.fogFar.value=p.far;else if(p.isFogExp2)m.fogDensity.value=p.density}function s(m,p,S,b,v){if(p.isNodeMaterial)p.uniformsNeedUpdate=!1;else if(p.isMeshBasicMaterial)r(m,p);else if(p.isMeshLambertMaterial){if(r(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshToonMaterial)r(m,p),u(m,p);else if(p.isMeshPhongMaterial){if(r(m,p),h(m,p),p.envMap)m.envMapIntensity.value=p.envMapIntensity}else if(p.isMeshStandardMaterial){if(r(m,p),d(m,p),p.isMeshPhysicalMaterial)f(m,p,v)}else if(p.isMeshMatcapMaterial)r(m,p),g(m,p);else if(p.isMeshDepthMaterial)r(m,p);else if(p.isMeshDistanceMaterial)r(m,p),_(m,p);else if(p.isMeshNormalMaterial)r(m,p);else if(p.isLineBasicMaterial){if(o(m,p),p.isLineDashedMaterial)a(m,p)}else if(p.isPointsMaterial)l(m,p,S,b);else if(p.isSpriteMaterial)c(m,p);else if(p.isShadowMaterial)m.color.value.copy(p.color),m.opacity.value=p.opacity;else if(p.isShaderMaterial)p.uniformsNeedUpdate=!1}function r(m,p){if(m.opacity.value=p.opacity,p.color)m.diffuse.value.copy(p.color);if(p.emissive)m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity);if(p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.bumpMap){if(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je)m.bumpScale.value*=-1}if(p.normalMap){if(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je)m.normalScale.value.negate()}if(p.displacementMap)m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias;if(p.emissiveMap)m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform);if(p.specularMap)m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest;let S=e.get(p),{envMap:b,envMapRotation:v}=S;if(b){if(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Bb.makeRotationFromEuler(v)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(Dd);m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio}if(p.lightMap)m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform);if(p.aoMap)m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform)}function o(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map)m.map.value=p.map,n(p.map,m.mapTransform)}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,b){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=b*.5,p.map)m.map.value=p.map,n(p.map,m.uvTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function c(m,p){if(m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map)m.map.value=p.map,n(p.map,m.mapTransform);if(p.alphaMap)m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform);if(p.alphaTest>0)m.alphaTest.value=p.alphaTest}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){if(p.gradientMap)m.gradientMap.value=p.gradientMap}function d(m,p){if(m.metalness.value=p.metalness,p.metalnessMap)m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=p.roughness,p.roughnessMap)m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform);if(p.envMap)m.envMapIntensity.value=p.envMapIntensity}function f(m,p,S){if(m.ior.value=p.ior,p.diffuseRoughness>0){if(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap)m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(p.sheen>0){if(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap)m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform);if(p.sheenRoughnessMap)m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(p.clearcoat>0){if(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap)m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform);if(p.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(p.clearcoatNormalMap){if(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je)m.clearcoatNormalScale.value.negate()}}if(p.dispersion>0)m.dispersion.value=p.dispersion;if(p.retroreflectivity>0)m.retroreflectivity.value=p.retroreflectivity;if(p.iridescence>0){if(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap)m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform);if(p.iridescenceThicknessMap)m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(p.transmission>0){if(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap)m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=p.thickness,p.thicknessMap)m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)}if(p.anisotropy>0){if(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap)m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap)m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform);if(p.specularIntensityMap)m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform)}function g(m,p){if(p.matcap)m.matcap.value=p.matcap}function _(m,p){let S=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Hb(t,e,n,i){let s={},r={};function o(S,b){let v=b.program;i.uniformBlockBinding(S,v,s[S.id])}function a(S,b){let v=s[S.id];if(v===void 0)g(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",m);let M=b.program;i.updateUBOMapping(S,M);let E=e.render.frame;if(r[S.id]!==E)c(S),r[S.id]=E}function l(S){let b=t.createBuffer(),{__size:v,usage:M}=S;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,v,M),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(S){let b=s[S.id],{uniforms:v,__cache:M}=S;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let E=0,x=v.length;E<x;E++){let w=v[E];if(Array.isArray(w))for(let y=0,R=w.length;y<R;y++)h(w[y],E,y,M);else h(w,E,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(S,b,v,M){if(d(S,b,v,M)===!0){let{__offset:E,value:x}=S;if(Array.isArray(x)){let w=0;for(let y=0;y<x.length;y++){let R=x[y],C=_(R,!0);u(R,S.__data,w),w+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,S.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,S.__data)}}function u(S,b,v){if(typeof S==="number"||typeof S==="boolean")b[v]=S;else if(S.isMatrix3)b[v]=S.elements[0],b[v+1]=S.elements[1],b[v+2]=S.elements[2],b[v+3]=0,b[v+4]=S.elements[3],b[v+5]=S.elements[4],b[v+6]=S.elements[5],b[v+7]=0,b[v+8]=S.elements[6],b[v+9]=S.elements[7],b[v+10]=S.elements[8],b[v+11]=0;else if(ArrayBuffer.isView(S))b.set(S.subarray(0,b.length-v),v);else S.toArray(b,v)}function d(S,b,v,M){let E=S.value,x=b+"_"+v;if(Array.isArray(E)){if(M[x]===void 0)M[x]=[];let w=M[x],y=!1;for(let R=0;R<E.length;R++)if(f(E[R],w,R)===!0)y=!0;return y}return f(E,M,x)}function f(S,b,v){if(b[v]===void 0){if(typeof S==="number"||typeof S==="boolean")b[v]=S;else if(ArrayBuffer.isView(S))b[v]=S.slice();else b[v]=S.clone();return!0}else{let M=b[v];if(typeof S==="number"||typeof S==="boolean"){if(M!==S)return b[v]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function g(S){let b=S.uniforms,v=0,M=16;for(let x=0,w=b.length;x<w;x++){let y=Array.isArray(b[x])?b[x]:[b[x]];for(let R=0,C=y.length;R<C;R++){let P=y[R],D=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(b[x])||Array.isArray(P.value),U=v;for(let O=0,Z=D.length;O<Z;O++){let W=D[O],Y=_(W,L),at=v%M,lt=at%Y.boundary,tt=at+lt;if(v+=lt,tt!==0&&M-tt<Y.storage)v+=M-tt;if(O===0)U=v;v+=Y.storage}let k=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new k((v-U)/Float32Array.BYTES_PER_ELEMENT),P.__offset=U}}let E=v%M;if(E>0)v+=M-E;return S.__size=v,S.__cache={},this}function _(S,b){let v={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")v.boundary=4,v.storage=4;else if(S.isVector2)v.boundary=8,v.storage=8;else if(S.isVector3||S.isColor)v.boundary=16,v.storage=12;else if(S.isVector4)v.boundary=16,v.storage=16;else if(S.isMatrix3)v.boundary=16,v.storage=48;else if(S.isMatrix4)v.boundary=16,v.storage=64;else if(S.isTexture)Zt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))v.boundary=16,v.storage=S.byteLength;else Zt("WebGLRenderer: Unsupported uniform value type.",S);if(b===!0)v.boundary=16,v.storage=Math.ceil(v.storage/16)*16;return v}function m(S){let b=S.target;b.removeEventListener("dispose",m),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let S in s)t.deleteBuffer(s[S]);s={},r={}}return{bind:o,update:a,dispose:p}}var Gb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ln=null;function Wb(){if(Ln===null)Ln=new po(Gb,16,16,Li,Pn),Ln.name="DFG_LUT",Ln.minFilter=ln,Ln.magFilter=ln,Ln.wrapS=Qr,Ln.wrapT=Qr,Ln.generateMipmaps=!1,Ln.needsUpdate=!0;return Ln}class yc{constructor(t={}){let{canvas:e=Lu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;let g=d,_=new Set([Ka,Ja,Za]),m=new Set([bn,ai,Vs,Ii,$a,Ya]),p=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},v=null,M=null,E=[],x=[],w=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Cn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1,C=null,P=null,D=null,L=null;this._outputColorSpace=Xs;let U=0,k=0,O=null,Z=-1,W=null,Y=new ve,at=new ve,lt=null,tt=new Ut(0),et=0,{width:ut,height:Tt}=e,dt=1,rt=null,St=null,zt=new ve(0,0,ut,Tt),Dt=new ve(0,0,ut,Tt),Yt=!1,N=new Ti,J=new mo,G=!1,j=!1,st=new ce,Et=new z,wt=new ve,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function kt(){return O===null?dt:1}let B=n;function de(A,H){return e.getContext(A,H)}let Jt,fe,_t,pe,qt,Qt,Ce,I,T,V,ht,ot,mt,yt,Q,it,bt,Wt,F,nt,ct,ft,At;try{let A={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${kh}`);if(e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Ht,!1),B===null){if(B=de("webgl2",A),B===null)if(de("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}It()}catch(A){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),$t("WebGLRenderer: "+A.message),A}function It(){if(Jt=new tx(B),Jt.init(),ct=new Fb(B,Jt),fe=new Wg(B,Jt,t,ct),_t=new Nb(B,Jt),fe.reversedDepthBuffer&&u)_t.buffers.depth.setReversed(!0);P=B.createFramebuffer(),D=B.createFramebuffer(),L=B.createFramebuffer(),pe=new ix(B),qt=new yb,Qt=new Ub(B,Jt,_t,qt,fe,ct,pe),Ce=new Qg(y),I=new n0(B),ft=new Hg(B,I),T=new ex(B,I,pe,ft),V=new rx(B,T,I,ft,pe),Wt=new sx(B,fe,Qt),Q=new Vg(qt),ht=new _b(y,Ce,Jt,fe,ft,Q),ot=new zb(y,qt),mt=new Mb,yt=new Rb(Jt),bt=new zg(y,Ce,_t,V,f,a),it=new Db(y,V,fe),At=new Hb(B,pe,fe,_t),F=new Gg(B,Jt,pe),nt=new nx(B,Jt,pe),pe.programs=ht.programs,y.capabilities=fe,y.extensions=Jt,y.properties=qt,y.renderLists=mt,y.shadowMap=it,y.state=_t,y.info=pe}if(g!==bn)w=new ax(g,e.width,e.height,o,i,s);let Nt=new Ld(y,B);this.xr=Nt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let A=Jt.get("WEBGL_lose_context");if(A)A.loseContext()},this.forceContextRestore=function(){let A=Jt.get("WEBGL_lose_context");if(A)A.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(A){if(A===void 0||A===dt)return;dt=A,this.setSize(ut,Tt,!1)},this.getSize=function(A){return A.set(ut,Tt)},this.setSize=function(A,H,K=!0){if(Nt.isPresenting){Zt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(ut=A,Tt=H,e.width=Math.floor(A*dt),e.height=Math.floor(H*dt),K===!0)e.style.width=A+"px",e.style.height=H+"px";if(w!==null)w.setSize(e.width,e.height);this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(ut*dt,Tt*dt).floor()},this.setDrawingBufferSize=function(A,H,K){if(ut=A,Tt=H,dt=K,e.width=Math.floor(A*K),e.height=Math.floor(H*K),w!==null)w.setSize(e.width,e.height);this.setViewport(0,0,A,H)},this.setEffects=function(A){if(g===bn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(zt)},this.setViewport=function(A,H,K,X){if(A.isVector4)zt.set(A.x,A.y,A.z,A.w);else zt.set(A,H,K,X);_t.viewport(Y.copy(zt).multiplyScalar(kt()).round())},this.getScissor=function(A){return A.copy(Dt)},this.setScissor=function(A,H,K,X){if(A.isVector4)Dt.set(A.x,A.y,A.z,A.w);else Dt.set(A,H,K,X);_t.scissor(at.copy(Dt).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(A){_t.setScissorTest(Yt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){St=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,K=!0){let X=0;if(A){let q=!1;if(O!==null){let vt=O.texture.format;q=_.has(vt)}if(q){let vt=O.texture.type,Ft=m.has(vt),Mt=bt.getClearColor(),Pt=bt.getClearAlpha(),{r:Vt,g:Kt,b:oe}=Mt;if(Ft)p[0]=Vt,p[1]=Kt,p[2]=oe,p[3]=Pt,B.clearBufferuiv(B.COLOR,0,p);else S[0]=Vt,S[1]=Kt,S[2]=oe,S[3]=Pt,B.clearBufferiv(B.COLOR,0,S)}else X|=B.COLOR_BUFFER_BIT}if(H)X|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(K)X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(X!==0)B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),C=A},this.dispose=function(){if(e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Ht,!1),w!==null)w.dispose();bt.dispose(),mt.dispose(),yt.dispose(),Qt.dispose(),qt.dispose(),Ce.dispose(),V.dispose(),T.dispose(),ft.dispose(),At.dispose(),ht.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",Yc),Nt.removeEventListener("sessionend",Zc),xi.stop()};function xt(A){A.preventDefault(),kl("WebGLRenderer: Context Lost."),R=!0}function te(){kl("WebGLRenderer: Context Restored."),R=!1;let A=pe.autoReset,H=it.enabled,K=it.autoUpdate,X=it.needsUpdate,q=it.type;It(),pe.autoReset=A,it.enabled=H,it.autoUpdate=K,it.needsUpdate=X,it.type=q}function Ht(A){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Rt(A){let H=A.target;H.removeEventListener("dispose",Rt),ie(H)}function ie(A){Te(A),qt.remove(A)}function Te(A){let H=qt.get(A).programs;if(H!==void 0){if(H.forEach(function(K){ht.releaseProgram(K)}),A.isShaderMaterial||A.isNodeMaterial)ht.releaseShaderCache(A)}}this.renderBufferDirect=function(A,H,K,X,q,vt){if(H===null)H=Gt;let Ft=q.isMesh&&q.matrixWorld.determinantAffine()<0,Mt=Hf(A,H,K,X,q);_t.setMaterial(X,Ft);let Pt=K.index,Vt=1;if(X.wireframe===!0){if(Pt=T.getWireframeAttribute(K),Pt===void 0)return;Vt=2}let Kt=K.drawRange,oe=K.attributes.position,Bt=Kt.start*Vt,se=(Kt.start+Kt.count)*Vt;if(vt!==null)Bt=Math.max(Bt,vt.start*Vt),se=Math.min(se,(vt.start+vt.count)*Vt);if(Pt!==null)Bt=Math.max(Bt,0),se=Math.min(se,Pt.count);else if(oe!==void 0&&oe!==null)Bt=Math.max(Bt,0),se=Math.min(se,oe.count);let we=se-Bt;if(we<0||we===1/0)return;ft.setup(q,X,Mt,K,Pt);let _e,ge=F;if(Pt!==null)_e=I.get(Pt),ge=nt,ge.setIndex(_e);if(q.isMesh)if(X.wireframe===!0)_t.setLineWidth(X.wireframeLinewidth*kt()),ge.setMode(B.LINES);else ge.setMode(B.TRIANGLES);else if(q.isLine){let He=X.linewidth;if(He===void 0)He=1;if(_t.setLineWidth(He*kt()),q.isLineSegments)ge.setMode(B.LINES);else if(q.isLineLoop)ge.setMode(B.LINE_LOOP);else ge.setMode(B.LINE_STRIP)}else if(q.isPoints)ge.setMode(B.POINTS);else if(q.isSprite)ge.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(!Jt.get("WEBGL_multi_draw")){let{_multiDrawStarts:He,_multiDrawCounts:Ot,_multiDrawCount:Ye}=q,ue=Pt?I.get(Pt).bytesPerElement:1,bi=qt.get(X).currentProgram.getUniforms();for(let Ge=0;Ge<Ye;Ge++)bi.setValue(B,"_gl_DrawID",Ge),ge.render(He[Ge]/ue,Ot[Ge])}else ge.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)ge.renderInstances(Bt,we,q.count);else if(K.isInstancedBufferGeometry){let He=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ot=Math.min(K.instanceCount,He);ge.renderInstances(Bt,we,Ot)}else ge.render(Bt,we)};function on(A,H,K,X){if(C!==null&&A.isNodeMaterial)C.setObject(X,A);if(G===!0)Q.setState(A,K,!1);if(A.transparent===!0&&A.side===Rn&&A.forceSinglePass===!1)A.side=je,A.needsUpdate=!0,ws(A,H,X),A.side=us,A.needsUpdate=!0,ws(A,H,X),A.side=Rn;else ws(A,H,X)}this.compile=function(A,H,K=null){if(K===null)K=A;if(C!==null)C.renderStart(A,H,K);if(M=yt.get(K),M.init(H),x.push(M),K.traverseVisible(function(q){if(q.isLight&&q.layers.test(H.layers)){if(M.pushLight(q),q.castShadow)M.pushShadow(q)}}),A!==K)A.traverseVisible(function(q){if(q.isLight&&q.layers.test(H.layers)){if(M.pushLight(q),q.castShadow)M.pushShadow(q)}});if(M.setupLights(),C!==null)C.updateLights(M.state.lightsArray);if(j=this.localClippingEnabled,G=Q.init(this.clippingPlanes,j),G===!0)Q.setGlobalState(this.clippingPlanes,H);if(C!==null)it.render(M.state.shadowsArray,K,H);let X=new Set;if(A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let vt=q.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){let Mt=vt[Ft];on(Mt,K,H,q),X.add(Mt)}else on(vt,K,H,q),X.add(vt)}),M=x.pop(),C!==null)C.renderEnd();return X},this.compileAsync=function(A,H,K=null){let X=this.compile(A,H,K);return new Promise((q)=>{function vt(){if(X.forEach(function(Ft){let Pt=qt.get(Ft).currentProgram;if(Pt===void 0||Pt.isReady())X.delete(Ft)}),X.size===0){q(A);return}setTimeout(vt,10)}if(Jt.get("KHR_parallel_shader_compile")!==null)vt();else setTimeout(vt,10)})};let na=null;function Bf(A){if(na)na(A)}function Yc(){xi.stop()}function Zc(){xi.start()}let xi=new md;if(xi.setAnimationLoop(Bf),typeof self<"u")xi.setContext(self);this.setAnimationLoop=function(A){na=A,Nt.setAnimationLoop(A),A===null?xi.stop():xi.start()},Nt.addEventListener("sessionstart",Yc),Nt.addEventListener("sessionend",Zc),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C!==null)C.renderStart(A,H);let K=Nt.enabled===!0&&Nt.isPresenting===!0,X=w!==null&&(O===null||K)&&w.begin(y,O);if(A.matrixWorldAutoUpdate===!0)A.updateMatrixWorld();if(H.parent===null&&H.matrixWorldAutoUpdate===!0)H.updateMatrixWorld();if(Nt.enabled===!0&&Nt.isPresenting===!0&&(w===null||w.isCompositing()===!1)){if(Nt.cameraAutoUpdate===!0)Nt.updateCamera(H);H=Nt.getCamera()}if(A.isScene===!0)A.onBeforeRender(y,A,H,O);if(M=yt.get(A,x.length),M.init(H),M.state.textureUnits=Qt.getTextureUnits(),x.push(M),st.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera)J.setFromArrayCamera(H);else N.setFromProjectionMatrix(st,Ol,H.reversedDepth);if(j=this.localClippingEnabled,G=Q.init(this.clippingPlanes,j),v=mt.get(A,E.length),v.init(),E.push(v),this.info.render.frame++,Nt.enabled===!0&&Nt.isPresenting===!0){let Ft=y.xr.getDepthSensingMesh();if(Ft!==null)ia(Ft,H,-1/0,y.sortObjects)}if(ia(A,H,0,y.sortObjects),v.finish(),C!==null)C.updateLights(M.state.lightsArray);if(y.sortObjects===!0)v.sort(rt,St);if(Lt=Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1,Lt)bt.addToRenderList(v,A);if(this.info.autoReset===!0)this.info.reset();if(G===!0)Q.beginShadows();let q=M.state.shadowsArray;if(it.render(q,A,H),G===!0)Q.endShadows();if((X&&w.hasRenderPass())===!1){let Ft=v.opaque,Mt=v.transmissive;if(M.setupLights(),H.isArrayCamera){let Pt=H.cameras;if(Mt.length>0)for(let Vt=0,Kt=Pt.length;Vt<Kt;Vt++){let oe=Pt[Vt];Kc(Ft,Mt,A,oe)}if(Lt)bt.render(A);for(let Vt=0,Kt=Pt.length;Vt<Kt;Vt++){let oe=Pt[Vt];Jc(v,A,oe,oe.viewport)}}else{if(Mt.length>0)Kc(Ft,Mt,A,H);if(Lt)bt.render(A);Jc(v,A,H)}}if(O!==null&&k===0)Qt.updateMultisampleRenderTarget(O),Qt.updateRenderTargetMipmap(O);if(X)w.end(y);if(A.isScene===!0)A.onAfterRender(y,A,H);if(ft.resetDefaultState(),Z=-1,W=null,x.pop(),x.length>0){if(M=x[x.length-1],Qt.setTextureUnits(M.state.textureUnits),G===!0)Q.setGlobalState(y.clippingPlanes,M.state.camera)}else M=null;if(E.pop(),E.length>0)v=E[E.length-1];else v=null;if(C!==null)C.renderEnd()};function ia(A,H,K,X){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD){if(A.autoUpdate===!0)A.update(H)}else if(A.isLight){if(M.pushLight(A),A.castShadow)M.pushShadow(A)}else if(A.isSprite){let Ft=H.isArrayCamera?J:N;if(!A.frustumCulled||A.intersectsFrustum(Ft)){if(X)wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(st);let Mt=V.update(A),Pt=A.material;if(Pt.visible)v.push(A,Mt,Pt,K,wt.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Ft=H.isArrayCamera?J:N;if(!A.frustumCulled||A.intersectsFrustum(Ft)){let Mt=V.update(A),Pt=A.material;if(X){if(A.boundingSphere!==void 0){if(A.boundingSphere===null)A.computeBoundingSphere();wt.copy(A.boundingSphere.center)}else{if(Mt.boundingSphere===null)Mt.computeBoundingSphere();wt.copy(Mt.boundingSphere.center)}wt.applyMatrix4(A.matrixWorld).applyMatrix4(st)}if(Array.isArray(Pt)){let Vt=Mt.groups;for(let Kt=0,oe=Vt.length;Kt<oe;Kt++){let Bt=Vt[Kt],se=Pt[Bt.materialIndex];if(se&&se.visible)v.push(A,Mt,se,K,wt.z,Bt,H)}}else if(Pt.visible)v.push(A,Mt,Pt,K,wt.z,null,H)}}}let vt=A.children;for(let Ft=0,Mt=vt.length;Ft<Mt;Ft++)ia(vt[Ft],H,K,X)}function Jc(A,H,K,X){let{opaque:q,transmissive:vt,transparent:Ft}=A;if(M.setupLightsView(K),G===!0)Q.setGlobalState(y.clippingPlanes,K);if(X)_t.viewport(Y.copy(X));if(q.length>0)yr(q,H,K);if(vt.length>0)yr(vt,H,K);if(Ft.length>0)yr(Ft,H,K);_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Kc(A,H,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Bt=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new cn(1,1,{generateMipmaps:!0,type:Bt?Pn:bn,minFilter:fs,samples:Math.max(4,fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let vt=M.state.transmissionRenderTarget[X.id],Ft=X.viewport||Y;vt.setSize(Ft.z*y.transmissionResolutionScale,Ft.w*y.transmissionResolutionScale);let Mt=y.getRenderTarget(),Pt=y.getActiveCubeFace(),Vt=y.getActiveMipmapLevel();if(y.setRenderTarget(vt),y.getClearColor(tt),et=y.getClearAlpha(),et<1)y.setClearColor(16777215,.5);if(y.clear(),Lt)bt.render(K);let Kt=y.toneMapping;y.toneMapping=Cn;let oe=X.viewport;if(X.viewport!==void 0)X.viewport=void 0;if(M.setupLightsView(X),G===!0)Q.setGlobalState(y.clippingPlanes,X);if(yr(A,K,X),Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let se=0,we=H.length;se<we;se++){let _e=H[se],{object:ge,geometry:He,material:Ot,group:Ye}=_e;if(Ot.side===Rn&&ge.layers.test(X.layers)){let ue=Ot.side;Ot.side=je,Ot.needsUpdate=!0,jc(ge,K,X,He,Ot,Ye),Ot.side=ue,Ot.needsUpdate=!0,Bt=!0}}if(Bt===!0)Qt.updateMultisampleRenderTarget(vt),Qt.updateRenderTargetMipmap(vt)}if(y.setRenderTarget(Mt,Pt,Vt),y.setClearColor(tt,et),oe!==void 0)X.viewport=oe;y.toneMapping=Kt}function yr(A,H,K){let X=H.isScene===!0?H.overrideMaterial:null;for(let q=0,vt=A.length;q<vt;q++){let Ft=A[q],{object:Mt,geometry:Pt,group:Vt}=Ft,Kt=Ft.material;if(Kt.allowOverride===!0&&X!==null)Kt=X;if(Mt.layers.test(K.layers))jc(Mt,H,K,Pt,Kt,Vt)}}function jc(A,H,K,X,q,vt){if(C!==null&&q.isNodeMaterial)C.setObject(A,q);if(A.onBeforeRender(y,H,K,X,q,vt),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(y,H,K,X,A,vt),q.transparent===!0&&q.side===Rn&&q.forceSinglePass===!1)q.side=je,q.needsUpdate=!0,y.renderBufferDirect(K,H,X,q,A,vt),q.side=us,q.needsUpdate=!0,y.renderBufferDirect(K,H,X,q,A,vt),q.side=Rn;else y.renderBufferDirect(K,H,X,q,A,vt);A.onAfterRender(y,H,K,X,q,vt)}function Qc(A){let H=0;for(let K of A)if(K.texture!==null)H++;return H}function ws(A,H,K){if(H.isScene!==!0)H=Gt;let X=qt.get(A),q=M.state.lights,vt=M.state.shadowsArray,Ft=q.state.version,Mt=ht.getParameters(A,q.state,vt,H,K,M.state.lightProbeGridArray),Pt=ht.getProgramCacheKey(Mt),Vt=X.programs;X.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,X.fog=H.fog;let Kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;if(X.envMap=Ce.get(A.envMap||X.environment,Kt),X.envMapRotation=X.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Vt===void 0)A.addEventListener("dispose",Rt),Vt=new Map,X.programs=Vt,X.programVariants=new Map;let oe=Vt.get(Pt);if(oe!==void 0){if(X.currentProgram===oe&&X.lightsStateVersion===Ft)return eh(A,Mt),oe}else{if(Mt.uniforms=ht.getUniforms(A),C!==null&&A.isNodeMaterial)C.build(A,K,Mt);A.onBeforeCompile(Mt,y),oe=ht.acquireProgram(Mt,Pt),Vt.set(Pt,oe),X.uniforms=Mt.uniforms}let Bt=X.uniforms;if(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)Bt.clippingPlanes=Q.uniform;if(eh(A,Mt),X.needsLights=Wf(A),X.lightsStateVersion=Ft,X.needsLights)Bt.ambientLightColor.value=q.state.ambient,Bt.sunLights.value=q.state.sun,Bt.sunLightShadows.value=q.state.sunShadow,Bt.directionalLights.value=q.state.directional,Bt.directionalLightShadows.value=q.state.directionalShadow,Bt.spotLights.value=q.state.spot,Bt.spotLightShadows.value=q.state.spotShadow,Bt.rectAreaLights.value=q.state.rectArea,Bt.ltc_1.value=q.state.rectAreaLTC1,Bt.ltc_2.value=q.state.rectAreaLTC2,Bt.pointLights.value=q.state.point,Bt.pointLightShadows.value=q.state.pointShadow,Bt.hemisphereLights.value=q.state.hemi,Bt.sunShadowMatrix.value=q.state.sunShadowMatrix,Bt.sunShadowCascade.value=q.state.sunShadowCascade,Bt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Bt.spotLightMatrix.value=q.state.spotLightMatrix,Bt.spotLightMap.value=q.state.spotLightMap,Bt.pointShadowMatrix.value=q.state.pointShadowMatrix;return X.numLightProbeGrids=Qc(M.state.lightProbeGridArray),X.currentProgram=oe,X.uniformsList=null,oe}function zf(A,H,K,X,q){let vt=qt.get(A),Ft=vt.currentProgram.id+","+X+","+q,Mt=vt.programVariants.get(Ft);if(Mt===void 0)Mt=ws(A,H,K),vt.programVariants.set(Ft,Mt);else vt.currentProgram=Mt,vt.uniformsList=null,vt.outputColorSpace=X,vt.toneMapping=q;return Mt}function th(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=ar.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function eh(A,H){let K=qt.get(A);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function Hf(A,H,K,X,q){if(H.isScene!==!0)H=Gt;Qt.resetTextureUnits();let vt=H.fog,Ft=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?H.environment:null,Mt=O===null?y.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:ae.workingColorSpace,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Vt=Ce.get(X.envMap||Ft,Pt),Kt=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,oe=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Bt=!!K.morphAttributes.position,se=!!K.morphAttributes.normal,we=!!K.morphAttributes.color,_e=Cn;if(X.toneMapped){if(O===null||O.isXRRenderTarget===!0)_e=y.toneMapping}let ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,He=ge!==void 0?ge.length:0,Ot=qt.get(X),Ye=M.state.lights;if(G===!0){if(j===!0||A!==W){let ye=A===W&&X.id===Z;Q.setState(X,A,ye)}}let ue=!1,bi=!1;if(X.version===Ot.__version){if(Ot.needsLights&&Ot.lightsStateVersion!==Ye.state.version)ue=!0;else if(q.isBatchedMesh&&Ot.batching===!1)ue=!0;else if(!q.isBatchedMesh&&Ot.batching===!0)ue=!0;else if(q.isBatchedMesh&&Ot.batchingColor===!0&&q._colorsTexture===null)ue=!0;else if(q.isBatchedMesh&&Ot.batchingColor===!1&&q._colorsTexture!==null)ue=!0;else if(q.isInstancedMesh&&Ot.instancing===!1)ue=!0;else if(!q.isInstancedMesh&&Ot.instancing===!0)ue=!0;else if(q.isSkinnedMesh&&Ot.skinning===!1)ue=!0;else if(!q.isSkinnedMesh&&Ot.skinning===!0)ue=!0;else if(q.isInstancedMesh&&Ot.instancingColor===!0&&q.instanceColor===null)ue=!0;else if(q.isInstancedMesh&&Ot.instancingColor===!1&&q.instanceColor!==null)ue=!0;else if(q.isInstancedMesh&&Ot.instancingMorph===!0&&q.morphTexture===null)ue=!0;else if(q.isInstancedMesh&&Ot.instancingMorph===!1&&q.morphTexture!==null)ue=!0;else if(Ot.envMap!==Vt)ue=!0;else if(X.fog===!0&&Ot.fog!==vt)ue=!0;else if(Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==Q.numPlanes||Ot.numIntersection!==Q.numIntersection))ue=!0;else if(Ot.vertexAlphas!==Kt)ue=!0;else if(Ot.vertexTangents!==oe)ue=!0;else if(Ot.morphTargets!==Bt)ue=!0;else if(Ot.morphNormals!==se)ue=!0;else if(Ot.morphColors!==we)ue=!0;else if(Ot.morphTargetsCount!==He)ue=!0;else if(Ot.numLightProbeGrids!==Qc(M.state.lightProbeGridArray))ue=!0;else if(Ot.outputColorSpace!==Mt||Ot.toneMapping!==_e)bi=!0}else ue=!0,Ot.__version=X.version;let Ge=Ot.currentProgram;if(ue===!0||bi===!0){if(Ge=bi===!0?zf(X,H,q,Mt,_e):ws(X,H,q),C&&X.isNodeMaterial)C.onUpdateProgram(X,Ge,Ot)}let vr=!1,ti=!1,_i=!1,le=Ge.getUniforms(),Ne=Ot.uniforms;if(_t.useProgram(Ge.program))vr=!0,ti=!0,_i=!0;if(X.id!==Z)Z=X.id,ti=!0;if(vr||W!==A){if(_t.buffers.depth.getReversed()&&A.reversedDepth!==!0)A._reversedDepth=!0,A.updateProjectionMatrix();le.setValue(B,"projectionMatrix",A.projectionMatrix),le.setValue(B,"viewMatrix",A.matrixWorldInverse);let Ie=le.map.cameraPosition;if(Ie!==void 0)Ie.setValue(B,Et.setFromMatrixPosition(A.matrixWorld));if(fe.logarithmicDepthBuffer)le.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2));if(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)le.setValue(B,"isOrthographic",A.isOrthographicCamera===!0);if(W!==A)W=A,ti=!0,_i=!0}if(Ot.needsLights){if(Ye.state.sunShadowMap.length>0)le.setValue(B,"sunShadowMap",Ye.state.sunShadowMap,Qt);if(Ye.state.directionalShadowMap.length>0)le.setValue(B,"directionalShadowMap",Ye.state.directionalShadowMap,Qt);if(Ye.state.spotShadowMap.length>0)le.setValue(B,"spotShadowMap",Ye.state.spotShadowMap,Qt);if(Ye.state.pointShadowMap.length>0)le.setValue(B,"pointShadowMap",Ye.state.pointShadowMap,Qt)}if(q.isSkinnedMesh){le.setOptional(B,q,"bindMatrix"),le.setOptional(B,q,"bindMatrixInverse");let ye=q.skeleton;if(ye){if(ye.boneTexture===null)ye.computeBoneTexture();le.setValue(B,"boneTexture",ye.boneTexture,Qt)}}if(q.isBatchedMesh){if(le.setOptional(B,q,"batchingTexture"),le.setValue(B,"batchingTexture",q._matricesTexture,Qt),le.setOptional(B,q,"batchingIdTexture"),le.setValue(B,"batchingIdTexture",q._indirectTexture,Qt),le.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null)le.setValue(B,"batchingColorTexture",q._colorsTexture,Qt)}let fn=K.morphAttributes;if(fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)Wt.update(q,K,Ge);if(ti||Ot.receiveShadow!==q.receiveShadow)Ot.receiveShadow=q.receiveShadow,le.setValue(B,"receiveShadow",q.receiveShadow);if((X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&H.environment!==null)Ne.envMapIntensity.value=H.environmentIntensity;if(Ne.dfgLUT!==void 0)Ne.dfgLUT.value=Wb();if(ti){if(le.setValue(B,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights)Gf(Ne,_i);if(vt&&X.fog===!0)ot.refreshFogUniforms(Ne,vt);if(ot.refreshMaterialUniforms(Ne,X,dt,Tt,M.state.transmissionRenderTarget[A.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let ye=b,Ie=0;for(let Mn of M.state.lightProbeGridArray){if(Mn.texture===null)continue;ye.textures[Ie]=Mn.texture,ye.min[Ie]=Mn.boundingBox.min,ye.max[Ie]=Mn.boundingBox.max,ye.resolution[Ie]=Mn.resolution,ye.intensity[Ie]=Mn.intensity,Ie++}for(let Mn in ye)ye[Mn].length=Ie;Ne.probesSH.value=ye.textures,Ne.probesMin.value=ye.min,Ne.probesMax.value=ye.max,Ne.probesResolution.value=ye.resolution,Ne.probesIntensity.value=ye.intensity}ar.upload(B,th(Ot),Ne,Qt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0)ar.upload(B,th(Ot),Ne,Qt),X.uniformsNeedUpdate=!1;if(X.isSpriteMaterial)le.setValue(B,"center",q.center);if(le.setValue(B,"modelViewMatrix",q.modelViewMatrix),le.setValue(B,"normalMatrix",q.normalMatrix),le.setValue(B,"modelMatrix",q.matrixWorld),X.uniformsGroups!==void 0){let ye=X.uniformsGroups;for(let Ie=0,Mn=ye.length;Ie<Mn;Ie++){let ih=ye[Ie];At.update(ih,Ge),At.bind(ih,Ge)}}return Ge}function Gf(A,H){A.ambientLightColor.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Wf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,H,K){let X=qt.get(A);if(X.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1)X.__useRenderToTexture=!1;qt.get(A.texture).__webglTexture=H,qt.get(A.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let K=qt.get(A);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,K=0){O=A,U=H,k=K;let X=null,q=!1,vt=!1;if(A){let Mt=qt.get(A);if(Mt.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(B.FRAMEBUFFER,Mt.__webglFramebuffer),Y.copy(A.viewport),at.copy(A.scissor),lt=A.scissorTest,_t.viewport(Y),_t.scissor(at),_t.setScissorTest(lt),Z=-1;return}else if(Mt.__webglFramebuffer===void 0)Qt.setupRenderTarget(A);else if(Mt.__hasExternalTextures)Qt.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(Mt.__boundDepthTexture!==Kt){if(Kt!==null&&qt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(A)}}let Pt=A.texture;if(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)vt=!0;let Vt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget){if(Array.isArray(Vt[H]))X=Vt[H][K];else X=Vt[H];q=!0}else if(A.samples>0&&Qt.useMultisampledRTT(A)===!1)X=qt.get(A).__webglMultisampledFramebuffer;else if(Array.isArray(Vt))X=Vt[K];else X=Vt;Y.copy(A.viewport),at.copy(A.scissor),lt=A.scissorTest}else Y.copy(zt).multiplyScalar(dt).round(),at.copy(Dt).multiplyScalar(dt).round(),lt=Yt;if(K!==0)X=P;if(_t.bindFramebuffer(B.FRAMEBUFFER,X))_t.drawBuffers(A,X);if(_t.viewport(Y),_t.scissor(at),_t.setScissorTest(lt),q){let Mt=qt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+H,Mt.__webglTexture,K)}else if(vt){let Mt=H;for(let Pt=0;Pt<A.textures.length;Pt++){let Vt=qt.get(A.textures[Pt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Pt,Vt.__webglTexture,K,Mt)}}else if(A!==null&&K!==0){let Mt=qt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mt.__webglTexture,K)}Z=-1};function nh(A){let H=qt.get(A);if(H.__readFormat!==A.format||H.__readType!==A.type)H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=fe.textureFormatReadable(A.format),H.__typeReadable=fe.textureTypeReadable(A.type);return H}if(this.readRenderTargetPixels=function(A,H,K,X,q,vt,Ft,Mt=0){if(!(A&&A.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0)Pt=Pt[Ft];if(Array.isArray(Pt))Pt=Pt[0];if(Pt){let Vt=_t.getBoundFramebuffer(B.READ_FRAMEBUFFER);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);try{let Kt=A.textures[Mt],{format:oe,type:Bt}=Kt;if(A.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let se=nh(Kt);if(se.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(se.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(H>=0&&H<=A.width-X&&(K>=0&&K<=A.height-q))B.readPixels(H,K,X,q,ct.convert(oe),ct.convert(Bt),vt)}finally{_t.bindFramebuffer(B.READ_FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(A,H,K,X,q,vt,Ft,Mt=0){if(!(A&&A.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0)Pt=Pt[Ft];if(Array.isArray(Pt))Pt=Pt[0];if(Pt)if(H>=0&&H<=A.width-X&&(K>=0&&K<=A.height-q)){let Vt=_t.getBoundFramebuffer(B.READ_FRAMEBUFFER);_t.bindFramebuffer(B.READ_FRAMEBUFFER,Pt);let Kt=A.textures[Mt],{format:oe,type:Bt}=Kt;if(A.textures.length>1)B.readBuffer(B.COLOR_ATTACHMENT0+Mt);let se=nh(Kt);if(se.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(se.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let we=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(H,K,X,q,ct.convert(oe),ct.convert(Bt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),_t.bindFramebuffer(B.READ_FRAMEBUFFER,Vt);let _e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Nu(B,_e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,we),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(we),B.deleteSync(_e),vt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,K=0){let X=Math.pow(2,-K),q=Math.floor(A.image.width*X),vt=Math.floor(A.image.height*X),Ft=H!==null?H.x:0,Mt=H!==null?H.y:0;Qt.setTexture2D(A,0),_t.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Ft,Mt,q,vt),_t.unbindTexture()},this.copyTextureToTexture=function(A,H,K=null,X=null,q=0,vt=0){let Ft,Mt,Pt,Vt,Kt,oe,Bt,se,we,_e=A.isCompressedTexture?A.mipmaps[vt]:A.image;if(K!==null)Ft=K.max.x-K.min.x,Mt=K.max.y-K.min.y,Pt=K.isBox3?K.max.z-K.min.z:1,Vt=K.min.x,Kt=K.min.y,oe=K.isBox3?K.min.z:0;else{let le=Math.pow(2,-q);if(Ft=Math.floor(A.width*le),Mt=Math.floor(A.height*le),A.isDataArrayTexture)Pt=_e.depth;else if(A.isData3DTexture)Pt=Math.floor(_e.depth*le);else Pt=1;Vt=0,Kt=0,oe=0}if(X!==null)Bt=X.x,se=X.y,we=X.z;else Bt=0,se=0,we=0;let ge=ct.convert(H.format),He=ct.convert(H.type),Ot;if(H.isData3DTexture)Qt.setTexture3D(H,0),Ot=B.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)Qt.setTexture2DArray(H,0),Ot=B.TEXTURE_2D_ARRAY;else Qt.setTexture2D(H,0),Ot=B.TEXTURE_2D;_t.activeTexture(B.TEXTURE0),_t.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,H.flipY),_t.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_t.pixelStorei(B.UNPACK_ALIGNMENT,H.unpackAlignment);let Ye=_t.getParameter(B.UNPACK_ROW_LENGTH),ue=_t.getParameter(B.UNPACK_IMAGE_HEIGHT),bi=_t.getParameter(B.UNPACK_SKIP_PIXELS),Ge=_t.getParameter(B.UNPACK_SKIP_ROWS),vr=_t.getParameter(B.UNPACK_SKIP_IMAGES);_t.pixelStorei(B.UNPACK_ROW_LENGTH,_e.width),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_e.height),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,Vt),_t.pixelStorei(B.UNPACK_SKIP_ROWS,Kt),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,oe);let ti=A.isDataArrayTexture||A.isData3DTexture,_i=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let le=qt.get(A),Ne=qt.get(H),fn=qt.get(le.__renderTarget),ye=qt.get(Ne.__renderTarget);_t.bindFramebuffer(B.READ_FRAMEBUFFER,fn.__webglFramebuffer),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ie=0;Ie<Pt;Ie++){if(ti)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,q,oe+Ie),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qt.get(H).__webglTexture,vt,we+Ie);B.blitFramebuffer(Vt,Kt,Vt+Ft,Kt+Mt,Bt,se,Bt+Ft,se+Mt,B.DEPTH_BUFFER_BIT,B.NEAREST)}_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||qt.has(A)){let le=qt.get(A),Ne=qt.get(H);_t.bindFramebuffer(B.READ_FRAMEBUFFER,D),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let fn=0;fn<Pt;fn++){if(ti)B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,le.__webglTexture,q,oe+fn);else B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,le.__webglTexture,q);if(_i)B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.__webglTexture,vt,we+fn);else B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ne.__webglTexture,vt);if(q!==0)B.blitFramebuffer(Vt,Kt,Vt+Ft,Kt+Mt,Bt,se,Bt+Ft,se+Mt,B.COLOR_BUFFER_BIT,B.NEAREST);else if(_i)B.copyTexSubImage3D(Ot,vt,Bt,se,we+fn,Vt,Kt,Ft,Mt);else B.copyTexSubImage2D(Ot,vt,Bt,se,Vt,Kt,Ft,Mt)}_t.bindFramebuffer(B.READ_FRAMEBUFFER,null),_t.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(_i)if(A.isDataTexture||A.isData3DTexture)B.texSubImage3D(Ot,vt,Bt,se,we,Ft,Mt,Pt,ge,He,_e.data);else if(H.isCompressedArrayTexture)B.compressedTexSubImage3D(Ot,vt,Bt,se,we,_e.width,_e.height,Pt,ge,_e.data);else B.texSubImage3D(Ot,vt,Bt,se,we,Ft,Mt,Pt,ge,He,_e);else if(A.isDataTexture)B.texSubImage2D(B.TEXTURE_2D,vt,Bt,se,Ft,Mt,ge,He,_e.data);else if(A.isCompressedTexture)B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Bt,se,_e.width,_e.height,ge,_e.data);else B.texSubImage2D(B.TEXTURE_2D,vt,Bt,se,Ft,Mt,ge,He,_e);if(_t.pixelStorei(B.UNPACK_ROW_LENGTH,Ye),_t.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ue),_t.pixelStorei(B.UNPACK_SKIP_PIXELS,bi),_t.pixelStorei(B.UNPACK_SKIP_ROWS,Ge),_t.pixelStorei(B.UNPACK_SKIP_IMAGES,vr),vt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0)B.generateMipmap(Ot);_t.unbindTexture()},this.initRenderTarget=function(A){if(qt.get(A).__webglFramebuffer===void 0)Qt.setupRenderTarget(A)},this.initTexture=function(A){if(A.isCubeTexture)Qt.setTextureCube(A,0);else if(A.isData3DTexture)Qt.setTexture3D(A,0);else if(A.isDataArrayTexture||A.isCompressedArrayTexture)Qt.setTexture2DArray(A,0);else Qt.setTexture2D(A,0);_t.unbindTexture()},this.resetState=function(){U=0,k=0,O=null,_t.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ol}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}function Ud(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return{n:new DataView(e.buffer,e.byteOffset).getUint32(0),d:e.subarray(4)}}var Nd=(t)=>typeof t==="object"&&t!==null;function vc(t,e){if(e===void 0)return t;if(!Nd(e)||Array.isArray(e)||!Nd(t))return e;let n=Array.isArray(t)?[...t]:{...t};for(let[i,s]of Object.entries(e))if(s===null)delete n[i];else n[i]=vc(n[i],s);return n}class ko{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(t){this.tickMs=t}push(t,e,n){if(this.queue.push({n:t,s:e}),this.late.push(n-t*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(t,e){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,e(this.b.s,this.b.n)},i=t-this.base-this.delay,s=Math.max(0,t-this.before);if(this.before=t,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,o=this.b,a=(o.n+.15)*this.tickMs;if(this.head>a)this.head=a;return o.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(o.n-r.n)):1}}var Fd=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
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
`;var Mc=()=>window.howFull,dn=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],Sc=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],Od=["","leicht","mittel","schwer"],he=(t)=>t.replace(/[&<>"']/g,(e)=>`&#${e.charCodeAt(0)};`),di={get:(t)=>{try{return localStorage.getItem(t)}catch{return null}},set:(t,e)=>{try{localStorage.setItem(t,e)}catch{}}},kd=(t,e)=>Array.from({length:t},()=>e[Math.floor(Math.random()*e.length)]).join(""),Nn=(t)=>{try{navigator.vibrate?.(t)}catch{}},Je=null,Bo=null,lr=di.get("kit-mute")==="1";function wc(){if(!Je)try{Je=new AudioContext}catch{return}if(Je.state==="suspended")Je.resume()}function Ue(t,e,n,i,s=.2,r=0){if(!Je||lr||Je.state!=="running")return;let o=Je.currentTime+r,a=Je.createGain();if(a.gain.setValueAtTime(s,o),a.gain.exponentialRampToValueAtTime(.001,o+i),a.connect(Je.destination),t==="noise"){if(!Bo){Bo=Je.createBuffer(1,Je.sampleRate,Je.sampleRate);let h=Bo.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=Je.createBufferSource(),c=Je.createBiquadFilter();l.buffer=Bo,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,o),c.frequency.exponentialRampToValueAtTime(n,o+i),l.connect(c).connect(a),l.start(o),l.stop(o+i)}else{let l=Je.createOscillator();l.type=t,l.frequency.setValueAtTime(e,o),l.frequency.exponentialRampToValueAtTime(n,o+i),l.connect(a),l.start(o),l.stop(o+i)}}function Bd(t){let e=document.createElement("style");e.textContent=Fd,document.head.prepend(e),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(N)=>document.querySelector(N),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),o=n("#pads"),a=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??di.get("kit-pid")??kd(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))di.set("kit-pid",d);let f=u?"tv"+kd(10,"abcdefghijkmnpqrstuvwxyz"):d,g=(h.get("name")??di.get("kit-name")??"").slice(0,14),_=null,m=null,p=null,S=null,b=new ko(50),v="",M=!1,E=0,x=(N)=>{if(_?.readyState===1)_.send(JSON.stringify(N))};function w(){_=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${t.id}?${new URLSearchParams({pid:f,name:g,...u?{watch:"1"}:{}})}`),_.binaryType="arraybuffer",_.onopen=()=>{n("#net").hidden=!0},_.onmessage=(N)=>{let J=typeof N.data==="string",G=J?JSON.parse(N.data):{t:"d",...Ud(N.data)};if(G.t==="lobby"){let j=m?.running;if(m=G,!m.running){if(p=S=null,j)c.close()}Z()}else if(G.t==="start")p=S=null,E=0,b=new ko(G.ms),M=!1,t.view.start(G,m),Z();else if(G.t==="s"||G.t==="d"&&S){let j=performance.now(),st=S=G.t==="s"?G.s:J?vc(S,G.d):t.patch(S,G.d);if(E=G.n,m&&m.you<0&&E%3===0)x({t:"got",got:E});if(b.push(G.n,st,j),R.got(j,J?N.data.length:N.data.byteLength),t.view.fresh?.(G.n,st,j),b.waiting>40)b.advance(j,y)}else if(G.t==="pong")R.pong(performance.now()-G.at)},_.onclose=()=>{n("#net").hidden=!1,setTimeout(w,1e3)}}function y(N,J){if(p=N,t.view.snap(N,m,J),N.over!==M)M=N.over,setTimeout(Z,1200);if(t.view.buttons&&t.right==="buttons")et(t.view.buttons(N))}let R={on:di.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(N,J,G){if(N.push(J),N.length>G)N.shift()},got(N,J){if(this.last)this.keep(this.gaps,N-this.last,200),this.keep(this.sizes,J,200);this.last=N},pong(N){this.keep(this.pings,N,10)},frame(N,J){if(!this.on)return;if(this.keep(this.frames,J,120),N-this.asked>1e3)this.asked=N,x({t:"ping",at:performance.now()});if(N-this.shown<500||!this.frames.length)return;this.shown=N;let G=(st)=>st.reduce((Et,wt)=>Et+wt,0),j=(st)=>Math.round([...st].sort((Et,wt)=>Et-wt)[st.length>>1]??0);n("#meter").textContent=`Ping ${j(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(b.delay)} ms · ${Math.round(G(this.sizes)/Math.max(1,G(this.gaps)))} KB/s · ${Math.round(1e3/(G(this.frames)/this.frames.length))} Bilder/s`}};function C(){let N=new URL(location.href);if(g)N.searchParams.set("name",g),di.set("kit-name",g);history.replaceState(null,"",N),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((J)=>J.json()).then((J)=>{let G=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(v=`${location.protocol}//${G&&J.advertisedHost?J.advertisedHost:location.host}/join`,m)Z()}).catch(()=>{}),w()}let P=(N)=>`<span class="dot" style="background:${N}"></span>`;function D(){r.innerHTML=`<section class="card door"><h1>${he(t.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${he(g)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let L=()=>{g=(n("#name")?.value??g).trim().slice(0,14)};function U(N,J){let G=N.seats[J],j=J===N.you,st=(G.team+1)%N.sides;return`<li class="${j?"me":""} ${G.on?"":"off"}">${j?`<button class="dot" style="background:${dn[G.color]}" data-do="color" aria-label="Andere Farbe"></button>`:P(dn[G.color])}
      <span class="who">${he(G.name)}</span>
      ${G.bot?N.boss?`<button data-do="bot" data-i="${J}" aria-label="Stärke ändern">${Od[G.bot]}</button>`:`<small>${Od[G.bot]}</small>`:""}
      ${N.teams&&!j&&N.boss?`<button data-do="move" data-i="${J}" aria-label="In ${Sc[st].name} verschieben">⇄</button>`:""}
      ${N.boss&&!j?`<button data-do="kick" data-i="${J}" aria-label="${he(G.name)} entfernen">×</button>`:""}</li>`}let k="";function O(N){let J=N.seats[N.you],G=N.seats.length>=N.max,j=N.seats.find((Lt)=>!Lt.bot&&Lt.on),st=(Lt)=>N.boss&&!G?`<button class="add" data-do="bot+" data-team="${Lt}">+ Computer</button>`:"",Et=(Lt)=>N.seats.map((kt,B)=>!N.teams||kt.team===Lt?U(N,B):"").join("");if(!k&&v&&"qrcode"in window){let Lt=window.qrcode(0,"M");Lt.addData(v),Lt.make(),k=Lt.createSvgTag({cellSize:4,margin:2,scalable:!0})}let wt=r.scrollTop,Gt=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${he(t.title)}</h1></header>
      <div class="cols">
        <div class="seats">${N.teams?`<div class="teams">${Array.from({length:N.sides},(Lt,kt)=>`<div class="team" style="--team:${Sc[kt].color}"><h2>${Sc[kt].name}</h2><ul>${Et(kt)}</ul>${J&&J.team!==kt?`<button class="add mine" data-do="team" data-team="${kt}">Hierher wechseln</button>`:""}${st(kt)}</div>`).join("")}</div>`:`<h2>Mit dabei (${N.seats.length} von ${N.max})</h2><ul>${Et(0)}</ul>${st(0)}`}
          ${J?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${N.options.map((Lt)=>`<fieldset${N.boss?"":" disabled"}><legend>${he(Lt.label)}</legend><div class="pick${t.preview?.(Lt.key,Lt.values[0].v)?" maps":""}">${Lt.values.map((kt)=>`<button data-do="set" data-key="${Lt.key}" data-v="${kt.v}" aria-pressed="${N.settings[Lt.key]===kt.v}"><span class="pre"></span>${he(kt.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${k&&(u||N.boss)?`<div class="qr">${k}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${N.error?`<p class="err">${he(N.error)}</p>`:""}${N.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${j?`${he(j.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${Gt?" open":""}><summary>So wird gespielt</summary><ul>${t.how.map((Lt)=>`<li>${Lt}</li>`).join("")}</ul></details></section>`;for(let Lt of r.querySelectorAll("[data-do=set]")){let kt=t.preview?.(Lt.dataset.key,Lt.dataset.v);if(kt)Lt.querySelector(".pre").append(kt)}r.scrollTop=wt}function Z(){let N=m;if(!N)return;let J=N.running&&!(p?.over&&M);if(o.hidden=!J||u||N.you<0,n("#menuBtn").hidden=!N.running,document.body.classList.toggle("playing",N.running),!N.running)return O(N);if(J||!p){r.innerHTML=N.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let G=t.view.result(p,N);if(!G)return;r.innerHTML=`<section class="card result"><h1>${he(G.title)}</h1><p>${he(G.text)}</p><ol>${G.rows.map((j)=>`<li>${P(j.color)}<span class="who">${he(j.name)}</span><b>${he(j.value)}</b></li>`).join("")}</ol>
      ${N.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function W(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${lr?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${R.on?"ausblenden":"einblenden"}</button>
      ${t.option?`<button data-do="option">${he(t.option.label())}</button>`:""}
      ${document.fullscreenEnabled||Mc()?'<button data-do="full">Vollbild</button>':""}
      ${m?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(N)=>{wc();let J=N.target.closest("[data-do],#menuBtn");if(!J)return;let G=J.dataset,j=Number(G.i),st=Number(G.team);if(J.id==="menuBtn")return W();if(G.do==="join")return L(),C();if(G.do==="mute")return lr=!lr,di.set("kit-mute",lr?"1":"0"),Y();if(G.do==="option")return t.option?.next(),Y();if(G.do==="meter")return R.on=!R.on,di.set("kit-meter",R.on?"1":"0"),n("#meter").hidden=!R.on,c.close();if(G.do==="full"){if(Mc())return c.close(),Mc()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(G.do==="close")return c.close();if(G.do==="lobby")c.close();if(G.do==="set")return x({t:"set",key:G.key,v:G.v});x({t:G.do,i:j,team:st})});let Y=()=>{c.close(),W()},at={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},lt=new Set;function tt(N,J){let G=-1,j=0,st=0,Et=N.querySelector("i"),wt=N.querySelector("b"),Gt=(kt,B)=>{let de=N.getBoundingClientRect();Et.style.translate=`${j-de.left}px ${st-de.top}px`,wt.style.translate=`${kt-de.left}px ${B-de.top}px`};N.addEventListener("pointerdown",(kt)=>{if(wc(),G>=0)return;G=kt.pointerId;try{N.setPointerCapture(G)}catch{}j=kt.clientX,st=kt.clientY,N.classList.add("on"),Gt(j,st),J(0,0,!0)}),N.addEventListener("pointermove",(kt)=>{if(kt.pointerId!==G)return;let B=kt.clientX-j,de=kt.clientY-st,Jt=Math.hypot(B,de),fe=46;if(Jt>fe)j+=B*(1-fe/Jt),st+=de*(1-fe/Jt),B*=fe/Jt,de*=fe/Jt;Gt(kt.clientX,kt.clientY),J(B/fe,de/fe,!0)});let Lt=(kt)=>{if(kt.pointerId!==G)return;G=-1,N.classList.remove("on"),Et.style.translate=wt.style.translate="",J(0,0,!1)};N.addEventListener("pointerup",Lt),N.addEventListener("pointercancel",Lt)}if(tt(a,(N,J)=>{at.x=N,at.y=J}),t.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",tt(l,(N,J,G)=>{at.ax=N,at.ay=J,at.aiming=G});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[N,J]of[["#ba","aEdge"],["#bb","bEdge"]])n(N).addEventListener("pointerdown",(G)=>{G.preventDefault(),wc(),at[J]=!0,Nn(12)})}let et=(N)=>{let J=n("#ba"),G=n("#bb");if(J.textContent!==N.a)J.textContent=N.a;if(G.textContent!==N.b)G.textContent=N.b;G.classList.toggle("dim",!N.bOn)},ut=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(N)=>{if(ut()||!m?.running||c.open)return;if(N.code==="Space"||N.code.startsWith("Arrow"))N.preventDefault();if(N.repeat)return;if(lt.add(N.code),N.code==="Space")at.aEdge=!0;if(N.code==="KeyE"||N.code==="ShiftLeft"||N.code==="ShiftRight"||N.code==="Enter")at.bEdge=!0}),window.addEventListener("keyup",(N)=>lt.delete(N.code)),window.addEventListener("blur",()=>lt.clear()),window.addEventListener("pointermove",(N)=>{if(N.pointerType==="mouse")at.mouse={x:N.clientX,y:N.clientY,down:!!(N.buttons&1)}}),window.addEventListener("pointerdown",(N)=>{if(N.pointerType==="mouse")at.mouse={x:N.clientX,y:N.clientY,down:!0}}),window.addEventListener("pointerup",(N)=>{if(N.pointerType==="mouse"&&at.mouse)at.mouse.down=!1}),window.addEventListener("contextmenu",(N)=>{if(m?.running)N.preventDefault()}),document.addEventListener("touchmove",(N)=>{if(m?.running&&!c.open&&!N.target.closest?.(".card"))N.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(N)=>N.preventDefault());let Tt=40,dt="",rt=0,St=0;function zt(N){if(!m?.running||m.you<0||!p)return;let J=Number(lt.has("KeyD")||lt.has("ArrowRight"))-Number(lt.has("KeyA")||lt.has("ArrowLeft")),G=Number(lt.has("KeyS")||lt.has("ArrowDown"))-Number(lt.has("KeyW")||lt.has("ArrowUp")),j={...at,a:lt.has("Space")};if(J||G){let Lt=Math.hypot(J,G);j.x=J/Lt,j.y=G/Lt}let st=j.aEdge||j.bEdge,Et=performance.now(),wt={t:"in",...t.view.input(j)},Gt=JSON.stringify(wt);if(!st&&(Gt===dt||N-rt<Tt)&&N-rt<150)return;if(dt=Gt,rt=N,at.aEdge=at.bEdge=!1,_?.readyState===1)_.send(JSON.stringify({...wt,q:++St,got:E})),t.view.sent?.(St,wt,Et)}let Dt=performance.now();function Yt(N){requestAnimationFrame(Yt);let J=Math.min(.1,(N-Dt)/1e3),G=Math.min(2,devicePixelRatio||1),j=innerWidth,st=innerHeight;if(R.frame(N,N-Dt),Dt=N,i.width!==Math.round(j*G)||i.height!==Math.round(st*G))i.width=Math.round(j*G),i.height=Math.round(st*G);s.setTransform(G,0,0,G,0,0),s.clearRect(0,0,j,st),zt(N);let Et=m?.running?b.advance(performance.now(),y):null;if(Et===null||!b.a||!b.b)return;let wt=st>j&&!o.hidden;t.view.draw(s,{x:0,y:0,w:j,h:wt?st-Math.min(st*.4,300):st},b.a.s,b.b.s,Et,J)}if(n("#meter").hidden=!R.on,requestAnimationFrame(Yt),window.kit={ctl:at,send:x,get lobby(){return m},get snap(){return p}},u||g)C();else D()}var Hi=(t,e,n)=>t+(e-t)*n,Ec=(t,e,n)=>t+Math.atan2(Math.sin(e-t),Math.cos(e-t))*n;function xs(t,e){let n=parseInt(t.slice(1),16),i=(s)=>Math.round(e<0?s*(1+e):s+(255-s)*e);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function Tc(t,e,n){let i=document.createElement("canvas");return i.width=t,i.height=e,n(i.getContext("2d")),i}function bs(t,e,n,i,s,r,o="system-ui, sans-serif"){t.font=`700 ${s}px ${o}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=s*.3,t.strokeStyle="rgba(10,10,14,.75)",t.strokeText(e,n,i),t.fillStyle=r,t.fillText(e,n,i)}var Jn=new Ut,cr=new Ut,Ac=new ce,Xb=new Xe,qb=new sn;class gt{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(t,e,n=0,i=0,s=0,r={}){let o={...this.base,...r},a=t.index?t.toNonIndexed():t,l=a.getAttribute("position"),c=a.getAttribute("normal"),h=new jt;if(Ac.compose(new z(n,i,s),Xb.setFromEuler(qb.set(...o.rot??[0,0,0])),new z(...o.s??[1,1,1])),h.getNormalMatrix(Ac),Jn.set(e),o.top)cr.set(o.top);let u=new z,d=this.pos.length/3,f=o.pivot??[0,0,0],g=0,_=1,m=1;if(o.top){g=1/0,_=-1/0;for(let p=0;p<l.count;p++){let S=l.getY(p);g=Math.min(g,S),_=Math.max(_,S)}}for(let p=0;p<l.count;p++){let S=o.top?(l.getY(p)-g)/(_-g||1):0;if(u.fromBufferAttribute(l,p).applyMatrix4(Ac),o.jitter&&p%3===0)m=1+Math.sin(p*12.9+n*7+s*3+i*5)*.5*o.jitter;this.idx.push(d+p),this.pos.push(u.x,u.y,u.z),this.col.push((Jn.r+(cr.r-Jn.r)*S)*m,(Jn.g+(cr.g-Jn.g)*S)*m,(Jn.b+(cr.b-Jn.b)*S)*m),this.mat.push(o.team??0,o.glow??0),u.fromBufferAttribute(c,p).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(f[0],f[1],f[2],o.part?o.part+.98:0)}return this}skin(t){let e=this.pos.length/3,n=t.pos.length/3;for(let i of t.idx)this.idx.push(e+i);for(let[i,s]of[[this.pos,t.pos],[this.col,t.col],[this.nrm,t.nrm],[this.part,t.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(t,e,n,i,s,r,o,a){return this.add(new hi(t,e,n),i,s,r,o,a)}brick(t,e,n,i,s,r,o,a,l=.05){let c=Math.min(l,t/3,e/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let f of[-1,1])for(let g=0;g<3;g++)h.push(new z(u*t/2-(g===0?0:u*c),d*e/2-(g===1?0:d*c),f*n/2-(g===2?0:f*c)));return this.add($b(h),i,s,r,o,a)}cyl(t,e,n,i,s,r,o,a,l){return this.add(new Yn(t,e,n,i),s,r,o,a,l)}cone(t,e,n,i,s,r,o,a){return this.add(new Ks(t,e,n),i,s,r,o,a)}ball(t,e,n,i,s,r){return this.add(new nr(t,t<.09?7:11,t<.09?5:8),e,n,i,s,r)}rock(t,e,n,i,s,r){return this.add(new js(t,0),e,n,i,s,r)}rod(t,e,n,i,s,r={},o=6){let a=new z(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=a.length(),c=new sn().setFromQuaternion(new Xe().setFromUnitVectors(new z(0,1,0),a.divideScalar(l)));return this.add(new Yn(i,n,l,o),s,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(t,e,n,i,s,r,o,a={}){let c=[...t],h=[...e];for(let u=0;u<5;u++){let d=Math.hypot(...h),f=c.map((_,m)=>_+h[m]/d*(i/5)),g=u/4;Jn.set(r).lerp(cr.set(o),g),this.rod(c,f,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Jn.getHexString(),a,7),c=f,h=h.map((_,m)=>_/d+n[m]/5)}return this}roof(t,e,n,i,s,r,o,a={},l=!1){let c=new er(new tr([new pt(-e/2,0),new pt(e/2,0),new pt(0,n)]),{depth:t,bevelEnabled:!1});if(c.translate(0,0,-t/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,o,{...a});let h=4,u=Math.atan2(n,e/2),d=Math.hypot(n,e/2),f=new Ut;for(let g of[-1,1])for(let _=0;_<h;_++){let m=(_+.5)/h,p=g*(e/2)*(1-m),S=n*m+.03,b="#"+f.set(i).multiplyScalar(_%2?.8:.64).getHexString();this.box(l?d/h+.03:t+.06,.05,l?t+.06:d/h+.03,b,s+(l?p:0),r+S,o+(l?0:p),{...a,jitter:0,rot:l?[0,0,-g*(u-.07)]:[g*(u-.07),0,0]})}return this.box(l?.1:t+.1,.08,l?t+.1:.1,"#"+f.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,o,{...a,jitter:0})}flag(t,e,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",t,e+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",t+.21*s,e+i-.14*s,n,{team:1})}build(){let t=new Ee,e=(n,i,s)=>t.setAttribute(n,new xe(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return e("position",this.pos,3),e("color",this.col,3),e("aMat",this.mat,2),e("aPart",this.part,4),e("normal",this.nrm,3),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function $b(t){let e=[],n=t.length,i=t.reduce((c,h)=>c.add(h),new z).divideScalar(n),s=new Set,r=new z,o=new z,a=new z;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(a.crossVectors(r.subVectors(t[h],t[c]),o.subVectors(t[u],t[c])),a.lengthSq()<1e-12)continue;a.normalize();let d=a.dot(t[c]);if(a.dot(i)>d)a.negate();let f=a.dot(t[c]);if(t.some((b)=>a.dot(b)>f+1e-6))continue;let g=[a.x,a.y,a.z,f].map((b)=>Math.round(b*1e3)).join();if(s.has(g))continue;s.add(g);let _=t.filter((b)=>Math.abs(a.dot(b)-f)<1e-6),m=_.reduce((b,v)=>b.add(v),new z).divideScalar(_.length),p=_[0].clone().sub(m).normalize(),S=new z().crossVectors(a,p);_.sort((b,v)=>Math.atan2(b.clone().sub(m).dot(S),b.clone().sub(m).dot(p))-Math.atan2(v.clone().sub(m).dot(S),v.clone().sub(m).dot(p)));for(let b=1;b<_.length-1;b++)for(let v of[_[0],_[b],_[b+1]])e.push(v.x,v.y,v.z)}let l=new Ee;return l.setAttribute("position",new xe(e,3)),l.computeVertexNormals(),l}var zd=[[],[[1,0]],[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]];function Hd(t,e,n,i){let s=[t,e,n,i],r=s.filter(Boolean).length;if(r===0)return[0,0];if(r===1)return[1,s.indexOf(!0)];if(r===4)return[5,0];if(r===3)return[4,(s.indexOf(!1)+1)%4];if(t&&n)return[2,0];if(e&&i)return[2,1];return[3,t&&e?0:e&&n?1:n&&i?2:3]}function Un(t,e,n,i,s,r,o,a,l,c={}){let h=new Yn(e,n,i,s).toNonIndexed();return h.computeVertexNormals(),t.add(h,r,o,a,l,c)}var Rc=(t)=>{let e=Math.sin(t*127.1+3.7)*43758.5;return e-Math.floor(e)},Yb=(t,e)=>Math.PI/2-(t+.5)/e*Math.PI*2,Qe=(t,e,n,i,s,r,o,a,l={},c=.02)=>c>.02?t.brick(s,r,o,a,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]},c):t.box(s,r,o,a,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]}),Zb=.76,Jb=(t)=>.8+t*.1;function Gd(t,e,n){let i=new gt,[s,r,o]=t.stone[e],a=Jb(e),l=zd[n],c=Zb,h=n!==2&&n!==4,u=(d,f,g,_,m)=>{let p=_-g,S=(g+_)/2,b=d!==0,v=(M,E,x,w,y,R,C,P,D)=>{let L=b?d*y:C,U=b?C:f*y;return D?i.brick(b?M:x,E,b?x:M,w,L,R,U,P,D):i.box(b?M:x,E,b?x:M,w,L,R,U,P)};if(v(p,a,c-.1,s,S,a/2,0),v(p,.16,c,o,S,.08,0),v(p,.07,c,r,S,a+.005,0),v(p,.02,c-.36,e<2?t.woodLight:o,S,a+.05,0),e>3)v(p,.045,c-.07,t.gold,S,a-.07,0,{glow:.12});for(let M of[-1,1]){let E=Math.round(p/.5);for(let x=0;x<E;x++){let w=g+(x+.5)*(p/E);v(.27,.22,.17,r,w,a+.14,M*(c/2-.085),{},.03);let y=Rc(m+x*5+M);v(.17,.11,.03,y>.5?r:o,w-.1+y*.2,.26+y*(a-.5),M*(c/2-.045),{},.012)}if(e>2)v(.18,a*.86,.08,o,S,a*.43,M*(c/2-.03),{},.03)}};if(n===2||n===4)u(1,0,-.5,.5,3);if(n===4)u(0,1,c/2-.1,.5,9);if(h){l.forEach(([g,_],m)=>u(g,_,.3,.5,20+m));let d=.5,f=a+.14;if(Un(i,d*.94,d,f,8,s,0,f/2,0,{rot:[0,.3927,0]}),Un(i,d+.02,d+.05,.16,8,o,0,.08,0,{rot:[0,.3927,0]}),Un(i,d+.03,d*.96,.1,8,r,0,f+.02,0,{rot:[0,.3927,0]}),Un(i,d*.72,d*.72,.03,8,e<2?t.woodLight:o,0,f+.075,0,{rot:[0,.3927,0]}),e>1)Un(i,.16,.16,.03,8,"#ffffff",0,f+.095,0,{team:1,rot:[0,.3927,0]});for(let g=0;g<8;g++)Qe(i,g/8*6.283,d-.06,f+.17,.15,.22,.2,r,{},.03);if(e>3)Un(i,d*.97,d*.97,.045,8,t.gold,0,f-.08,0,{rot:[0,.3927,0],glow:.12})}return i}function Wd(t,e){let n=new gt,[i,s,r]=t.stone[0];if(zd[e].forEach(([l,c],h)=>{let u=l!==0;for(let[d,f,g,_,m,p]of[[.25,.17,.5,.62,.34,0],[.25,.46,.5,.5332,.26,1]])n.box(u?g:_,m,u?_:g,p?i:r,l*d,f,c*d);for(let[d,f]of[[.13,.25],[.38,.23]]){let g=Rc(h*9+d*30);n.brick(u?f:.558,.13+g*.1,u?.558:f,g>.5?i:s,l*d,.63+g*.05,c*d,{rot:[0,(g-.5)*.16,0]},.04)}for(let d of[-1,1])n.brick(u?.2:.04,.13,u?.04:.2,s,u?l*.27:d*.62*.44,.44,u?d*.62*.44:c*.27,{},.015)}),e!==2&&e!==4)Un(n,.38,.43,.78,8,i,0,.39,0,{rot:[0,.3927,0]}),Un(n,.42,.42,.12,8,s,0,.82,0,{rot:[0,.3927,0]}),Un(n,.45,.47,.14,8,r,0,.07,0,{rot:[0,.3927,0]});return n}function Vd(t,e,n,i,s=.37){let[r,o,a]=e.stone[n],l=i+n*.12,h={rot:[0,Math.PI/8,0]},u=(p,S,b,v,M,E={})=>Un(t,p,S,b,8,v,0,M,0,{...h,...E}),d=(p)=>Yb(p,8)-Math.PI/8,f=n>=2,g=f?l:n===1?l*.52:0;if(g){let p=f?s*.9:s*.97;u(p,s,g,r,g/2),u(s+.05,s+.09,.13,a,.065);let S=f?9:4;for(let M=0;M<S;M++){let E=Rc(M*3+n+i*7),x=(M*3+1)%8,w=.24+(M+.5)/S*(g-.4),y=(s+(p-s)*(w/g))*Math.cos(Math.PI/8);Qe(t,d(x)+(E-.5)*.2,y,w,.05,.1,.17,M%2?o:a,{},.015)}let b=s*Math.cos(Math.PI/8),v=d(7);if(Qe(t,v,b+.01,.2,.05,.32,.2,e.woodDark,{},.012),Qe(t,v,b+.015,.385,.08,.06,.28,o,{},.015),Qe(t,v,b+.09,.03,.14,.06,.26,o,{},.015),f)for(let M of l>.95?[0,2,4,6,7]:[0,2,4,6]){let E=l*(M===7?.64:M%4?.58:.46),x=(s+(p-s)*(E/l))*Math.cos(Math.PI/8);Qe(t,d(M),x,E,.03,.2,.08,"#25222a",{},.01),Qe(t,d(M),x+.012,E-.125,.05,.035,.15,o,{},.01),Qe(t,d(M),x+.012,E+.12,.045,.035,.13,o,{},.01)}if(f&&n>2)for(let M of[1,3,5,7]){let E=d(M)+Math.PI/8;t.rod([Math.cos(E)*(s+.13),0,Math.sin(E)*(s+.13)],[Math.cos(E)*s*.9,l*.7,Math.sin(E)*s*.9],.085,.055,a,{},4)}if(f&&n>1)u(p+.035,p+.035,.05,n>3?e.gold:o,l*.76,{glow:n>3?.12:0})}if(!f){let p=g;if(g)u(s+.02,s+.02,.05,o,g);for(let M of[-1,1])for(let E of[-1,1])t.rod([M*(g?.27:.36),p,E*(g?.27:.36)],[M*.27,l,E*.27],.06,.055,e.woodDark,{},6);if(!g)for(let M of[-1,1]){t.rod([-.32,.1,M*.33],[.27,l*.58,M*.29000000000000004],.032,.032,e.woodLight,{},5).rod([M*.33,.1,.32],[M*.29000000000000004,l*.58,-.27],.032,.032,e.woodLight,{},5);for(let E=0;E<4;E++)t.box(.2,.03,.04,e.woodLight,0,.14+E*(l/5),.33-E*.012)}let b=g||l*.55,v=l-b;for(let M=0;M<3;M++)t.box(.5,v/3-.012,.5,M%2?e.wood:e.woodLight,0,b+(M+.5)*(v/3),0);t.box(.14,.13,.52,"#2b2018",0,b+v*.55,0).box(.52,.13,.14,"#2b2018",0,b+v*.55,0)}let _=Math.max(.45,s+.08),m=l+.1;for(let p=0;p<8;p++)Qe(t,d(p),_-.1,l-.02,.16,.11,.1,f?a:e.woodDark,{},.025);if(u(_+.03,_-.02,.1,f?o:e.wood,l+.07),u(_-.02,_-.02,.02,"#ffffff",l+.125,{team:1}),u(_-.1,_-.1,.02,f&&n>2?a:e.woodLight,l+.14),f)for(let p=0;p<8;p++)Qe(t,d(p),_-.045,m+.13,.12,.21,.21,o,{},.03);if(n>3)for(let p=0;p<8;p++)Qe(t,d(p),_-.045,m+.255,.14,.045,.23,e.gold,{glow:.12},.012);if(!f)for(let p=0;p<8;p++)Qe(t,d(p),_-.02,m+.11,.05,.17,.33,p%2?e.woodLight:e.wood,{},.012);for(let p of[1,3,5,7]){let S=d(p),b=_+.035;if(p===7&&f&&l>.95)continue;Qe(t,S,b,l-.1,.022,.32,.2,"#ffffff",{team:1},.008),Qe(t,S,b,l+.07,.04,.035,.25,n>2?e.gold:e.woodDark,{},.008)}return l+.15}var qd=(t)=>t>=4;function fi(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Me(t,e,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(t),r=Math.floor(e),o=(c)=>c*c*(3-2*c),a=o(t-s),l=o(e-r);return(i(s,r)*(1-a)+i(s+1,r)*a)*(1-l)+(i(s,r+1)*(1-a)+i(s+1,r+1)*a)*l}var Xd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var zo=(t)=>Uint8Array.from(t,(e)=>e.charCodeAt(0)-48);var Kb=2048,RM=Array.from({length:Kb},()=>[]);function $d(t,e,n,i,s=!1){for(let r of i){let o=new Float64Array(e*e).fill(1/0),a=new Int32Array(e*e).fill(-1),l=[n];o[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%e,f=Math.floor(u/e);for(let g=0;g<4;g++){let _=d+Xd[g][0],m=f+Xd[g][1];if(_<2||m<2||_>=e-2||m>=e-2)continue;let p=m*e+_,S=t[p];if(S===7||S===8||S===10)continue;let b=o[u]+(S===3?.5:S<4?1:9);if(b<o[p]-1e-9)o[p]=b,a[p]=u,l.push(p)}}let c=(h)=>h%e>1&&h%e<e-2&&h>e*2&&h<e*(e-2)&&(t[h]===4||t[h]===5||t[h]===6);for(let h=a[r];h>=0&&h!==n;h=a[h]){let u=t[h];if(u>=4){for(let d of[h+1,h+e])if(c(d))t[d]=0}if(u>=4||s&&u!==2)t[h]=s?3:0}}}function Yd(t,e,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((a)=>t[a]<4)),o=()=>{let a=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=a.get(u))h.push(u);return h}for(let h of[1,e,-1,-e]){let u=c+h;if(!a.has(u)&&t[u]<4&&!r.has(u))a.set(u,c),l.push(u)}}return null};for(let a=o(),l=0;a&&l<40;a=o(),l++)r.add(a.find((c)=>!s.has(c))??a[0]);for(let a of[...r])if(r.delete(a),o())r.add(a);i.gates=[...r]}var ur=3;var Ho=[60,40],Cc=50;function Zd(t,e,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=t.w||s+n.size>=t.h)return!1;if(n.vein&&!t.veins.some(([o,a])=>o===i&&a===s))return!1;let r=t.sockets.some(([o,a])=>i<o+2&&i+n.size>o&&s<a+2&&s+n.size>a);if(n.socket?!t.sockets.some(([o,a])=>o===i&&a===s):r)return!1;for(let o=0;o<n.size*n.size;o++){let a=(s+Math.floor(o/n.size))*t.w+i+o%n.size,l=t.tiles[a];if(e(a)||(n.vein?l!==7:qd(l)||l===1))return!1}return!0}function Jd(t,e,n,i){if(e.vein||e.socket){let s=(e.vein?t.veins:t.sockets).find(([r,o])=>n>=r-1&&n<=r+2&&i>=o-1&&i<=o+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(e.size-1)/2),Math.floor(i-(e.size-1)/2)]}var Go=(t,e,n=1)=>t.cost[e]?.map((i)=>Math.round(i*n))??null,dr=(t,e)=>e.every((n,i)=>(t[i]??0)>=n);var Kd=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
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
.b-build, .b-sheet { position: fixed; z-index: 3; left: 50%; bottom: 0; translate: -50% 0; width: min(100vw, 600px); max-height: 68vh; overflow: auto; overscroll-behavior: contain; padding: 12px 12px max(14px, env(safe-area-inset-bottom)); border-radius: 20px 20px 0 0; background: color-mix(in srgb, var(--card) 97%, transparent); box-shadow: 0 -6px 30px #0008; touch-action: pan-y; }
.b-build header, .b-sheet header { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
.b-build h2, .b-sheet h2 { font-size: 21px; color: var(--accent); }
.b-build header button, .b-sheet header button { min-width: 44px; min-height: 40px; padding: 0 12px; font-size: 20px; line-height: 1; }
.b-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(76px, 1fr)); gap: 7px; }
.b-grid button { display: grid; justify-items: center; align-content: start; gap: 1px; padding: 3px 0 7px; border-radius: 13px; background: var(--row); font-size: 12px; line-height: 1.1; min-height: 104px; position: relative; }
.b-grid canvas { width: 100%; max-width: 64px; height: auto; aspect-ratio: 1; }
.b-grid .price { display: flex; flex-wrap: wrap; justify-content: center; gap: 1px 6px; font-size: 12.5px; font-weight: 700; margin-top: 2px; }
.b-grid button.no canvas { filter: grayscale(.9) brightness(.75); }
.b-grid kbd { position: absolute; left: 6px; top: 5px; font: 600 11px/1 system-ui; color: var(--soft); display: none; }
@media (pointer: fine) and (hover: hover) { .b-grid kbd { display: block; } }
.b-sheet p { font-size: 14.5px; line-height: 1.35; }
.steps { display: flex; gap: 6px; margin: 10px 0; }
.steps figure { position: relative; flex: 1 1 0; max-width: 96px; margin: 0; border-radius: 12px; background: var(--row); opacity: 0.72; }
.steps figure.on { opacity: 1; outline: 2.5px solid var(--accent); outline-offset: -1px; } .steps figure.done { opacity: 0.45; }
.steps canvas { display: block; width: 100%; height: auto; } .steps figcaption { position: absolute; left: 7px; top: 4px; font-size: 12.5px; font-weight: 750; }
.b-sheet .stats { display: flex; flex-wrap: wrap; gap: 5px; margin: 8px 0; }
.b-sheet .stats span { padding: 4px 9px; border-radius: 9px; background: var(--row); font-size: 13.5px; font-weight: 650; }
.b-sheet .stats i { font-style: normal; color: #8fe07a; }
.b-sheet .row { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 9px; }
.b-sheet .row button { flex: 1 1 auto; min-height: 50px; display: flex; align-items: center; justify-content: center; gap: 9px; flex-wrap: wrap; }
.b-sheet .row .yes { background: var(--accent); color: var(--on-accent); }
.b-sheet button:disabled { opacity: .5; cursor: default; }
.b-sheet .row .yes .miss { color: #a3200c; }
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
  .b-grid { grid-template-columns: repeat(auto-fill, minmax(88px, 1fr)); }
  .b-grid button { min-height: 92px; }
  .b-grid canvas { max-width: 52px; }
}
body:has(.card.result) .b-toast { display: none; }
`;var Ic="#e8b48a",Qb="#8a5a33",t_="#4b3020",e_="#8d99a6";function Qd(t){let e=new gt,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])e.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),e.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,Ic,.07,.41,s*.29,i(s));e.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,t_,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),e.ball(.165,Ic,.015,.87,0,{s:[1,1.05,1]}).ball(.035,Ic,.18,.86,0);for(let s of[-1,1])e.ball(.024,"#1c1512",.155,.905,s*.062);if(t==="stroh")e.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else e.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return e.rod([.05,.4,.29],[.3,.56,.3],.018,.018,Qb,i(1)).brick(.1,.18,.1,e_,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function tf(){return{chip:()=>new gt().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new gt().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new gt().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new gt().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new gt().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new gt().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new gt().add(new gt().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new gt().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function Wo(t){let e=new gt;e.rock(.55,t,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,t,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,t,.35,.1,-.5,{jitter:.25}).rock(.3,t,-.45,.08,.5,{jitter:.25});for(let[i,s,r,o]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])e.add(new gt().rock(o,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return e}var ef="#6b4c33";function Vo(t,e,n,i,s=ef,r=.78){let o=new gt().rod([0,0,0],[.04,t*.65,.02],.1,.06,s);for(let[a,l,c,h]of e){if(Math.hypot(a,c)>.2)o.rod([.03,t*.45,0],[a*.8,l*t-h*.3,c*.8],.045,.025,s);o.add(new gt().rock(h,n,0,0,0).build(),n,a,l*t,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,a*9,0]}).ball(h*.82,n,a,l*t+h*.16,c,{top:i,s:[1,r,1]})}return o}function Xo(t,e,n,i=""){let s=new gt().cyl(.05,.09,t*.4,6,ef,0,t*.18,0);for(let r=0;r<4;r++){let o=.52-r*.11,a=t*(.28+r*.19);if(s.cone(o,t*.34,8,e,0,a,0,{top:n,rot:[0,r*.7,0]}),i)s.cone(o*.74,t*.24,8,i,0,a+t*.065,0,{rot:[0,r*.7,0]})}return s}function Kn(t,e,n=5,i=.22){let s=new gt;for(let r=0;r<n;r++){let o=r/n*6.3,a=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,t,Math.cos(o)*a,i*.4,Math.sin(o)*a,{top:e,rot:[Math.sin(o)*.35,0,-Math.cos(o)*.35]})}return s}function qo(t,e,n){let i=new gt,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,o,a,l,c]of s)i.add(new gt().rock(l,t,0,0,0).build(),t,r,o,a,{top:e,s:c,jitter:.2,rot:[r*3,n+a*4,0]});return i}var Gi={uTime:{value:0}},n_=`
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
}`;function Wi(t){let e=t.depth?new ir({depthPacking:Rl}):new ui({vertexColors:!0,transparent:!!t.clear,opacity:t.clear??1,depthWrite:!t.clear});return e.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Gi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+n_).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${t.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${t.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!t.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burg"+JSON.stringify(t),e}var i_=new Ut("#ffffff");class Pc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(t,e,n,i){this.geo=t;this.scene=e;if(this.mesh=new Zs(t,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),e.add(this.mesh)}grow(t){let e=(i,s)=>{let r=new Float32Array(t*s);if(i)r.set(i.array);let o=new ri(r,s);return o.setUsage(Ul),o};this.cap=t,this.mats=e(this.mats,16),this.team=e(this.team,3),this.anim=e(this.anim,4);let n=new Ee;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(t,e,n,i,s,r=i_,o=0,a=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,f=this.n*16,g=Math.cos(i),_=Math.sin(i),m=Math.cos(u),p=Math.sin(u);d[f]=g*m*s,d[f+1]=p*s,d[f+2]=-_*m*s,d[f+3]=0,d[f+4]=-g*p*h,d[f+5]=m*h,d[f+6]=_*p*h,d[f+7]=0,d[f+8]=_*s,d[f+9]=0,d[f+10]=g*s,d[f+11]=0,d[f+12]=t,d[f+13]=e,d[f+14]=n,d[f+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,o,a,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let t of[this.mats,this.team,this.anim])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}class _s{size;list=[];where=new Map;falling=[];group=new An;constructor(t=12){this.size=t}kind(t,e,n){return this.list.push({geo:t,mat:e,depth:n,chunks:new Map})-1}put(t,e,n,i,s,r,o,a=o){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[t].chunks,h=new ce().compose(new z(n,i,s),new Xe().setFromAxisAngle(new z(0,1,0),r),new z(o,a,o)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:e,m:h})}finish(){for(let t of this.list)for(let e of t.chunks.values()){let n=new Ee;for(let s in t.geo.attributes)n.setAttribute(s,t.geo.attributes[s]);n.setIndex(t.geo.index),n.setAttribute("iTeam",new ri(new Float32Array(e.length*3).fill(1),3)),n.setAttribute("iAnim",new ri(new Float32Array(e.length*4),4));let i=new Zs(n,t.mat,e.length);if(e.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,t.depth)i.castShadow=!0,i.customDepthMaterial=t.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(t,e=!1){let n=this.where.get(t);if(!n)return;this.where.delete(t),this.falling.push({...n,t:e?1:0,dir:t*2.4})}tick(t){for(let e of this.falling){e.t+=t*1.1;let n=new z,i=new Xe,s=new z;if(e.m.decompose(n,i,s),e.t>=1)s.setScalar(0);else{let r=e.t*e.t*1.5;if(i.premultiply(new Xe().setFromAxisAngle(new z(Math.cos(e.dir),0,Math.sin(e.dir)),r)),e.t>.8)s.multiplyScalar((1-e.t)*5)}e.mesh.setMatrixAt(e.i,new ce().compose(n,i,s)),e.mesh.instanceMatrix.needsUpdate=!0}for(let e=this.falling.length-1;e>=0;e--)if(this.falling[e].t>=1)this.falling.splice(e,1)}}var s_=.42;class Lc{theme;big;canvas=document.createElement("canvas");gl;scene=new ho;cam=new Ze(36,1,1,260);sun=new Io;air=new Ao;batches=new Map;world=new An;scenery=new _s;blocks=new _s;ground;chips=[];flights=[];mats={solid:Wi({}),rise:Wi({rise:!0}),sway:Wi({sway:!0}),clear:Wi({clear:.45}),depth:Wi({depth:!0}),depthRise:Wi({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(t,e){this.theme=t;this.big=e;this.gl=new yc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=zs,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=jr,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Ut(t.sky),this.scene.fog=new Ys(t.sky,...t.haze),this.sun.color.set(t.sun),this.sun.intensity=t.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(e?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(t.air),this.air.groundColor.set(t.earth),this.air.intensity=t.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(t,e,n="solid"){if(!this.batches.has(t))this.batches.set(t,new Pc(e().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(t){return this.batches.has(t)}at(t){return this.batches.get(t)}begin(){for(let t of this.batches.values())t.begin()}tile(t,e){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(t),o=Math.floor(e);return r<0||o<0||r>=n||o>=i?5:s[o*n+r]}height(t,e){let n=t-.5,i=e-.5,s=Math.floor(n),r=Math.floor(i),o=(h)=>h*h*(3-2*h),a=o(n-s),l=o(i-r),c=(h,u)=>this.tile(h,u)===2?s_:0;return(c(s,r)*(1-a)+c(s+1,r)*a)*(1-l)+(c(s,r+1)*(1-a)+c(s+1,r+1)*a)*l}build(t){this.ground=t,this.world.traverse((P)=>{if(P instanceof ze)P.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:e,h:n,tiles:i,zone:s}=t,r=this.theme,o=11,a=2,l=e*a+1,c=n*a+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),f=[],g=(P)=>new Ut(P),_=r.soil.map((P)=>P.map(g)),m=r.hill.map((P)=>P.map(g)),p=r.rock.map(g),S=g(r.mud),b=g(r.road),v=g(r.bed),M=new Ut,E=new Ut;for(let P=0;P<c;P++)for(let D=0;D<l;D++){let L=D/a,U=P/a,k=P*l+D,O=Me(L/2.2,U/2.2,o),Z=Me(L/6,U/6,o+1),W=Me(L*1.7,U*1.7,o+2),Y=!0,at=!0,lt=0;M.setRGB(0,0,0);for(let[dt,rt]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let St=Math.max(0,Math.min(e-1,Math.floor(L+dt))),zt=Math.max(0,Math.min(n-1,Math.floor(U+rt))),Dt=i[zt*e+St],Yt=s[zt*e+St]%_.length;if(Dt!==5)Y=!1;if(Dt!==4)at=!1;if(E.copy(_[Yt][0]).lerp(_[Yt][1],Math.max(0,Math.min(1,O*.75+Z*.7-.25))),Dt===2)E.copy(m[Yt][0]).lerp(m[Yt][1],O);else if(Dt===3)E.lerp(b,.55+W*.45);else if(Dt===1)E.lerp(S,.8+W*.2);else if(Dt===4)E.copy(v);else if(Dt===5)E.lerp(p[Yt],.8);M.add(E),lt++}M.multiplyScalar(1/lt*(.9+W*.2));let tt=this.height(L,U)+(O-.5)*.07,et=!Y&&!at&&this.touches(L,U,4),ut=et?(Me(L*1.1,U*1.1,o+3)-.5)*.8:0,Tt=et?(Me(L*1.1+30,U*1.1,o+4)-.5)*.8:0;if(h[k*3]=L+ut,h[k*3+2]=U+Tt,h[k*3+1]=Y?tt+.45+Z*.5+W*.3:at?-.5:et?-.06:tt,u.set([M.r,M.g,M.b],k*3),d[k*2]=L/5,d[k*2+1]=U/5,D<l-1&&P<c-1)f.push(k,k+l,k+1,k+1,k+l,k+l+1)}let x=new Ee;x.setAttribute("position",new Be(h,3)),x.setAttribute("color",new Be(u,3)),x.setAttribute("uv",new Be(d,2)),x.setIndex(f),x.computeVertexNormals();let w=new ze(x,new ui({vertexColors:!0,map:r_(this.gl)}));if(w.receiveShadow=!0,this.world.add(w),r.paving&&t.deco)this.pave(h,f,l,a);let y=new ze(new Ui(e*5,n*5).rotateX(-Math.PI/2),new ui({color:p[0]}));y.position.set(e/2,-.3,n/2),this.world.add(y);let R=[],C=[];for(let P=0;P<n;P++)for(let D=0;D<e;D++){let L=!1;for(let k=-1;k<=1&&!L;k++)for(let O=-1;O<=1;O++)if(i[(P+k)*e+D+O]===4&&D+O>=0&&D+O<e)L=!0;if(!L)continue;let U=R.length/3;R.push(D,0,P,D,0,P+1,D+1,0,P,D+1,0,P+1),C.push(U,U+1,U+2,U+2,U+1,U+3)}if(C.length){let P=new Ee;P.setAttribute("position",new xe(R,3)),P.setIndex(C),P.computeVertexNormals();let D=new ze(P,o_(r.water));D.position.y=-.15,D.receiveShadow=!0,this.world.add(D)}this.dress()}pave(t,e,n,i){let{w:s,h:r,tiles:o,zone:a}=this.ground,l=this.ground.deco,c=this.theme.paving,h=c.worn.map(([,f])=>new Ut(f)),u=t.length/3,d=this.world.children[0].geometry.getAttribute("normal");for(let f of c.types){let g=new Float32Array(u*4),_=new Float32Array(u*2),m=(M,E)=>M>=0&&E>=0&&M<s&&E<r&&l[E*s+M]===f&&o[E*s+M]<8&&o[E*s+M]!==4,p=[];for(let M=0;M<u;M++){let E=M%n/i,x=Math.floor(M/n)/i,w=Math.min(s-1,Math.floor(E)),y=Math.min(r-1,Math.floor(x)),R=a[y*s+w]%c.worn.length,C=[[0,0],[-1,0],[0,-1],[-1,-1]].filter(([D,L])=>{let U=Math.floor(E+(D?-.01:.01)),k=Math.floor(x+(L?-.01:.01));return!m(U,k)&&o[k*s+U]!==8&&o[k*s+U]!==10}).length,P=Me(E/1.8,x/1.8,33)*.75+Me(E/.7,x/.7,34)*.25;_[M*2]=E/4,_[M*2+1]=-x/4,g.set([h[R].r,h[R].g,h[R].b,Math.max(0,Math.min(1,(c.worn[R][0]-P)*5+.5))*(C?.45:1)],M*4)}for(let M=0;M<e.length;M+=6){let E=e[M];if(m(Math.floor(E%n/i+.01),Math.floor(Math.floor(E/n)/i+.01)))for(let x=0;x<6;x++)p.push(e[M+x])}if(!p.length)continue;let S=new Ee;S.setAttribute("position",new Be(t,3)),S.setAttribute("normal",d),S.setAttribute("color",new Be(g,4)),S.setAttribute("uv",new Be(_,2)),S.setIndex(p);let b=this.floors.get(f);if(!b)b=new Js(c.draw(f)),b.wrapS=b.wrapT=Ws,b.colorSpace=Xs,b.anisotropy=Math.min(8,this.gl.capabilities.getMaxAnisotropy()),this.floors.set(f,b);let v=new ze(S,new ui({vertexColors:!0,map:b,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));v.receiveShadow=!0,v.renderOrder=-1,this.world.add(v)}}floors=new Map;touches(t,e,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(t+i,e+s)===n)}dress(){let{w:t,h:e,tiles:n,zone:i}=this.ground,s=this.theme,r=fi(77),o=this.scenery=new _s,{solid:a,sway:l,depth:c}=this.mats,h=(b,v=a,M=c)=>b.map((E)=>o.kind(E().build(),v,M)),u=s.trees.map((b)=>h(b,l)),d=h(s.rocks),f=h(s.wall),[g,_,m]=h([s.prop,s.rubble,s.vein]),p=s.decor.map((b)=>h(b,l,null));for(let b=0;b<e;b++)for(let v=0;v<t;v++){let M=b*t+v,E=n[M],x=i[M],w=v+.5,y=b+.5,R=()=>(r()-.5)*.35,C=this.height(w,y);if(E===6){let P=u[x%u.length];o.put(P[Math.floor(r()*P.length)],M,w+R(),C,y+R(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(E===5){let P=3;for(let L=1;L<3&&P===3;L++)for(let[U,k]of[[L,0],[-L,0],[0,L],[0,-L]])if(this.tile(w+U,y+k)!==5){P=L;break}if(P>2&&r()<.45)continue;let D=.85+r()*.3+P*.1;o.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,w+R()*.5,P>1?.3:-.05,y+R()*.5,r()*6.3,D,D*(.8+P*.28+Me(v/3,b/3,5)*.7))}else if(s.dress&&(E===8||E===10))continue;else if(E===8){let P=Me(v/2.3,b/2.3,9);o.put(f[Math.min(f.length-1,Math.floor(P*1.15*f.length))],-1,w,C,y,Math.floor(r()*4)*Math.PI/2,1,.8+Me(v/1.7,b/1.7,4)*.65)}else if(E===10)o.put(g,-1,w,C,y,r()*6.3,1,.6+r()*.7);else if(E===9)o.put(_,M,w,C,y,r()*6.3,.9+r()*.25);else if(E<4&&E!==3&&E!==1&&r()<s.decorChance[x%s.decorChance.length]*(this.ground.deco?.[M]?.3:1)){let P=p[x%p.length];if(P.length)o.put(P[Math.floor(r()*P.length)],-1,w+R()*2,C,y+R()*2,r()*6.3,.7+r()*.6)}}for(let b=-7;b<e+7;b+=2)for(let v=-7;v<t+7;v+=2){if(v>-1&&b>-1&&v<t&&b<e)continue;let M=1.5+r()*.9;o.put(d[Math.floor(r()*d.length)],-1,v+r(),.1,b+r(),r()*6.3,M,M*(.9+r()*.7))}for(let[b,v]of this.ground.veins)o.put(m,v*t+b+1e6,b+1,this.height(b+1,v+1),v+1,r()*6.3,1);let S=this.blocks=new _s(18);s.dress?.({ground:this.ground,kind:(b,v)=>S.kind(b().build(),a,v?null:c),put:(b,v,M,E,x)=>S.put(b,-1,v,M,E,x,1),find:(b,v,M,E,x,w)=>S.put(b,v,M,E,x,w,1),height:(b,v)=>this.height(b,v)}),this.world.add(o.finish(),S.finish())}cover(t){this.blocks.drop(t,!0)}clear(t,e=!1){this.ground.tiles[t]=0,this.scenery.drop(t,e)}burst(t,e,n,i,s,r,o=.12,a=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=a*(.6+Math.random()*.6);this.chips.push({x:t,y:e,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:o*(.6+Math.random()*.7),color:new Ut(r[c%r.length]),g:l})}}effects(t){let e=this.at("chip");for(let n of this.chips){if(n.left-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=n.g*t,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)e.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=t*1e3;let s=Math.min(1,i.t/i.time),[r,o,a]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(o-i.y0)*s+l,u=i.z0+(a-i.z0)*s;if(s>=1){i.end?.(r,o,a),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,a-i.z0)||1,f=(o-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(a-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(f))}}render(t,e,n,i=0){if(Gi.uTime.value=(Gi.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(t*this.ratio)||this.canvas.height!==Math.round(e*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(t,e,!1);let s=this.eye,r=e-i,o=Math.tan(this.cam.fov*Math.PI/360),a=t/r,l=(a<1?s.span/a:s.span)/(2*o)*(e/r)*(a<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Gi.uTime.value*61)*c,u=Math.cos(Gi.uTime.value*53)*c;this.cam.aspect=t/e,this.cam.setViewOffset(t,e,0,i/2,t,e),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let f=Math.min(60,s.span*(a<1?.75/a:.75*a)+5),g=f*2/this.sun.shadow.mapSize.x,_=Math.round(s.x/g)*g,m=Math.round(s.y/g)*g,p=this.sun.shadow.camera;if(this.sun.position.set(_-22,40,m+13),this.sun.target.position.set(_,0,m),p.right!==f)p.left=p.bottom=-f,p.right=p.top=f,p.near=1,p.far=100,p.updateProjectionMatrix();this.scenery.tick(n),this.blocks.tick(n),this.effects(n);for(let S of this.batches.values())S.end();this.gl.render(this.scene,this.cam)}adapt(t){if(this.frames++,this.spent+=t,this.spent<2)return;let e=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=e<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new z;screen(t,e,n,i,s){return this.v.set(t,n,e).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(t,e,n,i){let s=0,r=0,o=0;for(let a=0;a<3;a++){this.v.set(t/n*2-1,-(e/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(o-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,o=this.height(s,r)}return[s,r]}portrait(t,e,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),o=this.at(t);r.width=r.height=e,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();o.begin(),o.add(0,0,0,-.5,1,new Ut(i),1,.6),o.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let a=o.mesh.geometry.boundingSphere??(o.mesh.geometry.computeBoundingSphere(),o.mesh.geometry.boundingSphere),l=new Ze(24,1,.1,60),c=a.radius*2.35/n+.4;return l.position.set(a.center.x+c*1.1,a.center.y+c*1.15,a.center.z+c*1.9),l.lookAt(a.center),this.gl.setPixelRatio(1),this.gl.setSize(e,e,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,o.begin(),o.end(),r}}function r_(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=fi(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(a,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(a+u>-c&&a+u<512+c&&l+d>-c&&l+d<512+c)h(a+u,l+d)};for(let a=0;a<120;a++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let f=i.createRadialGradient(u,d,0,u,d,l);f.addColorStop(0,`rgba(${c},${c},${c},${h})`),f.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=f,i.fillRect(u-l,d-l,l*2,l*2)})}for(let a=0;a<5200;a++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let o=new Js(n);return o.wrapS=o.wrapT=Ws,o.colorSpace=Xs,o.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),o}function o_(t){let e=new wo({color:t,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return e.onBeforeCompile=(n)=>{n.uniforms.uTime=Gi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},e}var Dc=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],a_='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',l_='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',$o=(t,e)=>t.map((n,i)=>n?`<span class="good${e&&e[i]<n?" miss":""}">${Dc[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',nf=(t)=>t.toLocaleString("de",{maximumFractionDigits:1});class Nc{v;icons=[];inset=0;root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(t){return this.root.querySelector(t)}constructor(t){this.v=t;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${l_}<span>Sprint</span></button><button class="main" data-b="menu">${a_}<span>Bauen</span></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let e of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(e).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(e)=>{let n=e.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(e.preventDefault(),n.dataset.b==="run")t.send({c:"run"}),Nn(12);else if(n.dataset.c)t.send({c:n.dataset.c}),Nn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("click",(e)=>{let n=e.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Ue("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")t.send({c:"up",id:t.picked});else if(i.b==="all")t.send({c:"up",id:t.picked,all:1});else if(i.b==="sell")t.send({c:"sell",id:t.picked}),this.cancel();else if(i.b==="tech")t.send({c:"tech",n:s});else if(i.b==="trade")t.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")t.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${t.name(Number(i.a))}`)})}set(t,e){let n=this.el(t);if(this.html.get(n)===e)return!1;return this.html.set(n,e),n.innerHTML=e,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let t of this.root.children)t.hidden=!t.classList.contains("b-toast");this.open=""}toast(t,e=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${he(t)}</p>${e?`<small>${he(e)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(t){let e=this.list()[t];if(e===void 0||!this.open_(e))return;this.v.choose(e),this.show("")}placed(){let t=this.v.game.defs.builds[this.v.placing];if(!t.shot||t.most)this.cancel()}show(t){if(this.open=t,t!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((t,e)=>t.hidden?[]:[e])}mine(t){let e=this.v.game.defs.builds.findIndex((n)=>n.id===t);return Object.values(this.s.b).filter((n)=>n[0]===e&&n[5]===this.v.you&&n[7]).length}open_(t){let e=this.v.game.defs.builds[t];return(!e.need||this.mine(e.need)>0)&&(!e.most||Object.values(this.s.b).filter((n)=>n[0]===t&&n[5]===this.v.you).length<e.most)}update(t){this.s=t;let e=this.v,{you:n,game:i}=e,s=i.defs,r=n>=0&&!t.over,o=i.info(t,e),a=t.r[n],l=r?i.grab?.(t,e)??null:null;if(this.el(".b-top").hidden=t.over,t.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(a?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${a.map((f,g)=>`<span class="good">${Dc[g]}${f}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${he(o.title)}</b><small>${he(o.text)}</small></span></div>`+(a?`<div class="chip" aria-label="Herzen">${c_(t.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||e.placing>=0||!!this.open;let c=n>=0?t.h[n][8]:0;if(this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0),this.el(".b-grab").hidden=!l,l){let f=this.el(".b-grab button");if(f.dataset.c=l.c,this.set(".b-grab button",`${he(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||e.placing>=0)e.placing=-1,this.open=""}let h=r&&!l?i.tip(t,e):"";if(h!==this.tipText)this.tipText=h,this.tipUntil=performance.now()+14e3,this.set(".b-tip",h?`<p>${he(h)}</p>`:"");this.el(".b-tip").hidden=!h||performance.now()>this.tipUntil||!!this.open||e.placing>=0;let u=this.el(".b-list");if(u.hidden=n>=0,n<0)this.set(".b-list",t.h.map((f,g)=>`<div class="${f[5]?"out":""}"><span class="dot" style="background:${dn[e.lobby.seats[g]?.color??7]}"></span><span>${he(e.name(g))}</span><small>${t.k[g][0]} erlegt</small></div>`).join(""));let d=this.el(".b-mode");if(d.hidden=!(r&&e.placing>=0&&!this.open),!d.hidden){let f=s.builds[e.placing],g=f.size===1&&!f.shot&&!f.lure;this.set(".b-mode",`<div><b>${he(f.name)}</b>${$o(Go(f,0,this.factor(e.placing,0)),a)} ${g?"Felder antippen oder Linie ziehen":f.vein?"Goldader antippen":f.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(t,e,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,t,e,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}build(t){let e=this.el(".b-build");if(e.hidden=!t||this.open!=="build",e.hidden)return;let n=this.s.r[this.v.you],i=`<header><h2>Was baust du?</h2><button data-b="close" aria-label="Schließen">×</button></header><div class="b-grid">${this.list().map((s,r)=>{let o=this.v.game.defs.builds[s],a=Go(o,0,this.factor(s,0)),l=this.open_(s),c=l?"":o.need&&!this.mine(o.need)?"braucht Werkstatt":"schon gebaut";return`<button data-b="pick" data-n="${r}" data-k="${s}" class="${l&&dr(n,a)?"":"no"}"${l?"":" disabled"} title="${he(o.text)}"><kbd>${r<10?(r+1)%10:""}</kbd>${he(o.name)}<span class="price">${c?`<small>${c}</small>`:$o(a,n)}</span></button>`}).join("")}</div>`;if(this.set(".b-build",i))for(let s of e.querySelectorAll("[data-k]"))s.querySelector("kbd").after(sf(this.icons[Number(s.dataset.k)][0]))}sheet(t){let e=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(e.hidden=!t||this.open!=="goods"&&!(this.open==="pick"&&n.picked),e.hidden)return;let r=i.r[n.you],o=n.game.lab(i,n),a=(M)=>`<header><h2>${M}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=e.scrollTop,c=()=>`<ul>${s.goods.flatMap((M,E)=>s.goods.map((x,w)=>E===w?"":`<li><span>${Ho[0]} ${M} gegen ${Ho[1]} ${x}</span><button data-b="trade" data-a="${E}" data-n="${w}"${o&&r[E]>=Ho[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let M=n.lobby.seats.map((E,x)=>x===n.you?"":`<li><span><b>${he(E.name)}</b>${i.r[x].map((w,y)=>`${w} ${s.goods[y]}`).join(", ")}</span>${s.goods.map((w,y)=>`<button data-b="gift" data-a="${x}" data-n="${y}" aria-label="${Cc} ${s.goods[y]} schenken"${r[y]>0?"":" disabled"}>${Dc[y].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${a("Vorräte")}<p>${Cc} verschenken: auf den Rohstoff tippen.</p><ul>${M}</ul><p style="margin-top:12px">${o?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${o?c():""}`))e.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],f=h[5]===n.you,g=u.cost[d+1]?Go(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,_=f?Object.values(i.b).filter((M)=>M[0]===h[0]&&M[5]===n.you&&M[3]<=d).length:0,m=(M,E,x="")=>{let w=E(d),y=g?E(d+1):void 0;return w===void 0?"":`<span>${M} ${nf(w)}${x}${y!==void 0&&y!==w?` <i>→ ${nf(y)}${x}</i>`:""}</span>`},p=m("Haltbarkeit",(M)=>u.hp[M])+m("Schaden",(M)=>u.shot?.[M].dmg)+m("Reichweite",(M)=>u.shot?.[M].range)+m("Gift je Sekunde",(M)=>u.shot?.[M].burn?.[0])+m("Bremst um",(M)=>{let E=u.shot?.[M].slow?.[0];return E===void 0?void 0:Math.round((1-E)*100)}," %")+m("Gold je Sekunde",(M)=>u.make?.[M][0])+m(`${s.goods[u.take?.good??1]} je Sekunde`,(M)=>u.take?.rate[M])+m("Flickt je Sekunde",(M)=>u.mend?u.mend.share[M]*100:void 0," %")+m("Stacheln",(M)=>u.thorns?.[M]),S=f&&o&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${he(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((M,E)=>{let x=i.tech[n.you][E],w=M.cost[x];return`<li><span><b>${he(M.name)} ${x}/${M.cost.length}</b>${he(M.text)}</span>${w?`<button data-b="tech" data-n="${E}"${dr(r,w)?"":" disabled"}>${$o(w,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",b=n.game.note?.(i,n,n.picked)??"",v=`${a(`${he(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${he(u.text)}${b&&b!=="lab"?` ${he(b)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${f?"":` Gehört ${he(n.name(h[5]))}.`}</p>${u.hp.length>1?`<div class="steps">${u.hp.map((M,E)=>`<figure data-l="${E}"${E===d?' class="on"':E<d?' class="done"':""}><figcaption>${E+1}</figcaption></figure>`).join("")}</div>`:""}<div class="stats">${p}</div>${f?`<div class="row">${g?`<button class="yes" data-b="up"${h[6]<100||!dr(r,g)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${$o(g,r)}`}</button>${_>1?`<button data-b="all"${dr(r,g)?"":" disabled"}>Alle ${_} ausbauen</button>`:""}`:u.hp.length>1?"<button disabled>Höchste Stufe</button>":""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${S}`;if(this.set(".b-sheet",v)){for(let M of e.querySelectorAll(".steps [data-l]"))M.prepend(sf(this.icons[h[0]][Number(M.dataset.l)]));e.scrollTop=l}}}var sf=(t)=>{let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e},c_=(t)=>Array.from({length:ur},(e,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${t>=n+.95?"#ff5470":t>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var Uc=new Ut("#ffffff");class Fc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];me=null;constructor(t){this.game=t;let e=document.createElement("style");e.textContent=Kd,document.head.append(e),window.burg=this}get you(){return this.lobby.you}send(t){window.kit.send({t:"in",...t})}name(t){return this.lobby.seats[t]?.name??"?"}start(t,e){this.lobby=e,this.seen=0,this.land={...t,tiles:zo(t.tiles),zone:zo(t.zone),deco:t.deco?zo(t.deco):void 0},this.taken=new Int32Array(t.w*t.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=0,this.placing=-1,this.picked=0,this.me=null;let n=e.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new Lc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[o,a]of Object.entries({...tf(),...this.game.more}))i.model(o,a);i.model("hero",()=>Qd(this.game.hat)),r.forEach((o,a)=>i.model("m"+a,this.game.mobs[o.id])),s.forEach((o,a)=>{o.hp.forEach((l,c)=>i.model(`b${a}-${c}`,()=>this.game.build(o.id,c),"rise")),i.model("g"+a,()=>this.game.build(o.id,0),"clear")}),this.panel??=new Nc(this),this.panel.icons=s.map((o,a)=>o.hp.map((l,c)=>i.portrait(`b${a}-${c}`,128,1.3,"#ffb52e")))}if(this.stage.build(this.land),this.drawMini(),this.colors=e.seats.map((i)=>new Ut(dn[i.color])),this.stage.eye.x=t.w/2,this.stage.eye.y=t.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}snap(t,e){if(this.lobby=e,this.s=t,e.seats.length!==this.colors.length||this.seen===0)this.colors=e.seats.map((n)=>new Ut(dn[n.color]));for(let n in t.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in t.b){let i=t.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++){let o=(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size;this.taken[o]=Number(n),this.stage.cover(o)}}if(this.picked&&!t.b[this.picked])this.picked=0;for(let n of t.ev)this.happen(n,t);this.panel.update(t)}near(t,e){let n=Math.hypot(t-this.stage.eye.x,e-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(t,e,...n){let i=this.near(t,e);if(i>.06)Ue(n[0],n[1],n[2],n[3],n[4]*i)}float(t,e,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:t,y:e,z:s,text:n,color:i,t:0})}happen(t,e){let[n,i,s,r,o,a]=t,l=this.stage,c=this.game.defs;if(n==="shot"){let h=e.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,f=h[2]+u.size/2,g=this.tower(String(i)),_=this.game.fly[u.id],m=l.height(d,f)+(u.size>1?1.3:1.25+h[3]*.1);if(g.aim=Math.atan2(r-f,s-d),g.kick=1,!_){this.bolts.push({a:[d,m+.15,f],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,f,"sawtooth",1900,240,.16,.06);return}let[p,S,b]=_,v=(u.shot?.[h[3]].splash??0)>0,M=[s,.4,r];if(l.flights.push({kind:p,x0:d,y0:m,z0:f,arc:S*Math.min(1,Math.hypot(s-d,r-f)/5),t:0,time:Math.max(60,o),size:b,to:()=>{let E=this.bodies.get("m"+a);if(E)M[0]=E.x,M[2]=E.y,M[1]=l.height(E.x,E.y)+.45;return M},end:(E,x,w)=>{let y=p==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:p==="poison"?["#8be04a","#c9ff8a"]:p==="mud"?["#6b4a2b","#8a6238"]:v?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(E,x,w,v?12:3,v?3.2:1.6,y,v?.14:.07,.5),v)this.play(E,w,"noise",700,90,.28,.16)}}),u.size>1||S>1)this.play(d,f,"noise",420,120,.16,.1);else this.play(d,f,"triangle",520,210,.07,.05)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,o)+.5,o],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),o===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),o===this.you)Nn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Ue("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${o} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Ue("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Ue("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(t,e,this)}tower(t){let e=this.towers.get(t);if(!e)this.towers.set(t,e={aim:.6,kick:0,hit:0,hp:100});return e}draw(t,e,n,i,s,r){if(!this.stage)return;let o=this.stage,a=innerWidth,l=innerHeight,c=l>a&&this.you>=0,h=c?l-e.h:0,u=this.game.defs;this.size={w:a,h:l,lift:h*.62},o.begin(),i.h.forEach((g,_)=>{let m=n.h[_]??g,p=Math.hypot(g[0]-m[0],g[1]-m[1])>3,S=p?g[0]:Hi(m[0],g[0],s),b=p?g[1]:Hi(m[1],g[1],s),v=this.body("h"+_,S,b,g[4],r,7.5),M=g[3];if(_===this.you)this.me={x:S,y:b};let E=this.standing(S,b),x=M>1?1-Vi()*(M===4?2.4:1.8)%1:0;if(M>1&&x<.12&&v.act<=0){v.act=.3;let y=S+Math.cos(g[2])*.7,R=b+Math.sin(g[2])*.7;o.burst(y,E+.5,R,2,1.3,M===2?["#c99a5c","#7da044"]:M===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(S,b,M===2?"noise":"triangle",M===2?800:900,M===2?200:500,.06,.07)}if(v.act-=r,!(g[6]&&!g[5]&&Math.sin(Vi()*22)>.2))o.at("hero").add(S,E,b,-Ec(m[2],g[2],s),1,this.colors[_]??Uc,v.phase,v.walk,x,v.hit,1,g[5]&&this.game.lies?1.35:0);if(g[7]&&Math.random()<r*30)o.burst(S,.1,b,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let g in i.m){let _=i.m[g],m=n.m[g]??_,p=Hi(m[1],_[1],s),S=Hi(m[2],_[2],s),b=u.mobs[_[0]],v=this.body("m"+g,p,S,_[4],r,4.6/Math.sqrt(b.size+.2));if(d.add("m"+g),_[5]&16&&v.act<=0)v.act=1;if(v.act>0)v.act=Math.max(0,v.act-r*2.6);let M=_[5]&1?this.game.muddy?3:1.2:_[5]&2?2.2:Math.min(1,v.hit),E=o.height(p,S)+(b.fly?1.25+Math.sin(Vi()*2.5+Number(g))*.12:0);if(o.at("m"+_[0]).add(p,E,S,-Ec(m[3],_[3],s),1,Uc,v.phase,v.walk,v.act,M,1,_[5]&4?Math.sin(Vi()*30)*.05:0),_[5]&8){if(Math.random()<.6)o.burst(p-Math.cos(_[3]),.15,S-Math.sin(_[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(b.size>.8&&v.walk>.5&&Math.sin(v.phase)>.97){let x=this.near(p,S);if(b.size>1)o.shake=Math.max(o.shake,.3*x);this.play(p,S,"sine",62,34,.14,.2)}}for(let g of this.bodies.keys())if(g[0]==="m"&&!d.has(g))this.bodies.delete(g);for(let g in i.b){let _=i.b[g],m=u.builds[_[0]],[p,S]=m.id==="wall"?this.joint(_[1],_[2]):[void 0,0],b=`b${_[0]}-${_[3]}${p===void 0?"":"-"+p}`,v=_[1]+m.size/2,M=_[2]+m.size/2,E=this.tower(g);if(!o.has(b))o.model(b,()=>this.game.build(m.id,_[3],p),"rise");E.kick=Math.max(0,E.kick-r*5),E.hit=Math.max(0,E.hit-r*5);let x=m.size>1&&!m.shot?-1.5708:S*-1.5708;o.at(b).add(v,o.height(v,M),M,x,1,this.colors[_[5]]??Uc,_[7]?1:_[6]/100,E.aim,E.kick,E.hit*.7)}for(let g of this.towers.keys())if(!i.b[g])this.towers.delete(g);let f=i.q[this.you];if(f)for(let g=1;g<f.length;g+=3)this.phantom(f[g],f[g+1],f[g+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),o.render(a,l,r,this.size.lift),this.overlay(t,i,r)}joint(t,e){let{w:n,h:i,tiles:s}=this.land,r=(h,u)=>{if(h<0||u<0||h>=n||u>=i)return 2;let d=this.taken[u*n+h],f=d?this.game.defs.builds[this.s.b[d]?.[0]]:null;return f?f.id==="wall"?2:f.size===1?1:0:s[u*n+h]===8||s[u*n+h]===5?2:0},o=r(t+1,e),a=r(t,e+1),l=r(t-1,e),c=r(t,e-1);return Hd(o+Math.min(l,1)>1&&o>0,a+Math.min(c,1)>1&&a>0,l+Math.min(o,1)>1&&l>0,c+Math.min(a,1)>1&&c>0)}phantom(t,e,n,i){let s=this.game.defs.builds[t].size/2,r=this.game.defs.builds[t].id==="wall";this.stage.at("g"+t).add(e+s,this.stage.height(e+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[t].shot?-1.5708:r?this.joint(e,n)[1]*-1.5708:0,1,new Ut(i),1,.6,0,0)}standing(t,e){let n=this.taken[Math.floor(e)*this.land.w+Math.floor(t)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(t%1,1-t%1,e%1,1-e%1)*4);return this.stage.height(t,e)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(t,e,n,i,s,r){let o=this.bodies.get(t);if(!o)this.bodies.set(t,o={x:e,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let a=Math.min(.5,Math.hypot(e-o.x,n-o.y)),l=a/Math.max(s,.001);return o.phase+=a*r,o.walk+=(Math.min(1,l/1.2)-o.walk)*Math.min(1,s*10),o.x=e,o.y=n,o.hit=i<o.hp?1:Math.max(0,o.hit-s*7),o.hp=i,o}keep(t,e,n){let i=Math.min(e/2,Math.max(0,n));return Math.max(i,Math.min(e-i,t))}camera(t,e){let n=this.stage.eye,i=(d)=>1-Math.exp(-e*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[f,g]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],_=Math.hypot(f-n.x,g-n.y)>14,m=_?1:i(this.fingers.size?30:9);n.x+=(f-n.x)*m,n.y+=(g-n.y)*m,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=e,s.until<=0||s.mob&&!t.m[s.mob]&&s.until>1.5){let d=1.5,f=s.mob;s.mob="";for(let g in t.m){let _=t.m[g],m=_[5]&16?1.5:0;for(let p in t.m){let S=t.m[p];if(Math.abs(S[1]-_[1])<6&&Math.abs(S[2]-_[2])<6)m+=r[S[0]].size}if(m<1)continue;for(let p in t.b){let S=t.b[p];if(Math.abs(S[1]-_[1])<4&&Math.abs(S[2]-_[2])<4){m+=2;break}}for(let p of t.h)if(!p[5]&&Math.hypot(p[0]-_[1],p[1]-_[2])<6)m+=2;if(g===f)m+=1;if(m>d)d=m,s.mob=g}if(!s.mob){s.i=(s.i+1)%t.h.length;for(let g=0;g<t.h.length&&t.h[s.i][5];g++)s.i=(s.i+1)%t.h.length}s.until=s.mob?6:9}let o=t.m[s.mob],a=[...t.h[s.i]??[]];if(!o&&!a.length)return;if(!o){let d=0,f=0,g=0;for(let _ in t.b){let m=t.b[_];if(m[5]===s.i)d++,f+=m[1],g+=m[2]}if(d>2)a[0]=f/d+.5,a[1]=g/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(o?o[1]:a[0],this.land.w,l-5),h=this.keep(o?o[2]:a[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(t,e,n){return this.stage.screen(t,e,n+this.stage.height(t,e),this.size.w,this.size.h)}ring(t,e,n,i,s,r="",o=2,a=[]){t.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(e+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?t.lineTo(h.x,h.y):t.moveTo(h.x,h.y)}if(t.setLineDash(a),r)t.fillStyle=r,t.fill();t.lineWidth=o,t.strokeStyle=s,t.stroke(),t.setLineDash([])}guide(t,e,n,i,s,r=1.4){let o=this.at(e,n,r),{w:a,h:l,lift:c}=this.size,u=l-c-20,f=Math.max(13,Math.min(18,a/30));if(o.on&&o.x>26&&o.x<a-26&&o.y>96&&o.y<u){bs(t,i,o.x,o.y-8+Math.sin(Vi()*4)*3,f,s),t.fillStyle=s,t.beginPath(),t.moveTo(o.x-6,o.y+5),t.lineTo(o.x+6,o.y+5),t.lineTo(o.x,o.y+13),t.fill();return}if(!this.me)return;let g=Math.atan2(n-this.me.y,e-this.me.x),_=a/2,m=(96+u)/2,p=Math.min((a/2-26-14)/Math.max(.01,Math.abs(Math.cos(g))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(g)))),S=_+Math.cos(g)*p,b=m+Math.sin(g)*p;t.save(),t.translate(S,b),t.rotate(g),t.fillStyle=s,t.strokeStyle="rgba(0,0,0,.6)",t.lineWidth=3,t.beginPath(),t.moveTo(15,0),t.lineTo(-7,-11),t.lineTo(-2,0),t.lineTo(-7,11),t.closePath(),t.stroke(),t.fill(),t.restore();let v=t.measureText(i).width/2+8;bs(t,i,Math.max(v,Math.min(a-v,S-Math.cos(g)*30)),b-Math.sin(g)*26+(Math.abs(Math.sin(g))<.5?20:0),f*.85,s)}bar(t,e,n,i,s,r,o=5){t.fillStyle="rgba(10,8,6,.72)",t.beginPath(),t.roundRect(e-i/2-1,n-1,i+2,o+2,3),t.fill(),t.fillStyle=r,t.beginPath(),t.roundRect(e-i/2,n,Math.max(2,i*s),o,2),t.fill()}overlay(t,e,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&e.b[this.picked]){let r=e.b[this.picked],o=i.builds[r[0]],a=r[1]+o.size/2,l=r[2]+o.size/2,c=o.shot?.[r[3]],h=c?.range??o.take?.reach??o.mend?.reach??o.lure;if(this.ring(t,a,l,o.size*.72,"#ffffff","",3),h)this.ring(t,a,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],o=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.lure;if(this.grid(t,r.size),this.ghost&&o)this.ring(t,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,o,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[a,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+a])this.ring(t,a+1,l+1,1.25+Math.sin(Vi()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(e,this,t);for(let r=this.marks.length-1;r>=0;r--){let o=this.marks[r];if(o.t+=n*2.4,o.t>1){this.marks.splice(r,1);continue}this.ring(t,o.x,o.y,.5*(1-o.t)+.08,`rgba(160,255,140,${1-o.t})`,"",3)}for(let r in e.b){let o=e.b[r],a=i.builds[o[0]];if(o[4]>=99&&o[6]>=100)continue;let l=this.at(o[1]+a.size/2,o[2]+a.size/2,a.size>1?1.9:1.5);if(!l.on)continue;let c=(a.size>1?44:28)*s;if(o[4]<99)this.bar(t,l.x,l.y,c,o[4]/100,o[4]>55?"#8fd65c":o[4]>25?"#ffc640":"#ff5a3c");if(o[6]<100)this.bar(t,l.x,l.y-8,c,o[6]/100,"#7fc8ff",4)}for(let r in e.m){let o=e.m[r],a=this.bodies.get("m"+r),l=i.mobs[o[0]];if(!a||o[4]>=100&&!l.boss)continue;let c=this.at(a.x,a.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(t,c.x,c.y,(20+l.size*42)*s,o[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)bs(t,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}e.h.forEach((r,o)=>{let a=this.bodies.get("h"+o);if(!a)return;let l=this.at(a.x,a.y,1.45+this.standing(a.x,a.y)-this.stage.height(a.x,a.y));if(!l.on)return;if(bs(t,this.name(o),l.x,l.y,Math.max(11,13.5*s),xs(dn[this.lobby.seats[o]?.color??7],.25)),!r[5]&&r[4]<ur)this.bar(t,l.x,l.y+10,34*s,r[4]/ur,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let o=this.bolts[r];if(o.t+=n*5,o.t>=1){this.bolts.splice(r,1);continue}let a=this.stage.screen(o.a[0],o.a[2],o.a[1],this.size.w,this.size.h),l=this.stage.screen(o.b[0],o.b[2],o.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-a.x,l.y-a.y)*.1;for(let[u,d]of[[7*s,`rgba(120,170,255,${.35*(1-o.t)})`],[2.4*s,`rgba(235,245,255,${1-o.t})`]]){t.beginPath(),t.moveTo(a.x,a.y);for(let f=1;f<c;f++)t.lineTo(Hi(a.x,l.x,f/c)+Math.sin(o.seed*7+f*12.9+Math.floor(o.t*4)*3)*h,Hi(a.y,l.y,f/c)+Math.cos(o.seed*5+f*7.7+Math.floor(o.t*4)*5)*h);t.lineTo(l.x,l.y),t.lineWidth=u,t.strokeStyle=d,t.lineJoin="round",t.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let o=this.floats[r];if(o.t+=n*.9,o.t>=1){this.floats.splice(r,1);continue}let a=this.at(o.x,o.y,o.z+o.t*.9);t.globalAlpha=Math.min(1,(1-o.t)*2),bs(t,o.text,a.x,a.y,Math.max(13,16*s),o.color),t.globalAlpha=1}if(!e.over)this.minimap(t,e)}grid(t,e){let n=this.ghost?{x:this.ghost[0]+e/2,y:this.ghost[1]+e/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);t.lineWidth=1;for(let o=r-i;o<=r+i;o++)for(let a=s-i;a<=s+i;a++){let l=o*this.land.w+a,c=Math.hypot(a+.5-n.x,o+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[a,o],[a+1,o],[a+1,o+1],[a,o+1]].map(([u,d])=>this.at(u,d,.03));t.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,t.beginPath(),h.forEach((u,d)=>d?t.lineTo(u.x,u.y):t.moveTo(u.x,u.y)),t.closePath(),t.stroke()}}drawMini(){this.mini=Oc(this.land,this.game.map)}minimap(t,e){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,o=i/this.land.w;this.miniAt={x:s,y:r,s:i},t.save(),t.beginPath(),t.roundRect(s,r,i,i,10),t.globalAlpha=.93,t.fillStyle="#000",t.fill(),t.clip(),t.imageSmoothingEnabled=!1,t.drawImage(this.mini,s,r,i,i),t.globalAlpha=1;for(let a in e.b){let l=e.b[a],c=this.game.defs.builds[l[0]].size;t.fillStyle=dn[this.lobby.seats[l[5]]?.color??7],t.fillRect(s+l[1]*o,r+l[2]*o,Math.max(1.6,c*o),Math.max(1.6,c*o))}if(Math.sin(Vi()*7)>-.3)for(let a of this.game.marks?.(e,this)??[])t.strokeStyle=a.c,t.lineWidth=n?4:2.5,t.beginPath(),t.arc(s+a.x*o,r+a.y*o,n?11:6,0,7),t.stroke();for(let a in e.m){let l=e.m[a],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);t.fillStyle="#ff2a1e",t.beginPath(),t.arc(s+l[1]*o,r+l[2]*o,c,0,7),t.fill()}e.h.forEach((a,l)=>{t.fillStyle=dn[this.lobby.seats[l]?.color??7],t.strokeStyle=l===this.you?"#fff":"#000",t.lineWidth=1.5,t.beginPath(),t.arc(s+a[0]*o,r+a[1]*o,l===this.you?4:n?5:3,0,7),t.fill(),t.stroke()}),t.restore(),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=1.5,t.beginPath(),t.roundRect(s,r,i,i,10),t.stroke()}allowed(t,e,n){let i=this.game.defs.builds[t];return Zd(this.land,(s)=>this.taken[s]>0,i,e,n)&&(this.game.may?.(this.s,this,t,e,n)??!0)}spot(t,e){return this.stage.pick(t,e,this.size.w,this.size.h)}aim(t,e){let[n,i]=this.spot(t,e),s=this.game.defs.builds[this.placing],r=Jd(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[t,e]=this.ghost,n=e*this.land.w+t;if(this.painted.has(n))return;if(!this.allowed(this.placing,t,e)){if(!this.painted.size)this.float(t+.5,e+.5,"geht hier nicht","#ff8f7a",.6),Ue("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:t,y:e}),Nn(10)}choose(t){this.placing=t,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let t=this.game.defs.builds[this.placing];return t.size===1&&!t.shot&&!t.lure}listen(){let t=document.querySelector("#view"),e=this.fingers;t.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{t.setPointerCapture(i.pointerId)}catch{}if(e.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,e.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),t.addEventListener("pointermove",(i)=>{let s=e.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,o=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(e.size===2){let[a,l]=[...e.values()],c=Math.hypot(a.x-l.x,a.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let a=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*a)),this.look.y=Math.max(-16,Math.min(16,this.look.y-o*a*1.2))}});let n=(i,s)=>{let r=e.get(i.pointerId);e.delete(i.pointerId);let o=this.pinch>0;if(!r||o){if(!e.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let a=this.painted.size;if(this.place(),this.painted.size>a)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};t.addEventListener("pointerup",(i)=>n(i,!0)),t.addEventListener("pointercancel",(i)=>n(i,!1)),t.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(t,e){let n=this.miniAt;if(t>n.x&&t<n.x+n.s&&e>n.y&&e<n.y+n.s){let o=this.land.w/n.s;this.go((t-n.x)*o,(e-n.y)*o);return}let[i,s]=this.spot(t,e),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,o]=this.spot(t,e+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(o)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Ue("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(t,e){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:t,y:e}),this.marks.push({x:Math.floor(t)+.5,y:Math.floor(e)+.5,t:0}),this.look.x=this.look.y=0}input(t){if(t.aEdge)this.panel.menu();if(t.bEdge)this.send({c:"run"});if(Math.hypot(t.x,t.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(t.x*20)/20,y:Math.round(t.y*20)/20}}result(t,e){return this.lobby=e,this.s=t,this.panel.hide(),this.game.result(t,this)}zone(t,e){return this.land.zone[Math.floor(e)*this.land.w+Math.floor(t)]??0}}var Vi=()=>performance.now()/1e3;function Oc(t,e,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:o,veins:a}=t,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=e[o[h]%e.length];c.fillStyle=u===4?n:u===5?xs(d,-.5):u===6?xs(d,-.3):u===8||u===10?"#3b3a3d":u===1?xs(d,-.4):u===3?xs(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of a)c.fillRect(h*2,u*2,4,4);return l}var ys=[{id:"turm",name:"Wachturm",perk:"Türme schießen 25 % weiter"},{id:"tempel",name:"Tempel",perk:"Magie-Türme machen 40 % mehr Schaden"},{id:"schmiede",name:"Schmiede",perk:"Bauen und Ausbauen 20 % billiger"},{id:"bergwerk",name:"Bergwerk",perk:"Zwei Adern, Goldminen bringen 50 % mehr"},{id:"kloster",name:"Kloster",perk:"Gebäude flicken sich von selbst"},{id:"wasser",name:"Wasserburg",perk:"Wassergraben, Mauern halten 50 % mehr aus"},{id:"arena",name:"Arena",perk:"60 % mehr Gold für erlegte Gegner"},{id:"archiv",name:"Archiv",perk:"Forschen ohne Werkstatt und zum halben Preis"}];var rf=2;var of=7,af=["Moor","Frosthang","Wüste","Dornwald"],kc=10.5,Yo=(t,e,n,i)=>Array.from({length:n},(s,r)=>{let o=Math.round(t*e**r);return{dmg:o,...i(o,r)}}),Zo={goods:["Gold","Holz","Stein"],start:[110,80,60],store:{6:110,7:4200,9:260},builds:[{id:"fire",name:"Herdfeuer",text:"Erobert eine Ruine. Nur im Umkreis könnt ihr bauen. Das erste ist umsonst.",size:2,secs:3,socket:!0,hp:[900,1800,3600],cost:[[180,90,90],[140,80,80],[360,180,180]]},{id:"wall",name:"Mauer",text:"Schließt Lücken. Gegner gehen lieber einen Umweg, solange es einen gibt.",size:1,secs:1,hp:[200,520,1200,2700,6e3],cost:[[0,0,7],[8,0,10],[22,0,18],[60,10,32],[140,20,65]]},{id:"bow",name:"Bogenturm",text:"Trifft Boden und Luft. Schwach gegen Panzer.",size:1,secs:2.2,hp:[160,280,460,760,1200],cost:[[40,20,0],[40,20,5],[90,35,12],[190,60,25],[400,110,50]],shot:Yo(9,1.95,5,(t,e)=>({way:"pfeil",range:5.8+e*.25,every:.8,speed:15}))},{id:"mortar",name:"Mörser",text:"Sprengt Gruppen und knackt Panzer. Nur am Boden.",size:1,secs:3.4,hp:[200,340,560,900],cost:[[100,20,40],[120,20,45],[270,40,90],[560,80,170]],shot:Yo(30,2.05,4,(t,e)=>({way:"wucht",range:6.8+e*.3,every:2.2,speed:8,splash:1.5+e*.1,ground:!0}))},{id:"frost",name:"Frostkristall",text:"Bremst alles in der Nähe seines Ziels, auch in der Luft.",size:1,secs:2.8,hp:[150,260,430],cost:[[70,10,35],[95,15,40],[210,25,80]],shot:[[8,.6],[18,.5],[40,.4]].map(([t,e],n)=>({way:"magie",dmg:t,range:5.4+n*.4,every:1.5,speed:12,splash:1.3+n*.25,slow:[e,2.2]}))},{id:"rune",name:"Runenstein",text:"Blitze springen von Gegner zu Gegner. Gut gegen Geister und Dornen.",size:1,secs:3.4,hp:[180,300,500,820],cost:[[120,10,60],[140,10,60],[310,25,110],[640,50,210]],shot:Yo(20,2,4,(t,e)=>({way:"magie",range:5.6+e*.25,every:1.5,speed:0,chain:2+e}))},{id:"kettle",name:"Giftkessel",text:"Wirkt langsam, aber lange. Gut gegen alles mit viel Leben.",size:1,secs:2.8,hp:[170,290,480],cost:[[80,45,10],[110,50,15],[240,100,30]],shot:[[10,9],[22,21],[48,48]].map(([t,e],n)=>({way:"magie",dmg:t,range:5+n*.4,every:1.7,speed:9,splash:1.1+n*.2,burn:[e,4],ground:!0}))},{id:"shop",name:"Werkstatt",text:"Schaltet die Balliste, Forschung und Tauschen frei.",size:2,secs:5,most:1,hp:[360],cost:[[80,60,40]]},{id:"bolt",name:"Balliste",text:"Sehr weit, sehr hart, langsam. Gut gegen Trolle und Könige.",size:1,secs:4,need:"shop",hp:[200,340,560,900],cost:[[150,60,30],[180,60,35],[380,120,70],[760,220,130]],shot:Yo(85,2.1,4,(t,e)=>({way:"pfeil",range:9+e*.5,every:2.7,speed:22}))},{id:"mine",name:"Goldmine",text:"Muss auf eine Goldader.",size:2,secs:4,vein:!0,hp:[280,440,720,1150],cost:[[0,40,0],[60,30,10],[150,60,25],[330,110,50]],make:[[2.4,0,0],[4.4,0,0],[7.5,0,0],[12,0,0]]},{id:"saw",name:"Sägewerk",text:"Fällt Bäume im Umkreis.",size:2,secs:4,hp:[260,420,700],cost:[[35,10,10],[55,25,10],[130,55,25]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:7.5}},{id:"quarry",name:"Steinmetz",text:"Trägt Schutthaufen im Umkreis ab. Der Platz wird frei.",size:2,secs:4,hp:[280,450,750],cost:[[35,20,0],[60,30,5],[140,60,15]],take:{tile:9,good:2,rate:[1.4,2.5,4.2],reach:8.5}},{id:"hut",name:"Bauhütte",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[280,450,720],cost:[[70,40,30],[120,50,40],[260,90,80]],mend:{share:[.008,.015,.026],reach:5.5}}],mobs:[{id:"slime",name:"Schlickling",hp:78,speed:1.9,size:.42,dmg:14,every:1.2,gold:8,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"blob",name:"Schlicktropfen",hp:24,speed:2.5,size:.25,dmg:5,every:1,gold:2,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"wolf",name:"Frostwolf",hp:48,speed:3.5,size:.4,dmg:12,every:.9,gold:7,bite:1,soft:{pfeil:1.2}},{id:"troll",name:"Eistroll",hp:420,speed:1.5,size:.75,dmg:70,every:1.8,gold:38,bite:2,big:!0,soft:{pfeil:.85,magie:1.25}},{id:"beetle",name:"Panzerkäfer",hp:100,speed:2.05,size:.48,dmg:22,every:1.3,gold:11,bite:1,soft:{pfeil:.45,wucht:1.4}},{id:"scorpion",name:"Dünenskorpion",hp:300,speed:2.1,size:.7,dmg:48,every:1.3,gold:32,bite:1.5,big:!0,soft:{pfeil:.6,wucht:1.25}},{id:"thorn",name:"Dornling",hp:92,speed:2.3,size:.42,dmg:17,every:1.1,gold:9,bite:1,soft:{magie:1.3,wucht:.8}},{id:"raven",name:"Aschenkrähe",hp:46,speed:2.9,size:.35,dmg:11,every:1,gold:9,bite:.5,fly:!0},{id:"ghost",name:"Mauergeist",hp:130,speed:1.8,size:.42,dmg:24,every:1.4,gold:16,bite:1,fly:!0,soft:{pfeil:.35,magie:1.6}},{id:"king",name:"Steinkönig",hp:6500,speed:1.25,size:1.35,dmg:320,every:2.2,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.8,wucht:1.1}}],techs:[{id:"dmg",name:"Scharfe Spitzen",text:"Türme +18 % Schaden",cost:[[90,30,20],[220,70,50],[480,150,100],[950,280,200]]},{id:"wall",name:"Alter Mörtel",text:"Gebäude +22 % Haltbarkeit",cost:[[70,20,60],[180,50,130],[400,100,260],[820,200,450]]},{id:"yield",name:"Gute Werkzeuge",text:"Minen, Sägewerke, Steinmetze +20 %",cost:[[90,40,20],[220,90,50],[460,180,100]]},{id:"hero",name:"Langbogen",text:"Ihr selbst schießt 60 % stärker und lauft 6 % schneller",cost:[[60,30,10],[150,60,20],[320,120,50],[650,240,100]]}]};var lf=9;var cf=[{id:"vierlande",name:"Vier Lande",water:1,rough:1,hills:1},{id:"flut",name:"Nach der Flut",water:2.1,rough:.8,hills:.7},{id:"hochland",name:"Hochland",water:.4,rough:1.35,hills:1.9}];var h_=[["    #####    ","  ##^^^^##r  "," #^^^^^^^^#r "," #^^VV^^^^#  ","#^^^VV^^^^^# ","#^^^^^SS^^^# ","#^^^^^SS^^^# ","#^^^^^^^^^^# "," #^^^^^^^^#  "," r#^^^^^^#r  ","  ###^^##r   ","    r^^r     "],[" ##..#####..## "," #...........# ","r#.o..o.o..o.#r","r#...........# "," #X....SS..VV# ","  .....SS..VV# "," #...........# "," #.o..o.o..o.#r"," #...........#r"," ##r#######r## "],["########r    ","#......#rr   ","#.VV...######","#.VV........#","#F.....#....#","####.###.SS.#"," r#......SS.#","  #......#..#","rr..........#"," r#......#..#","  ###..#####r","    r..r     "],["  ######### "," ##......## ","##.VV..VV.##","#..VV..VV..#","#..........#","#r...SS...r#","##...SS...##"," #........# "," ##......## ","  ##r..r##  ","   #r..r#   "],["######.######","#...........#","#.C.C.C.C.C.#","#...r...r...#","#.C.......C.#","#.....SS....#","......SS.....","#.C.......C.#","#...r.VVr...#","#.C.C.VVC.C.#","#...........#","#############"],[" ~~~~~..~~~~~~ ","~~~####..####~~","~~##........##~","~~#..VV......#~","~~#..VV...r..#~","~~#.....SS...#~","~~#.r...SS...#~","~~#..........#~","~~##........##~","~~~#####..###~~"," ~~~~~~~..~~~~ "],["    ###..###    ","  ###......###  "," ##..........## "," #............# ","#.....r........#","#..........VV..#",".......SS..VV...",".......SS.......","#..............#","#....r.........#"," #.........r..# "," ##..........## ","  ###......###  ","    ###..###    "],["############ ","#..........# ","#.BBBB.BBB.#r","#..........#r","#.BBB..SS... ","#......SS... ","#.BBB......# ","#.......VV.# ","#.BBBB..VV.#r","#..........# ","#####..##### "]],u_=(t,e)=>{let n=t;for(let i=0;i<e;i++)n=Array.from({length:n[0].length},(s,r)=>n.map((o)=>o[r]).reverse().join(""));return n},d_=(t)=>t<=4?74:t<=6?82:90;function hf(t,e,n){let i=cf.find((y)=>y.id===t)??cf[0],s=fi(n),r=d_(e),o=r/2,a=new Uint8Array(r*r),l=new Uint8Array(r*r),c=new Uint8Array(r*r),h=[],u=(y,R)=>R*r+y;for(let y=0;y<r;y++)for(let R=0;R<r;R++){let C=u(R,y),P=R+.5-o,D=y+.5-o,L=Math.hypot(P,D),U=Math.atan2(D,P)+(Me(R/8,y/8,n)-.5)*.9,k=L<7+Me(R/4,y/4,n+7)*3?4:U<-Math.PI/2||U>Math.PI?0:U<0?1:U<Math.PI/2?2:3;l[C]=k;let O=Math.min(R,y,r-1-R,r-1-y);if(O<2+Me(R/4,y/4,n+5)*2){a[C]=k===0&&O<2?4:5;continue}if(k===4){if(a[C]=L<7.5?3:0,L<7.5)c[C]=L<3.4?3:1;continue}let Z=Me(R/6,y/6,n+1),W=Me(R/5+50,y/5,n+2),Y=Me(R/8,y/8+50,n+3),at=[.3,.16,.05,.12][k]*i.water,lt=[.03,.13,.08,.03][k]*i.rough,tt=[.26,.27,.1,.42][k],et=[.02,.2,.2,.1][k]*i.hills;if(Z>1-at-.1)a[C]=4;else if(k===0&&Z>.62-at*.3)a[C]=1;else if(Y>1-lt-.1)a[C]=5;else if(W>1-tt-.1&&s()<(k===2?.5:.84))a[C]=6;else if(Me(R/9+20,y/9+20,n+4)>.86-et)a[C]=2}let d=(y,R,C=0)=>{a[y]=R,c[y]=C};for(let y=4;y<r-4;y++)for(let[R,C]of[[y,4],[y,r-5],[4,y],[r-5,y]])if(Me(R/5,C/5,n+9)>.3)d(u(R,C),8,1);let f=Math.floor(o),g=Math.floor(s()*4);for(let y=0;y<4;y++)for(let R=7;R<f-4;R++)for(let C=-3;C<=2;C++){let P=y<2?f-1-R:f+R,D=y%2?P:f+C,L=y%2?f+C:P,U=u(D,L);if(!(C===-3||C===2)){d(U,3,1);continue}if(a[U]>=4)d(U,0);if((R-8)%3||R>f-8)continue;if(y===g&&C===-3)d(U,10),h.push([D+.5,L+.5,4,y%2]);else{let O=s();if(O<.72)d(U,10,6);else if(O<.9)d(U,9)}}for(let y=0;y<4;y++){let R=y<2?6:r-7,C=y%2===1;for(let P of[-3,2])d(C?u(R,f+P):u(f+P,R),10);h.push(C?[R+.5,f,5,1]:[f,R+.5,5,0])}for(let[y,R,C]of[[-6,-6,3],[5,-6,2],[-6,5,2],[5,5,3]])d(u(f+y,f+R),10),h.push([f+y+.5,f+R+.5,C,y<0?0:2]);let _=[0,1,2,3,4,6,7];for(let y=_.length-1;y>0;y--){let R=Math.floor(s()*(y+1));[_[y],_[R]]=[_[R],_[y]]}_.splice(Math.floor(s()*2),0,5);let m=(y)=>y===1||y===4||y===7,p=()=>{let y=[],R=(P,D,L,U)=>P>6&&D>6&&P+L<r-6&&D+U<r-6&&Math.hypot(Math.max(0,Math.abs(P+L/2-o)-L/2),Math.max(0,Math.abs(D+U/2-o)-U/2))>9&&(P>f+3||P+L<f-3)&&(D>f+3||D+U<f-3)&&!S.some((k)=>{let O=Math.max(P-k.x,0,k.x-P-L),Z=Math.max(D-k.y,0,k.y-D-U);return Math.hypot(O,Z)<k.r+1.6})&&![[6,6],[r-7,6],[r-7,r-7],[6,r-7]].some(([k,O])=>Math.hypot(Math.max(P-k,0,k-P-L),Math.max(D-O,0,O-D-U))<5)&&!y.some(([k,O,Z,W])=>P<k+Z+1&&k<P+L+1&&D<O+W+1&&O<D+U+1),C=(P,D,L,U)=>{y.push([P,D,L,U]);for(let k=D-1;k<=D+U;k++)for(let O=P-1;O<=P+L;O++){let Z=u(O,k);if(a[Z]>=4||a[Z]===2)d(Z,0)}};for(let P of[0,1,0,7])for(let D=0;D<60;D++){let L=8+Math.floor(s()*(r-18)),U=8+Math.floor(s()*(r-18));if(!R(L,U,2,2))continue;C(L,U,2,2);for(let[k,O]of[[0,0],[1,0],[0,1],[1,1]])d(u(L+k,U+O),10);h.push([L+1,U+1,P,Math.floor(s()*4)]);break}for(let P=0;P<r*9;P++){let D=4+Math.floor(s()*5),L=4+Math.floor(s()*4),U=7+Math.floor(s()*(r-14-D)),k=7+Math.floor(s()*(r-14-L));if(!R(U,k,D,L))continue;C(U,k,D,L);let O=[];for(let et=0;et<D;et++)O.push([et,0],[et,L-1]);for(let et=1;et<L-1;et++)O.push([0,et],[D-1,et]);let Z=D>6?3+Math.floor(s()*(D-6)):-1,W=1+Math.floor(s()*(L-2)),Y=1+Math.floor(s()*(D-2)),at=Y===Z?Y-1:Y,lt=s()<.5?0:L-1,tt=s()<.5?1+Math.floor(s()*(L-2)):-1;for(let et=1;et<L-1;et++)for(let ut=1;ut<D-1;ut++){let Tt=s();d(u(U+ut,k+et),ut===Z&&et!==W?8:Tt<.05?6:Tt<.12?9:0,ut===Z&&et!==W?0:2)}for(let[et,ut]of O){if(ut===lt&&et===at||et===D-1&&ut===tt){d(u(U+et,k+ut),0,2);continue}let Tt=Me((U+et)/2.6,(k+ut)/2.6,n+11);d(u(U+et,k+ut),Tt>.24?8:Tt>.17?9:0,Tt>.24?0:0)}}},S=[],b=[],v=[];_.forEach((y,R)=>{let C=Math.floor(R/2),P=-Math.PI+(C+.5)*(Math.PI/2)+(R%2?.4:-.4)+(s()-.5)*.12,D=r*(.315+s()*.05),L=Math.floor(s()*4),U=u_(h_[y],L),k=U.length,O=U[0].length,Z=(dt,rt)=>Math.max(5,Math.min(r-5-rt,Math.round(dt-rt/2))),W=Z(o+Math.cos(P)*D,O),Y=Z(o+Math.sin(P)*D,k),at={x:0,y:0,r:Math.max(O,k)/2,kind:y,gates:[],inner:[]},lt=!1,tt=[];for(let dt=Y-2;dt<Y+k+2;dt++)for(let rt=W-2;rt<W+O+2;rt++){let St=u(rt,dt);if(a[St]>=4&&a[St]!==10&&Me(rt/2,dt/2,n)<.75)d(St,0)}for(let dt=0;dt<k;dt++)for(let rt=0;rt<O;rt++){let St=U[dt][rt],zt=u(W+rt,Y+dt);if(St===" ")continue;let Dt=y===3||y===0?0:2,Yt=[2,3,0,0,0,2,5,3][y];if(St==="#")d(zt,8,Yt);else if(St==="B")d(zt,8,4);else if(St==="C"||St==="o")d(zt,10,6);else if(St==="r")d(zt,9,Dt);else if(St==="F"||St==="X")d(zt,10),h.push([W+rt+.5,Y+dt+.5,St==="F"?6:3,L]);else if(St==="^"||St==="~")d(zt,St==="^"?2:4);else if(St==="V")d(zt,7);else d(zt,0,Dt);if(St==="V"&&!tt.some(([N,J])=>rt-N<2&&rt>=N&&dt-J<2))b.push([W+rt,Y+dt]),tt.push([rt,dt]);if(St==="S"&&!lt)lt=!0,v.push([W+rt,Y+dt]),at.x=W+rt+1,at.y=Y+dt+1}let et=(dt)=>{let rt=dt%r-W,St=Math.floor(dt/r)-Y;return rt>0&&St>0&&rt<O-1&&St<k-1&&U[St][rt]!==" "&&U[St][rt]!=="~"},ut=[u(at.x,at.y)],Tt=new Set(ut);for(let dt of ut)for(let rt of[1,r,-1,-r]){let St=dt+rt;if(!Tt.has(St)&&et(St)&&a[St]<4)Tt.add(St),ut.push(St)}if(at.inner=ut,m(y))for(let dt=-3;dt<3;dt++)for(let rt=-3;rt<3;rt++){let St=u(at.x+rt,at.y+dt);if(a[St]===0&&c[St]===2&&Math.hypot(rt+.5,dt+.5)<3)c[St]=3}S.push(at)}),p();let M=[[6,6],[r-7,6],[r-7,r-7],[6,r-7]],E=u(Math.floor(o),Math.floor(o));for(let[y,R]of M)for(let C=-2;C<=2;C++)for(let P=-2;P<=2;P++)a[u(y+P,R+C)]=0;let x=a.slice();$d(a,r,E,[...M.map(([y,R])=>u(y,R)),...S.map((y)=>u(y.x,y.y))],!0);for(let y=0;y<r*r;y++)if(a[y]!==x[y])c[y]=a[y]===3?c[y]||1:0;for(let y of S){y.inner=y.inner.filter((R)=>a[R]<4);for(let R of y.inner)if(a[R]===3)a[R]=0;Yd(a,r,E,y)}let w=Array.from({length:Math.max(8,e)},(y,R)=>{let C=R/Math.max(8,e)*Math.PI*2;return[o+Math.cos(C)*3,o+Math.sin(C)*3]});return{w:r,h:r,tiles:a,zone:l,veins:b,sockets:v,spots:S,starts:w,doors:M,deco:c,relics:h.filter(([y,R,C,P])=>(C===5?[-3,2]:[0]).every((D)=>{let L=u(Math.floor(y)+(P%2?0:D),Math.floor(R)+(P%2?D:0));return a[L]===10&&!c[L]}))}}var ne="#bdac86",Xt="#cfbf9b",Fe="#94855f",Bc="#71644c",jn="#3d352b",De="#3d8780",mi="#6f9a82",tn="#b8704a",pi="#7a5a3c",Fn="#9b7750",gi="#efe3c2",Xi=(t)=>{let e=Math.sin(t*127.1+11.3)*43758.5;return e-Math.floor(e)},$e=(t)=>{t(1),t(-1)};var uf=[.42,1,1.72,1.9],zc={0:.46,1:.86,2:.64,3:.52,5:.6};function Ms(t,e,n,i,s,r,o,a){let l=Xi(a*3.7);if(e===1)t.brick(r*.96,.1,o*1.06,"#f3f8fc",n,i+.03,s,{},.045);else if(e===2){if(l>.5)t.ball(.3,"#dfbd7e",n+(l-.75)*.6,.02,s+o*.62,{s:[1.5,.55,1]})}else if(l>(e===4?.6:.3)){let c=e===3?"#4d5f2c":"#5f7f3c",h=e===3?"#7d8a40":"#98b75c";if(t.ball(.2,c,n+(l-.6)*.5,i,s,{top:h,s:[1.25,.4,o/.4*.9]}),l>.7)for(let u=0;u<4;u++){let d=n-r*.36+(u+Xi(a*3+u)*.8)*r*.2,f=i*(.15+Xi(a*5+u)*.6);t.box(.045,f,.03,c,d,i-f/2,s+o/2+.03);for(let g=.1;g<f;g+=.15)t.box(.12,.09,.03,(u+Math.round(g*9))%2?c:h,d+(Xi(g*50+u)-.5)*.08,i-g,s+o/2+.05,{rot:[.2,0,.785]})}}}function f_(t,e,n,i,s){let r=new gt,o=zc[e],a=uf[t]*(e===2?1.35:1),l=(d)=>Xi(i*17+t*5+d),c=t===2?a*.42:a;if(r.box(s,.16,o+.12,Fe,0,.08,0),!(t===2||e===5&&t===3))r.box(s,a,o,ne,0,a/2,0);else{let d=e===5?.3:c,f=s*.3,g=a*.72;r.box(s,d,o,ne,0,d/2,0).box(.03,g,o*.5,jn,0,g/2,0,{s:[f*2/.03,1,.1]}),$e((_)=>r.box(s/2-f,a-d,o,ne,_*(s/4+f/2),d+(a-d)/2,0)),r.brick(f*2+.16,.08,o+.14,Xt,0,d+.02,0,{},.02);for(let _=0;_<5;_++){let m=_/4*Math.PI;r.box(.13,.17,o+.07,_%2?Fe:Xt,Math.cos(m)*(f+.03),g-.16+Math.sin(m)*.19,0,{rot:[0,0,m-1.571]})}r.box(s,a-g-.02,o,ne,0,(a+g)/2+.06,0)}if(t===3&&e!==1)r.box(s,.15,o+.03,De,0,a*.78,0),$e((d)=>r.box(s,.045,o+.09,Xt,0,a*.78+d*.1,0)),$e((d)=>{for(let f=0;f<3;f++)if(l(f+d*4)>.4)r.box(.09,.09,.02,gi,(f-1)*s*.3,a*.78,d*(o/2+.02),{rot:[0,0,.785]})});if(e===1){if(r.box(s,.1,o+.06,Xt,0,a*.55,0),t>0)$e((d)=>r.box(.2,a*.9,.1,Fe,0,a*.45,d*(o/2+.03)))}if(e===2&&t===3)$e((d)=>r.box(.1,.5,.03,jn,0,a*.5,d*(o/2+.005)));$e((d)=>{for(let f=0;f<2+t;f++){let g=l(f*3+d*7),_=(l(f+d)-.5)*s*.8,m=.24+g*Math.max(.05,c-.45);r.box(.2,.1,.04,g>.5?Xt:Fe,_,m,d*(o/2+.005))}if(e===0&&t!==0&&l(20+d)>.45)for(let f=0;f<4;f++)r.box(.15,.065,.02,f%2?tn:"#a3603f",f%2*.1-.2*d,.34+f*.075,d*(o/2+.004))});let u=Math.round(s*4);for(let d=0;d<u;d++){let f=l(d*5+2),g=f*(t===0?.3:.44)-.1;if(g>.03)r[f>.55?"brick":"box"](s/u+.005,g+.08,o*(.72+l(d)*.26),f>.6?Xt:ne,(d+.5)*(s/u)-s/2,a+g/2-.02,(l(d+9)-.5)*.08,{},.03)}return Ms(r,n,0,a+.02,0,s,o,i+t*7+e),r}function p_(t,e,n,i,s){let r=new gt,o=zc[e]+(e===1?.2:.1),a=uf[t]*(e===2?1.35:1)+.07;r.box(o+.14,.2,o+.14,Fe,0,.1,0).brick(o,a,o,ne,0,a/2,0,{},.03);for(let l=0;l*.34+.34<a;l++)r.box(o+.05,.15,o+.05,l%2?Xt:ne,0,.36+l*.34,0);if(t===3)r.brick(o+.14,.1,o+.14,Xt,0,a+.02,0,{},.03);if(r.brick(o*.55,.22,o*.7,Xt,-o*.16,a+.12,o*.08,{rot:[0,i,.06]},.04),i%2)r.brick(o*.4,.16,o*.4,ne,o*.24,a+.06,-o*.2,{rot:[.1,.5,0]},.04);if(s)r.brick(.34,.24,.28,Xt,o*.72,.12,o*.5,{rot:[.1,.7,0]},.04).brick(.24,.18,.22,ne,-o*.6,.09,o*.72,{rot:[0,.3,.1]},.04);return Ms(r,n,0,a+.05,0,o,o,i+t*3),r}var vs=(t,e,n,i,s,r,o=Xt,a={})=>t.cyl(e,e,n,10,o,i,s,r,{jitter:.16,...a});function m_(t,e){let n=new gt().brick(.72,.14,.72,Fe,0,.07,0,{},.03).cyl(.29,.33,.1,12,Xt,0,.19,0),i=[5,3,1][t];for(let r=0;r<i;r++)vs(n,.235-r*.006,.4,0,.44+r*.41,0,r%2?ne:Xt),n.cyl(.215,.215,.02,10,Fe,0,.645+r*.41,0);let s=.24+i*.41;if(t===0)n.cyl(.33,.23,.14,10,De,0,s+.07,0).brick(.66,.13,.66,Xt,0,s+.2,0,{},.03),$e((r)=>n.cyl(.1,.1,.68,8,Xt,r*.27,s+.1,0,{rot:[1.571,0,0]})),n.brick(.44,.16,.5,ne,.05,s+.34,0,{rot:[0,.2,.05]},.04),Ms(n,e,0,s+.43,0,.5,.5,5);else{if(n.cyl(.05,.225,.2,7,ne,.06,s+.08,.03),vs(n,.22,.4,.5,.2,.34,ne,{rot:[1.571,0,.5]}),t===2)vs(n,.22,.42,.28,.2,.72,Xt,{rot:[1.571,0,.35]}),vs(n,.2,.34,-.5,.18,.3,Xt,{rot:[1.571,0,-.7]});Ms(n,e===1?4:e,0,s,0,.4,.4,9+t)}return n}function g_(t){let e=new gt,n=(o)=>Xi(t*23+o),i=[4,3,2][t%3],s=i*.4+.1,r=[tn,De,gi,"#8c6a3f","#c9a860"];e.box(1,.12,.56,Fe,0,.06,0).box(1,s,.08,Bc,0,s/2,0),$e((o)=>e.brick(.09,s+n(o+2)*.3,.52,ne,o*.46,s/2+.05,0,{},.02));for(let o=0;o<i;o++){let a=.12+o*.4,l=o===i-1||n(o)>.75;e.box(l?.5:.9,.055,.5,Xt,l?-.2:0,a+.37,0,{rot:[0,0,l?-.16:0]}),$e((c)=>{for(let h=0;h<6;h++){let u=n(o*11+h*3+c*2);if(u<.3)continue;let d=r[Math.floor(u*50)%5],f=-.36+h*.145;if(u>.8)e.cyl(.05,.05,.19,7,gi,f,a+.06,c*.14,{rot:[1.571,0,0]});else e.box(.085,.2+u*.1,.17,d,f,a+.13+u*.05,c*.14,{rot:[0,0,u>.66?.28:0]})}})}return e}var Jo=(t,e,n,i,s,r=tn)=>t.brick(.2,.045,.28,r,e,n,i,s,.015).box(.13,.05,.03,"#7f4a30",e,n+.003,i,s),Ko=(t,e,n,i,s,r,o={})=>{let a=(c)=>n+c*s,l={...o,pivot:[0,0,0]};t.cyl(.14*s,.07*s,.2*s,9,r,e,a(.1),i,l).cyl(.07*s,.14*s,.13*s,9,r,e,a(.265),i,l).cyl(.085*s,.065*s,.07*s,9,r,e,a(.36),i,l).cyl(.142*s,.142*s,.035*s,9,r===tn?gi:De,e,a(.19),i,l)},x_=(t,e,n,i)=>{for(let s=0;s<5;s++){let r=s*1.3;t.box(.11,.025,.08,s%2?i:"#9a5b3c",e+Math.cos(r)*.17,.03+s%2*.02,n+Math.sin(r)*.15,{rot:[.3,r,.35]})}},b_={shelf:()=>{let t=new gt;$e((e)=>t.brick(.06,1.15+e*.14,.26,pi,-.06,.6,e*.36-.02,{rot:[e*.05+.06,0,.05]},.012));for(let[e,n,i,s]of[[.24,.02,.72,0],[.62,-.28,.52,.13],[.96,.2,.44,-.16]])t.brick(.28,.045,i,Fn,-.05,e,s,{rot:[n,0,0]},.012);return t.brick(.05,.05,.6,Fn,.3,.04,.2,{rot:[0,.7,.04]},.01).box(.13,.2,.06,tn,-.05,.37,-.2).box(.13,.22,.06,De,-.05,.38,-.1,{rot:[.2,0,0]}),Ko(t,-.05,.27,.18,.62,tn),t.cyl(.045,.045,.24,7,gi,.28,.05,-.2,{rot:[1.571,0,.5]}),Jo(t,.42,.04,-.02,{rot:[0,.5,.05]})},fallen:()=>{let t=new gt;$e((e)=>t.brick(1.05,.24,.06,pi,0,.14,e*.32,{rot:[0,.06,.03]},.012));for(let[e,n]of[[-.44,0],[-.1,.2],[.26,-.1]])t.brick(.045,.24,.6,Fn,e,.15,0,{rot:[0,n,n*.6]},.012);for(let e=0;e<4;e++)t.cyl(.045,.045,.24,7,e%2?gi:"#d8c596",.56+e%2*.12,.05,-.3+e*.19,{rot:[1.571,0,e*.9]});return Jo(t,-.27,.1,.05,{rot:[.1,.5,.1]}),Jo(t,.1,.12,-.08,{rot:[.2,1.1,0]},De)},jars:()=>{let t=new gt;return Ko(t,-.16,0,-.1,1.5,tn),Ko(t,.2,0,-.18,1.1,"#caa26a"),t.cyl(.17,.13,.3,9,tn,.1,.16,.25,{rot:[1.35,0,.6]}).cyl(.12,.12,.02,9,jn,.18,.18,.4,{rot:[1.35,0,.6]}),x_(t,.34,.4,tn),t},table:()=>{let t=new gt().brick(.72,.06,.5,Fn,.02,.28,0,{rot:[0,.1,-.34]},.015);for(let[e,n,i]of[[-.26,.18,.4],[-.26,-.18,.4]])t.box(.06,i,.06,pi,e,i/2,n);return t.box(.34,.06,.06,pi,.44,.04,.26,{rot:[0,.6,0]}),Ko(t,.46,0,-.2,.8,"#caa26a"),t.cyl(.13,.08,.05,9,mi,.1,.03,.42,{rot:[.2,0,.1]})},bench:()=>new gt().brick(.84,.1,.3,Xt,.04,.32,0,{rot:[0,0,-.07]},.025).brick(.13,.3,.26,ne,-.28,.15,0,{},.02).brick(.13,.24,.26,ne,.3,.12,0,{rot:[0,.2,0]},.02).brick(.2,.12,.2,Xt,.56,.06,.16,{rot:[0,.5,.1]},.03),tablets:()=>{let t=new gt;for(let[e,n,i,s]of[[0,.03,0,.1],[.02,.085,.01,.5],[-.01,.14,0,-.2],[.3,.03,.2,.8],[-.28,.03,.22,2]])Jo(t,e,n,i,{rot:[0,s,0]},n>.1?De:tn);for(let e=0;e<3;e++)t.cyl(.045,.045,.26,7,gi,-.1+e*.13,.05,-.3,{rot:[1.571,0,.3*e]});return t},bust:()=>new gt().brick(.34,.1,.34,Fe,-.16,.05,-.1,{},.02).brick(.3,.34,.28,Xt,.06,.18,.05,{rot:[.5,.6,.35]},.07).brick(.08,.13,.07,ne,.16,.25,.17,{rot:[.5,.6,.35]},.02).brick(.34,.1,.32,De,0,.32,-.03,{rot:[.5,.6,.35]},.03).brick(.15,.1,.13,Xt,.4,.05,-.1,{rot:[0,.4,0]},.03),lamp:()=>{let t=new gt;for(let e=0;e<3;e++){let n=e*2.094;t.rod([Math.cos(n)*.24,0,Math.sin(n)*.24],[0,.62,0],.03,.025,mi)}return t.cyl(.26,.12,.14,10,mi,0,.68,0).cyl(.21,.21,.03,10,"#4a4038",0,.745,0).ball(.05,"#8d8578",.06,.76,.02)},tomb:()=>{let t=new gt().brick(1,.34,.52,ne,0,.17,0,{},.03).box(.86,.02,.38,jn,0,.345,0).brick(.94,.1,.54,Xt,.12,.38,.14,{rot:[.14,.2,0]},.03);return $e((e)=>t.box(.86,.07,.02,De,0,.2,e*.262)),t},anvil:()=>new gt().brick(.34,.3,.3,pi,0,.15,0,{},.03).brick(.5,.13,.2,"#5d646c",.02,.37,0,{},.03).cone(.08,.2,6,"#5d646c",.34,.38,0,{rot:[0,0,-1.571]}).brick(.16,.1,.1,"#4a5058",.4,.05,.3,{rot:[0,.6,0]},.02).rod([.1,.03,.42],[.42,.05,.28],.02,.02,Fn).brick(.14,.05,.08,"#c98a4a",-.3,.03,.28,{},.01).brick(.14,.05,.08,"#c98a4a",-.34,.08,.3,{rot:[0,.5,0]},.01),arms:()=>{let t=new gt().cyl(.27,.27,.05,12,mi,.1,.1,.1,{rot:[.35,0,.1]}).cyl(.08,.08,.04,8,"#c9a860",.1,.145,.115,{rot:[.35,0,.1]});return t.rod([-.5,.03,-.1],[.3,.05,-.4],.02,.02,Fn).cone(.045,.16,5,"#8d98a0",.38,.05,-.43,{rot:[0,.36,-1.571]}),t.rod([-.34,.03,.3],[-.16,.03,.06],.02,.02,Fn)},crate:()=>{let t=new gt().brick(.4,.34,.36,Fn,-.12,.17,-.06,{rot:[0,.2,0]},.015).box(.42,.045,.38,pi,-.12,.24,-.06,{rot:[0,.2,0]}).cyl(.15,.15,.36,9,pi,.3,.15,.18,{rot:[1.571,0,.4]});for(let e of[-.11,.11])t.cyl(.158,.158,.03,9,"#5d646c",.3-e*.4,.15,.18+e,{rot:[1.571,0,.4]});return t.brick(.4,.03,.09,Fn,-.1,.02,.36,{rot:[0,-.4,0]},.01)},oven:()=>new gt().ball(.36,tn,0,.1,0,{s:[1,.95,1],jitter:.1}).cyl(.42,.46,.14,10,Fe,0,.07,0).box(.05,.2,.22,jn,.34,.22,0).cyl(.07,.09,.2,7,"#9a5b3c",-.1,.48,0).brick(.16,.1,.13,tn,.44,.05,.3,{rot:[0,.5,0]},.02),bed:()=>new gt().brick(.95,.07,.5,pi,0,.17,0,{rot:[.05,0,-.1]},.015).brick(.07,.5,.52,Fn,-.46,.25,0,{rot:[0,0,.08]},.015).brick(.7,.05,.46,"#7f9a94",.06,.215,.03,{rot:[.05,.06,-.1]},.02).brick(.18,.08,.34,gi,-.32,.27,0,{rot:[0,0,-.1]},.03),drums:()=>{let t=new gt;return vs(t,.22,.34,-.1,.2,0,Xt,{rot:[1.571,0,.3]}),vs(t,.21,.3,.34,.19,.22,ne,{rot:[1.571,0,1.1]}),t.brick(.44,.14,.44,Xt,-.3,.1,.42,{rot:[.2,.5,.1]},.03)},bones:()=>{let t=new gt().ball(.1,"#e9dfc8",-.2,.09,0,{s:[1.15,.95,1]}).ball(.028,jn,-.11,.1,.04).ball(.028,jn,-.11,.1,-.04);for(let e=0;e<4;e++)t.rod([.02+e*.09,.02,-.13],[.04+e*.09,.1,.02],.016,.014,"#e3d7bb").rod([.04+e*.09,.1,.02],[.03+e*.09,.02,.14],.014,.012,"#e3d7bb");return t}},__=[[["crate"],["arms","crate","bones"]],[["bust","lamp"],["lamp","drums","bust","jars"]],[["shelf","crate"],["anvil","crate","arms"]],[["crate"],["crate","drums"]],[["bench","tomb","shelf"],["bench","tablets","tomb"]],[["jars","crate"],["jars","crate","arms"]],[["bench"],["arms","bones","drums","bench"]],[["shelf","fallen","tablets"],["fallen","tablets","tablets","table"]],[["shelf","jars","bed","oven","shelf"],["table","jars","fallen","crate","bones","tablets"]]];function y_(){let t=new gt,e=(i,s)=>[i*Math.cos(.5)-s*Math.sin(.5),i*Math.sin(.5)+s*Math.cos(.5)+.1],n=(i,s,r,o,a,l,c,h,u=0)=>{let[d,f]=e(a,l);t.brick(i,s,r,o,d,f,c,{rot:[0,0,.5+u]},h)};return n(1.3,1.7,1.5,Xt,0,.55,0,.3),n(.9,.5,1.1,ne,.3,-.18,0,.18),n(.22,.2,1.24,ne,.66,.98,0,.08),n(.34,.56,.28,Xt,.76,.62,0,.1,.12),n(.16,.1,.6,Fe,.71,.19,0,.04),n(.16,.1,.5,ne,.7,.08,0,.04),$e((i)=>{n(.1,.17,.34,jn,.64,.79,i*.38,.05),n(.12,.08,.28,Xt,.68,.76,i*.38,.03),n(.5,1.5,.16,De,-.1,.45,i*.83,.06);for(let s of[.1,.45,.8])n(.53,.1,.19,Xt,-.1,s,i*.83,.03)}),n(1,.16,1.66,De,-.06,1.3,0,.06),n(.9,.22,1.5,Xt,-.14,1.46,0,.1),t.base={},t.brick(.4,.28,.34,Xt,.75,.13,.75,{rot:[.1,.6,.1]},.06).brick(.3,.2,.26,ne,-.6,.1,.85,{rot:[0,.3,.1]},.05).brick(.32,.2,.34,De,.5,.1,-.88,{rot:[.1,.9,0]},.05)}function v_(){let t=new gt;t.brick(.56,.9,.95,ne,-.1,.42,0,{rot:[0,0,.1]},.14).brick(.64,.14,1,De,-.04,.2,0,{rot:[0,0,.1]},.05);for(let e=0;e<4;e++){let n=-.36+e*.24,i=[.5,.62,.58,.3][e];if(t.brick(.24,i,.2,Xt,-.12,.84+i/2,n,{rot:[0,0,-.1]},.06),e<3)t.brick(.22,.36,.19,Xt,.03,.9+i+.06,n,{rot:[0,0,-.85]},.06)}return t.brick(.24,.55,.24,Xt,.2,.72,.52,{rot:[-.5,0,-.5]},.07).brick(.24,.3,.2,Xt,.72,.1,-.3,{rot:[1.4,.4,0]},.06).brick(.3,.2,.3,ne,.6,.1,.6,{rot:[.1,.5,0]},.05)}function M_(t){let e=new gt().brick(.94,.2,.94,Fe,0,.1,0,{},.04).brick(.78,.5,.78,ne,0,.44,0,{},.04).brick(.88,.1,.88,Xt,0,.72,0,{},.03);return $e((n)=>e.box(.5,.12,.02,De,0,.45,n*.395).box(.02,.12,.5,De,n*.395,.45,0)),e.cyl(.2,.32,.8,8,Xt,0,1.16,0,{jitter:.12}).cyl(.225,.225,.06,8,mi,0,1.5,0).brick(.3,.42,.52,Xt,0,1.75,0,{},.09).rod([0,1.88,.27],[.24,1.6,.34],.085,.07,ne).rod([.26,.78,.36],[.26,t?2.3:1.9,.36],.03,.03,mi).rod([0,1.9,-.25],[.02,1.76,-.34],.085,.08,ne),t?e.brick(.28,.32,.26,Xt,.03,2.14,0,{},.07).brick(.32,.12,.32,De,0,2.3,0,{},.04):e.cyl(.05,.1,.08,6,Fe,0,1.99,0).brick(.26,.3,.26,Xt,.62,.14,.3,{rot:[1.2,.5,.2]},.07)}var S_=()=>{let t=new gt().brick(.86,.22,.86,Fe,0,.11,0,{},.04).brick(.64,.2,.64,ne,0,.32,0,{},.03).cyl(.22,.36,2.3,4,Xt,0,1.56,0,{rot:[0,.785,.03]});for(let e=0;e<5;e++){let n=.75+e*.36,i=.262-e*.0155;for(let s of[0,1,2,3])t.box(.03,.09,.16-e%2*.07,De,Math.cos(s*1.571)*i-.03*(n-1.5),n,Math.sin(s*1.571)*i,{rot:[0,-s*1.571,.03]})}return t.cone(.22,.34,4,mi,-.045,2.87,0,{rot:[0,.785,.03]})};function w_(t,e){let n=new gt;n.brick(.86,.3,.8,Fe,0,.15,0,{},.04).brick(.66,2,.6,ne,0,1.25,0,{},.04).brick(.8,.12,.74,Xt,0,1.62,0,{},.03);let s=9,r=(o,a)=>n.box(.62,.3,a,ne,0,2.95,o).box(.74,.08,a,Xt,0,2.8,o).box(.34,.04,a,Bc,0,3.115,o);for(let o=0;o<s;o++){let a=(o+.5)/s*Math.PI,l=1.5-Math.cos(a)*1.27;if(!t&&o>2){if(o<s-2)continue}n.brick(.6,.3,.5,o%2?Xt:ne,0,1.68+Math.sin(a)*1.04,l,{rot:[a-1.571+Math.PI,0,0]},.03)}if(t)r(1.5,3),$e((o)=>n.box(.56,.5,.5,ne,0,2.6,o>0?.4:2.6));else r(.3,.9),r(2.75,.55),n.box(.56,.5,.5,ne,0,2.6,.35),n.brick(.5,.4,.6,Xt,.7,.2,1.3,{rot:[.3,.4,.1]},.05);return Ms(n,e,0,3.12,.3,.6,.6,t?4:2),n}function E_(t){let e=new gt;for(let[i,s]of[[-1,2.7],[1,2.2]]){e.brick(1.1,.34,1.1,Fe,i*2.5,.17,0,{},.05).brick(.94,s,.94,ne,i*2.5,s/2,0,{},.05).brick(1.06,.12,1.06,Xt,i*2.5,1.5,0,{},.03).box(.97,.24,.97,De,i*2.5,1.74,0).brick(1.06,.1,1.06,Xt,i*2.5,1.94,0,{},.03),$e((r)=>e.box(.3,.7,.03,Bc,i*2.5,.85,r*.48).box(.2,.2,.03,mi,i*2.5,.95,r*.5,{rot:[0,0,.785]}));for(let r=0;r<(i<0?3:2);r++){let o=(r+.4)*.36;e.brick(.42,.5,.7,r%2?ne:Xt,i*(2.15-r*.34),1.95+Math.sin(o)*.75,0,{rot:[0,0,i*(1.2-o)]},.05)}for(let[r,o]of[[-.3,.3],[.3,-.3],[.3,.3]])e.brick(.3,.28,.3,Xt,i*2.5+r,s+.1,o,{},.05);Ms(e,t,i*2.5,s+.04,0,.7,.7,i+3)}return e}var T_=()=>new gt().brick(.98,.9,.98,tn,0,.45,0,{},.06).brick(1.06,.12,1.06,Fe,0,.06,0,{},.03).brick(1.04,.1,1.04,ne,0,.92,0,{},.03).box(.05,.4,.5,jn,.48,.36,0).brick(.08,.1,.62,ne,.5,.6,0,{},.02).cyl(.26,.38,1,6,"#a3603f",-.1,1.45,0,{jitter:.1}).cyl(.3,.3,.1,6,ne,-.1,1.72,0).brick(.26,.16,.2,tn,.6,.08,.4,{rot:[0,.5,0]},.03),A_=()=>new gt().cyl(.96,1.02,.16,8,Fe,0,.08,0).cyl(.9,.9,.3,8,ne,0,.3,0).cyl(.95,.95,.08,8,Xt,0,.48,0).cyl(.76,.76,.02,8,"#4f7f7a",0,.525,0).cyl(.14,.2,.7,8,Xt,0,.8,0).cyl(.42,.14,.18,8,De,.03,1.2,0,{rot:[0,0,.12]}).brick(.4,.24,.3,Xt,.8,.12,.75,{rot:[.1,.7,0]},.05).brick(.3,.16,.24,Xt,.5,.6,.66,{rot:[.3,.8,.2]},.04);function df(t){let{w:e,h:n,tiles:i,zone:s}=t.ground,r=t.ground.deco,o=fi(91),a=(m,p)=>m<0||p<0||m>=e||p>=n?-1:p*e+m,l=(m,p)=>{let S=a(m,p);return S>=0&&i[S]===8},c=new Map,h=(m,p,S=!1)=>{let b=c.get(m);if(b===void 0)c.set(m,b=t.kind(p,S));return b},u=(m,p)=>{let S=a(m,p);return S>=0&&i[S]!==8&&(r[S]===2||r[S]===3)},d=(m,p)=>{let S=a(m,p),b=r[S],v=Me(m/2.4,p/2.4,21)+(b===0?0:.16),M=u(m,p-1)||b===2&&i[a(m,p-1)]===2||b===5&&u(m,p-2);if(b===1)return v<.34?0:v<.6||p>n-8?1:3;if(M&&!u(m,p+1))return v<.5?0:1;return v<.24?0:v<.44?1:v<.68?2:3},f=(t.ground.relics??[]).map(([m,p,S,b])=>({x:m,y:p,k:S,turn:b})),g=new Set;for(let m of f)for(let[p,S]of m.k===0||m.k===1||m.k===7?[[-1,-1],[0,-1],[-1,0],[0,0]]:m.k===5?m.turn?[[0,-3],[0,2]]:[[-3,0],[2,0]]:[[0,0]])g.add(a(Math.floor(m.x)+p,Math.floor(m.y)+S));for(let m=0;m<n;m++)for(let p=0;p<e;p++){let S=a(p,m),b=i[S],v=s[S]%5,M=p+.5,E=m+.5,x=r[S];if(b===8){let w=[[1,0],[0,1],[1,1],[-1,1]],y=d(p,m);if(x===4){let U=l(p+1,m)||l(p-1,m),k=Math.floor(o()*3);t.put(h(`rack${k}`,()=>g_(k)),M,0,E,U?0:1.571);continue}for(let[U,k]of w){if(!l(p+U,m+k)||r[a(p+U,m+k)]===4)continue;let O=U!==0&&k!==0;if(O&&(l(p+U,m)||l(p,m+k)))continue;let Z=Math.min(y,d(p+U,m+k)),W=o()<.5?Math.PI:0,Y=zc[x]===void 0?0:x;t.put(h(`w${Z}${Y}${v}${O}`,()=>f_(Z,Y,v,Z+1,O?1.414:1)),M+U/2,0,E+k/2,Math.atan2(-k,U)+W)}let R=[l(p+1,m),l(p,m+1),l(p-1,m),l(p,m-1)],C=R.filter(Boolean).length,P=C===2&&R[0]===R[2],D=y%2,L=C===0&&!l(p+1,m+1)&&!l(p-1,m+1)&&!l(p+1,m-1)&&!l(p-1,m-1);if(!P||x===1&&(p+m)%5===0)t.put(h(`p${y}${x}${v}${L}`,()=>p_(y,x,v,D+1,L)),M,0,E,Math.floor(o()*4)*1.571)}else if(b===10&&!g.has(S)){let w=o(),y=w<(u(p,m-1)?.34:.52)?0:w<.84?1:2;t.put(h(`c${y}${v}`,()=>m_(y,v)),M,t.height(M,E),E,Math.floor(o()*4)*1.571)}else if(b===0&&(x===2||x===3)){let w=t.ground.spots.findIndex((k)=>Math.hypot(k.x-M,k.y-E)<k.r+.5),y=t.ground.spots[w];if(y&&Math.hypot(y.x-M,y.y-E)<2.2)continue;let C=__[y?y.kind:8],P=[l(p-1,m),l(p,m-1),l(p+1,m),l(p,m+1)].indexOf(!0),D=P>=0;if(o()>(D?.26:.09))continue;let L=C[D?0:1],U=L[Math.floor(o()*L.length)];t.find(h(U,b_[U],U!=="shelf"&&U!=="oven"&&U!=="tomb"),S,M-(P===0?.16:P===2?-.16:0),t.height(M,E),E-(P===1?.16:P===3?-.16:0),D?-P*1.571:o()*6.3)}}let _=f.filter((m)=>m.k===4);for(let m of f){let p=s[a(Math.floor(m.x),Math.floor(m.y))]%5,S=m.turn*1.571;if(m.k===4){let b=_.some((M)=>m.turn?M.x===m.x+3&&M.y===m.y:M.y===m.y+3&&M.x===m.x),v=b&&Xi(m.x*3+m.y)>.42;t.put(h(`aq${v}${p}`,()=>w_(v,p)),m.x,0,m.y,m.turn?1.571:0)}else if(m.k===5)t.put(h(`gate${p}`,()=>E_(p)),m.x,0,m.y,m.turn?1.571:0);else{let b=Math.floor(m.x+m.y)%2,[v,M]=m.k===0?["head",y_]:m.k===1?["hand",v_]:m.k===2?["ob",S_]:m.k===6?["furnace",T_]:m.k===7?["fountain",A_]:[`st${b}`,()=>M_(b)];t.put(h(v,M),m.x,0,m.y,m.k===2?0:m.k===0||m.k===1?-1.15-m.turn*.28:-1.571+(S>3?.4:0))}}}function ff(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=fi(t*7+3),r=128,o=(a,l,c,h,u,d)=>{if(s()<d)return;i.save(),i.translate(a+c/2,l+h/2),i.rotate((s()-.5)*.03);let f=c-5,g=h-5;i.fillStyle="rgba(60,50,36,.55)",i.fillRect(-f/2-1,-g/2-1,f+4,g+4),i.fillStyle=u,i.beginPath(),i.roundRect(-f/2,-g/2,f,g,5),i.fill();let _=s();if(i.fillStyle=_>.5?`rgba(255,246,220,${(_-.5)*.5})`:`rgba(70,55,35,${(.5-_)*.45})`,i.fill(),i.fillStyle="rgba(255,255,255,.22)",i.fillRect(-f/2+2,-g/2+1,f-4,3),s()<.16)i.strokeStyle="rgba(60,48,32,.6)",i.lineWidth=2,i.beginPath(),i.moveTo(-f/2,(s()-.5)*g),i.lineTo((s()-.5)*f*.4,(s()-.5)*g*.5),i.lineTo(f/2,(s()-.5)*g),i.stroke();i.restore()};if(t===1)for(let a=0;a<8;a++){let l=0,c=[[1,.75,1.25,1],[.75,1.25,.75,1.25],[1.25,1,.75,1]][a%3];for(let h of c)o(l*r,a*r/2,h*r,r/2,["#b9ab8b","#c6b896","#ada082"][Math.floor(s()*3)],.05),l+=h}else if(t===2)for(let a=0;a<8;a++)for(let l=0;l<8;l++)o(l*r/2,a*r/2,r/2,r/2,(l+a)%2?"#c9b891":"#b98f68",.13);else{for(let c=0;c<32;c++)for(let h=0;h<32;h++){let u=Math.abs(h%16-7.5),d=Math.abs(c%16-7.5),f=u+d;if(s()<.07)continue;i.fillStyle=u>7||d>7?"#4f8f88":f<3?"#c07a4c":f<6?"#ded0aa":f<7.5?"#4f8f88":"#cdbd94",i.globalAlpha=.8+s()*.2,i.fillRect(h*16+1,c*16+1,14,14)}i.globalAlpha=1}return n}var Hc=(t,e,n)=>Math.sin(t*9.1+Math.sin(n*13.7)*1.3)*Math.sin(e*11.3+t*4.1)*Math.sin(n*12.7+e*5.3);function Gc(t,e){let n=t.length,{cell:i,blend:s}=e,r=e.shag??0,o=new Float64Array(n),a=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let y of t)for(let R of[y.a,y.b])for(let C=0;C<3;C++){let P=Math.max(...y.r)*(C===2?Math.max(1,y.wide??1):1)+s+i*2;a[C]=Math.min(a[C],R[C]-P),l[C]=Math.max(l[C],R[C]+P)}a[1]=Math.max(a[1],-i*2);let c=10,h=new Float64Array(n*c);t.forEach((y,R)=>{let C=y.wide??1,P=y.b[0]-y.a[0],D=y.b[1]-y.a[1],L=(y.b[2]-y.a[2])/C;h.set([...y.a,P,D,L,1/(P*P+D*D+L*L||1),y.r[0],y.r[1]-y.r[0],1/C],R*c)});let u=(y,R,C)=>{let P=1e9;for(let L=0;L<n;L++){let U=L*c,k=y-h[U],O=R-h[U+1],Z=(C-h[U+2])*h[U+9],W=h[U+3],Y=h[U+4],at=h[U+5],lt=(k*W+O*Y+Z*at)*h[U+6];lt=lt<0?0:lt>1?1:lt;let tt=k-W*lt,et=O-Y*lt,ut=Z-at*lt,Tt=Math.sqrt(tt*tt+et*et+ut*ut)-h[U+7]-h[U+8]*lt;if(o[L]=Tt,Tt<P)P=Tt}let D=0;for(let L=0;L<n;L++)if(o[L]-P<s*6)D+=Math.exp((P-o[L])/s);return P-s*(Math.log(D)-.2)+(r?r*Hc(y*1.4,R*2.6,C*2.6):0)},d=[0,1,2].map((y)=>Math.ceil((l[y]-a[y])/i/4)*4+1),[f,g,_]=d,m=new Float32Array(f*g*_),p=(y,R,C)=>(C*g+R)*f+y;for(let y=0;y<_;y+=4)for(let R=0;R<g;R+=4)for(let C=0;C<f;C+=4){let P=u(a[0]+(C+1.5)*i,a[1]+(R+1.5)*i,a[2]+(y+1.5)*i),D=Math.abs(P)<i*4.2+r;for(let L=y;L<Math.min(_,y+4);L++)for(let U=R;U<Math.min(g,R+4);U++)for(let k=C;k<Math.min(f,C+4);k++)m[p(k,U,L)]=D?u(a[0]+k*i,a[1]+U*i,a[2]+L*i):P}let S={pos:[],nrm:[],col:[],part:[],idx:[]},b=new Int32Array(f*g*_).fill(-1),v=t.map((y)=>new Ut(y.c)),M=new Ut(e.belly??"#888"),E=new Ut(e.back??"#888"),x=new Ut;for(let y=0;y<_-1;y++)for(let R=0;R<g-1;R++)for(let C=0;C<f-1;C++){let P=0,D=0,L=0,U=0,k=(j)=>m[p(C+(j&1),R+(j>>1&1),y+(j>>2))];for(let j=0;j<8;j++)for(let st of[1,2,4]){if(j&st)continue;let Et=k(j),wt=k(j|st);if(Et<0===wt<0)continue;let Gt=Et/(Et-wt);P+=(j&1)+(st===1?Gt:0),D+=(j>>1&1)+(st===2?Gt:0),L+=(j>>2)+(st===4?Gt:0),U++}if(!U)continue;let O=a[0]+(C+P/U)*i,Z=a[1]+(R+D/U)*i,W=a[2]+(y+L/U)*i;b[p(C,R,y)]=S.pos.length/3,S.pos.push(O,Math.max(0,Z),W);let Y=0,at=0,lt=0;for(let j=0;j<8;j++){let st=k(j);Y+=j&1?st:-st,at+=j&2?st:-st,lt+=j&4?st:-st}let tt=Math.hypot(Y,at,lt)||1;Y/=tt,at/=tt,lt/=tt,S.nrm.push(Y,at,lt),u(O,Z,W);let et=0,ut=0,Tt=0,dt=0,rt=0,St=-1,zt=0,Dt=Math.min(...o),Yt=new Map;for(let j=0;j<n;j++){let st=Math.exp((Dt-o[j])/(s*.8));if(st<.01)continue;et+=st,ut+=v[j].r*st,Tt+=v[j].g*st,dt+=v[j].b*st;let Et=t[j];if(!Et.part){rt+=st;continue}let wt=Et.part+"|"+Et.pivot.join(),Gt=(Yt.get(wt)??0)+st;if(Yt.set(wt,Gt),Gt>zt)zt=Gt,St=j}x.setRGB(ut/et,Tt/et,dt/et);let N=Math.min(1,rt/et+.35);x.lerp(E,Math.max(0,at-.35)*.85*N).lerp(M,Math.max(0,-at-.1)*.8*N);let J=1+Hc(O*3.1+2,Z*3.7,W*3.3)*.16+Hc(O*.9,Z*1.3+1,W)*.14,G=1-Math.max(0,-at)*.22;if(S.col.push(x.r*J*G,x.g*J*G,x.b*J*G),St<0)S.part.push(0,0,0,0);else{let j=t[St];S.part.push(...j.pivot,j.part+.98*(zt/(zt+rt)))}}let w=(y,R,C,P,D)=>{if(y<0||R<0||C<0||P<0)return;if(D)S.idx.push(y,C,R,R,C,P);else S.idx.push(y,R,C,R,P,C)};for(let y=1;y<_-1;y++)for(let R=1;R<g-1;R++)for(let C=1;C<f-1;C++){let P=m[p(C,R,y)]<0;if(P!==m[p(C+1,R,y)]<0)w(b[p(C,R-1,y-1)],b[p(C,R,y-1)],b[p(C,R-1,y)],b[p(C,R,y)],!P);if(P!==m[p(C,R+1,y)]<0)w(b[p(C-1,R,y-1)],b[p(C,R,y-1)],b[p(C-1,R,y)],b[p(C,R,y)],P);if(P!==m[p(C,R,y+1)]<0)w(b[p(C-1,R-1,y)],b[p(C,R-1,y)],b[p(C-1,R,y)],b[p(C,R,y)],!P)}return S}var jo="#1d1612",R_="#dfe6ec",Qn=(t)=>{t(1),t(-1)},Qo=(t,e,n)=>t.stone[e>=n?4:e+1];function pf(t,e,n,i,s,r,o){let a=Math.atan2(i,n/2),l=Math.hypot(i,n/2)+.06;Qn((c)=>{t.box(e,.035,l,"#ffffff",s,i/2+.02,r+c*n/4,{team:.82,rot:[c*a,0,0]});for(let h of[-1,1])t.rod([s+h*e/2,0,r+c*(n/2+.03)],[s+h*e/2,i+.12,r-c*.05],.03,.025,o.woodDark)}),t.rod([s-e/2-.08,i+.03,r],[s+e/2+.08,i+.03,r],.03,.03,o.woodLight)}function Vc(t,e,[n,i,s],r,o=22,a=r.woodDark){let l={part:o,pivot:[n,i,s]};for(let c=0;c<10;c++){let h=c/10*6.283;t.box(.09,6.4*e/10,.09,a,n+Math.cos(h)*e,i+Math.sin(h)*e,s,{...l,rot:[0,0,h]})}for(let c=0;c<3;c++)t.box(e*2,.05,.05,r.woodLight,n,i,s,{...l,rot:[0,0,c/3*Math.PI]});t.cyl(.07,.07,.15,8,r.iron,n,i,s,{...l,rot:[1.571,0,0]})}var Wc=(t,e,n,i,s)=>{t.brick(.36,.2,.28,s.iron,e,.21,n,{},.03);for(let r of[-.11,.11])Qn((o)=>t.cyl(.065,.065,.04,8,"#39424c",e+r,.07,n+o*.15,{rot:[1.571,0,0]}));for(let r=0;r<i;r++)t.rock(.08,"#ffcf3f",e-.1+r%3*.1,.33+Math.floor(r/3)*.07,n-.06+r%2*.12,{glow:.28})};function mf(t,e,n){let i=Wo(n),[s,r,o]=Qo(t,e-1,2);if(e===0)return Qn((d)=>i.rod([.1,0,d*.5],[0,1.02,d*.34],.06,.05,t.woodDark).rod([-.3,.2,d*.44],[0,1,d*.34],.045,.04,t.woodLight)),i.cyl(.1,.1,.8,8,t.wood,0,.98,0,{rot:[1.571,0,0],part:22,pivot:[0,.98,0]}).rod([0,.94,0],[0,.5,0],.015,.015,t.woodLight).cyl(.13,.1,.18,9,t.woodLight,0,.45,0),Wc(i,.74,.1,2,t),i;let a=e>1,l=.72+e*.06;if(i.box(.1,l-.12,.5,jo,.5,(l-.12)/2,0),a)Qn((d)=>i.brick(.5,l,.22,s,.36,l/2,d*.37,{},.03).brick(.56,.14,.28,o,.36,.07,d*.37,{},.03)),i.brick(.56,.16,1.02,r,.36,l+.03,0,{},.03).roof(.72,1.2,.36,"#ffffff",.32,l+.1,0,{team:.85});else Qn((d)=>i.rod([.55,0,d*.36],[.5,l,d*.3],.07,.06,t.woodDark)),i.brick(.14,.12,.84,t.wood,.5,l+.02,0).roof(.5,.96,.24,t.woodLight,.36,l+.08,0);let c=1.16+e*.18,h=.2+e*.03,u=e>2?t.gold:t.woodDark;for(let d of[-.72,-.22])Qn((f)=>i.rod([d,.1,f*.34],[-.47,c,f*.15],.055,.045,a?t.wood:t.woodDark));i.box(.5,.05,.05,t.woodLight,-.47,c*.55,.26).box(.5,.05,.05,t.woodLight,-.47,c*.55,-.26);for(let d of e>2?[-.1,.1]:[0])Vc(i,h,[-.47,c+.05,d],t,22,u);if(e>2)i.brick(.8,.2,.86,s,-.47,.2,0,{},.03).brick(.86,.06,.92,t.gold,-.47,.32,0,{glow:.1},.02);if(Qn((d)=>i.box(.5,.03,.03,t.iron,.78,.02,d*.1)),Wc(i,.78,0,2+e*2,t),e>1)Wc(i,.66,.66,e*2,t);return i}function gf(t,e){let n=new gt,[i,s,r]=Qo(t,e,9),o=[e?.52:.1,.5+e*.06,e?-.3:-.2],a=.3+e*.07,l={part:22,pivot:o},c=e>1?.14:.07;if(e>1)n.brick(1.86,c,1.86,r,0,c/2,0,{},.04);else if(e)for(let u=0;u<6;u++)n.brick(1.8,c,.285,u%2?t.wood:t.woodLight,0,c/2,(u-2.5)*.3,{},.02);n.cyl(a,a,.03,20,R_,...o,{...l,rot:[1.571,0,0]}).cyl(.07,.07,.1,8,e>1?t.gold:t.iron,...o,{...l,rot:[1.571,0,0]});for(let u=0;u<12;u++){let d=u/12*6.283;n.box(.08,.08,.03,"#aab6c0",o[0]+Math.cos(d)*a,o[1]+Math.sin(d)*a,o[2],{...l,rot:[0,0,d+.6]})}n.brick(.8,.12,.17,t.wood,o[0],o[1]-.06,o[2]+.15).brick(.8,.12,.17,t.wood,o[0],o[1]-.06,o[2]-.15);for(let u of[-.3,.3])Qn((d)=>n.rod([o[0]+u,0,o[2]+d*.24],[o[0]+u,o[1]-.08,o[2]+d*.14],.04,.04,t.woodDark));if(n.cyl(.1,.1,.7,9,t.woodLight,o[0]-.16,o[1]+.08,o[2]+.15,{rot:[0,0,1.571]}),e===0)pf(n,.8,.8,.62,-.45,-.3,t);if(e===1){for(let u of[-.8,.1])for(let d of[-.78,.2])n.rod([u,0,d],[u,.95,d],.06,.055,t.woodDark);n.roof(1.16,1.26,.42,t.woodLight,-.34,.92,-.29).box(1,.16,.03,"#ffffff",-.34,.86,.33,{team:1})}if(e===2)n.brick(1,.86,1.1,i,-.36,.55,-.28,{},.03).brick(1.06,.1,1.16,s,-.36,.98,-.28,{},.03).roof(1.24,1.36,.56,"#ffffff",-.36,1.02,-.28,{team:.85}).box(.03,.56,.6,jo,.145,.43,-.3).brick(.06,.08,.76,t.wood,.17,.75,-.3),n.box(.24,.24,.02,"#ffd985",-.5,.6,.275,{glow:.4}).brick(.22,1.5,.22,s,-.7,.85,-.62,{},.03),Vc(n,.34,[-.36,.52,.4],t,22,t.gold);let h=[[3,0],[2,1],[1,2]].slice(0,e+1);for(let[u,d]of h)for(let f=0;f<u;f++)n.cyl(.105,.105,.8,8,(f+d)%2?t.woodLight:t.wood,.3,c+.1+d*.18,.66+(f-(u-1)/2)*.21,{rot:[0,0,1.571]});return n}function xf(t,e){let n=new gt,[i,s,r]=Qo(t,e,9),o=1.15+e*.3,a=[-.35,o,-.35],l={part:21,pivot:a},c=["#cfcabb","#b9b4a5"];if(e)n.brick(1.86,.1+e*.02,1.86,e>1?r:t.wood,0,.05+e*.01,0,{},.03);if(e<2)for(let f=0;f<3;f++){let g=f*2.094+.4;n.rod([a[0]+Math.cos(g)*.36,0,a[2]+Math.sin(g)*.36],[a[0],o,a[2]],.05,.045,t.woodDark)}else n.brick(.6,.62,.6,i,a[0],.42,a[2],{},.03).brick(.68,.1,.68,s,a[0],.76,a[2],{},.03).rod([a[0],.7,a[2]],[a[0],o,a[2]],.1,.08,t.woodDark),Vc(n,.28,[a[0],.5,a[2]+.36],t,22,t.gold);let h=.7+e*.12;n.rod([a[0]-.4,o-.02,a[2]],[a[0]+h,o+.12,a[2]],.055,.045,t.wood,l).rod([a[0]+h-.04,o+.1,a[2]],[a[0]+h-.04,.9,a[2]],.014,.014,"#eee6d0",l).brick(.26,.22,.26,c[0],a[0]+h-.04,.8,a[2],l,.03).brick(.22,.2,.22,t.iron,a[0]-.36,o-.06,a[2],l,.03);let u=3+e*3,d=e?.12:0;for(let f=0;f<u;f++)n.brick(.34,.22,.28,c[f%2],.18+f%3*.3*(e?1.05:1),d+.11+Math.floor(f/3)*.225,.66-(e?0:f%2*.22),{rot:[0,e>1?0:f%3*.16-.1,0]},.03);if(e===0)n.brick(.4,.3,.34,c[0],.45,.15,-.25,{rot:[0,.3,0]},.04).rod([.5,.3,-.2],[.72,.56,-.1],.02,.02,t.woodLight).box(.35,.02,.35,"#ffffff",-.55,.02,.5,{team:1,rot:[0,.3,0]});else C_(n,t,e,d);return n}function C_(t,e,n,i){for(let s of[-.82,-.2])for(let r of[.3,.86])t.rod([s,i,r],[s,.72,r],.04,.04,e.woodDark);if(n>1)t.roof(.84,.84,.34,"#ffffff",-.51,.7,.58,{team:.85});else t.box(.8,.035,.74,"#ffffff",-.51,.75,.58,{team:.85,rot:[.16,0,0]});t.brick(.36,.3,.32,"#cfcabb",-.5,i+.15,.58,{},.03)}function bf(t,e){let n=new gt,[i,s,r]=Qo(t,e,9);if(e===0)pf(n,1.3,1.3,.98,-.15,0,t),n.box(.02,.6,.4,jo,.3,.32,0).brick(.34,.26,.5,t.wood,.68,.13,.55).cyl(.13,.13,.3,9,t.woodLight,.7,.15,-.55);if(e===1){n.cyl(.7,.76,.66,12,t.woodLight,-.1,.33,0).cyl(.74,.74,.08,12,"#ffffff",-.1,.58,0,{team:1});for(let o=0;o<8;o++){let a=o/8*6.283+.39;n.rod([-.1+Math.cos(a)*.77,0,Math.sin(a)*.77],[-.1+Math.cos(a)*.72,.68,Math.sin(a)*.72],.05,.045,t.woodDark)}n.cone(1,.52,12,"#c59a50",-.1,.92,0,{top:"#dcbc74"}).cone(.68,.5,12,"#d3ab60",-.1,1.2,0,{top:"#efd592"}).box(.05,.48,.34,jo,.66,.26,0).brick(.06,.06,.46,t.woodDark,.68,.52,0)}if(e===2)n.brick(1.72,.12,1.6,r,-.05,.06,0,{},.03).brick(1.3,.8,1.2,i,-.15,.5,0,{},.03).brick(1.36,.09,1.26,s,-.15,.9,0,{},.03).roof(1.5,1.5,.7,"#ffffff",-.15,.94,0,{team:.85}).box(.04,.52,.34,t.woodDark,.505,.4,.1).brick(.08,.08,.46,s,.52,.7,.1),Qn((o)=>n.box(.04,.24,.2,"#ffd985",.505,.55,o*.4,{glow:.45})),n.brick(.3,1.5,.3,s,-.5,.95,-.5,{},.03).ball(.1,"#ff8a3a",-.5,1.74,-.5,{glow:.9,part:24,pivot:[-.5,1.7,-.5]}).brick(.34,.12,.18,t.iron,.74,.36,-.5).brick(.2,.24,.2,t.woodDark,.74,.18,-.5);return n.rod([.84,0,.72],[.84,.86,.72],.035,.03,t.woodDark).brick(.05,.3,.36,t.woodLight,.86,.82,.72,{},.02).box(.03,.2,.05,t.woodDark,.895,.79,.72).box(.03,.08,.2,e>1?t.gold:t.iron,.9,.9,.72),n}var gr=(t,e)=>{let n=t.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*e,i.getY(r)*e,i.getZ(r)*e),s.setXYZW(r,s.getX(r)*e,s.getY(r)*e,s.getZ(r)*e,s.getW(r));return Object.assign(new gt,{build:()=>n})},Oe=(t)=>{t(1),t(-1)};function _f(t,e){let n={part:3,pivot:[0,0,0]},i=new gt().ball(t,"#4f8f3a",0,t*.62,0,{...n,top:"#a8dc5c",s:[1.1,.8,1],glow:.12}).ball(t*.62,"#3c7431",-t*.55,t*.34,0,{...n,top:"#7fbf48",s:[1.3,.7,1.1]}).cyl(t*1.05,t*1.35,.06,14,"#3c7431",-t*.1,.03,0);Oe((s)=>{i.ball(t*.24,"#f4f7dc",t*.72,t*.95,s*t*.4,n).ball(t*.13,"#1b2412",t*.92,t*.97,s*t*.41,n)});for(let s=0;s<e;s++)i.ball(t*(.16+s%3*.05),"#c8f07a",Math.sin(s*2.4)*t*.6,t*(1.05+s%2*.16),Math.cos(s*2.4)*t*.5,{...n,glow:.35});return e?i.rod([-t*.2,t*1.2,t*.1],[-t*.45,t*1.85,t*.15],.02,.014,"#5d6d32",n).ball(t*.2,"#7c5a34",-t*.46,t*2,t*.15,{...n,s:[.6,1.3,.6]}):i}function I_(){let t=[],n={part:3,pivot:[.36,.62,0]},i=(r,o,a,l,c={})=>t.push({a:r,b:o,r:[a,l],c:"#8ea3b8",...c});i([.3,.6,0],[0,.6,0],.21,.17),i([0,.6,0],[-.36,.6,0],.16,.15),i([.3,.68,0],[.5,.82,0],.17,.12,n),i([.5,.82,0],[.64,.82,0],.135,.1,n),i([.64,.79,0],[.86,.74,0],.075,.048,n),i([-.44,.64,0],[-.74,.46,0],.06,.1,{part:4,pivot:[-.44,.64,0]}),i([-.74,.46,0],[-.92,.4,0],.09,.02,{part:4,pivot:[-.44,.64,0],c:"#dfe9f2"}),Oe((r)=>{for(let[o,a]of[[.27,r>0?1:2],[-.34,r>0?2:1]]){let l={part:a,pivot:[o,.55,0]};i([o,.52,r*.11],[o+(o<0?-.07:.02),.26,r*.12],.1,.048,l),i([o+(o<0?-.07:.02),.26,r*.12],[o+.03,.05,r*.12],.045,.042,l)}});let s=new gt().skin(Gc(t,{cell:.048,blend:.03,belly:"#e3edf5",back:"#5e7388",shag:.018}));Oe((r)=>{s.cone(.06,.19,5,"#5e7388",.49,.99,r*.085,{...n,rot:[r*.2,0,.15],s:[.6,1,1]}).ball(.026,"#9ff0ff",.66,.87,r*.07,{...n,glow:1}).cone(.014,.06,4,"#ffffff",.82,.69,r*.035,{...n,rot:[3.14,0,0]})}),s.ball(.034,"#20262c",.9,.755,0,n);for(let r=0;r<5;r++)s.cone(.05,.2-r*.02,4,"#c9f0ff",.32-r*.14,.86-r*.03,0,{rot:[0,0,.5],glow:.3});return gr(s,.92)}function Af(t){let e=[],n={part:3,pivot:[.12,1.42,0]},i=(o)=>({part:o>0?7:8,pivot:[.02,1.34,o*.42]}),s=(o,a,l,c,h={})=>e.push({a:o,b:a,r:[l,c],c:t.skin,...h});s([-.04,.72,0],[.02,1,0],.32,.36,{wide:1.15}),s([.02,1.02,0],[.04,1.3,0],.37,.34,{wide:1.3}),s([-.1,1.38,0],[-.12,1.3,0],.26,.28,{wide:1.3}),s([.14,1.46,0],[.26,1.56,0],.19,.2,n),s([.3,1.47,0],[.42,1.43,0],.15,.12,{...n,wide:1.2}),Oe((o)=>{let a=i(o),l={part:o>0?1:2,pivot:[0,.72,0]};s([.02,1.34,o*.42],[.1,.94,o*.56],.19,.13,a),s([.1,.94,o*.56],[.24,.6,o*.55],.135,.15,a),s([.25,.56,o*.55],[.3,.48,o*.54],.15,.12,a),s([0,.66,o*.2],[.03,.36,o*.24],.2,.14,l),s([.03,.36,o*.24],[.02,.1,o*.24],.13,.13,l),s([.02,.09,o*.24],[.17,.07,o*.25],.12,.08,l)});let r=new gt().skin(Gc(e,{cell:t.cell,blend:.05,belly:t.belly,back:t.back,shag:t.shag}));return Oe((o)=>{r.ball(.036,t.eye,.43,1.6,o*.09,{...n,glow:1})}),t.extra(r,n,i),gr(r,t.scale)}var P_=()=>Af({skin:"#6f93ad",back:"#8fb4c9",belly:"#c6dbe6",shag:.022,scale:.98,cell:.066,eye:"#ffe08a",extra(t,e,n){Oe((i)=>{t.horn([.34,1.4,i*.15],[.35,1,i*.2],[-.2,.3,0],.24,.045,"#d9cfae","#fff8e0",e).horn([.18,1.72,i*.13],[-.1,.8,i*.9],[.5,.5,0],.34,.06,"#4d6475","#cfeeff",e);for(let[s,r,o,a]of[[-.16,1.62,.3,.14],[-.26,1.5,.12,.17],[-.02,1.58,.44,.1]])t.cone(a,a*3.2,5,"#b9ecff",s,r,i*o,{rot:[i*.5,0,.5],glow:.35})}),t.box(.05,.05,.3,"#3b5060",.45,1.67,0,e).rod([.28,.55,.54],[.95,.95,.5],.06,.13,"#6b4c33",n(1)).cone(.08,.2,5,"#cfeeff",.95,1.1,.5,{...n(1),glow:.3}).cone(.07,.18,5,"#cfeeff",.82,.78,.5,{...n(1),rot:[3.1,0,0],glow:.3})}}),L_=()=>Af({skin:"#77756f",back:"#8d8a80",belly:"#9a968a",shag:.03,scale:1.78,cell:.058,eye:"#7ff0c8",extra(t,e,n){t.cyl(.24,.22,.12,10,"#c9a23c",.22,1.77,0,{...e,glow:.12});for(let i=0;i<7;i++){let s=i/7*6.283;t.cone(.055,.26,4,"#e6c25a",.22+Math.cos(s)*.2,1.93,Math.sin(s)*.2,{...e,glow:.15})}Oe((i)=>{t.brick(.5,.26,.46,"#8f8b80",-.02,1.52,i*.5,{rot:[i*.25,0,0],jitter:.1});for(let s of[-.16,.12])t.brick(.17,.17,.2,"#a5a092",s,1.72,i*.56,{rot:[i*.25,0,0]});t.box(.03,.34,.035,"#4fe0ac",.4,1.12,i*.14,{rot:[0,0,i*.1],glow:1.1}).brick(.26,.3,.3,"#6b6962",.22,.66,i*.56,{...n(i),rot:[.1,.2,-.3]}).ball(.13,"#4d6b3a",-.32,1.28,i*.26,{top:"#86a85a",s:[.7,1,1.2]})}),t.box(.03,.035,.34,"#4fe0ac",.415,1.04,0,{glow:1.1}).rod([.28,.5,.54],[1,1.1,.5],.05,.05,"#5a4632",n(1)).brick(.3,.3,.62,"#8f8b80",1.02,1.14,.5,{...n(1),rot:[0,0,.7],jitter:.12}).box(.32,.06,.64,"#c9a23c",1.02,1.14,.5,{...n(1),rot:[0,0,.7]});for(let i=0;i<6;i++)t.brick(.16,.34+i%2*.12,.13,"#5f4a5e",-.38,.72-i%2*.05,-.38+i*.152,{rot:[0,0,-.14]})}});function Rf(t,e,n,i,s,r){for(let o=0;o<e;o++)Oe((a)=>{let l=(o/(e-1)-.5)*r,c=(o+(a>0?1:0))%2?1:2,h={part:c,pivot:[l,s,0]},u=(o/(e-1)-.5)*.35;t.rod([l,s,a*i*.3],[l+u*.5,s+.12,a*i*.66],.045,.035,n,h).rod([l+u*.5,s+.12,a*i*.66],[l+u,.01,a*i],.035,.012,n,h)})}function D_(){let t=new gt,e={part:3,pivot:[.3,.3,0]};return Rf(t,3,"#3d2a1c",.55,.24,.5),t.ball(.4,"#8a4a1e",-.1,.34,0,{top:"#e09a3c",s:[1.15,.78,.95]}).box(.86,.02,.03,"#3d2313",-.12,.655,0).ball(.26,"#5c3216",.34,.3,0,{...e,top:"#a8622a",s:[.8,.85,1.1]}).ball(.16,"#3d2313",.54,.25,0,{...e,s:[1,.8,1.15]}),Oe((n)=>{t.horn([.62,.22,n*.1],[1,.2,n*.9],[.6,0,-n*2.4],.32,.04,"#2c1a0e","#c98a4a",e).ball(.04,"#ffdf6a",.62,.34,n*.11,{...e,glow:.8});for(let[i,s]of[[.08,.2],[-.2,.24],[-.38,.14]])t.ball(.065,"#4d2a12",i,.58-Math.abs(i+.1)*.25,n*s,{s:[1,.45,1]})}),t.horn([.5,.36,0],[.8,.9,0],[.3,.2,0],.34,.055,"#3d2313","#e0aa62",e)}function N_(){let t=new gt;Rf(t,4,"#7d4c22",.72,.3,.7);for(let o=0;o<4;o++)t.ball(.3-o*.03,"#b5783a",.24-o*.22,.34,0,{top:"#e9b668",s:[.75,.62,1.15-o*.08]});let s={part:3,pivot:[-.5,.36,0]},r=[-.55,.38,0];for(let o=0;o<6;o++){let a=2.5-o*.48,l=[r[0]+Math.cos(a)*.22,r[1]+Math.sin(a)*.22,0];t.rod(r,l,.1-o*.008,.085-o*.008,o%2?"#b5783a":"#7d4c22",s).ball(.1-o*.008,"#e9b668",...l,s),r=l}return t.cone(.07,.26,6,"#3b2210",r[0]+.12,r[1]-.07,0,{...s,rot:[0,0,-2.1]}).ball(.045,"#8be04a",r[0]+.22,r[1]-.14,0,{...s,glow:.9}),Oe((o)=>{let a={part:o>0?7:8,pivot:[.35,.3,o*.25]};t.rod([.35,.32,o*.25],[.62,.34,o*.52],.07,.06,"#7d4c22",a).ball(.16,"#b5783a",.78,.34,o*.5,{...a,top:"#e9b668",s:[1.3,.7,.85]}).horn([.9,.35,o*.56],[1,0,o*.1],[0,0,-o*.9],.3,.06,"#7d4c22","#e9b668",a).horn([.9,.35,o*.44],[1,0,-o*.5],[0,0,o*.9],.24,.05,"#7d4c22","#e9b668",a).ball(.035,"#ff5a3c",.45,.5,o*.08,{glow:.9})}),t}function U_(){let t=new gt,e={part:3,pivot:[.05,.72,0]};Oe((s)=>{let r={part:s>0?1:2,pivot:[0,.42,s*.1]},o={part:s>0?7:8,pivot:[0,.72,s*.18]};t.rod([0,.44,s*.09],[.05,.2,s*.15],.07,.05,"#4b3a2c",r).rod([.05,.2,s*.15],[.02,0,s*.14],.05,.065,"#4b3a2c",r).rod([0,.72,s*.17],[.1,.5,s*.34],.055,.045,"#4b3a2c",o).rod([.1,.5,s*.34],[.32,.42,s*.32],.045,.03,"#4b3a2c",o);for(let a of[-1,0,1])t.cone(.022,.16,4,"#d9c79a",.38,.41+a*.03,s*.32+a*.045,{...o,rot:[0,0,-1.57]});t.ball(.04,"#ff7a3c",.17,.9,s*.07,{...e,glow:1})}),t.cyl(.17,.12,.42,7,"#4b3a2c",0,.6,0,{jitter:.2,top:"#6e5840"}).rock(.18,"#4b3a2c",.02,.88,0,{...e,top:"#7a6448",jitter:.2});for(let s=0;s<9;s++){let r=s*2.4;t.cone(.03,.24,4,"#d9c79a",Math.cos(r)*.13-.05,.5+s%4*.12,Math.sin(r)*.13*1.3,{rot:[Math.sin(r)*1.2,0,-Math.cos(r)*1.2]})}for(let[s,r,o,a]of[[-.04,1.05,0,.15],[-.12,.98,.12,.11],[-.12,.98,-.12,.11]])t.rock(a,"#5f7a2c",s,r,o,{...e,top:"#a3c04e",jitter:.2});return t.ball(.05,"#d8345a",.06,1.15,.08,e)}function F_(){let t=new gt;return t.ball(.17,"#2f3038",0,0,0,{top:"#565a6b",s:[1.6,.85,.9]}).ball(.12,"#2f3038",.3,.09,0,{top:"#565a6b"}).cone(.055,.2,5,"#e0a23c",.48,.07,0,{rot:[0,0,-1.65]}).box(.34,.03,.22,"#2f3038",-.36,.02,0),Oe((i)=>{let s={part:i>0?5:6,pivot:[0,.05,i*.1]};t.box(.32,.03,.36,"#2f3038",0,.06,i*.28,s).box(.25,.028,.26,"#565a6b",-.03,.06,i*.56,s);for(let r=0;r<3;r++)t.box(.07,.022,.26,"#2f3038",.05-r*.09,.06,i*(.76-r*.03),{...s,rot:[0,i*(.1+r*.16),0]});t.ball(.028,"#ff6a3c",.38,.13,i*.07,{glow:1})}),t}function O_(){let t=(n,i,s)=>({top:i,glow:s,part:3,pivot:[0,0,0]}),e=new gt;e.cone(.34,.8,9,"#3d7f8c",-.06,.02,0,{top:"#c9fff2",glow:.35,rot:[0,0,-.16]}).ball(.24,"#8fe3da",.04,.4,0,{top:"#eafff9",glow:.35}).ball(.16,"#12303a",.15,.38,0,{s:[.9,1.05,.95]});for(let n=0;n<5;n++)e.cone(.09,.4,5,"#2f6b78",-.12-n%2*.1,-.4,-.24+n*.12,{top:"#7fd6cf",glow:.25,rot:[3.14,0,.35]});return Oe((n)=>{e.ball(.036,"#f4ffb0",.28,.42,n*.065,{glow:1.2});let i={part:n>0?7:8,pivot:[0,.16,n*.2]};e.rod([0,.16,n*.2],[.34,.1,n*.3],.09,.05,"#7fd6cf",{...i,glow:.3}).ball(.065,"#dffff6",.38,.1,n*.3,{...i,glow:.4})}),e}var Cf={slime:()=>_f(.42,5),blob:()=>_f(.25,0),wolf:I_,troll:P_,beetle:D_,scorpion:N_,thorn:U_,raven:F_,ghost:O_,king:L_},xr="#a7a395",br="#87847a",ta="#5d5c5e",k_="#6e7686",Xc="#7d5a3a",fr="#5a3f29",mr="#a37c50",_n="#59626e",yn="#e9bd4a",Re={part:20,pivot:[0,0,0]},yf=(t)=>t<2?[xr,br]:t<4?["#98a0aa","#757e8a"]:["#6b7180","#525866"],qi={stone:[["#99958a","#b4b0a3","#77746b"],["#a39f93","#bfbbad","#7f7c72"],["#bdb8a9","#d8d3c4","#96917f"],["#8c97a8","#b0bac9","#667182"],["#555d74","#757f99","#3b4154"]],wood:"#8d6340",woodLight:"#b98a5a",woodDark:"#5f432c",iron:_n,gold:yn},B_=(t,e)=>t?Gd(qi,t,e):Wd(qi,e),pr=(t,e,n,i=.37)=>Vd(t,qi,e,n,i),z_={fire(t){let e=new gt;e.cyl(.98,1.05,.14,12,br,0,.07,0,{jitter:.1}).cyl(.76,.84,.14,12,xr,0,.2,0,{jitter:.1}).cyl(.44,.34,.34,10,ta,0,.42,0).cyl(.48,.48,.08,10,t?yn:_n,0,.58,0,{glow:t?.15:0});let n=4+t*2;for(let i=0;i<n;i++){let s=i/n*6.283+.39,r=Math.cos(s)*.84,o=Math.sin(s)*.84;e.brick(.18,.5+t*.18,.18,xr,r,.36+t*.09,o,{rot:[0,-s,0]}).cone(.12,.2,4,"#ffffff",r,.72+t*.18,o,{team:1,rot:[0,.785-s,0]})}for(let[i,s,r,o]of[[0,0,.75,"#ff7a1e"],[.13,.08,.5,"#ffae2e"],[-.14,.05,.55,"#ff9326"],[.02,-.13,.5,"#ffae2e"],[0,.02,.42,"#ffe27a"]])e.cone(.15+t*.03,r*(1+t*.25),6,o,i,.56+r*(1+t*.25)/2,s,{glow:1.3,part:24,pivot:[0,.56,0]});return e},bow(t){let e=new gt,n=pr(e,t,.86),i=1+t*.06;return e.rod([0,n,0],[0,n+.26,0],.06,.05,_n,Re).brick(.6*i,.08,.11,mr,.06,n+.31,0,Re),Oe((s)=>{e.rod([.3*i,n+.32,0],[.2,n+.34,s*.26*i],.035,.028,t>2?yn:Xc,Re).rod([.2,n+.34,s*.25*i],[.02,n+.33,s*.38*i],.028,.016,t>2?yn:Xc,Re).rod([.02,n+.33,s*.37*i],[-.2,n+.34,0],.009,.009,"#eee6d0",Re)}),e.rod([-.2,n+.38,0],[.42*i,n+.38,0],.015,.015,mr,Re).cone(.035,.11,5,"#e6edf3",.46*i,n+.38,0,{...Re,rot:[0,0,-1.57]})},mortar(t){let e=new gt,n=pr(e,t,.5,.43),i=1+t*.08,s=.3*i,r=.44*i;Oe((o)=>{e.brick(.3,.26,.08,fr,0,n+.14,o*.22,Re)}),e.ball(.2*i,ta,-.04,n+.18,0,Re).rod([-.04,n+.16,0],[s,n+r,0],.18*i,.21*i,"#4a4f5a",Re,12).rod([s-.05,n+r-.06,0],[s+.02,n+r+.03,0],.235*i,.235*i,t>2?yn:_n,Re,12).rod([s+.01,n+r+.02,0],[s+.03,n+r+.045,0],.15*i,.15*i,"#15151a",Re,10);for(let o=0;o<3;o++)e.ball(.09,"#2c2f36",-.33,n+.06+(o>1?.13:0),(o-.5)*.18-(o>1?.18:0));return e},frost(t){let e=new gt,n=pr(e,t,.52),i={part:23,pivot:[0,0,0],glow:.55},s=1+t*.18;for(let r=0;r<4;r++){let o=r*1.571+.785;e.horn([Math.cos(o)*.4,n,Math.sin(o)*.4],[Math.cos(o)*.3,1,Math.sin(o)*.3],[-Math.cos(o)*1.2,0,-Math.sin(o)*1.2],.42*s,.07,yf(t)[1],"#c8f0ff")}e.cone(.17*s,.42*s,6,"#6fd0ff",0,n+.5*s,0,{...i,top:"#f2fdff"}).cone(.17*s,.26*s,6,"#4fb4ee",0,n+.16*s,0,{...i,rot:[3.1416,0,0]});for(let r=0;r<=t+1;r++){let o=r/(t+2)*6.283;e.add(new gt().cone(.045,.16,5,"#a8e6ff",0,0,0).build(),"#a8e6ff",Math.cos(o)*.34,n+.34,Math.sin(o)*.34,i)}return e},rune(t){let e=new gt,[i,s]=yf(t),r=1.15+t*.16;e.cyl(.46,.52,.16,8,s,0,.08,0,{rot:[0,.39,0],jitter:.1}).cyl(.42,.42,.06,8,"#ffffff",0,.19,0,{team:1,rot:[0,.39,0]}).cyl(.17,.3,r,5,i,0,.18+r/2,0,{jitter:.2,rot:[0,.3,.02]});for(let a=0;a<5;a++){let l=a*1.2566+.93,c=.42+a%3*.28;for(let[h,u]of[[.08,.6],[-.08,-.6]])e.box(.03,.2,.045,"#9a7bff",Math.cos(l)*(.3-c*.085),c+h,Math.sin(l)*(.3-c*.085),{rot:[u,-l,0],glow:1.3})}let o={part:23,pivot:[0,0,0]};e.rock(.13+t*.025,"#c9b8ff",0,r+.42,0,{...o,glow:1});for(let a=0;a<2+t;a++){let l=a/(2+t)*6.283;e.rock(.075,s,Math.cos(l)*.32,r+.3,Math.sin(l)*.32,{...o,jitter:.2})}return t>2?e.cyl(.22,.22,.05,8,yn,0,r+.13,0,{glow:.2}):e},kettle(t){let e=new gt,n=pr(e,t,.34,.42),i=1+t*.1;for(let r=0;r<3;r++){let o=r*2.094+.5;e.rod([Math.cos(o)*.42,n,Math.sin(o)*.42],[0,n+1.02*i,0],.035,.03,fr)}e.ball(.06,_n,0,n+1.02*i,0).rod([0,n+1*i,0],[0,n+.5*i,0],.012,.012,_n).ball(.3*i,"#3a3d45",0,n+.34*i,0,{s:[1,.82,1]}).cyl(.29*i,.29*i,.07,12,t>1?yn:_n,0,n+.5*i,0).cyl(.24*i,.24*i,.04,12,"#8be04a",0,n+.535*i,0,{glow:.9});for(let r=0;r<4+t;r++)e.ball(.05+r%2*.025,"#c9ff8a",Math.cos(r*2.4)*.14*i,n+(.58+r%3*.1)*i,Math.sin(r*2.4)*.14*i,{glow:.9,part:24,pivot:[0,n+.5*i,0]});return e},bolt(t){let e=new gt,n=pr(e,t,1.06),i=1+t*.09;return e.cyl(.14,.18,.22,8,_n,0,n+.11,0,Re).brick(1*i,.12,.2,fr,.05,n+.28,0,Re).brick(.16,.2,.34,_n,.36*i,n+.3,0,Re),Oe((s)=>{e.rod([.36*i,n+.34,s*.1],[.14,n+.38,s*.62*i],.06,.03,t>2?yn:_n,Re).rod([.14,n+.38,s*.61*i],[-.36,n+.38,0],.013,.013,"#eee6d0",Re)}),e.rod([-.36,n+.4,0],[.64*i,n+.4,0],.03,.03,mr,Re).cone(.07,.24,6,t>1?"#9ff0e0":"#e6edf3",.74*i,n+.4,0,{...Re,rot:[0,0,-1.57],glow:t>1?.5:0}).cyl(.13,.13,.05,10,mr,-.36,n+.28,.14,{...Re,rot:[1.57,0,0]})},shop(){let t=new gt;t.brick(1.84,.14,1.76,br,0,.07,0).brick(1.5,.78,1.3,"#b3aa96",-.05,.5,0,{jitter:.1}).roof(1.72,1.66,.86,"#f0ece6",-.05,.88,0,{team:.85});for(let[e,n]of[[-.82,-.68],[.72,-.68],[-.82,.68],[.72,.68]])t.brick(.2,.98,.2,xr,e,.5,n).cone(.14,.26,4,k_,e,1.1,n,{rot:[0,.785,0]});return Oe((e)=>{t.box(.05,.3,.2,"#ffd27a",.72,.56,e*.42,{glow:.6}).cone(.14,.16,4,"#ffd27a",.715,.78,e*.42,{glow:.6,s:[.2,1,1],rot:[0,.785,0]})}),t.box(.06,.56,.34,fr,.72,.42,0).cyl(.2,.2,.05,14,yn,.82,1.2,0,{rot:[0,0,1.571],glow:.15}).brick(.28,1.2,.28,br,-.52,1.25,-.34).ball(.1,"#8a7bff",-.52,1.88,-.34,{glow:1,part:24,pivot:[-.52,1.84,-.34]}),t.brick(.3,.2,.18,_n,.5,.4,.98).brick(.2,.3,.14,fr,.5,.15,.98)},mine:(t)=>mf(qi,t,"#7f7d78"),saw:(t)=>gf(qi,t),quarry:(t)=>xf(qi,t),hut:(t)=>bf(qi,t)},If=(t,e,n=2)=>t==="wall"?B_(e,n):z_[t](e),Pf={chest:()=>{let t=new gt().brick(.62,.3,.44,Xc,0,.16,0).cyl(.22,.22,.62,10,mr,0,.3,0,{rot:[0,0,1.571]});for(let e of[-.24,0,.24])t.box(.06,.34,.46,yn,e,.17,0,{glow:.15}).cyl(.23,.23,.06,10,yn,e,.3,0,{rot:[0,0,1.571],glow:.15});return t.brick(.12,.14,.05,"#fff0b0",0,.28,.24,{glow:.5})},hearth:()=>{let t=new gt().cyl(.98,1.05,.1,12,br,0,.05,0,{jitter:.14});for(let e=0;e<9;e++){let n=e/9*6.283;t.brick(.3,.2,.24,xr,Math.cos(n)*.72,.17,Math.sin(n)*.72,{rot:[0,-n,.1*(e%3)],jitter:.1})}return t.cyl(.55,.55,.05,10,"#3a3532",0,.12,0).rod([-.3,.2,-.1],[.3,.2,.15],.06,.05,"#2e241d").rod([-.2,.22,.25],[.15,.22,-.3],.055,.05,"#392c22")},gate:()=>{let t=new gt;return Oe((e)=>{t.brick(.6,2.4,.6,ta,0,1.2,e*1.35,{jitter:.14}).brick(.74,.3,.74,"#494a50",0,.15,e*1.35).horn([0,2.3,e*1.35],[0,1,-e*.5],[0,-.2,-e*1.6],1.5,.3,ta,"#2f2f38")}),t.cyl(1.1,1.1,.08,16,"#c43bff",0,1.15,0,{rot:[0,0,1.571],glow:.9,top:"#4a1a7a"})}},vf=(t)=>{let e=Vo(1.45+t*.15,[[0,.95,0,.5],[.34,.82,.14,.36],[-.32,.84,-.1,.38]],"#3f5f3a","#7f9a55","#4d4234",.7);for(let n=0;n<11;n++){let i=n/11*6.283,s=.5+n%3*.08;e.rod([Math.cos(i)*s,1.3,Math.sin(i)*s],[Math.cos(i)*(s+.1),.55+n%3*.14,Math.sin(i)*(s+.1)],.055,.015,n%2?"#5c7a46":"#6f8c4e")}return e},Mf=(t,e=1.3)=>{let n=new gt().rod([0,0,0],[.08,e*.6,0],.11,.07,t);for(let[i,s,r]of[[.45,1,.1],[-.35,1.05,.2],[.05,1.15,-.38],[-.15,.85,-.3]])n.rod([.07,e*.52,0],[i,e*s,r],.045,.012,t).rod([i*.6,e*s*.78,r*.6],[i*.9,e*(s+.16),r*.3],.02,.006,t);return n},Sf=(t)=>{let e=new gt;e.cyl(.15,.17,1.2+t*.2,9,"#4d7a42",0,.6+t*.1,0,{top:"#8db05a"}).ball(.15,"#8db05a",0,1.2+t*.2,0);for(let[s,r]of t?[[1,.6],[-1,.8]]:[[1,.7]])e.rod([0,r,0],[s*.34,r+.06,0],.09,.09,"#4d7a42",{},8).rod([s*.34,r,0],[s*.34,r+.42,0],.095,.085,"#4d7a42",{top:"#8db05a"},8).ball(.085,"#8db05a",s*.34,r+.42,0);return e.ball(.06,"#ff7a8c",.05,1.34+t*.2,.03)},wf=(t)=>{let e=new gt;for(let i=0;i<5;i++){let s=i*1.257+t,r=.3+i%2*.12;e.horn([Math.cos(s)*r,0,Math.sin(s)*r],[Math.cos(s)*.5,1,Math.sin(s)*.5],[-Math.cos(s+.6)*2,.1,-Math.sin(s+.6)*2],1.5+i%3*.2,.09,"#43302c","#7a4f4a");for(let o=1;o<4;o++)e.cone(.03,.16,4,"#c9a98a",Math.cos(s)*(r+.1),o*.3,Math.sin(s)*(r+.1),{rot:[Math.sin(s)*1.3,0,-Math.cos(s)*1.3]})}for(let[i,s,r,o]of[[.1,1.05,.1,.34],[-.25,.8,-.15,.28],[.2,.7,-.25,.26]])e.rock(o,"#3c4a2c",i,s,r,{top:"#6f8040",jitter:.2,s:[1,.75,1]});return e.ball(.06,"#c42a4a",.25,1.1,.3).ball(.055,"#c42a4a",-.3,.95,.1)},Ef=()=>{let t=new gt;for(let[e,n,i]of[[0,0,.26],[.14,.08,.17],[-.1,.1,.14]])t.cyl(.025,.035,i,5,"#e6dcc4",e,i/2,n).ball(.09,"#7f4fa8",e,i,n,{top:"#c38ae6",s:[1,.6,1],glow:.25});return t},H_=()=>Kn("#4f6238","#93a558",6,.4).rod([.03,0,0],[.06,.52,.02],.01,.008,"#6d7a3c").cyl(.028,.028,.14,6,"#6b4426",.06,.54,.02),G_=()=>new gt().ball(.11,"#e9dfc8",0,.08,0,{s:[1.2,.9,1]}).ball(.03,"#2a2320",.1,.1,.05).ball(.03,"#2a2320",.1,.1,-.05).rod([-.25,.03,.2],[.05,.04,.28],.02,.02,"#e9dfc8"),W_=()=>{let t=new gt().brick(.66,.16,.66,"#8f8b82",0,.08,0).cyl(.23,.26,1.5,10,"#b5b0a2",0,.9,0,{jitter:.1});for(let e of[.55,1.05])t.cyl(.255,.255,.03,10,"#8f8b82",0,e,0);return t.brick(.6,.16,.6,"#a19c8e",.02,1.7,0,{rot:[.05,.1,.06]}).ball(.16,"#4d6b3a",.1,1.8,.05,{top:"#86a85a",s:[1.3,.4,1.2]})},Tf=()=>{let t=new gt;for(let[e,n,i,s,r]of[[-.18,.13,-.15,.4,.4],[.2,.12,.08,.36,-.3],[-.08,.11,.26,.32,.9],[.04,.32,-.02,.32,1.3],[.3,.09,-.28,.24,.2]])t.brick(s,s*.62,s*.72,n>.3?"#cdbd99":"#a89876",e,n,i,{rot:[r*.2,r,r*.25],jitter:.16});return t.cyl(.13,.13,.36,8,"#e2d5b5",-.28,.13,.1,{rot:[1.571,0,.7]})},Lf=(t)=>{let e=t==="hochland",n=t==="flut";return{sky:n?"#a9bdc6":e?"#c9cfe0":"#bccbc9",haze:[16,58],sun:e?"#fff0d8":"#ffe9c8",sunPower:2.7,air:"#cfdcff",earth:"#6f6a58",airPower:1.55,water:n?"#3f7f86":"#3a7780",soil:[["#5f6f3a","#7f8a4a"],["#eef3f8","#ffffff"],["#d9b06c","#e8c888"],["#54602f","#6f7238"],["#8f9866","#a8ab78"]],rock:["#5f6156","#8b97a6","#b07f50","#5a5348","#77756c"],mud:"#413c26",road:"#a39a84",hill:[["#748048","#8d9656"],["#c6d3e0","#e3ecf4"],["#c4945a","#d6ac70"],["#656a3a","#7f8046"],["#9ea676","#b2b584"]],bed:"#6b6a4a",trees:[[()=>vf(0),()=>vf(1),()=>Mf("#5b5142")],[()=>Xo(1.7,"#2f5d55","#4f8272","#f4fafd"),()=>Xo(2.1,"#2b544f","#48786b","#f4fafd"),()=>Xo(1.3,"#34655a","#568a78","#eef6fb")],[()=>Sf(0),()=>Sf(1),()=>Mf("#a98a62",1)],[()=>wf(0),()=>wf(1.4),()=>Vo(1.5,[[0,1,0,.5],[.3,.8,.2,.36],[-.3,.84,-.1,.38]],"#2f4426","#61762f","#3d2d26",.85)],[()=>Vo(1.4,[[0,1,0,.48],[.28,.82,.1,.34]],"#55793a","#a3bd5c")]],rocks:[0,1,2].map((i)=>()=>qo("#63656b","#a2a4a6",i)),wall:[],dress:df,paving:{types:[1,2,3],draw:ff,worn:[[.66,"#c3c8a8"],[.56,"#eef4fb"],[.62,"#fff0cf"],[.64,"#c2c29c"],[.84,"#f4f0e2"]]},prop:W_,rubble:Tf,vein:()=>Wo("#7f7d78"),decor:[[H_,()=>Kn("#4f6238","#93a558"),Ef,()=>Kn("#5f7040","#a5b262",7,.3)],[()=>Kn("#8fa5b0","#eef6fb",4,.16),()=>qo("#9fb0c0","#f4fafd",1)].map((i,s)=>s?()=>gr(i(),.3):i),[()=>Kn("#a08a4a","#e0cc88",4,.2),G_,()=>gr(qo("#b58452","#e8c088",2),.3)],[()=>Kn("#4a5a2a","#8a9a44",6,.28),Ef,()=>Kn("#5a3a34","#9a5a4a",5,.3)],[()=>Kn("#6f8a44","#b9c878"),()=>gr(Tf(),.6)]],decorChance:[.36,.1,.13,.36,.16]}};var kf=["#6f7d42","#dfe7ee","#d9b272","#5b6634","#a3a886"],_r=Zo.builds.findIndex((t)=>t.id==="fire"),vn=(t,e,n)=>{let i=Zo.builds.findIndex((s)=>s.id===n);return Object.values(t.b).filter((s)=>s[0]===i&&s[5]===e.you)},Df=(t)=>t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`:`${t} s`,Ss=(t,e,n)=>{let i=e.land.spots[n],s=t.b[e.taken[Math.floor(i.y)*e.land.w+Math.floor(i.x)]];return s?.[0]===_r?s:void 0};function Nf(t,e,n,i){let s=-1,r=kc;return e.land.spots.forEach((o,a)=>{if(!Ss(t,e,a)?.[7])return;let l=Math.hypot(o.x-n,o.y-i);if(l<r)r=l,s=a}),s}var Uf=(t,e)=>e.land.spots.some((n,i)=>{let s=Ss(t,e,i);return n.kind===of&&s?.[5]===e.you&&s[7]}),Ff=(t)=>t.map((e,n)=>(n===0?"":n===t.length-1?" und ":", ")+af[e]).join(""),$c=!1,qc=new Ut("#ffffff"),V_={defs:Zo,hat:"kapuze",theme:Lf,build:If,mobs:Cf,more:Pf,map:kf,lies:!0,fly:{bow:["arrow",.35,1],mortar:["boulder",2.4,1],frost:["frost",.5,1],rune:null,kettle:["poison",1.5,1],bolt:["spear",.15,1]},info:(t)=>({title:t.final?"Der Steinkönig ist da":t.wave?`Welle ${t.wave} von ${t.waves}`:"Noch ist es still",text:t.final?`noch ${Df(t.next)} durchhalten`:`in ${Df(t.next)} aus ${t.from.length===4?"allen Landen":Ff(t.from)}`}),lab:(t,e)=>vn(t,e,"shop").some((n)=>n[7])||Uf(t,e),study:(t,e)=>Uf(t,e)?"Im Archiv bekommst du die Hälfte der Kosten zurück.":"",tip(t,e){if(!vn(t,e,"fire").length)return"Such dir eine Ruine aus. Jede hat einen Vorteil. Dort Bauen, dann Herdfeuer: Das erste ist umsonst.";if(!vn(t,e,"fire").some((n)=>n[7]))return"Bleib beim Herdfeuer, bis es brennt.";if(!vn(t,e,"mine").length)return"Setz eine Goldmine auf die Ader in deiner Ruine.";if(!vn(t,e,"bow").length)return"Ein Bogenturm neben ein Tor: Dort müssen die Gegner durch.";if(vn(t,e,"wall").length<2)return"Mauer Lücken zu. Lass einen Weg offen, dann laufen sie dort an deinen Türmen vorbei.";if(!vn(t,e,"quarry").length&&t.r[e.you][2]<40)return"Stein wird knapp. Ein Steinmetz trägt Schutthaufen ab, oder tipp selbst auf einen.";if(t.wave>=2&&vn(t,e,"bow").every((n)=>n[3]===0))return"Tipp auf einen Turm und bau ihn aus.";if(t.wave>=4&&!vn(t,e,"shop").length)return"Die Werkstatt schaltet die Balliste und die Forschung frei.";if(t.wave>=5&&vn(t,e,"fire").length<2&&e.land.spots.some((n,i)=>!Ss(t,e,i)))return"Genug Vorräte? Erobere mit einem zweiten Herdfeuer eine weitere Ruine.";return""},may:(t,e,n,i,s)=>n===_r||Nf(t,e,i+.5,s+.5)>=0,cost(t,e,n,i,s,r){if(n===_r&&i===0&&!$c)return 0;let o=Nf(t,e,s,r);return o>=0&&e.land.spots[o].kind===rf?.8:1},note(t,e,n){let i=t.b[n];if(i[0]!==_r)return"";let s=e.land.spots.findIndex((o)=>Math.floor(o.x)===i[1]+1&&Math.floor(o.y)===i[2]+1),r=ys[e.land.spots[s]?.kind];return!r?"":r.id==="archiv"&&i[5]===e.you?"lab":`${r.name}: ${r.perk}`},grab:(t,e)=>t.down[e.you]?{text:`Gleich wieder auf den Beinen: ${t.down[e.you]} s`,done:1-t.down[e.you]/10,c:""}:null,marks:(t,e)=>t.from.map((n)=>({x:e.land.doors[n][0],y:e.land.doors[n][1],c:"#ff6ae0"})),props(t,e){e.land.spots.forEach((n,i)=>{if(Ss(t,e,i))return;let s=e.stage.height(n.x,n.y);if(e.stage.at("hearth").add(n.x,s,n.y,0,1,qc),t.chest[i])e.stage.at("chest").add(n.x,s+.12,n.y,i*1.3,1,qc)});for(let[n,i]of e.land.doors)e.stage.at("gate").add(n+.5,0,i+.5,-Math.atan2(e.land.h/2-i,e.land.w/2-n),1,qc)},overlay(t,e,n){let i=t.h[e.you],s=e.you>=0&&!vn(t,e,"fire").length;if(e.land.spots.forEach((r,o)=>{let a=ys[r.kind],l=Ss(t,e,o),c=i?Math.hypot(r.x-i[0],r.y-i[1]):0;if(l?.[7]&&e.placing>=0&&e.placing!==_r&&c<24)e.ring(n,r.x,r.y,kc,"rgba(255,190,90,.85)","",3,[12,8]);if(l)return;let h=e.at(r.x,r.y,1.1);if(h.on&&(e.you<0||c<14))X_(n,h.x,h.y,a.name,a.perk,e.you<0?1.15:1)}),s&&e.placing<0){let r=e.land.spots.map((o,a)=>({p:o,n:a,d:Math.hypot(o.x-i[0],o.y-i[1])})).filter((o)=>!Ss(t,e,o.n)).sort((o,a)=>o.d-a.d);for(let o of r.slice(0,3))if(o.d>9)e.guide(n,o.p.x,o.p.y,ys[o.p.kind].name,"#ffcf7a",.3)}for(let r in t.m)if(t.m[r][0]===lf&&e.you>=0)e.guide(n,t.m[r][1],t.m[r][2],"","#7ff0c8",3.4)},event(t,e,n){let[i,s,r,o]=t,a=n.you;if(i==="wave"){let l=s===e.waves,c=t.slice(2);n.panel.toast(l?"Der Steinkönig kommt":`Welle ${s}`,l?"Erlegt ihn oder haltet durch":c.length===4?"aus allen Landen":`aus ${Ff(c)}`),[0,.22].forEach((h,u)=>{Ue("sawtooth",l?92:147,l?90:145,.7,.1,h),Ue("triangle",(l?92:147)*(u?1.5:1),(l?92:147)*(u?1.49:1),.9,.16,h)})}else if(i==="lit"){if(s===a)$c=!0;let l=n.land.spots[r];if(!l)return;if(n.stage.burst(l.x,.8,l.y,26,3.2,["#ff9326","#ffe27a","#ff5a1e"],.12,1.1,2),s===a)n.panel.toast(ys[l.kind].name,ys[l.kind].perk);[392,494,587].forEach((c,h)=>Ue("triangle",c,c,.24,s===a?.13:.05,h*.1))}else if(i==="lost")n.panel.toast("Herdfeuer erloschen",s===a?"Deine Ruine ist gefallen":`Die Ruine von ${n.name(s)} ist gefallen`),[330,262,196].forEach((l,c)=>Ue("triangle",l,l*.97,.32,.14,c*.16));else if(i==="loot"){if(n.stage.burst(r,.5,o,16,2.6,["#ffd75a","#fff0b0"],.1,.9),s===a)n.float(r,o,`+${t[4]} Gold, Holz und Stein`,"#ffd75a",1.6),[660,880,990].forEach((l,c)=>Ue("triangle",l,l,.12,.1,c*.06))}else if(i==="bow"){let l=e.h[s];if(!l)return;n.stage.flights.push({kind:"arrow",x0:l[0],y0:.7+n.stage.height(l[0],l[1]),z0:l[1],to:()=>[r,.5,o],arc:.15,t:0,time:Math.max(60,Math.hypot(r-l[0],o-l[1])*60),size:.8}),n.play(l[0],l[1],"triangle",620,260,.06,.05)}else if(i==="bite"){let l=e.h[s];if(n.stage.burst(l[0],.7,l[1],8,2.4,["#ff5470","#ffd0d8"],.09,.6),s===a)Nn(90),n.stage.shake=.9,Ue("square",210,70,.25,.14)}else if(i==="down"){if(s===a)n.panel.toast("Niedergeschlagen","Gleich stehst du wieder am Herdfeuer"),Nn(250),Ue("triangle",420,110,.6,.16)}else if(i==="run"){let l=e.h[s];n.stage.burst(l[0],.1,l[1],8,1.8,["#d8d0b8"],.16,.5,2),n.play(l[0],l[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,494,587,784]:[330,277,220,165]).forEach((l,c)=>Ue("triangle",l,l,.34,.16,c*.17))},result(t,e){let n=t.h.map((i,s)=>s).sort((i,s)=>t.k[s][0]-t.k[i][0]);return{title:t.win?"Die Mauern halten":"Das letzte Feuer ist aus",text:t.win?`${t.waves} Wellen überstanden, der Morgen graut.`:`In Welle ${t.wave} von ${t.waves} fiel die letzte Ruine.`,rows:n.map((i)=>({name:e.name(i),color:dn[e.lobby.seats[i]?.color??7],value:`${t.k[i][0]} erlegt, ${t.k[i][4]} gebaut`}))}}};function X_(t,e,n,i,s,r){t.textAlign="center",t.textBaseline="middle",t.font=`400 ${17*r}px "New Rocker", serif`;let o=t.measureText(i).width;t.font=`600 ${12.5*r}px system-ui, sans-serif`;let a=Math.max(o,t.measureText(s).width)+20*r;t.fillStyle="rgba(24,26,34,.82)",t.beginPath(),t.roundRect(e-a/2,n-21*r,a,42*r,9*r),t.fill(),t.fillStyle="#dfe3ea",t.fillText(s,e,n+9*r),t.font=`400 ${17*r}px "New Rocker", serif`,t.fillStyle="#ffcf7a",t.fillText(i,e,n-8*r)}var Of=new Map;function q_(t,e){if(t!=="map")return null;let n=Of.get(e);if(!n){let i=Oc(hf(e,4,5),kf);Of.set(e,n=Tc(148,92,(s)=>s.drawImage(i,0,28,148,92,0,0,148,92)))}return Tc(148,92,(i)=>i.drawImage(n,0,0))}var ea=new Fc(V_),$_=ea.start.bind(ea);ea.start=(t,e)=>{$c=!1,$_(t,e)};Bd({id:"alte-mauern",title:"Alte Mauern",right:"buttons",view:ea,preview:q_,how:["<b>Gemeinsam:</b> Aus Moor, Frosthang, Wüste und Dornwald kommen Wellen und wollen eure Herdfeuer löschen. Solange eins brennt, seid ihr im Spiel.","<b>Ruine wählen:</b> Acht Ruinen, jede mit eigenem Grundriss und Vorteil. Ein Herdfeuer macht sie zu deiner, das erste ist umsonst. Gebaut wird nur im Umkreis.","<b>Gegner lenken:</b> Sie nehmen den kürzesten offenen Weg. Mauer Lücken zu, lass ein Tor frei und stell dort die Türme auf. Ist alles dicht, brechen sie durch.","<b>Türme mischen:</b> Panzerkäfer brauchen Mörser, Geister brauchen Magie, und nur Bogen, Balliste, Frost und Runen treffen in die Luft.","<b>Gold, Holz, Stein:</b> Goldmine auf eine Ader, Sägewerk an den Wald, Steinmetz zu den Schutthaufen. In leeren Ruinen stehen Kisten.","<b>Laufen und Bauen:</b> Links ziehen oder auf den Boden tippen. Auf ein eigenes Gebäude tippen, um es auszubauen. Anhöhen geben Türmen mehr Reichweite.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
