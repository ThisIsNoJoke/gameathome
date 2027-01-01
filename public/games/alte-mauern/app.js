var fh="188";var ph=0,uo=1,mh=2;var ws=1,Pr=2,Ki=3,ji=0,$e=1,Mn=2,pi=0,Es=1,fo=2,po=3,mo=4,gh=5;var Qi=100,xh=101,bh=102,_h=103,yh=104,vh=200,Mh=201,Sh=202,wh=203,Eh=204,Th=205,Ah=206,Rh=207,Ch=208,Ih=209,Ph=210,Lh=211,Dh=212,Nh=213,Uh=214,Fh=0,Oh=1,Bh=2,go=3,kh=4,zh=5,Hh=6,Gh=7,Vh=0,Wh=1,Xh=2,Sn=0,xo=1,bo=2,_o=3,Ts=4,yo=5,vo=6,Mo=7;var mi=301,Jn=302,As=303,Rs=304,Lr=1e3,Dr=1001,qh=1002,je=1003,Nr=1004;var So=1005;var nn=1006,$h=1007;var ts=1008;var fn=1009,Yh=1010,Zh=1011,Cs=1012,wo=1013,Kn=1014,wn=1015,En=1016,Eo=1017,To=1018,gi=1020,Jh=35902,Kh=35899,jh=1021,Qh=1022,Fn=1023,xi=1026,On=1027,tu=1028,Ao=1029,bi=1030,Ro=1031;var Co=1033,Ur=33776,Fr=33777,Or=33778,Br=33779,Io=35840,Po=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,Oo=37488,Bo=37489,kr=37490,ko=37491,zo=37808,Ho=37809,Go=37810,Vo=37811,Wo=37812,Xo=37813,qo=37814,$o=37815,Yo=37816,Zo=37817,Jo=37818,Ko=37819,jo=37820,Qo=37821,tl=36492,el=36494,nl=36495,il=36283,sl=36284,zr=36285,rl=36286;var al=3201;var ol=0,eu=1,_i="",Hr="srgb",ll="srgb-linear",cl="linear",ge="srgb";var nu=512,iu=513,su=514,hl=515,ru=516,au=517,ul=518,dl=519;var fl=35048;var pl="300 es",ml=2e3;function af(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var of={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")of.Float16Array=Float16Array;function lf(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function ys(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function ou(){let t=ys("canvas");return t.style.display="block",t}var Dc={},Zi=null;function gl(...t){let e="THREE."+t.shift();if(Zi)Zi("log",e,...t);else console.log(e,...t)}function lu(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qt(...t){t=lu(t);let e="THREE."+t.shift();if(Zi)Zi("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Xt(...t){t=lu(t);let e="THREE."+t.shift();if(Zi)Zi("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function yn(...t){let e=t.join(" ");if(e in Dc)return;Dc[e]=!0,qt(...t)}function cu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var hu={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class Bn{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ua=Math.PI/180,Cr=180/Math.PI;function es(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[t&255]+Oe[t>>8&255]+Oe[t>>16&255]+Oe[t>>24&255]+"-"+Oe[e&255]+Oe[e>>8&255]+"-"+Oe[e>>16&15|64]+Oe[e>>24&255]+"-"+Oe[n&63|128]+Oe[n>>8&255]+"-"+Oe[n>>16&255]+Oe[n>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function ie(t,e,n){return Math.max(e,Math.min(n,t))}function cf(t,e){return(t%e+e)%e}function Fa(t,e,n){return(1-n)*t+n*e}function Gr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function xl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=xl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function uf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=xl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class ut{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],g=s[r+2],x=s[r+3];if(h!==x||o!==u||l!==d||c!==g){let y=o*u+l*d+c*g+h*x;if(y<0)u=-u,d=-d,g=-g,x=-x,y=-y;let p=1-a;if(y<.9995){let f=Math.acos(y),b=Math.sin(f);p=Math.sin(p*f)/b,a=Math.sin(a*f)/b,o=o*p+u*a,l=l*p+d*a,c=c*p+g*a,h=h*p+x*a}else{o=o*p+u*a,l=l*p+d*a,c=c*p+g*a,h=h*p+x*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],g=s[r+3];return t[e]=a*g+c*h+o*d-l*u,t[e+1]=o*g+c*u+l*h-a*d,t[e+2]=l*g+c*d+a*u-o*h,t[e+3]=c*g-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*g,this._y=l*d*h-u*c*g,this._z=l*c*g+u*d*h,this._w=l*c*h-u*d*g;break;case"YXZ":this._x=u*c*h+l*d*g,this._y=l*d*h-u*c*g,this._z=l*c*g-u*d*h,this._w=l*c*h+u*d*g;break;case"ZXY":this._x=u*c*h-l*d*g,this._y=l*d*h+u*c*g,this._z=l*c*g+u*d*h,this._w=l*c*h-u*d*g;break;case"ZYX":this._x=u*c*h-l*d*g,this._y=l*d*h+u*c*g,this._z=l*c*g-u*d*h,this._w=l*c*h+u*d*g;break;case"YZX":this._x=u*c*h+l*d*g,this._y=l*d*h+u*c*g,this._z=l*c*g-u*d*h,this._w=l*c*h-u*d*g;break;case"XZY":this._x=u*c*h-l*d*g,this._y=l*d*h-u*c*g,this._z=l*c*g+u*d*h,this._w=l*c*h+u*d*g;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<1e-8)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oa.copy(this).projectOnVector(t),this.sub(Oa)}reflect(t){return this.sub(Oa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Oa=new O,Nc=new ke;class Jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],g=n[8],x=i[0],y=i[3],p=i[6],f=i[1],b=i[4],_=i[7],M=i[2],E=i[5],A=i[8];return s[0]=r*x+a*f+o*M,s[3]=r*y+a*b+o*E,s[6]=r*p+a*_+o*A,s[1]=l*x+c*f+h*M,s[4]=l*y+c*b+h*E,s[7]=l*p+c*_+h*A,s[2]=u*x+d*f+g*M,s[5]=u*y+d*b+g*E,s[8]=u*p+d*_+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,g=e*h+n*u+i*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=h*x,t[1]=(i*l-c*n)*x,t[2]=(a*n-i*r)*x,t[3]=u*x,t[4]=(c*e-i*o)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*o-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Ba=new Jt,Uc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function df(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Un(s.r),s.g=Un(s.g),s.b=Un(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Yi(s.r),s.g=Yi(s.g),s.b=Yi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var re=df();function Un(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Yi(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ni;class bl{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ni===void 0)Ni=ys("canvas");Ni.width=t.width,Ni.height=t.height;let i=Ni.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Ni}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ys("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Un(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Un(e[n]/255)*255);else e[n]=Un(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var ff=0;class Is{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(ka(i[r].image));else s.push(ka(i[r]))}else s=ka(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function ka(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return bl.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return qt("Texture: Unable to serialize Texture."),{}}var pf=0,za=new O;class Ne extends Bn{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ne.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=es(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(za).x}get height(){return this.source.getSize(za).y}get depth(){return this.source.getSize(za).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=300;Ne.DEFAULT_ANISOTROPY=1;class _e{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],g=o[9],x=o[2],y=o[6],p=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-x)<.01&&Math.abs(g-y)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+x)<.1&&Math.abs(g+y)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,_=(d+1)/2,M=(p+1)/2,E=(c+u)/4,A=(h+x)/4,m=(g+y)/4;if(b>_&&b>M)if(b<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(b),i=E/n,s=A/n;else if(_>M)if(_<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(_),n=E/i,s=m/i;else if(M<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(M),n=A/s,i=m/s;return this.set(n,i,s,e),this}let f=Math.sqrt((y-g)*(y-g)+(h-x)*(h-x)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(y-g)/f,this.y=(h-x)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _l extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ne({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends _l{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Vr extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class yl extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class oe{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,h,u,d,g,x,y){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,h,u,d,g,x,y)}set(t,e,n,i,s,r,a,o,l,c,h,u,d,g,x,y){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=s,p[5]=r,p[9]=a,p[13]=o,p[2]=l,p[6]=c,p[10]=h,p[14]=u,p[3]=d,p[7]=g,p[11]=x,p[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Ui.setFromMatrixColumn(t,0).length(),s=1/Ui.setFromMatrixColumn(t,1).length(),r=1/Ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,g=a*c,x=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=d+g*l,e[5]=u-x*l,e[9]=-a*o,e[2]=x-u*l,e[6]=g+d*l,e[10]=r*o}else if(t.order==="YXZ"){let u=o*c,d=o*h,g=l*c,x=l*h;e[0]=u+x*a,e[4]=g*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=d*a-g,e[6]=x+u*a,e[10]=r*o}else if(t.order==="ZXY"){let u=o*c,d=o*h,g=l*c,x=l*h;e[0]=u-x*a,e[4]=-r*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*c,e[9]=x-u*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let u=r*c,d=r*h,g=a*c,x=a*h;e[0]=o*c,e[4]=g*l-d,e[8]=u*l+x,e[1]=o*h,e[5]=x*l+u,e[9]=d*l-g,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let u=r*o,d=r*l,g=a*o,x=a*l;e[0]=o*c,e[4]=x-u*h,e[8]=g*h+d,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*h+g,e[10]=u-x*h}else if(t.order==="XZY"){let u=r*o,d=r*l,g=a*o,x=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=u*h+x,e[5]=r*c,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*c,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,n){let i=this.elements;if(Ze.subVectors(t,e),Ze.lengthSq()===0)Ze.z=1;if(Ze.normalize(),Xn.crossVectors(n,Ze),Xn.lengthSq()===0){if(Math.abs(n.z)===1)Ze.x+=1e-4;else Ze.z+=1e-4;Ze.normalize(),Xn.crossVectors(n,Ze)}return Xn.normalize(),er.crossVectors(Ze,Xn),i[0]=Xn.x,i[4]=er.x,i[8]=Ze.x,i[1]=Xn.y,i[5]=er.y,i[9]=Ze.y,i[2]=Xn.z,i[6]=er.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],g=n[2],x=n[6],y=n[10],p=n[14],f=n[3],b=n[7],_=n[11],M=n[15],E=i[0],A=i[4],m=i[8],v=i[12],T=i[1],I=i[5],R=i[9],D=i[13],N=i[2],U=i[6],z=i[10],q=i[14],k=i[3],Z=i[7],H=i[11],Y=i[15];return s[0]=r*E+a*T+o*N+l*k,s[4]=r*A+a*I+o*U+l*Z,s[8]=r*m+a*R+o*z+l*H,s[12]=r*v+a*D+o*q+l*Y,s[1]=c*E+h*T+u*N+d*k,s[5]=c*A+h*I+u*U+d*Z,s[9]=c*m+h*R+u*z+d*H,s[13]=c*v+h*D+u*q+d*Y,s[2]=g*E+x*T+y*N+p*k,s[6]=g*A+x*I+y*U+p*Z,s[10]=g*m+x*R+y*z+p*H,s[14]=g*v+x*D+y*q+p*Y,s[3]=f*E+b*T+_*N+M*k,s[7]=f*A+b*I+_*U+M*Z,s[11]=f*m+b*R+_*z+M*H,s[15]=f*v+b*D+_*q+M*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],g=t[3],x=t[7],y=t[11],p=t[15],f=o*d-l*u,b=a*d-l*h,_=a*u-o*h,M=r*d-l*c,E=r*u-o*c,A=r*h-a*c;return e*(x*f-y*b+p*_)-n*(g*f-y*M+p*E)+i*(g*b-x*M+p*A)-s*(g*_-x*E+y*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],g=t[12],x=t[13],y=t[14],p=t[15],f=e*a-n*r,b=e*o-i*r,_=e*l-s*r,M=n*o-i*a,E=n*l-s*a,A=i*l-s*o,m=c*x-h*g,v=c*y-u*g,T=c*p-d*g,I=h*y-u*x,R=h*p-d*x,D=u*p-d*y,N=f*D-b*R+_*I+M*T-E*v+A*m;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(a*D-o*R+l*I)*U,t[1]=(i*R-n*D-s*I)*U,t[2]=(x*A-y*E+p*M)*U,t[3]=(u*E-h*A-d*M)*U,t[4]=(o*T-r*D-l*v)*U,t[5]=(e*D-i*T+s*v)*U,t[6]=(y*_-g*A-p*b)*U,t[7]=(c*A-u*_+d*b)*U,t[8]=(r*R-a*T+l*m)*U,t[9]=(n*T-e*R-s*m)*U,t[10]=(g*E-x*_+p*f)*U,t[11]=(h*_-c*E-d*f)*U,t[12]=(a*v-r*I-o*m)*U,t[13]=(e*I-n*v+i*m)*U,t[14]=(x*b-g*M-y*f)*U,t[15]=(c*M-h*b+u*f)*U,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,g=s*h,x=r*c,y=r*h,p=a*h,f=o*l,b=o*c,_=o*h,{x:M,y:E,z:A}=n;return i[0]=(1-(x+p))*M,i[1]=(d+_)*M,i[2]=(g-b)*M,i[3]=0,i[4]=(d-_)*E,i[5]=(1-(u+p))*E,i[6]=(y+f)*E,i[7]=0,i[8]=(g+b)*A,i[9]=(y-f)*A,i[10]=(1-(u+x))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Ui.set(i[0],i[1],i[2]).length(),a=Ui.set(i[4],i[5],i[6]).length(),o=Ui.set(i[8],i[9],i[10]).length();if(s<0)r=-r;cn.copy(this);let l=1/r,c=1/a,h=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,e.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),g,x;if(o)g=s/(r-s),x=r*s/(r-s);else if(a===2e3)g=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),g,x;if(o)g=1/(r-s),x=r/(r-s);else if(a===2e3)g=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Ui=new O,cn=new oe,mf=new O(0,0,0),gf=new O(1,1,1),Xn=new O,er=new O,Ze=new O,Oc=new oe,Bc=new ke;class Ke{constructor(t=0,e=0,n=0,i=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class Wr{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var xf=0,kc=new O,Fi=new ke,Cn=new oe,nr=new O,us=new O,bf=new O,_f=new ke,zc=new O(1,0,0),Hc=new O(0,1,0),Gc=new O(0,0,1),Vc={type:"added"},yf={type:"removed"},Oi={type:"childadded",child:null},Ha={type:"childremoved",child:null},Ga=!0,Va=!0;class qe extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qe.DEFAULT_UP.clone();let t=new O,e=new Ke,n=new ke,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Jt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Ga,this.matrixWorldAutoUpdate=Va,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Gc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Gc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)nr.copy(t);else nr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)Cn.lookAt(us,nr,this.up);else Cn.lookAt(nr,us,this.up);if(this.quaternion.setFromRotationMatrix(Cn),i)Cn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Cn),this.quaternion.premultiply(Fi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Xt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null;else Xt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),Cn.multiply(t.parent.matrixWorld);return t.applyMatrix4(Cn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vc),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,bf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,_f,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),g=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga}static set DEFAULT_MATRIX_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ga=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Va}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Va=t}}qe.DEFAULT_UP=new O(0,1,0);class vn extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}}var vf={type:"move"};class Ps{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let y=e.getJointPose(x,n),p=this._getHandJoint(l,x);if(y!==null)p.matrix.fromArray(y.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=y.radius;p.visible=y!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,g=.005;if(l.inputState.pinching&&u>d+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(vf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},ai={h:0,s:0,l:0};function Wa(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return t+(e-t)*6*n;if(n<.5)return e;if(n<.6666666666666666)return t+(e-t)*6*(.6666666666666666-n);return t}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=cf(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Wa(r,s,t+.3333333333333333),this.g=Wa(r,s,t),this.b=Wa(r,s,t-.3333333333333333)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=uu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else qt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Un(t.r),this.g=Un(t.g),this.b=Un(t.b),this}copyLinearToSRGB(t){return this.r=Yi(t.r),this.g=Yi(t.g),this.b=Yi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return re.workingToColorSpace(Be.copy(this),t),Math.round(ie(Be.r*255,0,255))*65536+Math.round(ie(Be.g*255,0,255))*256+Math.round(ie(Be.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Be.copy(this),e);let{r:n,g:i,b:s}=Be,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t="srgb"){re.workingToColorSpace(Be.copy(this),t);let{r:e,g:n,b:i}=Be;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(hn),t.getHSL(ai),hn.s===0)hn.h=ai.h;if(ai.s===0)ai.h=hn.h;let n=Fa(hn.h,ai.h,e),i=Fa(hn.s,ai.s,e),s=Fa(hn.l,ai.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Be=new Lt;Lt.NAMES=uu;class Ls{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Ls(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Xr extends qe{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var un=new O,In=new O,Xa=new O,Pn=new O,Bi=new O,ki=new O,Wc=new O,qa=new O,$a=new O,Ya=new O,Za=new _e,Ja=new _e,Ka=new _e;class Nn{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){un.subVectors(i,e),In.subVectors(n,e),Xa.subVectors(t,e);let r=un.dot(un),a=un.dot(In),o=un.dot(Xa),l=In.dot(In),c=In.dot(Xa),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,g=(r*c-a*o)*u;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Pn)===null)return!1;return Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Pn)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Pn.x),o.addScaledVector(r,Pn.y),o.addScaledVector(a,Pn.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return Za.setScalar(0),Ja.setScalar(0),Ka.setScalar(0),Za.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),Ka.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(Za,s.x),r.addScaledVector(Ja,s.y),r.addScaledVector(Ka,s.z),r}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),In.subVectors(t,e),un.cross(In).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),In.subVectors(this.a,this.b),un.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Nn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Nn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Nn.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Nn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Nn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;Bi.subVectors(i,n),ki.subVectors(s,n),qa.subVectors(t,n);let o=Bi.dot(qa),l=ki.dot(qa);if(o<=0&&l<=0)return e.copy(n);$a.subVectors(t,i);let c=Bi.dot($a),h=ki.dot($a);if(c>=0&&h<=c)return e.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(Bi,r);Ya.subVectors(t,s);let d=Bi.dot(Ya),g=ki.dot(Ya);if(g>=0&&d<=g)return e.copy(s);let x=d*l-o*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ki,a);let y=c*g-d*h;if(y<=0&&h-c>=0&&d-g>=0)return Wc.subVectors(s,i),a=(h-c)/(h-c+(d-g)),e.copy(i).addScaledVector(Wc,a);let p=1/(y+x+u);return r=x*p,a=u*p,e.copy(n).addScaledVector(Bi,r).addScaledVector(ki,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class kn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,dn);else dn.fromBufferAttribute(s,r);dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();ir.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ir.copy(n.boundingBox)}ir.applyMatrix4(t.matrixWorld),this.union(ir)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(ds),sr.subVectors(this.max,ds),zi.subVectors(t.a,ds),Hi.subVectors(t.b,ds),Gi.subVectors(t.c,ds),!ja(Mf,zi,Hi,Gi,sr))return!1;qn.subVectors(Hi,zi),$n.subVectors(Gi,Hi),oi.subVectors(zi,Gi);let e=[0,-qn.z,qn.y,0,-$n.z,$n.y,0,-oi.z,oi.y,qn.z,0,-qn.x,$n.z,0,-$n.x,oi.z,0,-oi.x,-qn.y,qn.x,0,-$n.y,$n.x,0,-oi.y,oi.x,0];if(!ja(e,zi,Hi,Gi,sr))return!1;return rr.crossVectors(qn,$n),e=[rr.x,rr.y,rr.z],ja(e,zi,Hi,Gi,sr)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Ln=[new O,new O,new O,new O,new O,new O,new O,new O],dn=new O,ir=new kn,zi=new O,Hi=new O,Gi=new O,qn=new O,$n=new O,oi=new O,ds=new O,sr=new O,rr=new O,li=new O,Mf=[1,0,0,0,1,0,0,0,1];function ja(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){li.fromArray(t,r);let o=s.x*Math.abs(li.x)+s.y*Math.abs(li.y)+s.z*Math.abs(li.z),l=e.dot(li),c=n.dot(li),h=i.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new O,ar=new ut,Sf=0;class Xe extends Bn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?xl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ar.fromBufferAttribute(this,e),ar.applyMatrix3(t),this.setXY(e,ar.x,ar.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):uf(t,this.array)}}class qr extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $r extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}}var wf=new kn,fs=new O,Qa=new O;class yi{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else wf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fs.subVectors(t,this.center);let e=fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(fs,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else Qa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fs.copy(t.center).add(Qa)),this.expandByPoint(fs.copy(t.center).sub(Qa));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Ef=0,en=new oe,to=new qe,Vi=new O,Je=new kn,ps=new kn,xn=new O,or=new O,lr=new O;class Me extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(af(t)?$r:qr)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return to.lookAt(t),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new kn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Je.setFromBufferAttribute(s),this.morphTargetsRelative)or.addVectors(this.boundingBox.min,Je.min),lr.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(or),this.boundingBox.expandByPoint(lr);else this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new yi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(ps.setFromBufferAttribute(a),this.morphTargetsRelative)or.addVectors(Je.min,ps.min),lr.addVectors(Je.max,ps.max),Je.expandByPoint(or),Je.expandByPoint(lr);else Je.expandByPoint(ps.min),Je.expandByPoint(ps.max)}Je.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)xn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(xn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(xn.fromBufferAttribute(a,l),o)Vi.fromBufferAttribute(t,l),xn.add(Vi);i=Math.max(i,n.distanceToSquared(xn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new O,o[v]=new O;let c=new O,h=new O,u=new O,d=new ut,g=new ut,x=new ut,y=new O,p=new O;function f(v,T,I){l[v]=l[T]=l[I]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,I),d.fromBufferAttribute(s,v),g.fromBufferAttribute(s,T),x.fromBufferAttribute(s,I),h.sub(c),u.sub(c),g.sub(d),x.sub(d);let R=1/(g.x*x.y-x.x*g.y);if(!isFinite(R))return;y.copy(h).multiplyScalar(x.y).addScaledVector(u,-g.y).multiplyScalar(R),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-x.x).multiplyScalar(R),a[v].add(y),a[T].add(y),a[I].add(y),o[v].add(p),o[T].add(p),o[I].add(p)}let b=this.groups;if(b.length===0)b=[{start:0,count:t.count}];for(let v=0,T=b.length;v<T;++v){let I=b[v],{start:R,count:D}=I;for(let N=R,U=Math.min(t.count,R+D);N<U;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new O,M=new O,E=new O,A=new O;function m(v){E.fromBufferAttribute(i,v),A.copy(E);let T=a[v];if(_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),_.lengthSq()===0){if(Math.abs(A.x)<.9)_.set(1,0,0);else _.set(0,1,0);_.crossVectors(A,_).normalize()}M.crossVectors(A,T);let R=M.dot(o[v])<0?-1:1;r.setXYZW(v,_.x,_.y,_.z,R)}for(let v=0,T=n.count;v<T;++v)if(l[v])m(v);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),x=t.getX(u+1),y=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,g=0;for(let x=0,y=o.length;x<y;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*c;for(let p=0;p<c;p++)u[g++]=l[d++]}return new Xe(u,c,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Me,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);o.push(d)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var eo=new O,Tf=new O,Af=new Jt;class _n{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=eo.subVectors(n,e).cross(Tf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(eo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Af.getNormalMatrix(t),i=this.coplanarPoint(eo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var Rf=0;class jn extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=es(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Lt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new _n().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ut().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Dn=new O,no=new O,cr=new O,hr=new O;class vl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){no.copy(t).add(e).multiplyScalar(.5),cr.copy(e).sub(t).normalize(),hr.copy(this.origin).sub(no);let s=t.distanceTo(e)*.5,r=-this.direction.dot(cr),a=hr.dot(this.direction),o=-hr.dot(cr),l=hr.lengthSq(),c=Math.abs(1-r*r),h,u,d,g;if(c>0)if(h=r*o-a,u=r*a-o,g=s*c,h>=0)if(u>=-g)if(u<=g){let x=1/c;h*=x,u*=x,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-g)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=g)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(no).addScaledVector(cr,u);return d}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h;else a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,g=e.x-r.x,x=e.y-r.y,y=e.z-r.z,p=n.x-r.x,f=n.y-r.y,b=n.z-r.z,_=Math.abs(o),M=Math.abs(l),E=Math.abs(c),A,m,v,T,I,R,D,N,U,z,q,k;if(_>=M&&_>=E)if(v=o,R=h,U=g,k=p,o>=0)A=l,m=c,T=u,I=d,D=x,N=y,z=f,q=b;else A=c,m=l,T=d,I=u,D=y,N=x,z=b,q=f;else if(M>=E)if(v=l,R=u,U=x,k=f,l>=0)A=c,m=o,T=d,I=h,D=y,N=g,z=b,q=p;else A=o,m=c,T=h,I=d,D=g,N=y,z=p,q=b;else if(v=c,R=d,U=y,k=b,c>=0)A=o,m=l,T=h,I=u,D=g,N=x,z=p,q=f;else A=l,m=o,T=u,I=h,D=x,N=g,z=f,q=p;if(v===0)return null;let Z=A/v,H=m/v,Y=1/v,ct=T-Z*R,ot=I-H*R,et=D-Z*U,at=N-H*U,Et=z-Z*k,It=q-H*k,Dt=Et*at-It*et,mt=ct*It-ot*Et,jt=et*ot-at*ct;if(i){if(Dt<0||mt<0||jt<0)return null}else if((Dt<0||mt<0||jt<0)&&(Dt>0||mt>0||jt>0))return null;let Vt=Dt+mt+jt;if(Vt===0)return null;let Pt=Y*(Dt*R+mt*U+jt*k);if(Vt>0?Pt<0:Pt>0)return null;return this.at(Pt/Vt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ml extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var Xc=new oe,ci=new vl,ur=new yi,qc=new O,dr=new O,fr=new O,pr=new O,$c=new O,Yc=new O,Zc=new O,mr=new ut,gr=new ut,xr=new ut,io=new _e,br=new _e,Jc=new O,_r=new O;class ze extends qe{constructor(t=new Me,e=new Ml){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){br.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(io.fromBufferAttribute(r[l],e),a)br.addScaledVector(io,h);else br.addScaledVector(io.sub(n),h)}n.add(br)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(ur.copy(n.boundingSphere),ur.applyMatrix4(s),ci.copy(t.ray).recast(t.near),ur.containsPoint(ci.origin)===!1){if(ci.intersectSphere(ur,qc)===null)return;if(ci.origin.distanceToSquared(qc)>(t.far-t.near)**2)return}if(Xc.copy(s).invert(),ci.copy(t.ray).applyMatrix4(Xc),n.boundingBox!==null){if(ci.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,ci)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){let y=u[g],p=r[y.materialIndex],f=Math.max(y.start,d.start),b=Math.min(a.count,Math.min(y.start+y.count,d.start+d.count));for(let _=f,M=b;_<M;_+=3){let E=a.getX(_),A=a.getX(_+1),m=a.getX(_+2);if(i=yr(this,p,t,n,l,c,h,E,A,m),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let y=g,p=x;y<p;y+=3){let f=a.getX(y),b=a.getX(y+1),_=a.getX(y+2);if(i=yr(this,r,t,n,l,c,h,f,b,_),i)i.faceIndex=Math.floor(y/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,x=u.length;g<x;g++){let y=u[g],p=r[y.materialIndex],f=Math.max(y.start,d.start),b=Math.min(o.count,Math.min(y.start+y.count,d.start+d.count));for(let _=f,M=b;_<M;_+=3){let E=_,A=_+1,m=_+2;if(i=yr(this,p,t,n,l,c,h,E,A,m),i)i.faceIndex=Math.floor(_/3),i.face.materialIndex=y.materialIndex,e.push(i)}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let y=g,p=x;y<p;y+=3){let f=y,b=y+1,_=y+2;if(i=yr(this,r,t,n,l,c,h,f,b,_),i)i.faceIndex=Math.floor(y/3),e.push(i)}}}}function Cf(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;_r.copy(o),_r.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(_r);if(c<n.near||c>n.far)return null;return{distance:c,point:_r.clone(),object:t}}function yr(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,dr),t.getVertexAttribute("position",l,fr),t.getVertexAttribute("position",c,pr);let h=Cf(t,e,n,i,dr,fr,pr,Jc);if(h){let u=new O;if(Nn.getBarycoord(Jc,dr,fr,pr,u),s)t.getVertexAttribute("uv",o,mr),t.getVertexAttribute("uv",l,gr),t.getVertexAttribute("uv",c,xr),h.uv=new ut().addScaledVector(mr,u.x).addScaledVector(gr,u.y).addScaledVector(xr,u.z);if(r)t.getVertexAttribute("uv1",o,mr),t.getVertexAttribute("uv1",l,gr),t.getVertexAttribute("uv1",c,xr),h.uv1=new ut().addScaledVector(mr,u.x).addScaledVector(gr,u.y).addScaledVector(xr,u.z);if(a){if(t.getVertexAttribute("normal",o,$c),t.getVertexAttribute("normal",l,Yc),t.getVertexAttribute("normal",c,Zc),h.normal=new O().addScaledVector($c,u.x).addScaledVector(Yc,u.y).addScaledVector(Zc,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Nn.getNormal(dr,fr,pr,d.normal),h.face=d,h.barycoord=u}return h}class Yr extends Ne{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zn extends Xe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Wi=new oe,Kc=new oe,vr=[],jc=new kn,If=new oe,ms=new ze,gs=new yi;class Ds extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,If)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new kn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),jc.copy(t.boundingBox).applyMatrix4(Wi),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new yi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Wi),gs.copy(t.boundingSphere).applyMatrix4(Wi),this.boundingSphere.union(gs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ms.geometry=this.geometry,ms.material=this.material,ms.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(gs.copy(this.boundingSphere),gs.applyMatrix4(n),t.ray.intersectsSphere(gs)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Wi),Kc.multiplyMatrices(n,Wi),ms.matrixWorld=Kc,ms.raycast(t,vr);for(let r=0,a=vr.length;r<a;r++){let o=vr[r];o.instanceId=s,o.object=this,e.push(o)}vr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Zn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Yr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var hi=new yi,Pf=new ut(.5,.5),Mr=new O;class di{constructor(t=new _n,e=new _n,n=new _n,i=new _n,s=new _n,r=new _n){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],g=s[8],x=s[9],y=s[10],p=s[11],f=s[12],b=s[13],_=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,p-g,M-f).normalize(),i[1].setComponents(l+r,d+c,p+g,M+f).normalize(),i[2].setComponents(l+a,d+h,p+x,M+b).normalize(),i[3].setComponents(l-a,d-h,p-x,M-b).normalize(),n)i[4].setComponents(o,u,y,_).normalize(),i[5].setComponents(l-o,d-u,p-y,M-_).normalize();else if(i[4].setComponents(l-o,d-u,p-y,M-_).normalize(),e===2e3)i[5].setComponents(l+o,d+u,p+y,M+_).normalize();else if(e===2001)i[5].setComponents(o,u,y,_).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hi)}intersectsSprite(t){hi.center.set(0,0,0);let e=Pf.distanceTo(t.center);return hi.radius=.7071067811865476+e,hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(hi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Mr.x=i.normal.x>0?t.max.x:t.min.x,Mr.y=i.normal.y>0?t.max.y:t.min.y,Mr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Qc=new oe;class Zr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(Qc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new di;n[i].setFromProjectionMatrix(Qc,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new di;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new Zr().copy(this)}}class Jr extends Ne{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Kr extends Ne{constructor(t,e,n,i,s,r,a,o,l){super(t,e,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Qn extends Ne{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class jr extends Qn{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class Qr extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ti extends Me{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2));function g(x,y,p,f,b,_,M,E,A,m,v){let T=_/A,I=M/m,R=_/2,D=M/2,N=E/2,U=A+1,z=m+1,q=0,k=0,Z=new O;for(let H=0;H<z;H++){let Y=H*I-D;for(let ct=0;ct<U;ct++){let ot=ct*T-R;Z[x]=ot*f,Z[y]=Y*b,Z[p]=N,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[y]=0,Z[p]=E>0?1:-1,c.push(Z.x,Z.y,Z.z),h.push(ct/A),h.push(1-H/m),q+=1}}for(let H=0;H<m;H++)for(let Y=0;Y<A;Y++){let ct=u+Y+U*H,ot=u+Y+U*(H+1),et=u+(Y+1)+U*(H+1),at=u+(Y+1)+U*H;o.push(ct,ot,at),o.push(ot,et,at),k+=6}a.addGroup(d,k,v),d+=k,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class vi extends Me{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],g=0,x=[],y=n/2,p=0;if(f(),r===!1){if(t>0)b(!0);if(e>0)b(!1)}this.setIndex(c),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function f(){let _=new O,M=new O,E=0,A=(e-t)/n;for(let m=0;m<=s;m++){let v=[],T=m/s,I=T*(e-t)+t;for(let R=0;R<=i;R++){let D=R/i,N=D*o+a,U=Math.sin(N),z=Math.cos(N);M.x=I*U,M.y=-T*n+y,M.z=I*z,h.push(M.x,M.y,M.z),_.set(U,A,z).normalize(),u.push(_.x,_.y,_.z),d.push(D,1-T),v.push(g++)}x.push(v)}for(let m=0;m<i;m++)for(let v=0;v<s;v++){let T=x[v][m],I=x[v+1][m],R=x[v+1][m+1],D=x[v][m+1];if(t>0||v!==0)c.push(T,I,D),E+=3;if(e>0||v!==s-1)c.push(I,R,D),E+=3}l.addGroup(p,E,0),p+=E}function b(_){let M=g,E=new ut,A=new O,m=0,v=_===!0?t:e,T=_===!0?1:-1;for(let R=1;R<=i;R++)h.push(0,y*T,0),u.push(0,T,0),d.push(.5,.5),g++;let I=g;for(let R=0;R<=i;R++){let N=R/i*o+a,U=Math.cos(N),z=Math.sin(N);A.x=v*z,A.y=y*T,A.z=v*U,h.push(A.x,A.y,A.z),u.push(0,T,0),E.x=U*.5+.5,E.y=z*.5*T+.5,d.push(E.x,E.y),g++}for(let R=0;R<i;R++){let D=M+R,N=I+R;if(_===!0)c.push(N,N+1,D);else c.push(N+1,N,D);m+=3}l.addGroup(p,m,_===!0?1:2),p+=m}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vi(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ns extends vi{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ns(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ta extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(s.slice(),3)),this.setAttribute("uv",new me(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let b=new O,_=new O,M=new O;for(let E=0;E<e.length;E+=3)d(e[E+0],b),d(e[E+1],_),d(e[E+2],M),o(b,_,M,f)}function o(f,b,_,M){let E=M+1,A=[];for(let m=0;m<=E;m++){A[m]=[];let v=f.clone().lerp(_,m/E),T=b.clone().lerp(_,m/E),I=E-m;for(let R=0;R<=I;R++)if(R===0&&m===E)A[m][R]=v;else A[m][R]=v.clone().lerp(T,R/I)}for(let m=0;m<E;m++)for(let v=0;v<2*(E-m)-1;v++){let T=Math.floor(v/2);if(v%2===0)u(A[m][T+1]),u(A[m+1][T]),u(A[m][T]);else u(A[m][T+1]),u(A[m+1][T+1]),u(A[m+1][T])}}function l(f){let b=new O;for(let _=0;_<s.length;_+=3)b.x=s[_+0],b.y=s[_+1],b.z=s[_+2],b.normalize().multiplyScalar(f),s[_+0]=b.x,s[_+1]=b.y,s[_+2]=b.z}function c(){let f=new O;for(let b=0;b<s.length;b+=3){f.x=s[b+0],f.y=s[b+1],f.z=s[b+2];let _=y(f)/2/Math.PI+.5,M=p(f)/Math.PI+.5;r.push(_,1-M)}g(),h()}function h(){for(let f=0;f<r.length;f+=6){let b=r[f+0],_=r[f+2],M=r[f+4],E=Math.max(b,_,M),A=Math.min(b,_,M);if(E>.9&&A<.1){if(b<.2)r[f+0]+=1;if(_<.2)r[f+2]+=1;if(M<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,b){let _=f*3;b.x=t[_+0],b.y=t[_+1],b.z=t[_+2]}function g(){let f=new O,b=new O,_=new O,M=new O,E=new ut,A=new ut,m=new ut;for(let v=0,T=0;v<s.length;v+=9,T+=6){f.set(s[v+0],s[v+1],s[v+2]),b.set(s[v+3],s[v+4],s[v+5]),_.set(s[v+6],s[v+7],s[v+8]),E.set(r[T+0],r[T+1]),A.set(r[T+2],r[T+3]),m.set(r[T+4],r[T+5]),M.copy(f).add(b).add(_).divideScalar(3);let I=y(M);x(E,T+0,f,I),x(A,T+2,b,I),x(m,T+4,_,I)}}function x(f,b,_,M){if(M<0&&f.x===1)r[b]=f.x-1;if(_.x===0&&_.z===0)r[b]=M/2/Math.PI+.5}function y(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.vertices,t.indices,t.radius,t.detail)}}class Us extends ta{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Us(t.radius,t.detail)}}class rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new ut:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new oe;for(let d=0;d<=t;d++){let g=d/t;i[d]=this.getTangentAt(g,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ie(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,g))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ie(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)d=-d;for(let g=1;g<=t;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],d*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Fs extends rn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ut){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sl extends Fs{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,g*=h,s(a,o,d,g)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var th=new O,eh=new O,so=new wl,ro=new wl,ao=new wl;class El extends rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else eh.subVectors(i[0],i[1]).add(i[0]),l=eh;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else th.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=th;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),y=Math.pow(u.distanceToSquared(c),d);if(x<1e-4)x=1;if(g<1e-4)g=x;if(y<1e-4)y=x;so.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,g,x,y),ro.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,g,x,y),ao.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,g,x,y)}else if(this.curveType==="catmullrom")so.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),ro.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),ao.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(so.calc(o),ro.calc(o),ao.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function nh(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Lf(t,e){let n=1-t;return n*n*e}function Df(t,e){return 2*(1-t)*t*e}function Nf(t,e){return t*t*e}function bs(t,e,n,i){return Lf(t,e)+Df(t,n)+Nf(t,i)}function Uf(t,e){let n=1-t;return n*n*n*e}function Ff(t,e){let n=1-t;return 3*n*n*t*e}function Of(t,e){return 3*(1-t)*t*t*e}function Bf(t,e){return t*t*t*e}function _s(t,e,n,i,s){return Uf(t,e)+Ff(t,n)+Of(t,i)+Bf(t,s)}class ea extends rn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(_s(t,i.x,s.x,r.x,a.x),_s(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Tl extends rn{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(_s(t,i.x,s.x,r.x,a.x),_s(t,i.y,s.y,r.y,a.y),_s(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class na extends rn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Al extends rn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ia extends rn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(bs(t,i.x,s.x,r.x),bs(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rl extends rn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(bs(t,i.x,s.x,r.x),bs(t,i.y,s.y,r.y),bs(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class sa extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(nh(a,o.x,l.x,c.x,h.x),nh(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var lo=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:El,CubicBezierCurve:ea,CubicBezierCurve3:Tl,EllipseCurve:Fs,LineCurve:na,LineCurve3:Al,QuadraticBezierCurve:ia,QuadraticBezierCurve3:Rl,SplineCurve:sa});class Cl extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new lo[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Ir extends Cl{constructor(t){if(super(),this.type="Path",this.currentPoint=new ut,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new na(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new ia(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new ea(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new Fs(t,e,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Os extends Ir{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Ir().fromJSON(i))}return this}}function kf(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=du(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Wf(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,u=l;for(let d=n;d<s;d+=n){let g=t[d],x=t[d+1];if(g<o)o=g;if(x<l)l=x;if(g>h)h=g;if(x>u)u=x}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return vs(r,a,n,o,l,c,0),a}function du(t,e,n,i,s){let r;if(s===ep(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=ih(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=ih(a/i|0,t[a],t[a+1],r);if(r&&Ji(r,r.next))Ss(r),r=r.next;return r}function fi(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Ji(n,n.next)||ye(n.prev,n,n.next)===0)){if(Ss(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function vs(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)Zf(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?Hf(t,i,s,r):zf(t)){e.push(l.i,t.i,c.i),Ss(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)vs(fi(t),e,n,i,s,r,1);else if(a===1)t=Gf(fi(t),e),vs(t,e,n,i,s,r,2);else if(a===2)Vf(t,e,n,i,s,r);break}}}function zf(t){let e=t.prev,n=t,i=t.next;if(ye(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),g=Math.max(o,l,c),x=i.next;while(x!==e){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=g&&xs(s,o,r,l,a,c,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Hf(t,e,n,i){let s=t.prev,r=t,a=t.next;if(ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,g=Math.min(o,l,c),x=Math.min(h,u,d),y=Math.max(o,l,c),p=Math.max(h,u,d),f=co(g,x,e,n,i),b=co(y,p,e,n,i),{prevZ:_,nextZ:M}=t;while(_&&_.z>=f&&M&&M.z<=b){if(_.x>=g&&_.x<=y&&_.y>=x&&_.y<=p&&_!==s&&_!==a&&xs(o,h,l,u,c,d,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;if(_=_.prevZ,M.x>=g&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&xs(o,h,l,u,c,d,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}while(_&&_.z>=f){if(_.x>=g&&_.x<=y&&_.y>=x&&_.y<=p&&_!==s&&_!==a&&xs(o,h,l,u,c,d,_.x,_.y)&&ye(_.prev,_,_.next)>=0)return!1;_=_.prevZ}while(M&&M.z<=b){if(M.x>=g&&M.x<=y&&M.y>=x&&M.y<=p&&M!==s&&M!==a&&xs(o,h,l,u,c,d,M.x,M.y)&&ye(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Gf(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Ji(i,s)&&pu(i,n,n.next,s)&&Ms(i,s)&&Ms(s,i))e.push(i.i,n.i,s.i),Ss(n),Ss(n.next),n=t=s;n=n.next}while(n!==t);return fi(n)}function Vf(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&jf(a,o)){let l=mu(a,o);a=fi(a,a.next),l=fi(l,l.next),vs(a,e,n,i,s,r,0),vs(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function Wf(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=du(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Kf(c))}s.sort(Xf);for(let r=0;r<s.length;r++)n=qf(s[r],n);return n}function Xf(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function qf(t,e){let n=$f(t,e);if(!n)return e;let i=mu(n,t);return fi(i,i.next),fi(n,n.next)}function $f(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(Ji(t,n))return n;do{if(Ji(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&fu(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(Ms(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&Yf(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function Yf(t,e){return ye(t.prev,t,e.prev)<0&&ye(e.next,t,t.next)<0}function Zf(t,e,n,i){let s=t;do{if(s.z===0)s.z=co(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,Jf(s)}function Jf(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function co(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function Kf(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function fu(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function xs(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&fu(t,e,n,i,s,r,a,o)}function jf(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!Qf(t,e)&&(Ms(t,e)&&Ms(e,t)&&tp(t,e)&&(ye(t.prev,t,e.prev)||ye(t,e.prev,e))||Ji(t,e)&&ye(t.prev,t,t.next)>0&&ye(e.prev,e,e.next)>0)}function ye(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ji(t,e){return t.x===e.x&&t.y===e.y}function pu(t,e,n,i){let s=wr(ye(t,e,n)),r=wr(ye(t,e,i)),a=wr(ye(n,i,t)),o=wr(ye(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&Sr(t,n,e))return!0;if(r===0&&Sr(t,i,e))return!0;if(a===0&&Sr(n,t,i))return!0;if(o===0&&Sr(n,e,i))return!0;return!1}function Sr(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function wr(t){return t>0?1:t<0?-1:0}function Qf(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&pu(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function Ms(t,e){return ye(t.prev,t,t.next)<0?ye(t,e,t.next)>=0&&ye(t,t.prev,e)>=0:ye(t,e,t.prev)<0||ye(t,t.next,e)<0}function tp(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function mu(t,e){let n=ho(t.i,t.x,t.y),i=ho(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function ih(t,e,n,i){let s=ho(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ss(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function ho(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ep(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class gu{static triangulate(t,e,n=2){return kf(t,e,n)}}class ui{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return ui.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];sh(t),rh(n,t);let r=t.length;e.forEach(sh);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,rh(n,e[o]);let a=gu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function sh(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function rh(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Bs extends Me{constructor(t=new Os([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new me(i,3)),this.setAttribute("uv",new me(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,f=e.UVGenerator!==void 0?e.UVGenerator:np,b,_=!1,M,E,A,m;if(p){b=p.getSpacedPoints(c),_=!0,u=!1;let P=p.isCatmullRomCurve3?p.closed:!1;M=p.computeFrenetFrames(c,P),E=new O,A=new O,m=new O}if(!u)y=0,d=0,g=0,x=0;let v=a.extractPoints(l),{shape:T,holes:I}=v;if(!ui.isClockWise(T))T=T.reverse();for(let P=0,K=I.length;P<K;P++){let G=I[P];if(ui.isClockWise(G))I[P]=G.reverse()}function D(P){let j=P[0];for(let it=1;it<=P.length;it++){let vt=it%P.length,yt=P[vt],kt=yt.x-j.x,Rt=yt.y-j.y,Ft=kt*kt+Rt*Rt,F=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(j.x),Math.abs(j.y)),he=10000000000000001e-36*F*F;if(Ft<=he){P.splice(vt,1),it--;continue}j=yt}}D(T),I.forEach(D);let N=I.length,U=T;for(let P=0;P<N;P++){let K=I[P];T=T.concat(K)}function z(P,K,G){if(!K)Xt("ExtrudeGeometry: vec does not exist");return P.clone().addScaledVector(K,G)}let q=T.length;function k(P,K,G){let j,it,vt,yt=P.x-K.x,kt=P.y-K.y,Rt=G.x-P.x,Ft=G.y-P.y,F=yt*yt+kt*kt,he=yt*Ft-kt*Rt;if(Math.abs(he)>Number.EPSILON){let $t=Math.sqrt(F),ue=Math.sqrt(Rt*Rt+Ft*Ft),gt=K.x-kt/$t,de=K.y+yt/$t,Wt=G.x-Ft/ue,Kt=G.y+Rt/ue,Ae=((Wt-gt)*Ft-(Kt-de)*Rt)/(yt*Ft-kt*Rt);j=gt+yt*Ae-P.x,it=de+kt*Ae-P.y;let C=j*j+it*it;if(C<=2)return new ut(j,it);else vt=Math.sqrt(C/2)}else{let $t=!1;if(yt>Number.EPSILON){if(Rt>Number.EPSILON)$t=!0}else if(yt<-Number.EPSILON){if(Rt<-Number.EPSILON)$t=!0}else if(Math.sign(kt)===Math.sign(Ft))$t=!0;if($t)j=-kt,it=yt,vt=Math.sqrt(F);else j=yt,it=kt,vt=Math.sqrt(F/2)}return new ut(j/vt,it/vt)}let Z=[];for(let P=0,K=U.length,G=K-1,j=P+1;P<K;P++,G++,j++){if(G===K)G=0;if(j===K)j=0;Z[P]=k(U[P],U[G],U[j])}let H=[],Y,ct=Z.concat();for(let P=0,K=N;P<K;P++){let G=I[P];Y=[];for(let j=0,it=G.length,vt=it-1,yt=j+1;j<it;j++,vt++,yt++){if(vt===it)vt=0;if(yt===it)yt=0;Y[j]=k(G[j],G[vt],G[yt])}H.push(Y),ct=ct.concat(Y)}let ot;if(y===0)ot=ui.triangulateShape(U,I);else{let P=[],K=[];for(let G=0;G<y;G++){let j=G/y,it=d*Math.cos(j*Math.PI/2),vt=g*Math.sin(j*Math.PI/2)+x;for(let yt=0,kt=U.length;yt<kt;yt++){let Rt=z(U[yt],Z[yt],vt);if(mt(Rt.x,Rt.y,-it),j===0)P.push(Rt)}for(let yt=0,kt=N;yt<kt;yt++){let Rt=I[yt];Y=H[yt];let Ft=[];for(let F=0,he=Rt.length;F<he;F++){let $t=z(Rt[F],Y[F],vt);if(mt($t.x,$t.y,-it),j===0)Ft.push($t)}if(j===0)K.push(Ft)}}ot=ui.triangulateShape(P,K)}let et=ot.length,at=g+x;for(let P=0;P<q;P++){let K=u?z(T[P],ct[P],at):T[P];if(!_)mt(K.x,K.y,0);else A.copy(M.normals[0]).multiplyScalar(K.x),E.copy(M.binormals[0]).multiplyScalar(K.y),m.copy(b[0]).add(A).add(E),mt(m.x,m.y,m.z)}for(let P=1;P<=c;P++)for(let K=0;K<q;K++){let G=u?z(T[K],ct[K],at):T[K];if(!_)mt(G.x,G.y,h/c*P);else A.copy(M.normals[P]).multiplyScalar(G.x),E.copy(M.binormals[P]).multiplyScalar(G.y),m.copy(b[P]).add(A).add(E),mt(m.x,m.y,m.z)}for(let P=y-1;P>=0;P--){let K=P/y,G=d*Math.cos(K*Math.PI/2),j=g*Math.sin(K*Math.PI/2)+x;for(let it=0,vt=U.length;it<vt;it++){let yt=z(U[it],Z[it],j);mt(yt.x,yt.y,h+G)}for(let it=0,vt=I.length;it<vt;it++){let yt=I[it];Y=H[it];for(let kt=0,Rt=yt.length;kt<Rt;kt++){let Ft=z(yt[kt],Y[kt],j);if(!_)mt(Ft.x,Ft.y,h+G);else mt(Ft.x,Ft.y+b[c-1].y,b[c-1].x+G)}}}Et(),It();function Et(){let P=i.length/3;if(u){let K=0,G=q*K;for(let j=0;j<et;j++){let it=ot[j];jt(it[2]+G,it[1]+G,it[0]+G)}K=c+y*2,G=q*K;for(let j=0;j<et;j++){let it=ot[j];jt(it[0]+G,it[1]+G,it[2]+G)}}else{for(let K=0;K<et;K++){let G=ot[K];jt(G[2],G[1],G[0])}for(let K=0;K<et;K++){let G=ot[K];jt(G[0]+q*c,G[1]+q*c,G[2]+q*c)}}n.addGroup(P,i.length/3-P,0)}function It(){let P=i.length/3,K=0;Dt(U,K),K+=U.length;for(let G=0,j=I.length;G<j;G++){let it=I[G];Dt(it,K),K+=it.length}n.addGroup(P,i.length/3-P,1)}function Dt(P,K){let G=P.length;while(--G>=0){let j=G,it=G-1;if(it<0)it=P.length-1;for(let vt=0,yt=c+y*2;vt<yt;vt++){let kt=q*vt,Rt=q*(vt+1),Ft=K+j+kt,F=K+it+kt,he=K+it+Rt,$t=K+j+Rt;Vt(Ft,F,he,$t)}}}function mt(P,K,G){o.push(P),o.push(K),o.push(G)}function jt(P,K,G){Pt(P),Pt(K),Pt(G);let j=i.length/3,it=f.generateTopUV(n,i,j-3,j-2,j-1);Zt(it[0]),Zt(it[1]),Zt(it[2])}function Vt(P,K,G,j){Pt(P),Pt(K),Pt(j),Pt(K),Pt(G),Pt(j);let it=i.length/3,vt=f.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);Zt(vt[0]),Zt(vt[1]),Zt(vt[3]),Zt(vt[1]),Zt(vt[2]),Zt(vt[3])}function Pt(P){i.push(o[P*3+0]),i.push(o[P*3+1]),i.push(o[P*3+2])}function Zt(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ip(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new lo[i.type]().fromJSON(i);return new Bs(n,t.options)}}var np={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],g=e[s*3+1],x=e[s*3+2],y=e[r*3],p=e[r*3+1],f=e[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ut(a,1-l),new ut(c,1-u),new ut(d,1-x),new ut(y,1-f)];else return[new ut(o,1-l),new ut(h,1-u),new ut(g,1-x),new ut(p,1-f)]}};function ip(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Mi extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],g=[],x=[],y=[];for(let p=0;p<c;p++){let f=p*u-r;for(let b=0;b<l;b++){let _=b*h-s;g.push(_,-f,0),x.push(0,0,1),y.push(b/a),y.push(1-p/o)}}for(let p=0;p<o;p++)for(let f=0;f<a;f++){let b=f+l*p,_=f+l*(p+1),M=f+1+l*(p+1),E=f+1+l*p;d.push(b,_,E),d.push(_,M,E)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.widthSegments,t.heightSegments)}}class ks extends Me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],g=[],x=[],y=[];for(let p=0;p<=n;p++){let f=[],b=p/n,_=r+b*a,M=t*Math.cos(_),E=Math.sqrt(t*t-M*M),A=0;if(p===0&&r===0)A=.5/e;else if(p===n&&o===Math.PI)A=-.5/e;for(let m=0;m<=e;m++){let v=m/e,T=i+v*s;h.x=-E*Math.cos(T),h.y=M,h.z=E*Math.sin(T),g.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),y.push(v+A,1-b),f.push(l++)}c.push(f)}for(let p=0;p<n;p++)for(let f=0;f<e;f++){let b=c[p][f+1],_=c[p][f],M=c[p+1][f],E=c[p+1][f+1];if(p!==0||r>0)d.push(b,_,E);if(p!==n-1||o<Math.PI)d.push(_,M,E)}this.setIndex(d),this.setAttribute("position",new me(g,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ks(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Si(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(ah(s))if(s.isRenderTargetTexture)qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(ah(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function He(t){let e={};for(let n=0;n<t.length;n++){let i=Si(t[n]);for(let s in i)e[s]=i[s]}return e}function ah(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function sp(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Il(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return re.workingColorSpace}var xu={clone:Si,merge:He},rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ap=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends jn{constructor(t){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rp,this.fragmentShader=ap,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Pl extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ra extends jn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wi extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zs extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ll extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Xi(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Er(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ei{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Dl extends Ei{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(n-e)/(i-e),x=g*g,y=x*g,p=-u*y+2*u*x-u*g,f=(1+u)*y+(-1.5-2*u)*x+(-.5+u)*g+1,b=(-1-d)*y+(1.5+d)*x+.5*g,_=d*y-d*x;for(let M=0;M!==a;++M)s[M]=p*r[c+M]+f*r[l+M]+b*r[o+M]+_*r[h+M];return s}}class Nl extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Ul extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Fl extends Ei{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-e)/(i-e),x=1-g;for(let y=0;y!==a;++y)s[y]=r[l+y]*x+r[o+y]*g;return s}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let x=r[l+g],y=r[o+g],p=d*u+g*2,f=h[p],b=h[p+1],_=t*u+g*2,M=c[_],E=c[_+1],A=lp(n,e,f,M,i);s[g]=bu(A,x,b,E,y)}return s}}function bu(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function op(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function lp(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=bu(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=op(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xi(e,this.TimeBufferType),this.values=Xi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Xi(t.times,Array),values:Xi(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Er(t.settings))n.settings={inTangents:Xi(t.settings.inTangents,Array),outTangents:Xi(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Er(this.settings))oh(this.settings.inTangents,t),oh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Er(this.settings))lh(this.settings.inTangents,t),lh(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Xt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Xt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(lf(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let g=0;g!==n;++g){let x=e[h+g];if(x!==e[u+g]||x!==e[d+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Er(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function oh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function lh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ti extends an{constructor(t,e,n){super(t,e,n)}}Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=2300;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;class Ol extends an{constructor(t,e,n,i){super(t,e,n,i)}}Ol.prototype.ValueTypeName="color";class Bl extends an{constructor(t,e,n,i){super(t,e,n,i)}}Bl.prototype.ValueTypeName="number";class kl extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)ke.slerpFlat(s,0,r,l-a,r,l,o);return s}}class aa extends an{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}}aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;class Ai extends an{constructor(t,e,n){super(t,e,n)}}Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=2300;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;class zl extends an{constructor(t,e,n,i){super(t,e,n,i)}}zl.prototype.ValueTypeName="vector";class Hl{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],g=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var _u=new Hl;class Gl{constructor(t){if(this.manager=t!==void 0?t:_u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Gl.DEFAULT_MATERIAL_NAME="__DEFAULT";class oa extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class la extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var oo=new oe,ch=new O,hh=new O;class Vl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new di,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ch.setFromMatrixPosition(t.matrixWorld),e.position.copy(ch),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(oo,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);e.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Tr=new O,Ar=new ke,bn=new O;class ca extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Tr,Ar,bn),bn.x===1&&bn.y===1&&bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Tr,Ar,bn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Tr,Ar,bn),bn.x===1&&bn.y===1&&bn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Tr,Ar,bn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Yn=new O,uh=new ut,dh=new ut;class Ve extends ca{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,uh,dh),e.subVectors(dh,uh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class ha extends ca{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class yu extends Vl{constructor(){super(new ha(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ua extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new yu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var qi=-90,$i=1;class Hs extends qe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ve(qi,$i,t,e);i.layers=this.layers,this.add(i);let s=new Ve(qi,$i,t,e);s.layers=this.layers,this.add(s);let r=new Ve(qi,$i,t,e);r.layers=this.layers,this.add(r);let a=new Ve(qi,$i,t,e);a.layers=this.layers,this.add(a);let o=new Ve(qi,$i,t,e);o.layers=this.layers,this.add(o);let l=new Ve(qi,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;if(t.isWebGLRenderer===!0)y=t.state.buffers.depth.getReversed();else y=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),y&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),y&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wl extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var Xl="\\[\\]\\.:\\/",cp=new RegExp("["+Xl+"]","g"),ql="[^"+Xl+"]",hp="[^"+Xl.replace("\\.","")+"]",up=/((?:WC+[\/:])*)/.source.replace("WC",ql),dp=/(WCOD+)?/.source.replace("WCOD",hp),fp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),pp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),mp=new RegExp("^"+up+dp+fp+pp+"$"),gp=["material","materials","bones","map"],Rr=["__proto__","constructor","prototype"];class vu{constructor(t,e,n){let i=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class fe{constructor(t,e,n){this.path=e,this.parsedPath=n||fe.parseTrackName(e),this.node=fe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new fe(t,e,n);else return new fe.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cp,"")}static parseTrackName(t){let e=mp.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(gp.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=fe.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Rr.includes(n)||Rr.includes(e.objectIndex)||Rr.includes(i)||Rr.includes(s)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}fe.Composite=vu;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xb=new Float32Array(1);class Mu{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function $l(t,e,n,i){let s=xp(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function xp(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)qt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Wu(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function bp(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,g=t.createBuffer();t.bindBuffer(c,g),t.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let g=0;for(let x=1;x<d.length;x++){let y=d[g],p=d[x];if(p.start<=y.start+y.count+1)y.count=Math.max(y.count,p.start+p.count-y.start);else++g,d[g]=p}d.length=g+1;for(let x=0,y=d.length;x<y;x++){let p=d[x];t.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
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
#endif`,Tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ap=`#ifdef USE_BATCHING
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
#endif`,Rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lp=`#ifdef USE_IRIDESCENCE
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
#endif`,Dp=`#ifdef USE_BUMPMAP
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
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gp=`#define PI 3.141592653589793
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
} // validated`,Vp=`vec3 transformedNormal = objectNormal;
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
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,nm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,im=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rm=`#ifdef USE_GRADIENTMAP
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
}`,am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hm=`#ifdef USE_ANISOTROPY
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
#endif`,um=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,mm=`PhysicalMaterial material;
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
#endif`,gm=`uniform sampler2D dfgLUT;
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
}`,xm=`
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
#endif`,bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ym=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Am=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rm=`#if defined( USE_POINTS_UV )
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
#endif`,Cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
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
#endif`,Um=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Om=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hm=`#ifdef USE_NORMALMAP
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
#endif`,Gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$m=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i0=`float getShadowMask() {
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
}`,s0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,a0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,h0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,d0=`#ifdef USE_TRANSMISSION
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
#endif`,f0=`#ifdef USE_TRANSMISSION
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
#endif`,p0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,b0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,M0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,E0=`#if DEPTH_PACKING == 3200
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
}`,T0=`#define DISTANCE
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
}`,A0=`#define DISTANCE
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,P0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#define LAMBERT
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
}`,U0=`#define LAMBERT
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
}`,F0=`#define MATCAP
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
}`,O0=`#define MATCAP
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
}`,B0=`#define NORMAL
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
}`,k0=`#define NORMAL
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
}`,z0=`#define PHONG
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
}`,H0=`#define PHONG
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
}`,G0=`#define STANDARD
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
}`,V0=`#define STANDARD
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
}`,W0=`#define TOON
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
}`,X0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,$0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 color;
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
}`,J0=`uniform float rotation;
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
}`,K0=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:vp,alphamap_pars_fragment:Mp,alphatest_fragment:Sp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Tp,batching_pars_vertex:Ap,batching_vertex:Rp,begin_vertex:Cp,beginnormal_vertex:Ip,bsdfs:Pp,iridescence_fragment:Lp,bumpmap_pars_fragment:Dp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Fp,clipping_planes_vertex:Op,color_fragment:Bp,color_pars_fragment:kp,color_pars_vertex:zp,color_vertex:Hp,common:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:qp,emissivemap_pars_fragment:$p,colorspace_fragment:Yp,colorspace_pars_fragment:Zp,envmap_fragment:Jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:hm,envmap_vertex:tm,fog_vertex:em,fog_pars_vertex:nm,fog_fragment:im,fog_pars_fragment:sm,gradientmap_pars_fragment:rm,lightmap_pars_fragment:am,lights_lambert_fragment:om,lights_lambert_pars_fragment:lm,lights_pars_begin:cm,lights_toon_fragment:um,lights_toon_pars_fragment:dm,lights_phong_fragment:fm,lights_phong_pars_fragment:pm,lights_physical_fragment:mm,lights_physical_pars_fragment:gm,lights_fragment_begin:xm,lights_fragment_maps:bm,lights_fragment_end:_m,lightprobes_pars_fragment:ym,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:Mm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:wm,map_fragment:Em,map_pars_fragment:Tm,map_particle_fragment:Am,map_particle_pars_fragment:Rm,metalnessmap_fragment:Cm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Pm,morphcolor_vertex:Lm,morphnormal_vertex:Dm,morphtarget_pars_vertex:Nm,morphtarget_vertex:Um,normal_fragment_begin:Fm,normal_fragment_maps:Om,normal_pars_fragment:Bm,normal_pars_vertex:km,normal_vertex:zm,normalmap_pars_fragment:Hm,clearcoat_normal_fragment_begin:Gm,clearcoat_normal_fragment_maps:Vm,clearcoat_pars_fragment:Wm,iridescence_pars_fragment:Xm,opaque_fragment:qm,packing:$m,premultiplied_alpha_fragment:Ym,project_vertex:Zm,dithering_fragment:Jm,dithering_pars_fragment:Km,roughnessmap_fragment:jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:t0,shadowmap_pars_vertex:e0,shadowmap_vertex:n0,shadowmask_pars_fragment:i0,skinbase_vertex:s0,skinning_pars_vertex:r0,skinning_vertex:a0,skinnormal_vertex:o0,specularmap_fragment:l0,specularmap_pars_fragment:c0,tonemapping_fragment:h0,tonemapping_pars_fragment:u0,transmission_fragment:d0,transmission_pars_fragment:f0,uv_pars_fragment:p0,uv_pars_vertex:m0,uv_vertex:g0,worldpos_vertex:x0,background_vert:b0,background_frag:_0,backgroundCube_vert:y0,backgroundCube_frag:v0,cube_vert:M0,cube_frag:S0,depth_vert:w0,depth_frag:E0,distance_vert:T0,distance_frag:A0,equirect_vert:R0,equirect_frag:C0,linedashed_vert:I0,linedashed_frag:P0,meshbasic_vert:L0,meshbasic_frag:D0,meshlambert_vert:N0,meshlambert_frag:U0,meshmatcap_vert:F0,meshmatcap_frag:O0,meshnormal_vert:B0,meshnormal_frag:k0,meshphong_vert:z0,meshphong_frag:H0,meshphysical_vert:G0,meshphysical_frag:V0,meshtoon_vert:W0,meshtoon_frag:X0,points_vert:q0,points_frag:$0,shadow_vert:Y0,shadow_frag:Z0,sprite_vert:J0,sprite_frag:K0};class ga extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Jr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ti(5,5,5),s=new zn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:pi});s.uniforms.tEquirect.value=e;let r=new ze(i,s),a=e.minFilter;if(e.minFilter===ts)e.minFilter=nn;return new Hs(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class Kl{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new ze(new ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===mi||t.mapping===Jn){if(this._cubemapMaterial===null)this._cubemapMaterial=wu(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Su(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=wu(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Su(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function pa(t,e,n){return new ga(t,{minFilter:ts,generateMipmaps:e,type:En,colorSpace:ll,depthBuffer:n})}function ns(t,e,n){return new zn({name:t,uniforms:e,vertexShader:te.cube_vert,fragmentShader:n,side:$e,blending:pi,depthTest:!1,depthWrite:!1})}function Su(t){return ns(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function wu(t){return ns(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var j0=256,Eu=256,Q0=512;class Xu{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Gr(6/s),16),j0),a=Math.min(2*r,Eu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=pa(r,!1,!1),n.texture.minFilter=nn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=tg();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===mi||t.mapping===Jn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Gr(i),Eu),Q0);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=pa(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function tg(){return ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},An={basic:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:He([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:He([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:He([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:He([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:He([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:He([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:He([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:He([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};An.physical={uniforms:He([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var da={r:0,b:0,g:0},eg=new oe,qu=new Jt;qu.set(-1,0,0,0,1,0,0,0,1);function ng(t,e,n,i,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,g=new WeakMap,x=null;function y(E){let A=E.isScene===!0?E.background:null;if(A&&A.isTexture){let m=A.mapping;if((m===mi||m===Jn||m===As||m===Rs)&&E.backgroundBlurriness>0&&A.isPMREMTexture===!1)A=p(E);else A=e.get(A)}return A}function p(E){let A=E.background,m=g.get(E);if(m===void 0)m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(E,m);let v=E.backgroundBlurriness;if(m.texture!==A||m.version!==A.pmremVersion||m.blurriness!==v){let T=A.image;if(!(T&&(A.isCubeTexture===!0?T.length===6&&T.includes(void 0)===!1:T.height>0)))return null;if(x===null)x=new Xu(t);if(m.renderTarget=x.fromTexture(A,v,m.renderTarget),m.texture!==A){if(m.texture!==null)m.texture.removeEventListener("dispose",m.onTextureDispose);A.addEventListener("dispose",m.onTextureDispose),m.texture=A}m.version=A.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function f(E){let A=!1,m=y(E);if(m===null)_(a,o);else if(m&&m.isColor)_(m,1),A=!0;let v=t.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||A)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function b(E,A){let m=y(A);if(m&&m.isCubeTexture){if(c===void 0)c=new ze(new ti(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Si(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,T,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(eg.makeRotationFromEuler(A.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(qu);if(c.material.toneMapped=re.getTransfer(m.colorSpace)!==ge,h!==m||u!==m.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=m,u=m.version,d=t.toneMapping;c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)}else if(m&&m.isTexture){if(l===void 0)l=new ze(new Mi(2,2),new zn({name:"BackgroundMaterial",uniforms:Si(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.toneMapped=re.getTransfer(m.colorSpace)!==ge,m.matrixAutoUpdate===!0)m.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(m.matrix),h!==m||u!==m.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=m,u=m.version,d=t.toneMapping;l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)}}function _(E,A){E.getRGB(da,Il(t)),n.buffers.color.setClear(da.r,da.g,da.b,A,r)}function M(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(E,A=1){a.set(E),o=A,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:f,addToRenderList:b,dispose:M}}function ig(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(R,D,N,U,z){let q=!1,k=u(R,U,N,D);if(r!==k)r=k,c(r.object);if(q=g(R,U,N,z),q)x(R,U,N,z);if(z!==null)e.update(z,t.ELEMENT_ARRAY_BUFFER);if(q||a){if(a=!1,M(R,D,N,U),z!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(z).buffer)}}function l(){return t.createVertexArray()}function c(R){return t.bindVertexArray(R)}function h(R){return t.deleteVertexArray(R)}function u(R,D,N,U){let z=U.wireframe===!0,q=i[D.id];if(q===void 0)q={},i[D.id]=q;let k=R.isInstancedMesh===!0?R.id:0,Z=q[k];if(Z===void 0)Z={},q[k]=Z;let H=Z[N.id];if(H===void 0)H={},Z[N.id]=H;let Y=H[z];if(Y===void 0)Y=d(l()),H[z]=Y;return Y}function d(R){let D=[],N=[],U=[];for(let z=0;z<n;z++)D[z]=0,N[z]=0,U[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:U,object:R,attributes:{},index:null}}function g(R,D,N,U){let z=r.attributes,q=D.attributes,k=0,Z=N.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=z[H],ot=q[H];if(ot===void 0){if(H==="instanceMatrix"&&R.instanceMatrix)ot=R.instanceMatrix;if(H==="instanceColor"&&R.instanceColor)ot=R.instanceColor}if(ct===void 0)return!0;if(ct.attribute!==ot)return!0;if(ot&&ct.data!==ot.data)return!0;k++}if(r.attributesNum!==k)return!0;if(r.index!==U)return!0;return!1}function x(R,D,N,U){let z={},q=D.attributes,k=0,Z=N.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=q[H];if(ct===void 0){if(H==="instanceMatrix"&&R.instanceMatrix)ct=R.instanceMatrix;if(H==="instanceColor"&&R.instanceColor)ct=R.instanceColor}let ot={};if(ot.attribute=ct,ct&&ct.data)ot.data=ct.data;z[H]=ot,k++}r.attributes=z,r.attributesNum=k,r.index=U}function y(){let R=r.newAttributes;for(let D=0,N=R.length;D<N;D++)R[D]=0}function p(R){f(R,0)}function f(R,D){let N=r.newAttributes,U=r.enabledAttributes,z=r.attributeDivisors;if(N[R]=1,U[R]===0)t.enableVertexAttribArray(R),U[R]=1;if(z[R]!==D)t.vertexAttribDivisor(R,D),z[R]=D}function b(){let R=r.newAttributes,D=r.enabledAttributes;for(let N=0,U=D.length;N<U;N++)if(D[N]!==R[N])t.disableVertexAttribArray(N),D[N]=0}function _(R,D,N,U,z,q,k){if(k===!0)t.vertexAttribIPointer(R,D,N,z,q);else t.vertexAttribPointer(R,D,N,U,z,q)}function M(R,D,N,U){y();let z=U.attributes,q=N.getAttributes(),k=D.defaultAttributeValues;for(let Z in q){let H=q[Z];if(H.location>=0){let Y=z[Z];if(Y===void 0){if(Z==="instanceMatrix"&&R.instanceMatrix)Y=R.instanceMatrix;if(Z==="instanceColor"&&R.instanceColor)Y=R.instanceColor}if(Y!==void 0){let ct=Y.normalized,ot=Y.itemSize,et=e.get(Y);if(et===void 0)continue;let{buffer:at,type:Et,bytesPerElement:It}=et,Dt=Et===t.INT||Et===t.UNSIGNED_INT||Y.gpuType===wo;if(Y.isInterleavedBufferAttribute){let mt=Y.data,jt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Vt=Y.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)f(H.location+Pt,mt.meshPerAttribute);if(R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=mt.meshPerAttribute*mt.count}else for(let Pt=0;Pt<H.locationSize;Pt++)p(H.location+Pt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Pt=0;Pt<H.locationSize;Pt++)_(H.location+Pt,ot/H.locationSize,Et,ct,jt*It,(Vt+ot/H.locationSize*Pt)*It,Dt)}else{if(Y.isInstancedBufferAttribute){for(let mt=0;mt<H.locationSize;mt++)f(H.location+mt,Y.meshPerAttribute);if(R.isInstancedMesh!==!0&&U._maxInstanceCount===void 0)U._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let mt=0;mt<H.locationSize;mt++)p(H.location+mt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let mt=0;mt<H.locationSize;mt++)_(H.location+mt,ot/H.locationSize,Et,ct,ot*It,ot/H.locationSize*mt*It,Dt)}}else if(k!==void 0){let ct=k[Z];if(ct!==void 0)switch(ct.length){case 2:t.vertexAttrib2fv(H.location,ct);break;case 3:t.vertexAttrib3fv(H.location,ct);break;case 4:t.vertexAttrib4fv(H.location,ct);break;default:t.vertexAttrib1fv(H.location,ct)}}}}b()}function E(){T();for(let R in i){let D=i[R];for(let N in D){let U=D[N];for(let z in U){let q=U[z];for(let k in q)h(q[k].object),delete q[k];delete U[z]}}delete i[R]}}function A(R){if(i[R.id]===void 0)return;let D=i[R.id];for(let N in D){let U=D[N];for(let z in U){let q=U[z];for(let k in q)h(q[k].object),delete q[k];delete U[z]}}delete i[R.id]}function m(R){for(let D in i){let N=i[D];for(let U in N){let z=N[U];if(z[R.id]===void 0)continue;let q=z[R.id];for(let k in q)h(q[k].object),delete q[k];delete z[R.id]}}}function v(R){for(let D in i){let N=i[D],U=R.isInstancedMesh===!0?R.id:0,z=N[U];if(z===void 0)continue;for(let q in z){let k=z[q];for(let Z in k)h(k[Z].object),delete k[Z];delete z[q]}if(delete N[U],Object.keys(N).length===0)delete i[D]}}function T(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:A,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:b}}function sg(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let g=0;g<h;g++)d+=c[g];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function rg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){if(m!==Fn&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(m){let v=m===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(m!==fn&&m!==wn&&!v&&i.convert(m)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(m){if(m==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";m="mediump"}if(m==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),b=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),A=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:g,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:M,maxSamples:E,samples:A}}function ag(t){let e=this,n=null,i=0,s=!1,r=!1,a=new _n,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let g=u.length!==0||d||i!==0||s;return s=d,i=u.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,g){let{clippingPlanes:x,clipIntersection:y,clipShadows:p}=u,f=t.get(u);if(!s||x===null||x.length===0||r&&!p)if(r)h(null);else c();else{let b=r?0:i,_=b*4,M=f.clippingState||null;l.value=M,M=h(x,d,_,g);for(let E=0;E!==_;++E)M[E]=n[E];f.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,g,x){let y=u!==null?u.length:0,p=null;if(y!==0){if(p=l.value,x!==!0||p===null){let f=g+y*4,b=d.matrixWorldInverse;if(o.getNormalMatrix(b),p===null||p.length<f)p=new Float32Array(f);for(let _=0,M=g;_!==y;++_,M+=4)a.copy(u[_]).applyMatrix4(b,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Tu=256,og=3,lg=20,$u=256,Yu=16,cg=3,hg=new O,ug=new Lt;class ma{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:a=hg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:g}=o,x=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)t.background=o.getClearColor(ug);let y=new Hs(n,i,c);if(y.position.copy(a),y.update(o,t),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=g,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tu,Gr(t))}_fromTexture(t,e){if(t.mapping===mi||t.mapping===Jn)this._setSize(t.image.length===0?Tu:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=pa(t,!1,!1),n=Math.log2(t)-og;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=pa(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=dg(),this._integrationMaterial=fg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Yu);for(let r=0;r<=n;r++){let a=ma.lodToRoughness(r,n);if(r>n-cg)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+.5*Math.log2(6/($u*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=pg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function dg(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${$u}u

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
	`)}function fg(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yu}},`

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
	`)}function pg(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lg}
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
	`)}function mg(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,g=!1){if(d===null||d===void 0)return null;if(g)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===As||g===Rs)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let y=new ga(x.height);return y.fromEquirectangularTexture(t,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,x=g===As||g===Rs,y=g===mi||g===Jn;if(x||y){let p=n.get(d),f=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new ma(t);return p=x?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),p.texture}else if(p!==void 0)return p.texture;else{let b=d.image;if(x&&b&&b.height>0||y&&b&&l(b)){if(i===null)i=new ma(t);return p=x?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,n.set(d,p),d.addEventListener("dispose",h),p.texture}else return null}}}return d}function o(d,g){if(g===As)d.mapping=mi;else if(g===Rs)d.mapping=Jn;return d}function l(d){let g=0,x=6;for(let y=0;y<x;y++)if(d[y]!==void 0)g++;return g===x}function c(d){let g=d.target;g.removeEventListener("dispose",c);let x=e.get(g);if(x!==void 0)e.delete(g),x.dispose()}function h(d){let g=d.target;g.removeEventListener("dispose",h);let x=n.get(g);if(x!==void 0)n.delete(g),x.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function gg(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)yn("WebGLRenderer: "+i+" extension not supported.");return s}}}function xg(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let p in x.attributes)e.remove(x.attributes[p]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let y=r.get(x);if(y)e.remove(y),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,y){if(s[y.id]!==void 0)return y;return y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++,y}function h(x){let y=x.attributes;for(let p in y)e.update(y[p],t.ARRAY_BUFFER)}function u(x){let y=x.index,p=x.attributes.position,f=0;if(p===void 0)return;let b=y!==null?y.count:p.count-1,M=new(p.count>=65535?$r:qr)(Math.ceil(b/3)*6,1),E=M.array;if(y!==null){let m=y.array;f=y.version;for(let v=0,T=0;v<b;v+=3){let I=m[v+0],R=m[v+1],D=m[v+2];E[T++]=I,E[T++]=R,E[T++]=R,E[T++]=D,E[T++]=D,E[T++]=I}}else{f=p.version;for(let m=0,v=0;m<b;m+=3){let T=m+0,I=m+1,R=m+2;E[v++]=T,E[v++]=I,E[v++]=I,E[v++]=R,E[v++]=R,E[v++]=T}}M.version=f;let A=r.get(x);if(A)e.remove(A);r.set(x,M)}function d(x){let y=r.get(x);if(y){let p=x.index;if(p!==null){if(y.version<p.version)u(x)}}else u(x);return r.get(x)}function g(){for(let x in s){let y=s[x].deref();if(y!==void 0)l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:g}}function bg(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,g){if(g===0)return;t.drawElementsInstanced(i,d,r,u*a,g),n.update(d,i,g)}function h(u,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,g);let y=0;for(let p=0;p<g;p++)y+=d[p];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _g(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function yg(t,e,n){let i=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let T=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",T)};if(d!==void 0)d.texture.dispose();let g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],_=0;if(g===!0)_=1;if(x===!0)_=2;if(y===!0)_=3;let M=o.attributes.position.count*_,E=1;if(M>e.maxTextureSize)E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize;let A=new Float32Array(M*E*4*u),m=new Vr(A,M,E,u);m.type=wn,m.needsUpdate=!0;let v=_*4;for(let I=0;I<u;I++){let R=p[I],D=f[I],N=b[I],U=M*E*4*I;for(let z=0;z<R.count;z++){let q=z*v;if(g===!0)s.fromBufferAttribute(R,z),A[U+q+0]=s.x,A[U+q+1]=s.y,A[U+q+2]=s.z,A[U+q+3]=0;if(x===!0)s.fromBufferAttribute(D,z),A[U+q+4]=s.x,A[U+q+5]=s.y,A[U+q+6]=s.z,A[U+q+7]=0;if(y===!0)s.fromBufferAttribute(N,z),A[U+q+8]=s.x,A[U+q+9]=s.y,A[U+q+10]=s.z,A[U+q+11]=N.itemSize===4?s.w:1}}d={count:u,texture:m,size:new ut(M,E)},i.set(o,d),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function vg(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Mg={[xo]:"LINEAR_TONE_MAPPING",[bo]:"REINHARD_TONE_MAPPING",[_o]:"CINEON_TONE_MAPPING",[Ts]:"ACES_FILMIC_TONE_MAPPING",[vo]:"AGX_TONE_MAPPING",[Mo]:"NEUTRAL_TONE_MAPPING",[yo]:"CUSTOM_TONE_MAPPING"};function Sg(t,e,n,i,s,r){let a=new sn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Me;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let u=new Pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),g=new ha(-1,1,1,-1,0,1),x=null,y=null,p=!1,f,b=null,_=[],M=!1,E=performance.now();this.setSize=function(A,m){if(a.setSize(A,m),o!==null)o.setSize(A,m);if(l!==null)l.setSize(A,m);for(let v=0;v<_.length;v++){let T=_[v];if(T.setSize)T.setSize(A,m)}},this.setEffects=function(A){_=A,M=_.length>0&&_[0].isRenderPass===!0;let{width:m,height:v}=a;if(_.length>0&&o===null)o=new sn(m,v,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new sn(m,v,{type:En,depthBuffer:!1,stencilBuffer:!1});let T=s===!0&&_.some((I)=>I.needsDepthTexture===!0);if(T!==(a.depthTexture!==null)){if(T===!0&&c===null){if(c=new Qn(m,v),r===!0)c.format=On,c.type=gi}a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T}for(let I=0;I<_.length;I++){let R=_[I];if(R.setSize)R.setSize(m,v);if(T&&R.needsDepthTexture===!0&&R.setDepthTexture)R.setDepthTexture(c)}},this.begin=function(A,m){if(p)return!1;if(A.toneMapping===Sn&&_.length===0)return!1;if(b=m,m!==null){let{width:v,height:T}=m;if(a.width!==v||a.height!==T)this.setSize(v,T)}if(M===!1)A.setRenderTarget(a);return f=A.toneMapping,A.toneMapping=Sn,!0},this.hasRenderPass=function(){return M},this.end=function(A){A.toneMapping=f,p=!0;let m=performance.now(),v=(m-E)/1e3;E=m;let T=a,I=o;for(let R=0;R<_.length;R++){let D=_[R];if(D.enabled===!1)continue;if(D.render(A,I,T,v),D.needsSwap!==!1)T=I,I=I===o?l:o}if(x!==A.outputColorSpace||y!==A.toneMapping){if(x=A.outputColorSpace,y=A.toneMapping,u.defines={},re.getTransfer(x)===ge)u.defines.SRGB_TRANSFER="";let R=Mg[y];if(R)u.defines[R]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,A.setRenderTarget(b),A.render(d,g),b=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var Zu=new Ne,Ju=new Qn(1,1),Ku=new jr(1),ju=new Vr,Qu=new yl,td=new Jr,Au=[],Ru=[],Cu=new Float32Array(16),Iu=new Float32Array(9),Pu=new Float32Array(4);function is(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Au[s];if(r===void 0)r=new Float32Array(s),Au[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Ce(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ie(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function xa(t,e){let n=Ru[e];if(n===void 0)n=new Int32Array(e),Ru[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function wg(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Eg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ce(n,e))return;t.uniform2fv(this.addr,e),Ie(n,e)}}function Tg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Ce(n,e))return;t.uniform3fv(this.addr,e),Ie(n,e)}}function Ag(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ce(n,e))return;t.uniform4fv(this.addr,e),Ie(n,e)}}function Rg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ce(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ie(n,e)}else{if(Ce(n,i))return;Pu.set(i),t.uniformMatrix2fv(this.addr,!1,Pu),Ie(n,i)}}function Cg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ce(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ie(n,e)}else{if(Ce(n,i))return;Iu.set(i),t.uniformMatrix3fv(this.addr,!1,Iu),Ie(n,i)}}function Ig(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Ce(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ie(n,e)}else{if(Ce(n,i))return;Cu.set(i),t.uniformMatrix4fv(this.addr,!1,Cu),Ie(n,i)}}function Pg(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Lg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ce(n,e))return;t.uniform2iv(this.addr,e),Ie(n,e)}}function Dg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ce(n,e))return;t.uniform3iv(this.addr,e),Ie(n,e)}}function Ng(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ce(n,e))return;t.uniform4iv(this.addr,e),Ie(n,e)}}function Ug(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function Fg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Ce(n,e))return;t.uniform2uiv(this.addr,e),Ie(n,e)}}function Og(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Ce(n,e))return;t.uniform3uiv(this.addr,e),Ie(n,e)}}function Bg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Ce(n,e))return;t.uniform4uiv(this.addr,e),Ie(n,e)}}function ba(t){if(t.version===0)t.compareFunction=dl,t.needsUpdate=!0;return t}function kg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=ba(Ju);else r=Zu;n.setTexture2D(e||r,s)}function zg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||Qu,s)}function Hg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=ba(Ku);else r=td;n.setTextureCube(e||r,s)}function Gg(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||ju,s)}function Vg(t){switch(t){case 5126:return wg;case 35664:return Eg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ng;case 5125:return Ug;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return kg;case 35679:case 36299:case 36307:return zg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}function Wg(t,e){t.uniform1fv(this.addr,e)}function Xg(t,e){let n=is(e,this.size,2);t.uniform2fv(this.addr,n)}function qg(t,e){let n=is(e,this.size,3);t.uniform3fv(this.addr,n)}function $g(t,e){let n=is(e,this.size,4);t.uniform4fv(this.addr,n)}function Yg(t,e){let n=is(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Zg(t,e){let n=is(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Jg(t,e){let n=is(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Kg(t,e){t.uniform1iv(this.addr,e)}function jg(t,e){t.uniform2iv(this.addr,e)}function Qg(t,e){t.uniform3iv(this.addr,e)}function tx(t,e){t.uniform4iv(this.addr,e)}function ex(t,e){t.uniform1uiv(this.addr,e)}function nx(t,e){t.uniform2uiv(this.addr,e)}function ix(t,e){t.uniform3uiv(this.addr,e)}function sx(t,e){t.uniform4uiv(this.addr,e)}function rx(t,e,n){let i=this.cache,s=e.length,r=xa(n,s);if(!Ce(i,r))t.uniform1iv(this.addr,r),Ie(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=ba(Ju);else a=Zu;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function ax(t,e,n){let i=this.cache,s=e.length,r=xa(n,s);if(!Ce(i,r))t.uniform1iv(this.addr,r),Ie(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Qu,r[a])}function ox(t,e,n){let i=this.cache,s=e.length,r=xa(n,s);if(!Ce(i,r))t.uniform1iv(this.addr,r),Ie(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=ba(Ku);else a=td;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function lx(t,e,n){let i=this.cache,s=e.length,r=xa(n,s);if(!Ce(i,r))t.uniform1iv(this.addr,r),Ie(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||ju,r[a])}function cx(t){switch(t){case 5126:return Wg;case 35664:return Xg;case 35665:return qg;case 35666:return $g;case 35674:return Yg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return Kg;case 35667:case 35671:return jg;case 35668:case 35672:return Qg;case 35669:case 35673:return tx;case 5125:return ex;case 36294:return nx;case 36295:return ix;case 36296:return sx;case 35678:case 36198:case 36298:case 36306:case 35682:return rx;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return ox;case 36289:case 36303:case 36311:case 36292:return lx}}class ed{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vg(e.type)}}class nd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cx(e.type)}}class id{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var Yl=/(\w+)(\])?(\[|\.)?/g;function Lu(t,e){t.seq.push(e),t.map[e.id]=e}function hx(t,e,n){let i=t.name,s=i.length;Yl.lastIndex=0;while(!0){let r=Yl.exec(i),a=Yl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Lu(n,c===void 0?new ed(o,t,e):new nd(o,t,e));break}else{let u=n.map[o];if(u===void 0)u=new id(o),Lu(n,u);n=u}}}class Ws{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);hx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Du(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ux=37297,dx=0;function fx(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Nu=new Jt;function px(t){re._getMatrix(Nu,re.workingColorSpace,t);let e=`mat3( ${Nu.elements.map((n)=>n.toFixed(4))} )`;switch(re.getTransfer(t)){case cl:return[e,"LinearTransferOETF"];case ge:return[e,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Uu(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+fx(t.getShaderSource(e),o)}else return r}function mx(t,e){let n=px(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var gx={[xo]:"Linear",[bo]:"Reinhard",[_o]:"Cineon",[Ts]:"ACESFilmic",[vo]:"AgX",[Mo]:"Neutral",[yo]:"Custom"};function xx(t,e){let n=gx[e];if(n===void 0)return qt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var fa=new O;function bx(){re.getLuminanceCoefficients(fa);let t=fa.x.toFixed(4),e=fa.y.toFixed(4),n=fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function _x(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function yx(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function vx(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Vs(t){return t!==""}function Fu(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ou(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jl(t){return t.replace(Mx,Sx)}function Sx(t,e){let n=te[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Jl(n)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bu(t){return t.replace(wx,Ex)}function Ex(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ku(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Tx={[ws]:"SHADOWMAP_TYPE_PCF",[Ki]:"SHADOWMAP_TYPE_VSM"};function Ax(t){return Tx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Rx={[Jn]:"ENVMAP_MODE_REFRACTION"};function Cx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return Rx[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ix={[Vh]:"ENVMAP_BLENDING_MULTIPLY",[Wh]:"ENVMAP_BLENDING_MIX",[Xh]:"ENVMAP_BLENDING_ADD"};function Px(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Ix[t.combine]||"ENVMAP_BLENDING_NONE"}function Lx(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=Ax(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cx(n),u=Px(n),d=_x(n),g=yx(r),x=s.createProgram(),y,p,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Vs).join(`
`),y.length>0)y+=`
`;if(p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Vs).join(`
`),p.length>0)p+=`
`}else y=[ku(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),p=[ku(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Sn?"#define TONE_MAPPING":"",n.toneMapping!==Sn?te.tonemapping_pars_fragment:"",n.toneMapping!==Sn?xx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,mx("linearToOutputTexel",n.outputColorSpace),bx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Vs).join(`
`);if(a=Jl(a),a=Fu(a,n),a=Ou(a,n),o=Jl(o),o=Fu(o,n),o=Ou(o,n),a=Bu(a),o=Bu(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",n.glslVersion===pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p;let b=f+y+a,_=f+p+o,M=Du(s,s.VERTEX_SHADER,b),E=Du(s,s.FRAGMENT_SHADER,_);if(s.attachShader(x,M),s.attachShader(x,E),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function A(I){if(t.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",D=s.getShaderInfoLog(M)||"",N=s.getShaderInfoLog(E)||"",U=R.trim(),z=D.trim(),q=N.trim(),k=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,M,E);else{let H=Uu(s,M,"vertex"),Y=Uu(s,E,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+U+`
`+H+`
`+Y)}else if(U!=="")qt("WebGLProgram: Program Info Log:",U);else if(z===""||q==="")Z=!1;if(Z)I.diagnostics={runnable:k,programLog:U,vertexShader:{log:z,prefix:y},fragmentShader:{log:q,prefix:p}}}s.deleteShader(M),s.deleteShader(E),m=new Ws(s,x),v=vx(s,x)}let m;this.getUniforms=function(){if(m===void 0)A(this);return m};let v;this.getAttributes=function(){if(v===void 0)A(this);return v};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(T===!1)T=s.getProgramParameter(x,ux);return T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=dx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var Dx=0;class sd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new rd(t),e.set(t,n);return n}}class rd{constructor(t){this.id=Dx++,this.code=t,this.usedTimes=0}}function Nx(t){return t===bi||t===kr||t===zr}function Ux(t,e,n,i,s,r){let a=new Wr,o=new sd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){if(l.add(m),m===0)return"uv";return`uv${m}`}function x(m,v,T,I,R,D){let N=I.fog,U=R.geometry,z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?I.environment:null,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=e.get(m.envMap||z,q),Z=d[m.type],H=i.precision;if(m.precision!==null){if(H=i.getMaxPrecision(m.precision),H!==m.precision)qt("WebGLProgram.getParameters:",m.precision,"not supported, using",H,"instead.")}let Y=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=Y!==void 0?Y.length:0,ot=0;if(U.morphAttributes.position!==void 0)ot=1;if(U.morphAttributes.normal!==void 0)ot=2;if(U.morphAttributes.color!==void 0)ot=3;let et,at,Et,It;if(Z){let St=An[Z];et=St.vertexShader,at=St.fragmentShader}else{et=m.vertexShader,at=m.fragmentShader;let St=o.getVertexShaderStage(m),ee=o.getFragmentShaderStage(m);o.update(m,St,ee),Et=St.id,It=ee.id}let Dt=t.getRenderTarget(),mt=t.state.buffers.depth.getReversed(),jt=R.isInstancedMesh===!0,Vt=R.isBatchedMesh===!0,Pt=!!m.map,Zt=!!m.matcap,P=!!k,K=P&&k.isPMREMTexture===!0,G=!!m.aoMap,j=!!m.lightMap,it=!!m.bumpMap&&m.wireframe===!1,vt=!!m.normalMap,yt=!!m.displacementMap,kt=!!m.emissiveMap,Rt=!!m.metalnessMap,Ft=!!m.roughnessMap,F=m.anisotropy>0,he=m.clearcoat>0,$t=m.diffuseRoughness>0,ue=m.dispersion>0,gt=m.retroreflectivity>0,de=m.iridescence>0,Wt=m.sheen>0,Kt=m.transmission>0,Ae=F&&!!m.anisotropyMap,C=he&&!!m.clearcoatMap,S=he&&!!m.clearcoatNormalMap,V=he&&!!m.clearcoatRoughnessMap,lt=$t&&!!m.diffuseRoughnessMap,st=de&&!!m.iridescenceMap,dt=de&&!!m.iridescenceThicknessMap,xt=Wt&&!!m.sheenColorMap,Q=Wt&&!!m.sheenRoughnessMap,nt=!!m.specularMap,pt=!!m.specularColorMap,zt=!!m.specularIntensityMap,L=Kt&&!!m.transmissionMap,tt=Kt&&!!m.thicknessMap,rt=!!m.gradientMap,ht=!!m.alphaMap,Mt=m.alphaTest>0,Tt=!!m.alphaHash,Ct=!!m.extensions,ft=Sn;if(m.toneMapped){if(Dt===null||Dt.isXRRenderTarget===!0)ft=t.toneMapping}let Qt=K?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Bt={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:et,fragmentShader:at,defines:m.defines,customVertexShaderID:Et,customFragmentShaderID:It,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:H,batching:Vt,batchingColor:Vt&&R._colorsTexture!==null,instancing:jt,instancingColor:jt&&R.instanceColor!==null,instancingMorph:jt&&R.morphTexture!==null,outputColorSpace:Dt===null?t.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Pt,matcap:Zt,envMap:P,envMapMode:P&&k.mapping,envMapPMREM:K,envMapMaxLod:K?Qt.length-1:null,envMapSize:K?Qt[0].width:null,aoMap:G,lightMap:j,bumpMap:it,normalMap:vt,displacementMap:yt,emissiveMap:kt,normalMapObjectSpace:vt&&m.normalMapType===eu,normalMapTangentSpace:vt&&m.normalMapType===ol,packedNormalMap:vt&&m.normalMapType===ol&&Nx(m.normalMap.format),metalnessMap:Rt,roughnessMap:Ft,anisotropy:F,anisotropyMap:Ae,clearcoat:he,clearcoatMap:C,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:$t,diffuseRoughnessMap:lt,dispersion:ue,retroreflection:gt,iridescence:de,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:Wt,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:pt,specularIntensityMap:zt,transmission:Kt,transmissionMap:L,thicknessMap:tt,gradientMap:rt,opaque:m.transparent===!1&&m.blending===Es&&m.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Tt,combine:m.combine,mapUv:Pt&&g(m.map.channel),aoMapUv:G&&g(m.aoMap.channel),lightMapUv:j&&g(m.lightMap.channel),bumpMapUv:it&&g(m.bumpMap.channel),normalMapUv:vt&&g(m.normalMap.channel),displacementMapUv:yt&&g(m.displacementMap.channel),emissiveMapUv:kt&&g(m.emissiveMap.channel),metalnessMapUv:Rt&&g(m.metalnessMap.channel),roughnessMapUv:Ft&&g(m.roughnessMap.channel),anisotropyMapUv:Ae&&g(m.anisotropyMap.channel),clearcoatMapUv:C&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&g(m.sheenRoughnessMap.channel),specularMapUv:nt&&g(m.specularMap.channel),specularColorMapUv:pt&&g(m.specularColorMap.channel),specularIntensityMapUv:zt&&g(m.specularIntensityMap.channel),transmissionMapUv:L&&g(m.transmissionMap.channel),thicknessMapUv:tt&&g(m.thicknessMap.channel),alphaMapUv:ht&&g(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(vt||F),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!U.attributes.uv&&(Pt||ht),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&vt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ot,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter((St)=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:t.shadowMap.enabled&&T.length>0,shadowMapType:t.shadowMap.type,toneMapping:ft,decodeVideoTexture:Pt&&m.map.isVideoTexture===!0&&re.getTransfer(m.map.colorSpace)===ge,decodeVideoTextureEmissive:kt&&m.emissiveMap.isVideoTexture===!0&&re.getTransfer(m.emissiveMap.colorSpace)===ge,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Mn,flipSided:m.side===$e,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ct&&m.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&m.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function y(m){let v=[];if(m.shaderID)v.push(m.shaderID);else v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID);if(m.defines!==void 0)for(let T in m.defines)v.push(T),v.push(m.defines[T]);if(m.isRawShaderMaterial===!1)p(v,m),f(v,m);return v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function f(m,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(m.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);m.push(a.mask)}function b(m){let v=d[m.type],T;if(v){let I=An[v];T=xu.clone(I.uniforms)}else T=m.uniforms;return T}function _(m,v){let T=h.get(v);if(T!==void 0)++T.usedTimes;else T=new Lx(t,v,m,s),c.push(T),h.set(v,T);return T}function M(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){o.remove(m)}function A(){o.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:b,acquireProgram:_,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:A}}function Fx(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Ox(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function zu(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Hu(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d){let g=0;if(d.isInstancedMesh)g+=2;if(d.isSkinnedMesh)g+=1;return g}function o(d,g,x,y,p,f){let b=t[e];if(b===void 0)b={id:d.id,object:d,geometry:g,material:x,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:p,group:f},t[e]=b;else b.id=d.id,b.object=d,b.geometry=g,b.material=x,b.materialVariant=a(d),b.groupOrder=y,b.renderOrder=d.renderOrder,b.z=p,b.group=f;return e++,b}function l(d,g,x,y,p,f,b){if(b.reversedDepth===!0)p=-p;let _=o(d,g,x,y,p,f);if(x.transmission>0)i.push(_);else if(x.transparent===!0)s.push(_);else n.push(_)}function c(d,g,x,y,p,f){let b=o(d,g,x,y,p,f);if(x.transmission>0)i.unshift(b);else if(x.transparent===!0)s.unshift(b);else n.unshift(b)}function h(d,g){if(n.length>1)n.sort(d||Ox);if(i.length>1)i.sort(g||zu);if(s.length>1)s.sort(g||zu)}function u(){for(let d=e,g=t.length;d<g;d++){let x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Bx(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new Hu,t.set(i,[a]);else if(s>=r.length)a=new Hu,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function kx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Lt};break;case"SpotLight":n={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":n={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function zx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Hx=0;function Gx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Vx(t){let e=new kx,n=zx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0,g=0,x=0,y=0,p=0,f=0,b=0,_=0,M=0,E=0,A=0,m=0,v=0,T=0;c.sort(Gx);for(let R=0,D=c.length;R<D;R++){let N=c[R],{color:U,intensity:z,distance:q}=N,k=null;if(N.shadow&&N.shadow.map)if(N.shadow.map.texture.format===bi)k=N.shadow.map.texture;else k=N.shadow.map.depthTexture||N.shadow.map.texture;if(N.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(N.isSunLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,Y=n.get(N);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[x]=Y,i.sunShadowMap[x]=k;let ct=H.getViewportCount();for(let ot=0;ot<ct;ot++)i.sunShadowMatrix[y+ot]=H.getMatrix(ot),i.sunShadowCascade[y+ot]=H._cascadeData[ot];y+=ct,x++}i.sun[g]=Z,g++}else if(N.isDirectionalLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let H=N.shadow,Y=n.get(N);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=k,i.directionalShadowMatrix[p]=N.shadow.matrix,E++}i.directional[p]=Z,p++}else if(N.isSpotLight){let Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(U).multiplyScalar(z),Z.distance=q,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,i.spot[b]=Z;let H=N.shadow;if(N.map){if(i.spotLightMap[v]=N.map,v++,H.updateMatrices(N),N.castShadow)T++}if(i.spotLightMatrix[b]=H.matrix,N.castShadow){let Y=n.get(N);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[b]=Y,i.spotShadowMap[b]=k,m++}b++}else if(N.isRectAreaLight){let Z=e.get(N);Z.color.copy(U).multiplyScalar(z),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=Z,_++}else if(N.isPointLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let H=N.shadow,Y=n.get(N);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=k,i.pointShadowMatrix[f]=N.shadow.matrix,A++}i.point[f]=Z,f++}else if(N.isHemisphereLight){let Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar(z),Z.groundColor.copy(N.groundColor).multiplyScalar(z),i.hemi[M]=Z,M++}}if(_>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2;else i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==g||I.directionalLength!==p||I.pointLength!==f||I.spotLength!==b||I.rectAreaLength!==_||I.hemiLength!==M||I.numSunShadows!==x||I.numDirectionalShadows!==E||I.numPointShadows!==A||I.numSpotShadows!==m||I.numSpotMaps!==v)i.sun.length=g,i.directional.length=p,i.spot.length=b,i.rectArea.length=_,i.point.length=f,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-T,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=T,I.sunLength=g,I.directionalLength=p,I.pointLength=f,I.spotLength=b,I.rectAreaLength=_,I.hemiLength=M,I.numSunShadows=x,I.numDirectionalShadows=E,I.numPointShadows=A,I.numSpotShadows=m,I.numSpotMaps=v,i.version=Hx++}function l(c,h){let u=0,d=0,g=0,x=0,y=0,p=0,f=h.matrixWorldInverse;for(let b=0,_=c.length;b<_;b++){let M=c[b];if(M.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),u++}else if(M.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),d++}else if(M.isSpotLight){let E=i.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(f),x++}else if(M.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(f),g++}else if(M.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(f),p++}}}return{setup:o,setupView:l,state:i}}function Gu(t){let e=new Vx(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Wx(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new Gu(t),e.set(s,[o]);else if(r>=a.length)o=new Gu(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var Xx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,$x=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Yx=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Vu=new oe,Gs=new O,Zl=new O;function Zx(t,e,n){let i=new di,s=new ut,r=new ut,a=new _e,o=new zs,l=new Ll,c={},h=n.maxTextureSize,u={[ji]:$e,[$e]:ji,[Mn]:Mn},d=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:Xx,fragmentShader:qx}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let x=new Me;x.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(x,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ws;let f=this.type;this.render=function(A,m,v){if(p.enabled===!1)return;if(p.autoUpdate===!1&&p.needsUpdate===!1)return;if(A.length===0)return;if(this.type===Pr)qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ws;let T=t.getRenderTarget(),I=t.getActiveCubeFace(),R=t.getActiveMipmapLevel(),D=t.state;if(D.setBlending(pi),D.buffers.depth.getReversed()===!0)D.buffers.color.setClear(0,0,0,0);else D.buffers.color.setClear(1,1,1,1);D.buffers.depth.setTest(!0),D.setScissorTest(!1);let N=f!==this.type;if(N)m.traverse(function(U){if(U.material)if(Array.isArray(U.material))U.material.forEach((z)=>z.needsUpdate=!0);else U.material.needsUpdate=!0});for(let U=0,z=A.length;U<z;U++){let q=A[U],k=q.shadow;if(k===void 0){qt("WebGLShadowMap:",q,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let Z=k.getFrameExtents();if(s.multiply(Z),r.copy(k.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,k.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,k.mapSize.y=r.y}let H=t.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||N===!0){if(k.map!==null){if(k.map.depthTexture!==null)k.map.depthTexture.dispose(),k.map.depthTexture=null;k.map.dispose()}if(this.type===Ki){if(q.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new sn(s.x,s.y,{format:bi,type:En,minFilter:nn,magFilter:nn,generateMipmaps:!1}),k.map.texture.name=q.name+".shadowMap",k.map.depthTexture=new Qn(s.x,s.y,wn),k.map.depthTexture.name=q.name+".shadowMapDepth",k.map.depthTexture.format=xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}else{if(q.isPointLight)k.map=new ga(s.x),k.map.depthTexture=new jr(s.x,Kn);else k.map=new sn(s.x,s.y),k.map.depthTexture=new Qn(s.x,s.y,Kn);if(k.map.depthTexture.name=q.name+".shadowMap",k.map.depthTexture.format=xi,this.type===ws)k.map.depthTexture.compareFunction=H?ul:hl,k.map.depthTexture.minFilter=nn,k.map.depthTexture.magFilter=nn;else k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=je,k.map.depthTexture.magFilter=je}k.camera.updateProjectionMatrix()}if(k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y))k.map.setSize(s.x,s.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();if(q.isPointLight!==!0)k.updateMatrices(q,v);let ct=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:v.layers;for(let ot=0;ot<Y;ot++){let et=k.getCamera(ot);if(q.isPointLight){let{camera:at,matrix:Et}=k,It=q.distance||at.far;if(It!==at.far)at.far=It,at.updateProjectionMatrix();Gs.setFromMatrixPosition(q.matrixWorld),at.position.copy(Gs),Zl.copy(at.position),Zl.add($x[ot]),at.up.copy(Yx[ot]),at.lookAt(Zl),at.updateMatrixWorld(),Et.makeTranslation(-Gs.x,-Gs.y,-Gs.z),Vu.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Vu,at.coordinateSystem,at.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)t.setRenderTarget(k.map,ot),t.clear();else{if(ot===0)t.setRenderTarget(k.map),t.clear();let at=k.getViewport(ot);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),D.viewport(a)}i=k.getFrustum(ot),M(m,v,et,q,ct,this.type)}if(k.isPointLightShadow!==!0&&this.type===Ki)b(k,v);k.needsUpdate=!1}f=this.type,p.needsUpdate=!1,t.setRenderTarget(T,I,R)};function b(A,m){let v=e.update(y);if(d.defines.VSM_SAMPLES!==A.blurSamples)d.defines.VSM_SAMPLES=A.blurSamples,g.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new sn(s.x,s.y,{format:bi,type:En});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(m,null,v,d,y,null),g.uniforms.shadow_pass.value=A.mapPass.texture,g.uniforms.resolution.value.set(A.map.width,A.map.height),g.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(m,null,v,g,y,null)}function _(A,m,v,T){let I=null,R=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)I=R;else if(I=v.isPointLight===!0?l:o,t.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=I.uuid,N=m.uuid,U=c[D];if(U===void 0)U={},c[D]=U;let z=U[N];if(z===void 0)z=I.clone(),U[N]=z,m.addEventListener("dispose",E);I=z}if(I.visible=m.visible,I.wireframe=m.wireframe,T===Ki)I.side=m.shadowSide!==null?m.shadowSide:m.side;else I.side=m.shadowSide!==null?m.shadowSide:u[m.side];if(I.alphaMap=m.alphaMap,I.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,I.map=m.map,I.clipShadows=m.clipShadows,I.clippingPlanes=m.clippingPlanes,I.clipIntersection=m.clipIntersection,I.displacementMap=m.displacementMap,I.displacementScale=m.displacementScale,I.displacementBias=m.displacementBias,I.wireframeLinewidth=m.wireframeLinewidth,I.linewidth=m.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let D=t.properties.get(I);D.light=v}return I}function M(A,m,v,T,I,R){if(A.visible===!1)return;if(A.layers.test(I)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&R===Ki)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);let U=e.update(A),z=A.material;if(Array.isArray(z)){let q=U.groups;for(let k=0,Z=q.length;k<Z;k++){let H=q[k],Y=z[H.materialIndex];if(Y&&Y.visible){let ct=_(A,Y,T,R);A.onBeforeShadow(t,A,m,v,U,ct,H),t.renderBufferDirect(v,null,U,ct,A,H),A.onAfterShadow(t,A,m,v,U,ct,H)}}}else if(z.visible){let q=_(A,z,T,R);A.onBeforeShadow(t,A,m,v,U,q,null),t.renderBufferDirect(v,null,U,q,A,null),A.onAfterShadow(t,A,m,v,U,q,null)}}}let N=A.children;for(let U=0,z=N.length;U<z;U++)M(N[U],m,v,T,I,R)}function E(A){A.target.removeEventListener("dispose",E);for(let v in c){let T=c[v],I=A.target.uuid;if(I in T)T[I].dispose(),delete T[I]}}}function Jx(t,e){function n(){let L=!1,tt=new _e,rt=null,ht=new _e(0,0,0,0);return{setMask:function(Mt){if(rt!==Mt&&!L)t.colorMask(Mt,Mt,Mt,Mt),rt=Mt},setLocked:function(Mt){L=Mt},setClear:function(Mt,Tt,Ct,ft,Qt){if(Qt===!0)Mt*=ft,Tt*=ft,Ct*=ft;if(tt.set(Mt,Tt,Ct,ft),ht.equals(tt)===!1)t.clearColor(Mt,Tt,Ct,ft),ht.copy(tt)},reset:function(){L=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let L=!1,tt=!1,rt=null,ht=null,Mt=null;return{setReversed:function(Tt){if(tt!==Tt){let Ct=e.get("EXT_clip_control");if(Tt)Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT);else Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);tt=Tt;let ft=Mt;Mt=null,this.setClear(ft)}},getReversed:function(){return tt},setTest:function(Tt){if(Tt)mt(t.DEPTH_TEST);else jt(t.DEPTH_TEST)},setMask:function(Tt){if(rt!==Tt&&!L)t.depthMask(Tt),rt=Tt},setFunc:function(Tt){if(tt)Tt=hu[Tt];if(ht!==Tt){switch(Tt){case Fh:t.depthFunc(t.NEVER);break;case Oh:t.depthFunc(t.ALWAYS);break;case Bh:t.depthFunc(t.LESS);break;case go:t.depthFunc(t.LEQUAL);break;case kh:t.depthFunc(t.EQUAL);break;case zh:t.depthFunc(t.GEQUAL);break;case Hh:t.depthFunc(t.GREATER);break;case Gh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ht=Tt}},setLocked:function(Tt){L=Tt},setClear:function(Tt){if(Mt!==Tt){if(Mt=Tt,tt)Tt=1-Tt;t.clearDepth(Tt)}},reset:function(){L=!1,rt=null,ht=null,Mt=null,tt=!1}}}function s(){let L=!1,tt=null,rt=null,ht=null,Mt=null,Tt=null,Ct=null,ft=null,Qt=null;return{setTest:function(Bt){if(!L)if(Bt)mt(t.STENCIL_TEST);else jt(t.STENCIL_TEST)},setMask:function(Bt){if(tt!==Bt&&!L)t.stencilMask(Bt),tt=Bt},setFunc:function(Bt,St,ee){if(rt!==Bt||ht!==St||Mt!==ee)t.stencilFunc(Bt,St,ee),rt=Bt,ht=St,Mt=ee},setOp:function(Bt,St,ee){if(Tt!==Bt||Ct!==St||ft!==ee)t.stencilOp(Bt,St,ee),Tt=Bt,Ct=St,ft=ee},setLocked:function(Bt){L=Bt},setClear:function(Bt){if(Qt!==Bt)t.clearStencil(Bt),Qt=Bt},reset:function(){L=!1,tt=null,rt=null,ht=null,Mt=null,Tt=null,Ct=null,ft=null,Qt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},g=new WeakMap,x=[],y=null,p=!1,f=null,b=null,_=null,M=null,E=null,A=null,m=null,v=new Lt(0,0,0),T=0,I=!1,R=null,D=null,N=null,U=null,z=null,q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Z=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Z>=1;else if(H.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Z>=2;let Y=null,ct={},ot=t.getParameter(t.SCISSOR_BOX),et=t.getParameter(t.VIEWPORT),at=new _e().fromArray(ot),Et=new _e().fromArray(et);function It(L,tt,rt,ht){let Mt=new Uint8Array(4),Tt=t.createTexture();t.bindTexture(L,Tt),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ct=0;Ct<rt;Ct++)if(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)t.texImage3D(tt,0,t.RGBA,1,1,ht,0,t.RGBA,t.UNSIGNED_BYTE,Mt);else t.texImage2D(tt+Ct,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Mt);return Tt}let Dt={};Dt[t.TEXTURE_2D]=It(t.TEXTURE_2D,t.TEXTURE_2D,1),Dt[t.TEXTURE_CUBE_MAP]=It(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[t.TEXTURE_2D_ARRAY]=It(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Dt[t.TEXTURE_3D]=It(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(t.DEPTH_TEST),a.setFunc(go),vt(!1),yt(uo),mt(t.CULL_FACE),j(pi);function mt(L){if(h[L]!==!0)t.enable(L),h[L]=!0}function jt(L){if(h[L]!==!1)t.disable(L),h[L]=!1}function Vt(L,tt){if(L===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===tt&&d[t.READ_FRAMEBUFFER]===tt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,tt),d[t.DRAW_FRAMEBUFFER]=tt,d[t.READ_FRAMEBUFFER]=tt,!0}if(d[L]===tt)return!1;return t.bindFramebuffer(L,tt),d[L]=tt,!0}function Pt(L){if(L===t.FRAMEBUFFER)L=t.DRAW_FRAMEBUFFER;return d[L]||null}function Zt(L,tt){let rt=x,ht=!1;if(L){if(rt=g.get(tt),rt===void 0)rt=[],g.set(tt,rt);let Mt=L.textures;if(rt.length!==Mt.length||rt[0]!==t.COLOR_ATTACHMENT0){for(let Tt=0,Ct=Mt.length;Tt<Ct;Tt++)rt[Tt]=t.COLOR_ATTACHMENT0+Tt;rt.length=Mt.length,ht=!0}}else if(rt[0]!==t.BACK)rt[0]=t.BACK,ht=!0;if(ht)t.drawBuffers(rt)}function P(L){if(y!==L)return t.useProgram(L),y=L,!0;return!1}let K={[Qi]:t.FUNC_ADD,[xh]:t.FUNC_SUBTRACT,[bh]:t.FUNC_REVERSE_SUBTRACT};K[_h]=t.MIN,K[yh]=t.MAX;let G={[vh]:t.ZERO,[Mh]:t.ONE,[Sh]:t.SRC_COLOR,[Eh]:t.SRC_ALPHA,[Ph]:t.SRC_ALPHA_SATURATE,[Ch]:t.DST_COLOR,[Ah]:t.DST_ALPHA,[wh]:t.ONE_MINUS_SRC_COLOR,[Th]:t.ONE_MINUS_SRC_ALPHA,[Ih]:t.ONE_MINUS_DST_COLOR,[Rh]:t.ONE_MINUS_DST_ALPHA,[Lh]:t.CONSTANT_COLOR,[Dh]:t.ONE_MINUS_CONSTANT_COLOR,[Nh]:t.CONSTANT_ALPHA,[Uh]:t.ONE_MINUS_CONSTANT_ALPHA};function j(L,tt,rt,ht,Mt,Tt,Ct,ft,Qt,Bt){if(L===pi){if(p===!0)jt(t.BLEND),p=!1;return}if(p===!1)mt(t.BLEND),p=!0;if(L!==gh){if(L!==f||Bt!==I){if(b!==Qi||E!==Qi)t.blendEquation(t.FUNC_ADD),b=Qi,E=Qi;if(Bt)switch(L){case Es:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case fo:t.blendFunc(t.ONE,t.ONE);break;case po:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case mo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Xt("WebGLState: Invalid blending: ",L);break}else switch(L){case Es:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case fo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case po:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mo:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",L);break}_=null,M=null,A=null,m=null,v.set(0,0,0),T=0,f=L,I=Bt}return}if(Mt=Mt||tt,Tt=Tt||rt,Ct=Ct||ht,tt!==b||Mt!==E)t.blendEquationSeparate(K[tt],K[Mt]),b=tt,E=Mt;if(rt!==_||ht!==M||Tt!==A||Ct!==m)t.blendFuncSeparate(G[rt],G[ht],G[Tt],G[Ct]),_=rt,M=ht,A=Tt,m=Ct;if(ft.equals(v)===!1||Qt!==T)t.blendColor(ft.r,ft.g,ft.b,Qt),v.copy(ft),T=Qt;f=L,I=!1}function it(L,tt){L.side===Mn?jt(t.CULL_FACE):mt(t.CULL_FACE);let rt=L.side===$e;if(tt)rt=!rt;vt(rt),L.blending===Es&&L.transparent===!1?j(pi):j(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let ht=L.stencilWrite;if(o.setTest(ht),ht)o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass);Rt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?mt(t.SAMPLE_ALPHA_TO_COVERAGE):jt(t.SAMPLE_ALPHA_TO_COVERAGE)}function vt(L){if(R!==L){if(L)t.frontFace(t.CW);else t.frontFace(t.CCW);R=L}}function yt(L){if(L!==ph){if(mt(t.CULL_FACE),L!==D)if(L===uo)t.cullFace(t.BACK);else if(L===mh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else jt(t.CULL_FACE);D=L}function kt(L){if(L!==N){if(k)t.lineWidth(L);N=L}}function Rt(L,tt,rt){if(L){if(mt(t.POLYGON_OFFSET_FILL),U!==tt||z!==rt){if(U=tt,z=rt,a.getReversed())tt=-tt,rt=-rt;t.polygonOffset(tt,rt)}}else jt(t.POLYGON_OFFSET_FILL)}function Ft(L){if(L)mt(t.SCISSOR_TEST);else jt(t.SCISSOR_TEST)}function F(L){if(L===void 0)L=t.TEXTURE0+q-1;if(Y!==L)t.activeTexture(L),Y=L}function he(L,tt,rt){if(rt===void 0)if(Y===null)rt=t.TEXTURE0+q-1;else rt=Y;let ht=ct[rt];if(ht===void 0)ht={type:void 0,texture:void 0},ct[rt]=ht;if(ht.type!==L||ht.texture!==tt){if(Y!==rt)t.activeTexture(rt),Y=rt;t.bindTexture(L,tt||Dt[L]),ht.type=L,ht.texture=tt}}function $t(){let L=ct[Y];if(L!==void 0&&L.type!==void 0)t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0}function ue(){try{t.compressedTexImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function de(){try{t.texSubImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function Wt(){try{t.texSubImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function Kt(){try{t.compressedTexSubImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function Ae(){try{t.compressedTexSubImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function C(){try{t.texStorage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function S(){try{t.texStorage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function V(){try{t.texImage2D(...arguments)}catch(L){Xt("WebGLState:",L)}}function lt(){try{t.texImage3D(...arguments)}catch(L){Xt("WebGLState:",L)}}function st(L){if(u[L]!==void 0)return u[L];else return t.getParameter(L)}function dt(L,tt){if(u[L]!==tt)t.pixelStorei(L,tt),u[L]=tt}function xt(L){if(at.equals(L)===!1)t.scissor(L.x,L.y,L.z,L.w),at.copy(L)}function Q(L){if(Et.equals(L)===!1)t.viewport(L.x,L.y,L.z,L.w),Et.copy(L)}function nt(L,tt){let rt=c.get(tt);if(rt===void 0)rt=new WeakMap,c.set(tt,rt);let ht=rt.get(L);if(ht===void 0)ht=t.getUniformBlockIndex(tt,L.name),t.uniformBlockBinding(tt,ht,ht),rt.set(L,ht)}function pt(L,tt,rt){let Mt=c.get(tt).get(L);if(l[Mt]!==rt)t.bindBufferBase(t.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt}function zt(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,ct={},d={},l={},g=new WeakMap,x=[],y=null,p=!1,f=null,b=null,_=null,M=null,E=null,A=null,m=null,v=new Lt(0,0,0),T=0,I=!1,R=null,D=null,N=null,U=null,z=null,at.set(0,0,t.canvas.width,t.canvas.height),Et.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:jt,bindFramebuffer:Vt,getBoundFramebuffer:Pt,drawBuffers:Zt,useProgram:P,setBlending:j,setMaterial:it,setFlipSided:vt,setCullFace:yt,setLineWidth:kt,setPolygonOffset:Rt,setScissorTest:Ft,activeTexture:F,bindTexture:he,unbindTexture:$t,compressedTexImage2D:ue,compressedTexImage3D:gt,texImage2D:V,texImage3D:lt,pixelStorei:dt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:C,texStorage3D:S,texSubImage2D:de,texSubImage3D:Wt,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Ae,scissor:xt,viewport:Q,reset:zt}}function Kx(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,d,g=new WeakMap,x=new Set,y=new FinalizationRegistry((C)=>x.delete(C)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function f(C,S){return p?new OffscreenCanvas(C,S):ys("canvas")}function b(C,S,V){let lt=1,st=Ae(C);if(st.width>V||st.height>V)lt=V/Math.max(st.width,st.height);if(lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let dt=Math.floor(lt*st.width),xt=Math.floor(lt*st.height);if(d===void 0)d=f(dt,xt);let Q=S?f(dt,xt):d;return Q.width=dt,Q.height=xt,Q.getContext("2d").drawImage(C,0,0,dt,xt),qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+xt+")."),Q}else{if("data"in C)qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+").");return C}return C}function _(C){if(C.type===wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return C.generateMipmaps}function M(C){t.generateMipmap(C)}function E(C){if(C.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(C.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function A(C,S,V,lt,st,dt=!1){if(C!==null){if(t[C]!==void 0)return t[C];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xt;if(lt){if(xt=e.get("EXT_texture_norm16"),!xt)qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=S;if(S===t.RED){if(V===t.FLOAT)Q=t.R32F;if(V===t.HALF_FLOAT)Q=t.R16F;if(V===t.UNSIGNED_BYTE)Q=t.R8;if(V===t.UNSIGNED_SHORT&&xt)Q=xt.R16_EXT;if(V===t.SHORT&&xt)Q=xt.R16_SNORM_EXT}if(S===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.R8UI;if(V===t.UNSIGNED_SHORT)Q=t.R16UI;if(V===t.UNSIGNED_INT)Q=t.R32UI;if(V===t.BYTE)Q=t.R8I;if(V===t.SHORT)Q=t.R16I;if(V===t.INT)Q=t.R32I}if(S===t.RG){if(V===t.FLOAT)Q=t.RG32F;if(V===t.HALF_FLOAT)Q=t.RG16F;if(V===t.UNSIGNED_BYTE)Q=t.RG8;if(V===t.UNSIGNED_SHORT&&xt)Q=xt.RG16_EXT;if(V===t.SHORT&&xt)Q=xt.RG16_SNORM_EXT}if(S===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RG8UI;if(V===t.UNSIGNED_SHORT)Q=t.RG16UI;if(V===t.UNSIGNED_INT)Q=t.RG32UI;if(V===t.BYTE)Q=t.RG8I;if(V===t.SHORT)Q=t.RG16I;if(V===t.INT)Q=t.RG32I}if(S===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGB8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGB16UI;if(V===t.UNSIGNED_INT)Q=t.RGB32UI;if(V===t.BYTE)Q=t.RGB8I;if(V===t.SHORT)Q=t.RGB16I;if(V===t.INT)Q=t.RGB32I}if(S===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGBA16UI;if(V===t.UNSIGNED_INT)Q=t.RGBA32UI;if(V===t.BYTE)Q=t.RGBA8I;if(V===t.SHORT)Q=t.RGBA16I;if(V===t.INT)Q=t.RGBA32I}if(S===t.RGB){if(V===t.UNSIGNED_SHORT&&xt)Q=xt.RGB16_EXT;if(V===t.SHORT&&xt)Q=xt.RGB16_SNORM_EXT;if(V===t.UNSIGNED_INT_5_9_9_9_REV)Q=t.RGB9_E5;if(V===t.UNSIGNED_INT_10F_11F_11F_REV)Q=t.R11F_G11F_B10F}if(S===t.RGBA){let nt=dt?cl:re.getTransfer(st);if(V===t.FLOAT)Q=t.RGBA32F;if(V===t.HALF_FLOAT)Q=t.RGBA16F;if(V===t.UNSIGNED_BYTE)Q=nt===ge?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT&&xt)Q=xt.RGBA16_EXT;if(V===t.SHORT&&xt)Q=xt.RGBA16_SNORM_EXT;if(V===t.UNSIGNED_SHORT_4_4_4_4)Q=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)Q=t.RGB5_A1}if(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)e.get("EXT_color_buffer_float");return Q}function m(C,S){let V;if(C){if(S===null||S===Kn||S===gi)V=t.DEPTH24_STENCIL8;else if(S===wn)V=t.DEPTH32F_STENCIL8;else if(S===Cs)V=t.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(S===null||S===Kn||S===gi)V=t.DEPTH_COMPONENT24;else if(S===wn)V=t.DEPTH_COMPONENT32F;else if(S===Cs)V=t.DEPTH_COMPONENT16;return V}function v(C,S){if(_(C)===!0||C.isFramebufferTexture&&C.minFilter!==je&&C.minFilter!==nn)return Math.log2(Math.max(S.width,S.height))+1;else if(C.mipmaps.length>0)return C.mipmaps.length;else if(C.isCompressedTexture&&Array.isArray(C.image))return S.mipmaps.length;else return 1}function T(C){let S=new WeakRef(C);i.get(C).__ref=S,x.add(S),y.register(C,S,S)}function I(C){let S=i.get(C).__ref;if(S===void 0)return;x.delete(S),y.unregister(S)}function R(C){N(C.target)}function D(C){U(C.target)}function N(C){if(C.removeEventListener("dispose",R),I(C),q(C),C.isVideoTexture)h.delete(C);if(C.isHTMLTexture)u.delete(C)}function U(C){C.removeEventListener("dispose",D),I(C),Z(C)}function z(){for(let C of x){let S=C.deref();if(S===void 0)continue;if(S.isRenderTarget===!0)U(S);else N(S)}x.clear(),u.clear()}function q(C){let S=i.get(C);if(S.__webglInit===void 0)return;let V=C.source,lt=g.get(V);if(lt){let st=lt[S.__cacheKey];if(st.usedTimes--,st.usedTimes===0)k(C);if(Object.keys(lt).length===0)g.delete(V)}i.remove(C)}function k(C){let S=i.get(C);t.deleteTexture(S.__webglTexture);let V=C.source,lt=g.get(V);delete lt[S.__cacheKey],a.memory.textures--}function Z(C){let S=i.get(C);if(S.__depthDisposeCallback)S.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C)N(V);if(C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let dt=0;dt<S.__webglFramebuffer[st].length;dt++)t.deleteFramebuffer(S.__webglFramebuffer[st][dt]);else t.deleteFramebuffer(S.__webglFramebuffer[st]);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)t.deleteFramebuffer(S.__webglFramebuffer[st]);else t.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer)t.deleteRenderbuffer(S.__webglDepthbuffer);if(S.__webglMultisampledFramebuffer)t.deleteFramebuffer(S.__webglMultisampledFramebuffer);if(S.__webglColorRenderbuffer){for(let st=0;st<S.__webglColorRenderbuffer.length;st++)if(S.__webglColorRenderbuffer[st])t.deleteRenderbuffer(S.__webglColorRenderbuffer[st])}if(S.__webglDepthRenderbuffer)t.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let lt=C.textures;for(let st=0,dt=lt.length;st<dt;st++){let xt=i.get(lt[st]);if(xt.__webglTexture)t.deleteTexture(xt.__webglTexture),a.memory.textures--;i.remove(lt[st])}i.remove(C)}let H=0;function Y(){H=0}function ct(){return H}function ot(C){H=C}function et(){let C=H;if(C>=s.maxTextures)qt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,C}function at(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.mipmapsAutoUpdate),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function Et(C,S){let V=i.get(C);if(C.isVideoTexture)Wt(C);if(C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let lt=C.image;if(lt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,C,S);return}}else if(C.isExternalTexture)V.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+S)}function It(C,S){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){j(V,C,S);return}else if(C.isExternalTexture)V.__webglTexture=C.sourceTexture?C.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+S)}function Dt(C,S){let V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){j(V,C,S);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+S)}function mt(C,S){let V=i.get(C);if(C.version>0&&V.__version!==C.version){it(V,C,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+S)}let jt={[Lr]:t.REPEAT,[Dr]:t.CLAMP_TO_EDGE,[qh]:t.MIRRORED_REPEAT},Vt={[je]:t.NEAREST,[Nr]:t.NEAREST_MIPMAP_NEAREST,[So]:t.NEAREST_MIPMAP_LINEAR,[nn]:t.LINEAR,[$h]:t.LINEAR_MIPMAP_NEAREST,[ts]:t.LINEAR_MIPMAP_LINEAR},Pt={[nu]:t.NEVER,[dl]:t.ALWAYS,[iu]:t.LESS,[hl]:t.LEQUAL,[su]:t.EQUAL,[ul]:t.GEQUAL,[ru]:t.GREATER,[au]:t.NOTEQUAL};function Zt(C,S){let{magFilter:V,minFilter:lt}=S;if(S.type===wn&&S.format!==xi&&S.format!==On&&e.has("OES_texture_float_linear")===!1){if(V!==je||lt!==je&&lt!==Nr)yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=je,lt=lt!==je&&lt!==nn&&S.mipmaps.length>0?Nr:je}if(t.texParameteri(C,t.TEXTURE_WRAP_S,jt[S.wrapS]),t.texParameteri(C,t.TEXTURE_WRAP_T,jt[S.wrapT]),C===t.TEXTURE_3D||C===t.TEXTURE_2D_ARRAY)t.texParameteri(C,t.TEXTURE_WRAP_R,jt[S.wrapR]);if(t.texParameteri(C,t.TEXTURE_MAG_FILTER,Vt[V]),t.texParameteri(C,t.TEXTURE_MIN_FILTER,Vt[lt]),S.compareFunction)t.texParameteri(C,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(C,t.TEXTURE_COMPARE_FUNC,Pt[S.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===je)return;if(S.minFilter!==So&&S.minFilter!==ts)return;if(S.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let st=e.get("EXT_texture_filter_anisotropic");t.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function P(C,S){let V=!1;if(C.__webglInit===void 0)C.__webglInit=!0,S.addEventListener("dispose",R),T(S);let lt=S.source,st=g.get(lt);if(st===void 0)st={},g.set(lt,st);let dt=at(S);if(dt!==C.__cacheKey){if(st[dt]===void 0)st[dt]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0;st[dt].usedTimes++;let xt=st[C.__cacheKey];if(xt!==void 0){if(st[C.__cacheKey].usedTimes--,xt.usedTimes===0)k(S)}C.__cacheKey=dt,C.__webglTexture=st[dt].texture}return V}function K(C,S,V){return Math.floor(Math.floor(C/V)/S)}function G(C,S,V,lt){let dt=C.updateRanges;if(dt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,S.width,S.height,V,lt,S.data);else{dt.sort((zt,L)=>zt.start-L.start);let xt=0;for(let zt=1;zt<dt.length;zt++){let L=dt[xt],tt=dt[zt],rt=L.start+L.count,ht=K(tt.start,S.width,4),Mt=K(L.start,S.width,4);if(tt.start<=rt+1&&ht===Mt&&K(tt.start+tt.count-1,S.width,4)===ht)L.count=Math.max(L.count,tt.start+tt.count-L.start);else++xt,dt[xt]=tt}dt.length=xt+1;let Q=n.getParameter(t.UNPACK_ROW_LENGTH),nt=n.getParameter(t.UNPACK_SKIP_PIXELS),pt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,S.width);for(let zt=0,L=dt.length;zt<L;zt++){let tt=dt[zt],rt=Math.floor(tt.start/4),ht=Math.ceil(tt.count/4),Mt=rt%S.width,Tt=Math.floor(rt/S.width),Ct=ht,ft=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Tt),n.texSubImage2D(t.TEXTURE_2D,0,Mt,Tt,Ct,1,V,lt,S.data)}C.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,pt)}}function j(C,S,V){let lt=t.TEXTURE_2D;if(S.isDataArrayTexture||S.isCompressedArrayTexture)lt=t.TEXTURE_2D_ARRAY;if(S.isData3DTexture)lt=t.TEXTURE_3D;let st=P(C,S),dt=S.source;n.bindTexture(lt,C.__webglTexture,t.TEXTURE0+V);let xt=i.get(dt);if(dt.version!==xt.__version||st===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ft=re.getPrimaries(re.workingColorSpace),Qt=S.colorSpace===_i?null:re.getPrimaries(S.colorSpace),Bt=S.colorSpace===_i||ft===Qt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=b(S.image,!1,s.maxTextureSize);nt=Kt(S,nt);let pt=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),L=A(S.internalFormat,pt,zt,S.normalized,S.colorSpace,S.isVideoTexture);Zt(lt,S);let tt,rt=S.mipmaps,ht=S.isVideoTexture!==!0,Mt=xt.__version===void 0||st===!0,Tt=dt.dataReady,Ct=v(S,nt);if(S.isDepthTexture){if(L=m(S.format===On,S.type),Mt)if(ht)n.texStorage2D(t.TEXTURE_2D,1,L,nt.width,nt.height);else n.texImage2D(t.TEXTURE_2D,0,L,nt.width,nt.height,0,pt,zt,null)}else if(S.isDataTexture)if(rt.length>0){if(ht&&Mt)n.texStorage2D(t.TEXTURE_2D,Ct,L,rt[0].width,rt[0].height);for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,tt.width,tt.height,pt,zt,tt.data)}else n.texImage2D(t.TEXTURE_2D,ft,L,tt.width,tt.height,0,pt,zt,tt.data);S.generateMipmaps=!1}else if(ht){if(Mt)n.texStorage2D(t.TEXTURE_2D,Ct,L,nt.width,nt.height);if(Tt)G(S,nt,pt,zt)}else n.texImage2D(t.TEXTURE_2D,0,L,nt.width,nt.height,0,pt,zt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){if(ht&&Mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ct,L,rt[0].width,rt[0].height,nt.depth);for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],S.format!==Fn)if(pt!==null)if(ht){if(Tt)if(S.layerUpdates.size>0){let Bt=$l(tt.width,tt.height,S.format,S.type);for(let St of S.layerUpdates){let ee=tt.data.subarray(St*Bt/tt.data.BYTES_PER_ELEMENT,(St+1)*Bt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,St,tt.width,tt.height,1,pt,ee)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,nt.depth,pt,tt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ft,L,tt.width,tt.height,nt.depth,0,tt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Tt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,nt.depth,pt,zt,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,ft,L,tt.width,tt.height,nt.depth,0,pt,zt,tt.data);if(S.layerUpdates.size>0)S.clearLayerUpdates()}else{if(ht&&Mt)n.texStorage2D(t.TEXTURE_2D,Ct,L,rt[0].width,rt[0].height);for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],S.format!==Fn)if(pt!==null)if(ht){if(Tt)n.compressedTexSubImage2D(t.TEXTURE_2D,ft,0,0,tt.width,tt.height,pt,tt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,ft,L,tt.width,tt.height,0,tt.data);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,tt.width,tt.height,pt,zt,tt.data)}else n.texImage2D(t.TEXTURE_2D,ft,L,tt.width,tt.height,0,pt,zt,tt.data)}else if(S.isDataArrayTexture)if(ht){if(Mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ct,L,nt.width,nt.height,nt.depth);if(Tt)if(S.layerUpdates.size>0){let ft=$l(nt.width,nt.height,S.format,S.type);for(let Qt of S.layerUpdates){let Bt=nt.data.subarray(Qt*ft/nt.data.BYTES_PER_ELEMENT,(Qt+1)*ft/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Qt,nt.width,nt.height,1,pt,zt,Bt)}S.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,zt,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,L,nt.width,nt.height,nt.depth,0,pt,zt,nt.data);else if(S.isData3DTexture)if(ht){if(Mt)n.texStorage3D(t.TEXTURE_3D,Ct,L,nt.width,nt.height,nt.depth);if(Tt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,zt,nt.data)}else n.texImage3D(t.TEXTURE_3D,0,L,nt.width,nt.height,nt.depth,0,pt,zt,nt.data);else if(S.isFramebufferTexture){if(Mt)if(ht)n.texStorage2D(t.TEXTURE_2D,Ct,L,nt.width,nt.height);else{let ft=nt.width,Qt=nt.height;for(let Bt=0;Bt<Ct;Bt++)n.texImage2D(t.TEXTURE_2D,Bt,L,ft,Qt,0,pt,zt,null),ft>>=1,Qt>>=1}}else if(S.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let ft=t.canvas;if(ft.getAttribute("content")!=="drawable")ft.setAttribute("content","drawable");if(!nt.hasAttribute("drawable"))nt.setAttribute("drawable","");if(nt.parentNode!==ft){ft.appendChild(nt),u.add(S),ft.onpaint=(ee)=>{let Se=ee.changedElements;for(let tn of u)if(Se.includes(tn.image))tn.needsUpdate=!0},ft.requestPaint();return}let Qt;try{Qt=ft.getElementImageDefaultSize(nt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ft.requestPaint();return}let Bt=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(Bt===0||St===0)return;if(Mt||C.__width!==Bt||C.__height!==St)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Bt,St,0,t.RGBA,t.UNSIGNED_BYTE,null),C.__width=Bt,C.__height=St;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,nt,{width:Bt,height:St}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&Mt){let ft=Ae(rt[0]);n.texStorage2D(t.TEXTURE_2D,Ct,L,ft.width,ft.height)}for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,pt,zt,tt)}else n.texImage2D(t.TEXTURE_2D,ft,L,pt,zt,tt);S.generateMipmaps=!1}else if(ht){if(Mt){let ft=Ae(nt);n.texStorage2D(t.TEXTURE_2D,Ct,L,ft.width,ft.height)}if(Tt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,pt,zt,nt)}else n.texImage2D(t.TEXTURE_2D,0,L,pt,zt,nt);if(_(S)&&S.mipmapsAutoUpdate===!0)M(lt);if(xt.__version=dt.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function it(C,S,V){if(S.image.length!==6)return;let lt=P(C,S),st=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,C.__webglTexture,t.TEXTURE0+V);let dt=i.get(st);if(st.version!==dt.__version||lt===!0){n.activeTexture(t.TEXTURE0+V);let xt=re.getPrimaries(re.workingColorSpace),Q=S.colorSpace===_i?null:re.getPrimaries(S.colorSpace),nt=S.colorSpace===_i||xt===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=S.isCompressedTexture||S.image[0].isCompressedTexture,zt=S.image[0]&&S.image[0].isDataTexture,L=[];for(let St=0;St<6;St++){if(!pt&&!zt)L[St]=b(S.image[St],!0,s.maxCubemapSize);else L[St]=zt?S.image[St].image:S.image[St];L[St]=Kt(S,L[St])}let tt=L[0],rt=r.convert(S.format,S.colorSpace),ht=r.convert(S.type),Mt=A(S.internalFormat,rt,ht,S.normalized,S.colorSpace),Tt=S.isVideoTexture!==!0,Ct=dt.__version===void 0||lt===!0,ft=st.dataReady,Qt=v(S,tt);Zt(t.TEXTURE_CUBE_MAP,S);let Bt;if(S.isDepthTexture){if(Mt=m(S.format===On,S.type),Ct)if(Tt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let St=0;St<6;St++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,tt.width,tt.height,0,rt,ht,null)}else if(pt){if(Tt&&Ct)n.texStorage2D(t.TEXTURE_CUBE_MAP,Qt,Mt,tt.width,tt.height);for(let St=0;St<6;St++){Bt=L[St].mipmaps;for(let ee=0;ee<Bt.length;ee++){let Se=Bt[ee];if(S.format!==Fn)if(rt!==null)if(Tt){if(ft)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Se.width,Se.height,rt,Se.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,Mt,Se.width,Se.height,0,Se.data);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Se.width,Se.height,rt,ht,Se.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,Mt,Se.width,Se.height,0,rt,ht,Se.data)}}}else{if(Bt=S.mipmaps,Tt&&Ct){if(Bt.length>0)Qt++;let St=Ae(L[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Qt,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(zt){if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,L[St].width,L[St].height,rt,ht,L[St].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,L[St].width,L[St].height,0,rt,ht,L[St].data);for(let ee=0;ee<Bt.length;ee++){let tn=Bt[ee].image[St].image;if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,tn.width,tn.height,rt,ht,tn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,Mt,tn.width,tn.height,0,rt,ht,tn.data)}}else{if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ht,L[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,rt,ht,L[St]);for(let ee=0;ee<Bt.length;ee++){let Se=Bt[ee];if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,rt,ht,Se.image[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,Mt,rt,ht,Se.image[St])}}}if(_(S)&&S.mipmapsAutoUpdate===!0)M(t.TEXTURE_CUBE_MAP);if(dt.__version=st.version,S.onUpdate)S.onUpdate(S)}C.__version=S.version}function vt(C,S,V,lt,st,dt){let xt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),nt=A(V.internalFormat,xt,Q,V.normalized,V.colorSpace),pt=i.get(S),zt=i.get(V);if(zt.__renderTarget=S,!pt.__hasExternalTextures){let L=Math.max(1,S.width>>dt),tt=Math.max(1,S.height>>dt);if(st===t.TEXTURE_3D||st===t.TEXTURE_2D_ARRAY)n.texImage3D(st,dt,nt,L,tt,S.depth,0,xt,Q,null);else n.texImage2D(st,dt,nt,L,tt,0,xt,Q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,C),de(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lt,st,zt.__webglTexture,0,gt(S));else if(st===t.TEXTURE_2D||st>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,lt,st,zt.__webglTexture,dt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function yt(C,S,V){if(t.bindRenderbuffer(t.RENDERBUFFER,C),S.depthBuffer){let lt=S.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,dt=m(S.stencilBuffer,st),xt=S.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(de(S))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(S),dt,S.width,S.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(S),dt,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,dt,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,C)}else{let lt=S.textures;for(let st=0;st<lt.length;st++){let dt=lt[st],xt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),nt=A(dt.internalFormat,xt,Q,dt.normalized,dt.colorSpace);if(de(S))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(S),nt,S.width,S.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(S),nt,S.width,S.height);else t.renderbufferStorage(t.RENDERBUFFER,nt,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function kt(C,S,V){let lt=S.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(S.depthTexture);st.__renderTarget=S;let dt=lt?S.depthTexture.image[0]:S.depthTexture.image;if(!st.__webglTexture||dt.width!==S.width||dt.height!==S.height)dt.width=S.width,dt.height=S.height,S.depthTexture.needsUpdate=!0;if(lt)mt(S.depthTexture,0);else Et(S.depthTexture,0);let xt=st.__webglTexture,Q=gt(S),nt=lt?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,pt=S.depthTexture.format===On?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(S.depthTexture.format===xi)if(de(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,nt,xt,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,nt,xt,0);else if(S.depthTexture.format===On)if(de(S))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,nt,xt,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,nt,xt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(C){let S=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let lt=C.depthTexture;if(S.__depthDisposeCallback)S.__depthDisposeCallback();if(lt){let st=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),S.__depthDisposeCallback=st}S.__boundDepthTexture=lt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)kt(S.__webglFramebuffer[lt],C,lt);else if(C.texture.mipmaps.length>0)kt(S.__webglFramebuffer[0],C,0);else kt(S.__webglFramebuffer,C,0);else if(V){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=t.createRenderbuffer(),yt(S.__webglDepthbuffer[lt],C,!1);else{let st=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[lt];t.bindRenderbuffer(t.RENDERBUFFER,dt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,dt)}}else{if(C.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer);if(S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=t.createRenderbuffer(),yt(S.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,dt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,dt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ft(C,S,V){let lt=i.get(C);if(S!==void 0)vt(lt.__webglFramebuffer,C,C.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)Rt(C)}function F(C){let S=C.texture,V=i.get(C),lt=i.get(S);C.addEventListener("dispose",D),T(C);let st=C.textures,dt=C.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(!xt){if(lt.__webglTexture===void 0)lt.__webglTexture=t.createTexture();lt.__version=S.version,a.memory.textures++}if(dt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let nt=0;nt<S.mipmaps.length;nt++)V.__webglFramebuffer[Q][nt]=t.createFramebuffer()}else V.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<S.mipmaps.length;Q++)V.__webglFramebuffer[Q]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(xt)for(let Q=0,nt=st.length;Q<nt;Q++){let pt=i.get(st[Q]);if(pt.__webglTexture===void 0)pt.__webglTexture=t.createTexture(),a.memory.textures++}if(C.samples>0&&de(C)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){let nt=st[Q];V.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let pt=r.convert(nt.format,nt.colorSpace),zt=r.convert(nt.type),L=A(nt.internalFormat,pt,zt,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),tt=gt(C);t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,L,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),C.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),yt(V.__webglDepthRenderbuffer,C,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(dt){n.bindTexture(t.TEXTURE_CUBE_MAP,lt.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,S);for(let Q=0;Q<6;Q++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)vt(V.__webglFramebuffer[Q][nt],C,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else vt(V.__webglFramebuffer[Q],C,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(_(S))M(t.TEXTURE_CUBE_MAP);else if(S.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}else if(xt){for(let Q=0,nt=st.length;Q<nt;Q++){let pt=st[Q],zt=i.get(pt),L=t.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)L=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(L,zt.__webglTexture),Zt(L,pt),vt(V.__webglFramebuffer,C,pt,t.COLOR_ATTACHMENT0+Q,L,0),_(pt))M(L)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)Q=C.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,lt.__webglTexture),Zt(Q,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)vt(V.__webglFramebuffer[nt],C,S,t.COLOR_ATTACHMENT0,Q,nt);else vt(V.__webglFramebuffer,C,S,t.COLOR_ATTACHMENT0,Q,0);if(_(S))M(Q);else if(S.mipmaps.length>0)t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,S.mipmaps.length-1);n.unbindTexture()}if(C.depthBuffer)Rt(C)}function he(C){let S=C.textures;for(let V=0,lt=S.length;V<lt;V++){let st=S[V];if(_(st)&&st.mipmapsAutoUpdate===!0){let dt=E(C),xt=i.get(st).__webglTexture;n.bindTexture(dt,xt),M(dt),n.unbindTexture()}}}let $t=[];function ue(C){if(C.samples>0){if(de(C)===!1){let{textures:S,width:V,height:lt}=C,st=t.COLOR_BUFFER_BIT,dt=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=i.get(C),Q=S.length>1;if(Q)for(let pt=0;pt<S.length;pt++)n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(C.resolveDepthBuffer){if(C.depthBuffer)st|=t.DEPTH_BUFFER_BIT;if(C.stencilBuffer&&C.resolveStencilBuffer)st|=t.STENCIL_BUFFER_BIT}if(Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let zt=i.get(S[pt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,zt,0)}if(t.blitFramebuffer(0,0,V,lt,0,0,V,lt,st,t.NEAREST),l===!0){if($t.length=0,$t.push(t.COLOR_ATTACHMENT0+pt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1)$t.push(dt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$t)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<S.length;pt++){n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let zt=i.get(S[pt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,zt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let S=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[S])}}}function gt(C){return Math.min(s.maxSamples,C.samples)}function de(C){let S=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(C){let S=a.render.frame;if(h.get(C)!==S)h.set(C,S),C.update()}function Kt(C,S){let{colorSpace:V,format:lt,type:st}=C;if(C.isCompressedTexture===!0||C.isVideoTexture===!0)return S;if(V!==ll&&V!==_i)if(re.getTransfer(V)===ge){if(lt!==Fn||st!==fn)qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xt("WebGLTextures: Unsupported texture color space:",V);return S}function Ae(C){if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement)c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height;else if(typeof VideoFrame<"u"&&C instanceof VideoFrame)c.width=C.displayWidth,c.height=C.displayHeight;else c.width=C.width,c.height=C.height;return c}this.allocateTextureUnit=et,this.resetTextureUnits=Y,this.getTextureUnits=ct,this.setTextureUnits=ot,this.setTexture2D=Et,this.setTexture2DArray=It,this.setTexture3D=Dt,this.setTextureCube=mt,this.rebindTextures=Ft,this.setupRenderTarget=F,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=de,this.dispose=z}function jx(t,e){function n(i,s=_i){let r,a=re.getTransfer(s);if(i===fn)return t.UNSIGNED_BYTE;if(i===Eo)return t.UNSIGNED_SHORT_4_4_4_4;if(i===To)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yh)return t.BYTE;if(i===Zh)return t.SHORT;if(i===Cs)return t.UNSIGNED_SHORT;if(i===wo)return t.INT;if(i===Kn)return t.UNSIGNED_INT;if(i===wn)return t.FLOAT;if(i===En)return t.HALF_FLOAT;if(i===jh)return t.ALPHA;if(i===Qh)return t.RGB;if(i===Fn)return t.RGBA;if(i===xi)return t.DEPTH_COMPONENT;if(i===On)return t.DEPTH_STENCIL;if(i===tu)return t.RED;if(i===Ao)return t.RED_INTEGER;if(i===bi)return t.RG;if(i===Ro)return t.RG_INTEGER;if(i===Co)return t.RGBA_INTEGER;if(i===Ur||i===Fr||i===Or||i===Br)if(a===ge)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ur)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ur)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Po||i===Lo||i===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Uo||i===Fo||i===Oo||i===Bo||i===kr||i===ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===No||i===Uo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Oo)return r.COMPRESSED_R11_EAC;if(i===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===kr)return r.COMPRESSED_RG11_EAC;if(i===ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===qo||i===$o||i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===Qo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tl||i===el||i===nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===tl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===il||i===sl||i===zr||i===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===gi)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var Qx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`;class ad{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Qr(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Qx,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Mi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class od extends Bn{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,g=null,x=typeof XRWebGLBinding<"u",y=new ad,p={},f=e.getContextAttributes(),b=null,_=null,M=[],E=[],A=new ut,m=null,v=null,T=new Ve;T.viewport=new _e;let I=new Ve;I.viewport=new _e;let R=[T,I],D=new Wl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=M[et];if(at===void 0)at=new Ps,M[et]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=M[et];if(at===void 0)at=new Ps,M[et]=at;return at.getGripSpace()},this.getHand=function(et){let at=M[et];if(at===void 0)at=new Ps,M[et]=at;return at.getHandSpace()};function z(et){let at=E.indexOf(et.inputSource);if(at===-1)return;let Et=M[at];if(Et!==void 0)Et.update(et.inputSource,et.frame,l||r),Et.dispatchEvent({type:et.type,data:et.inputSource})}function q(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",k);for(let et=0;et<M.length;et++){let at=E[et];if(at===null)continue;E[et]=null,M[et].disconnect(at)}N=null,U=null,y.reset();for(let et in p)delete p[et];if(t.setRenderTarget(b),d=null,u=null,h=null,i=null,_=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(m),t.setSize(A.width,A.height,!1),v!==null){let et=v.camera;et.fov=v.fov,et.zoom=v.zoom,et.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){if(s=et,n.isPresenting===!0)qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){if(a=et,n.isPresenting===!0)qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(b=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",q),i.addEventListener("inputsourceschange",k),f.xrCompatible!==!0)await e.makeXRCompatible();if(m=t.getPixelRatio(),t.getSize(A),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new sn(d.framebufferWidth,d.framebufferHeight,{format:Fn,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et=null,It=null,Dt=null;if(f.depth)Dt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=f.stencil?On:xi,It=f.stencil?gi:Kn;let mt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),_=new sn(u.textureWidth,u.textureHeight,{format:Fn,type:fn,depthTexture:new Qn(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ot.setContext(i),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(et){for(let at=0;at<et.removed.length;at++){let Et=et.removed[at],It=E.indexOf(Et);if(It>=0)E[It]=null,M[It].disconnect(Et)}for(let at=0;at<et.added.length;at++){let Et=et.added[at],It=E.indexOf(Et);if(It===-1){for(let mt=0;mt<M.length;mt++)if(mt>=E.length){E.push(Et),It=mt;break}else if(E[mt]===null){E[mt]=Et,It=mt;break}if(It===-1)break}let Dt=M[It];if(Dt)Dt.connect(Et)}}function Z(et,at){if(at===null)et.matrixWorld.copy(et.matrix);else et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix);et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let{near:at,far:Et}=et;if(y.texture!==null){if(y.depthNear>0)at=y.depthNear;if(y.depthFar>0)Et=y.depthFar}if(D.near=I.near=T.near=at,D.far=I.far=T.far=Et,N!==D.near||U!==D.far)i.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,U=D.far;D.layers.mask=et.layers.mask|6,T.layers.mask=D.layers.mask&-5,I.layers.mask=D.layers.mask&-3;let It=et.parent,Dt=D.cameras;Z(D,It);for(let mt=0;mt<Dt.length;mt++)Z(Dt[mt],It);if(D.projectionMatrix.copy(T.projectionMatrix),D.projectionMatrixInverse.copy(T.projectionMatrixInverse),v===null&&et.isPerspectiveCamera)v={camera:et,fov:et.fov,zoom:et.zoom};H(et,D,It)};function H(et,at,Et){if(Et===null)et.matrix.copy(at.matrixWorld);else et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld);if(et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera)et.fov=Cr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1}this.getCamera=function(){return D},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(et){if(o=et,u!==null)u.fixedFoveation=et;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=et},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(D)},this.getCameraTexture=function(et){return p[et]};let Y=null;function ct(et,at){if(c=at.getViewerPose(l||r),g=at,c!==null){let Et=c.views;if(d!==null)t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_);let It=!1;if(Et.length!==D.cameras.length)D.cameras.length=0,It=!0;for(let Vt=0;Vt<Et.length;Vt++){let Pt=Et[Vt],Zt=null;if(d!==null)Zt=d.getViewport(Pt);else{let K=h.getViewSubImage(u,Pt);if(Zt=K.viewport,Vt===0)t.setRenderTargetTextures(_,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(_)}let P=R[Vt];if(P===void 0)P=new Ve,P.layers.enable(Vt),P.viewport=new _e,R[Vt]=P;if(P.matrix.fromArray(Pt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Pt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Vt===0)D.matrix.copy(P.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale);if(It===!0)D.cameras.push(P)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Vt=h.getDepthInformation(Et[0]);if(Vt&&Vt.isValid&&Vt.texture)y.init(Vt,i.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Vt=0;Vt<Et.length;Vt++){let Pt=Et[Vt].camera;if(Pt){let Zt=p[Pt];if(!Zt)Zt=new Qr,p[Pt]=Zt;let P=h.getCameraImage(Pt);Zt.sourceTexture=P}}}}for(let Et=0;Et<M.length;Et++){let It=E[Et],Dt=M[Et];if(It!==null&&Dt!==void 0)Dt.update(It,at,l||r)}if(Y)Y(et,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});g=null}let ot=new Wu;ot.setAnimationLoop(ct),this.setAnimationLoop=function(et){Y=et},this.dispose=function(){}}}var eb=new oe,ld=new Jt;ld.set(-1,0,0,0,1,0,0,0,1);function nb(t,e){function n(p,f){if(p.matrixAutoUpdate===!0)p.updateMatrix();f.value.copy(p.matrix)}function i(p,f){if(f.color.getRGB(p.fogColor.value,Il(t)),f.isFog)p.fogNear.value=f.near,p.fogFar.value=f.far;else if(f.isFogExp2)p.fogDensity.value=f.density}function s(p,f,b,_,M){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(p,f);else if(f.isMeshLambertMaterial){if(r(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(p,f),u(p,f);else if(f.isMeshPhongMaterial){if(r(p,f),h(p,f),f.envMap)p.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(p,f),d(p,f),f.isMeshPhysicalMaterial)g(p,f,M)}else if(f.isMeshMatcapMaterial)r(p,f),x(p,f);else if(f.isMeshDepthMaterial)r(p,f);else if(f.isMeshDistanceMaterial)r(p,f),y(p,f);else if(f.isMeshNormalMaterial)r(p,f);else if(f.isLineBasicMaterial){if(a(p,f),f.isLineDashedMaterial)o(p,f)}else if(f.isPointsMaterial)l(p,f,b,_);else if(f.isSpriteMaterial)c(p,f);else if(f.isShadowMaterial)p.color.value.copy(f.color),p.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(p,f){if(p.opacity.value=f.opacity,f.color)p.diffuse.value.copy(f.color);if(f.emissive)p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.bumpMap){if(p.bumpMap.value=f.bumpMap,n(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===$e)p.bumpScale.value*=-1}if(f.normalMap){if(p.normalMap.value=f.normalMap,n(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===$e)p.normalScale.value.negate()}if(f.displacementMap)p.displacementMap.value=f.displacementMap,n(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias;if(f.emissiveMap)p.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,p.emissiveMapTransform);if(f.specularMap)p.specularMap.value=f.specularMap,n(f.specularMap,p.specularMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest;let b=e.get(f),{envMap:_,envMapRotation:M}=b;if(_){if(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(eb.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1)p.envMapRotation.value.premultiply(ld);p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio}if(f.lightMap)p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,p.lightMapTransform);if(f.aoMap)p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,p.aoMapTransform)}function a(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map)p.map.value=f.map,n(f.map,p.mapTransform)}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,b,_){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*b,p.scale.value=_*.5,f.map)p.map.value=f.map,n(f.map,p.uvTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function c(p,f){if(p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map)p.map.value=f.map,n(f.map,p.mapTransform);if(f.alphaMap)p.alphaMap.value=f.alphaMap,n(f.alphaMap,p.alphaMapTransform);if(f.alphaTest>0)p.alphaTest.value=f.alphaTest}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){if(f.gradientMap)p.gradientMap.value=f.gradientMap}function d(p,f){if(p.metalness.value=f.metalness,f.metalnessMap)p.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,p.metalnessMapTransform);if(p.roughness.value=f.roughness,f.roughnessMap)p.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,p.roughnessMapTransform);if(f.envMap)p.envMapIntensity.value=f.envMapIntensity}function g(p,f,b){if(p.ior.value=f.ior,f.diffuseRoughness>0){if(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform)}if(f.sheen>0){if(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)p.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,p.sheenColorMapTransform);if(f.sheenRoughnessMap)p.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,p.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)p.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,p.clearcoatMapTransform);if(f.clearcoatRoughnessMap)p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(p.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===$e)p.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)p.dispersion.value=f.dispersion;if(f.retroreflectivity>0)p.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)p.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,p.iridescenceMapTransform);if(f.iridescenceThicknessMap)p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform)}if(f.transmission>0){if(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=b.texture,p.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap)p.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,p.transmissionMapTransform);if(p.thickness.value=f.thickness,f.thicknessMap)p.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,p.thicknessMapTransform);p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)p.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,p.anisotropyMapTransform)}if(p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap)p.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,p.specularColorMapTransform);if(f.specularIntensityMap)p.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,p.specularIntensityMapTransform)}function x(p,f){if(f.matcap)p.matcap.value=f.matcap}function y(p,f){let b=e.get(f).light;p.referencePosition.value.setFromMatrixPosition(b.matrixWorld),p.nearDistance.value=b.shadow.camera.near,p.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ib(t,e,n,i){let s={},r={};function a(b,_){let M=_.program;i.uniformBlockBinding(b,M,s[b.id])}function o(b,_){let M=s[b.id];if(M===void 0)x(b),M=l(b),s[b.id]=M,b.addEventListener("dispose",p);let E=_.program;i.updateUBOMapping(b,E);let A=e.render.frame;if(r[b.id]!==A)c(b),r[b.id]=A}function l(b){let _=t.createBuffer(),{__size:M,usage:E}=b;return t.bindBuffer(t.UNIFORM_BUFFER,_),t.bufferData(t.UNIFORM_BUFFER,M,E),t.bindBuffer(t.UNIFORM_BUFFER,null),_}function c(b){let _=s[b.id],{uniforms:M,__cache:E}=b;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let A=0,m=M.length;A<m;A++){let v=M[A];if(Array.isArray(v))for(let T=0,I=v.length;T<I;T++)h(v[T],A,T,E);else h(v,A,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(b,_,M,E){if(d(b,_,M,E)===!0){let{__offset:A,value:m}=b;if(Array.isArray(m)){let v=0;for(let T=0;T<m.length;T++){let I=m[T],R=y(I,!0);u(I,b.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,b.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,A,b.__data)}}function u(b,_,M){if(typeof b==="number"||typeof b==="boolean")_[M]=b;else if(b.isMatrix3)_[M]=b.elements[0],_[M+1]=b.elements[1],_[M+2]=b.elements[2],_[M+3]=0,_[M+4]=b.elements[3],_[M+5]=b.elements[4],_[M+6]=b.elements[5],_[M+7]=0,_[M+8]=b.elements[6],_[M+9]=b.elements[7],_[M+10]=b.elements[8],_[M+11]=0;else if(ArrayBuffer.isView(b))_.set(b.subarray(0,_.length-M),M);else b.toArray(_,M)}function d(b,_,M,E){let A=b.value,m=_+"_"+M;if(Array.isArray(A)){if(E[m]===void 0)E[m]=[];let v=E[m],T=!1;for(let I=0;I<A.length;I++)if(g(A[I],v,I)===!0)T=!0;return T}return g(A,E,m)}function g(b,_,M){if(_[M]===void 0){if(typeof b==="number"||typeof b==="boolean")_[M]=b;else if(ArrayBuffer.isView(b))_[M]=b.slice();else _[M]=b.clone();return!0}else{let E=_[M];if(typeof b==="number"||typeof b==="boolean"){if(E!==b)return _[M]=b,!0}else if(ArrayBuffer.isView(b))return!0;else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function x(b){let _=b.uniforms,M=0,E=16;for(let m=0,v=_.length;m<v;m++){let T=Array.isArray(_[m])?_[m]:[_[m]];for(let I=0,R=T.length;I<R;I++){let D=T[I],N=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(_[m])||Array.isArray(D.value),z=M;for(let k=0,Z=N.length;k<Z;k++){let H=N[k],Y=y(H,U),ct=M%E,ot=ct%Y.boundary,et=ct+ot;if(M+=ot,et!==0&&E-et<Y.storage)M+=E-et;if(k===0)z=M;M+=Y.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((M-z)/Float32Array.BYTES_PER_ELEMENT),D.__offset=z}}let A=M%E;if(A>0)M+=E-A;return b.__size=M,b.__cache={},this}function y(b,_){let M={boundary:0,storage:0};if(typeof b==="number"||typeof b==="boolean")M.boundary=4,M.storage=4;else if(b.isVector2)M.boundary=8,M.storage=8;else if(b.isVector3||b.isColor)M.boundary=16,M.storage=12;else if(b.isVector4)M.boundary=16,M.storage=16;else if(b.isMatrix3)M.boundary=16,M.storage=48;else if(b.isMatrix4)M.boundary=16,M.storage=64;else if(b.isTexture)qt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(b))M.boundary=16,M.storage=b.byteLength;else qt("WebGLRenderer: Unsupported uniform value type.",b);if(_===!0)M.boundary=16,M.storage=Math.ceil(M.storage/16)*16;return M}function p(b){let _=b.target;_.removeEventListener("dispose",p),t.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let b in s)t.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:o,dispose:f}}var sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Tn=null;function rb(){if(Tn===null)Tn=new Yr(sb,16,16,bi,En),Tn.name="DFG_LUT",Tn.minFilter=nn,Tn.magFilter=nn,Tn.wrapS=Dr,Tn.wrapT=Dr,Tn.generateMipmaps=!1,Tn.needsUpdate=!0;return Tn}class jl{constructor(t={}){let{canvas:e=ou(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let x=d,y=new Set([Co,Ro,Ao]),p=new Set([fn,Kn,Cs,gi,Eo,To]),f=new Uint32Array(4),b=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,E=null,A=[],m=[],v=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Sn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,I=!1,R=null,D=null,N=null,U=null;this._outputColorSpace=Hr;let z=0,q=0,k=null,Z=-1,H=null,Y=new _e,ct=new _e,ot=null,et=new Lt(0),at=0,{width:Et,height:It}=e,Dt=1,mt=null,jt=null,Vt=new _e(0,0,Et,It),Pt=new _e(0,0,Et,It),Zt=!1,P=new di,K=new Zr,G=!1,j=!1,it=new oe,vt=new O,yt=new _e,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ft(){return k===null?Dt:1}let F=n;function he(w,B){return e.getContext(w,B)}let $t,ue,gt,de,Wt,Kt,Ae,C,S,V,lt,st,dt,xt,Q,nt,pt,zt,L,tt,rt,ht,Mt;try{let w={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${fh}`);if(e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),F===null){if(F=he("webgl2",w),F===null)if(he("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(w){throw e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Xt("WebGLRenderer: "+w.message),w}function Tt(){if($t=new gg(F),$t.init(),rt=new jx(F,$t),ue=new rg(F,$t,t,rt),gt=new Jx(F,$t),ue.reversedDepthBuffer&&u)gt.buffers.depth.setReversed(!0);D=F.createFramebuffer(),N=F.createFramebuffer(),U=F.createFramebuffer(),de=new _g(F),Wt=new Fx,Kt=new Kx(F,$t,gt,Wt,ue,rt,de),Ae=new mg(T),C=new bp(F),ht=new ig(F,C),S=new xg(F,C,de,ht),V=new vg(F,S,C,ht,de),zt=new yg(F,ue,Kt),Q=new ag(Wt),lt=new Ux(T,Ae,$t,ue,ht,Q),st=new nb(T,Wt),dt=new Bx,xt=new Wx($t),pt=new ng(T,Ae,gt,V,g,o),nt=new Zx(T,V,ue),Mt=new ib(F,de,ue,gt),L=new sg(F,$t,de),tt=new bg(F,$t,de),de.programs=lt.programs,T.capabilities=ue,T.extensions=$t,T.properties=Wt,T.renderLists=dt,T.shadowMap=nt,T.state=gt,T.info=de}if(x!==fn)v=new Sg(x,e.width,e.height,a,i,s);let Ct=new od(T,F);this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=$t.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=$t.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(w){if(w===void 0||w===Dt)return;Dt=w,this.setSize(Et,It,!1)},this.getSize=function(w){return w.set(Et,It)},this.setSize=function(w,B,J=!0){if(Ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=w,It=B,e.width=Math.floor(w*Dt),e.height=Math.floor(B*Dt),J===!0)e.style.width=w+"px",e.style.height=B+"px";if(v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Et*Dt,It*Dt).floor()},this.setDrawingBufferSize=function(w,B,J){if(Et=w,It=B,Dt=J,e.width=Math.floor(w*J),e.height=Math.floor(B*J),v!==null)v.setSize(e.width,e.height);this.setViewport(0,0,w,B)},this.setEffects=function(w){if(x===fn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(Vt)},this.setViewport=function(w,B,J,W){if(w.isVector4)Vt.set(w.x,w.y,w.z,w.w);else Vt.set(w,B,J,W);gt.viewport(Y.copy(Vt).multiplyScalar(Ft()).round())},this.getScissor=function(w){return w.copy(Pt)},this.setScissor=function(w,B,J,W){if(w.isVector4)Pt.set(w.x,w.y,w.z,w.w);else Pt.set(w,B,J,W);gt.scissor(ct.copy(Pt).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(w){gt.setScissorTest(Zt=w)},this.setOpaqueSort=function(w){mt=w},this.setTransparentSort=function(w){jt=w},this.getClearColor=function(w){return w.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,J=!0){let W=0;if(w){let X=!1;if(k!==null){let bt=k.texture.format;X=y.has(bt)}if(X){let bt=k.texture.type,Nt=p.has(bt),_t=pt.getClearColor(),At=pt.getClearAlpha(),{r:Ht,g:Yt,b:se}=_t;if(Nt)f[0]=Ht,f[1]=Yt,f[2]=se,f[3]=At,F.clearBufferuiv(F.COLOR,0,f);else b[0]=Ht,b[1]=Yt,b[2]=se,b[3]=At,F.clearBufferiv(F.COLOR,0,b)}else W|=F.COLOR_BUFFER_BIT}if(B)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),R=w},this.dispose=function(){if(e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),v!==null)v.dispose();pt.dispose(),dt.dispose(),xt.dispose(),Kt.dispose(),Wt.dispose(),Ae.dispose(),V.dispose(),S.dispose(),ht.dispose(),Mt.dispose(),lt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Sc),Ct.removeEventListener("sessionend",wc),ii.stop()};function ft(w){w.preventDefault(),gl("WebGLRenderer: Context Lost."),I=!0}function Qt(){gl("WebGLRenderer: Context Restored."),I=!1;let w=de.autoReset,B=nt.enabled,J=nt.autoUpdate,W=nt.needsUpdate,X=nt.type;Tt(),de.autoReset=w,nt.enabled=B,nt.autoUpdate=J,nt.needsUpdate=W,nt.type=X}function Bt(w){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function St(w){let B=w.target;B.removeEventListener("dispose",St),ee(B)}function ee(w){Se(w),Wt.remove(w)}function Se(w){let B=Wt.get(w).programs;if(B!==void 0){if(B.forEach(function(J){lt.releaseProgram(J)}),w.isShaderMaterial||w.isNodeMaterial)lt.releaseShaderCache(w)}}this.renderBufferDirect=function(w,B,J,W,X,bt){if(B===null)B=kt;let Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,_t=nf(w,B,J,W,X);gt.setMaterial(W,Nt);let At=J.index,Ht=1;if(W.wireframe===!0){if(At=S.getWireframeAttribute(J),At===void 0)return;Ht=2}let Yt=J.drawRange,se=J.attributes.position,Ot=Yt.start*Ht,ne=(Yt.start+Yt.count)*Ht;if(bt!==null)Ot=Math.max(Ot,bt.start*Ht),ne=Math.min(ne,(bt.start+bt.count)*Ht);if(At!==null)Ot=Math.max(Ot,0),ne=Math.min(ne,At.count);else if(se!==void 0&&se!==null)Ot=Math.max(Ot,0),ne=Math.min(ne,se.count);let ve=ne-Ot;if(ve<0||ve===1/0)return;ht.setup(X,W,_t,J,At);let xe,pe=L;if(At!==null)xe=C.get(At),pe=tt,pe.setIndex(xe);if(X.isMesh)if(W.wireframe===!0)gt.setLineWidth(W.wireframeLinewidth*Ft()),pe.setMode(F.LINES);else pe.setMode(F.TRIANGLES);else if(X.isLine){let Ue=W.linewidth;if(Ue===void 0)Ue=1;if(gt.setLineWidth(Ue*Ft()),X.isLineSegments)pe.setMode(F.LINES);else if(X.isLineLoop)pe.setMode(F.LINE_LOOP);else pe.setMode(F.LINE_STRIP)}else if(X.isPoints)pe.setMode(F.POINTS);else if(X.isSprite)pe.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(!$t.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ue,_multiDrawCounts:Ut,_multiDrawCount:Ge}=X,ce=At?C.get(At).bytesPerElement:1,si=Wt.get(W).currentProgram.getUniforms();for(let Fe=0;Fe<Ge;Fe++)si.setValue(F,"_gl_DrawID",Fe),pe.render(Ue[Fe]/ce,Ut[Fe])}else pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)pe.renderInstances(Ot,ve,X.count);else if(J.isInstancedBufferGeometry){let Ue=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Ue);pe.renderInstances(Ot,ve,Ut)}else pe.render(Ot,ve)};function tn(w,B,J,W){if(R!==null&&w.isNodeMaterial)R.setObject(W,w);if(G===!0)Q.setState(w,J,!1);if(w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1)w.side=$e,w.needsUpdate=!0,hs(w,B,W),w.side=ji,w.needsUpdate=!0,hs(w,B,W),w.side=Mn;else hs(w,B,W)}this.compile=function(w,B,J=null){if(J===null)J=w;if(R!==null)R.renderStart(w,B,J);if(E=xt.get(J),E.init(B),m.push(E),J.traverseVisible(function(X){if(X.isLight&&X.layers.test(B.layers)){if(E.pushLight(X),X.castShadow)E.pushShadow(X)}}),w!==J)w.traverseVisible(function(X){if(X.isLight&&X.layers.test(B.layers)){if(E.pushLight(X),X.castShadow)E.pushShadow(X)}});if(E.setupLights(),R!==null)R.updateLights(E.state.lightsArray);if(j=this.localClippingEnabled,G=Q.init(this.clippingPlanes,j),G===!0)Q.setGlobalState(this.clippingPlanes,B);if(R!==null)nt.render(E.state.shadowsArray,J,B);let W=new Set;if(w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let bt=X.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let _t=bt[Nt];tn(_t,J,B,X),W.add(_t)}else tn(bt,J,B,X),W.add(bt)}),E=m.pop(),R!==null)R.renderEnd();return W},this.compileAsync=function(w,B,J=null){let W=this.compile(w,B,J);return new Promise((X)=>{function bt(){if(W.forEach(function(Nt){let At=Wt.get(Nt).currentProgram;if(At===void 0||At.isReady())W.delete(Nt)}),W.size===0){X(w);return}setTimeout(bt,10)}if($t.get("KHR_parallel_shader_compile")!==null)bt();else setTimeout(bt,10)})};let Da=null;function tf(w){if(Da)Da(w)}function Sc(){ii.stop()}function wc(){ii.start()}let ii=new Wu;if(ii.setAnimationLoop(tf),typeof self<"u")ii.setContext(self);this.setAnimationLoop=function(w){Da=w,Ct.setAnimationLoop(w),w===null?ii.stop():ii.start()},Ct.addEventListener("sessionstart",Sc),Ct.addEventListener("sessionend",wc),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(R!==null)R.renderStart(w,B);let J=Ct.enabled===!0&&Ct.isPresenting===!0,W=v!==null&&(k===null||J)&&v.begin(T,k);if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ct.enabled===!0&&Ct.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ct.cameraAutoUpdate===!0)Ct.updateCamera(B);B=Ct.getCamera()}if(w.isScene===!0)w.onBeforeRender(T,w,B,k);if(E=xt.get(w,m.length),E.init(B),E.state.textureUnits=Kt.getTextureUnits(),m.push(E),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)K.setFromArrayCamera(B);else P.setFromProjectionMatrix(it,ml,B.reversedDepth);if(j=this.localClippingEnabled,G=Q.init(this.clippingPlanes,j),M=dt.get(w,A.length),M.init(),A.push(M),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Nt=T.xr.getDepthSensingMesh();if(Nt!==null)Na(Nt,B,-1/0,T.sortObjects)}if(Na(w,B,0,T.sortObjects),M.finish(),R!==null)R.updateLights(E.state.lightsArray);if(T.sortObjects===!0)M.sort(mt,jt);if(Rt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Rt)pt.addToRenderList(M,w);if(this.info.autoReset===!0)this.info.reset();if(G===!0)Q.beginShadows();let X=E.state.shadowsArray;if(nt.render(X,w,B),G===!0)Q.endShadows();if((W&&v.hasRenderPass())===!1){let Nt=M.opaque,_t=M.transmissive;if(E.setupLights(),B.isArrayCamera){let At=B.cameras;if(_t.length>0)for(let Ht=0,Yt=At.length;Ht<Yt;Ht++){let se=At[Ht];Tc(Nt,_t,w,se)}if(Rt)pt.render(w);for(let Ht=0,Yt=At.length;Ht<Yt;Ht++){let se=At[Ht];Ec(M,w,se,se.viewport)}}else{if(_t.length>0)Tc(Nt,_t,w,B);if(Rt)pt.render(w);Ec(M,w,B)}}if(k!==null&&q===0)Kt.updateMultisampleRenderTarget(k),Kt.updateRenderTargetMipmap(k);if(W)v.end(T);if(w.isScene===!0)w.onAfterRender(T,w,B);if(ht.resetDefaultState(),Z=-1,H=null,m.pop(),m.length>0){if(E=m[m.length-1],Kt.setTextureUnits(E.state.textureUnits),G===!0)Q.setGlobalState(T.clippingPlanes,E.state.camera)}else E=null;if(A.pop(),A.length>0)M=A[A.length-1];else M=null;if(R!==null)R.renderEnd()};function Na(w,B,J,W){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(B)}else if(w.isLight){if(E.pushLight(w),w.castShadow)E.pushShadow(w)}else if(w.isSprite){let Nt=B.isArrayCamera?K:P;if(!w.frustumCulled||w.intersectsFrustum(Nt)){if(W)yt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(it);let _t=V.update(w),At=w.material;if(At.visible)M.push(w,_t,At,J,yt.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Nt=B.isArrayCamera?K:P;if(!w.frustumCulled||w.intersectsFrustum(Nt)){let _t=V.update(w),At=w.material;if(W){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();yt.copy(w.boundingSphere.center)}else{if(_t.boundingSphere===null)_t.computeBoundingSphere();yt.copy(_t.boundingSphere.center)}yt.applyMatrix4(w.matrixWorld).applyMatrix4(it)}if(Array.isArray(At)){let Ht=_t.groups;for(let Yt=0,se=Ht.length;Yt<se;Yt++){let Ot=Ht[Yt],ne=At[Ot.materialIndex];if(ne&&ne.visible)M.push(w,_t,ne,J,yt.z,Ot,B)}}else if(At.visible)M.push(w,_t,At,J,yt.z,null,B)}}}let bt=w.children;for(let Nt=0,_t=bt.length;Nt<_t;Nt++)Na(bt[Nt],B,J,W)}function Ec(w,B,J,W){let{opaque:X,transmissive:bt,transparent:Nt}=w;if(E.setupLightsView(J),G===!0)Q.setGlobalState(T.clippingPlanes,J);if(W)gt.viewport(Y.copy(W));if(X.length>0)Qs(X,B,J);if(bt.length>0)Qs(bt,B,J);if(Nt.length>0)Qs(Nt,B,J);gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Tc(w,B,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){let Ot=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new sn(1,1,{generateMipmaps:!0,type:Ot?En:fn,minFilter:ts,samples:Math.max(4,ue.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let bt=E.state.transmissionRenderTarget[W.id],Nt=W.viewport||Y;bt.setSize(Nt.z*T.transmissionResolutionScale,Nt.w*T.transmissionResolutionScale);let _t=T.getRenderTarget(),At=T.getActiveCubeFace(),Ht=T.getActiveMipmapLevel();if(T.setRenderTarget(bt),T.getClearColor(et),at=T.getClearAlpha(),at<1)T.setClearColor(16777215,.5);if(T.clear(),Rt)pt.render(J);let Yt=T.toneMapping;T.toneMapping=Sn;let se=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(E.setupLightsView(W),G===!0)Q.setGlobalState(T.clippingPlanes,W);if(Qs(w,J,W),Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ne=0,ve=B.length;ne<ve;ne++){let xe=B[ne],{object:pe,geometry:Ue,material:Ut,group:Ge}=xe;if(Ut.side===Mn&&pe.layers.test(W.layers)){let ce=Ut.side;Ut.side=$e,Ut.needsUpdate=!0,Ac(pe,J,W,Ue,Ut,Ge),Ut.side=ce,Ut.needsUpdate=!0,Ot=!0}}if(Ot===!0)Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt)}if(T.setRenderTarget(_t,At,Ht),T.setClearColor(et,at),se!==void 0)W.viewport=se;T.toneMapping=Yt}function Qs(w,B,J){let W=B.isScene===!0?B.overrideMaterial:null;for(let X=0,bt=w.length;X<bt;X++){let Nt=w[X],{object:_t,geometry:At,group:Ht}=Nt,Yt=Nt.material;if(Yt.allowOverride===!0&&W!==null)Yt=W;if(_t.layers.test(J.layers))Ac(_t,B,J,At,Yt,Ht)}}function Ac(w,B,J,W,X,bt){if(R!==null&&X.isNodeMaterial)R.setObject(w,X);if(w.onBeforeRender(T,B,J,W,X,bt),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(T,B,J,W,w,bt),X.transparent===!0&&X.side===Mn&&X.forceSinglePass===!1)X.side=$e,X.needsUpdate=!0,T.renderBufferDirect(J,B,W,X,w,bt),X.side=ji,X.needsUpdate=!0,T.renderBufferDirect(J,B,W,X,w,bt),X.side=Mn;else T.renderBufferDirect(J,B,W,X,w,bt);w.onAfterRender(T,B,J,W,X,bt)}function Rc(w){let B=0;for(let J of w)if(J.texture!==null)B++;return B}function hs(w,B,J){if(B.isScene!==!0)B=kt;let W=Wt.get(w),X=E.state.lights,bt=E.state.shadowsArray,Nt=X.state.version,_t=lt.getParameters(w,X.state,bt,B,J,E.state.lightProbeGridArray),At=lt.getProgramCacheKey(_t),Ht=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Yt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;if(W.envMap=Ae.get(w.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Ht===void 0)w.addEventListener("dispose",St),Ht=new Map,W.programs=Ht,W.programVariants=new Map;let se=Ht.get(At);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===Nt)return Ic(w,_t),se}else{if(_t.uniforms=lt.getUniforms(w),R!==null&&w.isNodeMaterial)R.build(w,J,_t);w.onBeforeCompile(_t,T),se=lt.acquireProgram(_t,At),Ht.set(At,se),W.uniforms=_t.uniforms}let Ot=W.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)Ot.clippingPlanes=Q.uniform;if(Ic(w,_t),W.needsLights=rf(w),W.lightsStateVersion=Nt,W.needsLights)Ot.ambientLightColor.value=X.state.ambient,Ot.sunLights.value=X.state.sun,Ot.sunLightShadows.value=X.state.sunShadow,Ot.directionalLights.value=X.state.directional,Ot.directionalLightShadows.value=X.state.directionalShadow,Ot.spotLights.value=X.state.spot,Ot.spotLightShadows.value=X.state.spotShadow,Ot.rectAreaLights.value=X.state.rectArea,Ot.ltc_1.value=X.state.rectAreaLTC1,Ot.ltc_2.value=X.state.rectAreaLTC2,Ot.pointLights.value=X.state.point,Ot.pointLightShadows.value=X.state.pointShadow,Ot.hemisphereLights.value=X.state.hemi,Ot.sunShadowMatrix.value=X.state.sunShadowMatrix,Ot.sunShadowCascade.value=X.state.sunShadowCascade,Ot.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ot.spotLightMatrix.value=X.state.spotLightMatrix,Ot.spotLightMap.value=X.state.spotLightMap,Ot.pointShadowMatrix.value=X.state.pointShadowMatrix;return W.numLightProbeGrids=Rc(E.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function ef(w,B,J,W,X){let bt=Wt.get(w),Nt=bt.currentProgram.id+","+W+","+X,_t=bt.programVariants.get(Nt);if(_t===void 0)_t=hs(w,B,J),bt.programVariants.set(Nt,_t);else bt.currentProgram=_t,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=X;return _t}function Cc(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=Ws.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Ic(w,B){let J=Wt.get(w);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function nf(w,B,J,W,X){if(B.isScene!==!0)B=kt;Kt.resetTextureUnits();let bt=B.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,_t=k===null?T.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:re.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ht=Ae.get(W.envMap||Nt,At),Yt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,se=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!J.morphAttributes.position,ne=!!J.morphAttributes.normal,ve=!!J.morphAttributes.color,xe=Sn;if(W.toneMapped){if(k===null||k.isXRRenderTarget===!0)xe=T.toneMapping}let pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ue=pe!==void 0?pe.length:0,Ut=Wt.get(W),Ge=E.state.lights;if(G===!0){if(j===!0||w!==H){let be=w===H&&W.id===Z;Q.setState(W,w,be)}}let ce=!1,si=!1;if(W.version===Ut.__version){if(Ut.needsLights&&Ut.lightsStateVersion!==Ge.state.version)ce=!0;else if(X.isBatchedMesh&&Ut.batching===!1)ce=!0;else if(!X.isBatchedMesh&&Ut.batching===!0)ce=!0;else if(X.isBatchedMesh&&Ut.batchingColor===!0&&X._colorsTexture===null)ce=!0;else if(X.isBatchedMesh&&Ut.batchingColor===!1&&X._colorsTexture!==null)ce=!0;else if(X.isInstancedMesh&&Ut.instancing===!1)ce=!0;else if(!X.isInstancedMesh&&Ut.instancing===!0)ce=!0;else if(X.isSkinnedMesh&&Ut.skinning===!1)ce=!0;else if(!X.isSkinnedMesh&&Ut.skinning===!0)ce=!0;else if(X.isInstancedMesh&&Ut.instancingColor===!0&&X.instanceColor===null)ce=!0;else if(X.isInstancedMesh&&Ut.instancingColor===!1&&X.instanceColor!==null)ce=!0;else if(X.isInstancedMesh&&Ut.instancingMorph===!0&&X.morphTexture===null)ce=!0;else if(X.isInstancedMesh&&Ut.instancingMorph===!1&&X.morphTexture!==null)ce=!0;else if(Ut.envMap!==Ht)ce=!0;else if(W.fog===!0&&Ut.fog!==bt)ce=!0;else if(Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection))ce=!0;else if(Ut.vertexAlphas!==Yt)ce=!0;else if(Ut.vertexTangents!==se)ce=!0;else if(Ut.morphTargets!==Ot)ce=!0;else if(Ut.morphNormals!==ne)ce=!0;else if(Ut.morphColors!==ve)ce=!0;else if(Ut.morphTargetsCount!==Ue)ce=!0;else if(Ut.numLightProbeGrids!==Rc(E.state.lightProbeGridArray))ce=!0;else if(Ut.outputColorSpace!==_t||Ut.toneMapping!==xe)si=!0}else ce=!0,Ut.__version=W.version;let Fe=Ut.currentProgram;if(ce===!0||si===!0){if(Fe=si===!0?ef(W,B,X,_t,xe):hs(W,B,X),R&&W.isNodeMaterial)R.onUpdateProgram(W,Fe,Ut)}let tr=!1,Wn=!1,ri=!1,ae=Fe.getUniforms(),Pe=Ut.uniforms;if(gt.useProgram(Fe.program))tr=!0,Wn=!0,ri=!0;if(W.id!==Z)Z=W.id,Wn=!0;if(tr||H!==w){if(gt.buffers.depth.getReversed()&&w.reversedDepth!==!0)w._reversedDepth=!0,w.updateProjectionMatrix();ae.setValue(F,"projectionMatrix",w.projectionMatrix),ae.setValue(F,"viewMatrix",w.matrixWorldInverse);let Re=ae.map.cameraPosition;if(Re!==void 0)Re.setValue(F,vt.setFromMatrixPosition(w.matrixWorld));if(ue.logarithmicDepthBuffer)ae.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ae.setValue(F,"isOrthographic",w.isOrthographicCamera===!0);if(H!==w)H=w,Wn=!0,ri=!0}if(Ut.needsLights){if(Ge.state.sunShadowMap.length>0)ae.setValue(F,"sunShadowMap",Ge.state.sunShadowMap,Kt);if(Ge.state.directionalShadowMap.length>0)ae.setValue(F,"directionalShadowMap",Ge.state.directionalShadowMap,Kt);if(Ge.state.spotShadowMap.length>0)ae.setValue(F,"spotShadowMap",Ge.state.spotShadowMap,Kt);if(Ge.state.pointShadowMap.length>0)ae.setValue(F,"pointShadowMap",Ge.state.pointShadowMap,Kt)}if(X.isSkinnedMesh){ae.setOptional(F,X,"bindMatrix"),ae.setOptional(F,X,"bindMatrixInverse");let be=X.skeleton;if(be){if(be.boneTexture===null)be.computeBoneTexture();ae.setValue(F,"boneTexture",be.boneTexture,Kt)}}if(X.isBatchedMesh){if(ae.setOptional(F,X,"batchingTexture"),ae.setValue(F,"batchingTexture",X._matricesTexture,Kt),ae.setOptional(F,X,"batchingIdTexture"),ae.setValue(F,"batchingIdTexture",X._indirectTexture,Kt),ae.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null)ae.setValue(F,"batchingColorTexture",X._colorsTexture,Kt)}let ln=J.morphAttributes;if(ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)zt.update(X,J,Fe);if(Wn||Ut.receiveShadow!==X.receiveShadow)Ut.receiveShadow=X.receiveShadow,ae.setValue(F,"receiveShadow",X.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null)Pe.envMapIntensity.value=B.environmentIntensity;if(Pe.dfgLUT!==void 0)Pe.dfgLUT.value=rb();if(Wn){if(ae.setValue(F,"toneMappingExposure",T.toneMappingExposure),Ut.needsLights)sf(Pe,ri);if(bt&&W.fog===!0)st.refreshFogUniforms(Pe,bt);if(st.refreshMaterialUniforms(Pe,W,Dt,It,E.state.transmissionRenderTarget[w.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let be=_,Re=0;for(let gn of E.state.lightProbeGridArray){if(gn.texture===null)continue;be.textures[Re]=gn.texture,be.min[Re]=gn.boundingBox.min,be.max[Re]=gn.boundingBox.max,be.resolution[Re]=gn.resolution,be.intensity[Re]=gn.intensity,Re++}for(let gn in be)be[gn].length=Re;Pe.probesSH.value=be.textures,Pe.probesMin.value=be.min,Pe.probesMax.value=be.max,Pe.probesResolution.value=be.resolution,Pe.probesIntensity.value=be.intensity}Ws.upload(F,Cc(Ut),Pe,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Ws.upload(F,Cc(Ut),Pe,Kt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ae.setValue(F,"center",X.center);if(ae.setValue(F,"modelViewMatrix",X.modelViewMatrix),ae.setValue(F,"normalMatrix",X.normalMatrix),ae.setValue(F,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){let be=W.uniformsGroups;for(let Re=0,gn=be.length;Re<gn;Re++){let Lc=be[Re];Mt.update(Lc,Fe),Mt.bind(Lc,Fe)}}return Fe}function sf(w,B){w.ambientLightColor.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function rf(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,B,J){let W=Wt.get(w);if(W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Wt.get(w.texture).__webglTexture=B,Wt.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let J=Wt.get(w);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,J=0){k=w,z=B,q=J;let W=null,X=!1,bt=!1;if(w){let _t=Wt.get(w);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),Y.copy(w.viewport),ct.copy(w.scissor),ot=w.scissorTest,gt.viewport(Y),gt.scissor(ct),gt.setScissorTest(ot),Z=-1;return}else if(_t.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(_t.__hasExternalTextures)Kt.rebindTextures(w,Wt.get(w.texture).__webglTexture,Wt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Yt=w.depthTexture;if(_t.__boundDepthTexture!==Yt){if(Yt!==null&&Wt.has(Yt)&&(w.width!==Yt.image.width||w.height!==Yt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}let At=w.texture;if(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)bt=!0;let Ht=Wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(Ht[B]))W=Ht[B][J];else W=Ht[B];X=!0}else if(w.samples>0&&Kt.useMultisampledRTT(w)===!1)W=Wt.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(Ht))W=Ht[J];else W=Ht;Y.copy(w.viewport),ct.copy(w.scissor),ot=w.scissorTest}else Y.copy(Vt).multiplyScalar(Dt).round(),ct.copy(Pt).multiplyScalar(Dt).round(),ot=Zt;if(J!==0)W=D;if(gt.bindFramebuffer(F.FRAMEBUFFER,W))gt.drawBuffers(w,W);if(gt.viewport(Y),gt.scissor(ct),gt.setScissorTest(ot),X){let _t=Wt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,J)}else if(bt){let _t=B;for(let At=0;At<w.textures.length;At++){let Ht=Wt.get(w.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Ht.__webglTexture,J,_t)}}else if(w!==null&&J!==0){let _t=Wt.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,J)}Z=-1};function Pc(w){let B=Wt.get(w);if(B.__readFormat!==w.format||B.__readType!==w.type)B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=ue.textureFormatReadable(w.format),B.__typeReadable=ue.textureTypeReadable(w.type);return B}if(this.readRenderTargetPixels=function(w,B,J,W,X,bt,Nt,_t=0){if(!(w&&w.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0)At=At[Nt];if(Array.isArray(At))At=At[0];if(At){let Ht=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let Yt=w.textures[_t],{format:se,type:Ot}=Yt;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ne=Pc(Yt);if(ne.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=w.width-W&&(J>=0&&J<=w.height-X))F.readPixels(B,J,W,X,rt.convert(se),rt.convert(Ot),bt)}finally{gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(w,B,J,W,X,bt,Nt,_t=0){if(!(w&&w.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Nt!==void 0)At=At[Nt];if(Array.isArray(At))At=At[0];if(At)if(B>=0&&B<=w.width-W&&(J>=0&&J<=w.height-X)){let Ht=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,At);let Yt=w.textures[_t],{format:se,type:Ot}=Yt;if(w.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ne=Pc(Yt);if(ne.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(B,J,W,X,rt.convert(se),rt.convert(Ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cu(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ve),F.deleteSync(xe),bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,J=0){let W=Math.pow(2,-J),X=Math.floor(w.image.width*W),bt=Math.floor(w.image.height*W),Nt=B!==null?B.x:0,_t=B!==null?B.y:0;Kt.setTexture2D(w,0),gt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Nt,_t,X,bt),gt.unbindTexture()},this.copyTextureToTexture=function(w,B,J=null,W=null,X=0,bt=0){let Nt,_t,At,Ht,Yt,se,Ot,ne,ve,xe=w.isCompressedTexture?w.mipmaps[bt]:w.image;if(J!==null)Nt=J.max.x-J.min.x,_t=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Ht=J.min.x,Yt=J.min.y,se=J.isBox3?J.min.z:0;else{let ae=Math.pow(2,-X);if(Nt=Math.floor(w.width*ae),_t=Math.floor(w.height*ae),w.isDataArrayTexture)At=xe.depth;else if(w.isData3DTexture)At=Math.floor(xe.depth*ae);else At=1;Ht=0,Yt=0,se=0}if(W!==null)Ot=W.x,ne=W.y,ve=W.z;else Ot=0,ne=0,ve=0;let pe=rt.convert(B.format),Ue=rt.convert(B.type),Ut;if(B.isData3DTexture)Kt.setTexture3D(B,0),Ut=F.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Kt.setTexture2DArray(B,0),Ut=F.TEXTURE_2D_ARRAY;else Kt.setTexture2D(B,0),Ut=F.TEXTURE_2D;gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Ge=gt.getParameter(F.UNPACK_ROW_LENGTH),ce=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),si=gt.getParameter(F.UNPACK_SKIP_PIXELS),Fe=gt.getParameter(F.UNPACK_SKIP_ROWS),tr=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let Wn=w.isDataArrayTexture||w.isData3DTexture,ri=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let ae=Wt.get(w),Pe=Wt.get(B),ln=Wt.get(ae.__renderTarget),be=Wt.get(Pe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Re=0;Re<At;Re++){if(Wn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(w).__webglTexture,X,se+Re),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(B).__webglTexture,bt,ve+Re);F.blitFramebuffer(Ht,Yt,Ht+Nt,Yt+_t,Ot,ne,Ot+Nt,ne+_t,F.DEPTH_BUFFER_BIT,F.NEAREST)}gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Wt.has(w)){let ae=Wt.get(w),Pe=Wt.get(B);gt.bindFramebuffer(F.READ_FRAMEBUFFER,N),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,U);for(let ln=0;ln<At;ln++){if(Wn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ae.__webglTexture,X,se+ln);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ae.__webglTexture,X);if(ri)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,bt,ve+ln);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,bt);if(X!==0)F.blitFramebuffer(Ht,Yt,Ht+Nt,Yt+_t,Ot,ne,Ot+Nt,ne+_t,F.COLOR_BUFFER_BIT,F.NEAREST);else if(ri)F.copyTexSubImage3D(Ut,bt,Ot,ne,ve+ln,Ht,Yt,Nt,_t);else F.copyTexSubImage2D(Ut,bt,Ot,ne,Ht,Yt,Nt,_t)}gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ri)if(w.isDataTexture||w.isData3DTexture)F.texSubImage3D(Ut,bt,Ot,ne,ve,Nt,_t,At,pe,Ue,xe.data);else if(B.isCompressedArrayTexture)F.compressedTexSubImage3D(Ut,bt,Ot,ne,ve,xe.width,xe.height,At,pe,xe.data);else F.texSubImage3D(Ut,bt,Ot,ne,ve,Nt,_t,At,pe,Ue,xe);else if(w.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ne,Nt,_t,pe,Ue,xe.data);else if(w.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,bt,Ot,ne,xe.width,xe.height,pe,xe.data);else F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ne,Nt,_t,pe,Ue,xe);if(gt.pixelStorei(F.UNPACK_ROW_LENGTH,Ge),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,si),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Fe),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,tr),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)F.generateMipmap(Ut);gt.unbindTexture()},this.initRenderTarget=function(w){if(Wt.get(w).__webglFramebuffer===void 0)Kt.setupRenderTarget(w)},this.initTexture=function(w){if(w.isCubeTexture)Kt.setTextureCube(w,0);else if(w.isData3DTexture)Kt.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)Kt.setTexture2DArray(w,0);else Kt.setTexture2D(w,0);gt.unbindTexture()},this.resetState=function(){z=0,q=0,k=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ml}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function hd(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return{n:new DataView(e.buffer,e.byteOffset).getUint32(0),d:e.subarray(4)}}var cd=(t)=>typeof t==="object"&&t!==null;function Ql(t,e){if(e===void 0)return t;if(!cd(e)||Array.isArray(e)||!cd(t))return e;let n=Array.isArray(t)?[...t]:{...t};for(let[i,s]of Object.entries(e))if(s===null)delete n[i];else n[i]=Ql(n[i],s);return n}class _a{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(t){this.tickMs=t}push(t,e,n){if(this.queue.push({n:t,s:e}),this.late.push(n-t*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(t,e){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,e(this.b.s,this.b.n)},i=t-this.base-this.delay,s=Math.max(0,t-this.before);if(this.before=t,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,a=this.b,o=(a.n+.15)*this.tickMs;if(this.head>o)this.head=o;return a.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(a.n-r.n)):1}}var ud=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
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
`;var tc=()=>window.howFull,on=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],ec=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],dd=["","leicht","mittel","schwer"],le=(t)=>t.replace(/[&<>"']/g,(e)=>`&#${e.charCodeAt(0)};`),ei={get:(t)=>{try{return localStorage.getItem(t)}catch{return null}},set:(t,e)=>{try{localStorage.setItem(t,e)}catch{}}},fd=(t,e)=>Array.from({length:t},()=>e[Math.floor(Math.random()*e.length)]).join(""),Rn=(t)=>{try{navigator.vibrate?.(t)}catch{}},We=null,ya=null,Xs=ei.get("kit-mute")==="1";function nc(){if(!We)try{We=new AudioContext}catch{return}if(We.state==="suspended")We.resume()}function Le(t,e,n,i,s=.2,r=0){if(!We||Xs||We.state!=="running")return;let a=We.currentTime+r,o=We.createGain();if(o.gain.setValueAtTime(s,a),o.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(We.destination),t==="noise"){if(!ya){ya=We.createBuffer(1,We.sampleRate,We.sampleRate);let h=ya.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=We.createBufferSource(),c=We.createBiquadFilter();l.buffer=ya,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(c).connect(o),l.start(a),l.stop(a+i)}else{let l=We.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(o),l.start(a),l.stop(a+i)}}function pd(t){let e=document.createElement("style");e.textContent=ud,document.head.prepend(e),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(P)=>document.querySelector(P),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),a=n("#pads"),o=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??ei.get("kit-pid")??fd(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))ei.set("kit-pid",d);let g=u?"tv"+fd(10,"abcdefghijkmnpqrstuvwxyz"):d,x=(h.get("name")??ei.get("kit-name")??"").slice(0,14),y=null,p=null,f=null,b=null,_=new _a(50),M="",E=!1,A=0,m=(P)=>{if(y?.readyState===1)y.send(JSON.stringify(P))};function v(){y=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${t.id}?${new URLSearchParams({pid:g,name:x,...u?{watch:"1"}:{}})}`),y.binaryType="arraybuffer",y.onopen=()=>{n("#net").hidden=!0},y.onmessage=(P)=>{let K=typeof P.data==="string",G=K?JSON.parse(P.data):{t:"d",...hd(P.data)};if(G.t==="lobby"){let j=p?.running;if(p=G,!p.running){if(f=b=null,j)c.close()}Z()}else if(G.t==="start")f=b=null,A=0,_=new _a(G.ms),E=!1,t.view.start(G,p),Z();else if(G.t==="s"||G.t==="d"&&b){let j=performance.now(),it=b=G.t==="s"?G.s:K?Ql(b,G.d):t.patch(b,G.d);if(A=G.n,p&&p.you<0&&A%3===0)m({t:"got",got:A});if(_.push(G.n,it,j),I.got(j,K?P.data.length:P.data.byteLength),t.view.fresh?.(G.n,it,j),_.waiting>40)_.advance(j,T)}else if(G.t==="pong")I.pong(performance.now()-G.at)},y.onclose=()=>{n("#net").hidden=!1,setTimeout(v,1e3)}}function T(P,K){if(f=P,t.view.snap(P,p,K),P.over!==E)E=P.over,setTimeout(Z,1200);if(t.view.buttons&&t.right==="buttons")at(t.view.buttons(P))}let I={on:ei.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(P,K,G){if(P.push(K),P.length>G)P.shift()},got(P,K){if(this.last)this.keep(this.gaps,P-this.last,200),this.keep(this.sizes,K,200);this.last=P},pong(P){this.keep(this.pings,P,10)},frame(P,K){if(!this.on)return;if(this.keep(this.frames,K,120),P-this.asked>1e3)this.asked=P,m({t:"ping",at:performance.now()});if(P-this.shown<500||!this.frames.length)return;this.shown=P;let G=(it)=>it.reduce((vt,yt)=>vt+yt,0),j=(it)=>Math.round([...it].sort((vt,yt)=>vt-yt)[it.length>>1]??0);n("#meter").textContent=`Ping ${j(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(_.delay)} ms · ${Math.round(G(this.sizes)/Math.max(1,G(this.gaps)))} KB/s · ${Math.round(1e3/(G(this.frames)/this.frames.length))} Bilder/s`}};function R(){let P=new URL(location.href);if(x)P.searchParams.set("name",x),ei.set("kit-name",x);history.replaceState(null,"",P),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((K)=>K.json()).then((K)=>{let G=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(M=`${location.protocol}//${G&&K.advertisedHost?K.advertisedHost:location.host}/join`,p)Z()}).catch(()=>{}),v()}let D=(P)=>`<span class="dot" style="background:${P}"></span>`;function N(){r.innerHTML=`<section class="card door"><h1>${le(t.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${le(x)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let U=()=>{x=(n("#name")?.value??x).trim().slice(0,14)};function z(P,K){let G=P.seats[K],j=K===P.you,it=(G.team+1)%P.sides;return`<li class="${j?"me":""} ${G.on?"":"off"}">${j?`<button class="dot" style="background:${on[G.color]}" data-do="color" aria-label="Andere Farbe"></button>`:D(on[G.color])}
      <span class="who">${le(G.name)}</span>
      ${G.bot?P.boss?`<button data-do="bot" data-i="${K}" aria-label="Stärke ändern">${dd[G.bot]}</button>`:`<small>${dd[G.bot]}</small>`:""}
      ${P.teams&&!j&&P.boss?`<button data-do="move" data-i="${K}" aria-label="In ${ec[it].name} verschieben">⇄</button>`:""}
      ${P.boss&&!j?`<button data-do="kick" data-i="${K}" aria-label="${le(G.name)} entfernen">×</button>`:""}</li>`}let q="";function k(P){let K=P.seats[P.you],G=P.seats.length>=P.max,j=P.seats.find((Rt)=>!Rt.bot&&Rt.on),it=(Rt)=>P.boss&&!G?`<button class="add" data-do="bot+" data-team="${Rt}">+ Computer</button>`:"",vt=(Rt)=>P.seats.map((Ft,F)=>!P.teams||Ft.team===Rt?z(P,F):"").join("");if(!q&&M&&"qrcode"in window){let Rt=window.qrcode(0,"M");Rt.addData(M),Rt.make(),q=Rt.createSvgTag({cellSize:4,margin:2,scalable:!0})}let yt=r.scrollTop,kt=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${le(t.title)}</h1></header>
      <div class="cols">
        <div class="seats">${P.teams?`<div class="teams">${Array.from({length:P.sides},(Rt,Ft)=>`<div class="team" style="--team:${ec[Ft].color}"><h2>${ec[Ft].name}</h2><ul>${vt(Ft)}</ul>${K&&K.team!==Ft?`<button class="add mine" data-do="team" data-team="${Ft}">Hierher wechseln</button>`:""}${it(Ft)}</div>`).join("")}</div>`:`<h2>Mit dabei (${P.seats.length} von ${P.max})</h2><ul>${vt(0)}</ul>${it(0)}`}
          ${K?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${P.options.map((Rt)=>`<fieldset${P.boss?"":" disabled"}><legend>${le(Rt.label)}</legend><div class="pick${t.preview?.(Rt.key,Rt.values[0].v)?" maps":""}">${Rt.values.map((Ft)=>`<button data-do="set" data-key="${Rt.key}" data-v="${Ft.v}" aria-pressed="${P.settings[Rt.key]===Ft.v}"><span class="pre"></span>${le(Ft.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${q&&(u||P.boss)?`<div class="qr">${q}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${P.error?`<p class="err">${le(P.error)}</p>`:""}${P.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${j?`${le(j.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${kt?" open":""}><summary>So wird gespielt</summary><ul>${t.how.map((Rt)=>`<li>${Rt}</li>`).join("")}</ul></details></section>`;for(let Rt of r.querySelectorAll("[data-do=set]")){let Ft=t.preview?.(Rt.dataset.key,Rt.dataset.v);if(Ft)Rt.querySelector(".pre").append(Ft)}r.scrollTop=yt}function Z(){let P=p;if(!P)return;let K=P.running&&!(f?.over&&E);if(a.hidden=!K||u||P.you<0,n("#menuBtn").hidden=!P.running,document.body.classList.toggle("playing",P.running),!P.running)return k(P);if(K||!f){r.innerHTML=P.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let G=t.view.result(f,P);if(!G)return;r.innerHTML=`<section class="card result"><h1>${le(G.title)}</h1><p>${le(G.text)}</p><ol>${G.rows.map((j)=>`<li>${D(j.color)}<span class="who">${le(j.name)}</span><b>${le(j.value)}</b></li>`).join("")}</ol>
      ${P.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function H(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${Xs?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${I.on?"ausblenden":"einblenden"}</button>
      ${t.option?`<button data-do="option">${le(t.option.label())}</button>`:""}
      ${document.fullscreenEnabled||tc()?'<button data-do="full">Vollbild</button>':""}
      ${p?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(P)=>{nc();let K=P.target.closest("[data-do],#menuBtn");if(!K)return;let G=K.dataset,j=Number(G.i),it=Number(G.team);if(K.id==="menuBtn")return H();if(G.do==="join")return U(),R();if(G.do==="mute")return Xs=!Xs,ei.set("kit-mute",Xs?"1":"0"),Y();if(G.do==="option")return t.option?.next(),Y();if(G.do==="meter")return I.on=!I.on,ei.set("kit-meter",I.on?"1":"0"),n("#meter").hidden=!I.on,c.close();if(G.do==="full"){if(tc())return c.close(),tc()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(G.do==="close")return c.close();if(G.do==="lobby")c.close();if(G.do==="set")return m({t:"set",key:G.key,v:G.v});m({t:G.do,i:j,team:it})});let Y=()=>{c.close(),H()},ct={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},ot=new Set;function et(P,K){let G=-1,j=0,it=0,vt=P.querySelector("i"),yt=P.querySelector("b"),kt=(Ft,F)=>{let he=P.getBoundingClientRect();vt.style.translate=`${j-he.left}px ${it-he.top}px`,yt.style.translate=`${Ft-he.left}px ${F-he.top}px`};P.addEventListener("pointerdown",(Ft)=>{if(nc(),G>=0)return;G=Ft.pointerId;try{P.setPointerCapture(G)}catch{}j=Ft.clientX,it=Ft.clientY,P.classList.add("on"),kt(j,it),K(0,0,!0)}),P.addEventListener("pointermove",(Ft)=>{if(Ft.pointerId!==G)return;let F=Ft.clientX-j,he=Ft.clientY-it,$t=Math.hypot(F,he),ue=46;if($t>ue)j+=F*(1-ue/$t),it+=he*(1-ue/$t),F*=ue/$t,he*=ue/$t;kt(Ft.clientX,Ft.clientY),K(F/ue,he/ue,!0)});let Rt=(Ft)=>{if(Ft.pointerId!==G)return;G=-1,P.classList.remove("on"),vt.style.translate=yt.style.translate="",K(0,0,!1)};P.addEventListener("pointerup",Rt),P.addEventListener("pointercancel",Rt)}if(et(o,(P,K)=>{ct.x=P,ct.y=K}),t.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",et(l,(P,K,G)=>{ct.ax=P,ct.ay=K,ct.aiming=G});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[P,K]of[["#ba","aEdge"],["#bb","bEdge"]])n(P).addEventListener("pointerdown",(G)=>{G.preventDefault(),nc(),ct[K]=!0,Rn(12)})}let at=(P)=>{let K=n("#ba"),G=n("#bb");if(K.textContent!==P.a)K.textContent=P.a;if(G.textContent!==P.b)G.textContent=P.b;G.classList.toggle("dim",!P.bOn)},Et=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(P)=>{if(Et()||!p?.running||c.open)return;if(P.code==="Space"||P.code.startsWith("Arrow"))P.preventDefault();if(P.repeat)return;if(ot.add(P.code),P.code==="Space")ct.aEdge=!0;if(P.code==="KeyE"||P.code==="ShiftLeft"||P.code==="ShiftRight"||P.code==="Enter")ct.bEdge=!0}),window.addEventListener("keyup",(P)=>ot.delete(P.code)),window.addEventListener("blur",()=>ot.clear()),window.addEventListener("pointermove",(P)=>{if(P.pointerType==="mouse")ct.mouse={x:P.clientX,y:P.clientY,down:!!(P.buttons&1)}}),window.addEventListener("pointerdown",(P)=>{if(P.pointerType==="mouse")ct.mouse={x:P.clientX,y:P.clientY,down:!0}}),window.addEventListener("pointerup",(P)=>{if(P.pointerType==="mouse"&&ct.mouse)ct.mouse.down=!1}),window.addEventListener("contextmenu",(P)=>{if(p?.running)P.preventDefault()}),document.addEventListener("touchmove",(P)=>{if(p?.running&&!c.open&&!P.target.closest?.(".card"))P.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(P)=>P.preventDefault());let It=40,Dt="",mt=0,jt=0;function Vt(P){if(!p?.running||p.you<0||!f)return;let K=Number(ot.has("KeyD")||ot.has("ArrowRight"))-Number(ot.has("KeyA")||ot.has("ArrowLeft")),G=Number(ot.has("KeyS")||ot.has("ArrowDown"))-Number(ot.has("KeyW")||ot.has("ArrowUp")),j={...ct,a:ot.has("Space")};if(K||G){let Rt=Math.hypot(K,G);j.x=K/Rt,j.y=G/Rt}let it=j.aEdge||j.bEdge,vt=performance.now(),yt={t:"in",...t.view.input(j)},kt=JSON.stringify(yt);if(!it&&(kt===Dt||P-mt<It)&&P-mt<150)return;if(Dt=kt,mt=P,ct.aEdge=ct.bEdge=!1,y?.readyState===1)y.send(JSON.stringify({...yt,q:++jt,got:A})),t.view.sent?.(jt,yt,vt)}let Pt=performance.now();function Zt(P){requestAnimationFrame(Zt);let K=Math.min(.1,(P-Pt)/1e3),G=Math.min(2,devicePixelRatio||1),j=innerWidth,it=innerHeight;if(I.frame(P,P-Pt),Pt=P,i.width!==Math.round(j*G)||i.height!==Math.round(it*G))i.width=Math.round(j*G),i.height=Math.round(it*G);s.setTransform(G,0,0,G,0,0),s.clearRect(0,0,j,it),Vt(P);let vt=p?.running?_.advance(performance.now(),T):null;if(vt===null||!_.a||!_.b)return;let yt=it>j&&!a.hidden;t.view.draw(s,{x:0,y:0,w:j,h:yt?it-Math.min(it*.4,300):it},_.a.s,_.b.s,vt,K)}if(n("#meter").hidden=!I.on,requestAnimationFrame(Zt),window.kit={ctl:ct,send:m,get lobby(){return p},get snap(){return f}},u||x)R();else N()}var Ri=(t,e,n)=>t+(e-t)*n,ic=(t,e,n)=>t+Math.atan2(Math.sin(e-t),Math.cos(e-t))*n;function rs(t,e){let n=parseInt(t.slice(1),16),i=(s)=>Math.round(e<0?s*(1+e):s+(255-s)*e);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function sc(t,e,n){let i=document.createElement("canvas");return i.width=t,i.height=e,n(i.getContext("2d")),i}function as(t,e,n,i,s,r,a="system-ui, sans-serif"){t.font=`700 ${s}px ${a}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=s*.3,t.strokeStyle="rgba(10,10,14,.75)",t.strokeText(e,n,i),t.fillStyle=r,t.fillText(e,n,i)}var gd=(t)=>t>=4;function qs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function De(t,e,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(t),r=Math.floor(e),a=(c)=>c*c*(3-2*c),o=a(t-s),l=a(e-r);return(i(s,r)*(1-o)+i(s+1,r)*o)*(1-l)+(i(s,r+1)*(1-o)+i(s+1,r+1)*o)*l}var md=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var rc=(t)=>Uint8Array.from(t,(e)=>e.charCodeAt(0)-48);var ob=2048,M1=Array.from({length:ob},()=>[]);function xd(t,e,n,i,s=!1){for(let r of i){let a=new Float64Array(e*e).fill(1/0),o=new Int32Array(e*e).fill(-1),l=[n];a[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%e,g=Math.floor(u/e);for(let x=0;x<4;x++){let y=d+md[x][0],p=g+md[x][1];if(y<2||p<2||y>=e-2||p>=e-2)continue;let f=p*e+y,b=t[f];if(b===7||b===8||b===10)continue;let _=a[u]+(b===3?.5:b<4?1:9);if(_<a[f]-1e-9)a[f]=_,o[f]=u,l.push(f)}}let c=(h)=>h%e>1&&h%e<e-2&&h>e*2&&h<e*(e-2)&&(t[h]===4||t[h]===5||t[h]===6);for(let h=o[r];h>=0&&h!==n;h=o[h]){let u=t[h];if(u>=4){for(let d of[h+1,h+e])if(c(d))t[d]=0}if(u>=4||s&&u!==2)t[h]=s?3:0}}}function bd(t,e,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((o)=>t[o]<4)),a=()=>{let o=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=o.get(u))h.push(u);return h}for(let h of[1,e,-1,-e]){let u=c+h;if(!o.has(u)&&t[u]<4&&!r.has(u))o.set(u,c),l.push(u)}}return null};for(let o=a(),l=0;o&&l<40;o=a(),l++)r.add(o.find((c)=>!s.has(c))??o[0]);for(let o of[...r])if(r.delete(o),a())r.add(o);i.gates=[...r]}var $s=3;var Ma=[60,40],ac=50;function _d(t,e,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=t.w||s+n.size>=t.h)return!1;if(n.vein&&!t.veins.some(([a,o])=>a===i&&o===s))return!1;let r=t.sockets.some(([a,o])=>i<a+2&&i+n.size>a&&s<o+2&&s+n.size>o);if(n.socket?!t.sockets.some(([a,o])=>a===i&&o===s):r)return!1;for(let a=0;a<n.size*n.size;a++){let o=(s+Math.floor(a/n.size))*t.w+i+a%n.size,l=t.tiles[o];if(e(o)||(n.vein?l!==7:gd(l)||l===1))return!1}return!0}function yd(t,e,n,i){if(e.vein||e.socket){let s=(e.vein?t.veins:t.sockets).find(([r,a])=>n>=r-1&&n<=r+2&&i>=a-1&&i<=a+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(e.size-1)/2),Math.floor(i-(e.size-1)/2)]}var Sa=(t,e,n=1)=>t.cost[e]?.map((i)=>Math.round(i*n))??null,Ys=(t,e)=>e.every((n,i)=>(t[i]??0)>=n);var vd=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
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
`;var Hn=new Lt,Zs=new Lt,oc=new oe,cb=new ke,hb=new Ke;class Gt{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(t,e,n=0,i=0,s=0,r={}){let a={...this.base,...r},o=t.index?t.toNonIndexed():t,l=o.getAttribute("position"),c=o.getAttribute("normal"),h=new Jt;if(oc.compose(new O(n,i,s),cb.setFromEuler(hb.set(...a.rot??[0,0,0])),new O(...a.s??[1,1,1])),h.getNormalMatrix(oc),Hn.set(e),a.top)Zs.set(a.top);let u=new O,d=this.pos.length/3,g=a.pivot??[0,0,0],x=0,y=1,p=1;if(a.top){x=1/0,y=-1/0;for(let f=0;f<l.count;f++){let b=l.getY(f);x=Math.min(x,b),y=Math.max(y,b)}}for(let f=0;f<l.count;f++){let b=a.top?(l.getY(f)-x)/(y-x||1):0;if(u.fromBufferAttribute(l,f).applyMatrix4(oc),a.jitter&&f%3===0)p=1+Math.sin(f*12.9+n*7+s*3+i*5)*.5*a.jitter;this.idx.push(d+f),this.pos.push(u.x,u.y,u.z),this.col.push((Hn.r+(Zs.r-Hn.r)*b)*p,(Hn.g+(Zs.g-Hn.g)*b)*p,(Hn.b+(Zs.b-Hn.b)*b)*p),this.mat.push(a.team??0,a.glow??0),u.fromBufferAttribute(c,f).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(g[0],g[1],g[2],a.part?a.part+.98:0)}return this}skin(t){let e=this.pos.length/3,n=t.pos.length/3;for(let i of t.idx)this.idx.push(e+i);for(let[i,s]of[[this.pos,t.pos],[this.col,t.col],[this.nrm,t.nrm],[this.part,t.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(t,e,n,i,s,r,a,o){return this.add(new ti(t,e,n),i,s,r,a,o)}brick(t,e,n,i,s,r,a,o,l=.05){let c=Math.min(l,t/3,e/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let g of[-1,1])for(let x=0;x<3;x++)h.push(new O(u*t/2-(x===0?0:u*c),d*e/2-(x===1?0:d*c),g*n/2-(x===2?0:g*c)));return this.add(ub(h),i,s,r,a,o)}cyl(t,e,n,i,s,r,a,o,l){return this.add(new vi(t,e,n,i),s,r,a,o,l)}cone(t,e,n,i,s,r,a,o){return this.add(new Ns(t,e,n),i,s,r,a,o)}ball(t,e,n,i,s,r){return this.add(new ks(t,t<.09?7:11,t<.09?5:8),e,n,i,s,r)}rock(t,e,n,i,s,r){return this.add(new Us(t,0),e,n,i,s,r)}rod(t,e,n,i,s,r={},a=6){let o=new O(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new Ke().setFromQuaternion(new ke().setFromUnitVectors(new O(0,1,0),o.divideScalar(l)));return this.add(new vi(i,n,l,a),s,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(t,e,n,i,s,r,a,o={}){let c=[...t],h=[...e];for(let u=0;u<5;u++){let d=Math.hypot(...h),g=c.map((y,p)=>y+h[p]/d*(i/5)),x=u/4;Hn.set(r).lerp(Zs.set(a),x),this.rod(c,g,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Hn.getHexString(),o,7),c=g,h=h.map((y,p)=>y/d+n[p]/5)}return this}roof(t,e,n,i,s,r,a,o={},l=!1){let c=new Bs(new Os([new ut(-e/2,0),new ut(e/2,0),new ut(0,n)]),{depth:t,bevelEnabled:!1});if(c.translate(0,0,-t/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,a,{...o});let h=4,u=Math.atan2(n,e/2),d=Math.hypot(n,e/2),g=new Lt;for(let x of[-1,1])for(let y=0;y<h;y++){let p=(y+.5)/h,f=x*(e/2)*(1-p),b=n*p+.03,_="#"+g.set(i).multiplyScalar(y%2?.8:.64).getHexString();this.box(l?d/h+.03:t+.06,.05,l?t+.06:d/h+.03,_,s+(l?f:0),r+b,a+(l?0:f),{...o,jitter:0,rot:l?[0,0,-x*(u-.07)]:[x*(u-.07),0,0]})}return this.box(l?.1:t+.1,.08,l?t+.1:.1,"#"+g.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,a,{...o,jitter:0})}flag(t,e,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",t,e+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",t+.21*s,e+i-.14*s,n,{team:1})}build(){let t=new Me,e=(n,i,s)=>t.setAttribute(n,new me(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return e("position",this.pos,3),e("color",this.col,3),e("aMat",this.mat,2),e("aPart",this.part,4),e("normal",this.nrm,3),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function ub(t){let e=[],n=t.length,i=t.reduce((c,h)=>c.add(h),new O).divideScalar(n),s=new Set,r=new O,a=new O,o=new O;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(o.crossVectors(r.subVectors(t[h],t[c]),a.subVectors(t[u],t[c])),o.lengthSq()<1e-12)continue;o.normalize();let d=o.dot(t[c]);if(o.dot(i)>d)o.negate();let g=o.dot(t[c]);if(t.some((_)=>o.dot(_)>g+1e-6))continue;let x=[o.x,o.y,o.z,g].map((_)=>Math.round(_*1e3)).join();if(s.has(x))continue;s.add(x);let y=t.filter((_)=>Math.abs(o.dot(_)-g)<1e-6),p=y.reduce((_,M)=>_.add(M),new O).divideScalar(y.length),f=y[0].clone().sub(p).normalize(),b=new O().crossVectors(o,f);y.sort((_,M)=>Math.atan2(_.clone().sub(p).dot(b),_.clone().sub(p).dot(f))-Math.atan2(M.clone().sub(p).dot(b),M.clone().sub(p).dot(f)));for(let _=1;_<y.length-1;_++)for(let M of[y[0],y[_],y[_+1]])e.push(M.x,M.y,M.z)}let l=new Me;return l.setAttribute("position",new me(e,3)),l.computeVertexNormals(),l}var lc="#e8b48a",fb="#8a5a33",pb="#4b3020",Md="#8d99a6";function Sd(t){let e=new Gt,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])e.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),e.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,lc,.07,.41,s*.29,i(s));e.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,pb,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),e.ball(.165,lc,.015,.87,0,{s:[1,1.05,1]}).ball(.035,lc,.18,.86,0);for(let s of[-1,1])e.ball(.024,"#1c1512",.155,.905,s*.062);if(t==="stroh")e.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else e.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return e.rod([.05,.4,.29],[.3,.56,.3],.018,.018,fb,i(1)).brick(.1,.18,.1,Md,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function wd(){return{chip:()=>new Gt().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new Gt().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new Gt().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new Gt().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new Gt().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new Gt().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new Gt().add(new Gt().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new Gt().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function cc(t){let e=new Gt;e.rock(.55,t,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,t,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,t,.35,.1,-.5,{jitter:.25}).rock(.3,t,-.45,.08,.5,{jitter:.25});for(let[i,s,r,a]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])e.add(new Gt().rock(a,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return e}function Ed(t,e,n){let i=cc(e);for(let r of[-1,1])i.rod([.45,0,r*.42],[.35,.95,r*.32],.07,.06,"#7c5230").rod([-.5,.3,r*.42],[-.3,1.2+t*.08,r*.1],.06,.05,"#7c5230");i.brick(.16,.14,.95,"#7c5230",.36,.98,0).box(.06,.7,.56,"#1a1310",.36,.45,0).roof(.6,1.1,.34,n,.2,1.04,0,{team:.55}),i.cyl(.3,.3,.07,12,"#5b3b22",-.3,1.25+t*.08,0,{rot:[1.571,0,0],part:22,pivot:[-.3,1.25+t*.08,0]});for(let r=0;r<4;r++){let a=r/4*Math.PI;i.box(.56,.05,.09,"#c99a5c",-.3,1.25+t*.08,0,{rot:[0,0,a],part:22,pivot:[-.3,1.25+t*.08,0]})}i.brick(.34,.2,.28,Md,.74,.2,.15,{},.03);for(let[r,a]of[[.64,.02],[.84,.02],[.64,.3],[.84,.3]])i.cyl(.06,.06,.04,8,"#39424c",r,.07,a,{rot:[1.571,0,0]});for(let r=0;r<=t*2;r++)i.ball(.075,"#ffcf3f",.66+r%3*.08,.32+Math.floor(r/3)*.07,.07+r%2*.13,{glow:.3});return i}var Td="#6b4c33";function wa(t,e,n,i,s=Td,r=.78){let a=new Gt().rod([0,0,0],[.04,t*.65,.02],.1,.06,s);for(let[o,l,c,h]of e){if(Math.hypot(o,c)>.2)a.rod([.03,t*.45,0],[o*.8,l*t-h*.3,c*.8],.045,.025,s);a.add(new Gt().rock(h,n,0,0,0).build(),n,o,l*t,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,o*9,0]}).ball(h*.82,n,o,l*t+h*.16,c,{top:i,s:[1,r,1]})}return a}function Ea(t,e,n,i=""){let s=new Gt().cyl(.05,.09,t*.4,6,Td,0,t*.18,0);for(let r=0;r<4;r++){let a=.52-r*.11,o=t*(.28+r*.19);if(s.cone(a,t*.34,8,e,0,o,0,{top:n,rot:[0,r*.7,0]}),i)s.cone(a*.74,t*.24,8,i,0,o+t*.065,0,{rot:[0,r*.7,0]})}return s}function Gn(t,e,n=5,i=.22){let s=new Gt;for(let r=0;r<n;r++){let a=r/n*6.3,o=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,t,Math.cos(a)*o,i*.4,Math.sin(a)*o,{top:e,rot:[Math.sin(a)*.35,0,-Math.cos(a)*.35]})}return s}function Ta(t,e,n){let i=new Gt,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,a,o,l,c]of s)i.add(new Gt().rock(l,t,0,0,0).build(),t,r,a,o,{top:e,s:c,jitter:.2,rot:[r*3,n+o*4,0]});return i}var Ci={uTime:{value:0}},mb=`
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
}`;function Ii(t){let e=t.depth?new zs({depthPacking:al}):new wi({vertexColors:!0,transparent:!!t.clear,opacity:t.clear??1,depthWrite:!t.clear});return e.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Ci.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+mb).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${t.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${t.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!t.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burg"+JSON.stringify(t),e}var gb=new Lt("#ffffff");class hc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(t,e,n,i){this.geo=t;this.scene=e;if(this.mesh=new Ds(t,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),e.add(this.mesh)}grow(t){let e=(i,s)=>{let r=new Float32Array(t*s);if(i)r.set(i.array);let a=new Zn(r,s);return a.setUsage(fl),a};this.cap=t,this.mats=e(this.mats,16),this.team=e(this.team,3),this.anim=e(this.anim,4);let n=new Me;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(t,e,n,i,s,r=gb,a=0,o=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,g=this.n*16,x=Math.cos(i),y=Math.sin(i),p=Math.cos(u),f=Math.sin(u);d[g]=x*p*s,d[g+1]=f*s,d[g+2]=-y*p*s,d[g+3]=0,d[g+4]=-x*f*h,d[g+5]=p*h,d[g+6]=y*f*h,d[g+7]=0,d[g+8]=y*s,d[g+9]=0,d[g+10]=x*s,d[g+11]=0,d[g+12]=t,d[g+13]=e,d[g+14]=n,d[g+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let t of[this.mats,this.team,this.anim])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}class Aa{size;list=[];where=new Map;falling=[];group=new vn;constructor(t=12){this.size=t}kind(t,e,n){return this.list.push({geo:t,mat:e,depth:n,chunks:new Map})-1}put(t,e,n,i,s,r,a,o=a){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[t].chunks,h=new oe().compose(new O(n,i,s),new ke().setFromAxisAngle(new O(0,1,0),r),new O(a,o,a)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:e,m:h})}finish(){for(let t of this.list)for(let e of t.chunks.values()){let n=new Me;for(let s in t.geo.attributes)n.setAttribute(s,t.geo.attributes[s]);n.setIndex(t.geo.index),n.setAttribute("iTeam",new Zn(new Float32Array(e.length*3).fill(1),3)),n.setAttribute("iAnim",new Zn(new Float32Array(e.length*4),4));let i=new Ds(n,t.mat,e.length);if(e.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,t.depth)i.castShadow=!0,i.customDepthMaterial=t.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(t,e=!1){let n=this.where.get(t);if(!n)return;this.where.delete(t),this.falling.push({...n,t:e?1:0,dir:t*2.4})}tick(t){for(let e of this.falling){e.t+=t*1.1;let n=new O,i=new ke,s=new O;if(e.m.decompose(n,i,s),e.t>=1)s.setScalar(0);else{let r=e.t*e.t*1.5;if(i.premultiply(new ke().setFromAxisAngle(new O(Math.cos(e.dir),0,Math.sin(e.dir)),r)),e.t>.8)s.multiplyScalar((1-e.t)*5)}e.mesh.setMatrixAt(e.i,new oe().compose(n,i,s)),e.mesh.instanceMatrix.needsUpdate=!0}for(let e=this.falling.length-1;e>=0;e--)if(this.falling[e].t>=1)this.falling.splice(e,1)}}var xb=.42;class uc{theme;big;canvas=document.createElement("canvas");gl;scene=new Xr;cam=new Ve(36,1,1,260);sun=new ua;air=new la;batches=new Map;world=new vn;scenery=new Aa;ground;chips=[];flights=[];mats={solid:Ii({}),rise:Ii({rise:!0}),sway:Ii({sway:!0}),clear:Ii({clear:.45}),depth:Ii({depth:!0}),depthRise:Ii({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(t,e){this.theme=t;this.big=e;this.gl=new jl({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Ts,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Pr,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Lt(t.sky),this.scene.fog=new Ls(t.sky,...t.haze),this.sun.color.set(t.sun),this.sun.intensity=t.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(e?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(t.air),this.air.groundColor.set(t.earth),this.air.intensity=t.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(t,e,n="solid"){if(!this.batches.has(t))this.batches.set(t,new hc(e().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(t){return this.batches.has(t)}at(t){return this.batches.get(t)}begin(){for(let t of this.batches.values())t.begin()}tile(t,e){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(t),a=Math.floor(e);return r<0||a<0||r>=n||a>=i?5:s[a*n+r]}height(t,e){let n=t-.5,i=e-.5,s=Math.floor(n),r=Math.floor(i),a=(h)=>h*h*(3-2*h),o=a(n-s),l=a(i-r),c=(h,u)=>this.tile(h,u)===2?xb:0;return(c(s,r)*(1-o)+c(s+1,r)*o)*(1-l)+(c(s,r+1)*(1-o)+c(s+1,r+1)*o)*l}build(t){this.ground=t,this.world.traverse((D)=>{if(D instanceof ze)D.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:e,h:n,tiles:i,zone:s}=t,r=this.theme,a=11,o=2,l=e*o+1,c=n*o+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),g=[],x=(D)=>new Lt(D),y=r.soil.map((D)=>D.map(x)),p=r.hill.map((D)=>D.map(x)),f=r.rock.map(x),b=x(r.mud),_=x(r.road),M=x(r.bed),E=new Lt,A=new Lt;for(let D=0;D<c;D++)for(let N=0;N<l;N++){let U=N/o,z=D/o,q=D*l+N,k=De(U/2.2,z/2.2,a),Z=De(U/6,z/6,a+1),H=De(U*1.7,z*1.7,a+2),Y=!0,ct=!0,ot=0;E.setRGB(0,0,0);for(let[Dt,mt]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let jt=Math.max(0,Math.min(e-1,Math.floor(U+Dt))),Vt=Math.max(0,Math.min(n-1,Math.floor(z+mt))),Pt=i[Vt*e+jt],Zt=s[Vt*e+jt]%y.length;if(Pt!==5)Y=!1;if(Pt!==4)ct=!1;if(A.copy(y[Zt][0]).lerp(y[Zt][1],Math.max(0,Math.min(1,k*.75+Z*.7-.25))),Pt===2)A.copy(p[Zt][0]).lerp(p[Zt][1],k);else if(Pt===3)A.lerp(_,.55+H*.45);else if(Pt===1)A.lerp(b,.8+H*.2);else if(Pt===4)A.copy(M);else if(Pt===5)A.lerp(f[Zt],.8);E.add(A),ot++}E.multiplyScalar(1/ot*(.9+H*.2));let et=this.height(U,z)+(k-.5)*.07,at=!Y&&!ct&&this.touches(U,z,4),Et=at?(De(U*1.1,z*1.1,a+3)-.5)*.8:0,It=at?(De(U*1.1+30,z*1.1,a+4)-.5)*.8:0;if(h[q*3]=U+Et,h[q*3+2]=z+It,h[q*3+1]=Y?et+.45+Z*.5+H*.3:ct?-.5:at?-.06:et,u.set([E.r,E.g,E.b],q*3),d[q*2]=U/5,d[q*2+1]=z/5,N<l-1&&D<c-1)g.push(q,q+l,q+1,q+1,q+l,q+l+1)}let m=new Me;m.setAttribute("position",new Xe(h,3)),m.setAttribute("color",new Xe(u,3)),m.setAttribute("uv",new Xe(d,2)),m.setIndex(g),m.computeVertexNormals();let v=new ze(m,new wi({vertexColors:!0,map:bb(this.gl)}));v.receiveShadow=!0,this.world.add(v);let T=new ze(new Mi(e*5,n*5).rotateX(-Math.PI/2),new wi({color:f[0]}));T.position.set(e/2,-.3,n/2),this.world.add(T);let I=[],R=[];for(let D=0;D<n;D++)for(let N=0;N<e;N++){let U=!1;for(let q=-1;q<=1&&!U;q++)for(let k=-1;k<=1;k++)if(i[(D+q)*e+N+k]===4&&N+k>=0&&N+k<e)U=!0;if(!U)continue;let z=I.length/3;I.push(N,0,D,N,0,D+1,N+1,0,D,N+1,0,D+1),R.push(z,z+1,z+2,z+2,z+1,z+3)}if(R.length){let D=new Me;D.setAttribute("position",new me(I,3)),D.setIndex(R),D.computeVertexNormals();let N=new ze(D,_b(r.water));N.position.y=-.15,N.receiveShadow=!0,this.world.add(N)}this.dress()}touches(t,e,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(t+i,e+s)===n)}dress(){let{w:t,h:e,tiles:n,zone:i}=this.ground,s=this.theme,r=qs(77),a=this.scenery=new Aa,{solid:o,sway:l,depth:c}=this.mats,h=(b,_=o,M=c)=>b.map((E)=>a.kind(E().build(),_,M)),u=s.trees.map((b)=>h(b,l)),d=h(s.rocks),g=h(s.wall),[x,y,p]=h([s.prop,s.rubble,s.vein]),f=s.decor.map((b)=>h(b,l,null));for(let b=0;b<e;b++)for(let _=0;_<t;_++){let M=b*t+_,E=n[M],A=i[M],m=_+.5,v=b+.5,T=()=>(r()-.5)*.35,I=this.height(m,v);if(E===6){let R=u[A%u.length];a.put(R[Math.floor(r()*R.length)],M,m+T(),I,v+T(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(E===5){let R=3;for(let N=1;N<3&&R===3;N++)for(let[U,z]of[[N,0],[-N,0],[0,N],[0,-N]])if(this.tile(m+U,v+z)!==5){R=N;break}if(R>2&&r()<.45)continue;let D=.85+r()*.3+R*.1;a.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,m+T()*.5,R>1?.3:-.05,v+T()*.5,r()*6.3,D,D*(.8+R*.28+De(_/3,b/3,5)*.7))}else if(E===8){let R=De(_/2.3,b/2.3,9);a.put(g[Math.min(g.length-1,Math.floor(R*1.15*g.length))],-1,m,I,v,Math.floor(r()*4)*Math.PI/2,1,.8+De(_/1.7,b/1.7,4)*.65)}else if(E===10)a.put(x,-1,m,I,v,r()*6.3,1,.6+r()*.7);else if(E===9)a.put(y,M,m,I,v,r()*6.3,.9+r()*.25);else if(E<4&&E!==3&&E!==1&&r()<s.decorChance[A%s.decorChance.length]){let R=f[A%f.length];if(R.length)a.put(R[Math.floor(r()*R.length)],-1,m+T()*2,I,v+T()*2,r()*6.3,.7+r()*.6)}}for(let b=-7;b<e+7;b+=2)for(let _=-7;_<t+7;_+=2){if(_>-1&&b>-1&&_<t&&b<e)continue;let M=1.5+r()*.9;a.put(d[Math.floor(r()*d.length)],-1,_+r(),.1,b+r(),r()*6.3,M,M*(.9+r()*.7))}for(let[b,_]of this.ground.veins)a.put(p,_*t+b+1e6,b+1,this.height(b+1,_+1),_+1,r()*6.3,1);this.world.add(a.finish())}clear(t,e=!1){this.ground.tiles[t]=0,this.scenery.drop(t,e)}burst(t,e,n,i,s,r,a=.12,o=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=o*(.6+Math.random()*.6);this.chips.push({x:t,y:e,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:a*(.6+Math.random()*.7),color:new Lt(r[c%r.length]),g:l})}}effects(t){let e=this.at("chip");for(let n of this.chips){if(n.left-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=n.g*t,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)e.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=t*1e3;let s=Math.min(1,i.t/i.time),[r,a,o]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(a-i.y0)*s+l,u=i.z0+(o-i.z0)*s;if(s>=1){i.end?.(r,a,o),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,o-i.z0)||1,g=(a-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(o-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(g))}}render(t,e,n,i=0){if(Ci.uTime.value=(Ci.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(t*this.ratio)||this.canvas.height!==Math.round(e*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(t,e,!1);let s=this.eye,r=e-i,a=Math.tan(this.cam.fov*Math.PI/360),o=t/r,l=(o<1?s.span/o:s.span)/(2*a)*(e/r)*(o<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Ci.uTime.value*61)*c,u=Math.cos(Ci.uTime.value*53)*c;this.cam.aspect=t/e,this.cam.setViewOffset(t,e,0,i/2,t,e),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let g=Math.min(60,s.span*(o<1?.75/o:.75*o)+5),x=g*2/this.sun.shadow.mapSize.x,y=Math.round(s.x/x)*x,p=Math.round(s.y/x)*x,f=this.sun.shadow.camera;if(this.sun.position.set(y-22,40,p+13),this.sun.target.position.set(y,0,p),f.right!==g)f.left=f.bottom=-g,f.right=f.top=g,f.near=1,f.far=100,f.updateProjectionMatrix();this.scenery.tick(n),this.effects(n);for(let b of this.batches.values())b.end();this.gl.render(this.scene,this.cam)}adapt(t){if(this.frames++,this.spent+=t,this.spent<2)return;let e=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=e<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new O;screen(t,e,n,i,s){return this.v.set(t,n,e).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(t,e,n,i){let s=0,r=0,a=0;for(let o=0;o<3;o++){this.v.set(t/n*2-1,-(e/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(a-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,a=this.height(s,r)}return[s,r]}portrait(t,e,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),a=this.at(t);r.width=r.height=e,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();a.begin(),a.add(0,0,0,-.5,1,new Lt(i),1,.6),a.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let o=a.mesh.geometry.boundingSphere??(a.mesh.geometry.computeBoundingSphere(),a.mesh.geometry.boundingSphere),l=new Ve(24,1,.1,60),c=o.radius*2.35/n+.4;return l.position.set(o.center.x+c*1.1,o.center.y+c*1.15,o.center.z+c*1.9),l.lookAt(o.center),this.gl.setPixelRatio(1),this.gl.setSize(e,e,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,a.begin(),a.end(),r}}function bb(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=qs(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(o,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(o+u>-c&&o+u<512+c&&l+d>-c&&l+d<512+c)h(o+u,l+d)};for(let o=0;o<120;o++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let g=i.createRadialGradient(u,d,0,u,d,l);g.addColorStop(0,`rgba(${c},${c},${c},${h})`),g.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=g,i.fillRect(u-l,d-l,l*2,l*2)})}for(let o=0;o<5200;o++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let a=new Kr(n);return a.wrapS=a.wrapT=Lr,a.colorSpace=Hr,a.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),a}function _b(t){let e=new ra({color:t,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return e.onBeforeCompile=(n)=>{n.uniforms.uTime=Ci.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},e}var dc=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],yb='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',vb='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',Ra=(t,e)=>t.map((n,i)=>n?`<span class="good${e&&e[i]<n?" miss":""}">${dc[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',Ad=(t)=>t.toLocaleString("de",{maximumFractionDigits:1});class fc{v;icons=[];inset=0;root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(t){return this.root.querySelector(t)}constructor(t){this.v=t;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${vb}<span>Sprint</span></button><button class="main" data-b="menu">${yb}<span>Bauen</span></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let e of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(e).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(e)=>{let n=e.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(e.preventDefault(),n.dataset.b==="run")t.send({c:"run"}),Rn(12);else if(n.dataset.c)t.send({c:n.dataset.c}),Rn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("click",(e)=>{let n=e.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Le("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")t.send({c:"up",id:t.picked});else if(i.b==="all")t.send({c:"up",id:t.picked,all:1});else if(i.b==="sell")t.send({c:"sell",id:t.picked}),this.cancel();else if(i.b==="tech")t.send({c:"tech",n:s});else if(i.b==="trade")t.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")t.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${t.name(Number(i.a))}`)})}set(t,e){let n=this.el(t);if(this.html.get(n)===e)return!1;return this.html.set(n,e),n.innerHTML=e,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let t of this.root.children)t.hidden=!t.classList.contains("b-toast");this.open=""}toast(t,e=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${le(t)}</p>${e?`<small>${le(e)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(t){let e=this.list()[t];if(e===void 0||!this.open_(e))return;this.v.choose(e),this.show("")}placed(){let t=this.v.game.defs.builds[this.v.placing];if(!t.shot||t.most)this.cancel()}show(t){if(this.open=t,t!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((t,e)=>t.hidden?[]:[e])}mine(t){let e=this.v.game.defs.builds.findIndex((n)=>n.id===t);return Object.values(this.s.b).filter((n)=>n[0]===e&&n[5]===this.v.you&&n[7]).length}open_(t){let e=this.v.game.defs.builds[t];return(!e.need||this.mine(e.need)>0)&&(!e.most||Object.values(this.s.b).filter((n)=>n[0]===t&&n[5]===this.v.you).length<e.most)}update(t){this.s=t;let e=this.v,{you:n,game:i}=e,s=i.defs,r=n>=0&&!t.over,a=i.info(t,e),o=t.r[n],l=r?i.grab?.(t,e)??null:null;if(this.el(".b-top").hidden=t.over,t.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(o?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${o.map((g,x)=>`<span class="good">${dc[x]}${g}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${le(a.title)}</b><small>${le(a.text)}</small></span></div>`+(o?`<div class="chip" aria-label="Herzen">${Sb(t.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||e.placing>=0||!!this.open;let c=n>=0?t.h[n][8]:0;if(this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0),this.el(".b-grab").hidden=!l,l){let g=this.el(".b-grab button");if(g.dataset.c=l.c,this.set(".b-grab button",`${le(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||e.placing>=0)e.placing=-1,this.open=""}let h=r&&!l?i.tip(t,e):"";if(h!==this.tipText)this.tipText=h,this.tipUntil=performance.now()+14e3,this.set(".b-tip",h?`<p>${le(h)}</p>`:"");this.el(".b-tip").hidden=!h||performance.now()>this.tipUntil||!!this.open||e.placing>=0;let u=this.el(".b-list");if(u.hidden=n>=0,n<0)this.set(".b-list",t.h.map((g,x)=>`<div class="${g[5]?"out":""}"><span class="dot" style="background:${on[e.lobby.seats[x]?.color??7]}"></span><span>${le(e.name(x))}</span><small>${t.k[x][0]} erlegt</small></div>`).join(""));let d=this.el(".b-mode");if(d.hidden=!(r&&e.placing>=0&&!this.open),!d.hidden){let g=s.builds[e.placing],x=g.size===1&&!g.shot&&!g.lure;this.set(".b-mode",`<div><b>${le(g.name)}</b>${Ra(Sa(g,0,this.factor(e.placing,0)),o)} ${x?"Felder antippen oder Linie ziehen":g.vein?"Goldader antippen":g.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(t,e,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,t,e,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}build(t){let e=this.el(".b-build");if(e.hidden=!t||this.open!=="build",e.hidden)return;let n=this.s.r[this.v.you],i=`<header><h2>Was baust du?</h2><button data-b="close" aria-label="Schließen">×</button></header><div class="b-grid">${this.list().map((s,r)=>{let a=this.v.game.defs.builds[s],o=Sa(a,0,this.factor(s,0)),l=this.open_(s),c=l?"":a.need&&!this.mine(a.need)?"braucht Werkstatt":"schon gebaut";return`<button data-b="pick" data-n="${r}" data-k="${s}" class="${l&&Ys(n,o)?"":"no"}"${l?"":" disabled"} title="${le(a.text)}"><kbd>${r<10?(r+1)%10:""}</kbd>${le(a.name)}<span class="price">${c?`<small>${c}</small>`:Ra(o,n)}</span></button>`}).join("")}</div>`;if(this.set(".b-build",i))for(let s of e.querySelectorAll("[data-k]"))s.querySelector("kbd").after(Mb(this.icons[Number(s.dataset.k)]))}sheet(t){let e=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(e.hidden=!t||this.open!=="goods"&&!(this.open==="pick"&&n.picked),e.hidden)return;let r=i.r[n.you],a=n.game.lab(i,n),o=(E)=>`<header><h2>${E}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=e.scrollTop,c=()=>`<ul>${s.goods.flatMap((E,A)=>s.goods.map((m,v)=>A===v?"":`<li><span>${Ma[0]} ${E} gegen ${Ma[1]} ${m}</span><button data-b="trade" data-a="${A}" data-n="${v}"${a&&r[A]>=Ma[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let E=n.lobby.seats.map((A,m)=>m===n.you?"":`<li><span><b>${le(A.name)}</b>${i.r[m].map((v,T)=>`${v} ${s.goods[T]}`).join(", ")}</span>${s.goods.map((v,T)=>`<button data-b="gift" data-a="${m}" data-n="${T}" aria-label="${ac} ${s.goods[T]} schenken"${r[T]>0?"":" disabled"}>${dc[T].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${o("Vorräte")}<p>${ac} verschenken: auf den Rohstoff tippen.</p><ul>${E}</ul><p style="margin-top:12px">${a?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${a?c():""}`))e.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],g=h[5]===n.you,x=u.cost[d+1]?Sa(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,y=g?Object.values(i.b).filter((E)=>E[0]===h[0]&&E[5]===n.you&&E[3]<=d).length:0,p=(E,A,m="")=>{let v=A(d),T=x?A(d+1):void 0;return v===void 0?"":`<span>${E} ${Ad(v)}${m}${T!==void 0&&T!==v?` <i>→ ${Ad(T)}${m}</i>`:""}</span>`},f=p("Haltbarkeit",(E)=>u.hp[E])+p("Schaden",(E)=>u.shot?.[E].dmg)+p("Reichweite",(E)=>u.shot?.[E].range)+p("Gift je Sekunde",(E)=>u.shot?.[E].burn?.[0])+p("Bremst um",(E)=>{let A=u.shot?.[E].slow?.[0];return A===void 0?void 0:Math.round((1-A)*100)}," %")+p("Gold je Sekunde",(E)=>u.make?.[E][0])+p(`${s.goods[u.take?.good??1]} je Sekunde`,(E)=>u.take?.rate[E])+p("Flickt je Sekunde",(E)=>u.mend?u.mend.share[E]*100:void 0," %")+p("Stacheln",(E)=>u.thorns?.[E]),b=g&&a&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${le(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((E,A)=>{let m=i.tech[n.you][A],v=E.cost[m];return`<li><span><b>${le(E.name)} ${m}/${E.cost.length}</b>${le(E.text)}</span>${v?`<button data-b="tech" data-n="${A}"${Ys(r,v)?"":" disabled"}>${Ra(v,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",_=n.game.note?.(i,n,n.picked)??"",M=`${o(`${le(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${le(u.text)}${_&&_!=="lab"?` ${le(_)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${g?"":` Gehört ${le(n.name(h[5]))}.`}</p><div class="stats">${f}</div>${g?`<div class="row">${x?`<button class="yes" data-b="up"${h[6]<100||!Ys(r,x)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${Ra(x,r)}`}</button>${y>1?`<button data-b="all"${Ys(r,x)?"":" disabled"}>Alle ${y} ausbauen</button>`:""}`:u.hp.length>1?"<button disabled>Höchste Stufe</button>":""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${b}`;if(this.set(".b-sheet",M))e.scrollTop=l}}var Mb=(t)=>{let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e},Sb=(t)=>Array.from({length:$s},(e,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${t>=n+.95?"#ff5470":t>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var pc=new Lt("#ffffff");class mc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];me=null;constructor(t){this.game=t;let e=document.createElement("style");e.textContent=vd,document.head.append(e),window.burg=this}get you(){return this.lobby.you}send(t){window.kit.send({t:"in",...t})}name(t){return this.lobby.seats[t]?.name??"?"}start(t,e){this.lobby=e,this.seen=0,this.land={...t,tiles:rc(t.tiles),zone:rc(t.zone)},this.taken=new Int32Array(t.w*t.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=0,this.placing=-1,this.picked=0,this.me=null;let n=e.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new uc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[a,o]of Object.entries({...wd(),...this.game.more}))i.model(a,o);i.model("hero",()=>Sd(this.game.hat)),r.forEach((a,o)=>i.model("m"+o,this.game.mobs[a.id])),s.forEach((a,o)=>{i.model(`b${o}-0`,()=>this.game.build(a.id,0),"rise"),i.model("g"+o,()=>this.game.build(a.id,0),"clear")}),this.panel??=new fc(this),this.panel.icons=s.map((a,o)=>i.portrait(`b${o}-0`,128,1,"#ffb52e"))}if(this.stage.build(this.land),this.drawMini(),this.colors=e.seats.map((i)=>new Lt(on[i.color])),this.stage.eye.x=t.w/2,this.stage.eye.y=t.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}snap(t,e){if(this.lobby=e,this.s=t,e.seats.length!==this.colors.length||this.seen===0)this.colors=e.seats.map((n)=>new Lt(on[n.color]));for(let n in t.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in t.b){let i=t.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++)this.taken[(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size]=Number(n)}if(this.picked&&!t.b[this.picked])this.picked=0;for(let n of t.ev)this.happen(n,t);this.panel.update(t)}near(t,e){let n=Math.hypot(t-this.stage.eye.x,e-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(t,e,...n){let i=this.near(t,e);if(i>.06)Le(n[0],n[1],n[2],n[3],n[4]*i)}float(t,e,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:t,y:e,z:s,text:n,color:i,t:0})}happen(t,e){let[n,i,s,r,a,o]=t,l=this.stage,c=this.game.defs;if(n==="shot"){let h=e.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,g=h[2]+u.size/2,x=this.tower(String(i)),y=this.game.fly[u.id],p=l.height(d,g)+(u.size>1?1.3:1.25+h[3]*.1);if(x.aim=Math.atan2(r-g,s-d),x.kick=1,!y){this.bolts.push({a:[d,p+.15,g],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,g,"sawtooth",1900,240,.16,.06);return}let[f,b,_]=y,M=(u.shot?.[h[3]].splash??0)>0,E=[s,.4,r];if(l.flights.push({kind:f,x0:d,y0:p,z0:g,arc:b*Math.min(1,Math.hypot(s-d,r-g)/5),t:0,time:Math.max(60,a),size:_,to:()=>{let A=this.bodies.get("m"+o);if(A)E[0]=A.x,E[2]=A.y,E[1]=l.height(A.x,A.y)+.45;return E},end:(A,m,v)=>{let T=f==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:f==="poison"?["#8be04a","#c9ff8a"]:f==="mud"?["#6b4a2b","#8a6238"]:M?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(A,m,v,M?12:3,M?3.2:1.6,T,M?.14:.07,.5),M)this.play(A,v,"noise",700,90,.28,.16)}}),u.size>1||b>1)this.play(d,g,"noise",420,120,.16,.1);else this.play(d,g,"triangle",520,210,.07,.05)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,a)+.5,a],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),a===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),a===this.you)Rn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Le("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${a} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Le("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Le("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(t,e,this)}tower(t){let e=this.towers.get(t);if(!e)this.towers.set(t,e={aim:.6,kick:0,hit:0,hp:100});return e}draw(t,e,n,i,s,r){if(!this.stage)return;let a=this.stage,o=innerWidth,l=innerHeight,c=l>o&&this.you>=0,h=c?l-e.h:0,u=this.game.defs;this.size={w:o,h:l,lift:h*.62},a.begin(),i.h.forEach((x,y)=>{let p=n.h[y]??x,f=Math.hypot(x[0]-p[0],x[1]-p[1])>3,b=f?x[0]:Ri(p[0],x[0],s),_=f?x[1]:Ri(p[1],x[1],s),M=this.body("h"+y,b,_,x[4],r,7.5),E=x[3];if(y===this.you)this.me={x:b,y:_};let A=this.standing(b,_),m=E>1?1-Pi()*(E===4?2.4:1.8)%1:0;if(E>1&&m<.12&&M.act<=0){M.act=.3;let T=b+Math.cos(x[2])*.7,I=_+Math.sin(x[2])*.7;a.burst(T,A+.5,I,2,1.3,E===2?["#c99a5c","#7da044"]:E===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(b,_,E===2?"noise":"triangle",E===2?800:900,E===2?200:500,.06,.07)}if(M.act-=r,!(x[6]&&!x[5]&&Math.sin(Pi()*22)>.2))a.at("hero").add(b,A,_,-ic(p[2],x[2],s),1,this.colors[y]??pc,M.phase,M.walk,m,M.hit,1,x[5]&&this.game.lies?1.35:0);if(x[7]&&Math.random()<r*30)a.burst(b,.1,_,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let x in i.m){let y=i.m[x],p=n.m[x]??y,f=Ri(p[1],y[1],s),b=Ri(p[2],y[2],s),_=u.mobs[y[0]],M=this.body("m"+x,f,b,y[4],r,4.6/Math.sqrt(_.size+.2));if(d.add("m"+x),y[5]&16&&M.act<=0)M.act=1;if(M.act>0)M.act=Math.max(0,M.act-r*2.6);let E=y[5]&1?this.game.muddy?3:1.2:y[5]&2?2.2:Math.min(1,M.hit),A=a.height(f,b)+(_.fly?1.25+Math.sin(Pi()*2.5+Number(x))*.12:0);if(a.at("m"+y[0]).add(f,A,b,-ic(p[3],y[3],s),1,pc,M.phase,M.walk,M.act,E,1,y[5]&4?Math.sin(Pi()*30)*.05:0),y[5]&8){if(Math.random()<.6)a.burst(f-Math.cos(y[3]),.15,b-Math.sin(y[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(_.size>.8&&M.walk>.5&&Math.sin(M.phase)>.97){let m=this.near(f,b);if(_.size>1)a.shake=Math.max(a.shake,.3*m);this.play(f,b,"sine",62,34,.14,.2)}}for(let x of this.bodies.keys())if(x[0]==="m"&&!d.has(x))this.bodies.delete(x);for(let x in i.b){let y=i.b[x],p=u.builds[y[0]],f=`b${y[0]}-${y[3]}`,b=y[1]+p.size/2,_=y[2]+p.size/2,M=this.tower(x);if(!a.has(f))a.model(f,()=>this.game.build(p.id,y[3]),"rise");M.kick=Math.max(0,M.kick-r*5),M.hit=Math.max(0,M.hit-r*5);let E=p.size>1&&!p.shot?-1.5708:p.id==="wall"?(y[1]+y[2])%2*1.5708:0;a.at(f).add(b,a.height(b,_),_,E,1,this.colors[y[5]]??pc,y[7]?1:y[6]/100,M.aim,M.kick,M.hit*.7)}for(let x of this.towers.keys())if(!i.b[x])this.towers.delete(x);let g=i.q[this.you];if(g)for(let x=1;x<g.length;x+=3)this.phantom(g[x],g[x+1],g[x+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),a.render(o,l,r,this.size.lift),this.overlay(t,i,r)}phantom(t,e,n,i){let s=this.game.defs.builds[t].size/2;this.stage.at("g"+t).add(e+s,this.stage.height(e+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[t].shot?-1.5708:0,1,new Lt(i),1,.6,0,0)}standing(t,e){let n=this.taken[Math.floor(e)*this.land.w+Math.floor(t)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(t%1,1-t%1,e%1,1-e%1)*4);return this.stage.height(t,e)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(t,e,n,i,s,r){let a=this.bodies.get(t);if(!a)this.bodies.set(t,a={x:e,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let o=Math.min(.5,Math.hypot(e-a.x,n-a.y)),l=o/Math.max(s,.001);return a.phase+=o*r,a.walk+=(Math.min(1,l/1.2)-a.walk)*Math.min(1,s*10),a.x=e,a.y=n,a.hit=i<a.hp?1:Math.max(0,a.hit-s*7),a.hp=i,a}keep(t,e,n){let i=Math.min(e/2,Math.max(0,n));return Math.max(i,Math.min(e-i,t))}camera(t,e){let n=this.stage.eye,i=(d)=>1-Math.exp(-e*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[g,x]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],y=Math.hypot(g-n.x,x-n.y)>14,p=y?1:i(this.fingers.size?30:9);n.x+=(g-n.x)*p,n.y+=(x-n.y)*p,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=e,s.until<=0||s.mob&&!t.m[s.mob]&&s.until>1.5){let d=1.5,g=s.mob;s.mob="";for(let x in t.m){let y=t.m[x],p=y[5]&16?1.5:0;for(let f in t.m){let b=t.m[f];if(Math.abs(b[1]-y[1])<6&&Math.abs(b[2]-y[2])<6)p+=r[b[0]].size}if(p<1)continue;for(let f in t.b){let b=t.b[f];if(Math.abs(b[1]-y[1])<4&&Math.abs(b[2]-y[2])<4){p+=2;break}}for(let f of t.h)if(!f[5]&&Math.hypot(f[0]-y[1],f[1]-y[2])<6)p+=2;if(x===g)p+=1;if(p>d)d=p,s.mob=x}if(!s.mob){s.i=(s.i+1)%t.h.length;for(let x=0;x<t.h.length&&t.h[s.i][5];x++)s.i=(s.i+1)%t.h.length}s.until=s.mob?6:9}let a=t.m[s.mob],o=[...t.h[s.i]??[]];if(!a&&!o.length)return;if(!a){let d=0,g=0,x=0;for(let y in t.b){let p=t.b[y];if(p[5]===s.i)d++,g+=p[1],x+=p[2]}if(d>2)o[0]=g/d+.5,o[1]=x/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(a?a[1]:o[0],this.land.w,l-5),h=this.keep(a?a[2]:o[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(t,e,n){return this.stage.screen(t,e,n+this.stage.height(t,e),this.size.w,this.size.h)}ring(t,e,n,i,s,r="",a=2,o=[]){t.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(e+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?t.lineTo(h.x,h.y):t.moveTo(h.x,h.y)}if(t.setLineDash(o),r)t.fillStyle=r,t.fill();t.lineWidth=a,t.strokeStyle=s,t.stroke(),t.setLineDash([])}guide(t,e,n,i,s,r=1.4){let a=this.at(e,n,r),{w:o,h:l,lift:c}=this.size,u=l-c-20,g=Math.max(13,Math.min(18,o/30));if(a.on&&a.x>26&&a.x<o-26&&a.y>96&&a.y<u){as(t,i,a.x,a.y-8+Math.sin(Pi()*4)*3,g,s),t.fillStyle=s,t.beginPath(),t.moveTo(a.x-6,a.y+5),t.lineTo(a.x+6,a.y+5),t.lineTo(a.x,a.y+13),t.fill();return}if(!this.me)return;let x=Math.atan2(n-this.me.y,e-this.me.x),y=o/2,p=(96+u)/2,f=Math.min((o/2-26-14)/Math.max(.01,Math.abs(Math.cos(x))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(x)))),b=y+Math.cos(x)*f,_=p+Math.sin(x)*f;t.save(),t.translate(b,_),t.rotate(x),t.fillStyle=s,t.strokeStyle="rgba(0,0,0,.6)",t.lineWidth=3,t.beginPath(),t.moveTo(15,0),t.lineTo(-7,-11),t.lineTo(-2,0),t.lineTo(-7,11),t.closePath(),t.stroke(),t.fill(),t.restore();let M=t.measureText(i).width/2+8;as(t,i,Math.max(M,Math.min(o-M,b-Math.cos(x)*30)),_-Math.sin(x)*26+(Math.abs(Math.sin(x))<.5?20:0),g*.85,s)}bar(t,e,n,i,s,r,a=5){t.fillStyle="rgba(10,8,6,.72)",t.beginPath(),t.roundRect(e-i/2-1,n-1,i+2,a+2,3),t.fill(),t.fillStyle=r,t.beginPath(),t.roundRect(e-i/2,n,Math.max(2,i*s),a,2),t.fill()}overlay(t,e,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&e.b[this.picked]){let r=e.b[this.picked],a=i.builds[r[0]],o=r[1]+a.size/2,l=r[2]+a.size/2,c=a.shot?.[r[3]],h=c?.range??a.take?.reach??a.mend?.reach??a.lure;if(this.ring(t,o,l,a.size*.72,"#ffffff","",3),h)this.ring(t,o,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],a=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.lure;if(this.grid(t,r.size),this.ghost&&a)this.ring(t,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,a,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[o,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+o])this.ring(t,o+1,l+1,1.25+Math.sin(Pi()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(e,this,t);for(let r=this.marks.length-1;r>=0;r--){let a=this.marks[r];if(a.t+=n*2.4,a.t>1){this.marks.splice(r,1);continue}this.ring(t,a.x,a.y,.5*(1-a.t)+.08,`rgba(160,255,140,${1-a.t})`,"",3)}for(let r in e.b){let a=e.b[r],o=i.builds[a[0]];if(a[4]>=99&&a[6]>=100)continue;let l=this.at(a[1]+o.size/2,a[2]+o.size/2,o.size>1?1.9:1.5);if(!l.on)continue;let c=(o.size>1?44:28)*s;if(a[4]<99)this.bar(t,l.x,l.y,c,a[4]/100,a[4]>55?"#8fd65c":a[4]>25?"#ffc640":"#ff5a3c");if(a[6]<100)this.bar(t,l.x,l.y-8,c,a[6]/100,"#7fc8ff",4)}for(let r in e.m){let a=e.m[r],o=this.bodies.get("m"+r),l=i.mobs[a[0]];if(!o||a[4]>=100&&!l.boss)continue;let c=this.at(o.x,o.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(t,c.x,c.y,(20+l.size*42)*s,a[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)as(t,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}e.h.forEach((r,a)=>{let o=this.bodies.get("h"+a);if(!o)return;let l=this.at(o.x,o.y,1.45+this.standing(o.x,o.y)-this.stage.height(o.x,o.y));if(!l.on)return;if(as(t,this.name(a),l.x,l.y,Math.max(11,13.5*s),rs(on[this.lobby.seats[a]?.color??7],.25)),!r[5]&&r[4]<$s)this.bar(t,l.x,l.y+10,34*s,r[4]/$s,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let a=this.bolts[r];if(a.t+=n*5,a.t>=1){this.bolts.splice(r,1);continue}let o=this.stage.screen(a.a[0],a.a[2],a.a[1],this.size.w,this.size.h),l=this.stage.screen(a.b[0],a.b[2],a.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-o.x,l.y-o.y)*.1;for(let[u,d]of[[7*s,`rgba(120,170,255,${.35*(1-a.t)})`],[2.4*s,`rgba(235,245,255,${1-a.t})`]]){t.beginPath(),t.moveTo(o.x,o.y);for(let g=1;g<c;g++)t.lineTo(Ri(o.x,l.x,g/c)+Math.sin(a.seed*7+g*12.9+Math.floor(a.t*4)*3)*h,Ri(o.y,l.y,g/c)+Math.cos(a.seed*5+g*7.7+Math.floor(a.t*4)*5)*h);t.lineTo(l.x,l.y),t.lineWidth=u,t.strokeStyle=d,t.lineJoin="round",t.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let a=this.floats[r];if(a.t+=n*.9,a.t>=1){this.floats.splice(r,1);continue}let o=this.at(a.x,a.y,a.z+a.t*.9);t.globalAlpha=Math.min(1,(1-a.t)*2),as(t,a.text,o.x,o.y,Math.max(13,16*s),a.color),t.globalAlpha=1}if(!e.over)this.minimap(t,e)}grid(t,e){let n=this.ghost?{x:this.ghost[0]+e/2,y:this.ghost[1]+e/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);t.lineWidth=1;for(let a=r-i;a<=r+i;a++)for(let o=s-i;o<=s+i;o++){let l=a*this.land.w+o,c=Math.hypot(o+.5-n.x,a+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[o,a],[o+1,a],[o+1,a+1],[o,a+1]].map(([u,d])=>this.at(u,d,.03));t.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,t.beginPath(),h.forEach((u,d)=>d?t.lineTo(u.x,u.y):t.moveTo(u.x,u.y)),t.closePath(),t.stroke()}}drawMini(){this.mini=gc(this.land,this.game.map)}minimap(t,e){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,a=i/this.land.w;this.miniAt={x:s,y:r,s:i},t.save(),t.beginPath(),t.roundRect(s,r,i,i,10),t.globalAlpha=.93,t.fillStyle="#000",t.fill(),t.clip(),t.imageSmoothingEnabled=!1,t.drawImage(this.mini,s,r,i,i),t.globalAlpha=1;for(let o in e.b){let l=e.b[o],c=this.game.defs.builds[l[0]].size;t.fillStyle=on[this.lobby.seats[l[5]]?.color??7],t.fillRect(s+l[1]*a,r+l[2]*a,Math.max(1.6,c*a),Math.max(1.6,c*a))}if(Math.sin(Pi()*7)>-.3)for(let o of this.game.marks?.(e,this)??[])t.strokeStyle=o.c,t.lineWidth=n?4:2.5,t.beginPath(),t.arc(s+o.x*a,r+o.y*a,n?11:6,0,7),t.stroke();for(let o in e.m){let l=e.m[o],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);t.fillStyle="#ff2a1e",t.beginPath(),t.arc(s+l[1]*a,r+l[2]*a,c,0,7),t.fill()}e.h.forEach((o,l)=>{t.fillStyle=on[this.lobby.seats[l]?.color??7],t.strokeStyle=l===this.you?"#fff":"#000",t.lineWidth=1.5,t.beginPath(),t.arc(s+o[0]*a,r+o[1]*a,l===this.you?4:n?5:3,0,7),t.fill(),t.stroke()}),t.restore(),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=1.5,t.beginPath(),t.roundRect(s,r,i,i,10),t.stroke()}allowed(t,e,n){let i=this.game.defs.builds[t];return _d(this.land,(s)=>this.taken[s]>0,i,e,n)&&(this.game.may?.(this.s,this,t,e,n)??!0)}spot(t,e){return this.stage.pick(t,e,this.size.w,this.size.h)}aim(t,e){let[n,i]=this.spot(t,e),s=this.game.defs.builds[this.placing],r=yd(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[t,e]=this.ghost,n=e*this.land.w+t;if(this.painted.has(n))return;if(!this.allowed(this.placing,t,e)){if(!this.painted.size)this.float(t+.5,e+.5,"geht hier nicht","#ff8f7a",.6),Le("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:t,y:e}),Rn(10)}choose(t){this.placing=t,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let t=this.game.defs.builds[this.placing];return t.size===1&&!t.shot&&!t.lure}listen(){let t=document.querySelector("#view"),e=this.fingers;t.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{t.setPointerCapture(i.pointerId)}catch{}if(e.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,e.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),t.addEventListener("pointermove",(i)=>{let s=e.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(e.size===2){let[o,l]=[...e.values()],c=Math.hypot(o.x-l.x,o.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let o=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*o)),this.look.y=Math.max(-16,Math.min(16,this.look.y-a*o*1.2))}});let n=(i,s)=>{let r=e.get(i.pointerId);e.delete(i.pointerId);let a=this.pinch>0;if(!r||a){if(!e.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let o=this.painted.size;if(this.place(),this.painted.size>o)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};t.addEventListener("pointerup",(i)=>n(i,!0)),t.addEventListener("pointercancel",(i)=>n(i,!1)),t.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(t,e){let n=this.miniAt;if(t>n.x&&t<n.x+n.s&&e>n.y&&e<n.y+n.s){let a=this.land.w/n.s;this.go((t-n.x)*a,(e-n.y)*a);return}let[i,s]=this.spot(t,e),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,a]=this.spot(t,e+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(a)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Le("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(t,e){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:t,y:e}),this.marks.push({x:Math.floor(t)+.5,y:Math.floor(e)+.5,t:0}),this.look.x=this.look.y=0}input(t){if(t.aEdge)this.panel.menu();if(t.bEdge)this.send({c:"run"});if(Math.hypot(t.x,t.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(t.x*20)/20,y:Math.round(t.y*20)/20}}result(t,e){return this.lobby=e,this.s=t,this.panel.hide(),this.game.result(t,this)}zone(t,e){return this.land.zone[Math.floor(e)*this.land.w+Math.floor(t)]??0}}var Pi=()=>performance.now()/1e3;function gc(t,e,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:a,veins:o}=t,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=e[a[h]%e.length];c.fillStyle=u===4?n:u===5?rs(d,-.5):u===6?rs(d,-.3):u===8||u===10?"#3b3a3d":u===1?rs(d,-.4):u===3?rs(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of o)c.fillRect(h*2,u*2,4,4);return l}var os=[{id:"turm",name:"Wachturm",perk:"Türme schießen 25 % weiter"},{id:"tempel",name:"Tempel",perk:"Magie-Türme machen 40 % mehr Schaden"},{id:"schmiede",name:"Schmiede",perk:"Bauen und Ausbauen 20 % billiger"},{id:"bergwerk",name:"Bergwerk",perk:"Zwei Adern, Goldminen bringen 50 % mehr"},{id:"kloster",name:"Kloster",perk:"Gebäude flicken sich von selbst"},{id:"wasser",name:"Wasserburg",perk:"Wassergraben, Mauern halten 50 % mehr aus"},{id:"arena",name:"Arena",perk:"60 % mehr Gold für erlegte Gegner"},{id:"archiv",name:"Archiv",perk:"Forschen ohne Werkstatt und zum halben Preis"}];var Rd=2;var Cd=7,Id=["Moor","Frosthang","Wüste","Dornwald"],xc=10.5,Ca=(t,e,n,i)=>Array.from({length:n},(s,r)=>{let a=Math.round(t*e**r);return{dmg:a,...i(a,r)}}),Ia={goods:["Gold","Holz","Stein"],start:[110,80,60],store:{6:110,7:4200,9:260},builds:[{id:"fire",name:"Herdfeuer",text:"Erobert eine Ruine. Nur im Umkreis könnt ihr bauen. Das erste ist umsonst.",size:2,secs:3,socket:!0,hp:[900,1800,3600],cost:[[180,90,90],[140,80,80],[360,180,180]]},{id:"wall",name:"Mauer",text:"Schließt Lücken. Gegner gehen lieber einen Umweg, solange es einen gibt.",size:1,secs:1,hp:[200,520,1200,2700,6e3],cost:[[0,0,7],[8,0,10],[22,0,18],[60,10,32],[140,20,65]]},{id:"bow",name:"Bogenturm",text:"Trifft Boden und Luft. Schwach gegen Panzer.",size:1,secs:2.2,hp:[160,280,460,760,1200],cost:[[40,20,0],[40,20,5],[90,35,12],[190,60,25],[400,110,50]],shot:Ca(9,1.95,5,(t,e)=>({way:"pfeil",range:5.8+e*.25,every:.8,speed:15}))},{id:"mortar",name:"Mörser",text:"Sprengt Gruppen und knackt Panzer. Nur am Boden.",size:1,secs:3.4,hp:[200,340,560,900],cost:[[100,20,40],[120,20,45],[270,40,90],[560,80,170]],shot:Ca(30,2.05,4,(t,e)=>({way:"wucht",range:6.8+e*.3,every:2.2,speed:8,splash:1.5+e*.1,ground:!0}))},{id:"frost",name:"Frostkristall",text:"Bremst alles in der Nähe seines Ziels, auch in der Luft.",size:1,secs:2.8,hp:[150,260,430],cost:[[70,10,35],[95,15,40],[210,25,80]],shot:[[8,.6],[18,.5],[40,.4]].map(([t,e],n)=>({way:"magie",dmg:t,range:5.4+n*.4,every:1.5,speed:12,splash:1.3+n*.25,slow:[e,2.2]}))},{id:"rune",name:"Runenstein",text:"Blitze springen von Gegner zu Gegner. Gut gegen Geister und Dornen.",size:1,secs:3.4,hp:[180,300,500,820],cost:[[120,10,60],[140,10,60],[310,25,110],[640,50,210]],shot:Ca(20,2,4,(t,e)=>({way:"magie",range:5.6+e*.25,every:1.5,speed:0,chain:2+e}))},{id:"kettle",name:"Giftkessel",text:"Wirkt langsam, aber lange. Gut gegen alles mit viel Leben.",size:1,secs:2.8,hp:[170,290,480],cost:[[80,45,10],[110,50,15],[240,100,30]],shot:[[10,9],[22,21],[48,48]].map(([t,e],n)=>({way:"magie",dmg:t,range:5+n*.4,every:1.7,speed:9,splash:1.1+n*.2,burn:[e,4],ground:!0}))},{id:"shop",name:"Werkstatt",text:"Schaltet die Balliste, Forschung und Tauschen frei.",size:2,secs:5,most:1,hp:[360],cost:[[80,60,40]]},{id:"bolt",name:"Balliste",text:"Sehr weit, sehr hart, langsam. Gut gegen Trolle und Könige.",size:1,secs:4,need:"shop",hp:[200,340,560,900],cost:[[150,60,30],[180,60,35],[380,120,70],[760,220,130]],shot:Ca(85,2.1,4,(t,e)=>({way:"pfeil",range:9+e*.5,every:2.7,speed:22}))},{id:"mine",name:"Goldmine",text:"Muss auf eine Goldader.",size:2,secs:4,vein:!0,hp:[280,440,720,1150],cost:[[0,40,0],[60,30,10],[150,60,25],[330,110,50]],make:[[2.4,0,0],[4.4,0,0],[7.5,0,0],[12,0,0]]},{id:"saw",name:"Sägewerk",text:"Fällt Bäume im Umkreis.",size:2,secs:4,hp:[260,420,700],cost:[[35,10,10],[55,25,10],[130,55,25]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:7.5}},{id:"quarry",name:"Steinmetz",text:"Trägt Schutthaufen im Umkreis ab. Der Platz wird frei.",size:2,secs:4,hp:[280,450,750],cost:[[35,20,0],[60,30,5],[140,60,15]],take:{tile:9,good:2,rate:[1.4,2.5,4.2],reach:8.5}},{id:"hut",name:"Bauhütte",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[280,450,720],cost:[[70,40,30],[120,50,40],[260,90,80]],mend:{share:[.008,.015,.026],reach:5.5}}],mobs:[{id:"slime",name:"Schlickling",hp:78,speed:1.9,size:.42,dmg:14,every:1.2,gold:8,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"blob",name:"Schlicktropfen",hp:24,speed:2.5,size:.25,dmg:5,every:1,gold:2,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"wolf",name:"Frostwolf",hp:48,speed:3.5,size:.4,dmg:12,every:.9,gold:7,bite:1,soft:{pfeil:1.2}},{id:"troll",name:"Eistroll",hp:420,speed:1.5,size:.75,dmg:70,every:1.8,gold:38,bite:2,big:!0,soft:{pfeil:.85,magie:1.25}},{id:"beetle",name:"Panzerkäfer",hp:100,speed:2.05,size:.48,dmg:22,every:1.3,gold:11,bite:1,soft:{pfeil:.45,wucht:1.4}},{id:"scorpion",name:"Dünenskorpion",hp:300,speed:2.1,size:.7,dmg:48,every:1.3,gold:32,bite:1.5,big:!0,soft:{pfeil:.6,wucht:1.25}},{id:"thorn",name:"Dornling",hp:92,speed:2.3,size:.42,dmg:17,every:1.1,gold:9,bite:1,soft:{magie:1.3,wucht:.8}},{id:"raven",name:"Aschenkrähe",hp:46,speed:2.9,size:.35,dmg:11,every:1,gold:9,bite:.5,fly:!0},{id:"ghost",name:"Mauergeist",hp:130,speed:1.8,size:.42,dmg:24,every:1.4,gold:16,bite:1,fly:!0,soft:{pfeil:.35,magie:1.6}},{id:"king",name:"Steinkönig",hp:6500,speed:1.25,size:1.35,dmg:320,every:2.2,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.8,wucht:1.1}}],techs:[{id:"dmg",name:"Scharfe Spitzen",text:"Türme +18 % Schaden",cost:[[90,30,20],[220,70,50],[480,150,100],[950,280,200]]},{id:"wall",name:"Alter Mörtel",text:"Gebäude +22 % Haltbarkeit",cost:[[70,20,60],[180,50,130],[400,100,260],[820,200,450]]},{id:"yield",name:"Gute Werkzeuge",text:"Minen, Sägewerke, Steinmetze +20 %",cost:[[90,40,20],[220,90,50],[460,180,100]]},{id:"hero",name:"Langbogen",text:"Ihr selbst schießt 60 % stärker und lauft 6 % schneller",cost:[[60,30,10],[150,60,20],[320,120,50],[650,240,100]]}]};var Pd=9;var Ld=[{id:"vierlande",name:"Vier Lande",water:1,rough:1,hills:1},{id:"flut",name:"Nach der Flut",water:2.1,rough:.8,hills:.7},{id:"hochland",name:"Hochland",water:.4,rough:1.35,hills:1.9}],wb=[["    #####    ","  ##^^^^##r  "," #^^^^^^^^#r "," #^^VV^^^^#  ","#^^^VV^^^^^# ","#^^^^^SS^^^# ","#^^^^^SS^^^# ","#^^^^^^^^^^# "," #^^^^^^^^#  "," r#^^^^^^#r  ","  ###^^##r   ","    r^^r     "],[" ##..#####..## "," #...........# ","r#.o..o.o..o.#r","r#...........# "," #.....SS..VV# ","  .....SS..VV# "," #...........# "," #.o..o.o..o.#r"," #...........#r"," ##r#######r## "],["########r    ","#......#rr   ","#.VV...######","#.VV........#","#......#....#","####.###.SS.#"," r#......SS.#","  #......#..#","rr..........#"," r#......#..#","  ###..#####r","    r..r     "],["  ######### "," ##......## ","##.VV..VV.##","#..VV..VV..#","#..........#","#r...SS...r#","##...SS...##"," #........# "," ##......## ","  ##r..r##  ","   #r..r#   "],["######.######","#...........#","#.#.#.#.#.#.#","#...r...r...#","#.#.......#.#","#.....SS....#","......SS.....","#.#.......#.#","#...r.VVr...#","#.#.#.VV#.#.#","#...........#","#############"],[" ~~~~~..~~~~~~ ","~~~####..####~~","~~##........##~","~~#..VV......#~","~~#..VV...r..#~","~~#.....SS...#~","~~#.r...SS...#~","~~#..........#~","~~##........##~","~~~#####..###~~"," ~~~~~~~..~~~~ "],["    ###..###    ","  ###......###  "," ##..........## "," #............# ","#.....r........#","#..........VV..#",".......SS..VV...",".......SS.......","#..............#","#....r.........#"," #.........r..# "," ##..........## ","  ###......###  ","    ###..###    "],["############ ","#..........# ","#.####.###.#r","#..........#r","#.###..SS... ","#......SS... ","#.###......# ","#.......VV.# ","#.####..VV.#r","#..........# ","#####..##### "]],Eb=(t,e)=>{let n=t;for(let i=0;i<e;i++)n=Array.from({length:n[0].length},(s,r)=>n.map((a)=>a[r]).reverse().join(""));return n},Tb=(t)=>t<=4?74:t<=6?82:90;function Dd(t,e,n){let i=Ld.find((f)=>f.id===t)??Ld[0],s=qs(n),r=Tb(e),a=r/2,o=new Uint8Array(r*r),l=new Uint8Array(r*r),c=(f,b)=>b*r+f;for(let f=0;f<r;f++)for(let b=0;b<r;b++){let _=c(b,f),M=b+.5-a,E=f+.5-a,A=Math.hypot(M,E),m=Math.atan2(E,M)+(De(b/8,f/8,n)-.5)*.9,v=A<7+De(b/4,f/4,n+7)*3?4:m<-Math.PI/2||m>Math.PI?0:m<0?1:m<Math.PI/2?2:3;l[_]=v;let T=Math.min(b,f,r-1-b,r-1-f);if(T<2+De(b/4,f/4,n+5)*2){o[_]=v===0&&T<2?4:5;continue}if(v===4){o[_]=A<5?3:0;continue}let I=De(b/6,f/6,n+1),R=De(b/5+50,f/5,n+2),D=De(b/8,f/8+50,n+3),N=[.3,.16,.05,.12][v]*i.water,U=[.1,.25,.2,.1][v]*i.rough,z=[.26,.27,.1,.42][v],q=[.02,.2,.2,.1][v]*i.hills;if(I>1-N-.1)o[_]=4;else if(v===0&&I>.62-N*.3)o[_]=1;else if(D>1-U-.1)o[_]=5;else if(R>1-z-.1&&s()<(v===2?.5:.84))o[_]=6;else if(De(b/9+20,f/9+20,n+4)>.86-q)o[_]=2}let h=[0,1,2,3,4,6,7];for(let f=h.length-1;f>0;f--){let b=Math.floor(s()*(f+1));[h[f],h[b]]=[h[b],h[f]]}h.splice(Math.floor(s()*2),0,5);let u=[],d=[],g=[];h.forEach((f,b)=>{let _=Math.floor(b/2),M=-Math.PI+(_+.5)*(Math.PI/2)+(b%2?.4:-.4)+(s()-.5)*.12,E=r*(.315+s()*.05),A=Eb(wb[f],Math.floor(s()*4)),m=A.length,v=A[0].length,T=(Z,H)=>Math.max(5,Math.min(r-5-H,Math.round(Z-H/2))),I=T(a+Math.cos(M)*E,v),R=T(a+Math.sin(M)*E,m),D={x:0,y:0,r:Math.max(v,m)/2,kind:f,gates:[],inner:[]},N=!1,U=[];for(let Z=R-2;Z<R+m+2;Z++)for(let H=I-2;H<I+v+2;H++){let Y=c(H,Z);if(o[Y]>=4&&De(H/2,Z/2,n)<.75)o[Y]=0}for(let Z=0;Z<m;Z++)for(let H=0;H<v;H++){let Y=A[Z][H],ct=c(I+H,R+Z);if(Y===" ")continue;if(o[ct]=Y==="#"?8:Y==="o"?10:Y==="r"?9:Y==="^"?2:Y==="~"?4:Y==="V"?7:0,Y==="V"&&!U.some(([ot,et])=>H-ot<2&&H>=ot&&Z-et<2))d.push([I+H,R+Z]),U.push([H,Z]);if(Y==="S"&&!N)N=!0,g.push([I+H,R+Z]),D.x=I+H+1,D.y=R+Z+1}let z=(Z)=>{let H=Z%r-I,Y=Math.floor(Z/r)-R;return H>0&&Y>0&&H<v-1&&Y<m-1&&A[Y][H]!==" "&&A[Y][H]!=="~"},q=[c(D.x,D.y)],k=new Set(q);for(let Z of q)for(let H of[1,r,-1,-r]){let Y=Z+H;if(!k.has(Y)&&z(Y)&&o[Y]<4)k.add(Y),q.push(Y)}D.inner=q,u.push(D)});let x=[[6,6],[r-7,6],[r-7,r-7],[6,r-7]],y=c(Math.floor(a),Math.floor(a));for(let[f,b]of x)for(let _=-2;_<=2;_++)for(let M=-2;M<=2;M++)o[c(f+M,b+_)]=0;xd(o,r,y,[...x.map(([f,b])=>c(f,b)),...u.map((f)=>c(f.x,f.y))],!0);for(let f of u){f.inner=f.inner.filter((b)=>o[b]<4);for(let b of f.inner)if(o[b]===3)o[b]=0;bd(o,r,y,f)}let p=Array.from({length:Math.max(8,e)},(f,b)=>{let _=b/Math.max(8,e)*Math.PI*2;return[a+Math.cos(_)*3,a+Math.sin(_)*3]});return{w:r,h:r,tiles:o,zone:l,veins:d,sockets:g,spots:u,starts:p,doors:x}}var bc=(t,e,n)=>Math.sin(t*9.1+Math.sin(n*13.7)*1.3)*Math.sin(e*11.3+t*4.1)*Math.sin(n*12.7+e*5.3);function _c(t,e){let n=t.length,{cell:i,blend:s}=e,r=e.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let T of t)for(let I of[T.a,T.b])for(let R=0;R<3;R++){let D=Math.max(...T.r)*(R===2?Math.max(1,T.wide??1):1)+s+i*2;o[R]=Math.min(o[R],I[R]-D),l[R]=Math.max(l[R],I[R]+D)}o[1]=Math.max(o[1],-i*2);let c=10,h=new Float64Array(n*c);t.forEach((T,I)=>{let R=T.wide??1,D=T.b[0]-T.a[0],N=T.b[1]-T.a[1],U=(T.b[2]-T.a[2])/R;h.set([...T.a,D,N,U,1/(D*D+N*N+U*U||1),T.r[0],T.r[1]-T.r[0],1/R],I*c)});let u=(T,I,R)=>{let D=1e9;for(let U=0;U<n;U++){let z=U*c,q=T-h[z],k=I-h[z+1],Z=(R-h[z+2])*h[z+9],H=h[z+3],Y=h[z+4],ct=h[z+5],ot=(q*H+k*Y+Z*ct)*h[z+6];ot=ot<0?0:ot>1?1:ot;let et=q-H*ot,at=k-Y*ot,Et=Z-ct*ot,It=Math.sqrt(et*et+at*at+Et*Et)-h[z+7]-h[z+8]*ot;if(a[U]=It,It<D)D=It}let N=0;for(let U=0;U<n;U++)if(a[U]-D<s*6)N+=Math.exp((D-a[U])/s);return D-s*(Math.log(N)-.2)+(r?r*bc(T*1.4,I*2.6,R*2.6):0)},d=[0,1,2].map((T)=>Math.ceil((l[T]-o[T])/i/4)*4+1),[g,x,y]=d,p=new Float32Array(g*x*y),f=(T,I,R)=>(R*x+I)*g+T;for(let T=0;T<y;T+=4)for(let I=0;I<x;I+=4)for(let R=0;R<g;R+=4){let D=u(o[0]+(R+1.5)*i,o[1]+(I+1.5)*i,o[2]+(T+1.5)*i),N=Math.abs(D)<i*4.2+r;for(let U=T;U<Math.min(y,T+4);U++)for(let z=I;z<Math.min(x,I+4);z++)for(let q=R;q<Math.min(g,R+4);q++)p[f(q,z,U)]=N?u(o[0]+q*i,o[1]+z*i,o[2]+U*i):D}let b={pos:[],nrm:[],col:[],part:[],idx:[]},_=new Int32Array(g*x*y).fill(-1),M=t.map((T)=>new Lt(T.c)),E=new Lt(e.belly??"#888"),A=new Lt(e.back??"#888"),m=new Lt;for(let T=0;T<y-1;T++)for(let I=0;I<x-1;I++)for(let R=0;R<g-1;R++){let D=0,N=0,U=0,z=0,q=(j)=>p[f(R+(j&1),I+(j>>1&1),T+(j>>2))];for(let j=0;j<8;j++)for(let it of[1,2,4]){if(j&it)continue;let vt=q(j),yt=q(j|it);if(vt<0===yt<0)continue;let kt=vt/(vt-yt);D+=(j&1)+(it===1?kt:0),N+=(j>>1&1)+(it===2?kt:0),U+=(j>>2)+(it===4?kt:0),z++}if(!z)continue;let k=o[0]+(R+D/z)*i,Z=o[1]+(I+N/z)*i,H=o[2]+(T+U/z)*i;_[f(R,I,T)]=b.pos.length/3,b.pos.push(k,Math.max(0,Z),H);let Y=0,ct=0,ot=0;for(let j=0;j<8;j++){let it=q(j);Y+=j&1?it:-it,ct+=j&2?it:-it,ot+=j&4?it:-it}let et=Math.hypot(Y,ct,ot)||1;Y/=et,ct/=et,ot/=et,b.nrm.push(Y,ct,ot),u(k,Z,H);let at=0,Et=0,It=0,Dt=0,mt=0,jt=-1,Vt=0,Pt=Math.min(...a),Zt=new Map;for(let j=0;j<n;j++){let it=Math.exp((Pt-a[j])/(s*.8));if(it<.01)continue;at+=it,Et+=M[j].r*it,It+=M[j].g*it,Dt+=M[j].b*it;let vt=t[j];if(!vt.part){mt+=it;continue}let yt=vt.part+"|"+vt.pivot.join(),kt=(Zt.get(yt)??0)+it;if(Zt.set(yt,kt),kt>Vt)Vt=kt,jt=j}m.setRGB(Et/at,It/at,Dt/at);let P=Math.min(1,mt/at+.35);m.lerp(A,Math.max(0,ct-.35)*.85*P).lerp(E,Math.max(0,-ct-.1)*.8*P);let K=1+bc(k*3.1+2,Z*3.7,H*3.3)*.16+bc(k*.9,Z*1.3+1,H)*.14,G=1-Math.max(0,-ct)*.22;if(b.col.push(m.r*K*G,m.g*K*G,m.b*K*G),jt<0)b.part.push(0,0,0,0);else{let j=t[jt];b.part.push(...j.pivot,j.part+.98*(Vt/(Vt+mt)))}}let v=(T,I,R,D,N)=>{if(T<0||I<0||R<0||D<0)return;if(N)b.idx.push(T,R,I,I,R,D);else b.idx.push(T,I,R,I,D,R)};for(let T=1;T<y-1;T++)for(let I=1;I<x-1;I++)for(let R=1;R<g-1;R++){let D=p[f(R,I,T)]<0;if(D!==p[f(R+1,I,T)]<0)v(_[f(R,I-1,T-1)],_[f(R,I,T-1)],_[f(R,I-1,T)],_[f(R,I,T)],!D);if(D!==p[f(R,I+1,T)]<0)v(_[f(R-1,I,T-1)],_[f(R,I,T-1)],_[f(R-1,I,T)],_[f(R,I,T)],D);if(D!==p[f(R,I,T+1)]<0)v(_[f(R-1,I-1,T)],_[f(R,I-1,T)],_[f(R-1,I,T)],_[f(R,I,T)],!D)}return b}var Ks=(t,e)=>{let n=t.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*e,i.getY(r)*e,i.getZ(r)*e),s.setXYZW(r,s.getX(r)*e,s.getY(r)*e,s.getZ(r)*e,s.getW(r));return Object.assign(new Gt,{build:()=>n})},Te=(t)=>{t(1),t(-1)};function Nd(t,e){let n={part:3,pivot:[0,0,0]},i=new Gt().ball(t,"#4f8f3a",0,t*.62,0,{...n,top:"#a8dc5c",s:[1.1,.8,1],glow:.12}).ball(t*.62,"#3c7431",-t*.55,t*.34,0,{...n,top:"#7fbf48",s:[1.3,.7,1.1]}).cyl(t*1.05,t*1.35,.06,14,"#3c7431",-t*.1,.03,0);Te((s)=>{i.ball(t*.24,"#f4f7dc",t*.72,t*.95,s*t*.4,n).ball(t*.13,"#1b2412",t*.92,t*.97,s*t*.41,n)});for(let s=0;s<e;s++)i.ball(t*(.16+s%3*.05),"#c8f07a",Math.sin(s*2.4)*t*.6,t*(1.05+s%2*.16),Math.cos(s*2.4)*t*.5,{...n,glow:.35});return e?i.rod([-t*.2,t*1.2,t*.1],[-t*.45,t*1.85,t*.15],.02,.014,"#5d6d32",n).ball(t*.2,"#7c5a34",-t*.46,t*2,t*.15,{...n,s:[.6,1.3,.6]}):i}function Ab(){let t=[],n={part:3,pivot:[.36,.62,0]},i=(r,a,o,l,c={})=>t.push({a:r,b:a,r:[o,l],c:"#8ea3b8",...c});i([.3,.6,0],[0,.6,0],.21,.17),i([0,.6,0],[-.36,.6,0],.16,.15),i([.3,.68,0],[.5,.82,0],.17,.12,n),i([.5,.82,0],[.64,.82,0],.135,.1,n),i([.64,.79,0],[.86,.74,0],.075,.048,n),i([-.44,.64,0],[-.74,.46,0],.06,.1,{part:4,pivot:[-.44,.64,0]}),i([-.74,.46,0],[-.92,.4,0],.09,.02,{part:4,pivot:[-.44,.64,0],c:"#dfe9f2"}),Te((r)=>{for(let[a,o]of[[.27,r>0?1:2],[-.34,r>0?2:1]]){let l={part:o,pivot:[a,.55,0]};i([a,.52,r*.11],[a+(a<0?-.07:.02),.26,r*.12],.1,.048,l),i([a+(a<0?-.07:.02),.26,r*.12],[a+.03,.05,r*.12],.045,.042,l)}});let s=new Gt().skin(_c(t,{cell:.048,blend:.03,belly:"#e3edf5",back:"#5e7388",shag:.018}));Te((r)=>{s.cone(.06,.19,5,"#5e7388",.49,.99,r*.085,{...n,rot:[r*.2,0,.15],s:[.6,1,1]}).ball(.026,"#9ff0ff",.66,.87,r*.07,{...n,glow:1}).cone(.014,.06,4,"#ffffff",.82,.69,r*.035,{...n,rot:[3.14,0,0]})}),s.ball(.034,"#20262c",.9,.755,0,n);for(let r=0;r<5;r++)s.cone(.05,.2-r*.02,4,"#c9f0ff",.32-r*.14,.86-r*.03,0,{rot:[0,0,.5],glow:.3});return Ks(s,.92)}function Gd(t){let e=[],n={part:3,pivot:[.12,1.42,0]},i=(a)=>({part:a>0?7:8,pivot:[.02,1.34,a*.42]}),s=(a,o,l,c,h={})=>e.push({a,b:o,r:[l,c],c:t.skin,...h});s([-.04,.72,0],[.02,1,0],.32,.36,{wide:1.15}),s([.02,1.02,0],[.04,1.3,0],.37,.34,{wide:1.3}),s([-.1,1.38,0],[-.12,1.3,0],.26,.28,{wide:1.3}),s([.14,1.46,0],[.26,1.56,0],.19,.2,n),s([.3,1.47,0],[.42,1.43,0],.15,.12,{...n,wide:1.2}),Te((a)=>{let o=i(a),l={part:a>0?1:2,pivot:[0,.72,0]};s([.02,1.34,a*.42],[.1,.94,a*.56],.19,.13,o),s([.1,.94,a*.56],[.24,.6,a*.55],.135,.15,o),s([.25,.56,a*.55],[.3,.48,a*.54],.15,.12,o),s([0,.66,a*.2],[.03,.36,a*.24],.2,.14,l),s([.03,.36,a*.24],[.02,.1,a*.24],.13,.13,l),s([.02,.09,a*.24],[.17,.07,a*.25],.12,.08,l)});let r=new Gt().skin(_c(e,{cell:t.cell,blend:.05,belly:t.belly,back:t.back,shag:t.shag}));return Te((a)=>{r.ball(.036,t.eye,.43,1.6,a*.09,{...n,glow:1})}),t.extra(r,n,i),Ks(r,t.scale)}var Rb=()=>Gd({skin:"#6f93ad",back:"#8fb4c9",belly:"#c6dbe6",shag:.022,scale:.98,cell:.066,eye:"#ffe08a",extra(t,e,n){Te((i)=>{t.horn([.34,1.4,i*.15],[.35,1,i*.2],[-.2,.3,0],.24,.045,"#d9cfae","#fff8e0",e).horn([.18,1.72,i*.13],[-.1,.8,i*.9],[.5,.5,0],.34,.06,"#4d6475","#cfeeff",e);for(let[s,r,a,o]of[[-.16,1.62,.3,.14],[-.26,1.5,.12,.17],[-.02,1.58,.44,.1]])t.cone(o,o*3.2,5,"#b9ecff",s,r,i*a,{rot:[i*.5,0,.5],glow:.35})}),t.box(.05,.05,.3,"#3b5060",.45,1.67,0,e).rod([.28,.55,.54],[.95,.95,.5],.06,.13,"#6b4c33",n(1)).cone(.08,.2,5,"#cfeeff",.95,1.1,.5,{...n(1),glow:.3}).cone(.07,.18,5,"#cfeeff",.82,.78,.5,{...n(1),rot:[3.1,0,0],glow:.3})}}),Cb=()=>Gd({skin:"#77756f",back:"#8d8a80",belly:"#9a968a",shag:.03,scale:1.78,cell:.058,eye:"#7ff0c8",extra(t,e,n){t.cyl(.24,.22,.12,10,"#c9a23c",.22,1.77,0,{...e,glow:.12});for(let i=0;i<7;i++){let s=i/7*6.283;t.cone(.055,.26,4,"#e6c25a",.22+Math.cos(s)*.2,1.93,Math.sin(s)*.2,{...e,glow:.15})}Te((i)=>{t.brick(.5,.26,.46,"#8f8b80",-.02,1.52,i*.5,{rot:[i*.25,0,0],jitter:.1});for(let s of[-.16,.12])t.brick(.17,.17,.2,"#a5a092",s,1.72,i*.56,{rot:[i*.25,0,0]});t.box(.03,.34,.035,"#4fe0ac",.4,1.12,i*.14,{rot:[0,0,i*.1],glow:1.1}).brick(.26,.3,.3,"#6b6962",.22,.66,i*.56,{...n(i),rot:[.1,.2,-.3]}).ball(.13,"#4d6b3a",-.32,1.28,i*.26,{top:"#86a85a",s:[.7,1,1.2]})}),t.box(.03,.035,.34,"#4fe0ac",.415,1.04,0,{glow:1.1}).rod([.28,.5,.54],[1,1.1,.5],.05,.05,"#5a4632",n(1)).brick(.3,.3,.62,"#8f8b80",1.02,1.14,.5,{...n(1),rot:[0,0,.7],jitter:.12}).box(.32,.06,.64,"#c9a23c",1.02,1.14,.5,{...n(1),rot:[0,0,.7]});for(let i=0;i<6;i++)t.brick(.16,.34+i%2*.12,.13,"#5f4a5e",-.38,.72-i%2*.05,-.38+i*.152,{rot:[0,0,-.14]})}});function Vd(t,e,n,i,s,r){for(let a=0;a<e;a++)Te((o)=>{let l=(a/(e-1)-.5)*r,c=(a+(o>0?1:0))%2?1:2,h={part:c,pivot:[l,s,0]},u=(a/(e-1)-.5)*.35;t.rod([l,s,o*i*.3],[l+u*.5,s+.12,o*i*.66],.045,.035,n,h).rod([l+u*.5,s+.12,o*i*.66],[l+u,.01,o*i],.035,.012,n,h)})}function Ib(){let t=new Gt,e={part:3,pivot:[.3,.3,0]};return Vd(t,3,"#3d2a1c",.55,.24,.5),t.ball(.4,"#8a4a1e",-.1,.34,0,{top:"#e09a3c",s:[1.15,.78,.95]}).box(.86,.02,.03,"#3d2313",-.12,.655,0).ball(.26,"#5c3216",.34,.3,0,{...e,top:"#a8622a",s:[.8,.85,1.1]}).ball(.16,"#3d2313",.54,.25,0,{...e,s:[1,.8,1.15]}),Te((n)=>{t.horn([.62,.22,n*.1],[1,.2,n*.9],[.6,0,-n*2.4],.32,.04,"#2c1a0e","#c98a4a",e).ball(.04,"#ffdf6a",.62,.34,n*.11,{...e,glow:.8});for(let[i,s]of[[.08,.2],[-.2,.24],[-.38,.14]])t.ball(.065,"#4d2a12",i,.58-Math.abs(i+.1)*.25,n*s,{s:[1,.45,1]})}),t.horn([.5,.36,0],[.8,.9,0],[.3,.2,0],.34,.055,"#3d2313","#e0aa62",e)}function Pb(){let t=new Gt;Vd(t,4,"#7d4c22",.72,.3,.7);for(let a=0;a<4;a++)t.ball(.3-a*.03,"#b5783a",.24-a*.22,.34,0,{top:"#e9b668",s:[.75,.62,1.15-a*.08]});let s={part:3,pivot:[-.5,.36,0]},r=[-.55,.38,0];for(let a=0;a<6;a++){let o=2.5-a*.48,l=[r[0]+Math.cos(o)*.22,r[1]+Math.sin(o)*.22,0];t.rod(r,l,.1-a*.008,.085-a*.008,a%2?"#b5783a":"#7d4c22",s).ball(.1-a*.008,"#e9b668",...l,s),r=l}return t.cone(.07,.26,6,"#3b2210",r[0]+.12,r[1]-.07,0,{...s,rot:[0,0,-2.1]}).ball(.045,"#8be04a",r[0]+.22,r[1]-.14,0,{...s,glow:.9}),Te((a)=>{let o={part:a>0?7:8,pivot:[.35,.3,a*.25]};t.rod([.35,.32,a*.25],[.62,.34,a*.52],.07,.06,"#7d4c22",o).ball(.16,"#b5783a",.78,.34,a*.5,{...o,top:"#e9b668",s:[1.3,.7,.85]}).horn([.9,.35,a*.56],[1,0,a*.1],[0,0,-a*.9],.3,.06,"#7d4c22","#e9b668",o).horn([.9,.35,a*.44],[1,0,-a*.5],[0,0,a*.9],.24,.05,"#7d4c22","#e9b668",o).ball(.035,"#ff5a3c",.45,.5,a*.08,{glow:.9})}),t}function Lb(){let t=new Gt,e={part:3,pivot:[.05,.72,0]};Te((s)=>{let r={part:s>0?1:2,pivot:[0,.42,s*.1]},a={part:s>0?7:8,pivot:[0,.72,s*.18]};t.rod([0,.44,s*.09],[.05,.2,s*.15],.07,.05,"#4b3a2c",r).rod([.05,.2,s*.15],[.02,0,s*.14],.05,.065,"#4b3a2c",r).rod([0,.72,s*.17],[.1,.5,s*.34],.055,.045,"#4b3a2c",a).rod([.1,.5,s*.34],[.32,.42,s*.32],.045,.03,"#4b3a2c",a);for(let o of[-1,0,1])t.cone(.022,.16,4,"#d9c79a",.38,.41+o*.03,s*.32+o*.045,{...a,rot:[0,0,-1.57]});t.ball(.04,"#ff7a3c",.17,.9,s*.07,{...e,glow:1})}),t.cyl(.17,.12,.42,7,"#4b3a2c",0,.6,0,{jitter:.2,top:"#6e5840"}).rock(.18,"#4b3a2c",.02,.88,0,{...e,top:"#7a6448",jitter:.2});for(let s=0;s<9;s++){let r=s*2.4;t.cone(.03,.24,4,"#d9c79a",Math.cos(r)*.13-.05,.5+s%4*.12,Math.sin(r)*.13*1.3,{rot:[Math.sin(r)*1.2,0,-Math.cos(r)*1.2]})}for(let[s,r,a,o]of[[-.04,1.05,0,.15],[-.12,.98,.12,.11],[-.12,.98,-.12,.11]])t.rock(o,"#5f7a2c",s,r,a,{...e,top:"#a3c04e",jitter:.2});return t.ball(.05,"#d8345a",.06,1.15,.08,e)}function Db(){let t=new Gt;return t.ball(.17,"#2f3038",0,0,0,{top:"#565a6b",s:[1.6,.85,.9]}).ball(.12,"#2f3038",.3,.09,0,{top:"#565a6b"}).cone(.055,.2,5,"#e0a23c",.48,.07,0,{rot:[0,0,-1.65]}).box(.34,.03,.22,"#2f3038",-.36,.02,0),Te((i)=>{let s={part:i>0?5:6,pivot:[0,.05,i*.1]};t.box(.32,.03,.36,"#2f3038",0,.06,i*.28,s).box(.25,.028,.26,"#565a6b",-.03,.06,i*.56,s);for(let r=0;r<3;r++)t.box(.07,.022,.26,"#2f3038",.05-r*.09,.06,i*(.76-r*.03),{...s,rot:[0,i*(.1+r*.16),0]});t.ball(.028,"#ff6a3c",.38,.13,i*.07,{glow:1})}),t}function Nb(){let t=(n,i,s)=>({top:i,glow:s,part:3,pivot:[0,0,0]}),e=new Gt;e.cone(.34,.8,9,"#3d7f8c",-.06,.02,0,{top:"#c9fff2",glow:.35,rot:[0,0,-.16]}).ball(.24,"#8fe3da",.04,.4,0,{top:"#eafff9",glow:.35}).ball(.16,"#12303a",.15,.38,0,{s:[.9,1.05,.95]});for(let n=0;n<5;n++)e.cone(.09,.4,5,"#2f6b78",-.12-n%2*.1,-.4,-.24+n*.12,{top:"#7fd6cf",glow:.25,rot:[3.14,0,.35]});return Te((n)=>{e.ball(.036,"#f4ffb0",.28,.42,n*.065,{glow:1.2});let i={part:n>0?7:8,pivot:[0,.16,n*.2]};e.rod([0,.16,n*.2],[.34,.1,n*.3],.09,.05,"#7fd6cf",{...i,glow:.3}).ball(.065,"#dffff6",.38,.1,n*.3,{...i,glow:.4})}),e}var Wd={slime:()=>Nd(.42,5),blob:()=>Nd(.25,0),wolf:Ab,troll:Rb,beetle:Ib,scorpion:Pb,thorn:Lb,raven:Db,ghost:Nb,king:Cb},pn="#a7a395",ni="#87847a",Pa="#5d5c5e",Ud="#6e7686",ls="#7d5a3a",Vn="#5a3f29",Li="#a37c50",Ye="#59626e",Qe="#e9bd4a",Ee={part:20,pivot:[0,0,0]},Di=(t)=>t<2?[pn,ni]:t<4?["#98a0aa","#757e8a"]:["#6b7180","#525866"];function Ub(t){let e=new Gt,[n,i]=t===1?[pn,ni]:Di(t),s=.72+t*.13;if(t===0){for(let[r,a,o,l,c,h]of[[-.24,.14,-.22,.5,.48,.1],[.26,.15,-.22,.48,.5,-.06],[-.25,.13,.26,.46,.46,-.12],[.24,.14,.26,.5,.46,.08],[0,.4,-.2,.62,.42,.2],[.02,.4,.24,.6,.42,-.14],[-.12,.63,.02,.46,.5,.3],[.28,.61,0,.3,.36,.1]])e.brick(l,.25,c,(r+o)*10%2>0?n:i,r,a,o,{rot:[0,h,0],jitter:.12});return e.ball(.12,"#5f7a3a",-.3,.76,.08,{top:"#9ab860",s:[1.2,.5,1]})}for(let r=0;r<4;r++){let a=(r+.5)*(s/4);for(let[o,l,c,h]of r%2?[[-.25,0,.485,.97],[.25,0,.485,.97]]:[[0,-.25,.97,.485],[0,.25,.97,.485]])e.brick(c,s/4-.014,h,(r+o*4)%2?n:i,o,a,l,{jitter:.12},.035)}e.brick(1.02,.09,1.02,i,0,s+.02,0,{},.03);for(let[r,a]of[[-.34,-.34],[.34,-.34],[-.34,.34],[.34,.34]])e.brick(.28,.24,.28,n,r,s+.18,a,{},.035);if(t>=2)Te((r)=>{e.brick(.16,s*.8,.1,i,0,s*.4,r*.52).brick(.1,s*.8,.16,i,r*.52,s*.4,0)});if(t>=3)for(let r of[s*.3,s*.78])e.box(1.015,.08,1.015,t>3?Qe:Ye,0,r,0,{glow:t>3?.14:0});if(t>3)for(let[r,a]of[[-.34,-.34],[.34,-.34],[-.34,.34],[.34,.34]])e.ball(.06,"#7ff0d8",r,s+.37,a,{glow:1,s:[1,1.5,1]});return e}function Js(t,e,n,i=.4){let s=n+e*.11,[r,a]=Di(e);t.cyl(i+.08,i+.13,.16,8,a,0,.08,0,{rot:[0,.39,0]}).cyl(i-.03,i+.05,s,8,r,0,s/2,0,{jitter:.16,rot:[0,.39,0]}).cyl(i+.02,i+.02,.1,8,"#ffffff",0,s*.72,0,{team:1,rot:[0,.39,0]});for(let o=0;o<4;o++){let l=o*1.571;if(t.box(.04,.2,.1,"#26242a",Math.cos(l)*i,s*.42,Math.sin(l)*i,{rot:[0,-l,0]}).cone(.06,.1,4,"#26242a",Math.cos(l)*i*.98,s*.42+.14,Math.sin(l)*i*.98),e>1){let c=l+.785;t.rod([Math.cos(c)*(i+.16),0,Math.sin(c)*(i+.16)],[Math.cos(c)*i*.9,s*.6,Math.sin(c)*i*.9],.07,.045,a)}}if(e>2)t.cyl(i+.03,i+.03,.05,8,e>3?Qe:Ye,0,s*.62,0,{rot:[0,.39,0],glow:e>3?.15:0});return t.cyl(i+.11,i+.02,.12,8,a,0,s+.03,0,{rot:[0,.39,0]}),s+.09}var yc=(t,e,n,i=.43)=>{for(let s=0;s<8;s++){let r=s*.785;t.brick(.15,.17,.15,n,Math.cos(r)*i,e+.07,Math.sin(r)*i,{rot:[0,-r,0]},.02)}},Fb={wall:Ub,fire(t){let e=new Gt;e.cyl(.98,1.05,.14,12,ni,0,.07,0,{jitter:.1}).cyl(.76,.84,.14,12,pn,0,.2,0,{jitter:.1}).cyl(.44,.34,.34,10,Pa,0,.42,0).cyl(.48,.48,.08,10,t?Qe:Ye,0,.58,0,{glow:t?.15:0});let n=4+t*2;for(let i=0;i<n;i++){let s=i/n*6.283+.39,r=Math.cos(s)*.84,a=Math.sin(s)*.84;e.brick(.18,.5+t*.18,.18,pn,r,.36+t*.09,a,{rot:[0,-s,0]}).cone(.12,.2,4,"#ffffff",r,.72+t*.18,a,{team:1,rot:[0,.785-s,0]})}for(let[i,s,r,a]of[[0,0,.75,"#ff7a1e"],[.13,.08,.5,"#ffae2e"],[-.14,.05,.55,"#ff9326"],[.02,-.13,.5,"#ffae2e"],[0,.02,.42,"#ffe27a"]])e.cone(.15+t*.03,r*(1+t*.25),6,a,i,.56+r*(1+t*.25)/2,s,{glow:1.3,part:24,pivot:[0,.56,0]});return e},bow(t){let e=new Gt,n=Js(e,t,.86),i=1+t*.06;return yc(e,n,Di(t)[0]),e.rod([0,n,0],[0,n+.26,0],.06,.05,Ye,Ee).brick(.6*i,.08,.11,Li,.06,n+.31,0,Ee),Te((s)=>{e.rod([.3*i,n+.32,0],[.2,n+.34,s*.26*i],.035,.028,t>2?Qe:ls,Ee).rod([.2,n+.34,s*.25*i],[.02,n+.33,s*.38*i],.028,.016,t>2?Qe:ls,Ee).rod([.02,n+.33,s*.37*i],[-.2,n+.34,0],.009,.009,"#eee6d0",Ee)}),e.rod([-.2,n+.38,0],[.42*i,n+.38,0],.015,.015,Li,Ee).cone(.035,.11,5,"#e6edf3",.46*i,n+.38,0,{...Ee,rot:[0,0,-1.57]})},mortar(t){let e=new Gt,n=Js(e,t,.5,.43),i=1+t*.08,s=.3*i,r=.44*i;yc(e,n,Di(t)[0],.46),Te((a)=>{e.brick(.3,.26,.08,Vn,0,n+.14,a*.22,Ee)}),e.ball(.2*i,Pa,-.04,n+.18,0,Ee).rod([-.04,n+.16,0],[s,n+r,0],.18*i,.21*i,"#4a4f5a",Ee,12).rod([s-.05,n+r-.06,0],[s+.02,n+r+.03,0],.235*i,.235*i,t>2?Qe:Ye,Ee,12).rod([s+.01,n+r+.02,0],[s+.03,n+r+.045,0],.15*i,.15*i,"#15151a",Ee,10);for(let a=0;a<3;a++)e.ball(.09,"#2c2f36",-.33,n+.06+(a>1?.13:0),(a-.5)*.18-(a>1?.18:0));return e},frost(t){let e=new Gt,n=Js(e,t,.52),i={part:23,pivot:[0,0,0],glow:.55},s=1+t*.18;for(let r=0;r<4;r++){let a=r*1.571+.785;e.horn([Math.cos(a)*.4,n,Math.sin(a)*.4],[Math.cos(a)*.3,1,Math.sin(a)*.3],[-Math.cos(a)*1.2,0,-Math.sin(a)*1.2],.42*s,.07,Di(t)[1],"#c8f0ff")}e.cone(.17*s,.42*s,6,"#6fd0ff",0,n+.5*s,0,{...i,top:"#f2fdff"}).cone(.17*s,.26*s,6,"#4fb4ee",0,n+.16*s,0,{...i,rot:[3.1416,0,0]});for(let r=0;r<=t+1;r++){let a=r/(t+2)*6.283;e.add(new Gt().cone(.045,.16,5,"#a8e6ff",0,0,0).build(),"#a8e6ff",Math.cos(a)*.34,n+.34,Math.sin(a)*.34,i)}return e},rune(t){let e=new Gt,[i,s]=Di(t),r=1.15+t*.16;e.cyl(.46,.52,.16,8,s,0,.08,0,{rot:[0,.39,0],jitter:.1}).cyl(.42,.42,.06,8,"#ffffff",0,.19,0,{team:1,rot:[0,.39,0]}).cyl(.17,.3,r,5,i,0,.18+r/2,0,{jitter:.2,rot:[0,.3,.02]});for(let o=0;o<5;o++){let l=o*1.2566+.93,c=.42+o%3*.28;for(let[h,u]of[[.08,.6],[-.08,-.6]])e.box(.03,.2,.045,"#9a7bff",Math.cos(l)*(.3-c*.085),c+h,Math.sin(l)*(.3-c*.085),{rot:[u,-l,0],glow:1.3})}let a={part:23,pivot:[0,0,0]};e.rock(.13+t*.025,"#c9b8ff",0,r+.42,0,{...a,glow:1});for(let o=0;o<2+t;o++){let l=o/(2+t)*6.283;e.rock(.075,s,Math.cos(l)*.32,r+.3,Math.sin(l)*.32,{...a,jitter:.2})}return t>2?e.cyl(.22,.22,.05,8,Qe,0,r+.13,0,{glow:.2}):e},kettle(t){let e=new Gt,n=Js(e,t,.34,.42),i=1+t*.1;for(let r=0;r<3;r++){let a=r*2.094+.5;e.rod([Math.cos(a)*.42,n,Math.sin(a)*.42],[0,n+1.02*i,0],.035,.03,Vn)}e.ball(.06,Ye,0,n+1.02*i,0).rod([0,n+1*i,0],[0,n+.5*i,0],.012,.012,Ye).ball(.3*i,"#3a3d45",0,n+.34*i,0,{s:[1,.82,1]}).cyl(.29*i,.29*i,.07,12,t>1?Qe:Ye,0,n+.5*i,0).cyl(.24*i,.24*i,.04,12,"#8be04a",0,n+.535*i,0,{glow:.9});for(let r=0;r<4+t;r++)e.ball(.05+r%2*.025,"#c9ff8a",Math.cos(r*2.4)*.14*i,n+(.58+r%3*.1)*i,Math.sin(r*2.4)*.14*i,{glow:.9,part:24,pivot:[0,n+.5*i,0]});return e},bolt(t){let e=new Gt,n=Js(e,t,1.06),i=1+t*.09;return yc(e,n,Di(t)[0]),e.cyl(.14,.18,.22,8,Ye,0,n+.11,0,Ee).brick(1*i,.12,.2,Vn,.05,n+.28,0,Ee).brick(.16,.2,.34,Ye,.36*i,n+.3,0,Ee),Te((s)=>{e.rod([.36*i,n+.34,s*.1],[.14,n+.38,s*.62*i],.06,.03,t>2?Qe:Ye,Ee).rod([.14,n+.38,s*.61*i],[-.36,n+.38,0],.013,.013,"#eee6d0",Ee)}),e.rod([-.36,n+.4,0],[.64*i,n+.4,0],.03,.03,Li,Ee).cone(.07,.24,6,t>1?"#9ff0e0":"#e6edf3",.74*i,n+.4,0,{...Ee,rot:[0,0,-1.57],glow:t>1?.5:0}).cyl(.13,.13,.05,10,Li,-.36,n+.28,.14,{...Ee,rot:[1.57,0,0]})},shop(){let t=new Gt;t.brick(1.84,.14,1.76,ni,0,.07,0).brick(1.5,.78,1.3,"#b3aa96",-.05,.5,0,{jitter:.1}).roof(1.72,1.66,.86,"#f0ece6",-.05,.88,0,{team:.85});for(let[e,n]of[[-.82,-.68],[.72,-.68],[-.82,.68],[.72,.68]])t.brick(.2,.98,.2,pn,e,.5,n).cone(.14,.26,4,Ud,e,1.1,n,{rot:[0,.785,0]});return Te((e)=>{t.box(.05,.3,.2,"#ffd27a",.72,.56,e*.42,{glow:.6}).cone(.14,.16,4,"#ffd27a",.715,.78,e*.42,{glow:.6,s:[.2,1,1],rot:[0,.785,0]})}),t.box(.06,.56,.34,Vn,.72,.42,0).cyl(.2,.2,.05,14,Qe,.82,1.2,0,{rot:[0,0,1.571],glow:.15}).brick(.28,1.2,.28,ni,-.52,1.25,-.34).ball(.1,"#8a7bff",-.52,1.88,-.34,{glow:1,part:24,pivot:[-.52,1.84,-.34]}),t.brick(.3,.2,.18,Ye,.5,.4,.98).brick(.2,.3,.14,Vn,.5,.15,.98)},mine:(t)=>Ed(t,"#7f7d78","#efe9dc"),saw(t){let e=new Gt,n=[-.25,.55,-.1];e.brick(1.86,.12,1.86,ni,0,.06,0,{jitter:.08});for(let[i,s]of[[-.78,-.76],[.14,-.76],[-.78,.56],[.14,.56]])e.brick(.18,.95,.18,pn,i,.55,s);e.roof(1.24,1.66,.62,"#efe9dc",-.32,1,-.1,{team:.8}).brick(1,.34,.46,ls,-.3,.32,-.1).cyl(.36+t*.05,.36+t*.05,.03,18,"#dfe6ec",...n,{rot:[1.571,0,0],part:22,pivot:n});for(let i=0;i<12;i++){let s=i/12*6.283,r=.38+t*.05;e.box(.08,.08,.03,"#aab6c0",n[0]+Math.cos(s)*r,n[1]+Math.sin(s)*r,n[2],{rot:[0,0,s+.6],part:22,pivot:n})}for(let i=0;i<3+t*2;i++)e.cyl(.11,.11,.85,8,i%2?Li:ls,.54+i%3*.18+(i>2?.08:0),.22+Math.floor(i/3)*.19,.42,{rot:[1.571,0,0]});return e},quarry(t){let e=new Gt;e.brick(1.86,.12,1.86,ni,0,.06,0,{jitter:.08});let n=[-.3,1.42,-.3],i={part:21,pivot:n};e.rod([-.3,.1,-.3],[-.3,1.5,-.3],.1,.07,Vn).rod([-.75,1.3,-.3],[.62,1.52,-.3],.05,.045,ls,i).rod([.58,1.5,-.3],[.58,.92,-.3],.012,.012,"#eee6d0",i).brick(.3,.26,.3,pn,.58,.8,-.3,i).brick(.26,.24,.26,Ye,-.68,1.22,-.3,i);let s=3+t*2;for(let r=0;r<s;r++)e.brick(.36,.24,.3,r%2?pn:"#bbb6a6",.3+r%2*.4,.24+Math.floor(r/4)*.25,.35+Math.floor(r/2)%2*.36,{rot:[0,r*.13,0],jitter:.1});e.roof(.8,.9,.36,"#efe9dc",-.42,.62,.5,{team:.8});for(let[r,a]of[[-.74,.14],[-.1,.14],[-.74,.84],[-.1,.84]])e.rod([r,.1,a],[r,.64,a],.04,.04,Vn);return e.brick(.4,.3,.34,pn,-.42,.27,.5)},hut(t){let e=new Gt;e.cyl(.74,.84,.7,10,"#b8ae98",0,.35,0,{jitter:.12}).cyl(.78,.78,.08,10,"#ffffff",0,.62,0,{team:1}).cone(1,1.05,10,Ud,0,1.2,0,{top:"#a4aec0",jitter:.14}).box(.07,.5,.36,Vn,.78,.3,0).ball(.07,Qe,0,1.76,0,{glow:.2});for(let n=0;n<=t;n++)e.brick(.28,.2,.22,n%2?pn:"#c2bcaa",-.5+n*.3,.1,.9,{rot:[0,n*.4,0]});return e.rod([.88,0,.42],[.88,.95,.42],.03,.03,Vn).rod([.9,.72,.42],[.9,1.02,.6],.025,.025,Li).brick(.1,.1,.24,Ye,.9,1.03,.6,{rot:[-.55,0,0]})}},Xd=(t,e)=>Fb[t](e),qd={chest:()=>{let t=new Gt().brick(.62,.3,.44,ls,0,.16,0).cyl(.22,.22,.62,10,Li,0,.3,0,{rot:[0,0,1.571]});for(let e of[-.24,0,.24])t.box(.06,.34,.46,Qe,e,.17,0,{glow:.15}).cyl(.23,.23,.06,10,Qe,e,.3,0,{rot:[0,0,1.571],glow:.15});return t.brick(.12,.14,.05,"#fff0b0",0,.28,.24,{glow:.5})},hearth:()=>{let t=new Gt().cyl(.98,1.05,.1,12,ni,0,.05,0,{jitter:.14});for(let e=0;e<9;e++){let n=e/9*6.283;t.brick(.3,.2,.24,pn,Math.cos(n)*.72,.17,Math.sin(n)*.72,{rot:[0,-n,.1*(e%3)],jitter:.1})}return t.cyl(.55,.55,.05,10,"#3a3532",0,.12,0).rod([-.3,.2,-.1],[.3,.2,.15],.06,.05,"#2e241d").rod([-.2,.22,.25],[.15,.22,-.3],.055,.05,"#392c22")},gate:()=>{let t=new Gt;return Te((e)=>{t.brick(.6,2.4,.6,Pa,0,1.2,e*1.35,{jitter:.14}).brick(.74,.3,.74,"#494a50",0,.15,e*1.35).horn([0,2.3,e*1.35],[0,1,-e*.5],[0,-.2,-e*1.6],1.5,.3,Pa,"#2f2f38")}),t.cyl(1.1,1.1,.08,16,"#c43bff",0,1.15,0,{rot:[0,0,1.571],glow:.9,top:"#4a1a7a"})}},Fd=(t)=>{let e=wa(1.45+t*.15,[[0,.95,0,.5],[.34,.82,.14,.36],[-.32,.84,-.1,.38]],"#3f5f3a","#7f9a55","#4d4234",.7);for(let n=0;n<11;n++){let i=n/11*6.283,s=.5+n%3*.08;e.rod([Math.cos(i)*s,1.3,Math.sin(i)*s],[Math.cos(i)*(s+.1),.55+n%3*.14,Math.sin(i)*(s+.1)],.055,.015,n%2?"#5c7a46":"#6f8c4e")}return e},Od=(t,e=1.3)=>{let n=new Gt().rod([0,0,0],[.08,e*.6,0],.11,.07,t);for(let[i,s,r]of[[.45,1,.1],[-.35,1.05,.2],[.05,1.15,-.38],[-.15,.85,-.3]])n.rod([.07,e*.52,0],[i,e*s,r],.045,.012,t).rod([i*.6,e*s*.78,r*.6],[i*.9,e*(s+.16),r*.3],.02,.006,t);return n},Bd=(t)=>{let e=new Gt;e.cyl(.15,.17,1.2+t*.2,9,"#4d7a42",0,.6+t*.1,0,{top:"#8db05a"}).ball(.15,"#8db05a",0,1.2+t*.2,0);for(let[s,r]of t?[[1,.6],[-1,.8]]:[[1,.7]])e.rod([0,r,0],[s*.34,r+.06,0],.09,.09,"#4d7a42",{},8).rod([s*.34,r,0],[s*.34,r+.42,0],.095,.085,"#4d7a42",{top:"#8db05a"},8).ball(.085,"#8db05a",s*.34,r+.42,0);return e.ball(.06,"#ff7a8c",.05,1.34+t*.2,.03)},kd=(t)=>{let e=new Gt;for(let i=0;i<5;i++){let s=i*1.257+t,r=.3+i%2*.12;e.horn([Math.cos(s)*r,0,Math.sin(s)*r],[Math.cos(s)*.5,1,Math.sin(s)*.5],[-Math.cos(s+.6)*2,.1,-Math.sin(s+.6)*2],1.5+i%3*.2,.09,"#43302c","#7a4f4a");for(let a=1;a<4;a++)e.cone(.03,.16,4,"#c9a98a",Math.cos(s)*(r+.1),a*.3,Math.sin(s)*(r+.1),{rot:[Math.sin(s)*1.3,0,-Math.cos(s)*1.3]})}for(let[i,s,r,a]of[[.1,1.05,.1,.34],[-.25,.8,-.15,.28],[.2,.7,-.25,.26]])e.rock(a,"#3c4a2c",i,s,r,{top:"#6f8040",jitter:.2,s:[1,.75,1]});return e.ball(.06,"#c42a4a",.25,1.1,.3).ball(.055,"#c42a4a",-.3,.95,.1)},zd=()=>{let t=new Gt;for(let[e,n,i]of[[0,0,.26],[.14,.08,.17],[-.1,.1,.14]])t.cyl(.025,.035,i,5,"#e6dcc4",e,i/2,n).ball(.09,"#7f4fa8",e,i,n,{top:"#c38ae6",s:[1,.6,1],glow:.25});return t},Ob=()=>Gn("#4f6238","#93a558",6,.4).rod([.03,0,0],[.06,.52,.02],.01,.008,"#6d7a3c").cyl(.028,.028,.14,6,"#6b4426",.06,.54,.02),Bb=()=>new Gt().ball(.11,"#e9dfc8",0,.08,0,{s:[1.2,.9,1]}).ball(.03,"#2a2320",.1,.1,.05).ball(.03,"#2a2320",.1,.1,-.05).rod([-.25,.03,.2],[.05,.04,.28],.02,.02,"#e9dfc8"),kb=(t)=>{let e=new Gt,n=[1.25,1.05,.8,1.35][t];for(let s=0;s<4;s++){if(t===2&&s===3)break;let r=(s+.5)*(n/4);for(let[a,o,l,c]of s%2?[[-.25,0,.5,1],[.25,0,.5,1]]:[[0,-.25,1,.5],[0,.25,1,.5]]){if(s===3&&t===1&&a+o>0)continue;e.brick(l,n/4-.01,c,(s+a*4+o*4)%2?"#8f8b82":"#7a776f",a,r,o,{jitter:.16},.03)}}if(t===0)for(let[s,r]of[[-.3,-.3],[.3,.3],[-.3,.3]])e.brick(.32,.26,.32,"#98948a",s,n+.12,r,{jitter:.1},.04);if(t===2)e.brick(.4,.2,.3,"#98948a",-.2,n*.84,.2,{rot:[0,.5,.15]});if(t===3)Te((s)=>{e.box(.3,.5,.06,"#23222a",0,n*.5,s*.5).box(.06,.5,.3,"#23222a",s*.5,n*.5,0)});return e.ball(.2,"#4d6b3a",.24,n*(t===2?.74:.99),-.22,{top:"#86a85a",s:[1.3,.32,1.1]}).ball(.16,"#4d6b3a",-.48,n*.5,.2,{top:"#7c9c50",s:[.25,1.5,1]}).ball(.13,"#4d6b3a",.2,n*.36,.49,{top:"#7c9c50",s:[1.2,1.5,.25]})},zb=()=>{let t=new Gt().brick(.66,.16,.66,"#8f8b82",0,.08,0).cyl(.23,.26,1.5,10,"#b5b0a2",0,.9,0,{jitter:.1});for(let e of[.55,1.05])t.cyl(.255,.255,.03,10,"#8f8b82",0,e,0);return t.brick(.6,.16,.6,"#a19c8e",.02,1.7,0,{rot:[.05,.1,.06]}).ball(.16,"#4d6b3a",.1,1.8,.05,{top:"#86a85a",s:[1.3,.4,1.2]})},Hd=()=>{let t=new Gt;for(let[e,n,i,s,r]of[[-.18,.13,-.15,.4,.4],[.2,.12,.08,.36,-.3],[-.08,.11,.26,.32,.9],[.04,.32,-.02,.32,1.3],[.3,.09,-.28,.24,.2]])t.brick(s,s*.62,s*.72,n>.3?"#b3ae9f":"#99958a",e,n,i,{rot:[r*.2,r,r*.25],jitter:.16});return t.cyl(.13,.13,.36,8,"#b5b0a2",-.28,.13,.1,{rot:[1.571,0,.7]})},$d=(t)=>{let e=t==="hochland",n=t==="flut";return{sky:n?"#a9bdc6":e?"#c9cfe0":"#bccbc9",haze:[16,58],sun:e?"#fff0d8":"#ffe9c8",sunPower:2.7,air:"#cfdcff",earth:"#6f6a58",airPower:1.55,water:n?"#3f7f86":"#3a7780",soil:[["#5f6f3a","#7f8a4a"],["#eef3f8","#ffffff"],["#d9b06c","#e8c888"],["#54602f","#6f7238"],["#8f9866","#a8ab78"]],rock:["#5f6156","#8b97a6","#b07f50","#5a5348","#77756c"],mud:"#413c26",road:"#a39a84",hill:[["#748048","#8d9656"],["#c6d3e0","#e3ecf4"],["#c4945a","#d6ac70"],["#656a3a","#7f8046"],["#9ea676","#b2b584"]],bed:"#6b6a4a",trees:[[()=>Fd(0),()=>Fd(1),()=>Od("#5b5142")],[()=>Ea(1.7,"#2f5d55","#4f8272","#f4fafd"),()=>Ea(2.1,"#2b544f","#48786b","#f4fafd"),()=>Ea(1.3,"#34655a","#568a78","#eef6fb")],[()=>Bd(0),()=>Bd(1),()=>Od("#a98a62",1)],[()=>kd(0),()=>kd(1.4),()=>wa(1.5,[[0,1,0,.5],[.3,.8,.2,.36],[-.3,.84,-.1,.38]],"#2f4426","#61762f","#3d2d26",.85)],[()=>wa(1.4,[[0,1,0,.48],[.28,.82,.1,.34]],"#55793a","#a3bd5c")]],rocks:[0,1,2].map((i)=>()=>Ta("#63656b","#a2a4a6",i)),wall:[1,0,3,2].map((i)=>()=>kb(i)),prop:zb,rubble:Hd,vein:()=>cc("#7f7d78"),decor:[[Ob,()=>Gn("#4f6238","#93a558"),zd,()=>Gn("#5f7040","#a5b262",7,.3)],[()=>Gn("#8fa5b0","#eef6fb",4,.16),()=>Ta("#9fb0c0","#f4fafd",1)].map((i,s)=>s?()=>Ks(i(),.3):i),[()=>Gn("#a08a4a","#e0cc88",4,.2),Bb,()=>Ks(Ta("#b58452","#e8c088",2),.3)],[()=>Gn("#4a5a2a","#8a9a44",6,.28),zd,()=>Gn("#5a3a34","#9a5a4a",5,.3)],[()=>Gn("#6f8a44","#b9c878"),()=>Ks(Hd(),.6)]],decorChance:[.36,.1,.13,.36,.16]}};var Qd=["#6f7d42","#dfe7ee","#d9b272","#5b6634","#a3a886"],js=Ia.builds.findIndex((t)=>t.id==="fire"),mn=(t,e,n)=>{let i=Ia.builds.findIndex((s)=>s.id===n);return Object.values(t.b).filter((s)=>s[0]===i&&s[5]===e.you)},Yd=(t)=>t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`:`${t} s`,cs=(t,e,n)=>{let i=e.land.spots[n],s=t.b[e.taken[Math.floor(i.y)*e.land.w+Math.floor(i.x)]];return s?.[0]===js?s:void 0};function Zd(t,e,n,i){let s=-1,r=xc;return e.land.spots.forEach((a,o)=>{if(!cs(t,e,o)?.[7])return;let l=Math.hypot(a.x-n,a.y-i);if(l<r)r=l,s=o}),s}var Jd=(t,e)=>e.land.spots.some((n,i)=>{let s=cs(t,e,i);return n.kind===Cd&&s?.[5]===e.you&&s[7]}),Kd=(t)=>t.map((e,n)=>(n===0?"":n===t.length-1?" und ":", ")+Id[e]).join(""),Mc=!1,vc=new Lt("#ffffff"),Hb={defs:Ia,hat:"kapuze",theme:$d,build:Xd,mobs:Wd,more:qd,map:Qd,lies:!0,fly:{bow:["arrow",.35,1],mortar:["boulder",2.4,1],frost:["frost",.5,1],rune:null,kettle:["poison",1.5,1],bolt:["spear",.15,1]},info:(t)=>({title:t.final?"Der Steinkönig ist da":t.wave?`Welle ${t.wave} von ${t.waves}`:"Noch ist es still",text:t.final?`noch ${Yd(t.next)} durchhalten`:`in ${Yd(t.next)} aus ${t.from.length===4?"allen Landen":Kd(t.from)}`}),lab:(t,e)=>mn(t,e,"shop").some((n)=>n[7])||Jd(t,e),study:(t,e)=>Jd(t,e)?"Im Archiv bekommst du die Hälfte der Kosten zurück.":"",tip(t,e){if(!mn(t,e,"fire").length)return"Such dir eine Ruine aus. Jede hat einen Vorteil. Dort Bauen, dann Herdfeuer: Das erste ist umsonst.";if(!mn(t,e,"fire").some((n)=>n[7]))return"Bleib beim Herdfeuer, bis es brennt.";if(!mn(t,e,"mine").length)return"Setz eine Goldmine auf die Ader in deiner Ruine.";if(!mn(t,e,"bow").length)return"Ein Bogenturm neben ein Tor: Dort müssen die Gegner durch.";if(mn(t,e,"wall").length<2)return"Mauer Lücken zu. Lass einen Weg offen, dann laufen sie dort an deinen Türmen vorbei.";if(!mn(t,e,"quarry").length&&t.r[e.you][2]<40)return"Stein wird knapp. Ein Steinmetz trägt Schutthaufen ab, oder tipp selbst auf einen.";if(t.wave>=2&&mn(t,e,"bow").every((n)=>n[3]===0))return"Tipp auf einen Turm und bau ihn aus.";if(t.wave>=4&&!mn(t,e,"shop").length)return"Die Werkstatt schaltet die Balliste und die Forschung frei.";if(t.wave>=5&&mn(t,e,"fire").length<2&&e.land.spots.some((n,i)=>!cs(t,e,i)))return"Genug Vorräte? Erobere mit einem zweiten Herdfeuer eine weitere Ruine.";return""},may:(t,e,n,i,s)=>n===js||Zd(t,e,i+.5,s+.5)>=0,cost(t,e,n,i,s,r){if(n===js&&i===0&&!Mc)return 0;let a=Zd(t,e,s,r);return a>=0&&e.land.spots[a].kind===Rd?.8:1},note(t,e,n){let i=t.b[n];if(i[0]!==js)return"";let s=e.land.spots.findIndex((a)=>Math.floor(a.x)===i[1]+1&&Math.floor(a.y)===i[2]+1),r=os[e.land.spots[s]?.kind];return!r?"":r.id==="archiv"&&i[5]===e.you?"lab":`${r.name}: ${r.perk}`},grab:(t,e)=>t.down[e.you]?{text:`Gleich wieder auf den Beinen: ${t.down[e.you]} s`,done:1-t.down[e.you]/10,c:""}:null,marks:(t,e)=>t.from.map((n)=>({x:e.land.doors[n][0],y:e.land.doors[n][1],c:"#ff6ae0"})),props(t,e){e.land.spots.forEach((n,i)=>{if(cs(t,e,i))return;let s=e.stage.height(n.x,n.y);if(e.stage.at("hearth").add(n.x,s,n.y,0,1,vc),t.chest[i])e.stage.at("chest").add(n.x,s+.12,n.y,i*1.3,1,vc)});for(let[n,i]of e.land.doors)e.stage.at("gate").add(n+.5,0,i+.5,-Math.atan2(e.land.h/2-i,e.land.w/2-n),1,vc)},overlay(t,e,n){let i=t.h[e.you],s=e.you>=0&&!mn(t,e,"fire").length;if(e.land.spots.forEach((r,a)=>{let o=os[r.kind],l=cs(t,e,a),c=i?Math.hypot(r.x-i[0],r.y-i[1]):0;if(l?.[7]&&e.placing>=0&&e.placing!==js&&c<24)e.ring(n,r.x,r.y,xc,"rgba(255,190,90,.85)","",3,[12,8]);if(l)return;let h=e.at(r.x,r.y,1.1);if(h.on&&(e.you<0||c<14))Gb(n,h.x,h.y,o.name,o.perk,e.you<0?1.15:1)}),s&&e.placing<0){let r=e.land.spots.map((a,o)=>({p:a,n:o,d:Math.hypot(a.x-i[0],a.y-i[1])})).filter((a)=>!cs(t,e,a.n)).sort((a,o)=>a.d-o.d);for(let a of r.slice(0,3))if(a.d>9)e.guide(n,a.p.x,a.p.y,os[a.p.kind].name,"#ffcf7a",.3)}for(let r in t.m)if(t.m[r][0]===Pd&&e.you>=0)e.guide(n,t.m[r][1],t.m[r][2],"","#7ff0c8",3.4)},event(t,e,n){let[i,s,r,a]=t,o=n.you;if(i==="wave"){let l=s===e.waves,c=t.slice(2);n.panel.toast(l?"Der Steinkönig kommt":`Welle ${s}`,l?"Erlegt ihn oder haltet durch":c.length===4?"aus allen Landen":`aus ${Kd(c)}`),[0,.22].forEach((h,u)=>{Le("sawtooth",l?92:147,l?90:145,.7,.1,h),Le("triangle",(l?92:147)*(u?1.5:1),(l?92:147)*(u?1.49:1),.9,.16,h)})}else if(i==="lit"){if(s===o)Mc=!0;let l=n.land.spots[r];if(!l)return;if(n.stage.burst(l.x,.8,l.y,26,3.2,["#ff9326","#ffe27a","#ff5a1e"],.12,1.1,2),s===o)n.panel.toast(os[l.kind].name,os[l.kind].perk);[392,494,587].forEach((c,h)=>Le("triangle",c,c,.24,s===o?.13:.05,h*.1))}else if(i==="lost")n.panel.toast("Herdfeuer erloschen",s===o?"Deine Ruine ist gefallen":`Die Ruine von ${n.name(s)} ist gefallen`),[330,262,196].forEach((l,c)=>Le("triangle",l,l*.97,.32,.14,c*.16));else if(i==="loot"){if(n.stage.burst(r,.5,a,16,2.6,["#ffd75a","#fff0b0"],.1,.9),s===o)n.float(r,a,`+${t[4]} Gold, Holz und Stein`,"#ffd75a",1.6),[660,880,990].forEach((l,c)=>Le("triangle",l,l,.12,.1,c*.06))}else if(i==="bow"){let l=e.h[s];if(!l)return;n.stage.flights.push({kind:"arrow",x0:l[0],y0:.7+n.stage.height(l[0],l[1]),z0:l[1],to:()=>[r,.5,a],arc:.15,t:0,time:Math.max(60,Math.hypot(r-l[0],a-l[1])*60),size:.8}),n.play(l[0],l[1],"triangle",620,260,.06,.05)}else if(i==="bite"){let l=e.h[s];if(n.stage.burst(l[0],.7,l[1],8,2.4,["#ff5470","#ffd0d8"],.09,.6),s===o)Rn(90),n.stage.shake=.9,Le("square",210,70,.25,.14)}else if(i==="down"){if(s===o)n.panel.toast("Niedergeschlagen","Gleich stehst du wieder am Herdfeuer"),Rn(250),Le("triangle",420,110,.6,.16)}else if(i==="run"){let l=e.h[s];n.stage.burst(l[0],.1,l[1],8,1.8,["#d8d0b8"],.16,.5,2),n.play(l[0],l[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,494,587,784]:[330,277,220,165]).forEach((l,c)=>Le("triangle",l,l,.34,.16,c*.17))},result(t,e){let n=t.h.map((i,s)=>s).sort((i,s)=>t.k[s][0]-t.k[i][0]);return{title:t.win?"Die Mauern halten":"Das letzte Feuer ist aus",text:t.win?`${t.waves} Wellen überstanden, der Morgen graut.`:`In Welle ${t.wave} von ${t.waves} fiel die letzte Ruine.`,rows:n.map((i)=>({name:e.name(i),color:on[e.lobby.seats[i]?.color??7],value:`${t.k[i][0]} erlegt, ${t.k[i][4]} gebaut`}))}}};function Gb(t,e,n,i,s,r){t.textAlign="center",t.textBaseline="middle",t.font=`400 ${17*r}px "New Rocker", serif`;let a=t.measureText(i).width;t.font=`600 ${12.5*r}px system-ui, sans-serif`;let o=Math.max(a,t.measureText(s).width)+20*r;t.fillStyle="rgba(24,26,34,.82)",t.beginPath(),t.roundRect(e-o/2,n-21*r,o,42*r,9*r),t.fill(),t.fillStyle="#dfe3ea",t.fillText(s,e,n+9*r),t.font=`400 ${17*r}px "New Rocker", serif`,t.fillStyle="#ffcf7a",t.fillText(i,e,n-8*r)}var jd=new Map;function Vb(t,e){if(t!=="map")return null;let n=jd.get(e);if(!n){let i=gc(Dd(e,4,5),Qd);jd.set(e,n=sc(148,92,(s)=>s.drawImage(i,0,28,148,92,0,0,148,92)))}return sc(148,92,(i)=>i.drawImage(n,0,0))}var La=new mc(Hb),Wb=La.start.bind(La);La.start=(t,e)=>{Mc=!1,Wb(t,e)};pd({id:"alte-mauern",title:"Alte Mauern",right:"buttons",view:La,preview:Vb,how:["<b>Gemeinsam:</b> Aus Moor, Frosthang, Wüste und Dornwald kommen Wellen und wollen eure Herdfeuer löschen. Solange eins brennt, seid ihr im Spiel.","<b>Ruine wählen:</b> Acht Ruinen, jede mit eigenem Grundriss und Vorteil. Ein Herdfeuer macht sie zu deiner, das erste ist umsonst. Gebaut wird nur im Umkreis.","<b>Gegner lenken:</b> Sie nehmen den kürzesten offenen Weg. Mauer Lücken zu, lass ein Tor frei und stell dort die Türme auf. Ist alles dicht, brechen sie durch.","<b>Türme mischen:</b> Panzerkäfer brauchen Mörser, Geister brauchen Magie, und nur Bogen, Balliste, Frost und Runen treffen in die Luft.","<b>Gold, Holz, Stein:</b> Goldmine auf eine Ader, Sägewerk an den Wald, Steinmetz zu den Schutthaufen. In leeren Ruinen stehen Kisten.","<b>Laufen und Bauen:</b> Links ziehen oder auf den Boden tippen. Auf ein eigenes Gebäude tippen, um es auszubauen. Anhöhen geben Türmen mehr Reichweite.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
