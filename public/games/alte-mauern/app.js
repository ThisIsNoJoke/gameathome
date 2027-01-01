var Mh="188";var Sh=0,_o=1,wh=2;var Ss=1,Nr=2,ji=3,Qi=0,Ye=1,Sn=2,mi=0,ws=1,yo=2,vo=3,Mo=4,Eh=5;var ts=100,Th=101,Ah=102,Rh=103,Ch=104,Ih=200,Ph=201,Lh=202,Dh=203,Nh=204,Uh=205,Fh=206,Oh=207,Bh=208,kh=209,zh=210,Hh=211,Gh=212,Vh=213,Wh=214,Xh=0,qh=1,$h=2,So=3,Yh=4,Zh=5,Jh=6,Kh=7,jh=0,Qh=1,tu=2,wn=0,wo=1,Eo=2,To=3,Es=4,Ao=5,Ro=6,Co=7;var gi=301,jn=302,Ts=303,As=304,Ur=1e3,Fr=1001,eu=1002,je=1003,Or=1004;var Io=1005;var nn=1006,nu=1007;var es=1008;var fn=1009,iu=1010,su=1011,Rs=1012,Po=1013,Qn=1014,En=1015,Tn=1016,Lo=1017,Do=1018,xi=1020,ru=35902,au=35899,ou=1021,lu=1022,On=1023,bi=1026,Bn=1027,cu=1028,No=1029,_i=1030,Uo=1031;var Fo=1033,Br=33776,kr=33777,zr=33778,Hr=33779,Oo=35840,Bo=35841,ko=35842,zo=35843,Ho=36196,Go=37492,Vo=37496,Wo=37488,Xo=37489,Gr=37490,qo=37491,$o=37808,Yo=37809,Zo=37810,Jo=37811,Ko=37812,jo=37813,Qo=37814,tl=37815,el=37816,nl=37817,il=37818,sl=37819,rl=37820,al=37821,ol=36492,ll=36494,cl=36495,hl=36283,ul=36284,Vr=36285,dl=36286;var fl=3201;var pl=0,hu=1,yi="",Wr="srgb",ml="srgb-linear",gl="linear",ge="srgb";var uu=512,du=513,fu=514,xl=515,pu=516,mu=517,bl=518,_l=519;var yl=35048;var vl="300 es",Ml=2e3;function Ef(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}var Tf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Tf.Float16Array=Float16Array;function Af(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}function _s(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function gu(){let t=_s("canvas");return t.style.display="block",t}var Gc={},Ji=null;function Sl(...t){let e="THREE."+t.shift();if(Ji)Ji("log",e,...t);else console.log(e,...t)}function xu(t){let e=t[0];if(typeof e==="string"&&e.startsWith("TSL:")){let n=t[1];if(n&&n.isStackTrace)t[0]+=" "+n.getLocation();else t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function qt(...t){t=xu(t);let e="THREE."+t.shift();if(Ji)Ji("warn",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.warn(n.getError(e));else console.warn(e,...t)}}function Xt(...t){t=xu(t);let e="THREE."+t.shift();if(Ji)Ji("error",e,...t);else{let n=t[0];if(n&&n.isStackTrace)console.error(n.getError(e));else console.error(e,...t)}}function vn(...t){let e=t.join(" ");if(e in Gc)return;Gc[e]=!0,qt(...t)}function bu(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var _u={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class kn{addEventListener(t,e){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[t]===void 0)n[t]=[];if(n[t].indexOf(e)===-1)n[t].push(e)}hasEventListener(t,e){let n=this._listeners;if(n===void 0)return!1;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let s=i.indexOf(e);if(s!==-1)i.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,t);t.target=null}}}var Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ga=Math.PI/180,Lr=180/Math.PI;function ns(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Oe[t&255]+Oe[t>>8&255]+Oe[t>>16&255]+Oe[t>>24&255]+"-"+Oe[e&255]+Oe[e>>8&255]+"-"+Oe[e>>16&15|64]+Oe[e>>24&255]+"-"+Oe[n&63|128]+Oe[n>>8&255]+"-"+Oe[n>>16&255]+Oe[n>>24&255]+Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]).toLowerCase()}function ie(t,e,n){return Math.max(e,Math.min(n,t))}function Rf(t,e){return(t%e+e)%e}function Va(t,e,n){return(1-n)*t+n*e}function Xr(t){return Math.pow(2,Math.floor(Math.log2(t)))}function wl(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cf(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=wl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function If(t,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return t;let n=wl(e);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}class ut{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*i+t.x,this.y=s*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],u=s[r+0],d=s[r+1],p=s[r+2],x=s[r+3];if(h!==x||o!==u||l!==d||c!==p){let _=o*u+l*d+c*p+h*x;if(_<0)u=-u,d=-d,p=-p,x=-x,_=-_;let m=1-a;if(_<.9995){let f=Math.acos(_),v=Math.sin(f);m=Math.sin(m*f)/v,a=Math.sin(a*f)/v,o=o*m+u*a,l=l*m+d*a,c=c*m+p*a,h=h*m+x*a}else{o=o*m+u*a,l=l*m+d*a,c=c*m+p*a,h=h*m+x*a;let f=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=f,l*=f,c*=f,h*=f}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],u=s[r+1],d=s[r+2],p=s[r+3];return t[e]=a*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-a*d,t[e+2]=l*p+c*d+a*u-o*h,t[e+3]=c*p-a*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let{_x:n,_y:i,_z:s,_order:r}=t,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),u=o(n/2),d=o(i/2),p=o(s/2);switch(r){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(e===!0)this._onChangeCallback();return this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=n+a+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(s-l)*d,this._z=(r-i)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(c-o)/d,this._x=.25*d,this._y=(i+r)/d,this._z=(s+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-l)/d,this._x=(i+r)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(r-i)/d,this._x=(s+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;if(n<1e-8)if(n=0,Math.abs(t.x)>Math.abs(t.z))this._x=-t.y,this._y=t.x,this._z=0,this._w=n;else this._x=0,this._y=-t.z,this._z=t.y,this._w=n;else this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n;return this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();if(t===0)this._x=0,this._y=0,this._z=0,this._w=1;else t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t;return this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,{_x:a,_y:o,_z:l,_w:c}=e;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(t,e){let{_x:n,_y:i,_z:s,_w:r}=t,a=this.dot(t);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-e;if(a<.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,e=Math.sin(e*l)/c,this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this._onChangeCallback()}else this._x=this._x*o+n*e,this._y=this._y*o+i*e,this._z=this._z*o+s*e,this._w=this._w*o+r*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){if(n===void 0)n=this.z;return this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=t,l=2*(r*i-a*n),c=2*(a*e-s*i),h=2*(s*n-r*e);return this.x=e+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let{x:n,y:i,z:s}=t,{x:r,y:a,z:o}=e;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wa.copy(this).projectOnVector(t),this.sub(Wa)}reflect(t){return this.sub(Wa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var Wa=new O,Vc=new ke;class Jt{static{this.prototype.isMatrix3=!0}constructor(t,e,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l)}set(t,e,n,i,s,r,a,o,l){let c=this.elements;return c[0]=t,c[1]=i,c[2]=a,c[3]=e,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],u=n[2],d=n[5],p=n[8],x=i[0],_=i[3],m=i[6],f=i[1],v=i[4],b=i[7],y=i[2],S=i[5],w=i[8];return s[0]=r*x+a*f+o*y,s[3]=r*_+a*v+o*S,s[6]=r*m+a*b+o*w,s[1]=l*x+c*f+h*y,s[4]=l*_+c*v+h*S,s[7]=l*m+c*b+h*w,s[2]=u*x+d*f+p*y,s[5]=u*_+d*v+p*S,s[8]=u*m+d*b+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8];return e*r*c-e*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=c*r-a*l,u=a*o-c*s,d=l*s-r*o,p=e*h+n*u+i*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=h*x,t[1]=(i*l-c*n)*x,t[2]=(a*n-i*r)*x,t[3]=u*x,t[4]=(c*e-i*o)*x,t[5]=(i*s-a*e)*x,t[6]=d*x,t[7]=(n*o-l*e)*x,t[8]=(r*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+t,-i*l,i*o,-i*(-l*r+o*a)+a+e,0,0,1),this}scale(t,e){return vn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xa.makeScale(t,e)),this}rotate(t){return vn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xa.makeRotation(-t)),this}translate(t,e){return vn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xa.makeTranslation(t,e)),this}makeTranslation(t,e){if(t.isVector2)this.set(1,0,t.x,0,1,t.y,0,0,1);else this.set(1,0,t,0,1,e,0,0,1);return this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}var Xa=new Jt,Wc=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xc=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pf(){let t={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Zi(s.r),s.g=Zi(s.g),s.b=Zi(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({["srgb-linear"]:{primaries:e,whitePoint:i,transfer:"linear",toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:e,whitePoint:i,transfer:"srgb",toXYZ:Wc,fromXYZ:Xc,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),t}var re=Pf();function Fn(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Zi(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ui;class El{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src))return t.src;if(typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{if(Ui===void 0)Ui=_s("canvas");Ui.width=t.width,Ui.height=t.height;let i=Ui.getContext("2d");if(t instanceof ImageData)i.putImageData(t,0,0);else i.drawImage(t,0,0,t.width,t.height);n=Ui}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_s("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=Fn(s[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)if(e instanceof Uint8Array||e instanceof Uint8ClampedArray)e[n]=Math.floor(Fn(e[n]/255)*255);else e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}var Lf=0;class Cs{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;if(typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement)t.set(e.videoWidth,e.videoHeight,0);else if(typeof VideoFrame<"u"&&e instanceof VideoFrame)t.set(e.displayWidth,e.displayHeight,0);else if(e!==null)t.set(e.width||0,e.height||0,e.depth||0);else t.set(0,0,0);return t}set needsUpdate(t){if(t===!0)this.version++}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(qa(i[r].image));else s.push(qa(i[r]))}else s=qa(i);n.url=s}if(!e)t.images[this.uuid]=n;return n}}function qa(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap)return El.getDataURL(t);else if(t.data)return{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name};else return qt("Texture: Unable to serialize Texture."),{}}var Df=0,$a=new O;class Ne extends kn{constructor(t=Ne.DEFAULT_IMAGE,e=Ne.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Ne.DEFAULT_ANISOTROPY,c=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=ns(),this.name="",this.source=new Cs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=t&&t.depth&&t.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($a).x}get height(){return this.source.getSize($a).y}get depth(){return this.source.getSize($a).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!e)t.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.x)%2)===1)t.x=Math.ceil(t.x)-t.x;else t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(t.y)%2)===1)t.y=Math.ceil(t.y)-t.y;else t.y=t.y-Math.floor(t.y);break}if(this.flipY)t.y=1-t.y;return t}set needsUpdate(t){if(t===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(t){if(t===!0)this.pmremVersion++}}Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=300;Ne.DEFAULT_ANISOTROPY=1;class _e{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);if(n<1e-4)this.x=1,this.y=0,this.z=0;else this.x=t.x/n,this.y=t.y/n,this.z=t.z/n;return this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,r=.01,a=.1,o=t.elements,l=o[0],c=o[4],h=o[8],u=o[1],d=o[5],p=o[9],x=o[2],_=o[6],m=o[10];if(Math.abs(c-u)<.01&&Math.abs(h-x)<.01&&Math.abs(p-_)<.01){if(Math.abs(c+u)<.1&&Math.abs(h+x)<.1&&Math.abs(p+_)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,b=(d+1)/2,y=(m+1)/2,S=(c+u)/4,w=(h+x)/4,g=(p+_)/4;if(v>b&&v>y)if(v<.01)n=0,i=.707106781,s=.707106781;else n=Math.sqrt(v),i=S/n,s=w/n;else if(b>y)if(b<.01)n=.707106781,i=0,s=.707106781;else i=Math.sqrt(b),n=S/i,s=g/i;else if(y<.01)n=.707106781,i=.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=g/s;return this.set(n,i,s,e),this}let f=Math.sqrt((_-p)*(_-p)+(h-x)*(h-x)+(u-c)*(u-c));if(Math.abs(f)<.001)f=1;return this.x=(_-p)/f,this.y=(h-x)/f,this.z=(u-c)/f,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Tl extends kn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new _e(0,0,t,e),this.scissorTest=!1,this.viewport=new _e(0,0,t,e),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Ne({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(t.mapping!==void 0)e.mapping=t.mapping;if(t.wrapS!==void 0)e.wrapS=t.wrapS;if(t.wrapT!==void 0)e.wrapT=t.wrapT;if(t.wrapR!==void 0)e.wrapR=t.wrapR;if(t.magFilter!==void 0)e.magFilter=t.magFilter;if(t.minFilter!==void 0)e.minFilter=t.minFilter;if(t.format!==void 0)e.format=t.format;if(t.type!==void 0)e.type=t.type;if(t.anisotropy!==void 0)e.anisotropy=t.anisotropy;if(t.colorSpace!==void 0)e.colorSpace=t.colorSpace;if(t.flipY!==void 0)e.flipY=t.flipY;if(t.generateMipmaps!==void 0)e.generateMipmaps=t.generateMipmaps;if(t.mipmapsAutoUpdate!==void 0)e.mipmapsAutoUpdate=t.mipmapsAutoUpdate;if(t.internalFormat!==void 0)e.internalFormat=t.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(t!==null&&t.renderTarget===null)t.renderTarget=this;this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=t,o.height=e,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=t,i.image.height=e,i.image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Cs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sn extends Tl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class qr extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Al extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}class oe{static{this.prototype.isMatrix4=!0}constructor(t,e,n,i,s,r,a,o,l,c,h,u,d,p,x,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0)this.set(t,e,n,i,s,r,a,o,l,c,h,u,d,p,x,_)}set(t,e,n,i,s,r,a,o,l,c,h,u,d,p,x,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=s,m[5]=r,m[9]=a,m[13]=o,m[2]=l,m[6]=c,m[10]=h,m[14]=u,m[3]=d,m[7]=p,m[11]=x,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){if(this.determinantAffine()===0)return t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this;return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fi.setFromMatrixColumn(t,0).length(),s=1/Fi.setFromMatrixColumn(t,1).length(),r=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,{x:n,y:i,z:s}=t,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){let u=r*c,d=r*h,p=a*c,x=a*h;e[0]=o*c,e[4]=-o*h,e[8]=l,e[1]=d+p*l,e[5]=u-x*l,e[9]=-a*o,e[2]=x-u*l,e[6]=p+d*l,e[10]=r*o}else if(t.order==="YXZ"){let u=o*c,d=o*h,p=l*c,x=l*h;e[0]=u+x*a,e[4]=p*a-d,e[8]=r*l,e[1]=r*h,e[5]=r*c,e[9]=-a,e[2]=d*a-p,e[6]=x+u*a,e[10]=r*o}else if(t.order==="ZXY"){let u=o*c,d=o*h,p=l*c,x=l*h;e[0]=u-x*a,e[4]=-r*h,e[8]=p+d*a,e[1]=d+p*a,e[5]=r*c,e[9]=x-u*a,e[2]=-r*l,e[6]=a,e[10]=r*o}else if(t.order==="ZYX"){let u=r*c,d=r*h,p=a*c,x=a*h;e[0]=o*c,e[4]=p*l-d,e[8]=u*l+x,e[1]=o*h,e[5]=x*l+u,e[9]=d*l-p,e[2]=-l,e[6]=a*o,e[10]=r*o}else if(t.order==="YZX"){let u=r*o,d=r*l,p=a*o,x=a*l;e[0]=o*c,e[4]=x-u*h,e[8]=p*h+d,e[1]=h,e[5]=r*c,e[9]=-a*c,e[2]=-l*c,e[6]=d*h+p,e[10]=u-x*h}else if(t.order==="XZY"){let u=r*o,d=r*l,p=a*o,x=a*l;e[0]=o*c,e[4]=-h,e[8]=l*c,e[1]=u*h+x,e[5]=r*c,e[9]=d*h-p,e[2]=p*h-d,e[6]=a*c,e[10]=x*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nf,t,Uf)}lookAt(t,e,n){let i=this.elements;if(Ze.subVectors(t,e),Ze.lengthSq()===0)Ze.z=1;if(Ze.normalize(),$n.crossVectors(n,Ze),$n.lengthSq()===0){if(Math.abs(n.z)===1)Ze.x+=1e-4;else Ze.z+=1e-4;Ze.normalize(),$n.crossVectors(n,Ze)}return $n.normalize(),sr.crossVectors(Ze,$n),i[0]=$n.x,i[4]=sr.x,i[8]=Ze.x,i[1]=$n.y,i[5]=sr.y,i[9]=Ze.y,i[2]=$n.z,i[6]=sr.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],u=n[9],d=n[13],p=n[2],x=n[6],_=n[10],m=n[14],f=n[3],v=n[7],b=n[11],y=n[15],S=i[0],w=i[4],g=i[8],M=i[12],A=i[1],I=i[5],C=i[9],L=i[13],U=i[2],D=i[6],k=i[10],X=i[14],z=i[3],Z=i[7],H=i[11],Y=i[15];return s[0]=r*S+a*A+o*U+l*z,s[4]=r*w+a*I+o*D+l*Z,s[8]=r*g+a*C+o*k+l*H,s[12]=r*M+a*L+o*X+l*Y,s[1]=c*S+h*A+u*U+d*z,s[5]=c*w+h*I+u*D+d*Z,s[9]=c*g+h*C+u*k+d*H,s[13]=c*M+h*L+u*X+d*Y,s[2]=p*S+x*A+_*U+m*z,s[6]=p*w+x*I+_*D+m*Z,s[10]=p*g+x*C+_*k+m*H,s[14]=p*M+x*L+_*X+m*Y,s[3]=f*S+v*A+b*U+y*z,s[7]=f*w+v*I+b*D+y*Z,s[11]=f*g+v*C+b*k+y*H,s[15]=f*M+v*L+b*X+y*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],r=t[1],a=t[5],o=t[9],l=t[13],c=t[2],h=t[6],u=t[10],d=t[14],p=t[3],x=t[7],_=t[11],m=t[15],f=o*d-l*u,v=a*d-l*h,b=a*u-o*h,y=r*d-l*c,S=r*u-o*c,w=r*h-a*c;return e*(x*f-_*v+m*b)-n*(p*f-_*y+m*S)+i*(p*v-x*y+m*w)-s*(p*b-x*S+_*w)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[1],r=t[5],a=t[9],o=t[2],l=t[6],c=t[10];return e*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;if(t.isVector3)i[12]=t.x,i[13]=t.y,i[14]=t.z;else i[12]=t,i[13]=e,i[14]=n;return this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],r=t[4],a=t[5],o=t[6],l=t[7],c=t[8],h=t[9],u=t[10],d=t[11],p=t[12],x=t[13],_=t[14],m=t[15],f=e*a-n*r,v=e*o-i*r,b=e*l-s*r,y=n*o-i*a,S=n*l-s*a,w=i*l-s*o,g=c*x-h*p,M=c*_-u*p,A=c*m-d*p,I=h*_-u*x,C=h*m-d*x,L=u*m-d*_,U=f*L-v*C+b*I+y*A-S*M+w*g;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/U;return t[0]=(a*L-o*C+l*I)*D,t[1]=(i*C-n*L-s*I)*D,t[2]=(x*w-_*S+m*y)*D,t[3]=(u*S-h*w-d*y)*D,t[4]=(o*A-r*L-l*M)*D,t[5]=(e*L-i*A+s*M)*D,t[6]=(_*b-p*w-m*v)*D,t[7]=(c*w-u*b+d*v)*D,t[8]=(r*C-a*A+l*g)*D,t[9]=(n*A-e*C-s*g)*D,t[10]=(p*S-x*b+m*f)*D,t[11]=(h*b-c*S-d*f)*D,t[12]=(a*M-r*I-o*g)*D,t[13]=(e*I-n*M+i*g)*D,t[14]=(x*v-p*y-_*f)*D,t[15]=(c*y-h*v+u*f)*D,this}scale(t){let e=this.elements,{x:n,y:i,z:s}=t;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){if(t.isVector3)this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1);else this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1);return this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,{x:r,y:a,z:o}=t,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,r){return this.set(1,n,s,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=e,l=s+s,c=r+r,h=a+a,u=s*l,d=s*c,p=s*h,x=r*c,_=r*h,m=a*h,f=o*l,v=o*c,b=o*h,{x:y,y:S,z:w}=n;return i[0]=(1-(x+m))*y,i[1]=(d+b)*y,i[2]=(p-v)*y,i[3]=0,i[4]=(d-b)*S,i[5]=(1-(u+m))*S,i[6]=(_+f)*S,i[7]=0,i[8]=(p+v)*w,i[9]=(_-f)*w,i[10]=(1-(u+x))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let r=Fi.set(i[0],i[1],i[2]).length(),a=Fi.set(i[4],i[5],i[6]).length(),o=Fi.set(i[8],i[9],i[10]).length();if(s<0)r=-r;cn.copy(this);let l=1/r,c=1/a,h=1/o;return cn.elements[0]*=l,cn.elements[1]*=l,cn.elements[2]*=l,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=h,cn.elements[9]*=h,cn.elements[10]*=h,e.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2*s/(e-t),h=2*s/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,x;if(o)p=s/(r-s),x=r*s/(r-s);else if(a===2e3)p=-(r+s)/(r-s),x=-2*r*s/(r-s);else if(a===2001)p=-r/(r-s),x=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,s,r,a=2e3,o=!1){let l=this.elements,c=2/(e-t),h=2/(n-i),u=-(e+t)/(e-t),d=-(n+i)/(n-i),p,x;if(o)p=1/(r-s),x=r/(r-s);else if(a===2e3)p=-2/(r-s),x=-(r+s)/(r-s);else if(a===2001)p=-1/(r-s),x=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}var Fi=new O,cn=new oe,Nf=new O(0,0,0),Uf=new O(1,1,1),$n=new O,sr=new O,Ze=new O,qc=new oe,$c=new ke;class Ke{constructor(t=0,e=0,n=0,i=Ke.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],u=i[6],d=i[10];switch(e){case"XYZ":if(this._y=Math.asin(ie(a,-1,1)),Math.abs(a)<.9999999)this._x=Math.atan2(-c,d),this._z=Math.atan2(-r,s);else this._x=Math.atan2(u,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ie(c,-1,1)),Math.abs(c)<.9999999)this._y=Math.atan2(a,d),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(ie(u,-1,1)),Math.abs(u)<.9999999)this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999)this._x=Math.atan2(u,d),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,d);break;case"XZY":if(this._z=Math.asin(-ie(r,-1,1)),Math.abs(r)<.9999999)this._x=Math.atan2(u,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,d),this._y=0;break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}if(this._order=e,n===!0)this._onChangeCallback();return this}setFromQuaternion(t,e,n){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){if(this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0)this._order=t[3];return this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ke.DEFAULT_ORDER="XYZ";class $r{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}var Ff=0,Yc=new O,Oi=new ke,In=new oe,rr=new O,hs=new O,Of=new O,Bf=new ke,Zc=new O(1,0,0),Jc=new O(0,1,0),Kc=new O(0,0,1),jc={type:"added"},kf={type:"removed"},Bi={type:"childadded",child:null},Ya={type:"childremoved",child:null},Za=!0,Ja=!0;class $e extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();let t=new O,e=new Ke,n=new ke,i=new O(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new oe},normalMatrix:{value:new Jt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Za,this.matrixWorldAutoUpdate=Ja,this.matrixWorldNeedsUpdate=!1,this.layers=new $r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(Zc,t)}rotateY(t){return this.rotateOnAxis(Jc,t)}rotateZ(t){return this.rotateOnAxis(Kc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Zc,t)}translateY(t){return this.translateOnAxis(Jc,t)}translateZ(t){return this.translateOnAxis(Kc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){if(t.isVector3)rr.copy(t);else rr.set(t,e,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)In.lookAt(hs,rr,this.up);else In.lookAt(rr,hs,this.up);if(this.quaternion.setFromRotationMatrix(In),i)In.extractRotation(i.matrixWorld),Oi.setFromRotationMatrix(In),this.quaternion.premultiply(Oi.invert())}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}if(t===this)return Xt("Object3D.add: object can't be added as a child of itself.",t),this;if(t&&t.isObject3D)t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null;else Xt("Object3D.add: object not an instance of THREE.Object3D.",t);return this}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);if(e!==-1)t.parent=null,this.children.splice(e,1),t.dispatchEvent(kf),Ya.child=t,this.dispatchEvent(Ya),Ya.child=null;return this}removeFromParent(){let t=this.parent;if(t!==null)t.remove(this);return this}clear(){return this.remove(...this.children)}attach(t){if(this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null)t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld);return t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}return}getObjectsByProperty(t,e,n=[]){if(this[t]===e)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,t,Of),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,Bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;if(e!==null)t(e),e.traverseAncestors(t)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let{x:e,y:n,z:i}=t,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*i,s[13]+=n-s[1]*e-s[5]*n-s[9]*i,s[14]+=i-s[2]*e-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||t){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,t=!0}let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t==="string",n={};if(e)t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(t)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(t);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(t);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(t).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(t).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(t.shapes,h)}else s(t.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(t.materials,this.material[o]));i.material=a}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(t.animations,o))}}if(e){let a=r(t.geometries),o=r(t.materials),l=r(t.textures),c=r(t.images),h=r(t.shapes),u=r(t.skeletons),d=r(t.animations),p=r(t.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(u.length>0)n.skeletons=u;if(d.length>0)n.animations=d;if(p.length>0)n.nodes=p}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Za}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Za=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ja}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ja=t}}$e.DEFAULT_UP=new O(0,1,0);class Mn extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}var zf={type:"move"};class Is{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(t){if(this._targetRay!==null)this._targetRay.dispatchEvent(t);if(this._grip!==null)this._grip.dispatchEvent(t);if(this._hand!==null)this._hand.dispatchEvent(t);return this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){if(this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(t,e,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(let x of t.hand.values()){let _=e.getJointPose(x,n),m=this._getHandJoint(l,x);if(_!==null)m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius;m.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;if(l.inputState.pinching&&u>d+p)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this});else if(!l.inputState.pinching&&u<=d-p)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this})}else if(o!==null&&t.gripSpace){if(s=e.getPose(t.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:t,target:this})}}if(a!==null){if(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(zf)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}var yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hn={h:0,s:0,l:0},oi={h:0,s:0,l:0};function Ka(t,e,n){if(n<0)n+=1;if(n>1)n-=1;if(n<.16666666666666666)return t+(e-t)*6*n;if(n<.5)return e;if(n<.6666666666666666)return t+(e-t)*6*(.6666666666666666-n);return t}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e="srgb"){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=Rf(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ka(r,s,t+.3333333333333333),this.g=Ka(r,s,t),this.b=Ka(r,s,t-.3333333333333333)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)qt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);else if(r===6)return this.setHex(parseInt(s,16),e);else qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e="srgb"){let n=yu[t.toLowerCase()];if(n!==void 0)this.setHex(n,e);else qt("Color: Unknown color "+t);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t="srgb"){return re.workingToColorSpace(Be.copy(this),t),Math.round(ie(Be.r*255,0,255))*65536+Math.round(ie(Be.g*255,0,255))*256+Math.round(ie(Be.b*255,0,255))}getHexString(t="srgb"){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(Be.copy(this),e);let{r:n,g:i,b:s}=Be,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t="srgb"){re.workingToColorSpace(Be.copy(this),t);let{r:e,g:n,b:i}=Be;if(t!=="srgb")return`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hn),this.setHSL(hn.h+t,hn.s+e,hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){if(this.getHSL(hn),t.getHSL(oi),hn.s===0)hn.h=oi.h;if(oi.s===0)oi.h=hn.h;let n=Va(hn.h,oi.h,e),i=Va(hn.s,oi.s,e),s=Va(hn.l,oi.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var Be=new Lt;Lt.NAMES=yu;class Ps{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new Ps(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Yr extends $e{constructor(){if(super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);if(this.fog!==null)e.object.fog=this.fog.toJSON();return e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}}var un=new O,Pn=new O,ja=new O,Ln=new O,ki=new O,zi=new O,Qc=new O,Qa=new O,to=new O,eo=new O,no=new _e,io=new _e,so=new _e;class Un{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),un.subVectors(t,e),i.cross(un);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(t,e,n,i,s){un.subVectors(i,e),Pn.subVectors(n,e),ja.subVectors(t,e);let r=un.dot(un),a=un.dot(Pn),o=un.dot(ja),l=Pn.dot(Pn),c=Pn.dot(ja),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let u=1/h,d=(l*o-a*c)*u,p=(r*c-a*o)*u;return s.set(1-d-p,p,d)}static containsPoint(t,e,n,i){if(this.getBarycoord(t,e,n,i,Ln)===null)return!1;return Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(t,e,n,i,s,r,a,o){if(this.getBarycoord(t,e,n,i,Ln)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,Ln.x),o.addScaledVector(r,Ln.y),o.addScaledVector(a,Ln.z),o}static getInterpolatedAttribute(t,e,n,i,s,r){return no.setScalar(0),io.setScalar(0),so.setScalar(0),no.fromBufferAttribute(t,e),io.fromBufferAttribute(t,n),so.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(no,s.x),r.addScaledVector(io,s.y),r.addScaledVector(so,s.z),r}static isFrontFacing(t,e,n,i){return un.subVectors(n,e),Pn.subVectors(t,e),un.cross(Pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Pn.subVectors(this.a,this.b),un.cross(Pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,s){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,r,a;ki.subVectors(i,n),zi.subVectors(s,n),Qa.subVectors(t,n);let o=ki.dot(Qa),l=zi.dot(Qa);if(o<=0&&l<=0)return e.copy(n);to.subVectors(t,i);let c=ki.dot(to),h=zi.dot(to);if(c>=0&&h<=c)return e.copy(i);let u=o*h-c*l;if(u<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),e.copy(n).addScaledVector(ki,r);eo.subVectors(t,s);let d=ki.dot(eo),p=zi.dot(eo);if(p>=0&&d<=p)return e.copy(s);let x=d*l-o*p;if(x<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(zi,a);let _=c*p-d*h;if(_<=0&&h-c>=0&&d-p>=0)return Qc.subVectors(s,i),a=(h-c)/(h-c+(d-p)),e.copy(i).addScaledVector(Qc,a);let m=1/(_+x+u);return r=x*m,a=u*m,e.copy(n).addScaledVector(ki,r).addScaledVector(zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class zn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(t.isMesh===!0)t.getVertexPosition(r,dn);else dn.fromBufferAttribute(s,r);dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn)}else{if(t.boundingBox!==void 0){if(t.boundingBox===null)t.computeBoundingBox();ar.copy(t.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();ar.copy(n.boundingBox)}ar.applyMatrix4(t.matrixWorld),this.union(ar)}}let i=t.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){if(t.isEmpty())return!1;return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;if(t.normal.x>0)e=t.normal.x*this.min.x,n=t.normal.x*this.max.x;else e=t.normal.x*this.max.x,n=t.normal.x*this.min.x;if(t.normal.y>0)e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y;else e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y;if(t.normal.z>0)e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z;else e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z;return e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;if(this.getCenter(us),or.subVectors(this.max,us),Hi.subVectors(t.a,us),Gi.subVectors(t.b,us),Vi.subVectors(t.c,us),!ro(Hf,Hi,Gi,Vi,or))return!1;Yn.subVectors(Gi,Hi),Zn.subVectors(Vi,Gi),li.subVectors(Hi,Vi);let e=[0,-Yn.z,Yn.y,0,-Zn.z,Zn.y,0,-li.z,li.y,Yn.z,0,-Yn.x,Zn.z,0,-Zn.x,li.z,0,-li.x,-Yn.y,Yn.x,0,-Zn.y,Zn.x,0,-li.y,li.x,0];if(!ro(e,Hi,Gi,Vi,or))return!1;return lr.crossVectors(Yn,Zn),e=[lr.x,lr.y,lr.z],ro(e,Hi,Gi,Vi,or)}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){if(this.isEmpty())t.makeEmpty();else this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5;return t}intersect(t){if(this.min.max(t.min),this.max.min(t.max),this.isEmpty())this.makeEmpty();return this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){if(this.isEmpty())return this;return Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Dn),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}var Dn=[new O,new O,new O,new O,new O,new O,new O,new O],dn=new O,ar=new zn,Hi=new O,Gi=new O,Vi=new O,Yn=new O,Zn=new O,li=new O,us=new O,or=new O,lr=new O,ci=new O,Hf=[1,0,0,0,1,0,0,0,1];function ro(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){ci.fromArray(t,r);let o=s.x*Math.abs(ci.x)+s.y*Math.abs(ci.y)+s.z*Math.abs(ci.z),l=e.dot(ci),c=n.dot(ci),h=i.dot(ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new O,cr=new ut,Gf=0;class qe extends kn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=t!==void 0?wl(t):void 0}onUploadCallback(){}set needsUpdate(t){if(t===!0)this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];if(this.normalized)n=this._denormalize(n);return n}setComponent(t,e,n){if(this.normalized)n=this._normalize(n);return this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];if(this.normalized)e=this._denormalize(e);return e}setX(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];if(this.normalized)e=this._denormalize(e);return e}setY(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];if(this.normalized)e=this._denormalize(e);return e}setZ(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];if(this.normalized)e=this._denormalize(e);return e}setW(t,e){if(this.normalized)e=this._normalize(e);return this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n);return this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){if(t*=this.itemSize,this.normalized)e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):If(t,this.array)}}class Zr extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Jr extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class me extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}var Vf=new zn,ds=new O,ao=new O;class vi{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;if(e!==void 0)n.copy(e);else Vf.setFromPoints(t).getCenter(n);let i=0;for(let s=0,r=t.length;s<r;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);if(e.copy(t),n>this.radius*this.radius)e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center);return e}getBoundingBox(t){if(this.isEmpty())return t.makeEmpty(),t;return t.set(this.center,this.center),t.expandByScalar(this.radius),t}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ds.subVectors(t,this.center);let e=ds.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ds,i/n),this.radius+=i}return this}union(t){if(t.isEmpty())return this;if(this.isEmpty())return this.copy(t),this;if(this.center.equals(t.center)===!0)this.radius=Math.max(this.radius,t.radius);else ao.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ds.copy(t.center).add(ao)),this.expandByPoint(ds.copy(t.center).sub(ao));return this}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}var Wf=0,en=new oe,oo=new $e,Wi=new O,Je=new zn,fs=new zn,bn=new O,hr=new O,ur=new O;class Me extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){if(Array.isArray(t))this.index=new(Ef(t)?Jr:Zr)(t,1);else this.index=t;return this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;if(e!==void 0)e.applyMatrix4(t),e.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new Jt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(t),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}if(t.length>e.count)qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");e.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new zn;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];if(Je.setFromBufferAttribute(s),this.morphTargetsRelative)hr.addVectors(this.boundingBox.min,Je.min),ur.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(hr),this.boundingBox.expandByPoint(ur);else this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new vi;let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){let a=e[s];if(fs.setFromBufferAttribute(a),this.morphTargetsRelative)hr.addVectors(Je.min,fs.min),ur.addVectors(Je.max,fs.max),Je.expandByPoint(hr),Je.expandByPoint(ur);else Je.expandByPoint(fs.min),Je.expandByPoint(fs.max)}Je.getCenter(n);let i=0;for(let s=0,r=t.count;s<r;s++)bn.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(bn));if(e)for(let s=0,r=e.length;s<r;s++){let a=e[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(bn.fromBufferAttribute(a,l),o)Wi.fromBufferAttribute(t,l),bn.add(Wi);i=Math.max(i,n.distanceToSquared(bn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=e,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)a[M]=new O,o[M]=new O;let c=new O,h=new O,u=new O,d=new ut,p=new ut,x=new ut,_=new O,m=new O;function f(M,A,I){l[M]=l[A]=l[I]=1,c.fromBufferAttribute(n,M),h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,I),d.fromBufferAttribute(s,M),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,I),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let C=1/(p.x*x.y-x.x*p.y);if(!isFinite(C))return;_.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(C),a[M].add(_),a[A].add(_),a[I].add(_),o[M].add(m),o[A].add(m),o[I].add(m)}let v=this.groups;if(v.length===0)v=[{start:0,count:t.count}];for(let M=0,A=v.length;M<A;++M){let I=v[M],{start:C,count:L}=I;for(let U=C,D=Math.min(t.count,C+L);U<D;U+=3)f(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let b=new O,y=new O,S=new O,w=new O;function g(M){S.fromBufferAttribute(i,M),w.copy(S);let A=a[M];if(b.copy(A),b.sub(S.multiplyScalar(S.dot(A))).normalize(),b.lengthSq()===0){if(Math.abs(w.x)<.9)b.set(1,0,0);else b.set(0,1,0);b.crossVectors(w,b).normalize()}y.crossVectors(w,A);let C=y.dot(o[M])<0?-1:1;r.setXYZW(M,b.x,b.y,b.z,C)}for(let M=0,A=n.count;M<A;++M)if(l[M])g(M);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let i=new O,s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),x=t.getX(u+1),_=t.getX(u+2);i.fromBufferAttribute(e,p),s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(u+0,c.x,c.y,c.z),n.setXYZ(u+1,c.x,c.y,c.z),n.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,o){let{array:l,itemSize:c,normalized:h}=a,u=new l.constructor(o.length*c),d=0,p=0;for(let x=0,_=o.length;x<_;x++){if(a.isInterleavedBufferAttribute)d=o[x]*a.data.stride+a.offset;else d=o[x]*c;for(let m=0;m<c;m++)u[p++]=l[d++]}return new qe(u,c,h)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new Me,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=t(o,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let u=l[c],d=t(u,n);o.push(d)}e.morphAttributes[a]=o}e.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0)t.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)t[l]=o[l];return t}t.data={attributes:{}};let e=this.index;if(e!==null)t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)};let n=this.attributes;for(let o in n){let l=n[o];t.data.attributes[o]=l.toJSON(t.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,u=l.length;h<u;h++){let d=l[h];c.push(d.toJSON(t.data))}if(c.length>0)i[o]=c,s=!0}if(s)t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)t.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)t.data.boundingSphere=a.toJSON();return t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;if(n!==null)this.setIndex(n.clone());let i=t.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(e))}let s=t.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++)c.push(h[u].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let r=t.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=t.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=t.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}var lo=new O,Xf=new O,qf=new Jt;class yn{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=lo.subVectors(n,e).cross(Xf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(lo),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(t.start)===0)return e.copy(t.start);return null}let r=-(t.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qf.getNormalMatrix(t),i=this.coplanarPoint(lo).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}var $f=0;class ti extends kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){if(this._alphaTest>0!==t>0)this.version++;this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t===void 0)return;for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[e]=n}}toJSON(t){let e=t===void 0||typeof t==="string";if(e)t={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(t).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(t).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(t).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(t).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(t).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(t).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(t).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(t).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(t).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(t).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(t).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(e){let s=i(t.textures),r=i(t.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(t,e){if(t.uuid!==void 0)this.uuid=t.uuid;if(t.name!==void 0)this.name=t.name;if(t.color!==void 0&&this.color!==void 0)this.color.setHex(t.color);if(t.roughness!==void 0)this.roughness=t.roughness;if(t.metalness!==void 0)this.metalness=t.metalness;if(t.sheen!==void 0)this.sheen=t.sheen;if(t.sheenColor!==void 0)this.sheenColor=new Lt().setHex(t.sheenColor);if(t.sheenRoughness!==void 0)this.sheenRoughness=t.sheenRoughness;if(t.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(t.emissive);if(t.specular!==void 0&&this.specular!==void 0)this.specular.setHex(t.specular);if(t.specularIntensity!==void 0)this.specularIntensity=t.specularIntensity;if(t.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(t.specularColor);if(t.shininess!==void 0)this.shininess=t.shininess;if(t.clearcoat!==void 0)this.clearcoat=t.clearcoat;if(t.clearcoatRoughness!==void 0)this.clearcoatRoughness=t.clearcoatRoughness;if(t.diffuseRoughness!==void 0)this.diffuseRoughness=t.diffuseRoughness;if(t.dispersion!==void 0)this.dispersion=t.dispersion;if(t.retroreflectivity!==void 0)this.retroreflectivity=t.retroreflectivity;if(t.iridescence!==void 0)this.iridescence=t.iridescence;if(t.iridescenceIOR!==void 0)this.iridescenceIOR=t.iridescenceIOR;if(t.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum;if(t.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum;if(t.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1];if(t.transmission!==void 0)this.transmission=t.transmission;if(t.thickness!==void 0)this.thickness=t.thickness;if(t.attenuationDistance!==void 0)this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance;if(t.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(t.attenuationColor);if(t.anisotropy!==void 0)this.anisotropy=t.anisotropy;if(t.anisotropyRotation!==void 0)this.anisotropyRotation=t.anisotropyRotation;if(t.fog!==void 0)this.fog=t.fog;if(t.flatShading!==void 0)this.flatShading=t.flatShading;if(t.blending!==void 0)this.blending=t.blending;if(t.combine!==void 0)this.combine=t.combine;if(t.side!==void 0)this.side=t.side;if(t.shadowSide!==void 0)this.shadowSide=t.shadowSide;if(t.opacity!==void 0)this.opacity=t.opacity;if(t.transparent!==void 0)this.transparent=t.transparent;if(t.alphaTest!==void 0)this.alphaTest=t.alphaTest;if(t.alphaHash!==void 0)this.alphaHash=t.alphaHash;if(t.depthFunc!==void 0)this.depthFunc=t.depthFunc;if(t.depthTest!==void 0)this.depthTest=t.depthTest;if(t.depthWrite!==void 0)this.depthWrite=t.depthWrite;if(t.colorWrite!==void 0)this.colorWrite=t.colorWrite;if(t.clippingPlanes!==void 0)this.clippingPlanes=t.clippingPlanes.map((n)=>new yn().fromJSON(n));if(t.clipIntersection!==void 0)this.clipIntersection=t.clipIntersection;if(t.clipShadows!==void 0)this.clipShadows=t.clipShadows;if(t.depthPacking!==void 0)this.depthPacking=t.depthPacking;if(t.blendSrc!==void 0)this.blendSrc=t.blendSrc;if(t.blendDst!==void 0)this.blendDst=t.blendDst;if(t.blendEquation!==void 0)this.blendEquation=t.blendEquation;if(t.blendSrcAlpha!==void 0)this.blendSrcAlpha=t.blendSrcAlpha;if(t.blendDstAlpha!==void 0)this.blendDstAlpha=t.blendDstAlpha;if(t.blendEquationAlpha!==void 0)this.blendEquationAlpha=t.blendEquationAlpha;if(t.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(t.blendColor);if(t.blendAlpha!==void 0)this.blendAlpha=t.blendAlpha;if(t.stencilWriteMask!==void 0)this.stencilWriteMask=t.stencilWriteMask;if(t.stencilFunc!==void 0)this.stencilFunc=t.stencilFunc;if(t.stencilRef!==void 0)this.stencilRef=t.stencilRef;if(t.stencilFuncMask!==void 0)this.stencilFuncMask=t.stencilFuncMask;if(t.stencilFail!==void 0)this.stencilFail=t.stencilFail;if(t.stencilZFail!==void 0)this.stencilZFail=t.stencilZFail;if(t.stencilZPass!==void 0)this.stencilZPass=t.stencilZPass;if(t.stencilWrite!==void 0)this.stencilWrite=t.stencilWrite;if(t.wireframe!==void 0)this.wireframe=t.wireframe;if(t.wireframeLinewidth!==void 0)this.wireframeLinewidth=t.wireframeLinewidth;if(t.wireframeLinecap!==void 0)this.wireframeLinecap=t.wireframeLinecap;if(t.wireframeLinejoin!==void 0)this.wireframeLinejoin=t.wireframeLinejoin;if(t.rotation!==void 0)this.rotation=t.rotation;if(t.linewidth!==void 0)this.linewidth=t.linewidth;if(t.linecap!==void 0)this.linecap=t.linecap;if(t.linejoin!==void 0)this.linejoin=t.linejoin;if(t.dashSize!==void 0)this.dashSize=t.dashSize;if(t.gapSize!==void 0)this.gapSize=t.gapSize;if(t.scale!==void 0)this.scale=t.scale;if(t.polygonOffset!==void 0)this.polygonOffset=t.polygonOffset;if(t.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=t.polygonOffsetFactor;if(t.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=t.polygonOffsetUnits;if(t.dithering!==void 0)this.dithering=t.dithering;if(t.alphaToCoverage!==void 0)this.alphaToCoverage=t.alphaToCoverage;if(t.premultipliedAlpha!==void 0)this.premultipliedAlpha=t.premultipliedAlpha;if(t.forceSinglePass!==void 0)this.forceSinglePass=t.forceSinglePass;if(t.allowOverride!==void 0)this.allowOverride=t.allowOverride;if(t.visible!==void 0)this.visible=t.visible;if(t.toneMapped!==void 0)this.toneMapped=t.toneMapped;if(t.userData!==void 0)this.userData=t.userData;if(t.vertexColors!==void 0)if(typeof t.vertexColors==="number")this.vertexColors=t.vertexColors>0;else this.vertexColors=t.vertexColors;if(t.size!==void 0)this.size=t.size;if(t.sizeAttenuation!==void 0)this.sizeAttenuation=t.sizeAttenuation;if(t.map!==void 0)this.map=e[t.map]||null;if(t.matcap!==void 0)this.matcap=e[t.matcap]||null;if(t.alphaMap!==void 0)this.alphaMap=e[t.alphaMap]||null;if(t.bumpMap!==void 0)this.bumpMap=e[t.bumpMap]||null;if(t.bumpScale!==void 0)this.bumpScale=t.bumpScale;if(t.normalMap!==void 0)this.normalMap=e[t.normalMap]||null;if(t.normalMapType!==void 0)this.normalMapType=t.normalMapType;if(t.normalScale!==void 0){let n=t.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ut().fromArray(n)}if(t.displacementMap!==void 0)this.displacementMap=e[t.displacementMap]||null;if(t.displacementScale!==void 0)this.displacementScale=t.displacementScale;if(t.displacementBias!==void 0)this.displacementBias=t.displacementBias;if(t.roughnessMap!==void 0)this.roughnessMap=e[t.roughnessMap]||null;if(t.metalnessMap!==void 0)this.metalnessMap=e[t.metalnessMap]||null;if(t.emissiveMap!==void 0)this.emissiveMap=e[t.emissiveMap]||null;if(t.emissiveIntensity!==void 0)this.emissiveIntensity=t.emissiveIntensity;if(t.specularMap!==void 0)this.specularMap=e[t.specularMap]||null;if(t.specularIntensityMap!==void 0)this.specularIntensityMap=e[t.specularIntensityMap]||null;if(t.specularColorMap!==void 0)this.specularColorMap=e[t.specularColorMap]||null;if(t.envMap!==void 0)this.envMap=e[t.envMap]||null;if(t.envMapRotation!==void 0)this.envMapRotation.fromArray(t.envMapRotation);if(t.envMapIntensity!==void 0)this.envMapIntensity=t.envMapIntensity;if(t.reflectivity!==void 0)this.reflectivity=t.reflectivity;if(t.refractionRatio!==void 0)this.refractionRatio=t.refractionRatio;if(t.lightMap!==void 0)this.lightMap=e[t.lightMap]||null;if(t.lightMapIntensity!==void 0)this.lightMapIntensity=t.lightMapIntensity;if(t.aoMap!==void 0)this.aoMap=e[t.aoMap]||null;if(t.aoMapIntensity!==void 0)this.aoMapIntensity=t.aoMapIntensity;if(t.gradientMap!==void 0)this.gradientMap=e[t.gradientMap]||null;if(t.clearcoatMap!==void 0)this.clearcoatMap=e[t.clearcoatMap]||null;if(t.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null;if(t.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null;if(t.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale);if(t.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null;if(t.iridescenceMap!==void 0)this.iridescenceMap=e[t.iridescenceMap]||null;if(t.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null;if(t.transmissionMap!==void 0)this.transmissionMap=e[t.transmissionMap]||null;if(t.thicknessMap!==void 0)this.thicknessMap=e[t.thicknessMap]||null;if(t.anisotropyMap!==void 0)this.anisotropyMap=e[t.anisotropyMap]||null;if(t.sheenColorMap!==void 0)this.sheenColorMap=e[t.sheenColorMap]||null;if(t.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){if(t===!0)this.version++}}var Nn=new O,co=new O,dr=new O,fr=new O;class Rl{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Nn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);if(n<0)return e.copy(this.origin);return e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Nn.subVectors(t,this.origin).dot(this.direction);if(e<0)return this.origin.distanceToSquared(t);return Nn.copy(this.origin).addScaledVector(this.direction,e),Nn.distanceToSquared(t)}distanceSqToSegment(t,e,n,i){co.copy(t).add(e).multiplyScalar(.5),dr.copy(e).sub(t).normalize(),fr.copy(this.origin).sub(co);let s=t.distanceTo(e)*.5,r=-this.direction.dot(dr),a=fr.dot(this.direction),o=-fr.dot(dr),l=fr.lengthSq(),c=Math.abs(1-r*r),h,u,d,p;if(c>0)if(h=r*o-a,u=r*a-o,p=s*c,h>=0)if(u>=-p)if(u<=p){let x=1/c;h*=x,u*=x,d=h*(h+r*u+2*a)+u*(r*h+u+2*o)+l}else u=s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else u=-s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;else if(u<=-p)h=Math.max(0,-(-r*s+a)),u=h>0?-s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else if(u<=p)h=0,u=Math.min(Math.max(-s,-o),s),d=u*(u+2*o)+l;else h=Math.max(0,-(r*s+a)),u=h>0?s:Math.min(Math.max(-s,-o),s),d=-h*h+u*(u+2*o)+l;else u=r>0?-s:s,h=Math.max(0,-(r*u+a)),d=-h*h+u*(u+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(co).addScaledVector(dr,u);return d}intersectSphere(t,e){if(t.radius<0)return null;Nn.subVectors(t.center,this.origin);let n=Nn.dot(this.direction),i=Nn.dot(Nn)-n*n,s=t.radius*t.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,e);return this.at(a,e)}intersectsSphere(t){if(t.radius<0)return!1;return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0){if(t.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);if(n===null)return null;return this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);if(e===0)return!0;if(t.normal.dot(this.direction)*e<0)return!0;return!1}intersectBox(t,e){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;if(l>=0)n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l;else n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l;if(c>=0)s=(t.min.y-u.y)*c,r=(t.max.y-u.y)*c;else s=(t.max.y-u.y)*c,r=(t.min.y-u.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h;else a=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Nn)!==null}intersectTriangle(t,e,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=t.x-r.x,u=t.y-r.y,d=t.z-r.z,p=e.x-r.x,x=e.y-r.y,_=e.z-r.z,m=n.x-r.x,f=n.y-r.y,v=n.z-r.z,b=Math.abs(o),y=Math.abs(l),S=Math.abs(c),w,g,M,A,I,C,L,U,D,k,X,z;if(b>=y&&b>=S)if(M=o,C=h,D=p,z=m,o>=0)w=l,g=c,A=u,I=d,L=x,U=_,k=f,X=v;else w=c,g=l,A=d,I=u,L=_,U=x,k=v,X=f;else if(y>=S)if(M=l,C=u,D=x,z=f,l>=0)w=c,g=o,A=d,I=h,L=_,U=p,k=v,X=m;else w=o,g=c,A=h,I=d,L=p,U=_,k=m,X=v;else if(M=c,C=d,D=_,z=v,c>=0)w=o,g=l,A=h,I=u,L=p,U=x,k=m,X=f;else w=l,g=o,A=u,I=h,L=x,U=p,k=f,X=m;if(M===0)return null;let Z=w/M,H=g/M,Y=1/M,ct=A-Z*C,ot=I-H*C,et=L-Z*D,at=U-H*D,Et=k-Z*z,It=X-H*z,Dt=Et*at-It*et,mt=ct*It-ot*Et,jt=et*ot-at*ct;if(i){if(Dt<0||mt<0||jt<0)return null}else if((Dt<0||mt<0||jt<0)&&(Dt>0||mt>0||jt>0))return null;let Vt=Dt+mt+jt;if(Vt===0)return null;let Pt=Y*(Dt*C+mt*D+jt*z);if(Vt>0?Pt<0:Pt>0)return null;return this.at(Pt/Vt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Cl extends ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}var th=new oe,hi=new Rl,pr=new vi,eh=new O,mr=new O,gr=new O,xr=new O,nh=new O,ih=new O,sh=new O,br=new ut,_r=new ut,yr=new ut,ho=new _e,vr=new _e,rh=new O,Mr=new O;class ze extends $e{constructor(t=new Me,e=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){if(super.copy(t,e),t.morphTargetInfluences!==void 0)this.morphTargetInfluences=t.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(t.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,s=i.attributes[t],r=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){vr.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(ho.fromBufferAttribute(r[l],e),a)vr.addScaledVector(ho,h);else vr.addScaledVector(ho.sub(n),h)}n.add(vr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(pr.copy(n.boundingSphere),pr.applyMatrix4(s),hi.copy(t.ray).recast(t.near),pr.containsPoint(hi.origin)===!1){if(hi.intersectSphere(pr,eh)===null)return;if(hi.origin.distanceToSquared(eh)>(t.far-t.near)**2)return}if(th.copy(s).invert(),hi.copy(t.ray).applyMatrix4(th),n.boundingBox!==null){if(hi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(t,e,hi)}_computeIntersections(t,e,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:u,drawRange:d}=s;if(a!==null)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let _=u[p],m=r[_.materialIndex],f=Math.max(_.start,d.start),v=Math.min(a.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=v;b<y;b+=3){let S=a.getX(b),w=a.getX(b+1),g=a.getX(b+2);if(i=Sr(this,m,t,n,l,c,h,S,w,g),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let _=p,m=x;_<m;_+=3){let f=a.getX(_),v=a.getX(_+1),b=a.getX(_+2);if(i=Sr(this,r,t,n,l,c,h,f,v,b),i)i.faceIndex=Math.floor(_/3),e.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let p=0,x=u.length;p<x;p++){let _=u[p],m=r[_.materialIndex],f=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let b=f,y=v;b<y;b+=3){let S=b,w=b+1,g=b+2;if(i=Sr(this,m,t,n,l,c,h,S,w,g),i)i.faceIndex=Math.floor(b/3),i.face.materialIndex=_.materialIndex,e.push(i)}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let _=p,m=x;_<m;_+=3){let f=_,v=_+1,b=_+2;if(i=Sr(this,r,t,n,l,c,h,f,v,b),i)i.faceIndex=Math.floor(_/3),e.push(i)}}}}function Yf(t,e,n,i,s,r,a,o){let l;if(e.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,e.side===0,o);if(l===null)return null;Mr.copy(o),Mr.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Mr);if(c<n.near||c>n.far)return null;return{distance:c,point:Mr.clone(),object:t}}function Sr(t,e,n,i,s,r,a,o,l,c){t.getVertexAttribute("position",o,mr),t.getVertexAttribute("position",l,gr),t.getVertexAttribute("position",c,xr);let h=Yf(t,e,n,i,mr,gr,xr,rh);if(h){let u=new O;if(Un.getBarycoord(rh,mr,gr,xr,u),s)t.getVertexAttribute("uv",o,br),t.getVertexAttribute("uv",l,_r),t.getVertexAttribute("uv",c,yr),h.uv=new ut().addScaledVector(br,u.x).addScaledVector(_r,u.y).addScaledVector(yr,u.z);if(r)t.getVertexAttribute("uv1",o,br),t.getVertexAttribute("uv1",l,_r),t.getVertexAttribute("uv1",c,yr),h.uv1=new ut().addScaledVector(br,u.x).addScaledVector(_r,u.y).addScaledVector(yr,u.z);if(a){if(t.getVertexAttribute("normal",o,nh),t.getVertexAttribute("normal",l,ih),t.getVertexAttribute("normal",c,sh),h.normal=new O().addScaledVector(nh,u.x).addScaledVector(ih,u.y).addScaledVector(sh,u.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let d={a:o,b:l,c,normal:new O,materialIndex:0};Un.getNormal(mr,gr,xr,d.normal),h.face=d,h.barycoord=u}return h}class Kr extends Ne{constructor(t=null,e=1,n=1,i,s,r,a,o,l=1003,c=1003,h,u){super(null,r,a,o,l,c,i,s,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Kn extends qe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}var Xi=new oe,ah=new oe,wr=[],oh=new zn,Zf=new oe,ps=new ze,ms=new vi;class Ls extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Zf)}computeBoundingBox(){let t=this.geometry,e=this.count;if(this.boundingBox===null)this.boundingBox=new zn;if(t.boundingBox===null)t.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),oh.copy(t.boundingBox).applyMatrix4(Xi),this.boundingBox.union(oh)}computeBoundingSphere(){let t=this.geometry,e=this.count;if(this.boundingSphere===null)this.boundingSphere=new vi;if(t.boundingSphere===null)t.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Xi),ms.copy(t.boundingSphere).applyMatrix4(Xi),this.boundingSphere.union(ms)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){if(this.instanceColor===null)return e.setRGB(1,1,1);else return e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(ms.copy(this.boundingSphere),ms.applyMatrix4(n),t.ray.intersectsSphere(ms)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Xi),ah.multiplyMatrices(n,Xi),ps.matrixWorld=ah,ps.raycast(t,wr);for(let r=0,a=wr.length;r<a;r++){let o=wr[r];o.instanceId=s,o.object=this,e.push(o)}wr.length=0}}setColorAt(t,e){if(this.instanceColor===null)this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new Kr(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*t;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var ui=new vi,Jf=new ut(.5,.5),Er=new O;class fi{constructor(t=new yn,e=new yn,n=new yn,i=new yn,s=new yn,r=new yn){this.planes=[t,e,n,i,s,r]}set(t,e,n,i,s,r){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=2e3,n=!1){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],_=s[10],m=s[11],f=s[12],v=s[13],b=s[14],y=s[15];if(i[0].setComponents(l-r,d-c,m-p,y-f).normalize(),i[1].setComponents(l+r,d+c,m+p,y+f).normalize(),i[2].setComponents(l+a,d+h,m+x,y+v).normalize(),i[3].setComponents(l-a,d-h,m-x,y-v).normalize(),n)i[4].setComponents(o,u,_,b).normalize(),i[5].setComponents(l-o,d-u,m-_,y-b).normalize();else if(i[4].setComponents(l-o,d-u,m-_,y-b).normalize(),e===2e3)i[5].setComponents(l+o,d+u,m+_,y+b).normalize();else if(e===2001)i[5].setComponents(o,u,_,b).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0){if(t.boundingSphere===null)t.computeBoundingSphere();ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld)}else{let e=t.geometry;if(e.boundingSphere===null)e.computeBoundingSphere();ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(t){ui.center.set(0,0,0);let e=Jf.distanceTo(t.center);return ui.radius=.7071067811865476+e,ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Er.x=i.normal.x>0?t.max.x:t.min.x,Er.y=i.normal.y>0?t.max.y:t.min.y,Er.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Er)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var lh=new oe;class jr{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let s=e[i];if(lh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new fi;n[i].setFromProjectionMatrix(lh,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++){if(e[i]===void 0)e[i]=new fi;e[i].copy(n[i])}return this._count=t._count,this}clone(){return new jr().copy(this)}}class Qr extends Ne{constructor(t=[],e=301,n,i,s,r,a,o,l,c){super(t,e,n,i,s,r,a,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ta extends Ne{constructor(t,e,n,i,s,r,a,o,l){super(t,e,n,i,s,r,a,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ei extends Ne{constructor(t,e,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,i,s,r,a,o,c,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}}class ea extends ei{constructor(t,e=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:t,height:t,depth:1},h=[c,c,c,c,c,c];super(t,t,e,n,i,s,r,a,o,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class na extends Ne{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ni extends Me{constructor(t=1,e=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,r,s,0),p("z","y","x",1,-1,n,e,-t,r,s,1),p("x","z","y",1,1,t,n,e,i,r,2),p("x","z","y",1,-1,t,n,-e,i,r,3),p("x","y","z",1,-1,t,e,n,i,s,4),p("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(h,2));function p(x,_,m,f,v,b,y,S,w,g,M){let A=b/w,I=y/g,C=b/2,L=y/2,U=S/2,D=w+1,k=g+1,X=0,z=0,Z=new O;for(let H=0;H<k;H++){let Y=H*I-L;for(let ct=0;ct<D;ct++){let ot=ct*A-C;Z[x]=ot*f,Z[_]=Y*v,Z[m]=U,l.push(Z.x,Z.y,Z.z),Z[x]=0,Z[_]=0,Z[m]=S>0?1:-1,c.push(Z.x,Z.y,Z.z),h.push(ct/w),h.push(1-H/g),X+=1}}for(let H=0;H<g;H++)for(let Y=0;Y<w;Y++){let ct=u+Y+D*H,ot=u+Y+D*(H+1),et=u+(Y+1)+D*(H+1),at=u+(Y+1)+D*H;o.push(ct,ot,at),o.push(ot,et,at),z+=6}a.addGroup(d,z,M),d+=z,u+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Hn extends Me{constructor(t=1,e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],u=[],d=[],p=0,x=[],_=n/2,m=0;if(f(),r===!1){if(t>0)v(!0);if(e>0)v(!1)}this.setIndex(c),this.setAttribute("position",new me(h,3)),this.setAttribute("normal",new me(u,3)),this.setAttribute("uv",new me(d,2));function f(){let b=new O,y=new O,S=0,w=(e-t)/n;for(let g=0;g<=s;g++){let M=[],A=g/s,I=A*(e-t)+t;for(let C=0;C<=i;C++){let L=C/i,U=L*o+a,D=Math.sin(U),k=Math.cos(U);y.x=I*D,y.y=-A*n+_,y.z=I*k,h.push(y.x,y.y,y.z),b.set(D,w,k).normalize(),u.push(b.x,b.y,b.z),d.push(L,1-A),M.push(p++)}x.push(M)}for(let g=0;g<i;g++)for(let M=0;M<s;M++){let A=x[M][g],I=x[M+1][g],C=x[M+1][g+1],L=x[M][g+1];if(t>0||M!==0)c.push(A,I,L),S+=3;if(e>0||M!==s-1)c.push(I,C,L),S+=3}l.addGroup(m,S,0),m+=S}function v(b){let y=p,S=new ut,w=new O,g=0,M=b===!0?t:e,A=b===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,_*A,0),u.push(0,A,0),d.push(.5,.5),p++;let I=p;for(let C=0;C<=i;C++){let U=C/i*o+a,D=Math.cos(U),k=Math.sin(U);w.x=M*k,w.y=_*A,w.z=M*D,h.push(w.x,w.y,w.z),u.push(0,A,0),S.x=D*.5+.5,S.y=k*.5*A+.5,d.push(S.x,S.y),p++}for(let C=0;C<i;C++){let L=y+C,U=I+C;if(b===!0)c.push(U,U+1,L);else c.push(U+1,U,L);g+=3}l.addGroup(m,g,b===!0?1:2),m+=g}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ds extends Hn{constructor(t=1,e=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ds(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ia extends Me{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(s.slice(),3)),this.setAttribute("uv",new me(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(f){let v=new O,b=new O,y=new O;for(let S=0;S<e.length;S+=3)d(e[S+0],v),d(e[S+1],b),d(e[S+2],y),o(v,b,y,f)}function o(f,v,b,y){let S=y+1,w=[];for(let g=0;g<=S;g++){w[g]=[];let M=f.clone().lerp(b,g/S),A=v.clone().lerp(b,g/S),I=S-g;for(let C=0;C<=I;C++)if(C===0&&g===S)w[g][C]=M;else w[g][C]=M.clone().lerp(A,C/I)}for(let g=0;g<S;g++)for(let M=0;M<2*(S-g)-1;M++){let A=Math.floor(M/2);if(M%2===0)u(w[g][A+1]),u(w[g+1][A]),u(w[g][A]);else u(w[g][A+1]),u(w[g+1][A+1]),u(w[g+1][A])}}function l(f){let v=new O;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(f),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function c(){let f=new O;for(let v=0;v<s.length;v+=3){f.x=s[v+0],f.y=s[v+1],f.z=s[v+2];let b=_(f)/2/Math.PI+.5,y=m(f)/Math.PI+.5;r.push(b,1-y)}p(),h()}function h(){for(let f=0;f<r.length;f+=6){let v=r[f+0],b=r[f+2],y=r[f+4],S=Math.max(v,b,y),w=Math.min(v,b,y);if(S>.9&&w<.1){if(v<.2)r[f+0]+=1;if(b<.2)r[f+2]+=1;if(y<.2)r[f+4]+=1}}}function u(f){s.push(f.x,f.y,f.z)}function d(f,v){let b=f*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function p(){let f=new O,v=new O,b=new O,y=new O,S=new ut,w=new ut,g=new ut;for(let M=0,A=0;M<s.length;M+=9,A+=6){f.set(s[M+0],s[M+1],s[M+2]),v.set(s[M+3],s[M+4],s[M+5]),b.set(s[M+6],s[M+7],s[M+8]),S.set(r[A+0],r[A+1]),w.set(r[A+2],r[A+3]),g.set(r[A+4],r[A+5]),y.copy(f).add(v).add(b).divideScalar(3);let I=_(y);x(S,A+0,f,I),x(w,A+2,v,I),x(g,A+4,b,I)}}function x(f,v,b,y){if(y<0&&f.x===1)r[v]=f.x-1;if(b.x===0&&b.z===0)r[v]=y/2/Math.PI+.5}function _(f){return Math.atan2(f.z,-f.x)}function m(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ia(t.vertices,t.indices,t.radius,t.detail)}}class Ns extends ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ns(t.radius,t.detail)}}class rn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(i),e.push(s),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,s=n.length,r;if(e)r=e;else r=t*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],u=n[i+1]-c,d=(r-c)/u;return(i+d)/(s-1)}getTangent(t,e){let i=t-1e-4,s=t+1e-4;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=e||(r.isVector2?new ut:new O);return o.copy(a).sub(r).normalize(),o}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new O,i=[],s=[],r=[],a=new O,o=new oe;for(let d=0;d<=t;d++){let p=d/t;i[d]=this.getTangentAt(p,new O)}s[0]=new O,r[0]=new O;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),u=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(u<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(i[d-1],i[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ie(i[d-1].dot(i[d]),-1,1));s[d].applyMatrix4(o.makeRotationAxis(a,p))}r[d].crossVectors(i[d],s[d])}if(e===!0){let d=Math.acos(ie(s[0].dot(s[t]),-1,1));if(d/=t,i[0].dot(a.crossVectors(s[0],s[t]))>0)d=-d;for(let p=1;p<=t;p++)s[p].applyMatrix4(o.makeRotationAxis(i[p],d*p)),r[p].crossVectors(i[p],s[p])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}}class Us extends rn{constructor(t=0,e=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(t,e=new ut){let n=e,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+t*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=o-this.aX,d=l-this.aY;o=u*c-d*h+this.aX,l=u*h+d*c+this.aY}return n.set(o,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Il extends Us{constructor(t,e,n,i,s,r){super(t,e,n,n,i,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let t=0,e=0,n=0,i=0;function s(r,a,o,l){t=r,e=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return t+e*r+n*a+i*o}}}var ch=new O,hh=new O,uo=new Pl,fo=new Pl,po=new Pl;class Ll extends rn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new O){let n=e,i=this.points,s=i.length,r=(s-(this.closed?0:1))*t,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else hh.subVectors(i[0],i[1]).add(i[0]),l=hh;let h=i[a%s],u=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else ch.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=ch;if(this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(c),d);if(x<1e-4)x=1;if(p<1e-4)p=x;if(_<1e-4)_=x;uo.initNonuniformCatmullRom(l.x,h.x,u.x,c.x,p,x,_),fo.initNonuniformCatmullRom(l.y,h.y,u.y,c.y,p,x,_),po.initNonuniformCatmullRom(l.z,h.z,u.z,c.z,p,x,_)}else if(this.curveType==="catmullrom")uo.initCatmullRom(l.x,h.x,u.x,c.x,this.tension),fo.initCatmullRom(l.y,h.y,u.y,c.y,this.tension),po.initCatmullRom(l.z,h.z,u.z,c.z,this.tension);return n.set(uo.calc(o),fo.calc(o),po.calc(o)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new O().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uh(t,e,n,i,s){let r=(i-e)*.5,a=(s-n)*.5,o=t*t,l=t*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*t+n}function Kf(t,e){let n=1-t;return n*n*e}function jf(t,e){return 2*(1-t)*t*e}function Qf(t,e){return t*t*e}function xs(t,e,n,i){return Kf(t,e)+jf(t,n)+Qf(t,i)}function tp(t,e){let n=1-t;return n*n*n*e}function ep(t,e){let n=1-t;return 3*n*n*t*e}function np(t,e){return 3*(1-t)*t*t*e}function ip(t,e){return t*t*t*e}function bs(t,e,n,i,s){return tp(t,e)+ep(t,n)+np(t,i)+ip(t,s)}class sa extends rn{constructor(t=new ut,e=new ut,n=new ut,i=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(bs(t,i.x,s.x,r.x,a.x),bs(t,i.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Dl extends rn{constructor(t=new O,e=new O,n=new O,i=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(bs(t,i.x,s.x,r.x,a.x),bs(t,i.y,s.y,r.y,a.y),bs(t,i.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ra extends rn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nl extends rn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;if(t===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1);return n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class aa extends rn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(xs(t,i.x,s.x,r.x),xs(t,i.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ul extends rn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,i=this.v0,s=this.v1,r=this.v2;return n.set(xs(t,i.x,s.x,r.x),xs(t,i.y,s.y,r.y),xs(t,i.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class oa extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,i=this.points,s=(i.length-1)*t,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(uh(a,o.x,l.x,c.x,h.x),uh(a,o.y,l.y,c.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ut().fromArray(i))}return this}}var go=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Ll,CubicBezierCurve:sa,CubicBezierCurve3:Dl,EllipseCurve:Us,LineCurve:ra,LineCurve3:Nl,QuadraticBezierCurve:aa,QuadraticBezierCurve3:Ul,SplineCurve:oa});class Fl extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));if(this.autoClose)e.push(e[0]);return e}getPoints(t=12){let e=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;e.push(c),n=c}}if(this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0]))e.push(e[0]);return e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new go[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Dr extends Fl{constructor(t){if(super(),this.type="Path",this.currentPoint=new ut,t)this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ra(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let s=new aa(this.currentPoint.clone(),new ut(t,e),new ut(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,s,r){let a=new sa(this.currentPoint.clone(),new ut(t,e),new ut(n,i),new ut(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+a,e+o,n,i,s,r),this}absarc(t,e,n,i,s,r){return this.absellipse(t,e,n,n,i,s,r),this}ellipse(t,e,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+l,e+c,n,i,s,r,a,o),this}absellipse(t,e,n,i,s,r,a,o){let l=new Us(t,e,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fs extends Dr{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Dr().fromJSON(i))}return this}}function sp(t,e,n=2){let i=e&&e.length,s=i?e[0]*n:t.length,r=vu(t,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=cp(t,e,r,n);if(t.length>80*n){o=t[0],l=t[1];let h=o,u=l;for(let d=n;d<s;d+=n){let p=t[d],x=t[d+1];if(p<o)o=p;if(x<l)l=x;if(p>h)h=p;if(x>u)u=x}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ys(r,a,n,o,l,c,0),a}function vu(t,e,n,i,s){let r;if(s===yp(t,e,n,i)>0)for(let a=e;a<n;a+=i)r=dh(a/i|0,t[a],t[a+1],r);else for(let a=n-i;a>=e;a-=i)r=dh(a/i|0,t[a],t[a+1],r);if(r&&Ki(r,r.next))Ms(r),r=r.next;return r}function pi(t,e){if(!t)return t;if(!e)e=t;let n=t,i;do if(i=!1,!n.steiner&&(Ki(n,n.next)||ye(n.prev,n,n.next)===0)){if(Ms(n),n=e=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==e);return e}function ys(t,e,n,i,s,r,a){if(!t)return;if(!a&&r)pp(t,i,s,r);let o=t;while(t.prev!==t.next){let l=t.prev,c=t.next;if(r?ap(t,i,s,r):rp(t)){e.push(l.i,t.i,c.i),Ms(t),t=c.next,o=c.next;continue}if(t=c,t===o){if(!a)ys(pi(t),e,n,i,s,r,1);else if(a===1)t=op(pi(t),e),ys(t,e,n,i,s,r,2);else if(a===2)lp(t,e,n,i,s,r);break}}}function rp(t){let e=t.prev,n=t,i=t.next;if(ye(e,n,i)>=0)return!1;let s=e.x,r=n.x,a=i.x,o=e.y,l=n.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),p=Math.max(o,l,c),x=i.next;while(x!==e){if(x.x>=h&&x.x<=d&&x.y>=u&&x.y<=p&&gs(s,o,r,l,a,c,x.x,x.y)&&ye(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function ap(t,e,n,i){let s=t.prev,r=t,a=t.next;if(ye(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=Math.min(o,l,c),x=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),f=xo(p,x,e,n,i),v=xo(_,m,e,n,i),{prevZ:b,nextZ:y}=t;while(b&&b.z>=f&&y&&y.z<=v){if(b.x>=p&&b.x<=_&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&gs(o,h,l,u,c,d,b.x,b.y)&&ye(b.prev,b,b.next)>=0)return!1;if(b=b.prevZ,y.x>=p&&y.x<=_&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&gs(o,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(b&&b.z>=f){if(b.x>=p&&b.x<=_&&b.y>=x&&b.y<=m&&b!==s&&b!==a&&gs(o,h,l,u,c,d,b.x,b.y)&&ye(b.prev,b,b.next)>=0)return!1;b=b.prevZ}while(y&&y.z<=v){if(y.x>=p&&y.x<=_&&y.y>=x&&y.y<=m&&y!==s&&y!==a&&gs(o,h,l,u,c,d,y.x,y.y)&&ye(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function op(t,e){let n=t;do{let i=n.prev,s=n.next.next;if(!Ki(i,s)&&Su(i,n,n.next,s)&&vs(i,s)&&vs(s,i))e.push(i.i,n.i,s.i),Ms(n),Ms(n.next),n=t=s;n=n.next}while(n!==t);return pi(n)}function lp(t,e,n,i,s,r){let a=t;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&xp(a,o)){let l=wu(a,o);a=pi(a,a.next),l=pi(l,l.next),ys(a,e,n,i,s,r,0),ys(l,e,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==t)}function cp(t,e,n,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:t.length,c=vu(t,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(gp(c))}s.sort(hp);for(let r=0;r<s.length;r++)n=up(s[r],n);return n}function hp(t,e){let n=t.x-e.x;if(n===0){if(n=t.y-e.y,n===0){let i=(t.next.y-t.y)/(t.next.x-t.x),s=(e.next.y-e.y)/(e.next.x-e.x);n=i-s}}return n}function up(t,e){let n=dp(t,e);if(!n)return e;let i=wu(n,t);return pi(i,i.next),pi(n,n.next)}function dp(t,e){let n=e,{x:i,y:s}=t,r=-1/0,a;if(Ki(t,n))return n;do{if(Ki(t,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let u=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(u<=i&&u>r){if(r=u,a=n.x<n.next.x?n:n.next,u===i)return a}}n=n.next}while(n!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&Mu(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let u=Math.abs(s-n.y)/(i-n.x);if(vs(n,t)&&(u<h||u===h&&(n.x>a.x||n.x===a.x&&fp(a,n))))a=n,h=u}n=n.next}while(n!==o);return a}function fp(t,e){return ye(t.prev,t,e.prev)<0&&ye(e.next,t,t.next)<0}function pp(t,e,n,i){let s=t;do{if(s.z===0)s.z=xo(s.x,s.y,e,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==t);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(t){let e,n=1;do{let i=t,s;t=null;let r=null;e=0;while(i){e++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else t=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(e>1);return t}function xo(t,e,n,i,s){return t=(t-n)*s|0,e=(e-i)*s|0,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t|e<<1}function gp(t){let e=t,n=t;do{if(e.x<n.x||e.x===n.x&&e.y<n.y)n=e;e=e.next}while(e!==t);return n}function Mu(t,e,n,i,s,r,a,o){return(s-a)*(e-o)>=(t-a)*(r-o)&&(t-a)*(i-o)>=(n-a)*(e-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function gs(t,e,n,i,s,r,a,o){return!(t===a&&e===o)&&Mu(t,e,n,i,s,r,a,o)}function xp(t,e){return t.next.i!==e.i&&t.prev.i!==e.i&&!bp(t,e)&&(vs(t,e)&&vs(e,t)&&_p(t,e)&&(ye(t.prev,t,e.prev)||ye(t,e.prev,e))||Ki(t,e)&&ye(t.prev,t,t.next)>0&&ye(e.prev,e,e.next)>0)}function ye(t,e,n){return(e.y-t.y)*(n.x-e.x)-(e.x-t.x)*(n.y-e.y)}function Ki(t,e){return t.x===e.x&&t.y===e.y}function Su(t,e,n,i){let s=Ar(ye(t,e,n)),r=Ar(ye(t,e,i)),a=Ar(ye(n,i,t)),o=Ar(ye(n,i,e));if(s!==r&&a!==o)return!0;if(s===0&&Tr(t,n,e))return!0;if(r===0&&Tr(t,i,e))return!0;if(a===0&&Tr(n,t,i))return!0;if(o===0&&Tr(n,e,i))return!0;return!1}function Tr(t,e,n){return e.x<=Math.max(t.x,n.x)&&e.x>=Math.min(t.x,n.x)&&e.y<=Math.max(t.y,n.y)&&e.y>=Math.min(t.y,n.y)}function Ar(t){return t>0?1:t<0?-1:0}function bp(t,e){let n=t;do{if(n.i!==t.i&&n.next.i!==t.i&&n.i!==e.i&&n.next.i!==e.i&&Su(n,n.next,t,e))return!0;n=n.next}while(n!==t);return!1}function vs(t,e){return ye(t.prev,t,t.next)<0?ye(t,e,t.next)>=0&&ye(t,t.prev,e)>=0:ye(t,e,t.prev)<0||ye(t,t.next,e)<0}function _p(t,e){let n=t,i=!1,s=(t.x+e.x)/2,r=(t.y+e.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==t);return i}function wu(t,e){let n=bo(t.i,t.x,t.y),i=bo(e.i,e.x,e.y),s=t.next,r=e.prev;return t.next=e,e.prev=t,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function dh(t,e,n,i){let s=bo(t,e,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ms(t){if(t.next.prev=t.prev,t.prev.next=t.next,t.prevZ)t.prevZ.nextZ=t.nextZ;if(t.nextZ)t.nextZ.prevZ=t.prevZ}function bo(t,e,n){return{i:t,x:e,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(t,e,n,i){let s=0;for(let r=e,a=n-i;r<n;r+=i)s+=(t[a]-t[r])*(t[r+1]+t[a+1]),a=r;return s}class Eu{static triangulate(t,e,n=2){return sp(t,e,n)}}class di{static area(t){let e=t.length,n=0;for(let i=e-1,s=0;s<e;i=s++)n+=t[i].x*t[s].y-t[s].x*t[i].y;return n*.5}static isClockWise(t){return di.area(t)<0}static triangulateShape(t,e){let n=[],i=[],s=[];fh(t),ph(n,t);let r=t.length;e.forEach(fh);for(let o=0;o<e.length;o++)i.push(r),r+=e[o].length,ph(n,e[o]);let a=Eu.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function fh(t){let e=t.length;if(e>2&&t[e-1].equals(t[0]))t.pop()}function ph(t,e){for(let n=0;n<e.length;n++)t.push(e[n].x),t.push(e[n].y)}class Os extends Me{constructor(t=new Fs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],s=[];for(let a=0,o=t.length;a<o;a++){let l=t[a];r(l)}this.setAttribute("position",new me(i,3)),this.setAttribute("uv",new me(s,2)),this.computeVertexNormals();function r(a){let o=[],l=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,f=e.UVGenerator!==void 0?e.UVGenerator:vp,v,b=!1,y,S,w,g;if(m){v=m.getSpacedPoints(c),b=!0,u=!1;let P=m.isCatmullRomCurve3?m.closed:!1;y=m.computeFrenetFrames(c,P),S=new O,w=new O,g=new O}if(!u)_=0,d=0,p=0,x=0;let M=a.extractPoints(l),{shape:A,holes:I}=M;if(!di.isClockWise(A))A=A.reverse();for(let P=0,K=I.length;P<K;P++){let G=I[P];if(di.isClockWise(G))I[P]=G.reverse()}function L(P){let j=P[0];for(let it=1;it<=P.length;it++){let vt=it%P.length,yt=P[vt],zt=yt.x-j.x,Rt=yt.y-j.y,Ft=zt*zt+Rt*Rt,F=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(j.x),Math.abs(j.y)),he=10000000000000001e-36*F*F;if(Ft<=he){P.splice(vt,1),it--;continue}j=yt}}L(A),I.forEach(L);let U=I.length,D=A;for(let P=0;P<U;P++){let K=I[P];A=A.concat(K)}function k(P,K,G){if(!K)Xt("ExtrudeGeometry: vec does not exist");return P.clone().addScaledVector(K,G)}let X=A.length;function z(P,K,G){let j,it,vt,yt=P.x-K.x,zt=P.y-K.y,Rt=G.x-P.x,Ft=G.y-P.y,F=yt*yt+zt*zt,he=yt*Ft-zt*Rt;if(Math.abs(he)>Number.EPSILON){let $t=Math.sqrt(F),ue=Math.sqrt(Rt*Rt+Ft*Ft),gt=K.x-zt/$t,de=K.y+yt/$t,Wt=G.x-Ft/ue,Kt=G.y+Rt/ue,Te=((Wt-gt)*Ft-(Kt-de)*Rt)/(yt*Ft-zt*Rt);j=gt+yt*Te-P.x,it=de+zt*Te-P.y;let R=j*j+it*it;if(R<=2)return new ut(j,it);else vt=Math.sqrt(R/2)}else{let $t=!1;if(yt>Number.EPSILON){if(Rt>Number.EPSILON)$t=!0}else if(yt<-Number.EPSILON){if(Rt<-Number.EPSILON)$t=!0}else if(Math.sign(zt)===Math.sign(Ft))$t=!0;if($t)j=-zt,it=yt,vt=Math.sqrt(F);else j=yt,it=zt,vt=Math.sqrt(F/2)}return new ut(j/vt,it/vt)}let Z=[];for(let P=0,K=D.length,G=K-1,j=P+1;P<K;P++,G++,j++){if(G===K)G=0;if(j===K)j=0;Z[P]=z(D[P],D[G],D[j])}let H=[],Y,ct=Z.concat();for(let P=0,K=U;P<K;P++){let G=I[P];Y=[];for(let j=0,it=G.length,vt=it-1,yt=j+1;j<it;j++,vt++,yt++){if(vt===it)vt=0;if(yt===it)yt=0;Y[j]=z(G[j],G[vt],G[yt])}H.push(Y),ct=ct.concat(Y)}let ot;if(_===0)ot=di.triangulateShape(D,I);else{let P=[],K=[];for(let G=0;G<_;G++){let j=G/_,it=d*Math.cos(j*Math.PI/2),vt=p*Math.sin(j*Math.PI/2)+x;for(let yt=0,zt=D.length;yt<zt;yt++){let Rt=k(D[yt],Z[yt],vt);if(mt(Rt.x,Rt.y,-it),j===0)P.push(Rt)}for(let yt=0,zt=U;yt<zt;yt++){let Rt=I[yt];Y=H[yt];let Ft=[];for(let F=0,he=Rt.length;F<he;F++){let $t=k(Rt[F],Y[F],vt);if(mt($t.x,$t.y,-it),j===0)Ft.push($t)}if(j===0)K.push(Ft)}}ot=di.triangulateShape(P,K)}let et=ot.length,at=p+x;for(let P=0;P<X;P++){let K=u?k(A[P],ct[P],at):A[P];if(!b)mt(K.x,K.y,0);else w.copy(y.normals[0]).multiplyScalar(K.x),S.copy(y.binormals[0]).multiplyScalar(K.y),g.copy(v[0]).add(w).add(S),mt(g.x,g.y,g.z)}for(let P=1;P<=c;P++)for(let K=0;K<X;K++){let G=u?k(A[K],ct[K],at):A[K];if(!b)mt(G.x,G.y,h/c*P);else w.copy(y.normals[P]).multiplyScalar(G.x),S.copy(y.binormals[P]).multiplyScalar(G.y),g.copy(v[P]).add(w).add(S),mt(g.x,g.y,g.z)}for(let P=_-1;P>=0;P--){let K=P/_,G=d*Math.cos(K*Math.PI/2),j=p*Math.sin(K*Math.PI/2)+x;for(let it=0,vt=D.length;it<vt;it++){let yt=k(D[it],Z[it],j);mt(yt.x,yt.y,h+G)}for(let it=0,vt=I.length;it<vt;it++){let yt=I[it];Y=H[it];for(let zt=0,Rt=yt.length;zt<Rt;zt++){let Ft=k(yt[zt],Y[zt],j);if(!b)mt(Ft.x,Ft.y,h+G);else mt(Ft.x,Ft.y+v[c-1].y,v[c-1].x+G)}}}Et(),It();function Et(){let P=i.length/3;if(u){let K=0,G=X*K;for(let j=0;j<et;j++){let it=ot[j];jt(it[2]+G,it[1]+G,it[0]+G)}K=c+_*2,G=X*K;for(let j=0;j<et;j++){let it=ot[j];jt(it[0]+G,it[1]+G,it[2]+G)}}else{for(let K=0;K<et;K++){let G=ot[K];jt(G[2],G[1],G[0])}for(let K=0;K<et;K++){let G=ot[K];jt(G[0]+X*c,G[1]+X*c,G[2]+X*c)}}n.addGroup(P,i.length/3-P,0)}function It(){let P=i.length/3,K=0;Dt(D,K),K+=D.length;for(let G=0,j=I.length;G<j;G++){let it=I[G];Dt(it,K),K+=it.length}n.addGroup(P,i.length/3-P,1)}function Dt(P,K){let G=P.length;while(--G>=0){let j=G,it=G-1;if(it<0)it=P.length-1;for(let vt=0,yt=c+_*2;vt<yt;vt++){let zt=X*vt,Rt=X*(vt+1),Ft=K+j+zt,F=K+it+zt,he=K+it+Rt,$t=K+j+Rt;Vt(Ft,F,he,$t)}}}function mt(P,K,G){o.push(P),o.push(K),o.push(G)}function jt(P,K,G){Pt(P),Pt(K),Pt(G);let j=i.length/3,it=f.generateTopUV(n,i,j-3,j-2,j-1);Zt(it[0]),Zt(it[1]),Zt(it[2])}function Vt(P,K,G,j){Pt(P),Pt(K),Pt(j),Pt(K),Pt(G),Pt(j);let it=i.length/3,vt=f.generateSideWallUV(n,i,it-6,it-3,it-2,it-1);Zt(vt[0]),Zt(vt[1]),Zt(vt[3]),Zt(vt[1]),Zt(vt[2]),Zt(vt[3])}function Pt(P){i.push(o[P*3+0]),i.push(o[P*3+1]),i.push(o[P*3+2])}function Zt(P){s.push(P.x),s.push(P.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Mp(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}let i=t.options.extrudePath;if(i!==void 0)t.options.extrudePath=new go[i.type]().fromJSON(i);return new Os(n,t.options)}}var vp={generateTopUV:function(t,e,n,i,s){let r=e[n*3],a=e[n*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(t,e,n,i,s,r){let a=e[n*3],o=e[n*3+1],l=e[n*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],x=e[s*3+2],_=e[r*3],m=e[r*3+1],f=e[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ut(a,1-l),new ut(c,1-u),new ut(d,1-x),new ut(_,1-f)];else return[new ut(o,1-l),new ut(h,1-u),new ut(p,1-x),new ut(m,1-f)]}};function Mp(t,e,n){if(n.shapes=[],Array.isArray(t))for(let i=0,s=t.length;i<s;i++){let r=t[i];n.shapes.push(r.uuid)}else n.shapes.push(t.uuid);if(n.options=Object.assign({},e),e.extrudePath!==void 0)n.options.extrudePath=e.extrudePath.toJSON();return n}class Mi extends Me{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,r=e/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=t/a,u=e/o,d=[],p=[],x=[],_=[];for(let m=0;m<c;m++){let f=m*u-r;for(let v=0;v<l;v++){let b=v*h-s;p.push(b,-f,0),x.push(0,0,1),_.push(v/a),_.push(1-m/o)}}for(let m=0;m<o;m++)for(let f=0;f<a;f++){let v=f+l*m,b=f+l*(m+1),y=f+1+l*(m+1),S=f+1+l*m;d.push(v,b,S),d.push(b,y,S)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bs extends Me{constructor(t=1,e=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new O,u=new O,d=[],p=[],x=[],_=[];for(let m=0;m<=n;m++){let f=[],v=m/n,b=r+v*a,y=t*Math.cos(b),S=Math.sqrt(t*t-y*y),w=0;if(m===0&&r===0)w=.5/e;else if(m===n&&o===Math.PI)w=-.5/e;for(let g=0;g<=e;g++){let M=g/e,A=i+M*s;h.x=-S*Math.cos(A),h.y=y,h.z=S*Math.sin(A),p.push(h.x,h.y,h.z),u.copy(h).normalize(),x.push(u.x,u.y,u.z),_.push(M+w,1-v),f.push(l++)}c.push(f)}for(let m=0;m<n;m++)for(let f=0;f<e;f++){let v=c[m][f+1],b=c[m][f],y=c[m+1][f],S=c[m+1][f+1];if(m!==0||r>0)d.push(v,b,S);if(m!==n-1||o<Math.PI)d.push(b,y,S)}this.setIndex(d),this.setAttribute("position",new me(p,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}function Si(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];if(mh(s))if(s.isRenderTargetTexture)qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null;else e[n][i]=s.clone();else if(Array.isArray(s))if(mh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function He(t){let e={};for(let n=0;n<t.length;n++){let i=Si(t[n]);for(let s in i)e[s]=i[s]}return e}function mh(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Sp(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ol(t){let e=t.getRenderTarget();if(e===null)return t.outputColorSpace;if(e.isXRRenderTarget===!0)return e.texture.colorSpace;return re.workingColorSpace}var Tu={clone:Si,merge:He},wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ep=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends ti{constructor(t){if(super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wp,this.fragmentShader=Ep,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0)this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Si(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)e.uniforms[i]={type:"t",value:r.toJSON(t).uuid};else if(r&&r.isColor)e.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)e.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)e.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)e.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)e.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)e.uniforms[i]={type:"m4",value:r.toArray()};else e.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)e.defines=this.defines;e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)e.extensions=n;return e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Lt().setHex(i.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(i.value);break;case"v3":this.uniforms[n].value=new O().fromArray(i.value);break;case"v4":this.uniforms[n].value=new _e().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Jt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new oe().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0)this.defines=t.defines;if(t.vertexShader!==void 0)this.vertexShader=t.vertexShader;if(t.fragmentShader!==void 0)this.fragmentShader=t.fragmentShader;if(t.glslVersion!==void 0)this.glslVersion=t.glslVersion;if(t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];if(t.lights!==void 0)this.lights=t.lights;if(t.clipping!==void 0)this.clipping=t.clipping;return this}}class Bl extends Gn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class la extends ti{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Lt(16777215),this.specular=new Lt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class wi extends ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ks extends ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class kl extends ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function qi(t,e){if(!t||t.constructor===e)return t;if(typeof e.BYTES_PER_ELEMENT==="number")return new e(t);return Array.prototype.slice.call(t)}function Rr(t){return t!==void 0&&t.inTangents!==void 0&&t.outTangents!==void 0}class Ei{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let r;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=e[++n],t<i)break t}r=e.length;break e}if(!(t>=s)){let a=e[1];if(t<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=e[--n-1],t>=s)break t}r=n,n=0;break e}break n}while(n<r){let a=n+r>>>1;if(t<e[a])r=a;else n=a+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let r=0;r!==i;++r)e[r]=n[s+r];return e}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class zl extends Ei{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,r=t+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=t,a=2*e-n;break;case 2402:s=i.length-2,a=e+i[s]-i[s+1];break;default:s=t,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=t,o=2*n-e;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=t-1,o=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(i-e),x=p*p,_=x*p,m=-u*_+2*u*x-u*p,f=(1+u)*_+(-1.5-2*u)*x+(-.5+u)*p+1,v=(-1-d)*_+(1.5+d)*x+.5*p,b=d*_-d*x;for(let y=0;y!==a;++y)s[y]=m*r[c+y]+f*r[l+y]+v*r[o+y]+b*r[h+y];return s}}class Hl extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=(n-e)/(i-e),h=1-c;for(let u=0;u!==a;++u)s[u]=r[l+u]*h+r[o+u]*c;return s}}class Gl extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Vl extends Ei{interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=t*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let p=(n-e)/(i-e),x=1-p;for(let _=0;_!==a;++_)s[_]=r[l+_]*x+r[o+_]*p;return s}let u=a*2,d=t-1;for(let p=0;p!==a;++p){let x=r[l+p],_=r[o+p],m=d*u+p*2,f=h[m],v=h[m+1],b=t*u+p*2,y=c[b],S=c[b+1],w=Ap(n,e,f,y,i);s[p]=Au(w,x,v,S,_)}return s}}function Au(t,e,n,i,s){let r=1-t;return r*r*r*e+3*r*r*t*n+3*r*t*t*i+t*t*t*s}function Tp(t,e,n,i,s){let r=1-t;return 3*r*r*(n-e)+6*r*t*(i-n)+3*t*t*(s-i)}function Ap(t,e,n,i,s){let r=(t-e)/(s-e);for(let a=0;a<8;a++){let o=Au(r,e,n,i,s)-t;if(Math.abs(o)<1e-10)break;let l=Tp(r,e,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class an{constructor(t,e,n,i){if(t===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qi(e,this.TimeBufferType),this.values=qi(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qi(t.times,Array),values:qi(t.values,Array)};let i=t.getInterpolation();if(i!==t.DefaultInterpolation)n.interpolation=i;if(Rr(t.settings))n.settings={inTangents:qi(t.settings.inTangents,Array),outTangents:qi(t.settings.outTangents,Array)}}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vl(this.times,this.values,this.getValueSize(),t);if(this.settings)e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents;return e}setInterpolation(t){let e;switch(t){case 2300:e=this.InterpolantFactoryMethodDiscrete;break;case 2301:e=this.InterpolantFactoryMethodLinear;break;case 2302:e=this.InterpolantFactoryMethodSmooth;break;case 2303:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;if(Rr(this.settings))gh(this.settings.inTangents,t),gh(this.settings.outTangents,t)}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;if(Rr(this.settings))xh(this.settings.inTangents,t),xh(this.settings.outTangents,t)}return this}trim(t,e){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<t)++s;while(r!==-1&&n[r]>e)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let t=!0,e=this.getValueSize();if(e-Math.floor(e)!==0)Xt("KeyframeTrack: Invalid value size in track.",this),t=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Xt("KeyframeTrack: Track is empty.",this),t=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Xt("KeyframeTrack: Time is not a valid number.",this,a,o),t=!1;break}if(r!==null&&r>o){Xt("KeyframeTrack: Out of order keys.",this,a,o,r),t=!1;break}r=o}if(i!==void 0){if(Af(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Xt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=t.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=t[a],c=t[a+1];if(l!==c&&(a!==1||l!==t[0]))if(!i){let h=a*n,u=h-n,d=h+n;for(let p=0;p!==n;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[d+p]){o=!0;break}}}else o=!0;if(o){if(a!==r){t[r]=t[a];let h=a*n,u=r*n;for(let d=0;d!==n;++d)e[u+d]=e[h+d]}++r}}if(s>0){t[r]=t[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)e[o+l]=e[a+l];++r}if(r!==t.length)this.times=t.slice(0,r),this.values=e.slice(0,r*n);else this.times=t,this.values=e;return this}clone(){let t=this.times.slice(),e=this.values.slice(),i=new this.constructor(this.name,t,e);if(i.createInterpolant=this.createInterpolant,Rr(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function gh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]+=e}function xh(t,e){for(let n=0,i=t.length;n!==i;n+=2)t[n]*=e}an.prototype.ValueTypeName="";an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=2301;class Ti extends an{constructor(t,e,n){super(t,e,n)}}Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=2300;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;class Wl extends an{constructor(t,e,n,i){super(t,e,n,i)}}Wl.prototype.ValueTypeName="color";class Xl extends an{constructor(t,e,n,i){super(t,e,n,i)}}Xl.prototype.ValueTypeName="number";class ql extends Ei{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-e)/(i-e),l=t*a;for(let c=l+a;l!==c;l+=4)ke.slerpFlat(s,0,r,l-a,r,l,o);return s}}class ca extends an{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}}ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;class Ai extends an{constructor(t,e,n){super(t,e,n)}}Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=2300;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;class $l extends an{constructor(t,e,n,i){super(t,e,n,i)}}$l.prototype.ValueTypeName="vector";class Yl{constructor(t,e,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global)d.lastIndex=0;if(d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Ru=new Yl;class Zl{constructor(t){if(this.manager=t!==void 0?t:Ru,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}Zl.DEFAULT_MATERIAL_NAME="__DEFAULT";class ha extends $e{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}}class ua extends ha{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}}var mo=new oe,bh=new O,_h=new O;class Jl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new _e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bh.setFromMatrixPosition(t.matrixWorld),e.position.copy(bh),_h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_h),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mo,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(t.coordinateSystem===2001||t.reversedDepth)e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1);else e.set(.5*r,0,0,.5*r+o,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1);e.multiply(mo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}var Cr=new O,Ir=new ke,_n=new O;class da extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.matrixWorld.decompose(Cr,Ir,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Cr,Ir,_n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);if(this.matrixWorld.decompose(Cr,Ir,_n),_n.x===1&&_n.y===1&&_n.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(Cr,Ir,_n.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Jn=new O,yh=new ut,vh=new ut;class We extends da{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,yh,vh),e.subVectors(vh,yh)}setViewOffset(t,e,n,i,s,r){if(this.aspect=t/e,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,e-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=t*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null)e.object.view=Object.assign({},this.view);return e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}class fa extends da{constructor(t=-1,e=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,r=n+t,a=i+e,o=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);if(e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null)e.object.view=Object.assign({},this.view);return e}}class Cu extends Jl{constructor(){super(new fa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class pa extends ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new Cu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}}var $i=-90,Yi=1;class zs extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new We($i,Yi,t,e);i.layers=this.layers,this.add(i);let s=new We($i,Yi,t,e);s.layers=this.layers,this.add(s);let r=new We($i,Yi,t,e);r.layers=this.layers,this.add(r);let a=new We($i,Yi,t,e);a.layers=this.layers,this.add(a);let o=new We($i,Yi,t,e);o.layers=this.layers,this.add(o);let l=new We($i,Yi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,r,a,o]=e;for(let l of e)this.remove(l);if(t===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==t.coordinateSystem)this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(t.isWebGLRenderer===!0)_=t.state.buffers.depth.getReversed();else _=t.reversedDepthBuffer;if(t.setRenderTarget(n,0,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,s),t.setRenderTarget(n,1,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,r),t.setRenderTarget(n,2,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,a),t.setRenderTarget(n,3,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,o),t.setRenderTarget(n,4,i),_&&t.autoClear===!1)t.clearDepth();if(t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),_&&t.autoClear===!1)t.clearDepth();t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Kl extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}var jl="\\[\\]\\.:\\/",Rp=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",Cp="[^"+jl.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",Ql),Pp=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Np=new RegExp("^"+Ip+Pp+Lp+Dp+"$"),Up=["material","materials","bones","map"],Pr=["__proto__","constructor","prototype"];class Iu{constructor(t,e,n){let i=n||fe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class fe{constructor(t,e,n){this.path=e,this.parsedPath=n||fe.parseTrackName(e),this.node=fe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){if(!(t&&t.isAnimationObjectGroup))return new fe(t,e,n);else return new fe.Composite(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(t){let e=Np.exec(t);if(e===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(Up.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===e||a.uuid===e)return a;let o=n(a.children);if(o)return o}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=e;if(!t)t=fe.findNode(this.rootNode,e.nodeName),this.node=t;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Pr.includes(n)||Pr.includes(e.objectIndex)||Pr.includes(i)||Pr.includes(s)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let r=t[i];if(r===void 0){let l=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;if(this.targetObject=t,t.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(t.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(t.morphTargetDictionary[s]!==void 0)s=t.morphTargetDictionary[s]}if(r[s]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}fe.Composite=Iu;fe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fe.prototype.GetterByBindingType=[fe.prototype._getValue_direct,fe.prototype._getValue_array,fe.prototype._getValue_arrayElement,fe.prototype._getValue_toArray];fe.prototype.SetterByBindingTypeAndVersioning=[[fe.prototype._setValue_direct,fe.prototype._setValue_direct_setNeedsUpdate,fe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_array,fe.prototype._setValue_array_setNeedsUpdate,fe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_arrayElement,fe.prototype._setValue_arrayElement_setNeedsUpdate,fe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fe.prototype._setValue_fromArray,fe.prototype._setValue_fromArray_setNeedsUpdate,fe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f_=new Float32Array(1);class Pu{static{this.prototype.isMatrix2=!0}constructor(t,e,n,i){if(this.elements=[1,0,0,1],t!==void 0)this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=i,this}}function tc(t,e,n,i){let s=Fp(i);switch(n){case 1021:return t*e;case 1028:return t*e/s.components*s.byteLength;case 1029:return t*e/s.components*s.byteLength;case 1030:return t*e*2/s.components*s.byteLength;case 1031:return t*e*2/s.components*s.byteLength;case 1022:return t*e*3/s.components*s.byteLength;case 1023:return t*e*4/s.components*s.byteLength;case 1033:return t*e*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(t,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(t,8)*Math.max(e,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(t/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(t/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fp(t){switch(t){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)qt("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function Qu(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){if(e===!0)return;if(n===null)return;if(t===null)return;i=t.requestAnimationFrame(s),e=!0},stop:function(){if(t!==null)t.cancelAnimationFrame(i);e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Op(t){let e=new WeakMap;function n(l,c){let{array:h,usage:u}=l,d=h.byteLength,p=t.createBuffer();t.bindBuffer(c,p),t.bufferData(c,h,u),l.onUploadCallback();let x;if(h instanceof Float32Array)x=t.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=t.HALF_FLOAT;else if(h instanceof Uint16Array)x=t.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=t.SHORT;else if(h instanceof Uint32Array)x=t.UNSIGNED_INT;else if(h instanceof Int32Array)x=t.INT;else if(h instanceof Int8Array)x=t.BYTE;else if(h instanceof Uint8Array)x=t.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=t.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let{array:u,updateRanges:d}=c;if(t.bindBuffer(h,l),d.length===0)t.bufferSubData(h,0,u);else{d.sort(s);let p=0;for(let x=1;x<d.length;x++){let _=d[p],m=d[x];if(m.start<=_.start+_.count+1)_.count=Math.max(_.count,m.start+m.count-_.start);else++p,d[p]=m}d.length=p+1;for(let x=0,_=d.length;x<_;x++){let m=d[x];t.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return e.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=e.get(l);if(c)t.deleteBuffer(c.buffer),e.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let u=e.get(l);if(!u||u.version<l.version)e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wp=`#ifdef USE_AOMAP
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
#endif`,Xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qp=`#ifdef USE_BATCHING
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
#endif`,$p=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Kp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,s0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,r0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,a0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,o0=`#define PI 3.141592653589793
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
} // validated`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,c0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,f0="gl_FragColor = linearToOutputTexel( gl_FragColor );",p0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,b0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,M0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,S0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,T0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,C0=`#ifdef USE_ANISOTROPY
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,N0=`PhysicalMaterial material;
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
#endif`,U0=`uniform sampler2D dfgLUT;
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
}`,F0=`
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
#endif`,O0=`#if defined( RE_IndirectDiffuse )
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$0=`#if defined( USE_POINTS_UV )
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
#endif`,Y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,J0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,K0=`#if defined( USE_MORPHCOLORS )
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
#endif`,j0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,am=`#ifdef USE_NORMALMAP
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
#endif`,om=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mm=`float getShadowMask() {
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
}`,Sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wm=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tm=`#ifdef USE_SKINNING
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
#endif`,Am=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Lm=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zm=`uniform float backgroundBlurriness;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,qm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,eg=`#define MATCAP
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
}`,ng=`#define MATCAP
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
}`,ig=`#define NORMAL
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
}`,sg=`#define NORMAL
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
}`,rg=`#define PHONG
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
}`,ag=`#define PHONG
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
}`,og=`#define STANDARD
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
}`,lg=`#define STANDARD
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
}`,cg=`#define TOON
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
}`,hg=`#define TOON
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
}`,ug=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 color;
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
}`,mg=`uniform float rotation;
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
}`,gg=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:Bp,alphahash_pars_fragment:kp,alphamap_fragment:zp,alphamap_pars_fragment:Hp,alphatest_fragment:Gp,alphatest_pars_fragment:Vp,aomap_fragment:Wp,aomap_pars_fragment:Xp,batching_pars_vertex:qp,batching_vertex:$p,begin_vertex:Yp,beginnormal_vertex:Zp,bsdfs:Jp,iridescence_fragment:Kp,bumpmap_pars_fragment:jp,clipping_planes_fragment:Qp,clipping_planes_pars_fragment:t0,clipping_planes_pars_vertex:e0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:a0,common:o0,defaultnormal_vertex:l0,displacementmap_pars_vertex:c0,displacementmap_vertex:h0,emissivemap_fragment:u0,emissivemap_pars_fragment:d0,colorspace_fragment:f0,colorspace_pars_fragment:p0,envmap_fragment:m0,envmap_common_pars_fragment:g0,envmap_pars_fragment:x0,envmap_pars_vertex:b0,envmap_physical_pars_fragment:C0,envmap_vertex:_0,fog_vertex:y0,fog_pars_vertex:v0,fog_fragment:M0,fog_pars_fragment:S0,gradientmap_pars_fragment:w0,lightmap_pars_fragment:E0,lights_lambert_fragment:T0,lights_lambert_pars_fragment:A0,lights_pars_begin:R0,lights_toon_fragment:I0,lights_toon_pars_fragment:P0,lights_phong_fragment:L0,lights_phong_pars_fragment:D0,lights_physical_fragment:N0,lights_physical_pars_fragment:U0,lights_fragment_begin:F0,lights_fragment_maps:O0,lights_fragment_end:B0,lightprobes_pars_fragment:k0,logdepthbuf_fragment:z0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:G0,logdepthbuf_vertex:V0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:$0,metalnessmap_fragment:Y0,metalnessmap_pars_fragment:Z0,morphinstance_vertex:J0,morphcolor_vertex:K0,morphnormal_vertex:j0,morphtarget_pars_vertex:Q0,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:am,clearcoat_normal_fragment_begin:om,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:bm,shadowmap_pars_fragment:_m,shadowmap_pars_vertex:ym,shadowmap_vertex:vm,shadowmask_pars_fragment:Mm,skinbase_vertex:Sm,skinning_pars_vertex:wm,skinning_vertex:Em,skinnormal_vertex:Tm,specularmap_fragment:Am,specularmap_pars_fragment:Rm,tonemapping_fragment:Cm,tonemapping_pars_fragment:Im,transmission_fragment:Pm,transmission_pars_fragment:Lm,uv_pars_fragment:Dm,uv_pars_vertex:Nm,uv_vertex:Um,worldpos_vertex:Fm,background_vert:Om,background_frag:Bm,backgroundCube_vert:km,backgroundCube_frag:zm,cube_vert:Hm,cube_frag:Gm,depth_vert:Vm,depth_frag:Wm,distance_vert:Xm,distance_frag:qm,equirect_vert:$m,equirect_frag:Ym,linedashed_vert:Zm,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:tg,meshmatcap_vert:eg,meshmatcap_frag:ng,meshnormal_vert:ig,meshnormal_frag:sg,meshphong_vert:rg,meshphong_frag:ag,meshphysical_vert:og,meshphysical_frag:lg,meshtoon_vert:cg,meshtoon_frag:hg,points_vert:ug,points_frag:dg,shadow_vert:fg,shadow_frag:pg,sprite_vert:mg,sprite_frag:gg};class _a extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Qr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ni(5,5,5),s=new Gn({name:"CubemapFromEquirect",uniforms:Si(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:mi});s.uniforms.tEquirect.value=e;let r=new ze(i,s),a=e.minFilter;if(e.minFilter===es)e.minFilter=nn;return new zs(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(s)}}class sc{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new zs(1,10,null),this._boxMesh=new ze(new ni(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;if(t.mapping===gi||t.mapping===jn){if(this._cubemapMaterial===null)this._cubemapMaterial=Du(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Lu(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let r=t.width>>e;t.viewport.set(0,0,r,r),s.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=Du(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Lu(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function xa(t,e,n){return new _a(t,{minFilter:es,generateMipmaps:e,type:Tn,colorSpace:ml,depthBuffer:n})}function is(t,e,n){return new Gn({name:t,uniforms:e,vertexShader:te.cube_vert,fragmentShader:n,side:Ye,blending:mi,depthTest:!1,depthWrite:!1})}function Lu(t){return is(t+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Du(t){return is(t+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var xg=256,Nu=256,bg=512;class td{constructor(t){this._cubeMapGenerator=new sc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(Xr(6/s),16),xg),a=Math.min(2*r,Nu),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=xa(r,!1,!1),n.texture.minFilter=nn;let h=this._getSourceTarget(t);if(this._blurMaterial===null)this._blurMaterial=_g();let u=this._blurMaterial.uniforms;return u.envMap.value=h.texture,u.falloff.value=-.5/(c*c),u.level.value=Math.log2(h.width/a),u.sourceSize.value=a,u.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===gi||t.mapping===jn?e[0].width||e[0].image.width:e.width/8,s=Math.min(Math.max(Xr(i),Nu),bg);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=xa(s,!0,!1);return this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}}function _g(){return is("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var wt={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Rn={basic:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:He([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:He([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:He([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new Lt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:He([wt.points,wt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:He([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:He([wt.common,wt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:He([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:He([wt.sprite,wt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:He([wt.common,wt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:He([wt.lights,wt.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Rn.physical={uniforms:He([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var ma={r:0,b:0,g:0},yg=new oe,ed=new Jt;ed.set(-1,0,0,0,1,0,0,0,1);function vg(t,e,n,i,s,r){let a=new Lt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,p=new WeakMap,x=null;function _(S){let w=S.isScene===!0?S.background:null;if(w&&w.isTexture){let g=w.mapping;if((g===gi||g===jn||g===Ts||g===As)&&S.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=m(S);else w=e.get(w)}return w}function m(S){let w=S.background,g=p.get(S);if(g===void 0)g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},p.set(S,g);let M=S.backgroundBlurriness;if(g.texture!==w||g.version!==w.pmremVersion||g.blurriness!==M){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(x===null)x=new td(t);if(g.renderTarget=x.fromTexture(w,M,g.renderTarget),g.texture!==w){if(g.texture!==null)g.texture.removeEventListener("dispose",g.onTextureDispose);w.addEventListener("dispose",g.onTextureDispose),g.texture=w}g.version=w.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function f(S){let w=!1,g=_(S);if(g===null)b(a,o);else if(g&&g.isColor)b(g,1),w=!0;let M=t.xr.getEnvironmentBlendMode();if(M==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(M==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(t.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil)}function v(S,w){let g=_(w);if(g&&g.isCubeTexture){if(c===void 0)c=new ze(new ni(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Si(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(yg.makeRotationFromEuler(w.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(ed);if(c.material.toneMapped=re.getTransfer(g.colorSpace)!==ge,h!==g||u!==g.version||d!==t.toneMapping)c.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping;c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)}else if(g&&g.isTexture){if(l===void 0)l=new ze(new Mi(2,2),new Gn({name:"BackgroundMaterial",uniforms:Si(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=re.getTransfer(g.colorSpace)!==ge,g.matrixAutoUpdate===!0)g.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(g.matrix),h!==g||u!==g.version||d!==t.toneMapping)l.material.needsUpdate=!0,h=g,u=g.version,d=t.toneMapping;l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null)}}function b(S,w){S.getRGB(ma,Ol(t)),n.buffers.color.setClear(ma.r,ma.g,ma.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(p=new WeakMap,x!==null)x.dispose(),x=null}return{getClearColor:function(){return a},setClearColor:function(S,w=1){a.set(S),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,b(a,o)},render:f,addToRenderList:v,dispose:y}}function Mg(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(C,L,U,D,k){let X=!1,z=u(C,D,U,L);if(r!==z)r=z,c(r.object);if(X=p(C,D,U,k),X)x(C,D,U,k);if(k!==null)e.update(k,t.ELEMENT_ARRAY_BUFFER);if(X||a){if(a=!1,y(C,L,U,D),k!==null)t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(k).buffer)}}function l(){return t.createVertexArray()}function c(C){return t.bindVertexArray(C)}function h(C){return t.deleteVertexArray(C)}function u(C,L,U,D){let k=D.wireframe===!0,X=i[L.id];if(X===void 0)X={},i[L.id]=X;let z=C.isInstancedMesh===!0?C.id:0,Z=X[z];if(Z===void 0)Z={},X[z]=Z;let H=Z[U.id];if(H===void 0)H={},Z[U.id]=H;let Y=H[k];if(Y===void 0)Y=d(l()),H[k]=Y;return Y}function d(C){let L=[],U=[],D=[];for(let k=0;k<n;k++)L[k]=0,U[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,L,U,D){let k=r.attributes,X=L.attributes,z=0,Z=U.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=k[H],ot=X[H];if(ot===void 0){if(H==="instanceMatrix"&&C.instanceMatrix)ot=C.instanceMatrix;if(H==="instanceColor"&&C.instanceColor)ot=C.instanceColor}if(ct===void 0)return!0;if(ct.attribute!==ot)return!0;if(ot&&ct.data!==ot.data)return!0;z++}if(r.attributesNum!==z)return!0;if(r.index!==D)return!0;return!1}function x(C,L,U,D){let k={},X=L.attributes,z=0,Z=U.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=X[H];if(ct===void 0){if(H==="instanceMatrix"&&C.instanceMatrix)ct=C.instanceMatrix;if(H==="instanceColor"&&C.instanceColor)ct=C.instanceColor}let ot={};if(ot.attribute=ct,ct&&ct.data)ot.data=ct.data;k[H]=ot,z++}r.attributes=k,r.attributesNum=z,r.index=D}function _(){let C=r.newAttributes;for(let L=0,U=C.length;L<U;L++)C[L]=0}function m(C){f(C,0)}function f(C,L){let U=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;if(U[C]=1,D[C]===0)t.enableVertexAttribArray(C),D[C]=1;if(k[C]!==L)t.vertexAttribDivisor(C,L),k[C]=L}function v(){let C=r.newAttributes,L=r.enabledAttributes;for(let U=0,D=L.length;U<D;U++)if(L[U]!==C[U])t.disableVertexAttribArray(U),L[U]=0}function b(C,L,U,D,k,X,z){if(z===!0)t.vertexAttribIPointer(C,L,U,k,X);else t.vertexAttribPointer(C,L,U,D,k,X)}function y(C,L,U,D){_();let k=D.attributes,X=U.getAttributes(),z=L.defaultAttributeValues;for(let Z in X){let H=X[Z];if(H.location>=0){let Y=k[Z];if(Y===void 0){if(Z==="instanceMatrix"&&C.instanceMatrix)Y=C.instanceMatrix;if(Z==="instanceColor"&&C.instanceColor)Y=C.instanceColor}if(Y!==void 0){let ct=Y.normalized,ot=Y.itemSize,et=e.get(Y);if(et===void 0)continue;let{buffer:at,type:Et,bytesPerElement:It}=et,Dt=Et===t.INT||Et===t.UNSIGNED_INT||Y.gpuType===Po;if(Y.isInterleavedBufferAttribute){let mt=Y.data,jt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Vt=Y.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let Pt=0;Pt<H.locationSize;Pt++)f(H.location+Pt,mt.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=mt.meshPerAttribute*mt.count}else for(let Pt=0;Pt<H.locationSize;Pt++)m(H.location+Pt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let Pt=0;Pt<H.locationSize;Pt++)b(H.location+Pt,ot/H.locationSize,Et,ct,jt*It,(Vt+ot/H.locationSize*Pt)*It,Dt)}else{if(Y.isInstancedBufferAttribute){for(let mt=0;mt<H.locationSize;mt++)f(H.location+mt,Y.meshPerAttribute);if(C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0)D._maxInstanceCount=Y.meshPerAttribute*Y.count}else for(let mt=0;mt<H.locationSize;mt++)m(H.location+mt);t.bindBuffer(t.ARRAY_BUFFER,at);for(let mt=0;mt<H.locationSize;mt++)b(H.location+mt,ot/H.locationSize,Et,ct,ot*It,ot/H.locationSize*mt*It,Dt)}}else if(z!==void 0){let ct=z[Z];if(ct!==void 0)switch(ct.length){case 2:t.vertexAttrib2fv(H.location,ct);break;case 3:t.vertexAttrib3fv(H.location,ct);break;case 4:t.vertexAttrib4fv(H.location,ct);break;default:t.vertexAttrib1fv(H.location,ct)}}}}v()}function S(){A();for(let C in i){let L=i[C];for(let U in L){let D=L[U];for(let k in D){let X=D[k];for(let z in X)h(X[z].object),delete X[z];delete D[k]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let U in L){let D=L[U];for(let k in D){let X=D[k];for(let z in X)h(X[z].object),delete X[z];delete D[k]}}delete i[C.id]}function g(C){for(let L in i){let U=i[L];for(let D in U){let k=U[D];if(k[C.id]===void 0)continue;let X=k[C.id];for(let z in X)h(X[z].object),delete X[z];delete k[C.id]}}}function M(C){for(let L in i){let U=i[L],D=C.isInstancedMesh===!0?C.id:0,k=U[D];if(k===void 0)continue;for(let X in k){let z=k[X];for(let Z in z)h(z[Z].object),delete z[Z];delete k[X]}if(delete U[D],Object.keys(U).length===0)delete i[L]}}function A(){if(I(),a=!0,r===s)return;r=s,c(r.object)}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function Sg(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;t.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let p=0;p<h;p++)d+=c[p];n.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function wg(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let g=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){if(g!==On&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(g){let M=g===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));if(g!==fn&&g!==En&&!M&&i.convert(g)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(g){if(g==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";g="mediump"}if(g==="mediump"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let u=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&u===!1;if(n.reversedDepthBuffer===!0&&u===!1)qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&u===!0)qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),b=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),S=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:y,maxSamples:S,samples:w}}function Eg(t){let e=this,n=null,i=0,s=!1,r=!1,a=new yn,o=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){n=h(u,d,0)},this.setState=function(u,d,p){let{clippingPlanes:x,clipIntersection:_,clipShadows:m}=u,f=t.get(u);if(!s||x===null||x.length===0||r&&!m)if(r)h(null);else c();else{let v=r?0:i,b=v*4,y=f.clippingState||null;l.value=y,y=h(x,d,b,p);for(let S=0;S!==b;++S)y[S]=n[S];f.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;e.numPlanes=i,e.numIntersection=0}function h(u,d,p,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let f=p+_*4,v=d.matrixWorldInverse;if(o.getNormalMatrix(v),m===null||m.length<f)m=new Float32Array(f);for(let b=0,y=p;b!==_;++b,y+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Uu=256,Tg=3,Ag=20,nd=256,id=16,Rg=3,Cg=new O,Ig=new Lt;class ba{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,s={}){let{size:r=256,position:a=Cg}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(e>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:u,autoClearDepth:d,autoClearStencil:p}=o,x=t.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,x===null)t.background=o.getClearColor(Ig);let _=new zs(n,i,c);if(_.position.copy(a),_.update(o,t),o.autoClear=h,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=p,t.background=x,e>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,e);return this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uu,Xr(t))}_fromTexture(t,e){if(t.mapping===gi||t.mapping===jn)this._setSize(t.image.length===0?Uu:t.image[0].width||t.image[0].image.width);else this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xa(t,!1,!1),n=Math.log2(t)-Tg;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==e||t&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=xa(e,!0,t)}return this._sourceTarget}_applyPMREM(t){if(this._ggxMaterial===null)this._ggxMaterial=Pg(),this._integrationMaterial=Lg();let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/id);for(let r=0;r<=n;r++){let a=ba.lodToRoughness(r,n);if(r>n-Rg)s.roughness.value=a,this._cubeMapGenerator.render(t,r,this._integrationMaterial);else{let o=a>0?Math.log2(e)+.5*Math.log2(6/(nd*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(t,r,this._ggxMaterial)}}}_blur(t,e){if(this._blurMaterial===null)this._blurMaterial=Dg();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(s,0,n)}}function Pg(){return is("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nd}u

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
	`)}function Lg(){return is("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:id}},`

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
	`)}function Dg(){return is("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ag}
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
	`)}function Ng(t){let e=new WeakMap,n=new WeakMap,i=null;function s(d,p=!1){if(d===null||d===void 0)return null;if(p)return a(d);return r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Ts||p===As)if(e.has(d)){let x=e.get(d).texture;return o(x,d.mapping)}else{let x=d.image;if(x&&x.height>0){let _=new _a(x.height);return _.fromEquirectangularTexture(t,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,x=p===Ts||p===As,_=p===gi||p===jn;if(x||_){let m=n.get(d),f=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f){if(i===null)i=new ba(t);return m=x?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),m.texture}else if(m!==void 0)return m.texture;else{let v=d.image;if(x&&v&&v.height>0||_&&v&&l(v)){if(i===null)i=new ba(t);return m=x?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,n.set(d,m),d.addEventListener("dispose",h),m.texture}else return null}}}return d}function o(d,p){if(p===Ts)d.mapping=gi;else if(p===As)d.mapping=jn;return d}function l(d){let p=0,x=6;for(let _=0;_<x;_++)if(d[_]!==void 0)p++;return p===x}function c(d){let p=d.target;p.removeEventListener("dispose",c);let x=e.get(p);if(x!==void 0)e.delete(p),x.dispose()}function h(d){let p=d.target;p.removeEventListener("dispose",h);let x=n.get(p);if(x!==void 0)n.delete(p),x.dispose()}function u(){if(e=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:u}}function Ug(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)vn("WebGLRenderer: "+i+" extension not supported.");return s}}}function Fg(t,e,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((x)=>delete s[x]);function o(x){l(x.target)}function l(x){if(x.index!==null)e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let _=r.get(x);if(_)e.remove(_),r.delete(x);if(i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0)delete x._maxInstanceCount;n.memory.geometries--}function c(x,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(x){let _=x.attributes;for(let m in _)e.update(_[m],t.ARRAY_BUFFER)}function u(x){let _=x.index,m=x.attributes.position,f=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,y=new(m.count>=65535?Jr:Zr)(Math.ceil(v/3)*6,1),S=y.array;if(_!==null){let g=_.array;f=_.version;for(let M=0,A=0;M<v;M+=3){let I=g[M+0],C=g[M+1],L=g[M+2];S[A++]=I,S[A++]=C,S[A++]=C,S[A++]=L,S[A++]=L,S[A++]=I}}else{f=m.version;for(let g=0,M=0;g<v;g+=3){let A=g+0,I=g+1,C=g+2;S[M++]=A,S[M++]=I,S[M++]=I,S[M++]=C,S[M++]=C,S[M++]=A}}y.version=f;let w=r.get(x);if(w)e.remove(w);r.set(x,y)}function d(x){let _=r.get(x);if(_){let m=x.index;if(m!==null){if(_.version<m.version)u(x)}}else u(x);return r.get(x)}function p(){for(let x in s){let _=s[x].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:p}}function Og(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){t.drawElements(i,d,r,u*a),n.update(d,i,1)}function c(u,d,p){if(p===0)return;t.drawElementsInstanced(i,d,r,u*a,p),n.update(d,i,p)}function h(u,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Bg(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function kg(t,e,n){let i=new WeakMap,s=new _e;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(d!==void 0)d.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],b=0;if(p===!0)b=1;if(x===!0)b=2;if(_===!0)b=3;let y=o.attributes.position.count*b,S=1;if(y>e.maxTextureSize)S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize;let w=new Float32Array(y*S*4*u),g=new qr(w,y,S,u);g.type=En,g.needsUpdate=!0;let M=b*4;for(let I=0;I<u;I++){let C=m[I],L=f[I],U=v[I],D=y*S*4*I;for(let k=0;k<C.count;k++){let X=k*M;if(p===!0)s.fromBufferAttribute(C,k),w[D+X+0]=s.x,w[D+X+1]=s.y,w[D+X+2]=s.z,w[D+X+3]=0;if(x===!0)s.fromBufferAttribute(L,k),w[D+X+4]=s.x,w[D+X+5]=s.y,w[D+X+6]=s.z,w[D+X+7]=0;if(_===!0)s.fromBufferAttribute(U,k),w[D+X+8]=s.x,w[D+X+9]=s.y,w[D+X+10]=s.z,w[D+X+11]=U.itemSize===4?s.w:1}}d={count:u,texture:g,size:new ut(y,S)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:r}}function zg(t,e,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h)e.update(d),r.set(d,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,t.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let p=c.skeleton;if(r.get(p)!==h)p.update(),r.set(p,h)}return d}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var Hg={[wo]:"LINEAR_TONE_MAPPING",[Eo]:"REINHARD_TONE_MAPPING",[To]:"CINEON_TONE_MAPPING",[Es]:"ACES_FILMIC_TONE_MAPPING",[Ro]:"AGX_TONE_MAPPING",[Co]:"NEUTRAL_TONE_MAPPING",[Ao]:"CUSTOM_TONE_MAPPING"};function Gg(t,e,n,i,s,r){let a=new sn(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Me;h.setAttribute("position",new me([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new me([0,2,0,0,2,0],2));let u=new Bl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,u),p=new fa(-1,1,1,-1,0,1),x=null,_=null,m=!1,f,v=null,b=[],y=!1,S=performance.now();this.setSize=function(w,g){if(a.setSize(w,g),o!==null)o.setSize(w,g);if(l!==null)l.setSize(w,g);for(let M=0;M<b.length;M++){let A=b[M];if(A.setSize)A.setSize(w,g)}},this.setEffects=function(w){b=w,y=b.length>0&&b[0].isRenderPass===!0;let{width:g,height:M}=a;if(b.length>0&&o===null)o=new sn(g,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new sn(g,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&b.some((I)=>I.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new ei(g,M),r===!0)c.format=Bn,c.type=xi}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let I=0;I<b.length;I++){let C=b[I];if(C.setSize)C.setSize(g,M);if(A&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(w,g){if(m)return!1;if(w.toneMapping===wn&&b.length===0)return!1;if(v=g,g!==null){let{width:M,height:A}=g;if(a.width!==M||a.height!==A)this.setSize(M,A)}if(y===!1)w.setRenderTarget(a);return f=w.toneMapping,w.toneMapping=wn,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=f,m=!0;let g=performance.now(),M=(g-S)/1e3;S=g;let A=a,I=o;for(let C=0;C<b.length;C++){let L=b[C];if(L.enabled===!1)continue;if(L.render(w,I,A,M),L.needsSwap!==!1)A=I,I=I===o?l:o}if(x!==w.outputColorSpace||_!==w.toneMapping){if(x=w.outputColorSpace,_=w.toneMapping,u.defines={},re.getTransfer(x)===ge)u.defines.SRGB_TRANSFER="";let C=Hg[_];if(C)u.defines[C]="";u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(v),w.render(d,p),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),u.dispose()}}var sd=new Ne,rd=new ei(1,1),ad=new ea(1),od=new qr,ld=new Al,cd=new Qr,Fu=[],Ou=[],Bu=new Float32Array(16),ku=new Float32Array(9),zu=new Float32Array(4);function ss(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=Fu[s];if(r===void 0)r=new Float32Array(s),Fu[s]=r;if(e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Re(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Ce(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function ya(t,e){let n=Ou[e];if(n===void 0)n=new Int32Array(e),Ou[e]=n;for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function Vg(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1f(this.addr,e),n[0]=e}function Wg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2fv(this.addr,e),Ce(n,e)}}function Xg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else if(e.r!==void 0){if(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b}else{if(Re(n,e))return;t.uniform3fv(this.addr,e),Ce(n,e)}}function qg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4fv(this.addr,e),Ce(n,e)}}function $g(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;zu.set(i),t.uniformMatrix2fv(this.addr,!1,zu),Ce(n,i)}}function Yg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;ku.set(i),t.uniformMatrix3fv(this.addr,!1,ku),Ce(n,i)}}function Zg(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Re(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Ce(n,e)}else{if(Re(n,i))return;Bu.set(i),t.uniformMatrix4fv(this.addr,!1,Bu),Ce(n,i)}}function Jg(t,e){let n=this.cache;if(e=Number(e),n[0]===e)return;t.uniform1i(this.addr,e),n[0]=e}function Kg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2iv(this.addr,e),Ce(n,e)}}function jg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Re(n,e))return;t.uniform3iv(this.addr,e),Ce(n,e)}}function Qg(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4iv(this.addr,e),Ce(n,e)}}function tx(t,e){let n=this.cache;if(n[0]===e)return;t.uniform1ui(this.addr,e),n[0]=e}function ex(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y)t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y}else{if(Re(n,e))return;t.uniform2uiv(this.addr,e),Ce(n,e)}}function nx(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z}else{if(Re(n,e))return;t.uniform3uiv(this.addr,e),Ce(n,e)}}function ix(t,e){let n=this.cache;if(e.x!==void 0){if(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w}else{if(Re(n,e))return;t.uniform4uiv(this.addr,e),Ce(n,e)}}function va(t){if(t.version===0)t.compareFunction=_l,t.needsUpdate=!0;return t}function sx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_2D_SHADOW)r=va(rd);else r=sd;n.setTexture2D(e||r,s)}function rx(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(e||ld,s)}function ax(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===t.SAMPLER_CUBE_SHADOW)r=va(ad);else r=cd;n.setTextureCube(e||r,s)}function ox(t,e,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)t.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(e||od,s)}function lx(t){switch(t){case 5126:return Vg;case 35664:return Wg;case 35665:return Xg;case 35666:return qg;case 35674:return $g;case 35675:return Yg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Kg;case 35668:case 35672:return jg;case 35669:case 35673:return Qg;case 5125:return tx;case 36294:return ex;case 36295:return nx;case 36296:return ix;case 35678:case 36198:case 36298:case 36306:case 35682:return sx;case 35679:case 36299:case 36307:return rx;case 35680:case 36300:case 36308:case 36293:return ax;case 36289:case 36303:case 36311:case 36292:return ox}}function cx(t,e){t.uniform1fv(this.addr,e)}function hx(t,e){let n=ss(e,this.size,2);t.uniform2fv(this.addr,n)}function ux(t,e){let n=ss(e,this.size,3);t.uniform3fv(this.addr,n)}function dx(t,e){let n=ss(e,this.size,4);t.uniform4fv(this.addr,n)}function fx(t,e){let n=ss(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function px(t,e){let n=ss(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function mx(t,e){let n=ss(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function gx(t,e){t.uniform1iv(this.addr,e)}function xx(t,e){t.uniform2iv(this.addr,e)}function bx(t,e){t.uniform3iv(this.addr,e)}function _x(t,e){t.uniform4iv(this.addr,e)}function yx(t,e){t.uniform1uiv(this.addr,e)}function vx(t,e){t.uniform2uiv(this.addr,e)}function Mx(t,e){t.uniform3uiv(this.addr,e)}function Sx(t,e){t.uniform4uiv(this.addr,e)}function wx(t,e,n){let i=this.cache,s=e.length,r=ya(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);let a;if(this.type===t.SAMPLER_2D_SHADOW)a=va(rd);else a=sd;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function Ex(t,e,n){let i=this.cache,s=e.length,r=ya(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);for(let a=0;a!==s;++a)n.setTexture3D(e[a]||ld,r[a])}function Tx(t,e,n){let i=this.cache,s=e.length,r=ya(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);let a;if(this.type===t.SAMPLER_CUBE_SHADOW)a=va(ad);else a=cd;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function Ax(t,e,n){let i=this.cache,s=e.length,r=ya(n,s);if(!Re(i,r))t.uniform1iv(this.addr,r),Ce(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||od,r[a])}function Rx(t){switch(t){case 5126:return cx;case 35664:return hx;case 35665:return ux;case 35666:return dx;case 35674:return fx;case 35675:return px;case 35676:return mx;case 5124:case 35670:return gx;case 35667:case 35671:return xx;case 35668:case 35672:return bx;case 35669:case 35673:return _x;case 5125:return yx;case 36294:return vx;case 36295:return Mx;case 36296:return Sx;case 35678:case 36198:case 36298:case 36306:case 35682:return wx;case 35679:case 36299:case 36307:return Ex;case 35680:case 36300:case 36308:case 36293:return Tx;case 36289:case 36303:case 36311:case 36292:return Ax}}class hd{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lx(e.type)}}class ud{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Rx(e.type)}}class dd{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(t,e[a.id],n)}}}var ec=/(\w+)(\])?(\[|\.)?/g;function Hu(t,e){t.seq.push(e),t.map[e.id]=e}function Cx(t,e,n){let i=t.name,s=i.length;ec.lastIndex=0;while(!0){let r=ec.exec(i),a=ec.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){Hu(n,c===void 0?new hd(o,t,e):new ud(o,t,e));break}else{let u=n.map[o];if(u===void 0)u=new dd(o),Hu(n,u);n=u}}}class Vs{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=t.getActiveUniform(e,r),o=t.getUniformLocation(e,a.name);Cx(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(t,e,n,i){let s=this.map[e];if(s!==void 0)s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];if(i!==void 0)this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,r=e.length;s!==r;++s){let a=e[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(t,o.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let r=t[i];if(r.id in e)n.push(r)}return n}}function Gu(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var Ix=37297,Px=0;function Lx(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var Vu=new Jt;function Dx(t){re._getMatrix(Vu,re.workingColorSpace,t);let e=`mat3( ${Vu.elements.map((n)=>n.toFixed(4))} )`;switch(re.getTransfer(t)){case gl:return[e,"LinearTransferOETF"];case ge:return[e,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Wu(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+Lx(t.getShaderSource(e),o)}else return r}function Nx(t,e){let n=Dx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ux={[wo]:"Linear",[Eo]:"Reinhard",[To]:"Cineon",[Es]:"ACESFilmic",[Ro]:"AgX",[Co]:"Neutral",[Ao]:"Custom"};function Fx(t,e){let n=Ux[e];if(n===void 0)return qt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ga=new O;function Ox(){re.getLuminanceCoefficients(ga);let t=ga.x.toFixed(4),e=ga.y.toFixed(4),n=ga.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function Bx(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function kx(t){let e=[];for(let n in t){let i=t[n];if(i===!1)continue;e.push("#define "+n+" "+i)}return e.join(`
`)}function zx(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;if(r.type===t.FLOAT_MAT2)o=2;if(r.type===t.FLOAT_MAT3)o=3;if(r.type===t.FLOAT_MAT4)o=4;n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Gs(t){return t!==""}function Xu(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qu(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ic(t){return t.replace(Hx,Gx)}function Gx(t,e){let n=te[e];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ic(n)}var Vx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(t){return t.replace(Vx,Wx)}function Wx(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`;return e}var Xx={[Ss]:"SHADOWMAP_TYPE_PCF",[ji]:"SHADOWMAP_TYPE_VSM"};function qx(t){return Xx[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $x={[jn]:"ENVMAP_MODE_REFRACTION"};function Yx(t){if(t.envMap===!1)return"ENVMAP_MODE_REFLECTION";return $x[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Zx={[jh]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[tu]:"ENVMAP_BLENDING_ADD"};function Jx(t){if(t.envMap===!1)return"ENVMAP_BLENDING_NONE";return Zx[t.combine]||"ENVMAP_BLENDING_NONE"}function Kx(t,e,n,i){let s=t.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=qx(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Yx(n),u=Jx(n),d=Bx(n),p=kx(r),x=s.createProgram(),_,m,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Gs).join(`
`),_.length>0)_+=`
`;if(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(Gs).join(`
`),m.length>0)m+=`
`}else _=[Yu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),m=[Yu(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+u:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wn?"#define TONE_MAPPING":"",n.toneMapping!==wn?te.tonemapping_pars_fragment:"",n.toneMapping!==wn?Fx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Nx("linearToOutputTexel",n.outputColorSpace),Ox(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Gs).join(`
`);if(a=ic(a),a=Xu(a,n),a=qu(a,n),o=ic(o),o=Xu(o,n),o=qu(o,n),a=$u(a),o=$u(o),n.isRawShaderMaterial!==!0)f=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",n.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m;let v=f+_+a,b=f+m+o,y=Gu(s,s.VERTEX_SHADER,v),S=Gu(s,s.FRAGMENT_SHADER,b);if(s.attachShader(x,y),s.attachShader(x,S),n.index0AttributeName!==void 0)s.bindAttribLocation(x,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(x,0,"position");s.linkProgram(x);function w(I){if(t.debug.checkShaderErrors){let C=s.getProgramInfoLog(x)||"",L=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(S)||"",D=C.trim(),k=L.trim(),X=U.trim(),z=!0,Z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError==="function")t.debug.onShaderError(s,x,y,S);else{let H=Wu(s,y,"vertex"),Y=Wu(s,S,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+D+`
`+H+`
`+Y)}else if(D!=="")qt("WebGLProgram: Program Info Log:",D);else if(k===""||X==="")Z=!1;if(Z)I.diagnostics={runnable:z,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:X,prefix:m}}}s.deleteShader(y),s.deleteShader(S),g=new Vs(s,x),M=zx(s,x)}let g;this.getUniforms=function(){if(g===void 0)w(this);return g};let M;this.getAttributes=function(){if(M===void 0)w(this);return M};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(x,Ix);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Px++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=S,this}var jx=0;class fd{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);if(i.has(e)===!1)i.add(e),e.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(t){let e=this.materialCache.get(t);for(let n of e)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);if(n===void 0)n=new Set,e.set(t,n);return n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);if(n===void 0)n=new pd(t),e.set(t,n);return n}}class pd{constructor(t){this.id=jx++,this.code=t,this.usedTimes=0}}function Qx(t){return t===_i||t===Gr||t===Vr}function tb(t,e,n,i,s,r){let a=new $r,o=new fd,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){if(l.add(g),g===0)return"uv";return`uv${g}`}function x(g,M,A,I,C,L){let U=I.fog,D=C.geometry,k=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?I.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,z=e.get(g.envMap||k,X),Z=d[g.type],H=i.precision;if(g.precision!==null){if(H=i.getMaxPrecision(g.precision),H!==g.precision)qt("WebGLProgram.getParameters:",g.precision,"not supported, using",H,"instead.")}let Y=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ct=Y!==void 0?Y.length:0,ot=0;if(D.morphAttributes.position!==void 0)ot=1;if(D.morphAttributes.normal!==void 0)ot=2;if(D.morphAttributes.color!==void 0)ot=3;let et,at,Et,It;if(Z){let St=Rn[Z];et=St.vertexShader,at=St.fragmentShader}else{et=g.vertexShader,at=g.fragmentShader;let St=o.getVertexShaderStage(g),ee=o.getFragmentShaderStage(g);o.update(g,St,ee),Et=St.id,It=ee.id}let Dt=t.getRenderTarget(),mt=t.state.buffers.depth.getReversed(),jt=C.isInstancedMesh===!0,Vt=C.isBatchedMesh===!0,Pt=!!g.map,Zt=!!g.matcap,P=!!z,K=P&&z.isPMREMTexture===!0,G=!!g.aoMap,j=!!g.lightMap,it=!!g.bumpMap&&g.wireframe===!1,vt=!!g.normalMap,yt=!!g.displacementMap,zt=!!g.emissiveMap,Rt=!!g.metalnessMap,Ft=!!g.roughnessMap,F=g.anisotropy>0,he=g.clearcoat>0,$t=g.diffuseRoughness>0,ue=g.dispersion>0,gt=g.retroreflectivity>0,de=g.iridescence>0,Wt=g.sheen>0,Kt=g.transmission>0,Te=F&&!!g.anisotropyMap,R=he&&!!g.clearcoatMap,E=he&&!!g.clearcoatNormalMap,V=he&&!!g.clearcoatRoughnessMap,lt=$t&&!!g.diffuseRoughnessMap,st=de&&!!g.iridescenceMap,dt=de&&!!g.iridescenceThicknessMap,xt=Wt&&!!g.sheenColorMap,Q=Wt&&!!g.sheenRoughnessMap,nt=!!g.specularMap,pt=!!g.specularColorMap,Ht=!!g.specularIntensityMap,N=Kt&&!!g.transmissionMap,tt=Kt&&!!g.thicknessMap,rt=!!g.gradientMap,ht=!!g.alphaMap,Mt=g.alphaTest>0,Tt=!!g.alphaHash,Ct=!!g.extensions,ft=wn;if(g.toneMapped){if(Dt===null||Dt.isXRRenderTarget===!0)ft=t.toneMapping}let Qt=K?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Bt={shaderID:Z,shaderType:g.type,shaderName:g.name,vertexShader:et,fragmentShader:at,defines:g.defines,customVertexShaderID:Et,customFragmentShaderID:It,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:H,batching:Vt,batchingColor:Vt&&C._colorsTexture!==null,instancing:jt,instancingColor:jt&&C.instanceColor!==null,instancingMorph:jt&&C.morphTexture!==null,outputColorSpace:Dt===null?t.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Pt,matcap:Zt,envMap:P,envMapMode:P&&z.mapping,envMapPMREM:K,envMapMaxLod:K?Qt.length-1:null,envMapSize:K?Qt[0].width:null,aoMap:G,lightMap:j,bumpMap:it,normalMap:vt,displacementMap:yt,emissiveMap:zt,normalMapObjectSpace:vt&&g.normalMapType===hu,normalMapTangentSpace:vt&&g.normalMapType===pl,packedNormalMap:vt&&g.normalMapType===pl&&Qx(g.normalMap.format),metalnessMap:Rt,roughnessMap:Ft,anisotropy:F,anisotropyMap:Te,clearcoat:he,clearcoatMap:R,clearcoatNormalMap:E,clearcoatRoughnessMap:V,diffuseRoughness:$t,diffuseRoughnessMap:lt,dispersion:ue,retroreflection:gt,iridescence:de,iridescenceMap:st,iridescenceThicknessMap:dt,sheen:Wt,sheenColorMap:xt,sheenRoughnessMap:Q,specularMap:nt,specularColorMap:pt,specularIntensityMap:Ht,transmission:Kt,transmissionMap:N,thicknessMap:tt,gradientMap:rt,opaque:g.transparent===!1&&g.blending===ws&&g.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Tt,combine:g.combine,mapUv:Pt&&p(g.map.channel),aoMapUv:G&&p(g.aoMap.channel),lightMapUv:j&&p(g.lightMap.channel),bumpMapUv:it&&p(g.bumpMap.channel),normalMapUv:vt&&p(g.normalMap.channel),displacementMapUv:yt&&p(g.displacementMap.channel),emissiveMapUv:zt&&p(g.emissiveMap.channel),metalnessMapUv:Rt&&p(g.metalnessMap.channel),roughnessMapUv:Ft&&p(g.roughnessMap.channel),anisotropyMapUv:Te&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:Q&&p(g.sheenRoughnessMap.channel),specularMapUv:nt&&p(g.specularMap.channel),specularColorMapUv:pt&&p(g.specularColorMap.channel),specularIntensityMapUv:Ht&&p(g.specularIntensityMap.channel),transmissionMapUv:N&&p(g.transmissionMap.channel),thicknessMapUv:tt&&p(g.thicknessMap.channel),alphaMapUv:ht&&p(g.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(vt||F),vertexNormals:!!D.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!D.attributes.uv&&(Pt||ht),fog:!!U,useFog:g.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||D.attributes.normal===void 0&&vt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:ot,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter((St)=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:ft,decodeVideoTexture:Pt&&g.map.isVideoTexture===!0&&re.getTransfer(g.map.colorSpace)===ge,decodeVideoTextureEmissive:zt&&g.emissiveMap.isVideoTexture===!0&&re.getTransfer(g.emissiveMap.colorSpace)===ge,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Sn,flipSided:g.side===Ye,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Ct&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&g.extensions.multiDraw===!0||Vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function _(g){let M=[];if(g.shaderID)M.push(g.shaderID);else M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID);if(g.defines!==void 0)for(let A in g.defines)M.push(A),M.push(g.defines[A]);if(g.isRawShaderMaterial===!1)m(M,g),f(M,g);return M.push(g.customProgramCacheKey),M.join()}function m(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function f(g,M){if(a.disableAll(),M.instancing)a.enable(0);if(M.instancingColor)a.enable(1);if(M.instancingMorph)a.enable(2);if(M.matcap)a.enable(3);if(M.envMap)a.enable(4);if(M.normalMapObjectSpace)a.enable(5);if(M.normalMapTangentSpace)a.enable(6);if(M.clearcoat)a.enable(7);if(M.iridescence)a.enable(8);if(M.alphaTest)a.enable(9);if(M.vertexColors)a.enable(10);if(M.vertexAlphas)a.enable(11);if(M.vertexUv1s)a.enable(12);if(M.vertexUv2s)a.enable(13);if(M.vertexUv3s)a.enable(14);if(M.vertexTangents)a.enable(15);if(M.anisotropy)a.enable(16);if(M.alphaHash)a.enable(17);if(M.batching)a.enable(18);if(M.dispersion)a.enable(19);if(M.retroreflection)a.enable(24);if(M.diffuseRoughness)a.enable(25);if(M.batchingColor)a.enable(20);if(M.gradientMap)a.enable(21);if(M.packedNormalMap)a.enable(22);if(M.vertexNormals)a.enable(23);if(g.push(a.mask),a.disableAll(),M.fog)a.enable(0);if(M.useFog)a.enable(1);if(M.flatShading)a.enable(2);if(M.logarithmicDepthBuffer)a.enable(3);if(M.reversedDepthBuffer)a.enable(4);if(M.skinning)a.enable(5);if(M.morphTargets)a.enable(6);if(M.morphNormals)a.enable(7);if(M.morphColors)a.enable(8);if(M.premultipliedAlpha)a.enable(9);if(M.shadowMapEnabled)a.enable(10);if(M.doubleSided)a.enable(11);if(M.flipSided)a.enable(12);if(M.useDepthPacking)a.enable(13);if(M.dithering)a.enable(14);if(M.transmission)a.enable(15);if(M.sheen)a.enable(16);if(M.opaque)a.enable(17);if(M.pointsUvs)a.enable(18);if(M.decodeVideoTexture)a.enable(19);if(M.decodeVideoTextureEmissive)a.enable(20);if(M.alphaToCoverage)a.enable(21);if(M.numLightProbeGrids>0)a.enable(22);if(M.hasPositionAttribute)a.enable(23);g.push(a.mask)}function v(g){let M=d[g.type],A;if(M){let I=Rn[M];A=Tu.clone(I.uniforms)}else A=g.uniforms;return A}function b(g,M){let A=h.get(M);if(A!==void 0)++A.usedTimes;else A=new Kx(t,M,g,s),c.push(A),h.set(M,A);return A}function y(g){if(--g.usedTimes===0){let M=c.indexOf(g);c[M]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function S(g){o.remove(g)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:v,acquireProgram:b,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:w}}function eb(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);if(o===void 0)o={},t.set(a,o);return o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function nb(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.material.id!==e.material.id)return t.material.id-e.material.id;else if(t.materialVariant!==e.materialVariant)return t.materialVariant-e.materialVariant;else if(t.z!==e.z)return t.z-e.z;else return t.id-e.id}function Zu(t,e){if(t.groupOrder!==e.groupOrder)return t.groupOrder-e.groupOrder;else if(t.renderOrder!==e.renderOrder)return t.renderOrder-e.renderOrder;else if(t.z!==e.z)return e.z-t.z;else return t.id-e.id}function Ju(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d){let p=0;if(d.isInstancedMesh)p+=2;if(d.isSkinnedMesh)p+=1;return p}function o(d,p,x,_,m,f){let v=t[e];if(v===void 0)v={id:d.id,object:d,geometry:p,material:x,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:f},t[e]=v;else v.id=d.id,v.object=d,v.geometry=p,v.material=x,v.materialVariant=a(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=m,v.group=f;return e++,v}function l(d,p,x,_,m,f,v){if(v.reversedDepth===!0)m=-m;let b=o(d,p,x,_,m,f);if(x.transmission>0)i.push(b);else if(x.transparent===!0)s.push(b);else n.push(b)}function c(d,p,x,_,m,f){let v=o(d,p,x,_,m,f);if(x.transmission>0)i.unshift(v);else if(x.transparent===!0)s.unshift(v);else n.unshift(v)}function h(d,p){if(n.length>1)n.sort(d||nb);if(i.length>1)i.sort(p||Zu);if(s.length>1)s.sort(p||Zu)}function u(){for(let d=e,p=t.length;d<p;d++){let x=t[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function ib(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;if(r===void 0)a=new Ju,t.set(i,[a]);else if(s>=r.length)a=new Ju,r.push(a);else a=r[s];return a}function n(){t=new WeakMap}return{get:e,dispose:n}}function sb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Lt};break;case"SpotLight":n={position:new O,direction:new O,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":n={color:new Lt,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function rb(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var ab=0;function ob(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function lb(t){let e=new sb,n=rb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new oe,a=new oe;function o(c){let h=0,u=0,d=0,p=0,x=0,_=0,m=0,f=0,v=0,b=0,y=0,S=0,w=0,g=0,M=0,A=0;c.sort(ob);for(let C=0,L=c.length;C<L;C++){let U=c[C],{color:D,intensity:k,distance:X}=U,z=null;if(U.shadow&&U.shadow.map)if(U.shadow.map.texture.format===_i)z=U.shadow.map.texture;else z=U.shadow.map.depthTexture||U.shadow.map.texture;if(U.isAmbientLight)h+=D.r*k,u+=D.g*k,d+=D.b*k;else if(U.isSunLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,Y=n.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[x]=Y,i.sunShadowMap[x]=z;let ct=H.getViewportCount();for(let ot=0;ot<ct;ot++)i.sunShadowMatrix[_+ot]=H.getMatrix(ot),i.sunShadowCascade[_+ot]=H._cascadeData[ot];_+=ct,x++}i.sun[p]=Z,p++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let H=U.shadow,Y=n.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.directionalShadow[m]=Y,i.directionalShadowMap[m]=z,i.directionalShadowMatrix[m]=U.shadow.matrix,S++}i.directional[m]=Z,m++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(D).multiplyScalar(k),Z.distance=X,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,i.spot[v]=Z;let H=U.shadow;if(U.map){if(i.spotLightMap[M]=U.map,M++,H.updateMatrices(U),U.castShadow)A++}if(i.spotLightMatrix[v]=H.matrix,U.castShadow){let Y=n.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=z,g++}v++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(D).multiplyScalar(k),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),i.rectArea[b]=Z,b++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let H=U.shadow,Y=n.get(U);Y.shadowIntensity=H.intensity,Y.shadowBias=H.bias,Y.shadowNormalBias=H.normalBias,Y.shadowRadius=H.radius,Y.shadowMapSize=H.mapSize,Y.shadowCameraNear=H.camera.near,Y.shadowCameraFar=H.camera.far,i.pointShadow[f]=Y,i.pointShadowMap[f]=z,i.pointShadowMatrix[f]=U.shadow.matrix,w++}i.point[f]=Z,f++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar(k),Z.groundColor.copy(U.groundColor).multiplyScalar(k),i.hemi[y]=Z,y++}}if(b>0)if(t.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2;else i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let I=i.hash;if(I.sunLength!==p||I.directionalLength!==m||I.pointLength!==f||I.spotLength!==v||I.rectAreaLength!==b||I.hemiLength!==y||I.numSunShadows!==x||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==g||I.numSpotMaps!==M)i.sun.length=p,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=f,i.hemi.length=y,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-A,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=A,I.sunLength=p,I.directionalLength=m,I.pointLength=f,I.spotLength=v,I.rectAreaLength=b,I.hemiLength=y,I.numSunShadows=x,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=g,I.numSpotMaps=M,i.version=ab++}function l(c,h){let u=0,d=0,p=0,x=0,_=0,m=0,f=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){let y=c[v];if(y.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),u++}else if(y.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),d++}else if(y.isSpotLight){let S=i.spot[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(f),x++}else if(y.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),a.identity(),r.copy(y.matrixWorld),r.premultiply(f),a.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(f),p++}else if(y.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(f),m++}}}return{setup:o,setupView:l,state:i}}function Ku(t){let e=new lb(t),n=[],i=[],s=[];function r(u){h.camera=u,n.length=0,i.length=0,s.length=0}function a(u){if(u.isLightProbeGrid)s.push(u);else n.push(u)}function o(u){i.push(u)}function l(){e.setup(n),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(n,u)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function cb(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;if(a===void 0)o=new Ku(t),e.set(s,[o]);else if(r>=a.length)o=new Ku(t),a.push(o);else o=a[r];return o}function i(){e=new WeakMap}return{get:n,dispose:i}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`,db=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],fb=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],ju=new oe,Hs=new O,nc=new O;function pb(t,e,n){let i=new fi,s=new ut,r=new ut,a=new _e,o=new ks,l=new kl,c={},h=n.maxTextureSize,u={[Qi]:Ye,[Ye]:Qi,[Sn]:Sn},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Me;x.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let f=this.type;this.render=function(w,g,M){if(m.enabled===!1)return;if(m.autoUpdate===!1&&m.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Nr)qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss;let A=t.getRenderTarget(),I=t.getActiveCubeFace(),C=t.getActiveMipmapLevel(),L=t.state;if(L.setBlending(mi),L.buffers.depth.getReversed()===!0)L.buffers.color.setClear(0,0,0,0);else L.buffers.color.setClear(1,1,1,1);L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=f!==this.type;if(U)g.traverse(function(D){if(D.material)if(Array.isArray(D.material))D.material.forEach((k)=>k.needsUpdate=!0);else D.material.needsUpdate=!0});for(let D=0,k=w.length;D<k;D++){let X=w[D],z=X.shadow;if(z===void 0){qt("WebGLShadowMap:",X,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Z=z.getFrameExtents();if(s.multiply(Z),r.copy(z.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,z.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,z.mapSize.y=r.y}let H=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=H,z.map===null||U===!0){if(z.map!==null){if(z.map.depthTexture!==null)z.map.depthTexture.dispose(),z.map.depthTexture=null;z.map.dispose()}if(this.type===ji){if(X.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new sn(s.x,s.y,{format:_i,type:Tn,minFilter:nn,magFilter:nn,generateMipmaps:!1}),z.map.texture.name=X.name+".shadowMap",z.map.depthTexture=new ei(s.x,s.y,En),z.map.depthTexture.name=X.name+".shadowMapDepth",z.map.depthTexture.format=bi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je}else{if(X.isPointLight)z.map=new _a(s.x),z.map.depthTexture=new ea(s.x,Qn);else z.map=new sn(s.x,s.y),z.map.depthTexture=new ei(s.x,s.y,Qn);if(z.map.depthTexture.name=X.name+".shadowMap",z.map.depthTexture.format=bi,this.type===Ss)z.map.depthTexture.compareFunction=H?bl:xl,z.map.depthTexture.minFilter=nn,z.map.depthTexture.magFilter=nn;else z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=je,z.map.depthTexture.magFilter=je}z.camera.updateProjectionMatrix()}if(z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y))z.map.setSize(s.x,s.y);let Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();if(X.isPointLight!==!0)z.updateMatrices(X,M);let ct=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:M.layers;for(let ot=0;ot<Y;ot++){let et=z.getCamera(ot);if(X.isPointLight){let{camera:at,matrix:Et}=z,It=X.distance||at.far;if(It!==at.far)at.far=It,at.updateProjectionMatrix();Hs.setFromMatrixPosition(X.matrixWorld),at.position.copy(Hs),nc.copy(at.position),nc.add(db[ot]),at.up.copy(fb[ot]),at.lookAt(nc),at.updateMatrixWorld(),Et.makeTranslation(-Hs.x,-Hs.y,-Hs.z),ju.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),z._frustum.setFromProjectionMatrix(ju,at.coordinateSystem,at.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,ot),t.clear();else{if(ot===0)t.setRenderTarget(z.map),t.clear();let at=z.getViewport(ot);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),L.viewport(a)}i=z.getFrustum(ot),y(g,M,et,X,ct,this.type)}if(z.isPointLightShadow!==!0&&this.type===ji)v(z,M);z.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(A,I,C)};function v(w,g){let M=e.update(_);if(d.defines.VSM_SAMPLES!==w.blurSamples)d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new sn(s.x,s.y,{format:_i,type:Tn});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(g,null,M,d,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(g,null,M,p,_,null)}function b(w,g,M,A){let I=null,C=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)I=C;else if(I=M.isPointLight===!0?l:o,t.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let L=I.uuid,U=g.uuid,D=c[L];if(D===void 0)D={},c[L]=D;let k=D[U];if(k===void 0)k=I.clone(),D[U]=k,g.addEventListener("dispose",S);I=k}if(I.visible=g.visible,I.wireframe=g.wireframe,A===ji)I.side=g.shadowSide!==null?g.shadowSide:g.side;else I.side=g.shadowSide!==null?g.shadowSide:u[g.side];if(I.alphaMap=g.alphaMap,I.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,I.map=g.map,I.clipShadows=g.clipShadows,I.clippingPlanes=g.clippingPlanes,I.clipIntersection=g.clipIntersection,I.displacementMap=g.displacementMap,I.displacementScale=g.displacementScale,I.displacementBias=g.displacementBias,I.wireframeLinewidth=g.wireframeLinewidth,I.linewidth=g.linewidth,M.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let L=t.properties.get(I);L.light=M}return I}function y(w,g,M,A,I,C){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&C===ji)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let D=e.update(w),k=w.material;if(Array.isArray(k)){let X=D.groups;for(let z=0,Z=X.length;z<Z;z++){let H=X[z],Y=k[H.materialIndex];if(Y&&Y.visible){let ct=b(w,Y,A,C);w.onBeforeShadow(t,w,g,M,D,ct,H),t.renderBufferDirect(M,null,D,ct,w,H),w.onAfterShadow(t,w,g,M,D,ct,H)}}}else if(k.visible){let X=b(w,k,A,C);w.onBeforeShadow(t,w,g,M,D,X,null),t.renderBufferDirect(M,null,D,X,w,null),w.onAfterShadow(t,w,g,M,D,X,null)}}}let U=w.children;for(let D=0,k=U.length;D<k;D++)y(U[D],g,M,A,I,C)}function S(w){w.target.removeEventListener("dispose",S);for(let M in c){let A=c[M],I=w.target.uuid;if(I in A)A[I].dispose(),delete A[I]}}}function mb(t,e){function n(){let N=!1,tt=new _e,rt=null,ht=new _e(0,0,0,0);return{setMask:function(Mt){if(rt!==Mt&&!N)t.colorMask(Mt,Mt,Mt,Mt),rt=Mt},setLocked:function(Mt){N=Mt},setClear:function(Mt,Tt,Ct,ft,Qt){if(Qt===!0)Mt*=ft,Tt*=ft,Ct*=ft;if(tt.set(Mt,Tt,Ct,ft),ht.equals(tt)===!1)t.clearColor(Mt,Tt,Ct,ft),ht.copy(tt)},reset:function(){N=!1,rt=null,ht.set(-1,0,0,0)}}}function i(){let N=!1,tt=!1,rt=null,ht=null,Mt=null;return{setReversed:function(Tt){if(tt!==Tt){let Ct=e.get("EXT_clip_control");if(Tt)Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT);else Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);tt=Tt;let ft=Mt;Mt=null,this.setClear(ft)}},getReversed:function(){return tt},setTest:function(Tt){if(Tt)mt(t.DEPTH_TEST);else jt(t.DEPTH_TEST)},setMask:function(Tt){if(rt!==Tt&&!N)t.depthMask(Tt),rt=Tt},setFunc:function(Tt){if(tt)Tt=_u[Tt];if(ht!==Tt){switch(Tt){case Xh:t.depthFunc(t.NEVER);break;case qh:t.depthFunc(t.ALWAYS);break;case $h:t.depthFunc(t.LESS);break;case So:t.depthFunc(t.LEQUAL);break;case Yh:t.depthFunc(t.EQUAL);break;case Zh:t.depthFunc(t.GEQUAL);break;case Jh:t.depthFunc(t.GREATER);break;case Kh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}ht=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){if(Mt!==Tt){if(Mt=Tt,tt)Tt=1-Tt;t.clearDepth(Tt)}},reset:function(){N=!1,rt=null,ht=null,Mt=null,tt=!1}}}function s(){let N=!1,tt=null,rt=null,ht=null,Mt=null,Tt=null,Ct=null,ft=null,Qt=null;return{setTest:function(Bt){if(!N)if(Bt)mt(t.STENCIL_TEST);else jt(t.STENCIL_TEST)},setMask:function(Bt){if(tt!==Bt&&!N)t.stencilMask(Bt),tt=Bt},setFunc:function(Bt,St,ee){if(rt!==Bt||ht!==St||Mt!==ee)t.stencilFunc(Bt,St,ee),rt=Bt,ht=St,Mt=ee},setOp:function(Bt,St,ee){if(Tt!==Bt||Ct!==St||ft!==ee)t.stencilOp(Bt,St,ee),Tt=Bt,Ct=St,ft=ee},setLocked:function(Bt){N=Bt},setClear:function(Bt){if(Qt!==Bt)t.clearStencil(Bt),Qt=Bt},reset:function(){N=!1,tt=null,rt=null,ht=null,Mt=null,Tt=null,Ct=null,ft=null,Qt=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},p=new WeakMap,x=[],_=null,m=!1,f=null,v=null,b=null,y=null,S=null,w=null,g=null,M=new Lt(0,0,0),A=0,I=!1,C=null,L=null,U=null,D=null,k=null,X=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Z=0,H=t.getParameter(t.VERSION);if(H.indexOf("WebGL")!==-1)Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=Z>=1;else if(H.indexOf("OpenGL ES")!==-1)Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=Z>=2;let Y=null,ct={},ot=t.getParameter(t.SCISSOR_BOX),et=t.getParameter(t.VIEWPORT),at=new _e().fromArray(ot),Et=new _e().fromArray(et);function It(N,tt,rt,ht){let Mt=new Uint8Array(4),Tt=t.createTexture();t.bindTexture(N,Tt),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ct=0;Ct<rt;Ct++)if(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)t.texImage3D(tt,0,t.RGBA,1,1,ht,0,t.RGBA,t.UNSIGNED_BYTE,Mt);else t.texImage2D(tt+Ct,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Mt);return Tt}let Dt={};Dt[t.TEXTURE_2D]=It(t.TEXTURE_2D,t.TEXTURE_2D,1),Dt[t.TEXTURE_CUBE_MAP]=It(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[t.TEXTURE_2D_ARRAY]=It(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Dt[t.TEXTURE_3D]=It(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),mt(t.DEPTH_TEST),a.setFunc(So),vt(!1),yt(_o),mt(t.CULL_FACE),j(mi);function mt(N){if(h[N]!==!0)t.enable(N),h[N]=!0}function jt(N){if(h[N]!==!1)t.disable(N),h[N]=!1}function Vt(N,tt){if(N===t.FRAMEBUFFER){if(d[t.DRAW_FRAMEBUFFER]===tt&&d[t.READ_FRAMEBUFFER]===tt)return!1;return t.bindFramebuffer(t.FRAMEBUFFER,tt),d[t.DRAW_FRAMEBUFFER]=tt,d[t.READ_FRAMEBUFFER]=tt,!0}if(d[N]===tt)return!1;return t.bindFramebuffer(N,tt),d[N]=tt,!0}function Pt(N){if(N===t.FRAMEBUFFER)N=t.DRAW_FRAMEBUFFER;return d[N]||null}function Zt(N,tt){let rt=x,ht=!1;if(N){if(rt=p.get(tt),rt===void 0)rt=[],p.set(tt,rt);let Mt=N.textures;if(rt.length!==Mt.length||rt[0]!==t.COLOR_ATTACHMENT0){for(let Tt=0,Ct=Mt.length;Tt<Ct;Tt++)rt[Tt]=t.COLOR_ATTACHMENT0+Tt;rt.length=Mt.length,ht=!0}}else if(rt[0]!==t.BACK)rt[0]=t.BACK,ht=!0;if(ht)t.drawBuffers(rt)}function P(N){if(_!==N)return t.useProgram(N),_=N,!0;return!1}let K={[ts]:t.FUNC_ADD,[Th]:t.FUNC_SUBTRACT,[Ah]:t.FUNC_REVERSE_SUBTRACT};K[Rh]=t.MIN,K[Ch]=t.MAX;let G={[Ih]:t.ZERO,[Ph]:t.ONE,[Lh]:t.SRC_COLOR,[Nh]:t.SRC_ALPHA,[zh]:t.SRC_ALPHA_SATURATE,[Bh]:t.DST_COLOR,[Fh]:t.DST_ALPHA,[Dh]:t.ONE_MINUS_SRC_COLOR,[Uh]:t.ONE_MINUS_SRC_ALPHA,[kh]:t.ONE_MINUS_DST_COLOR,[Oh]:t.ONE_MINUS_DST_ALPHA,[Hh]:t.CONSTANT_COLOR,[Gh]:t.ONE_MINUS_CONSTANT_COLOR,[Vh]:t.CONSTANT_ALPHA,[Wh]:t.ONE_MINUS_CONSTANT_ALPHA};function j(N,tt,rt,ht,Mt,Tt,Ct,ft,Qt,Bt){if(N===mi){if(m===!0)jt(t.BLEND),m=!1;return}if(m===!1)mt(t.BLEND),m=!0;if(N!==Eh){if(N!==f||Bt!==I){if(v!==ts||S!==ts)t.blendEquation(t.FUNC_ADD),v=ts,S=ts;if(Bt)switch(N){case ws:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yo:t.blendFunc(t.ONE,t.ONE);break;case vo:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Mo:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Xt("WebGLState: Invalid blending: ",N);break}else switch(N){case ws:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case yo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case vo:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mo:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",N);break}b=null,y=null,w=null,g=null,M.set(0,0,0),A=0,f=N,I=Bt}return}if(Mt=Mt||tt,Tt=Tt||rt,Ct=Ct||ht,tt!==v||Mt!==S)t.blendEquationSeparate(K[tt],K[Mt]),v=tt,S=Mt;if(rt!==b||ht!==y||Tt!==w||Ct!==g)t.blendFuncSeparate(G[rt],G[ht],G[Tt],G[Ct]),b=rt,y=ht,w=Tt,g=Ct;if(ft.equals(M)===!1||Qt!==A)t.blendColor(ft.r,ft.g,ft.b,Qt),M.copy(ft),A=Qt;f=N,I=!1}function it(N,tt){N.side===Sn?jt(t.CULL_FACE):mt(t.CULL_FACE);let rt=N.side===Ye;if(tt)rt=!rt;vt(rt),N.blending===ws&&N.transparent===!1?j(mi):j(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let ht=N.stencilWrite;if(o.setTest(ht),ht)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Rt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?mt(t.SAMPLE_ALPHA_TO_COVERAGE):jt(t.SAMPLE_ALPHA_TO_COVERAGE)}function vt(N){if(C!==N){if(N)t.frontFace(t.CW);else t.frontFace(t.CCW);C=N}}function yt(N){if(N!==Sh){if(mt(t.CULL_FACE),N!==L)if(N===_o)t.cullFace(t.BACK);else if(N===wh)t.cullFace(t.FRONT);else t.cullFace(t.FRONT_AND_BACK)}else jt(t.CULL_FACE);L=N}function zt(N){if(N!==U){if(z)t.lineWidth(N);U=N}}function Rt(N,tt,rt){if(N){if(mt(t.POLYGON_OFFSET_FILL),D!==tt||k!==rt){if(D=tt,k=rt,a.getReversed())tt=-tt,rt=-rt;t.polygonOffset(tt,rt)}}else jt(t.POLYGON_OFFSET_FILL)}function Ft(N){if(N)mt(t.SCISSOR_TEST);else jt(t.SCISSOR_TEST)}function F(N){if(N===void 0)N=t.TEXTURE0+X-1;if(Y!==N)t.activeTexture(N),Y=N}function he(N,tt,rt){if(rt===void 0)if(Y===null)rt=t.TEXTURE0+X-1;else rt=Y;let ht=ct[rt];if(ht===void 0)ht={type:void 0,texture:void 0},ct[rt]=ht;if(ht.type!==N||ht.texture!==tt){if(Y!==rt)t.activeTexture(rt),Y=rt;t.bindTexture(N,tt||Dt[N]),ht.type=N,ht.texture=tt}}function $t(){let N=ct[Y];if(N!==void 0&&N.type!==void 0)t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function ue(){try{t.compressedTexImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function de(){try{t.texSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Wt(){try{t.texSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Kt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function Te(){try{t.compressedTexSubImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function R(){try{t.texStorage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function E(){try{t.texStorage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function V(){try{t.texImage2D(...arguments)}catch(N){Xt("WebGLState:",N)}}function lt(){try{t.texImage3D(...arguments)}catch(N){Xt("WebGLState:",N)}}function st(N){if(u[N]!==void 0)return u[N];else return t.getParameter(N)}function dt(N,tt){if(u[N]!==tt)t.pixelStorei(N,tt),u[N]=tt}function xt(N){if(at.equals(N)===!1)t.scissor(N.x,N.y,N.z,N.w),at.copy(N)}function Q(N){if(Et.equals(N)===!1)t.viewport(N.x,N.y,N.z,N.w),Et.copy(N)}function nt(N,tt){let rt=c.get(tt);if(rt===void 0)rt=new WeakMap,c.set(tt,rt);let ht=rt.get(N);if(ht===void 0)ht=t.getUniformBlockIndex(tt,N.name),t.uniformBlockBinding(tt,ht,ht),rt.set(N,ht)}function pt(N,tt,rt){let Mt=c.get(tt).get(N);if(l[Mt]!==rt)t.bindBufferBase(t.UNIFORM_BUFFER,Mt,rt),l[Mt]=rt}function Ht(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},u={},Y=null,ct={},d={},l={},p=new WeakMap,x=[],_=null,m=!1,f=null,v=null,b=null,y=null,S=null,w=null,g=null,M=new Lt(0,0,0),A=0,I=!1,C=null,L=null,U=null,D=null,k=null,at.set(0,0,t.canvas.width,t.canvas.height),Et.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:mt,disable:jt,bindFramebuffer:Vt,getBoundFramebuffer:Pt,drawBuffers:Zt,useProgram:P,setBlending:j,setMaterial:it,setFlipSided:vt,setCullFace:yt,setLineWidth:zt,setPolygonOffset:Rt,setScissorTest:Ft,activeTexture:F,bindTexture:he,unbindTexture:$t,compressedTexImage2D:ue,compressedTexImage3D:gt,texImage2D:V,texImage3D:lt,pixelStorei:dt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:pt,texStorage2D:R,texStorage3D:E,texSubImage2D:de,texSubImage3D:Wt,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Te,scissor:xt,viewport:Q,reset:Ht}}function gb(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,d,p=new WeakMap,x=new Set,_=new FinalizationRegistry((R)=>x.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function f(R,E){return m?new OffscreenCanvas(R,E):_s("canvas")}function v(R,E,V){let lt=1,st=Te(R);if(st.width>V||st.height>V)lt=V/Math.max(st.width,st.height);if(lt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let dt=Math.floor(lt*st.width),xt=Math.floor(lt*st.height);if(d===void 0)d=f(dt,xt);let Q=E?f(dt,xt):d;return Q.width=dt,Q.height=xt,Q.getContext("2d").drawImage(R,0,0,dt,xt),qt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+dt+"x"+xt+")."),Q}else{if("data"in R)qt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+").");return R}return R}function b(R){if(R.type===En&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function y(R){t.generateMipmap(R)}function S(R){if(R.isWebGLCubeRenderTarget)return t.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return t.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return t.TEXTURE_2D_ARRAY;return t.TEXTURE_2D}function w(R,E,V,lt,st,dt=!1){if(R!==null){if(t[R]!==void 0)return t[R];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;if(lt){if(xt=e.get("EXT_texture_norm16"),!xt)qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let Q=E;if(E===t.RED){if(V===t.FLOAT)Q=t.R32F;if(V===t.HALF_FLOAT)Q=t.R16F;if(V===t.UNSIGNED_BYTE)Q=t.R8;if(V===t.UNSIGNED_SHORT&&xt)Q=xt.R16_EXT;if(V===t.SHORT&&xt)Q=xt.R16_SNORM_EXT}if(E===t.RED_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.R8UI;if(V===t.UNSIGNED_SHORT)Q=t.R16UI;if(V===t.UNSIGNED_INT)Q=t.R32UI;if(V===t.BYTE)Q=t.R8I;if(V===t.SHORT)Q=t.R16I;if(V===t.INT)Q=t.R32I}if(E===t.RG){if(V===t.FLOAT)Q=t.RG32F;if(V===t.HALF_FLOAT)Q=t.RG16F;if(V===t.UNSIGNED_BYTE)Q=t.RG8;if(V===t.UNSIGNED_SHORT&&xt)Q=xt.RG16_EXT;if(V===t.SHORT&&xt)Q=xt.RG16_SNORM_EXT}if(E===t.RG_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RG8UI;if(V===t.UNSIGNED_SHORT)Q=t.RG16UI;if(V===t.UNSIGNED_INT)Q=t.RG32UI;if(V===t.BYTE)Q=t.RG8I;if(V===t.SHORT)Q=t.RG16I;if(V===t.INT)Q=t.RG32I}if(E===t.RGB_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGB8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGB16UI;if(V===t.UNSIGNED_INT)Q=t.RGB32UI;if(V===t.BYTE)Q=t.RGB8I;if(V===t.SHORT)Q=t.RGB16I;if(V===t.INT)Q=t.RGB32I}if(E===t.RGBA_INTEGER){if(V===t.UNSIGNED_BYTE)Q=t.RGBA8UI;if(V===t.UNSIGNED_SHORT)Q=t.RGBA16UI;if(V===t.UNSIGNED_INT)Q=t.RGBA32UI;if(V===t.BYTE)Q=t.RGBA8I;if(V===t.SHORT)Q=t.RGBA16I;if(V===t.INT)Q=t.RGBA32I}if(E===t.RGB){if(V===t.UNSIGNED_SHORT&&xt)Q=xt.RGB16_EXT;if(V===t.SHORT&&xt)Q=xt.RGB16_SNORM_EXT;if(V===t.UNSIGNED_INT_5_9_9_9_REV)Q=t.RGB9_E5;if(V===t.UNSIGNED_INT_10F_11F_11F_REV)Q=t.R11F_G11F_B10F}if(E===t.RGBA){let nt=dt?gl:re.getTransfer(st);if(V===t.FLOAT)Q=t.RGBA32F;if(V===t.HALF_FLOAT)Q=t.RGBA16F;if(V===t.UNSIGNED_BYTE)Q=nt===ge?t.SRGB8_ALPHA8:t.RGBA8;if(V===t.UNSIGNED_SHORT&&xt)Q=xt.RGBA16_EXT;if(V===t.SHORT&&xt)Q=xt.RGBA16_SNORM_EXT;if(V===t.UNSIGNED_SHORT_4_4_4_4)Q=t.RGBA4;if(V===t.UNSIGNED_SHORT_5_5_5_1)Q=t.RGB5_A1}if(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)e.get("EXT_color_buffer_float");return Q}function g(R,E){let V;if(R){if(E===null||E===Qn||E===xi)V=t.DEPTH24_STENCIL8;else if(E===En)V=t.DEPTH32F_STENCIL8;else if(E===Rs)V=t.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(E===null||E===Qn||E===xi)V=t.DEPTH_COMPONENT24;else if(E===En)V=t.DEPTH_COMPONENT32F;else if(E===Rs)V=t.DEPTH_COMPONENT16;return V}function M(R,E){if(b(R)===!0||R.isFramebufferTexture&&R.minFilter!==je&&R.minFilter!==nn)return Math.log2(Math.max(E.width,E.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return E.mipmaps.length;else return 1}function A(R){let E=new WeakRef(R);i.get(R).__ref=E,x.add(E),_.register(R,E,E)}function I(R){let E=i.get(R).__ref;if(E===void 0)return;x.delete(E),_.unregister(E)}function C(R){U(R.target)}function L(R){D(R.target)}function U(R){if(R.removeEventListener("dispose",C),I(R),X(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)u.delete(R)}function D(R){R.removeEventListener("dispose",L),I(R),Z(R)}function k(){for(let R of x){let E=R.deref();if(E===void 0)continue;if(E.isRenderTarget===!0)D(E);else U(E)}x.clear(),u.clear()}function X(R){let E=i.get(R);if(E.__webglInit===void 0)return;let V=R.source,lt=p.get(V);if(lt){let st=lt[E.__cacheKey];if(st.usedTimes--,st.usedTimes===0)z(R);if(Object.keys(lt).length===0)p.delete(V)}i.remove(R)}function z(R){let E=i.get(R);t.deleteTexture(E.__webglTexture);let V=R.source,lt=p.get(V);delete lt[E.__cacheKey],a.memory.textures--}function Z(R){let E=i.get(R);if(E.__depthDisposeCallback)E.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R)U(V);if(R.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let dt=0;dt<E.__webglFramebuffer[st].length;dt++)t.deleteFramebuffer(E.__webglFramebuffer[st][dt]);else t.deleteFramebuffer(E.__webglFramebuffer[st]);if(E.__webglDepthbuffer)t.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)t.deleteFramebuffer(E.__webglFramebuffer[st]);else t.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer)t.deleteRenderbuffer(E.__webglDepthbuffer);if(E.__webglMultisampledFramebuffer)t.deleteFramebuffer(E.__webglMultisampledFramebuffer);if(E.__webglColorRenderbuffer){for(let st=0;st<E.__webglColorRenderbuffer.length;st++)if(E.__webglColorRenderbuffer[st])t.deleteRenderbuffer(E.__webglColorRenderbuffer[st])}if(E.__webglDepthRenderbuffer)t.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let lt=R.textures;for(let st=0,dt=lt.length;st<dt;st++){let xt=i.get(lt[st]);if(xt.__webglTexture)t.deleteTexture(xt.__webglTexture),a.memory.textures--;i.remove(lt[st])}i.remove(R)}let H=0;function Y(){H=0}function ct(){return H}function ot(R){H=R}function et(){let R=H;if(R>=s.maxTextures)qt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return H+=1,R}function at(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.mipmapsAutoUpdate),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function Et(R,E){let V=i.get(R);if(R.isVideoTexture)Wt(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let lt=R.image;if(lt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{j(V,R,E);return}}else if(R.isExternalTexture)V.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(t.TEXTURE_2D,V.__webglTexture,t.TEXTURE0+E)}function It(R,E){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){j(V,R,E);return}else if(R.isExternalTexture)V.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(t.TEXTURE_2D_ARRAY,V.__webglTexture,t.TEXTURE0+E)}function Dt(R,E){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){j(V,R,E);return}n.bindTexture(t.TEXTURE_3D,V.__webglTexture,t.TEXTURE0+E)}function mt(R,E){let V=i.get(R);if(R.version>0&&V.__version!==R.version){it(V,R,E);return}n.bindTexture(t.TEXTURE_CUBE_MAP,V.__webglTexture,t.TEXTURE0+E)}let jt={[Ur]:t.REPEAT,[Fr]:t.CLAMP_TO_EDGE,[eu]:t.MIRRORED_REPEAT},Vt={[je]:t.NEAREST,[Or]:t.NEAREST_MIPMAP_NEAREST,[Io]:t.NEAREST_MIPMAP_LINEAR,[nn]:t.LINEAR,[nu]:t.LINEAR_MIPMAP_NEAREST,[es]:t.LINEAR_MIPMAP_LINEAR},Pt={[uu]:t.NEVER,[_l]:t.ALWAYS,[du]:t.LESS,[xl]:t.LEQUAL,[fu]:t.EQUAL,[bl]:t.GEQUAL,[pu]:t.GREATER,[mu]:t.NOTEQUAL};function Zt(R,E){let{magFilter:V,minFilter:lt}=E;if(E.type===En&&E.format!==bi&&E.format!==Bn&&e.has("OES_texture_float_linear")===!1){if(V!==je||lt!==je&&lt!==Or)vn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");V=je,lt=lt!==je&&lt!==nn&&E.mipmaps.length>0?Or:je}if(t.texParameteri(R,t.TEXTURE_WRAP_S,jt[E.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,jt[E.wrapT]),R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)t.texParameteri(R,t.TEXTURE_WRAP_R,jt[E.wrapR]);if(t.texParameteri(R,t.TEXTURE_MAG_FILTER,Vt[V]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Vt[lt]),E.compareFunction)t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction]);if(e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===je)return;if(E.minFilter!==Io&&E.minFilter!==es)return;if(E.type===En&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let st=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function P(R,E){let V=!1;if(R.__webglInit===void 0)R.__webglInit=!0,E.addEventListener("dispose",C),A(E);let lt=E.source,st=p.get(lt);if(st===void 0)st={},p.set(lt,st);let dt=at(E);if(dt!==R.__cacheKey){if(st[dt]===void 0)st[dt]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,V=!0;st[dt].usedTimes++;let xt=st[R.__cacheKey];if(xt!==void 0){if(st[R.__cacheKey].usedTimes--,xt.usedTimes===0)z(E)}R.__cacheKey=dt,R.__webglTexture=st[dt].texture}return V}function K(R,E,V){return Math.floor(Math.floor(R/V)/E)}function G(R,E,V,lt){let dt=R.updateRanges;if(dt.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,E.width,E.height,V,lt,E.data);else{dt.sort((Ht,N)=>Ht.start-N.start);let xt=0;for(let Ht=1;Ht<dt.length;Ht++){let N=dt[xt],tt=dt[Ht],rt=N.start+N.count,ht=K(tt.start,E.width,4),Mt=K(N.start,E.width,4);if(tt.start<=rt+1&&ht===Mt&&K(tt.start+tt.count-1,E.width,4)===ht)N.count=Math.max(N.count,tt.start+tt.count-N.start);else++xt,dt[xt]=tt}dt.length=xt+1;let Q=n.getParameter(t.UNPACK_ROW_LENGTH),nt=n.getParameter(t.UNPACK_SKIP_PIXELS),pt=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,E.width);for(let Ht=0,N=dt.length;Ht<N;Ht++){let tt=dt[Ht],rt=Math.floor(tt.start/4),ht=Math.ceil(tt.count/4),Mt=rt%E.width,Tt=Math.floor(rt/E.width),Ct=ht,ft=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Mt),n.pixelStorei(t.UNPACK_SKIP_ROWS,Tt),n.texSubImage2D(t.TEXTURE_2D,0,Mt,Tt,Ct,1,V,lt,E.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(t.UNPACK_SKIP_ROWS,pt)}}function j(R,E,V){let lt=t.TEXTURE_2D;if(E.isDataArrayTexture||E.isCompressedArrayTexture)lt=t.TEXTURE_2D_ARRAY;if(E.isData3DTexture)lt=t.TEXTURE_3D;let st=P(R,E),dt=E.source;n.bindTexture(lt,R.__webglTexture,t.TEXTURE0+V);let xt=i.get(dt);if(dt.version!==xt.__version||st===!0){if(n.activeTexture(t.TEXTURE0+V),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ft=re.getPrimaries(re.workingColorSpace),Qt=E.colorSpace===yi?null:re.getPrimaries(E.colorSpace),Bt=E.colorSpace===yi||ft===Qt?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=v(E.image,!1,s.maxTextureSize);nt=Kt(E,nt);let pt=r.convert(E.format,E.colorSpace),Ht=r.convert(E.type),N=w(E.internalFormat,pt,Ht,E.normalized,E.colorSpace,E.isVideoTexture);Zt(lt,E);let tt,rt=E.mipmaps,ht=E.isVideoTexture!==!0,Mt=xt.__version===void 0||st===!0,Tt=dt.dataReady,Ct=M(E,nt);if(E.isDepthTexture){if(N=g(E.format===Bn,E.type),Mt)if(ht)n.texStorage2D(t.TEXTURE_2D,1,N,nt.width,nt.height);else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,pt,Ht,null)}else if(E.isDataTexture)if(rt.length>0){if(ht&&Mt)n.texStorage2D(t.TEXTURE_2D,Ct,N,rt[0].width,rt[0].height);for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,tt.width,tt.height,pt,Ht,tt.data)}else n.texImage2D(t.TEXTURE_2D,ft,N,tt.width,tt.height,0,pt,Ht,tt.data);E.generateMipmaps=!1}else if(ht){if(Mt)n.texStorage2D(t.TEXTURE_2D,Ct,N,nt.width,nt.height);if(Tt)G(E,nt,pt,Ht)}else n.texImage2D(t.TEXTURE_2D,0,N,nt.width,nt.height,0,pt,Ht,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){if(ht&&Mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ct,N,rt[0].width,rt[0].height,nt.depth);for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],E.format!==On)if(pt!==null)if(ht){if(Tt)if(E.layerUpdates.size>0){let Bt=tc(tt.width,tt.height,E.format,E.type);for(let St of E.layerUpdates){let ee=tt.data.subarray(St*Bt/tt.data.BYTES_PER_ELEMENT,(St+1)*Bt/tt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,St,tt.width,tt.height,1,pt,ee)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,nt.depth,pt,tt.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ft,N,tt.width,tt.height,nt.depth,0,tt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Tt)n.texSubImage3D(t.TEXTURE_2D_ARRAY,ft,0,0,0,tt.width,tt.height,nt.depth,pt,Ht,tt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,ft,N,tt.width,tt.height,nt.depth,0,pt,Ht,tt.data);if(E.layerUpdates.size>0)E.clearLayerUpdates()}else{if(ht&&Mt)n.texStorage2D(t.TEXTURE_2D,Ct,N,rt[0].width,rt[0].height);for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],E.format!==On)if(pt!==null)if(ht){if(Tt)n.compressedTexSubImage2D(t.TEXTURE_2D,ft,0,0,tt.width,tt.height,pt,tt.data)}else n.compressedTexImage2D(t.TEXTURE_2D,ft,N,tt.width,tt.height,0,tt.data);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,tt.width,tt.height,pt,Ht,tt.data)}else n.texImage2D(t.TEXTURE_2D,ft,N,tt.width,tt.height,0,pt,Ht,tt.data)}else if(E.isDataArrayTexture)if(ht){if(Mt)n.texStorage3D(t.TEXTURE_2D_ARRAY,Ct,N,nt.width,nt.height,nt.depth);if(Tt)if(E.layerUpdates.size>0){let ft=tc(nt.width,nt.height,E.format,E.type);for(let Qt of E.layerUpdates){let Bt=nt.data.subarray(Qt*ft/nt.data.BYTES_PER_ELEMENT,(Qt+1)*ft/nt.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Qt,nt.width,nt.height,1,pt,Ht,Bt)}E.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ht,nt.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,pt,Ht,nt.data);else if(E.isData3DTexture)if(ht){if(Mt)n.texStorage3D(t.TEXTURE_3D,Ct,N,nt.width,nt.height,nt.depth);if(Tt)n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ht,nt.data)}else n.texImage3D(t.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,pt,Ht,nt.data);else if(E.isFramebufferTexture){if(Mt)if(ht)n.texStorage2D(t.TEXTURE_2D,Ct,N,nt.width,nt.height);else{let ft=nt.width,Qt=nt.height;for(let Bt=0;Bt<Ct;Bt++)n.texImage2D(t.TEXTURE_2D,Bt,N,ft,Qt,0,pt,Ht,null),ft>>=1,Qt>>=1}}else if(E.isHTMLTexture){if(typeof t.texElementSubImage2D==="function"){let ft=t.canvas;if(ft.getAttribute("content")!=="drawable")ft.setAttribute("content","drawable");if(!nt.hasAttribute("drawable"))nt.setAttribute("drawable","");if(nt.parentNode!==ft){ft.appendChild(nt),u.add(E),ft.onpaint=(ee)=>{let Se=ee.changedElements;for(let tn of u)if(Se.includes(tn.image))tn.needsUpdate=!0},ft.requestPaint();return}let Qt;try{Qt=ft.getElementImageDefaultSize(nt)}catch(ee){if(ee.name!=="InvalidStateError")throw ee;ft.requestPaint();return}let Bt=Math.ceil(Qt.width),St=Math.ceil(Qt.height);if(Bt===0||St===0)return;if(Mt||R.__width!==Bt||R.__height!==St)n.texImage2D(t.TEXTURE_2D,0,t.RGBA8,Bt,St,0,t.RGBA,t.UNSIGNED_BYTE,null),R.__width=Bt,R.__height=St;t.texElementSubImage2D(t.TEXTURE_2D,0,0,0,nt,{width:Bt,height:St}),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ht&&Mt){let ft=Te(rt[0]);n.texStorage2D(t.TEXTURE_2D,Ct,N,ft.width,ft.height)}for(let ft=0,Qt=rt.length;ft<Qt;ft++)if(tt=rt[ft],ht){if(Tt)n.texSubImage2D(t.TEXTURE_2D,ft,0,0,pt,Ht,tt)}else n.texImage2D(t.TEXTURE_2D,ft,N,pt,Ht,tt);E.generateMipmaps=!1}else if(ht){if(Mt){let ft=Te(nt);n.texStorage2D(t.TEXTURE_2D,Ct,N,ft.width,ft.height)}if(Tt)n.texSubImage2D(t.TEXTURE_2D,0,0,0,pt,Ht,nt)}else n.texImage2D(t.TEXTURE_2D,0,N,pt,Ht,nt);if(b(E)&&E.mipmapsAutoUpdate===!0)y(lt);if(xt.__version=dt.version,E.onUpdate)E.onUpdate(E)}R.__version=E.version}function it(R,E,V){if(E.image.length!==6)return;let lt=P(R,E),st=E.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+V);let dt=i.get(st);if(st.version!==dt.__version||lt===!0){n.activeTexture(t.TEXTURE0+V);let xt=re.getPrimaries(re.workingColorSpace),Q=E.colorSpace===yi?null:re.getPrimaries(E.colorSpace),nt=E.colorSpace===yi||xt===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let pt=E.isCompressedTexture||E.image[0].isCompressedTexture,Ht=E.image[0]&&E.image[0].isDataTexture,N=[];for(let St=0;St<6;St++){if(!pt&&!Ht)N[St]=v(E.image[St],!0,s.maxCubemapSize);else N[St]=Ht?E.image[St].image:E.image[St];N[St]=Kt(E,N[St])}let tt=N[0],rt=r.convert(E.format,E.colorSpace),ht=r.convert(E.type),Mt=w(E.internalFormat,rt,ht,E.normalized,E.colorSpace),Tt=E.isVideoTexture!==!0,Ct=dt.__version===void 0||lt===!0,ft=st.dataReady,Qt=M(E,tt);Zt(t.TEXTURE_CUBE_MAP,E);let Bt;if(E.isDepthTexture){if(Mt=g(E.format===Bn,E.type),Ct)if(Tt)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let St=0;St<6;St++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,tt.width,tt.height,0,rt,ht,null)}else if(pt){if(Tt&&Ct)n.texStorage2D(t.TEXTURE_CUBE_MAP,Qt,Mt,tt.width,tt.height);for(let St=0;St<6;St++){Bt=N[St].mipmaps;for(let ee=0;ee<Bt.length;ee++){let Se=Bt[ee];if(E.format!==On)if(rt!==null)if(Tt){if(ft)n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Se.width,Se.height,rt,Se.data)}else n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,Mt,Se.width,Se.height,0,Se.data);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,0,0,Se.width,Se.height,rt,ht,Se.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee,Mt,Se.width,Se.height,0,rt,ht,Se.data)}}}else{if(Bt=E.mipmaps,Tt&&Ct){if(Bt.length>0)Qt++;let St=Te(N[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Qt,Mt,St.width,St.height)}for(let St=0;St<6;St++)if(Ht){if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,N[St].width,N[St].height,rt,ht,N[St].data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,N[St].width,N[St].height,0,rt,ht,N[St].data);for(let ee=0;ee<Bt.length;ee++){let tn=Bt[ee].image[St].image;if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,tn.width,tn.height,rt,ht,tn.data)}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,Mt,tn.width,tn.height,0,rt,ht,tn.data)}}else{if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,rt,ht,N[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,Mt,rt,ht,N[St]);for(let ee=0;ee<Bt.length;ee++){let Se=Bt[ee];if(Tt){if(ft)n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,0,0,rt,ht,Se.image[St])}else n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+St,ee+1,Mt,rt,ht,Se.image[St])}}}if(b(E)&&E.mipmapsAutoUpdate===!0)y(t.TEXTURE_CUBE_MAP);if(dt.__version=st.version,E.onUpdate)E.onUpdate(E)}R.__version=E.version}function vt(R,E,V,lt,st,dt){let xt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),nt=w(V.internalFormat,xt,Q,V.normalized,V.colorSpace),pt=i.get(E),Ht=i.get(V);if(Ht.__renderTarget=E,!pt.__hasExternalTextures){let N=Math.max(1,E.width>>dt),tt=Math.max(1,E.height>>dt);if(st===t.TEXTURE_3D||st===t.TEXTURE_2D_ARRAY)n.texImage3D(st,dt,nt,N,tt,E.depth,0,xt,Q,null);else n.texImage2D(st,dt,nt,N,tt,0,xt,Q,null)}if(n.bindFramebuffer(t.FRAMEBUFFER,R),de(E))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,lt,st,Ht.__webglTexture,0,gt(E));else if(st===t.TEXTURE_2D||st>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)t.framebufferTexture2D(t.FRAMEBUFFER,lt,st,Ht.__webglTexture,dt);n.bindFramebuffer(t.FRAMEBUFFER,null)}function yt(R,E,V){if(t.bindRenderbuffer(t.RENDERBUFFER,R),E.depthBuffer){let lt=E.depthTexture,st=lt&&lt.isDepthTexture?lt.type:null,dt=g(E.stencilBuffer,st),xt=E.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(de(E))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(E),dt,E.width,E.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(E),dt,E.width,E.height);else t.renderbufferStorage(t.RENDERBUFFER,dt,E.width,E.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,xt,t.RENDERBUFFER,R)}else{let lt=E.textures;for(let st=0;st<lt.length;st++){let dt=lt[st],xt=r.convert(dt.format,dt.colorSpace),Q=r.convert(dt.type),nt=w(dt.internalFormat,xt,Q,dt.normalized,dt.colorSpace);if(de(E))o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,gt(E),nt,E.width,E.height);else if(V)t.renderbufferStorageMultisample(t.RENDERBUFFER,gt(E),nt,E.width,E.height);else t.renderbufferStorage(t.RENDERBUFFER,nt,E.width,E.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function zt(R,E,V){let lt=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(E.depthTexture);st.__renderTarget=E;let dt=lt?E.depthTexture.image[0]:E.depthTexture.image;if(!st.__webglTexture||dt.width!==E.width||dt.height!==E.height)dt.width=E.width,dt.height=E.height,E.depthTexture.needsUpdate=!0;if(lt)mt(E.depthTexture,0);else Et(E.depthTexture,0);let xt=st.__webglTexture,Q=gt(E),nt=lt?t.TEXTURE_CUBE_MAP_POSITIVE_X+V:t.TEXTURE_2D,pt=E.depthTexture.format===Bn?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(E.depthTexture.format===bi)if(de(E))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,nt,xt,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,nt,xt,0);else if(E.depthTexture.format===Bn)if(de(E))o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,pt,nt,xt,0,Q);else t.framebufferTexture2D(t.FRAMEBUFFER,pt,nt,xt,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){let E=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let lt=R.depthTexture;if(E.__depthDisposeCallback)E.__depthDisposeCallback();if(lt){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",st)};lt.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=lt}if(R.depthTexture&&!E.__autoAllocateDepthBuffer)if(V)for(let lt=0;lt<6;lt++)zt(E.__webglFramebuffer[lt],R,lt);else if(R.texture.mipmaps.length>0)zt(E.__webglFramebuffer[0],R,0);else zt(E.__webglFramebuffer,R,0);else if(V){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=t.createRenderbuffer(),yt(E.__webglDepthbuffer[lt],R,!1);else{let st=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer[lt];t.bindRenderbuffer(t.RENDERBUFFER,dt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,dt)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer[0]);else n.bindFramebuffer(t.FRAMEBUFFER,E.__webglFramebuffer);if(E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=t.createRenderbuffer(),yt(E.__webglDepthbuffer,R,!1);else{let st=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,dt=E.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,dt),t.framebufferRenderbuffer(t.FRAMEBUFFER,st,t.RENDERBUFFER,dt)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ft(R,E,V){let lt=i.get(R);if(E!==void 0)vt(lt.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0);if(V!==void 0)Rt(R)}function F(R){let E=R.texture,V=i.get(R),lt=i.get(E);R.addEventListener("dispose",L),A(R);let st=R.textures,dt=R.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(!xt){if(lt.__webglTexture===void 0)lt.__webglTexture=t.createTexture();lt.__version=E.version,a.memory.textures++}if(dt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let nt=0;nt<E.mipmaps.length;nt++)V.__webglFramebuffer[Q][nt]=t.createFramebuffer()}else V.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)V.__webglFramebuffer[Q]=t.createFramebuffer()}else V.__webglFramebuffer=t.createFramebuffer();if(xt)for(let Q=0,nt=st.length;Q<nt;Q++){let pt=i.get(st[Q]);if(pt.__webglTexture===void 0)pt.__webglTexture=t.createTexture(),a.memory.textures++}if(R.samples>0&&de(R)===!1){V.__webglMultisampledFramebuffer=t.createFramebuffer(),V.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<st.length;Q++){let nt=st[Q];V.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let pt=r.convert(nt.format,nt.colorSpace),Ht=r.convert(nt.type),N=w(nt.internalFormat,pt,Ht,nt.normalized,nt.colorSpace,R.isXRRenderTarget===!0),tt=gt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,tt,N,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}if(t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer)V.__webglDepthRenderbuffer=t.createRenderbuffer(),yt(V.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(dt){n.bindTexture(t.TEXTURE_CUBE_MAP,lt.__webglTexture),Zt(t.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)vt(V.__webglFramebuffer[Q][nt],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,nt);else vt(V.__webglFramebuffer[Q],R,E,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);if(b(E))y(t.TEXTURE_CUBE_MAP);else if(E.mipmaps.length>0)t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}else if(xt){for(let Q=0,nt=st.length;Q<nt;Q++){let pt=st[Q],Ht=i.get(pt),N=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(N,Ht.__webglTexture),Zt(N,pt),vt(V.__webglFramebuffer,R,pt,t.COLOR_ATTACHMENT0+Q,N,0),b(pt))y(N)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)Q=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY;if(n.bindTexture(Q,lt.__webglTexture),Zt(Q,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)vt(V.__webglFramebuffer[nt],R,E,t.COLOR_ATTACHMENT0,Q,nt);else vt(V.__webglFramebuffer,R,E,t.COLOR_ATTACHMENT0,Q,0);if(b(E))y(Q);else if(E.mipmaps.length>0)t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,E.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Rt(R)}function he(R){let E=R.textures;for(let V=0,lt=E.length;V<lt;V++){let st=E[V];if(b(st)&&st.mipmapsAutoUpdate===!0){let dt=S(R),xt=i.get(st).__webglTexture;n.bindTexture(dt,xt),y(dt),n.unbindTexture()}}}let $t=[];function ue(R){if(R.samples>0){if(de(R)===!1){let{textures:E,width:V,height:lt}=R,st=t.COLOR_BUFFER_BIT,dt=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,xt=i.get(R),Q=E.length>1;if(Q)for(let pt=0;pt<E.length;pt++)n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,null,0);if(n.bindFramebuffer(t.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]);else n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<E.length;pt++){if(R.resolveDepthBuffer){if(R.depthBuffer)st|=t.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)st|=t.STENCIL_BUFFER_BIT}if(Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let Ht=i.get(E[pt]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,Ht,0)}if(t.blitFramebuffer(0,0,V,lt,0,0,V,lt,st,t.NEAREST),l===!0){if($t.length=0,$t.push(t.COLOR_ATTACHMENT0+pt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)$t.push(dt);t.invalidateFramebuffer(t.READ_FRAMEBUFFER,$t)}}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let pt=0;pt<E.length;pt++){n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);let Ht=i.get(E[pt]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,xt.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+pt,t.TEXTURE_2D,Ht,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let E=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[E])}}}function gt(R){return Math.min(s.maxSamples,R.samples)}function de(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Wt(R){let E=a.render.frame;if(h.get(R)!==E)h.set(R,E),R.update()}function Kt(R,E){let{colorSpace:V,format:lt,type:st}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return E;if(V!==ml&&V!==yi)if(re.getTransfer(V)===ge){if(lt!==On||st!==fn)qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Xt("WebGLTextures: Unsupported texture color space:",V);return E}function Te(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=et,this.resetTextureUnits=Y,this.getTextureUnits=ct,this.setTextureUnits=ot,this.setTexture2D=Et,this.setTexture2DArray=It,this.setTexture3D=Dt,this.setTextureCube=mt,this.rebindTextures=Ft,this.setupRenderTarget=F,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=de,this.dispose=k}function xb(t,e){function n(i,s=yi){let r,a=re.getTransfer(s);if(i===fn)return t.UNSIGNED_BYTE;if(i===Lo)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ru)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===au)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===iu)return t.BYTE;if(i===su)return t.SHORT;if(i===Rs)return t.UNSIGNED_SHORT;if(i===Po)return t.INT;if(i===Qn)return t.UNSIGNED_INT;if(i===En)return t.FLOAT;if(i===Tn)return t.HALF_FLOAT;if(i===ou)return t.ALPHA;if(i===lu)return t.RGB;if(i===On)return t.RGBA;if(i===bi)return t.DEPTH_COMPONENT;if(i===Bn)return t.DEPTH_STENCIL;if(i===cu)return t.RED;if(i===No)return t.RED_INTEGER;if(i===_i)return t.RG;if(i===Uo)return t.RG_INTEGER;if(i===Fo)return t.RGBA_INTEGER;if(i===Br||i===kr||i===zr||i===Hr)if(a===ge)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oo||i===Bo||i===ko||i===zo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Bo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===Gr||i===qo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ho||i===Go)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Wo)return r.COMPRESSED_R11_EAC;if(i===Xo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gr)return r.COMPRESSED_RG11_EAC;if(i===qo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$o||i===Yo||i===Zo||i===Jo||i===Ko||i===jo||i===Qo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===jo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===tl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===al)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ol||i===ll||i===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ol)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hl||i===ul||i===Vr||i===dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===hl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===xi)return t.UNSIGNED_INT_24_8;return t[i]!==void 0?t[i]:null}return{convert:n}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_b=`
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

}`;class md{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);if(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)this.depthNear=t.depthNear,this.depthFar=t.depthFar;this.texture=n}}getMesh(t){if(this.texture!==null){if(this.mesh===null){let e=t.cameras[0].viewport,n=new Gn({vertexShader:bb,fragmentShader:_b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new Mi(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gd extends kn{constructor(t,e){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",_=new md,m={},f=e.getContextAttributes(),v=null,b=null,y=[],S=[],w=new ut,g=null,M=null,A=new We;A.viewport=new _e;let I=new We;I.viewport=new _e;let C=[A,I],L=new Kl,U=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let at=y[et];if(at===void 0)at=new Is,y[et]=at;return at.getTargetRaySpace()},this.getControllerGrip=function(et){let at=y[et];if(at===void 0)at=new Is,y[et]=at;return at.getGripSpace()},this.getHand=function(et){let at=y[et];if(at===void 0)at=new Is,y[et]=at;return at.getHandSpace()};function k(et){let at=S.indexOf(et.inputSource);if(at===-1)return;let Et=y[at];if(Et!==void 0)Et.update(et.inputSource,et.frame,l||r),Et.dispatchEvent({type:et.type,data:et.inputSource})}function X(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",z);for(let et=0;et<y.length;et++){let at=S[et];if(at===null)continue;S[et]=null,y[et].disconnect(at)}U=null,D=null,_.reset();for(let et in m)delete m[et];if(t.setRenderTarget(v),d=null,u=null,h=null,i=null,b=null,ot.stop(),n.isPresenting=!1,t.setPixelRatio(g),t.setSize(w.width,w.height,!1),M!==null){let et=M.camera;et.fov=M.fov,et.zoom=M.zoom,et.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){if(s=et,n.isPresenting===!0)qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){if(a=et,n.isPresenting===!0)qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){if(h===null&&x)h=new XRWebGLBinding(i,e);return h},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(et){if(i=et,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",X),i.addEventListener("inputsourceschange",z),f.xrCompatible!==!0)await e.makeXRCompatible();if(g=t.getPixelRatio(),t.getSize(w),!(x&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Et={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(i,e,Et),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new sn(d.framebufferWidth,d.framebufferHeight,{format:On,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Et=null,It=null,Dt=null;if(f.depth)Dt=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=f.stencil?Bn:bi,It=f.stencil?xi:Qn;let mt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(mt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new sn(u.textureWidth,u.textureHeight,{format:On,type:fn,depthTexture:new ei(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ot.setContext(i),ot.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(et){for(let at=0;at<et.removed.length;at++){let Et=et.removed[at],It=S.indexOf(Et);if(It>=0)S[It]=null,y[It].disconnect(Et)}for(let at=0;at<et.added.length;at++){let Et=et.added[at],It=S.indexOf(Et);if(It===-1){for(let mt=0;mt<y.length;mt++)if(mt>=S.length){S.push(Et),It=mt;break}else if(S[mt]===null){S[mt]=Et,It=mt;break}if(It===-1)break}let Dt=y[It];if(Dt)Dt.connect(Et)}}function Z(et,at){if(at===null)et.matrixWorld.copy(et.matrix);else et.matrixWorld.multiplyMatrices(at.matrixWorld,et.matrix);et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(i===null)return;let{near:at,far:Et}=et;if(_.texture!==null){if(_.depthNear>0)at=_.depthNear;if(_.depthFar>0)Et=_.depthFar}if(L.near=I.near=A.near=at,L.far=I.far=A.far=Et,U!==L.near||D!==L.far)i.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,D=L.far;L.layers.mask=et.layers.mask|6,A.layers.mask=L.layers.mask&-5,I.layers.mask=L.layers.mask&-3;let It=et.parent,Dt=L.cameras;Z(L,It);for(let mt=0;mt<Dt.length;mt++)Z(Dt[mt],It);if(L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),M===null&&et.isPerspectiveCamera)M={camera:et,fov:et.fov,zoom:et.zoom};H(et,L,It)};function H(et,at,Et){if(Et===null)et.matrix.copy(at.matrixWorld);else et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(at.matrixWorld);if(et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(at.projectionMatrix),et.projectionMatrixInverse.copy(at.projectionMatrixInverse),et.isPerspectiveCamera)et.fov=Lr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1}this.getCamera=function(){return L},this.getFoveation=function(){if(u===null&&d===null)return;return o},this.setFoveation=function(et){if(o=et,u!==null)u.fixedFoveation=et;if(d!==null&&d.fixedFoveation!==void 0)d.fixedFoveation=et},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(et){return m[et]};let Y=null;function ct(et,at){if(c=at.getViewerPose(l||r),p=at,c!==null){let Et=c.views;if(d!==null)t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b);let It=!1;if(Et.length!==L.cameras.length)L.cameras.length=0,It=!0;for(let Vt=0;Vt<Et.length;Vt++){let Pt=Et[Vt],Zt=null;if(d!==null)Zt=d.getViewport(Pt);else{let K=h.getViewSubImage(u,Pt);if(Zt=K.viewport,Vt===0)t.setRenderTargetTextures(b,K.colorTexture,K.depthStencilTexture),t.setRenderTarget(b)}let P=C[Vt];if(P===void 0)P=new We,P.layers.enable(Vt),P.viewport=new _e,C[Vt]=P;if(P.matrix.fromArray(Pt.transform.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale),P.projectionMatrix.fromArray(Pt.projectionMatrix),P.projectionMatrixInverse.copy(P.projectionMatrix).invert(),P.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Vt===0)L.matrix.copy(P.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale);if(It===!0)L.cameras.push(P)}let Dt=i.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let Vt=h.getDepthInformation(Et[0]);if(Vt&&Vt.isValid&&Vt.texture)_.init(Vt,i.renderState)}if(Dt&&Dt.includes("camera-access")&&x){t.state.unbindTexture(),h=n.getBinding();for(let Vt=0;Vt<Et.length;Vt++){let Pt=Et[Vt].camera;if(Pt){let Zt=m[Pt];if(!Zt)Zt=new na,m[Pt]=Zt;let P=h.getCameraImage(Pt);Zt.sourceTexture=P}}}}for(let Et=0;Et<y.length;Et++){let It=S[Et],Dt=y[Et];if(It!==null&&Dt!==void 0)Dt.update(It,at,l||r)}if(Y)Y(et,at);if(at.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:at});p=null}let ot=new Qu;ot.setAnimationLoop(ct),this.setAnimationLoop=function(et){Y=et},this.dispose=function(){}}}var yb=new oe,xd=new Jt;xd.set(-1,0,0,0,1,0,0,0,1);function vb(t,e){function n(m,f){if(m.matrixAutoUpdate===!0)m.updateMatrix();f.value.copy(m.matrix)}function i(m,f){if(f.color.getRGB(m.fogColor.value,Ol(t)),f.isFog)m.fogNear.value=f.near,m.fogFar.value=f.far;else if(f.isFogExp2)m.fogDensity.value=f.density}function s(m,f,v,b,y){if(f.isNodeMaterial)f.uniformsNeedUpdate=!1;else if(f.isMeshBasicMaterial)r(m,f);else if(f.isMeshLambertMaterial){if(r(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshToonMaterial)r(m,f),u(m,f);else if(f.isMeshPhongMaterial){if(r(m,f),h(m,f),f.envMap)m.envMapIntensity.value=f.envMapIntensity}else if(f.isMeshStandardMaterial){if(r(m,f),d(m,f),f.isMeshPhysicalMaterial)p(m,f,y)}else if(f.isMeshMatcapMaterial)r(m,f),x(m,f);else if(f.isMeshDepthMaterial)r(m,f);else if(f.isMeshDistanceMaterial)r(m,f),_(m,f);else if(f.isMeshNormalMaterial)r(m,f);else if(f.isLineBasicMaterial){if(a(m,f),f.isLineDashedMaterial)o(m,f)}else if(f.isPointsMaterial)l(m,f,v,b);else if(f.isSpriteMaterial)c(m,f);else if(f.isShadowMaterial)m.color.value.copy(f.color),m.opacity.value=f.opacity;else if(f.isShaderMaterial)f.uniformsNeedUpdate=!1}function r(m,f){if(m.opacity.value=f.opacity,f.color)m.diffuse.value.copy(f.color);if(f.emissive)m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity);if(f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.bumpMap){if(m.bumpMap.value=f.bumpMap,n(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ye)m.bumpScale.value*=-1}if(f.normalMap){if(m.normalMap.value=f.normalMap,n(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ye)m.normalScale.value.negate()}if(f.displacementMap)m.displacementMap.value=f.displacementMap,n(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias;if(f.emissiveMap)m.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,m.emissiveMapTransform);if(f.specularMap)m.specularMap.value=f.specularMap,n(f.specularMap,m.specularMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest;let v=e.get(f),{envMap:b,envMapRotation:y}=v;if(b){if(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(y)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1)m.envMapRotation.value.premultiply(xd);m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio}if(f.lightMap)m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,m.lightMapTransform);if(f.aoMap)m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,m.aoMapTransform)}function a(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map)m.map.value=f.map,n(f.map,m.mapTransform)}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,b){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=b*.5,f.map)m.map.value=f.map,n(f.map,m.uvTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function c(m,f){if(m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map)m.map.value=f.map,n(f.map,m.mapTransform);if(f.alphaMap)m.alphaMap.value=f.alphaMap,n(f.alphaMap,m.alphaMapTransform);if(f.alphaTest>0)m.alphaTest.value=f.alphaTest}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){if(f.gradientMap)m.gradientMap.value=f.gradientMap}function d(m,f){if(m.metalness.value=f.metalness,f.metalnessMap)m.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,m.metalnessMapTransform);if(m.roughness.value=f.roughness,f.roughnessMap)m.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,m.roughnessMapTransform);if(f.envMap)m.envMapIntensity.value=f.envMapIntensity}function p(m,f,v){if(m.ior.value=f.ior,f.diffuseRoughness>0){if(m.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap)m.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,m.diffuseRoughnessMapTransform)}if(f.sheen>0){if(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap)m.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,m.sheenColorMapTransform);if(f.sheenRoughnessMap)m.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,m.sheenRoughnessMapTransform)}if(f.clearcoat>0){if(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap)m.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,m.clearcoatMapTransform);if(f.clearcoatRoughnessMap)m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform);if(f.clearcoatNormalMap){if(m.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye)m.clearcoatNormalScale.value.negate()}}if(f.dispersion>0)m.dispersion.value=f.dispersion;if(f.retroreflectivity>0)m.retroreflectivity.value=f.retroreflectivity;if(f.iridescence>0){if(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap)m.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,m.iridescenceMapTransform);if(f.iridescenceThicknessMap)m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform)}if(f.transmission>0){if(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap)m.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,m.transmissionMapTransform);if(m.thickness.value=f.thickness,f.thicknessMap)m.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,m.thicknessMapTransform);m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)}if(f.anisotropy>0){if(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap)m.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,m.anisotropyMapTransform)}if(m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap)m.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,m.specularColorMapTransform);if(f.specularIntensityMap)m.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,m.specularIntensityMapTransform)}function x(m,f){if(f.matcap)m.matcap.value=f.matcap}function _(m,f){let v=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Mb(t,e,n,i){let s={},r={};function a(v,b){let y=b.program;i.uniformBlockBinding(v,y,s[v.id])}function o(v,b){let y=s[v.id];if(y===void 0)x(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",m);let S=b.program;i.updateUBOMapping(v,S);let w=e.render.frame;if(r[v.id]!==w)c(v),r[v.id]=w}function l(v){let b=t.createBuffer(),{__size:y,usage:S}=v;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,y,S),t.bindBuffer(t.UNIFORM_BUFFER,null),b}function c(v){let b=s[v.id],{uniforms:y,__cache:S}=v;t.bindBuffer(t.UNIFORM_BUFFER,b);for(let w=0,g=y.length;w<g;w++){let M=y[w];if(Array.isArray(M))for(let A=0,I=M.length;A<I;A++)h(M[A],w,A,S);else h(M,w,0,S)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(v,b,y,S){if(d(v,b,y,S)===!0){let{__offset:w,value:g}=v;if(Array.isArray(g)){let M=0;for(let A=0;A<g.length;A++){let I=g[A],C=_(I,!0);u(I,v.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,v.__data)}}function u(v,b,y){if(typeof v==="number"||typeof v==="boolean")b[y]=v;else if(v.isMatrix3)b[y]=v.elements[0],b[y+1]=v.elements[1],b[y+2]=v.elements[2],b[y+3]=0,b[y+4]=v.elements[3],b[y+5]=v.elements[4],b[y+6]=v.elements[5],b[y+7]=0,b[y+8]=v.elements[6],b[y+9]=v.elements[7],b[y+10]=v.elements[8],b[y+11]=0;else if(ArrayBuffer.isView(v))b.set(v.subarray(0,b.length-y),y);else v.toArray(b,y)}function d(v,b,y,S){let w=v.value,g=b+"_"+y;if(Array.isArray(w)){if(S[g]===void 0)S[g]=[];let M=S[g],A=!1;for(let I=0;I<w.length;I++)if(p(w[I],M,I)===!0)A=!0;return A}return p(w,S,g)}function p(v,b,y){if(b[y]===void 0){if(typeof v==="number"||typeof v==="boolean")b[y]=v;else if(ArrayBuffer.isView(v))b[y]=v.slice();else b[y]=v.clone();return!0}else{let S=b[y];if(typeof v==="number"||typeof v==="boolean"){if(S!==v)return b[y]=v,!0}else if(ArrayBuffer.isView(v))return!0;else if(S.equals(v)===!1)return S.copy(v),!0}return!1}function x(v){let b=v.uniforms,y=0,S=16;for(let g=0,M=b.length;g<M;g++){let A=Array.isArray(b[g])?b[g]:[b[g]];for(let I=0,C=A.length;I<C;I++){let L=A[I],U=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(b[g])||Array.isArray(L.value),k=y;for(let z=0,Z=U.length;z<Z;z++){let H=U[z],Y=_(H,D),ct=y%S,ot=ct%Y.boundary,et=ct+ot;if(y+=ot,et!==0&&S-et<Y.storage)y+=S-et;if(z===0)k=y;y+=Y.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((y-k)/Float32Array.BYTES_PER_ELEMENT),L.__offset=k}}let w=y%S;if(w>0)y+=S-w;return v.__size=y,v.__cache={},this}function _(v,b){let y={boundary:0,storage:0};if(typeof v==="number"||typeof v==="boolean")y.boundary=4,y.storage=4;else if(v.isVector2)y.boundary=8,y.storage=8;else if(v.isVector3||v.isColor)y.boundary=16,y.storage=12;else if(v.isVector4)y.boundary=16,y.storage=16;else if(v.isMatrix3)y.boundary=16,y.storage=48;else if(v.isMatrix4)y.boundary=16,y.storage=64;else if(v.isTexture)qt("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(v))y.boundary=16,y.storage=v.byteLength;else qt("WebGLRenderer: Unsupported uniform value type.",v);if(b===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function m(v){let b=v.target;b.removeEventListener("dispose",m),t.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(let v in s)t.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:f}}var Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function wb(){if(An===null)An=new Kr(Sb,16,16,_i,Tn),An.name="DFG_LUT",An.minFilter=nn,An.magFilter=nn,An.wrapS=Fr,An.wrapT=Fr,An.generateMipmaps=!1,An.needsUpdate=!0;return An}class rc{constructor(t={}){let{canvas:e=gu(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=fn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=d,_=new Set([Fo,Uo,No]),m=new Set([fn,Qn,Rs,xi,Lo,Do]),f=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,S=null,w=[],g=[],M=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,I=!1,C=null,L=null,U=null,D=null;this._outputColorSpace=Wr;let k=0,X=0,z=null,Z=-1,H=null,Y=new _e,ct=new _e,ot=null,et=new Lt(0),at=0,{width:Et,height:It}=e,Dt=1,mt=null,jt=null,Vt=new _e(0,0,Et,It),Pt=new _e(0,0,Et,It),Zt=!1,P=new fi,K=new jr,G=!1,j=!1,it=new oe,vt=new O,yt=new _e,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function Ft(){return z===null?Dt:1}let F=n;function he(T,B){return e.getContext(T,B)}let $t,ue,gt,de,Wt,Kt,Te,R,E,V,lt,st,dt,xt,Q,nt,pt,Ht,N,tt,rt,ht,Mt;try{let T={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e)e.setAttribute("data-engine",`three.js r${Mh}`);if(e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",Bt,!1),F===null){if(F=he("webgl2",T),F===null)if(he("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Tt()}catch(T){throw e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),Xt("WebGLRenderer: "+T.message),T}function Tt(){if($t=new Ug(F),$t.init(),rt=new xb(F,$t),ue=new wg(F,$t,t,rt),gt=new mb(F,$t),ue.reversedDepthBuffer&&u)gt.buffers.depth.setReversed(!0);L=F.createFramebuffer(),U=F.createFramebuffer(),D=F.createFramebuffer(),de=new Bg(F),Wt=new eb,Kt=new gb(F,$t,gt,Wt,ue,rt,de),Te=new Ng(A),R=new Op(F),ht=new Mg(F,R),E=new Fg(F,R,de,ht),V=new zg(F,E,R,ht,de),Ht=new kg(F,ue,Kt),Q=new Eg(Wt),lt=new tb(A,Te,$t,ue,ht,Q),st=new vb(A,Wt),dt=new ib,xt=new cb($t),pt=new vg(A,Te,gt,V,p,o),nt=new pb(A,V,ue),Mt=new Mb(F,de,ue,gt),N=new Sg(F,$t,de),tt=new Og(F,$t,de),de.programs=lt.programs,A.capabilities=ue,A.extensions=$t,A.properties=Wt,A.renderLists=dt,A.shadowMap=nt,A.state=gt,A.info=de}if(x!==fn)M=new Gg(x,e.width,e.height,a,i,s);let Ct=new gd(A,F);this.xr=Ct,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let T=$t.get("WEBGL_lose_context");if(T)T.loseContext()},this.forceContextRestore=function(){let T=$t.get("WEBGL_lose_context");if(T)T.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(T){if(T===void 0||T===Dt)return;Dt=T,this.setSize(Et,It,!1)},this.getSize=function(T){return T.set(Et,It)},this.setSize=function(T,B,J=!0){if(Ct.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Et=T,It=B,e.width=Math.floor(T*Dt),e.height=Math.floor(B*Dt),J===!0)e.style.width=T+"px",e.style.height=B+"px";if(M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(Et*Dt,It*Dt).floor()},this.setDrawingBufferSize=function(T,B,J){if(Et=T,It=B,Dt=J,e.width=Math.floor(T*J),e.height=Math.floor(B*J),M!==null)M.setSize(e.width,e.height);this.setViewport(0,0,T,B)},this.setEffects=function(T){if(x===fn){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let B=0;B<T.length;B++)if(T[B].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(Y)},this.getViewport=function(T){return T.copy(Vt)},this.setViewport=function(T,B,J,W){if(T.isVector4)Vt.set(T.x,T.y,T.z,T.w);else Vt.set(T,B,J,W);gt.viewport(Y.copy(Vt).multiplyScalar(Ft()).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,B,J,W){if(T.isVector4)Pt.set(T.x,T.y,T.z,T.w);else Pt.set(T,B,J,W);gt.scissor(ct.copy(Pt).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return Zt},this.setScissorTest=function(T){gt.setScissorTest(Zt=T)},this.setOpaqueSort=function(T){mt=T},this.setTransparentSort=function(T){jt=T},this.getClearColor=function(T){return T.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(T=!0,B=!0,J=!0){let W=0;if(T){let q=!1;if(z!==null){let bt=z.texture.format;q=_.has(bt)}if(q){let bt=z.texture.type,Nt=m.has(bt),_t=pt.getClearColor(),At=pt.getClearAlpha(),{r:Gt,g:Yt,b:se}=_t;if(Nt)f[0]=Gt,f[1]=Yt,f[2]=se,f[3]=At,F.clearBufferuiv(F.COLOR,0,f);else v[0]=Gt,v[1]=Yt,v[2]=se,v[3]=At,F.clearBufferiv(F.COLOR,0,v)}else W|=F.COLOR_BUFFER_BIT}if(B)W|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(J)W|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(W!==0)F.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){if(e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",Bt,!1),M!==null)M.dispose();pt.dispose(),dt.dispose(),xt.dispose(),Kt.dispose(),Wt.dispose(),Te.dispose(),V.dispose(),E.dispose(),ht.dispose(),Mt.dispose(),lt.dispose(),Ct.dispose(),Ct.removeEventListener("sessionstart",Lc),Ct.removeEventListener("sessionend",Dc),si.stop()};function ft(T){T.preventDefault(),Sl("WebGLRenderer: Context Lost."),I=!0}function Qt(){Sl("WebGLRenderer: Context Restored."),I=!1;let T=de.autoReset,B=nt.enabled,J=nt.autoUpdate,W=nt.needsUpdate,q=nt.type;Tt(),de.autoReset=T,nt.enabled=B,nt.autoUpdate=J,nt.needsUpdate=W,nt.type=q}function Bt(T){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function St(T){let B=T.target;B.removeEventListener("dispose",St),ee(B)}function ee(T){Se(T),Wt.remove(T)}function Se(T){let B=Wt.get(T).programs;if(B!==void 0){if(B.forEach(function(J){lt.releaseProgram(J)}),T.isShaderMaterial||T.isNodeMaterial)lt.releaseShaderCache(T)}}this.renderBufferDirect=function(T,B,J,W,q,bt){if(B===null)B=zt;let Nt=q.isMesh&&q.matrixWorld.determinantAffine()<0,_t=Mf(T,B,J,W,q);gt.setMaterial(W,Nt);let At=J.index,Gt=1;if(W.wireframe===!0){if(At=E.getWireframeAttribute(J),At===void 0)return;Gt=2}let Yt=J.drawRange,se=J.attributes.position,Ot=Yt.start*Gt,ne=(Yt.start+Yt.count)*Gt;if(bt!==null)Ot=Math.max(Ot,bt.start*Gt),ne=Math.min(ne,(bt.start+bt.count)*Gt);if(At!==null)Ot=Math.max(Ot,0),ne=Math.min(ne,At.count);else if(se!==void 0&&se!==null)Ot=Math.max(Ot,0),ne=Math.min(ne,se.count);let ve=ne-Ot;if(ve<0||ve===1/0)return;ht.setup(q,W,_t,J,At);let xe,pe=N;if(At!==null)xe=R.get(At),pe=tt,pe.setIndex(xe);if(q.isMesh)if(W.wireframe===!0)gt.setLineWidth(W.wireframeLinewidth*Ft()),pe.setMode(F.LINES);else pe.setMode(F.TRIANGLES);else if(q.isLine){let Ue=W.linewidth;if(Ue===void 0)Ue=1;if(gt.setLineWidth(Ue*Ft()),q.isLineSegments)pe.setMode(F.LINES);else if(q.isLineLoop)pe.setMode(F.LINE_LOOP);else pe.setMode(F.LINE_STRIP)}else if(q.isPoints)pe.setMode(F.POINTS);else if(q.isSprite)pe.setMode(F.TRIANGLES);if(q.isBatchedMesh)if(!$t.get("WEBGL_multi_draw")){let{_multiDrawStarts:Ue,_multiDrawCounts:Ut,_multiDrawCount:Ve}=q,ce=At?R.get(At).bytesPerElement:1,ri=Wt.get(W).currentProgram.getUniforms();for(let Fe=0;Fe<Ve;Fe++)ri.setValue(F,"_gl_DrawID",Fe),pe.render(Ue[Fe]/ce,Ut[Fe])}else pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)pe.renderInstances(Ot,ve,q.count);else if(J.isInstancedBufferGeometry){let Ue=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ut=Math.min(J.instanceCount,Ue);pe.renderInstances(Ot,ve,Ut)}else pe.render(Ot,ve)};function tn(T,B,J,W){if(C!==null&&T.isNodeMaterial)C.setObject(W,T);if(G===!0)Q.setState(T,J,!1);if(T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1)T.side=Ye,T.needsUpdate=!0,cs(T,B,W),T.side=Qi,T.needsUpdate=!0,cs(T,B,W),T.side=Sn;else cs(T,B,W)}this.compile=function(T,B,J=null){if(J===null)J=T;if(C!==null)C.renderStart(T,B,J);if(S=xt.get(J),S.init(B),g.push(S),J.traverseVisible(function(q){if(q.isLight&&q.layers.test(B.layers)){if(S.pushLight(q),q.castShadow)S.pushShadow(q)}}),T!==J)T.traverseVisible(function(q){if(q.isLight&&q.layers.test(B.layers)){if(S.pushLight(q),q.castShadow)S.pushShadow(q)}});if(S.setupLights(),C!==null)C.updateLights(S.state.lightsArray);if(j=this.localClippingEnabled,G=Q.init(this.clippingPlanes,j),G===!0)Q.setGlobalState(this.clippingPlanes,B);if(C!==null)nt.render(S.state.shadowsArray,J,B);let W=new Set;if(T.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let bt=q.material;if(bt)if(Array.isArray(bt))for(let Nt=0;Nt<bt.length;Nt++){let _t=bt[Nt];tn(_t,J,B,q),W.add(_t)}else tn(bt,J,B,q),W.add(bt)}),S=g.pop(),C!==null)C.renderEnd();return W},this.compileAsync=function(T,B,J=null){let W=this.compile(T,B,J);return new Promise((q)=>{function bt(){if(W.forEach(function(Nt){let At=Wt.get(Nt).currentProgram;if(At===void 0||At.isReady())W.delete(Nt)}),W.size===0){q(T);return}setTimeout(bt,10)}if($t.get("KHR_parallel_shader_compile")!==null)bt();else setTimeout(bt,10)})};let za=null;function yf(T){if(za)za(T)}function Lc(){si.stop()}function Dc(){si.start()}let si=new Qu;if(si.setAnimationLoop(yf),typeof self<"u")si.setContext(self);this.setAnimationLoop=function(T){za=T,Ct.setAnimationLoop(T),T===null?si.stop():si.start()},Ct.addEventListener("sessionstart",Lc),Ct.addEventListener("sessionend",Dc),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(C!==null)C.renderStart(T,B);let J=Ct.enabled===!0&&Ct.isPresenting===!0,W=M!==null&&(z===null||J)&&M.begin(A,z);if(T.matrixWorldAutoUpdate===!0)T.updateMatrixWorld();if(B.parent===null&&B.matrixWorldAutoUpdate===!0)B.updateMatrixWorld();if(Ct.enabled===!0&&Ct.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(Ct.cameraAutoUpdate===!0)Ct.updateCamera(B);B=Ct.getCamera()}if(T.isScene===!0)T.onBeforeRender(A,T,B,z);if(S=xt.get(T,g.length),S.init(B),S.state.textureUnits=Kt.getTextureUnits(),g.push(S),it.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera)K.setFromArrayCamera(B);else P.setFromProjectionMatrix(it,Ml,B.reversedDepth);if(j=this.localClippingEnabled,G=Q.init(this.clippingPlanes,j),y=dt.get(T,w.length),y.init(),w.push(y),this.info.render.frame++,Ct.enabled===!0&&Ct.isPresenting===!0){let Nt=A.xr.getDepthSensingMesh();if(Nt!==null)Ha(Nt,B,-1/0,A.sortObjects)}if(Ha(T,B,0,A.sortObjects),y.finish(),C!==null)C.updateLights(S.state.lightsArray);if(A.sortObjects===!0)y.sort(mt,jt);if(Rt=Ct.enabled===!1||Ct.isPresenting===!1||Ct.hasDepthSensing()===!1,Rt)pt.addToRenderList(y,T);if(this.info.autoReset===!0)this.info.reset();if(G===!0)Q.beginShadows();let q=S.state.shadowsArray;if(nt.render(q,T,B),G===!0)Q.endShadows();if((W&&M.hasRenderPass())===!1){let Nt=y.opaque,_t=y.transmissive;if(S.setupLights(),B.isArrayCamera){let At=B.cameras;if(_t.length>0)for(let Gt=0,Yt=At.length;Gt<Yt;Gt++){let se=At[Gt];Uc(Nt,_t,T,se)}if(Rt)pt.render(T);for(let Gt=0,Yt=At.length;Gt<Yt;Gt++){let se=At[Gt];Nc(y,T,se,se.viewport)}}else{if(_t.length>0)Uc(Nt,_t,T,B);if(Rt)pt.render(T);Nc(y,T,B)}}if(z!==null&&X===0)Kt.updateMultisampleRenderTarget(z),Kt.updateRenderTargetMipmap(z);if(W)M.end(A);if(T.isScene===!0)T.onAfterRender(A,T,B);if(ht.resetDefaultState(),Z=-1,H=null,g.pop(),g.length>0){if(S=g[g.length-1],Kt.setTextureUnits(S.state.textureUnits),G===!0)Q.setGlobalState(A.clippingPlanes,S.state.camera)}else S=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(C!==null)C.renderEnd()};function Ha(T,B,J,W){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)J=T.renderOrder;else if(T.isLOD){if(T.autoUpdate===!0)T.update(B)}else if(T.isLight){if(S.pushLight(T),T.castShadow)S.pushShadow(T)}else if(T.isSprite){let Nt=B.isArrayCamera?K:P;if(!T.frustumCulled||T.intersectsFrustum(Nt)){if(W)yt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(it);let _t=V.update(T),At=T.material;if(At.visible)y.push(T,_t,At,J,yt.z,null,B)}}else if(T.isMesh||T.isLine||T.isPoints){let Nt=B.isArrayCamera?K:P;if(!T.frustumCulled||T.intersectsFrustum(Nt)){let _t=V.update(T),At=T.material;if(W){if(T.boundingSphere!==void 0){if(T.boundingSphere===null)T.computeBoundingSphere();yt.copy(T.boundingSphere.center)}else{if(_t.boundingSphere===null)_t.computeBoundingSphere();yt.copy(_t.boundingSphere.center)}yt.applyMatrix4(T.matrixWorld).applyMatrix4(it)}if(Array.isArray(At)){let Gt=_t.groups;for(let Yt=0,se=Gt.length;Yt<se;Yt++){let Ot=Gt[Yt],ne=At[Ot.materialIndex];if(ne&&ne.visible)y.push(T,_t,ne,J,yt.z,Ot,B)}}else if(At.visible)y.push(T,_t,At,J,yt.z,null,B)}}}let bt=T.children;for(let Nt=0,_t=bt.length;Nt<_t;Nt++)Ha(bt[Nt],B,J,W)}function Nc(T,B,J,W){let{opaque:q,transmissive:bt,transparent:Nt}=T;if(S.setupLightsView(J),G===!0)Q.setGlobalState(A.clippingPlanes,J);if(W)gt.viewport(Y.copy(W));if(q.length>0)nr(q,B,J);if(bt.length>0)nr(bt,B,J);if(Nt.length>0)nr(Nt,B,J);gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Uc(T,B,J,W){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let Ot=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new sn(1,1,{generateMipmaps:!0,type:Ot?Tn:fn,minFilter:es,samples:Math.max(4,ue.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let bt=S.state.transmissionRenderTarget[W.id],Nt=W.viewport||Y;bt.setSize(Nt.z*A.transmissionResolutionScale,Nt.w*A.transmissionResolutionScale);let _t=A.getRenderTarget(),At=A.getActiveCubeFace(),Gt=A.getActiveMipmapLevel();if(A.setRenderTarget(bt),A.getClearColor(et),at=A.getClearAlpha(),at<1)A.setClearColor(16777215,.5);if(A.clear(),Rt)pt.render(J);let Yt=A.toneMapping;A.toneMapping=wn;let se=W.viewport;if(W.viewport!==void 0)W.viewport=void 0;if(S.setupLightsView(W),G===!0)Q.setGlobalState(A.clippingPlanes,W);if(nr(T,J,W),Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ne=0,ve=B.length;ne<ve;ne++){let xe=B[ne],{object:pe,geometry:Ue,material:Ut,group:Ve}=xe;if(Ut.side===Sn&&pe.layers.test(W.layers)){let ce=Ut.side;Ut.side=Ye,Ut.needsUpdate=!0,Fc(pe,J,W,Ue,Ut,Ve),Ut.side=ce,Ut.needsUpdate=!0,Ot=!0}}if(Ot===!0)Kt.updateMultisampleRenderTarget(bt),Kt.updateRenderTargetMipmap(bt)}if(A.setRenderTarget(_t,At,Gt),A.setClearColor(et,at),se!==void 0)W.viewport=se;A.toneMapping=Yt}function nr(T,B,J){let W=B.isScene===!0?B.overrideMaterial:null;for(let q=0,bt=T.length;q<bt;q++){let Nt=T[q],{object:_t,geometry:At,group:Gt}=Nt,Yt=Nt.material;if(Yt.allowOverride===!0&&W!==null)Yt=W;if(_t.layers.test(J.layers))Fc(_t,B,J,At,Yt,Gt)}}function Fc(T,B,J,W,q,bt){if(C!==null&&q.isNodeMaterial)C.setObject(T,q);if(T.onBeforeRender(A,B,J,W,q,bt),T.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),q.onBeforeRender(A,B,J,W,T,bt),q.transparent===!0&&q.side===Sn&&q.forceSinglePass===!1)q.side=Ye,q.needsUpdate=!0,A.renderBufferDirect(J,B,W,q,T,bt),q.side=Qi,q.needsUpdate=!0,A.renderBufferDirect(J,B,W,q,T,bt),q.side=Sn;else A.renderBufferDirect(J,B,W,q,T,bt);T.onAfterRender(A,B,J,W,q,bt)}function Oc(T){let B=0;for(let J of T)if(J.texture!==null)B++;return B}function cs(T,B,J){if(B.isScene!==!0)B=zt;let W=Wt.get(T),q=S.state.lights,bt=S.state.shadowsArray,Nt=q.state.version,_t=lt.getParameters(T,q.state,bt,B,J,S.state.lightProbeGridArray),At=lt.getProgramCacheKey(_t),Gt=W.programs;W.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;if(W.envMap=Te.get(T.envMap||W.environment,Yt),W.envMapRotation=W.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Gt===void 0)T.addEventListener("dispose",St),Gt=new Map,W.programs=Gt,W.programVariants=new Map;let se=Gt.get(At);if(se!==void 0){if(W.currentProgram===se&&W.lightsStateVersion===Nt)return kc(T,_t),se}else{if(_t.uniforms=lt.getUniforms(T),C!==null&&T.isNodeMaterial)C.build(T,J,_t);T.onBeforeCompile(_t,A),se=lt.acquireProgram(_t,At),Gt.set(At,se),W.uniforms=_t.uniforms}let Ot=W.uniforms;if(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)Ot.clippingPlanes=Q.uniform;if(kc(T,_t),W.needsLights=wf(T),W.lightsStateVersion=Nt,W.needsLights)Ot.ambientLightColor.value=q.state.ambient,Ot.sunLights.value=q.state.sun,Ot.sunLightShadows.value=q.state.sunShadow,Ot.directionalLights.value=q.state.directional,Ot.directionalLightShadows.value=q.state.directionalShadow,Ot.spotLights.value=q.state.spot,Ot.spotLightShadows.value=q.state.spotShadow,Ot.rectAreaLights.value=q.state.rectArea,Ot.ltc_1.value=q.state.rectAreaLTC1,Ot.ltc_2.value=q.state.rectAreaLTC2,Ot.pointLights.value=q.state.point,Ot.pointLightShadows.value=q.state.pointShadow,Ot.hemisphereLights.value=q.state.hemi,Ot.sunShadowMatrix.value=q.state.sunShadowMatrix,Ot.sunShadowCascade.value=q.state.sunShadowCascade,Ot.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ot.spotLightMatrix.value=q.state.spotLightMatrix,Ot.spotLightMap.value=q.state.spotLightMap,Ot.pointShadowMatrix.value=q.state.pointShadowMatrix;return W.numLightProbeGrids=Oc(S.state.lightProbeGridArray),W.currentProgram=se,W.uniformsList=null,se}function vf(T,B,J,W,q){let bt=Wt.get(T),Nt=bt.currentProgram.id+","+W+","+q,_t=bt.programVariants.get(Nt);if(_t===void 0)_t=cs(T,B,J),bt.programVariants.set(Nt,_t);else bt.currentProgram=_t,bt.uniformsList=null,bt.outputColorSpace=W,bt.toneMapping=q;return _t}function Bc(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=Vs.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function kc(T,B){let J=Wt.get(T);J.outputColorSpace=B.outputColorSpace,J.batching=B.batching,J.batchingColor=B.batchingColor,J.instancing=B.instancing,J.instancingColor=B.instancingColor,J.instancingMorph=B.instancingMorph,J.skinning=B.skinning,J.morphTargets=B.morphTargets,J.morphNormals=B.morphNormals,J.morphColors=B.morphColors,J.morphTargetsCount=B.morphTargetsCount,J.numClippingPlanes=B.numClippingPlanes,J.numIntersection=B.numClipIntersection,J.vertexAlphas=B.vertexAlphas,J.vertexTangents=B.vertexTangents,J.toneMapping=B.toneMapping}function Mf(T,B,J,W,q){if(B.isScene!==!0)B=zt;Kt.resetTextureUnits();let bt=B.fog,Nt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,_t=z===null?A.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:re.workingColorSpace,At=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Gt=Te.get(W.envMap||Nt,At),Yt=W.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,se=!!J.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ot=!!J.morphAttributes.position,ne=!!J.morphAttributes.normal,ve=!!J.morphAttributes.color,xe=wn;if(W.toneMapped){if(z===null||z.isXRRenderTarget===!0)xe=A.toneMapping}let pe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Ue=pe!==void 0?pe.length:0,Ut=Wt.get(W),Ve=S.state.lights;if(G===!0){if(j===!0||T!==H){let be=T===H&&W.id===Z;Q.setState(W,T,be)}}let ce=!1,ri=!1;if(W.version===Ut.__version){if(Ut.needsLights&&Ut.lightsStateVersion!==Ve.state.version)ce=!0;else if(q.isBatchedMesh&&Ut.batching===!1)ce=!0;else if(!q.isBatchedMesh&&Ut.batching===!0)ce=!0;else if(q.isBatchedMesh&&Ut.batchingColor===!0&&q._colorsTexture===null)ce=!0;else if(q.isBatchedMesh&&Ut.batchingColor===!1&&q._colorsTexture!==null)ce=!0;else if(q.isInstancedMesh&&Ut.instancing===!1)ce=!0;else if(!q.isInstancedMesh&&Ut.instancing===!0)ce=!0;else if(q.isSkinnedMesh&&Ut.skinning===!1)ce=!0;else if(!q.isSkinnedMesh&&Ut.skinning===!0)ce=!0;else if(q.isInstancedMesh&&Ut.instancingColor===!0&&q.instanceColor===null)ce=!0;else if(q.isInstancedMesh&&Ut.instancingColor===!1&&q.instanceColor!==null)ce=!0;else if(q.isInstancedMesh&&Ut.instancingMorph===!0&&q.morphTexture===null)ce=!0;else if(q.isInstancedMesh&&Ut.instancingMorph===!1&&q.morphTexture!==null)ce=!0;else if(Ut.envMap!==Gt)ce=!0;else if(W.fog===!0&&Ut.fog!==bt)ce=!0;else if(Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==Q.numPlanes||Ut.numIntersection!==Q.numIntersection))ce=!0;else if(Ut.vertexAlphas!==Yt)ce=!0;else if(Ut.vertexTangents!==se)ce=!0;else if(Ut.morphTargets!==Ot)ce=!0;else if(Ut.morphNormals!==ne)ce=!0;else if(Ut.morphColors!==ve)ce=!0;else if(Ut.morphTargetsCount!==Ue)ce=!0;else if(Ut.numLightProbeGrids!==Oc(S.state.lightProbeGridArray))ce=!0;else if(Ut.outputColorSpace!==_t||Ut.toneMapping!==xe)ri=!0}else ce=!0,Ut.__version=W.version;let Fe=Ut.currentProgram;if(ce===!0||ri===!0){if(Fe=ri===!0?vf(W,B,q,_t,xe):cs(W,B,q),C&&W.isNodeMaterial)C.onUpdateProgram(W,Fe,Ut)}let ir=!1,qn=!1,ai=!1,ae=Fe.getUniforms(),Pe=Ut.uniforms;if(gt.useProgram(Fe.program))ir=!0,qn=!0,ai=!0;if(W.id!==Z)Z=W.id,qn=!0;if(ir||H!==T){if(gt.buffers.depth.getReversed()&&T.reversedDepth!==!0)T._reversedDepth=!0,T.updateProjectionMatrix();ae.setValue(F,"projectionMatrix",T.projectionMatrix),ae.setValue(F,"viewMatrix",T.matrixWorldInverse);let Ae=ae.map.cameraPosition;if(Ae!==void 0)Ae.setValue(F,vt.setFromMatrixPosition(T.matrixWorld));if(ue.logarithmicDepthBuffer)ae.setValue(F,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2));if(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)ae.setValue(F,"isOrthographic",T.isOrthographicCamera===!0);if(H!==T)H=T,qn=!0,ai=!0}if(Ut.needsLights){if(Ve.state.sunShadowMap.length>0)ae.setValue(F,"sunShadowMap",Ve.state.sunShadowMap,Kt);if(Ve.state.directionalShadowMap.length>0)ae.setValue(F,"directionalShadowMap",Ve.state.directionalShadowMap,Kt);if(Ve.state.spotShadowMap.length>0)ae.setValue(F,"spotShadowMap",Ve.state.spotShadowMap,Kt);if(Ve.state.pointShadowMap.length>0)ae.setValue(F,"pointShadowMap",Ve.state.pointShadowMap,Kt)}if(q.isSkinnedMesh){ae.setOptional(F,q,"bindMatrix"),ae.setOptional(F,q,"bindMatrixInverse");let be=q.skeleton;if(be){if(be.boneTexture===null)be.computeBoneTexture();ae.setValue(F,"boneTexture",be.boneTexture,Kt)}}if(q.isBatchedMesh){if(ae.setOptional(F,q,"batchingTexture"),ae.setValue(F,"batchingTexture",q._matricesTexture,Kt),ae.setOptional(F,q,"batchingIdTexture"),ae.setValue(F,"batchingIdTexture",q._indirectTexture,Kt),ae.setOptional(F,q,"batchingColorTexture"),q._colorsTexture!==null)ae.setValue(F,"batchingColorTexture",q._colorsTexture,Kt)}let ln=J.morphAttributes;if(ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)Ht.update(q,J,Fe);if(qn||Ut.receiveShadow!==q.receiveShadow)Ut.receiveShadow=q.receiveShadow,ae.setValue(F,"receiveShadow",q.receiveShadow);if((W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null)Pe.envMapIntensity.value=B.environmentIntensity;if(Pe.dfgLUT!==void 0)Pe.dfgLUT.value=wb();if(qn){if(ae.setValue(F,"toneMappingExposure",A.toneMappingExposure),Ut.needsLights)Sf(Pe,ai);if(bt&&W.fog===!0)st.refreshFogUniforms(Pe,bt);if(st.refreshMaterialUniforms(Pe,W,Dt,It,S.state.transmissionRenderTarget[T.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let be=b,Ae=0;for(let xn of S.state.lightProbeGridArray){if(xn.texture===null)continue;be.textures[Ae]=xn.texture,be.min[Ae]=xn.boundingBox.min,be.max[Ae]=xn.boundingBox.max,be.resolution[Ae]=xn.resolution,be.intensity[Ae]=xn.intensity,Ae++}for(let xn in be)be[xn].length=Ae;Pe.probesSH.value=be.textures,Pe.probesMin.value=be.min,Pe.probesMax.value=be.max,Pe.probesResolution.value=be.resolution,Pe.probesIntensity.value=be.intensity}Vs.upload(F,Bc(Ut),Pe,Kt)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0)Vs.upload(F,Bc(Ut),Pe,Kt),W.uniformsNeedUpdate=!1;if(W.isSpriteMaterial)ae.setValue(F,"center",q.center);if(ae.setValue(F,"modelViewMatrix",q.modelViewMatrix),ae.setValue(F,"normalMatrix",q.normalMatrix),ae.setValue(F,"modelMatrix",q.matrixWorld),W.uniformsGroups!==void 0){let be=W.uniformsGroups;for(let Ae=0,xn=be.length;Ae<xn;Ae++){let Hc=be[Ae];Mt.update(Hc,Fe),Mt.bind(Hc,Fe)}}return Fe}function Sf(T,B){T.ambientLightColor.needsUpdate=B,T.sunLights.needsUpdate=B,T.sunLightShadows.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function wf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,B,J){let W=Wt.get(T);if(W.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1)W.__useRenderToTexture=!1;Wt.get(T.texture).__webglTexture=B,Wt.get(T.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:J,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,B){let J=Wt.get(T);J.__webglFramebuffer=B,J.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,J=0){z=T,k=B,X=J;let W=null,q=!1,bt=!1;if(T){let _t=Wt.get(T);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),Y.copy(T.viewport),ct.copy(T.scissor),ot=T.scissorTest,gt.viewport(Y),gt.scissor(ct),gt.setScissorTest(ot),Z=-1;return}else if(_t.__webglFramebuffer===void 0)Kt.setupRenderTarget(T);else if(_t.__hasExternalTextures)Kt.rebindTextures(T,Wt.get(T.texture).__webglTexture,Wt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Yt=T.depthTexture;if(_t.__boundDepthTexture!==Yt){if(Yt!==null&&Wt.has(Yt)&&(T.width!==Yt.image.width||T.height!==Yt.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(T)}}let At=T.texture;if(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)bt=!0;let Gt=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget){if(Array.isArray(Gt[B]))W=Gt[B][J];else W=Gt[B];q=!0}else if(T.samples>0&&Kt.useMultisampledRTT(T)===!1)W=Wt.get(T).__webglMultisampledFramebuffer;else if(Array.isArray(Gt))W=Gt[J];else W=Gt;Y.copy(T.viewport),ct.copy(T.scissor),ot=T.scissorTest}else Y.copy(Vt).multiplyScalar(Dt).round(),ct.copy(Pt).multiplyScalar(Dt).round(),ot=Zt;if(J!==0)W=L;if(gt.bindFramebuffer(F.FRAMEBUFFER,W))gt.drawBuffers(T,W);if(gt.viewport(Y),gt.scissor(ct),gt.setScissorTest(ot),q){let _t=Wt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,J)}else if(bt){let _t=B;for(let At=0;At<T.textures.length;At++){let Gt=Wt.get(T.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Gt.__webglTexture,J,_t)}}else if(T!==null&&J!==0){let _t=Wt.get(T.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,J)}Z=-1};function zc(T){let B=Wt.get(T);if(B.__readFormat!==T.format||B.__readType!==T.type)B.__readFormat=T.format,B.__readType=T.type,B.__formatReadable=ue.textureFormatReadable(T.format),B.__typeReadable=ue.textureTypeReadable(T.type);return B}if(this.readRenderTargetPixels=function(T,B,J,W,q,bt,Nt,_t=0){if(!(T&&T.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0)At=At[Nt];if(Array.isArray(At))At=At[0];if(At){let Gt=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,At);try{let Yt=T.textures[_t],{format:se,type:Ot}=Yt;if(T.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ne=zc(Yt);if(ne.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ne.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(B>=0&&B<=T.width-W&&(J>=0&&J<=T.height-q))F.readPixels(B,J,W,q,rt.convert(se),rt.convert(Ot),bt)}finally{gt.bindFramebuffer(F.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,B,J,W,q,bt,Nt,_t=0){if(!(T&&T.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Nt!==void 0)At=At[Nt];if(Array.isArray(At))At=At[0];if(At)if(B>=0&&B<=T.width-W&&(J>=0&&J<=T.height-q)){let Gt=gt.getBoundFramebuffer(F.READ_FRAMEBUFFER);gt.bindFramebuffer(F.READ_FRAMEBUFFER,At);let Yt=T.textures[_t],{format:se,type:Ot}=Yt;if(T.textures.length>1)F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ne=zc(Yt);if(ne.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ne.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.bufferData(F.PIXEL_PACK_BUFFER,bt.byteLength,F.STREAM_READ),F.readPixels(B,J,W,q,rt.convert(se),rt.convert(Ot),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(F.READ_FRAMEBUFFER,Gt);let xe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await bu(F,xe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,bt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ve),F.deleteSync(xe),bt}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,B=null,J=0){let W=Math.pow(2,-J),q=Math.floor(T.image.width*W),bt=Math.floor(T.image.height*W),Nt=B!==null?B.x:0,_t=B!==null?B.y:0;Kt.setTexture2D(T,0),gt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,J,0,0,Nt,_t,q,bt),gt.unbindTexture()},this.copyTextureToTexture=function(T,B,J=null,W=null,q=0,bt=0){let Nt,_t,At,Gt,Yt,se,Ot,ne,ve,xe=T.isCompressedTexture?T.mipmaps[bt]:T.image;if(J!==null)Nt=J.max.x-J.min.x,_t=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Gt=J.min.x,Yt=J.min.y,se=J.isBox3?J.min.z:0;else{let ae=Math.pow(2,-q);if(Nt=Math.floor(T.width*ae),_t=Math.floor(T.height*ae),T.isDataArrayTexture)At=xe.depth;else if(T.isData3DTexture)At=Math.floor(xe.depth*ae);else At=1;Gt=0,Yt=0,se=0}if(W!==null)Ot=W.x,ne=W.y,ve=W.z;else Ot=0,ne=0,ve=0;let pe=rt.convert(B.format),Ue=rt.convert(B.type),Ut;if(B.isData3DTexture)Kt.setTexture3D(B,0),Ut=F.TEXTURE_3D;else if(B.isDataArrayTexture||B.isCompressedArrayTexture)Kt.setTexture2DArray(B,0),Ut=F.TEXTURE_2D_ARRAY;else Kt.setTexture2D(B,0),Ut=F.TEXTURE_2D;gt.activeTexture(F.TEXTURE0),gt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,B.flipY),gt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),gt.pixelStorei(F.UNPACK_ALIGNMENT,B.unpackAlignment);let Ve=gt.getParameter(F.UNPACK_ROW_LENGTH),ce=gt.getParameter(F.UNPACK_IMAGE_HEIGHT),ri=gt.getParameter(F.UNPACK_SKIP_PIXELS),Fe=gt.getParameter(F.UNPACK_SKIP_ROWS),ir=gt.getParameter(F.UNPACK_SKIP_IMAGES);gt.pixelStorei(F.UNPACK_ROW_LENGTH,xe.width),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe.height),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,Gt),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Yt),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,se);let qn=T.isDataArrayTexture||T.isData3DTexture,ai=B.isDataArrayTexture||B.isData3DTexture;if(T.isDepthTexture){let ae=Wt.get(T),Pe=Wt.get(B),ln=Wt.get(ae.__renderTarget),be=Wt.get(Pe.__renderTarget);gt.bindFramebuffer(F.READ_FRAMEBUFFER,ln.__webglFramebuffer),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ae=0;Ae<At;Ae++){if(qn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(T).__webglTexture,q,se+Ae),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(B).__webglTexture,bt,ve+Ae);F.blitFramebuffer(Gt,Yt,Gt+Nt,Yt+_t,Ot,ne,Ot+Nt,ne+_t,F.DEPTH_BUFFER_BIT,F.NEAREST)}gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(q!==0||T.isRenderTargetTexture||Wt.has(T)){let ae=Wt.get(T),Pe=Wt.get(B);gt.bindFramebuffer(F.READ_FRAMEBUFFER,U),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,D);for(let ln=0;ln<At;ln++){if(qn)F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ae.__webglTexture,q,se+ln);else F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ae.__webglTexture,q);if(ai)F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pe.__webglTexture,bt,ve+ln);else F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pe.__webglTexture,bt);if(q!==0)F.blitFramebuffer(Gt,Yt,Gt+Nt,Yt+_t,Ot,ne,Ot+Nt,ne+_t,F.COLOR_BUFFER_BIT,F.NEAREST);else if(ai)F.copyTexSubImage3D(Ut,bt,Ot,ne,ve+ln,Gt,Yt,Nt,_t);else F.copyTexSubImage2D(Ut,bt,Ot,ne,Gt,Yt,Nt,_t)}gt.bindFramebuffer(F.READ_FRAMEBUFFER,null),gt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ai)if(T.isDataTexture||T.isData3DTexture)F.texSubImage3D(Ut,bt,Ot,ne,ve,Nt,_t,At,pe,Ue,xe.data);else if(B.isCompressedArrayTexture)F.compressedTexSubImage3D(Ut,bt,Ot,ne,ve,xe.width,xe.height,At,pe,xe.data);else F.texSubImage3D(Ut,bt,Ot,ne,ve,Nt,_t,At,pe,Ue,xe);else if(T.isDataTexture)F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ne,Nt,_t,pe,Ue,xe.data);else if(T.isCompressedTexture)F.compressedTexSubImage2D(F.TEXTURE_2D,bt,Ot,ne,xe.width,xe.height,pe,xe.data);else F.texSubImage2D(F.TEXTURE_2D,bt,Ot,ne,Nt,_t,pe,Ue,xe);if(gt.pixelStorei(F.UNPACK_ROW_LENGTH,Ve),gt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ce),gt.pixelStorei(F.UNPACK_SKIP_PIXELS,ri),gt.pixelStorei(F.UNPACK_SKIP_ROWS,Fe),gt.pixelStorei(F.UNPACK_SKIP_IMAGES,ir),bt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0)F.generateMipmap(Ut);gt.unbindTexture()},this.initRenderTarget=function(T){if(Wt.get(T).__webglFramebuffer===void 0)Kt.setupRenderTarget(T)},this.initTexture=function(T){if(T.isCubeTexture)Kt.setTextureCube(T,0);else if(T.isData3DTexture)Kt.setTexture3D(T,0);else if(T.isDataArrayTexture||T.isCompressedArrayTexture)Kt.setTexture2DArray(T,0);else Kt.setTexture2D(T,0);gt.unbindTexture()},this.resetState=function(){k=0,X=0,z=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ml}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}function _d(t){let e=t instanceof Uint8Array?t:new Uint8Array(t);return{n:new DataView(e.buffer,e.byteOffset).getUint32(0),d:e.subarray(4)}}var bd=(t)=>typeof t==="object"&&t!==null;function ac(t,e){if(e===void 0)return t;if(!bd(e)||Array.isArray(e)||!bd(t))return e;let n=Array.isArray(t)?[...t]:{...t};for(let[i,s]of Object.entries(e))if(s===null)delete n[i];else n[i]=ac(n[i],s);return n}class Ma{tickMs;a=null;b=null;queue=[];late=[];head=0;before=0;base=0;delay=0;constructor(t){this.tickMs=t}push(t,e,n){if(this.queue.push({n:t,s:e}),this.late.push(n-t*this.tickMs),this.late.length>100)this.late.shift();let i=[...this.late].sort((s,r)=>s-r);this.base=i[0],this.delay=this.tickMs+Math.min(220-this.tickMs,i[Math.floor((i.length-1)*.96)]-this.base+4)}get waiting(){return this.queue.length}advance(t,e){let n=()=>{this.a=this.b,this.b=this.queue.shift(),this.a??=this.b,e(this.b.s,this.b.n)},i=t-this.base-this.delay,s=Math.max(0,t-this.before);if(this.before=t,!this.b){if(!this.queue.length)return null;this.head=Math.max(i,this.queue[0].n*this.tickMs),n()}else{let l=i-this.head-s;this.head=l>400?i:this.head+s*Math.max(.8,Math.min(1.3,1+l/300))}while(this.queue.length&&this.head>this.b.n*this.tickMs)n();let r=this.a,a=this.b,o=(a.n+.15)*this.tickMs;if(this.head>o)this.head=o;return a.n>r.n?Math.max(0,(this.head/this.tickMs-r.n)/(a.n-r.n)):1}}var yd=`/* GEMEINSAM: Oberfläche kleiner Echtzeitspiele. Farben und Schrift setzt jedes Spiel in seiner style.css */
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
`;var oc=()=>window.howFull,on=["#ff5a3c","#2f9bff","#ffd02e","#3ecf6a","#b36bff","#ff8ad1","#23d3c8","#f4efe4"],lc=[{name:"Team Rost",color:"#ff8a2b"},{name:"Team Kobalt",color:"#3d9bff"},{name:"Team Limette",color:"#b6e83a"},{name:"Team Beere",color:"#f07be6"}],vd=["","leicht","mittel","schwer"],le=(t)=>t.replace(/[&<>"']/g,(e)=>`&#${e.charCodeAt(0)};`),ii={get:(t)=>{try{return localStorage.getItem(t)}catch{return null}},set:(t,e)=>{try{localStorage.setItem(t,e)}catch{}}},Md=(t,e)=>Array.from({length:t},()=>e[Math.floor(Math.random()*e.length)]).join(""),Cn=(t)=>{try{navigator.vibrate?.(t)}catch{}},Xe=null,Sa=null,Ws=ii.get("kit-mute")==="1";function cc(){if(!Xe)try{Xe=new AudioContext}catch{return}if(Xe.state==="suspended")Xe.resume()}function Le(t,e,n,i,s=.2,r=0){if(!Xe||Ws||Xe.state!=="running")return;let a=Xe.currentTime+r,o=Xe.createGain();if(o.gain.setValueAtTime(s,a),o.gain.exponentialRampToValueAtTime(.001,a+i),o.connect(Xe.destination),t==="noise"){if(!Sa){Sa=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);let h=Sa.getChannelData(0);for(let u=0;u<h.length;u++)h[u]=Math.random()*2-1}let l=Xe.createBufferSource(),c=Xe.createBiquadFilter();l.buffer=Sa,l.loop=!0,c.type="lowpass",c.frequency.setValueAtTime(e,a),c.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(c).connect(o),l.start(a),l.stop(a+i)}else{let l=Xe.createOscillator();l.type=t,l.frequency.setValueAtTime(e,a),l.frequency.exponentialRampToValueAtTime(n,a+i),l.connect(o),l.start(a),l.stop(a+i)}}function Sd(t){let e=document.createElement("style");e.textContent=yd,document.head.prepend(e),document.body.innerHTML=`<canvas id="view"></canvas>
    <div id="pads" hidden><div id="left"><i></i><b></b></div><div id="right"></div></div>
    <button id="menuBtn" hidden aria-label="Menü"><svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    <main id="ui"></main><dialog id="menu"></dialog><div id="net" hidden>Verbindung weg, ich versuche es weiter …</div><div id="meter" hidden></div>`;let n=(P)=>document.querySelector(P),i=n("#view"),s=i.getContext("2d"),r=n("#ui"),a=n("#pads"),o=n("#left"),l=n("#right"),c=n("#menu"),h=new URLSearchParams(location.search),u=h.get("watch")==="1",d=h.get("pid")??h.get("partyPid")??ii.get("kit-pid")??Md(14,"abcdefghijkmnpqrstuvwxyz23456789");if(!h.has("pid")&&!h.has("partyPid"))ii.set("kit-pid",d);let p=u?"tv"+Md(10,"abcdefghijkmnpqrstuvwxyz"):d,x=(h.get("name")??ii.get("kit-name")??"").slice(0,14),_=null,m=null,f=null,v=null,b=new Ma(50),y="",S=!1,w=0,g=(P)=>{if(_?.readyState===1)_.send(JSON.stringify(P))};function M(){_=new WebSocket(`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws/${t.id}?${new URLSearchParams({pid:p,name:x,...u?{watch:"1"}:{}})}`),_.binaryType="arraybuffer",_.onopen=()=>{n("#net").hidden=!0},_.onmessage=(P)=>{let K=typeof P.data==="string",G=K?JSON.parse(P.data):{t:"d",..._d(P.data)};if(G.t==="lobby"){let j=m?.running;if(m=G,!m.running){if(f=v=null,j)c.close()}Z()}else if(G.t==="start")f=v=null,w=0,b=new Ma(G.ms),S=!1,t.view.start(G,m),Z();else if(G.t==="s"||G.t==="d"&&v){let j=performance.now(),it=v=G.t==="s"?G.s:K?ac(v,G.d):t.patch(v,G.d);if(w=G.n,m&&m.you<0&&w%3===0)g({t:"got",got:w});if(b.push(G.n,it,j),I.got(j,K?P.data.length:P.data.byteLength),t.view.fresh?.(G.n,it,j),b.waiting>40)b.advance(j,A)}else if(G.t==="pong")I.pong(performance.now()-G.at)},_.onclose=()=>{n("#net").hidden=!1,setTimeout(M,1e3)}}function A(P,K){if(f=P,t.view.snap(P,m,K),P.over!==S)S=P.over,setTimeout(Z,1200);if(t.view.buttons&&t.right==="buttons")at(t.view.buttons(P))}let I={on:ii.get("kit-meter")==="1",pings:[],gaps:[],frames:[],sizes:[],last:0,shown:0,asked:0,keep(P,K,G){if(P.push(K),P.length>G)P.shift()},got(P,K){if(this.last)this.keep(this.gaps,P-this.last,200),this.keep(this.sizes,K,200);this.last=P},pong(P){this.keep(this.pings,P,10)},frame(P,K){if(!this.on)return;if(this.keep(this.frames,K,120),P-this.asked>1e3)this.asked=P,g({t:"ping",at:performance.now()});if(P-this.shown<500||!this.frames.length)return;this.shown=P;let G=(it)=>it.reduce((vt,yt)=>vt+yt,0),j=(it)=>Math.round([...it].sort((vt,yt)=>vt-yt)[it.length>>1]??0);n("#meter").textContent=`Ping ${j(this.pings)} ms · längste Lücke ${Math.round(Math.max(0,...this.gaps))} ms · Puffer ${Math.round(b.delay)} ms · ${Math.round(G(this.sizes)/Math.max(1,G(this.gaps)))} KB/s · ${Math.round(1e3/(G(this.frames)/this.frames.length))} Bilder/s`}};function C(){let P=new URL(location.href);if(x)P.searchParams.set("name",x),ii.set("kit-name",x);history.replaceState(null,"",P),r.innerHTML='<section class="card"><p>Verbinde …</p></section>',fetch("/api/info").then((K)=>K.json()).then((K)=>{let G=/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname);if(y=`${location.protocol}//${G&&K.advertisedHost?K.advertisedHost:location.host}/join`,m)Z()}).catch(()=>{}),M()}let L=(P)=>`<span class="dot" style="background:${P}"></span>`;function U(){r.innerHTML=`<section class="card door"><h1>${le(t.title)}</h1>
      <label>Dein Name<input id="name" maxlength="14" autocomplete="nickname" value="${le(x)}"></label>
      <button class="go" data-do="join">Mitspielen</button>
      <a href="/">Zur Startseite</a></section>`}let D=()=>{x=(n("#name")?.value??x).trim().slice(0,14)};function k(P,K){let G=P.seats[K],j=K===P.you,it=(G.team+1)%P.sides;return`<li class="${j?"me":""} ${G.on?"":"off"}">${j?`<button class="dot" style="background:${on[G.color]}" data-do="color" aria-label="Andere Farbe"></button>`:L(on[G.color])}
      <span class="who">${le(G.name)}</span>
      ${G.bot?P.boss?`<button data-do="bot" data-i="${K}" aria-label="Stärke ändern">${vd[G.bot]}</button>`:`<small>${vd[G.bot]}</small>`:""}
      ${P.teams&&!j&&P.boss?`<button data-do="move" data-i="${K}" aria-label="In ${lc[it].name} verschieben">⇄</button>`:""}
      ${P.boss&&!j?`<button data-do="kick" data-i="${K}" aria-label="${le(G.name)} entfernen">×</button>`:""}</li>`}let X="";function z(P){let K=P.seats[P.you],G=P.seats.length>=P.max,j=P.seats.find((Rt)=>!Rt.bot&&Rt.on),it=(Rt)=>P.boss&&!G?`<button class="add" data-do="bot+" data-team="${Rt}">+ Computer</button>`:"",vt=(Rt)=>P.seats.map((Ft,F)=>!P.teams||Ft.team===Rt?k(P,F):"").join("");if(!X&&y&&"qrcode"in window){let Rt=window.qrcode(0,"M");Rt.addData(y),Rt.make(),X=Rt.createSvgTag({cellSize:4,margin:2,scalable:!0})}let yt=r.scrollTop,zt=!!r.querySelector("details[open]");r.innerHTML=`<section class="card lobby"><header><h1>${le(t.title)}</h1></header>
      <div class="cols">
        <div class="seats">${P.teams?`<div class="teams">${Array.from({length:P.sides},(Rt,Ft)=>`<div class="team" style="--team:${lc[Ft].color}"><h2>${lc[Ft].name}</h2><ul>${vt(Ft)}</ul>${K&&K.team!==Ft?`<button class="add mine" data-do="team" data-team="${Ft}">Hierher wechseln</button>`:""}${it(Ft)}</div>`).join("")}</div>`:`<h2>Mit dabei (${P.seats.length} von ${P.max})</h2><ul>${vt(0)}</ul>${it(0)}`}
          ${K?'<p class="hint">Tipp auf deinen Farbpunkt für eine andere Farbe.</p>':u?"":'<p class="hint">Alle Plätze sind belegt. Du schaust zu.</p>'}
        </div>
        <div class="opts">${P.options.map((Rt)=>`<fieldset${P.boss?"":" disabled"}><legend>${le(Rt.label)}</legend><div class="pick${t.preview?.(Rt.key,Rt.values[0].v)?" maps":""}">${Rt.values.map((Ft)=>`<button data-do="set" data-key="${Rt.key}" data-v="${Ft.v}" aria-pressed="${P.settings[Rt.key]===Ft.v}"><span class="pre"></span>${le(Ft.label)}</button>`).join("")}</div></fieldset>`).join("")}</div>
        ${X&&(u||P.boss)?`<div class="qr">${X}<p>Scannen zum Mitspielen</p></div>`:""}
      </div>
      <footer>${P.error?`<p class="err">${le(P.error)}</p>`:""}${P.boss?`<button class="go" data-do="start">Los geht's</button>`:`<p>${j?`${le(j.name)} startet die Partie.`:"Wartet auf Mitspieler."}</p>`}
</footer>
      <details${zt?" open":""}><summary>So wird gespielt</summary><ul>${t.how.map((Rt)=>`<li>${Rt}</li>`).join("")}</ul></details></section>`;for(let Rt of r.querySelectorAll("[data-do=set]")){let Ft=t.preview?.(Rt.dataset.key,Rt.dataset.v);if(Ft)Rt.querySelector(".pre").append(Ft)}r.scrollTop=yt}function Z(){let P=m;if(!P)return;let K=P.running&&!(f?.over&&S);if(a.hidden=!K||u||P.you<0,n("#menuBtn").hidden=!P.running,document.body.classList.toggle("playing",P.running),!P.running)return z(P);if(K||!f){r.innerHTML=P.you<0&&!u?'<p class="spect">Du schaust zu und bist in der nächsten Partie dabei.</p>':"";return}let G=t.view.result(f,P);if(!G)return;r.innerHTML=`<section class="card result"><h1>${le(G.title)}</h1><p>${le(G.text)}</p><ol>${G.rows.map((j)=>`<li>${L(j.color)}<span class="who">${le(j.name)}</span><b>${le(j.value)}</b></li>`).join("")}</ol>
      ${P.boss?'<button class="go" data-do="again">Noch mal</button><button data-do="lobby">Aufstellung ändern</button>':'<p class="hint">Gleich geht es weiter.</p>'}</section>`}function H(){c.innerHTML=`<h2>Menü</h2><button data-do="mute">Ton ${Ws?"einschalten":"ausschalten"}</button>
      <button data-do="meter">Netz-Anzeige ${I.on?"ausblenden":"einblenden"}</button>
      ${t.option?`<button data-do="option">${le(t.option.label())}</button>`:""}
      ${document.fullscreenEnabled||oc()?'<button data-do="full">Vollbild</button>':""}
      ${m?.boss?'<button data-do="lobby">Partie abbrechen</button>':""}<a href="/">Spiel verlassen</a><button data-do="close" class="go">Weiterspielen</button>`,c.showModal()}document.addEventListener("click",(P)=>{cc();let K=P.target.closest("[data-do],#menuBtn");if(!K)return;let G=K.dataset,j=Number(G.i),it=Number(G.team);if(K.id==="menuBtn")return H();if(G.do==="join")return D(),C();if(G.do==="mute")return Ws=!Ws,ii.set("kit-mute",Ws?"1":"0"),Y();if(G.do==="option")return t.option?.next(),Y();if(G.do==="meter")return I.on=!I.on,ii.set("kit-meter",I.on?"1":"0"),n("#meter").hidden=!I.on,c.close();if(G.do==="full"){if(oc())return c.close(),oc()();return(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{}),c.close()}if(G.do==="close")return c.close();if(G.do==="lobby")c.close();if(G.do==="set")return g({t:"set",key:G.key,v:G.v});g({t:G.do,i:j,team:it})});let Y=()=>{c.close(),H()},ct={x:0,y:0,ax:0,ay:0,aiming:!1,a:!1,aEdge:!1,bEdge:!1,mouse:null},ot=new Set;function et(P,K){let G=-1,j=0,it=0,vt=P.querySelector("i"),yt=P.querySelector("b"),zt=(Ft,F)=>{let he=P.getBoundingClientRect();vt.style.translate=`${j-he.left}px ${it-he.top}px`,yt.style.translate=`${Ft-he.left}px ${F-he.top}px`};P.addEventListener("pointerdown",(Ft)=>{if(cc(),G>=0)return;G=Ft.pointerId;try{P.setPointerCapture(G)}catch{}j=Ft.clientX,it=Ft.clientY,P.classList.add("on"),zt(j,it),K(0,0,!0)}),P.addEventListener("pointermove",(Ft)=>{if(Ft.pointerId!==G)return;let F=Ft.clientX-j,he=Ft.clientY-it,$t=Math.hypot(F,he),ue=46;if($t>ue)j+=F*(1-ue/$t),it+=he*(1-ue/$t),F*=ue/$t,he*=ue/$t;zt(Ft.clientX,Ft.clientY),K(F/ue,he/ue,!0)});let Rt=(Ft)=>{if(Ft.pointerId!==G)return;G=-1,P.classList.remove("on"),vt.style.translate=yt.style.translate="",K(0,0,!1)};P.addEventListener("pointerup",Rt),P.addEventListener("pointercancel",Rt)}if(et(o,(P,K)=>{ct.x=P,ct.y=K}),t.right==="stick")l.className="stick",l.innerHTML="<i></i><b></b><span>Zielen, weit ziehen feuert</span>",et(l,(P,K,G)=>{ct.ax=P,ct.ay=K,ct.aiming=G});else{l.innerHTML='<button id="bb" class="round small"></button><button id="ba" class="round"></button>';for(let[P,K]of[["#ba","aEdge"],["#bb","bEdge"]])n(P).addEventListener("pointerdown",(G)=>{G.preventDefault(),cc(),ct[K]=!0,Cn(12)})}let at=(P)=>{let K=n("#ba"),G=n("#bb");if(K.textContent!==P.a)K.textContent=P.a;if(G.textContent!==P.b)G.textContent=P.b;G.classList.toggle("dim",!P.bOn)},Et=()=>document.activeElement instanceof HTMLInputElement;window.addEventListener("keydown",(P)=>{if(Et()||!m?.running||c.open)return;if(P.code==="Space"||P.code.startsWith("Arrow"))P.preventDefault();if(P.repeat)return;if(ot.add(P.code),P.code==="Space")ct.aEdge=!0;if(P.code==="KeyE"||P.code==="ShiftLeft"||P.code==="ShiftRight"||P.code==="Enter")ct.bEdge=!0}),window.addEventListener("keyup",(P)=>ot.delete(P.code)),window.addEventListener("blur",()=>ot.clear()),window.addEventListener("pointermove",(P)=>{if(P.pointerType==="mouse")ct.mouse={x:P.clientX,y:P.clientY,down:!!(P.buttons&1)}}),window.addEventListener("pointerdown",(P)=>{if(P.pointerType==="mouse")ct.mouse={x:P.clientX,y:P.clientY,down:!0}}),window.addEventListener("pointerup",(P)=>{if(P.pointerType==="mouse"&&ct.mouse)ct.mouse.down=!1}),window.addEventListener("contextmenu",(P)=>{if(m?.running)P.preventDefault()}),document.addEventListener("touchmove",(P)=>{if(m?.running&&!c.open&&!P.target.closest?.(".card"))P.preventDefault()},{passive:!1}),document.addEventListener("dblclick",(P)=>P.preventDefault());let It=40,Dt="",mt=0,jt=0;function Vt(P){if(!m?.running||m.you<0||!f)return;let K=Number(ot.has("KeyD")||ot.has("ArrowRight"))-Number(ot.has("KeyA")||ot.has("ArrowLeft")),G=Number(ot.has("KeyS")||ot.has("ArrowDown"))-Number(ot.has("KeyW")||ot.has("ArrowUp")),j={...ct,a:ot.has("Space")};if(K||G){let Rt=Math.hypot(K,G);j.x=K/Rt,j.y=G/Rt}let it=j.aEdge||j.bEdge,vt=performance.now(),yt={t:"in",...t.view.input(j)},zt=JSON.stringify(yt);if(!it&&(zt===Dt||P-mt<It)&&P-mt<150)return;if(Dt=zt,mt=P,ct.aEdge=ct.bEdge=!1,_?.readyState===1)_.send(JSON.stringify({...yt,q:++jt,got:w})),t.view.sent?.(jt,yt,vt)}let Pt=performance.now();function Zt(P){requestAnimationFrame(Zt);let K=Math.min(.1,(P-Pt)/1e3),G=Math.min(2,devicePixelRatio||1),j=innerWidth,it=innerHeight;if(I.frame(P,P-Pt),Pt=P,i.width!==Math.round(j*G)||i.height!==Math.round(it*G))i.width=Math.round(j*G),i.height=Math.round(it*G);s.setTransform(G,0,0,G,0,0),s.clearRect(0,0,j,it),Vt(P);let vt=m?.running?b.advance(performance.now(),A):null;if(vt===null||!b.a||!b.b)return;let yt=it>j&&!a.hidden;t.view.draw(s,{x:0,y:0,w:j,h:yt?it-Math.min(it*.4,300):it},b.a.s,b.b.s,vt,K)}if(n("#meter").hidden=!I.on,requestAnimationFrame(Zt),window.kit={ctl:ct,send:g,get lobby(){return m},get snap(){return f}},u||x)C();else U()}var Ci=(t,e,n)=>t+(e-t)*n,hc=(t,e,n)=>t+Math.atan2(Math.sin(e-t),Math.cos(e-t))*n;function rs(t,e){let n=parseInt(t.slice(1),16),i=(s)=>Math.round(e<0?s*(1+e):s+(255-s)*e);return`rgb(${i(n>>16)},${i(n>>8&255)},${i(n&255)})`}function uc(t,e,n){let i=document.createElement("canvas");return i.width=t,i.height=e,n(i.getContext("2d")),i}function as(t,e,n,i,s,r,a="system-ui, sans-serif"){t.font=`700 ${s}px ${a}`,t.textAlign="center",t.textBaseline="middle",t.lineJoin="round",t.lineWidth=s*.3,t.strokeStyle="rgba(10,10,14,.75)",t.strokeText(e,n,i),t.fillStyle=r,t.fillText(e,n,i)}var Vn=new Lt,Xs=new Lt,dc=new oe,Tb=new ke,Ab=new Ke;class kt{pos=[];col=[];mat=[];part=[];nrm=[];idx=[];base={};add(t,e,n=0,i=0,s=0,r={}){let a={...this.base,...r},o=t.index?t.toNonIndexed():t,l=o.getAttribute("position"),c=o.getAttribute("normal"),h=new Jt;if(dc.compose(new O(n,i,s),Tb.setFromEuler(Ab.set(...a.rot??[0,0,0])),new O(...a.s??[1,1,1])),h.getNormalMatrix(dc),Vn.set(e),a.top)Xs.set(a.top);let u=new O,d=this.pos.length/3,p=a.pivot??[0,0,0],x=0,_=1,m=1;if(a.top){x=1/0,_=-1/0;for(let f=0;f<l.count;f++){let v=l.getY(f);x=Math.min(x,v),_=Math.max(_,v)}}for(let f=0;f<l.count;f++){let v=a.top?(l.getY(f)-x)/(_-x||1):0;if(u.fromBufferAttribute(l,f).applyMatrix4(dc),a.jitter&&f%3===0)m=1+Math.sin(f*12.9+n*7+s*3+i*5)*.5*a.jitter;this.idx.push(d+f),this.pos.push(u.x,u.y,u.z),this.col.push((Vn.r+(Xs.r-Vn.r)*v)*m,(Vn.g+(Xs.g-Vn.g)*v)*m,(Vn.b+(Xs.b-Vn.b)*v)*m),this.mat.push(a.team??0,a.glow??0),u.fromBufferAttribute(c,f).applyMatrix3(h).normalize(),this.nrm.push(u.x,u.y,u.z),this.part.push(p[0],p[1],p[2],a.part?a.part+.98:0)}return this}skin(t){let e=this.pos.length/3,n=t.pos.length/3;for(let i of t.idx)this.idx.push(e+i);for(let[i,s]of[[this.pos,t.pos],[this.col,t.col],[this.nrm,t.nrm],[this.part,t.part]])for(let r of s)i.push(r);for(let i=0;i<n;i++)this.mat.push(0,0);return this}box(t,e,n,i,s,r,a,o){return this.add(new ni(t,e,n),i,s,r,a,o)}brick(t,e,n,i,s,r,a,o,l=.05){let c=Math.min(l,t/3,e/3,n/3),h=[];for(let u of[-1,1])for(let d of[-1,1])for(let p of[-1,1])for(let x=0;x<3;x++)h.push(new O(u*t/2-(x===0?0:u*c),d*e/2-(x===1?0:d*c),p*n/2-(x===2?0:p*c)));return this.add(Rb(h),i,s,r,a,o)}cyl(t,e,n,i,s,r,a,o,l){return this.add(new Hn(t,e,n,i),s,r,a,o,l)}cone(t,e,n,i,s,r,a,o){return this.add(new Ds(t,e,n),i,s,r,a,o)}ball(t,e,n,i,s,r){return this.add(new Bs(t,t<.09?7:11,t<.09?5:8),e,n,i,s,r)}rock(t,e,n,i,s,r){return this.add(new Ns(t,0),e,n,i,s,r)}rod(t,e,n,i,s,r={},a=6){let o=new O(e[0]-t[0],e[1]-t[1],e[2]-t[2]),l=o.length(),c=new Ke().setFromQuaternion(new ke().setFromUnitVectors(new O(0,1,0),o.divideScalar(l)));return this.add(new Hn(i,n,l,a),s,(t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2,{...r,rot:[c.x,c.y,c.z]})}horn(t,e,n,i,s,r,a,o={}){let c=[...t],h=[...e];for(let u=0;u<5;u++){let d=Math.hypot(...h),p=c.map((_,m)=>_+h[m]/d*(i/5)),x=u/4;Vn.set(r).lerp(Xs.set(a),x),this.rod(c,p,s*(1-u/5),Math.max(.006,s*(1-(u+1)/5)),"#"+Vn.getHexString(),o,7),c=p,h=h.map((_,m)=>_/d+n[m]/5)}return this}roof(t,e,n,i,s,r,a,o={},l=!1){let c=new Os(new Fs([new ut(-e/2,0),new ut(e/2,0),new ut(0,n)]),{depth:t,bevelEnabled:!1});if(c.translate(0,0,-t/2),!l)c.rotateY(Math.PI/2);this.add(c,i,s,r,a,{...o});let h=4,u=Math.atan2(n,e/2),d=Math.hypot(n,e/2),p=new Lt;for(let x of[-1,1])for(let _=0;_<h;_++){let m=(_+.5)/h,f=x*(e/2)*(1-m),v=n*m+.03,b="#"+p.set(i).multiplyScalar(_%2?.8:.64).getHexString();this.box(l?d/h+.03:t+.06,.05,l?t+.06:d/h+.03,b,s+(l?f:0),r+v,a+(l?0:f),{...o,jitter:0,rot:l?[0,0,-x*(u-.07)]:[x*(u-.07),0,0]})}return this.box(l?.1:t+.1,.08,l?t+.1:.1,"#"+p.set(i).multiplyScalar(.5).getHexString(),s,r+n+.03,a,{...o,jitter:0})}flag(t,e,n,i,s=1){return this.cyl(.02,.028,i,5,"#6b4a2c",t,e+i/2,n),this.box(.4*s,.24*s,.025,"#ffffff",t+.21*s,e+i-.14*s,n,{team:1})}build(){let t=new Me,e=(n,i,s)=>t.setAttribute(n,new me(i,s));for(let n=0;n<this.col.length/3;n++){let i=.74+.26*Math.min(1,Math.max(0,this.pos[n*3+1])/.45);for(let s=0;s<3;s++)this.col[n*3+s]*=this.mat[n*2+1]>0?1:i}return e("position",this.pos,3),e("color",this.col,3),e("aMat",this.mat,2),e("aPart",this.part,4),e("normal",this.nrm,3),t.setIndex(this.idx),t.computeBoundingSphere(),t}}function Rb(t){let e=[],n=t.length,i=t.reduce((c,h)=>c.add(h),new O).divideScalar(n),s=new Set,r=new O,a=new O,o=new O;for(let c=0;c<n;c++)for(let h=c+1;h<n;h++)for(let u=h+1;u<n;u++){if(o.crossVectors(r.subVectors(t[h],t[c]),a.subVectors(t[u],t[c])),o.lengthSq()<1e-12)continue;o.normalize();let d=o.dot(t[c]);if(o.dot(i)>d)o.negate();let p=o.dot(t[c]);if(t.some((b)=>o.dot(b)>p+1e-6))continue;let x=[o.x,o.y,o.z,p].map((b)=>Math.round(b*1e3)).join();if(s.has(x))continue;s.add(x);let _=t.filter((b)=>Math.abs(o.dot(b)-p)<1e-6),m=_.reduce((b,y)=>b.add(y),new O).divideScalar(_.length),f=_[0].clone().sub(m).normalize(),v=new O().crossVectors(o,f);_.sort((b,y)=>Math.atan2(b.clone().sub(m).dot(v),b.clone().sub(m).dot(f))-Math.atan2(y.clone().sub(m).dot(v),y.clone().sub(m).dot(f)));for(let b=1;b<_.length-1;b++)for(let y of[_[0],_[b],_[b+1]])e.push(y.x,y.y,y.z)}let l=new Me;return l.setAttribute("position",new me(e,3)),l.computeVertexNormals(),l}var fc=[[],[[1,0]],[[1,0],[-1,0]],[[1,0],[0,1]],[[1,0],[-1,0],[0,1]],[[1,0],[-1,0],[0,1],[0,-1]]];function wa(t,e,n,i){let s=[t,e,n,i],r=s.filter(Boolean).length;if(r===0)return[0,0];if(r===1)return[1,s.indexOf(!0)];if(r===4)return[5,0];if(r===3)return[4,(s.indexOf(!1)+1)%4];if(t&&n)return[2,0];if(e&&i)return[2,1];return[3,t&&e?0:e&&n?1:n&&i?2:3]}function Qe(t,e,n,i,s,r,a,o,l,c={}){let h=new Hn(e,n,i,s).toNonIndexed();return h.computeVertexNormals(),t.add(h,r,a,o,l,c)}var Ii=(t)=>{let e=Math.sin(t*127.1+3.7)*43758.5;return e-Math.floor(e)},wd=(t,e)=>Math.PI/2-(t+.5)/e*Math.PI*2,Ge=(t,e,n,i,s,r,a,o,l={},c=.02)=>c>.02?t.brick(s,r,a,o,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]},c):t.box(s,r,a,o,Math.cos(e)*n,i,Math.sin(e)*n,{...l,rot:[0,-e,0]}),Cb=.76,Ib=(t)=>.8+t*.1;function Ed(t,e,n){let i=new kt,[s,r,a]=t.stone[e],o=Ib(e),l=fc[n],c=Cb,h=n!==2&&n!==4,u=(d,p,x,_,m)=>{let f=_-x,v=(x+_)/2,b=d!==0,y=(S,w,g,M,A,I,C,L,U)=>{let D=b?d*A:C,k=b?C:p*A;return U?i.brick(b?S:g,w,b?g:S,M,D,I,k,L,U):i.box(b?S:g,w,b?g:S,M,D,I,k,L)};if(y(f,o,c-.1,s,v,o/2,0),y(f,.16,c,a,v,.08,0),y(f,.07,c,r,v,o+.005,0),y(f,.02,c-.36,e<2?t.woodLight:a,v,o+.05,0),e>3)y(f,.045,c-.07,t.gold,v,o-.07,0,{glow:.12});for(let S of[-1,1]){let w=Math.round(f/.5);for(let g=0;g<w;g++){let M=x+(g+.5)*(f/w);y(.27,.22,.17,r,M,o+.14,S*(c/2-.085),{},.03);let A=Ii(m+g*5+S);y(.17,.11,.03,A>.5?r:a,M-.1+A*.2,.26+A*(o-.5),S*(c/2-.045),{},.012)}if(e>2)y(.18,o*.86,.08,a,v,o*.43,S*(c/2-.03),{},.03)}};if(n===2||n===4)u(1,0,-.5,.5,3);if(n===4)u(0,1,c/2-.1,.5,9);if(h){l.forEach(([x,_],m)=>u(x,_,.3,.5,20+m));let d=.5,p=o+.14;if(Qe(i,d*.94,d,p,8,s,0,p/2,0,{rot:[0,.3927,0]}),Qe(i,d+.02,d+.05,.16,8,a,0,.08,0,{rot:[0,.3927,0]}),Qe(i,d+.03,d*.96,.1,8,r,0,p+.02,0,{rot:[0,.3927,0]}),Qe(i,d*.72,d*.72,.03,8,e<2?t.woodLight:a,0,p+.075,0,{rot:[0,.3927,0]}),e>1)Qe(i,.16,.16,.03,8,"#ffffff",0,p+.095,0,{team:1,rot:[0,.3927,0]});for(let x=0;x<8;x++)Ge(i,x/8*6.283,d-.06,p+.17,.15,.22,.2,r,{},.03);if(e>3)Qe(i,d*.97,d*.97,.045,8,t.gold,0,p-.08,0,{rot:[0,.3927,0],glow:.12})}return i}function Td(t,e){let n=new kt,[i,s,r]=t.stone[0];if(fc[e].forEach(([l,c],h)=>{let u=l!==0;for(let[d,p,x,_,m,f]of[[.25,.17,.5,.62,.34,0],[.25,.46,.5,.5332,.26,1]])n.box(u?x:_,m,u?_:x,f?i:r,l*d,p,c*d);for(let[d,p]of[[.13,.25],[.38,.23]]){let x=Ii(h*9+d*30);n.brick(u?p:.558,.13+x*.1,u?.558:p,x>.5?i:s,l*d,.63+x*.05,c*d,{rot:[0,(x-.5)*.16,0]},.04)}for(let d of[-1,1])n.brick(u?.2:.04,.13,u?.04:.2,s,u?l*.27:d*.62*.44,.44,u?d*.62*.44:c*.27,{},.015)}),e!==2&&e!==4)Qe(n,.38,.43,.78,8,i,0,.39,0,{rot:[0,.3927,0]}),Qe(n,.42,.42,.12,8,s,0,.82,0,{rot:[0,.3927,0]}),Qe(n,.45,.47,.14,8,r,0,.07,0,{rot:[0,.3927,0]});return n}function Ad(t,e,n){let i=new kt,[s,r,a]=t.stone,c=fc[e],h=e!==2&&e!==4;c.forEach(([d,p],x)=>{let _=d!==0,m=(b,y,S,w,g,M,A=0,I=0,C=0)=>{let L=_?d*g:A,U=_?A:p*g;return I?i.brick(_?b:S,y,_?S:b,w,L,M,U,{rot:[0,C,0]},I):i.box(_?b:S,y,_?S:b,w,L,M,U)},f=Ii(n*13+x*5),v=n===1&&x===0?.3:0;if(m(.5,.16,.84,a,.25,.08),m(.5,1-v,.74,s,.25,(1-v)/2),m(.24,.16,.7999999999999999,r,.12,1-v+.06,0,.035,(f-.5)*.08),f>.35)m(.23,.12,.588,s,.38,1-v+.04,(f-.5)*.16,.035,f*.14);for(let b of[-1,1]){let y=Ii(n*7+x*11+b*3);if(y>.45)m(.24,.24,.18,r,.12+y*.16,1-v+.24,b*.31999999999999995,.035);m(.19,.13,.04,y>.5?r:a,.14+y*.2,.3+y*.4,b*.38,.014)}if(n===2)for(let b of[-1,1])m(.16,.4,.03,"#24232a",0,.52,b*.38)});let u=h?1*[.98,.72,.86][n]:1;if(h){let d={rot:[0,.3927,0]};Qe(i,.48,.52,u,8,s,0,u/2,0,d),Qe(i,.55,.58,.16,8,a,0,.08,0,d),Qe(i,.43,.49,.05,8,r,0,u+.02,0,d);for(let p=0;p<8;p++){let x=(p+n*3)/8*6.283,_=Math.max(0,Math.cos(p/8*6.283))*.36+Ii(n*9+p)*.12-.06;if(_>.03)Ge(i,x,.36,u+_/2,.24,_+.06,.34,p%2?s:r,{},.035)}for(let p=0;p<4;p++){let x=Ii(n*5+p*3);Ge(i,wd(p*2+1,8)-.3927,.465,.3+x*(u-.5),.05,.13,.2,x>.5?r:a,{},.015)}i.rock(.13,r,-.08,u+.08,.1,{s:[1.2,.7,1]})}if(i.ball(.2,t.moss,.2,h?u+.05:1*(n===1?.72:1.02),-.18,{top:t.mossTop,s:[1.3,.35,1.1]}),!h&&n!==1)i.ball(.15,t.moss,-.14,.34,.37,{top:t.mossTop,s:[1.3,1.5,.3]});return i}function Rd(t,e,n,i,s=.37){let[r,a,o]=e.stone[n],l=i+n*.12,h={rot:[0,Math.PI/8,0]},u=(f,v,b,y,S,w={})=>Qe(t,f,v,b,8,y,0,S,0,{...h,...w}),d=(f)=>wd(f,8)-Math.PI/8,p=n>=2,x=p?l:n===1?l*.52:0;if(x){let f=p?s*.9:s*.97;u(f,s,x,r,x/2),u(s+.05,s+.09,.13,o,.065);let v=p?9:4;for(let S=0;S<v;S++){let w=Ii(S*3+n+i*7),g=(S*3+1)%8,M=.24+(S+.5)/v*(x-.4),A=(s+(f-s)*(M/x))*Math.cos(Math.PI/8);Ge(t,d(g)+(w-.5)*.2,A,M,.05,.1,.17,S%2?a:o,{},.015)}let b=s*Math.cos(Math.PI/8),y=d(7);if(Ge(t,y,b+.01,.2,.05,.32,.2,e.woodDark,{},.012),Ge(t,y,b+.015,.385,.08,.06,.28,a,{},.015),Ge(t,y,b+.09,.03,.14,.06,.26,a,{},.015),p)for(let S of l>.95?[0,2,4,6,7]:[0,2,4,6]){let w=l*(S===7?.64:S%4?.58:.46),g=(s+(f-s)*(w/l))*Math.cos(Math.PI/8);Ge(t,d(S),g,w,.03,.2,.08,"#25222a",{},.01),Ge(t,d(S),g+.012,w-.125,.05,.035,.15,a,{},.01),Ge(t,d(S),g+.012,w+.12,.045,.035,.13,a,{},.01)}if(p&&n>2)for(let S of[1,3,5,7]){let w=d(S)+Math.PI/8;t.rod([Math.cos(w)*(s+.13),0,Math.sin(w)*(s+.13)],[Math.cos(w)*s*.9,l*.7,Math.sin(w)*s*.9],.085,.055,o,{},4)}if(p&&n>1)u(f+.035,f+.035,.05,n>3?e.gold:a,l*.76,{glow:n>3?.12:0})}if(!p){let f=x;if(x)u(s+.02,s+.02,.05,a,x);for(let S of[-1,1])for(let w of[-1,1])t.rod([S*(x?.27:.36),f,w*(x?.27:.36)],[S*.27,l,w*.27],.06,.055,e.woodDark,{},6);if(!x)for(let S of[-1,1]){t.rod([-.32,.1,S*.33],[.27,l*.58,S*.29000000000000004],.032,.032,e.woodLight,{},5).rod([S*.33,.1,.32],[S*.29000000000000004,l*.58,-.27],.032,.032,e.woodLight,{},5);for(let w=0;w<4;w++)t.box(.2,.03,.04,e.woodLight,0,.14+w*(l/5),.33-w*.012)}let b=x||l*.55,y=l-b;for(let S=0;S<3;S++)t.box(.5,y/3-.012,.5,S%2?e.wood:e.woodLight,0,b+(S+.5)*(y/3),0);t.box(.14,.13,.52,"#2b2018",0,b+y*.55,0).box(.52,.13,.14,"#2b2018",0,b+y*.55,0)}let _=Math.max(.45,s+.08),m=l+.1;for(let f=0;f<8;f++)Ge(t,d(f),_-.1,l-.02,.16,.11,.1,p?o:e.woodDark,{},.025);if(u(_+.03,_-.02,.1,p?a:e.wood,l+.07),u(_-.02,_-.02,.02,"#ffffff",l+.125,{team:1}),u(_-.1,_-.1,.02,p&&n>2?o:e.woodLight,l+.14),p)for(let f=0;f<8;f++)Ge(t,d(f),_-.045,m+.13,.12,.21,.21,a,{},.03);if(n>3)for(let f=0;f<8;f++)Ge(t,d(f),_-.045,m+.255,.14,.045,.23,e.gold,{glow:.12},.012);if(!p)for(let f=0;f<8;f++)Ge(t,d(f),_-.02,m+.11,.05,.17,.33,f%2?e.woodLight:e.wood,{},.012);for(let f of[1,3,5,7]){let v=d(f),b=_+.035;if(f===7&&p&&l>.95)continue;Ge(t,v,b,l-.1,.022,.32,.2,"#ffffff",{team:1},.008),Ge(t,v,b,l+.07,.04,.035,.25,n>2?e.gold:e.woodDark,{},.008)}return l+.15}var Id=(t)=>t>=4;function qs(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=Math.imul(e^e>>>15,1|e);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ie(t,e,n=0){let i=(c,h)=>{let u=Math.imul(c,374761393)+Math.imul(h,668265263)+Math.imul(n,982451653);return u=Math.imul(u^u>>>13,1274126177),((u^u>>>16)>>>0)/4294967296},s=Math.floor(t),r=Math.floor(e),a=(c)=>c*c*(3-2*c),o=a(t-s),l=a(e-r);return(i(s,r)*(1-o)+i(s+1,r)*o)*(1-l)+(i(s,r+1)*(1-o)+i(s+1,r+1)*o)*l}var Cd=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];var pc=(t)=>Uint8Array.from(t,(e)=>e.charCodeAt(0)-48);var Pb=2048,$1=Array.from({length:Pb},()=>[]);function Pd(t,e,n,i,s=!1){for(let r of i){let a=new Float64Array(e*e).fill(1/0),o=new Int32Array(e*e).fill(-1),l=[n];a[n]=0;for(let h=0;h<l.length;h++){let u=l[h],d=u%e,p=Math.floor(u/e);for(let x=0;x<4;x++){let _=d+Cd[x][0],m=p+Cd[x][1];if(_<2||m<2||_>=e-2||m>=e-2)continue;let f=m*e+_,v=t[f];if(v===7||v===8||v===10)continue;let b=a[u]+(v===3?.5:v<4?1:9);if(b<a[f]-1e-9)a[f]=b,o[f]=u,l.push(f)}}let c=(h)=>h%e>1&&h%e<e-2&&h>e*2&&h<e*(e-2)&&(t[h]===4||t[h]===5||t[h]===6);for(let h=o[r];h>=0&&h!==n;h=o[h]){let u=t[h];if(u>=4){for(let d of[h+1,h+e])if(c(d))t[d]=0}if(u>=4||s&&u!==2)t[h]=s?3:0}}}function Ld(t,e,n,i){let s=new Set(i.inner),r=new Set(i.gates.filter((o)=>t[o]<4)),a=()=>{let o=new Map([[n,-1]]),l=[n];for(let c of l){if(s.has(c)){let h=[];for(let u=c;u>=0;u=o.get(u))h.push(u);return h}for(let h of[1,e,-1,-e]){let u=c+h;if(!o.has(u)&&t[u]<4&&!r.has(u))o.set(u,c),l.push(u)}}return null};for(let o=a(),l=0;o&&l<40;o=a(),l++)r.add(o.find((c)=>!s.has(c))??o[0]);for(let o of[...r])if(r.delete(o),a())r.add(o);i.gates=[...r]}var $s=3;var Ta=[60,40],mc=50;function Dd(t,e,n,i,s){if(!Number.isInteger(i)||!Number.isInteger(s)||i<1||s<1||i+n.size>=t.w||s+n.size>=t.h)return!1;if(n.vein&&!t.veins.some(([a,o])=>a===i&&o===s))return!1;let r=t.sockets.some(([a,o])=>i<a+2&&i+n.size>a&&s<o+2&&s+n.size>o);if(n.socket?!t.sockets.some(([a,o])=>a===i&&o===s):r)return!1;for(let a=0;a<n.size*n.size;a++){let o=(s+Math.floor(a/n.size))*t.w+i+a%n.size,l=t.tiles[o];if(e(o)||(n.vein?l!==7:Id(l)||l===1))return!1}return!0}function Nd(t,e,n,i){if(e.vein||e.socket){let s=(e.vein?t.veins:t.sockets).find(([r,a])=>n>=r-1&&n<=r+2&&i>=a-1&&i<=a+2);if(s)return[s[0],s[1]]}return[Math.floor(n-(e.size-1)/2),Math.floor(i-(e.size-1)/2)]}var Aa=(t,e,n=1)=>t.cost[e]?.map((i)=>Math.round(i*n))??null,Ys=(t,e)=>e.every((n,i)=>(t[i]??0)>=n);var Ud=`/* GEMEINSAM (Nashornalarm, Alte Mauern): Anzeigen und Baumenü über dem 3D-Bild. Farben und Schrift kommen aus style.css des Spiels */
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
`;var gc="#e8b48a",Db="#8a5a33",Nb="#4b3020",Ub="#8d99a6";function Od(t){let e=new kt,n=(s)=>({part:s>0?1:2,pivot:[0,.36,s*.1]}),i=(s)=>({part:s>0?7:8,pivot:[0,.68,s*.24]});for(let s of[-1,1])e.cyl(.085,.075,.3,8,"#5d4a3a",0,.22,s*.1,n(s)).brick(.24,.12,.14,"#3a2a20",.035,.06,s*.1,n(s),.03),e.rod([0,.68,s*.23],[.06,.45,s*.29],.075,.06,"#ffffff",{...i(s),team:1}).ball(.07,gc,.07,.41,s*.29,i(s));e.cyl(.17,.23,.38,10,"#f2f2f2",0,.54,0,{team:1}).cyl(.235,.235,.06,10,Nb,0,.42,0).box(.05,.08,.09,"#e0b040",.225,.42,0),e.ball(.165,gc,.015,.87,0,{s:[1,1.05,1]}).ball(.035,gc,.18,.86,0);for(let s of[-1,1])e.ball(.024,"#1c1512",.155,.905,s*.062);if(t==="stroh")e.cyl(.3,.31,.03,14,"#d9b25f",0,.985,0).cyl(.13,.17,.14,12,"#e3c071",0,1.06,0).cyl(.176,.178,.05,12,"#ffffff",0,1.02,0,{team:1}).ball(.1,"#7a4a28",-.1,.85,0,{s:[.9,1.1,1.5]});else e.cone(.2,.36,10,"#f4f4f4",-.055,1.05,0,{team:1,rot:[0,0,.35]}).ball(.185,"#f4f4f4",-.035,.88,0,{team:1,s:[.95,1.05,1.08]}).cyl(.1,.24,.5,9,"#e6e6e6",-.13,.55,0,{team:1,s:[.6,1,1.1],rot:[0,0,-.16]});return e.rod([.05,.4,.29],[.3,.56,.3],.018,.018,Db,i(1)).brick(.1,.18,.1,Ub,.32,.58,.3,{...i(1),rot:[0,0,.55]},.02)}function Bd(){return{chip:()=>new kt().box(1,1,1,"#ffffff",0,0,0,{team:1}),"fly-stone":()=>new kt().rock(.1,"#8b8379",0,0,0),"fly-boulder":()=>new kt().rock(.2,"#7d756c",0,0,0,{jitter:.3}),"fly-arrow":()=>new kt().rod([-.28,0,0],[.2,0,0],.016,.016,"#c9a06a").cone(.035,.12,5,"#e6edf3",.25,0,0,{rot:[0,0,-1.57]}).box(.12,.07,.012,"#ffffff",-.25,0,0),"fly-spear":()=>new kt().rod([-.6,0,0],[.5,0,0],.028,.028,"#a5713f").cone(.07,.3,6,"#dfe8f0",.62,0,0,{rot:[0,0,-1.57]}),"fly-mud":()=>new kt().ball(.15,"#6b4a2b",0,0,0).ball(.08,"#7d5936",-.14,.03,0),"fly-frost":()=>new kt().add(new kt().rock(.13,"#9fe4ff",0,0,0,{glow:.8}).build(),"#9fe4ff",0,0,0,{glow:.8}),"fly-poison":()=>new kt().ball(.13,"#8be04a",0,0,0,{glow:.6}).ball(.07,"#b6f27a",-.12,.04,.03,{glow:.6})}}function Ra(t){let e=new kt;e.rock(.55,t,-.35,.18,-.25,{s:[1.1,.8,1],jitter:.25}).rock(.48,t,.4,.14,.2,{s:[1,.85,1.1],jitter:.25}).rock(.34,t,.35,.1,-.5,{jitter:.25}).rock(.3,t,-.45,.08,.5,{jitter:.25});for(let[i,s,r,a]of[[-.3,.6,-.1,.16],[-.6,.42,-.35,.13],[.35,.52,.3,.17],[.65,.3,0,.12],[.3,.38,-.45,.13],[-.4,.32,.5,.13],[0,.3,.1,.11]])e.add(new kt().rock(a,"#ffc933",0,0,0).build(),"#ffc933",i,s,r,{glow:.28,rot:[i*5,r*7,0],s:[1,1.35,1]});return e}var kd="#6b4c33";function Ca(t,e,n,i,s=kd,r=.78){let a=new kt().rod([0,0,0],[.04,t*.65,.02],.1,.06,s);for(let[o,l,c,h]of e){if(Math.hypot(o,c)>.2)a.rod([.03,t*.45,0],[o*.8,l*t-h*.3,c*.8],.045,.025,s);a.add(new kt().rock(h,n,0,0,0).build(),n,o,l*t,c,{top:i,s:[1,r,1],jitter:.12,rot:[0,o*9,0]}).ball(h*.82,n,o,l*t+h*.16,c,{top:i,s:[1,r,1]})}return a}function Ia(t,e,n,i=""){let s=new kt().cyl(.05,.09,t*.4,6,kd,0,t*.18,0);for(let r=0;r<4;r++){let a=.52-r*.11,o=t*(.28+r*.19);if(s.cone(a,t*.34,8,e,0,o,0,{top:n,rot:[0,r*.7,0]}),i)s.cone(a*.74,t*.24,8,i,0,o+t*.065,0,{rot:[0,r*.7,0]})}return s}function Wn(t,e,n=5,i=.22){let s=new kt;for(let r=0;r<n;r++){let a=r/n*6.3,o=.06+r%2*.04;s.cone(.024,i*(.7+r%3*.25),3,t,Math.cos(a)*o,i*.4,Math.sin(a)*o,{top:e,rot:[Math.sin(a)*.35,0,-Math.cos(a)*.35]})}return s}function Pa(t,e,n){let i=new kt,s=[[[0,.3,0,.62,[1,.95,1]],[.25,.12,.3,.34,[1,1,1]]],[[-.05,.35,0,.58,[.95,1.2,1.05]],[.3,.2,-.2,.4,[1,1.1,1]]],[[.1,.25,.05,.64,[1.05,.85,.95]],[-.3,.3,-.15,.4,[1,1.3,1]],[.1,.15,.4,.28,[1,1,1]]]][n%3];for(let[r,a,o,l,c]of s)i.add(new kt().rock(l,t,0,0,0).build(),t,r,a,o,{top:e,s:c,jitter:.2,rot:[r*3,n+o*4,0]});return i}var Pi={uTime:{value:0}},Fb=`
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
}`;function Li(t){let e=t.depth?new ks({depthPacking:fl}):new wi({vertexColors:!0,transparent:!!t.clear,opacity:t.clear??1,depthWrite:!t.clear});return e.onBeforeCompile=(n)=>{if(n.uniforms.uTime=Pi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+Fb).replace("#include <beginnormal_vertex>","vec3 objectNormal = normal; { vec3 pp = position; animate(pp, objectNormal); }").replace("#include <begin_vertex>",`vec3 transformed = position; { vec3 nn = vec3(0., 1., 0.); animate(transformed, nn); }
        vMat = aMat; vTeam = iTeam; vHit = iAnim.w; vRise = ${t.rise?"iAnim.x < 1. ? iAnim.x * 2.3 + .12 - transformed.y : 1.":"1."};
        ${t.sway?"transformed.xz += sin(uTime * 1.3 + instanceMatrix[3].x * 2. + transformed.y) * .018 * transformed.y;":""}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vMat; varying vec3 vTeam; varying float vHit; varying float vRise;`).replace("#include <clipping_planes_fragment>","if (vRise < 0.) discard;"),!t.depth)n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vTeam, vMat.x);
        if (vRise < .12) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .8, .4), .7);
        // Treffer blitzen weiß, über 1: vereist, über 2: vergiftet
        if (vHit > 2.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.2, .11, .05), .5); else if (vHit > 1.5) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.35, .9, .2), .5); else if (vHit > 1.) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.5, .8, 1.), .55); else diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.), vHit * .7);`).replace("#include <opaque_fragment>",`outgoingLight += diffuseColor.rgb * vMat.y;
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>"burg"+JSON.stringify(t),e}var Ob=new Lt("#ffffff");class xc{geo;scene;mesh;n=0;cap=0;mats;team;anim;constructor(t,e,n,i){this.geo=t;this.scene=e;if(this.mesh=new Ls(t,n,1),this.mesh.frustumCulled=!1,this.mesh.receiveShadow=!0,i)this.mesh.castShadow=!0,this.mesh.customDepthMaterial=i;this.grow(8),e.add(this.mesh)}grow(t){let e=(i,s)=>{let r=new Float32Array(t*s);if(i)r.set(i.array);let a=new Kn(r,s);return a.setUsage(yl),a};this.cap=t,this.mats=e(this.mats,16),this.team=e(this.team,3),this.anim=e(this.anim,4);let n=new Me;for(let i in this.geo.attributes)n.setAttribute(i,this.geo.attributes[i]);n.setIndex(this.geo.index),n.setAttribute("iTeam",this.team),n.setAttribute("iAnim",this.anim),this.mesh.geometry.dispose(),this.mesh.geometry=n,this.mesh.instanceMatrix=this.mats}begin(){this.n=0}add(t,e,n,i,s,r=Ob,a=0,o=0,l=0,c=0,h=s,u=0){if(this.n>=this.cap)this.grow(this.cap*2);let d=this.mats.array,p=this.n*16,x=Math.cos(i),_=Math.sin(i),m=Math.cos(u),f=Math.sin(u);d[p]=x*m*s,d[p+1]=f*s,d[p+2]=-_*m*s,d[p+3]=0,d[p+4]=-x*f*h,d[p+5]=m*h,d[p+6]=_*f*h,d[p+7]=0,d[p+8]=_*s,d[p+9]=0,d[p+10]=x*s,d[p+11]=0,d[p+12]=t,d[p+13]=e,d[p+14]=n,d[p+15]=1,this.team.setXYZ(this.n,r.r,r.g,r.b),this.anim.setXYZW(this.n++,a,o,l,c)}end(){if(this.mesh.count=this.n,this.mesh.visible=this.n>0,this.n)for(let t of[this.mats,this.team,this.anim])t.clearUpdateRanges(),t.addUpdateRange(0,this.n*t.itemSize),t.needsUpdate=!0}}class La{size;list=[];where=new Map;falling=[];group=new Mn;constructor(t=12){this.size=t}kind(t,e,n){return this.list.push({geo:t,mat:e,depth:n,chunks:new Map})-1}put(t,e,n,i,s,r,a,o=a){let l=`${Math.floor(n/this.size)},${Math.floor(s/this.size)}`,c=this.list[t].chunks,h=new oe().compose(new O(n,i,s),new ke().setFromAxisAngle(new O(0,1,0),r),new O(a,o,a)),u=c.get(l);if(!u)c.set(l,u=[]);u.push({key:e,m:h})}finish(){for(let t of this.list)for(let e of t.chunks.values()){let n=new Me;for(let s in t.geo.attributes)n.setAttribute(s,t.geo.attributes[s]);n.setIndex(t.geo.index),n.setAttribute("iTeam",new Kn(new Float32Array(e.length*3).fill(1),3)),n.setAttribute("iAnim",new Kn(new Float32Array(e.length*4),4));let i=new Ls(n,t.mat,e.length);if(e.forEach((s,r)=>{if(i.setMatrixAt(r,s.m),s.key>=0)this.where.set(s.key,{mesh:i,i:r,m:s.m})}),i.receiveShadow=!0,t.depth)i.castShadow=!0,i.customDepthMaterial=t.depth;i.computeBoundingSphere(),this.group.add(i)}return this.group}drop(t,e=!1){let n=this.where.get(t);if(!n)return;this.where.delete(t),this.falling.push({...n,t:e?1:0,dir:t*2.4})}tick(t){for(let e of this.falling){e.t+=t*1.1;let n=new O,i=new ke,s=new O;if(e.m.decompose(n,i,s),e.t>=1)s.setScalar(0);else{let r=e.t*e.t*1.5;if(i.premultiply(new ke().setFromAxisAngle(new O(Math.cos(e.dir),0,Math.sin(e.dir)),r)),e.t>.8)s.multiplyScalar((1-e.t)*5)}e.mesh.setMatrixAt(e.i,new oe().compose(n,i,s)),e.mesh.instanceMatrix.needsUpdate=!0}for(let e=this.falling.length-1;e>=0;e--)if(this.falling[e].t>=1)this.falling.splice(e,1)}}var Bb=.42;class bc{theme;big;canvas=document.createElement("canvas");gl;scene=new Yr;cam=new We(36,1,1,260);sun=new pa;air=new ua;batches=new Map;world=new Mn;scenery=new La;ground;chips=[];flights=[];mats={solid:Li({}),rise:Li({rise:!0}),sway:Li({sway:!0}),clear:Li({clear:.45}),depth:Li({depth:!0}),depthRise:Li({depth:!0,rise:!0})};eye={x:0,y:0,span:12,pitch:.98};shake=0;slow=0;ratio=Math.min(2,devicePixelRatio||1);frames=0;spent=0;shadows=!0;constructor(t,e){this.theme=t;this.big=e;this.gl=new rc({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.gl.toneMapping=Es,this.gl.toneMappingExposure=1.12,this.gl.shadowMap.enabled=!0,this.gl.shadowMap.type=Nr,this.canvas.id="world",this.canvas.style.cssText="position:fixed;inset:0;width:100%;height:100%",this.scene.background=new Lt(t.sky),this.scene.fog=new Ps(t.sky,...t.haze),this.sun.color.set(t.sun),this.sun.intensity=t.sunPower,this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(e?2048:1024),this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.035,this.sun.shadow.radius=3,this.air.color.set(t.air),this.air.groundColor.set(t.earth),this.air.intensity=t.airPower,this.scene.add(this.sun,this.sun.target,this.air,this.world)}model(t,e,n="solid"){if(!this.batches.has(t))this.batches.set(t,new xc(e().build(),this.scene,this.mats[n],n==="clear"?null:n==="rise"?this.mats.depthRise:this.mats.depth))}has(t){return this.batches.has(t)}at(t){return this.batches.get(t)}begin(){for(let t of this.batches.values())t.begin()}tile(t,e){let{w:n,h:i,tiles:s}=this.ground,r=Math.floor(t),a=Math.floor(e);return r<0||a<0||r>=n||a>=i?5:s[a*n+r]}height(t,e){let n=t-.5,i=e-.5,s=Math.floor(n),r=Math.floor(i),a=(h)=>h*h*(3-2*h),o=a(n-s),l=a(i-r),c=(h,u)=>this.tile(h,u)===2?Bb:0;return(c(s,r)*(1-o)+c(s+1,r)*o)*(1-l)+(c(s,r+1)*(1-o)+c(s+1,r+1)*o)*l}build(t){this.ground=t,this.world.traverse((L)=>{if(L instanceof ze)L.geometry.dispose()}),this.world.clear(),this.flights.length=this.chips.length=0;let{w:e,h:n,tiles:i,zone:s}=t,r=this.theme,a=11,o=2,l=e*o+1,c=n*o+1,h=new Float32Array(l*c*3),u=new Float32Array(l*c*3),d=new Float32Array(l*c*2),p=[],x=(L)=>new Lt(L),_=r.soil.map((L)=>L.map(x)),m=r.hill.map((L)=>L.map(x)),f=r.rock.map(x),v=x(r.mud),b=x(r.road),y=x(r.bed),S=new Lt,w=new Lt;for(let L=0;L<c;L++)for(let U=0;U<l;U++){let D=U/o,k=L/o,X=L*l+U,z=Ie(D/2.2,k/2.2,a),Z=Ie(D/6,k/6,a+1),H=Ie(D*1.7,k*1.7,a+2),Y=!0,ct=!0,ot=0;S.setRGB(0,0,0);for(let[Dt,mt]of[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]]){let jt=Math.max(0,Math.min(e-1,Math.floor(D+Dt))),Vt=Math.max(0,Math.min(n-1,Math.floor(k+mt))),Pt=i[Vt*e+jt],Zt=s[Vt*e+jt]%_.length;if(Pt!==5)Y=!1;if(Pt!==4)ct=!1;if(w.copy(_[Zt][0]).lerp(_[Zt][1],Math.max(0,Math.min(1,z*.75+Z*.7-.25))),Pt===2)w.copy(m[Zt][0]).lerp(m[Zt][1],z);else if(Pt===3)w.lerp(b,.55+H*.45);else if(Pt===1)w.lerp(v,.8+H*.2);else if(Pt===4)w.copy(y);else if(Pt===5)w.lerp(f[Zt],.8);S.add(w),ot++}S.multiplyScalar(1/ot*(.9+H*.2));let et=this.height(D,k)+(z-.5)*.07,at=!Y&&!ct&&this.touches(D,k,4),Et=at?(Ie(D*1.1,k*1.1,a+3)-.5)*.8:0,It=at?(Ie(D*1.1+30,k*1.1,a+4)-.5)*.8:0;if(h[X*3]=D+Et,h[X*3+2]=k+It,h[X*3+1]=Y?et+.45+Z*.5+H*.3:ct?-.5:at?-.06:et,u.set([S.r,S.g,S.b],X*3),d[X*2]=D/5,d[X*2+1]=k/5,U<l-1&&L<c-1)p.push(X,X+l,X+1,X+1,X+l,X+l+1)}let g=new Me;g.setAttribute("position",new qe(h,3)),g.setAttribute("color",new qe(u,3)),g.setAttribute("uv",new qe(d,2)),g.setIndex(p),g.computeVertexNormals();let M=new ze(g,new wi({vertexColors:!0,map:kb(this.gl)}));M.receiveShadow=!0,this.world.add(M);let A=new ze(new Mi(e*5,n*5).rotateX(-Math.PI/2),new wi({color:f[0]}));A.position.set(e/2,-.3,n/2),this.world.add(A);let I=[],C=[];for(let L=0;L<n;L++)for(let U=0;U<e;U++){let D=!1;for(let X=-1;X<=1&&!D;X++)for(let z=-1;z<=1;z++)if(i[(L+X)*e+U+z]===4&&U+z>=0&&U+z<e)D=!0;if(!D)continue;let k=I.length/3;I.push(U,0,L,U,0,L+1,U+1,0,L,U+1,0,L+1),C.push(k,k+1,k+2,k+2,k+1,k+3)}if(C.length){let L=new Me;L.setAttribute("position",new me(I,3)),L.setIndex(C),L.computeVertexNormals();let U=new ze(L,zb(r.water));U.position.y=-.15,U.receiveShadow=!0,this.world.add(U)}this.dress()}touches(t,e,n){return[[-.01,-.01],[.01,-.01],[-.01,.01],[.01,.01]].some(([i,s])=>this.tile(t+i,e+s)===n)}dress(){let{w:t,h:e,tiles:n,zone:i}=this.ground,s=this.theme,r=qs(77),a=this.scenery=new La,{solid:o,sway:l,depth:c}=this.mats,h=(b,y=o,S=c)=>b.map((w)=>a.kind(w().build(),y,S)),u=s.trees.map((b)=>h(b,l)),d=h(s.rocks),p=s.ruin?h(Array.from({length:18},(b,y)=>()=>s.ruin(Math.floor(y/3),y%3))):null,x=h(s.wall),[_,m,f]=h([s.prop,s.rubble,s.vein]),v=s.decor.map((b)=>h(b,l,null));for(let b=0;b<e;b++)for(let y=0;y<t;y++){let S=b*t+y,w=n[S],g=i[S],M=y+.5,A=b+.5,I=()=>(r()-.5)*.35,C=this.height(M,A);if(w===6){let L=u[g%u.length];a.put(L[Math.floor(r()*L.length)],S,M+I(),C,A+I(),r()*6.3,.85+r()*.4,.85+r()*.5)}else if(w===5){let L=3;for(let D=1;D<3&&L===3;D++)for(let[k,X]of[[D,0],[-D,0],[0,D],[0,-D]])if(this.tile(M+k,A+X)!==5){L=D;break}if(L>2&&r()<.45)continue;let U=.85+r()*.3+L*.1;a.put(d[Math.min(d.length-1,Math.floor(r()*d.length))],-1,M+I()*.5,L>1?.3:-.05,A+I()*.5,r()*6.3,U,U*(.8+L*.28+Ie(y/3,b/3,5)*.7))}else if(w===8&&p){let L=(z,Z)=>this.tile(z,Z)===8,[U,D]=wa(L(y+1,b),L(y,b+1),L(y-1,b),L(y,b-1)),k=Ie(y/2.3,b/2.3,9),X=Math.floor(r()*3);a.put(p[U*3+X],-1,M,C,A,D*-Math.PI/2,1,.85+k*.45)}else if(w===8){let L=Ie(y/2.3,b/2.3,9);a.put(x[Math.min(x.length-1,Math.floor(L*1.15*x.length))],-1,M,C,A,Math.floor(r()*4)*Math.PI/2,1,.8+Ie(y/1.7,b/1.7,4)*.65)}else if(w===10)a.put(_,-1,M,C,A,r()*6.3,1,.6+r()*.7);else if(w===9)a.put(m,S,M,C,A,r()*6.3,.9+r()*.25);else if(w<4&&w!==3&&w!==1&&r()<s.decorChance[g%s.decorChance.length]){let L=v[g%v.length];if(L.length)a.put(L[Math.floor(r()*L.length)],-1,M+I()*2,C,A+I()*2,r()*6.3,.7+r()*.6)}}for(let b=-7;b<e+7;b+=2)for(let y=-7;y<t+7;y+=2){if(y>-1&&b>-1&&y<t&&b<e)continue;let S=1.5+r()*.9;a.put(d[Math.floor(r()*d.length)],-1,y+r(),.1,b+r(),r()*6.3,S,S*(.9+r()*.7))}for(let[b,y]of this.ground.veins)a.put(f,y*t+b+1e6,b+1,this.height(b+1,y+1),y+1,r()*6.3,1);this.world.add(a.finish())}clear(t,e=!1){this.ground.tiles[t]=0,this.scenery.drop(t,e)}burst(t,e,n,i,s,r,a=.12,o=.7,l=9){for(let c=0;c<i&&this.chips.length<260;c++){let h=Math.random()*6.3,u=s*(.3+Math.random()*.7),d=o*(.6+Math.random()*.6);this.chips.push({x:t,y:e,z:n,vx:Math.cos(h)*u,vy:s*(.4+Math.random()*.8),vz:Math.sin(h)*u,left:d,life:d,size:a*(.6+Math.random()*.7),color:new Lt(r[c%r.length]),g:l})}}effects(t){let e=this.at("chip");for(let n of this.chips){if(n.left-=t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.vy-=n.g*t,n.y<.03&&n.g>0)n.y=.03,n.vy*=-.3,n.vx*=.7,n.vz*=.7;let i=n.size*Math.min(1,n.left/n.life*2);if(i>0)e.add(n.x,n.y,n.z,n.x*9,i,n.color,0,0,0,0,i,n.y*5)}for(let n=this.chips.length-1;n>=0;n--)if(this.chips[n].left<=0)this.chips.splice(n,1);for(let n=this.flights.length-1;n>=0;n--){let i=this.flights[n];i.t+=t*1e3;let s=Math.min(1,i.t/i.time),[r,a,o]=i.to(),l=i.arc*4*s*(1-s),c=i.x0+(r-i.x0)*s,h=i.y0+(a-i.y0)*s+l,u=i.z0+(o-i.z0)*s;if(s>=1){i.end?.(r,a,o),this.flights.splice(n,1);continue}let d=Math.hypot(r-i.x0,o-i.z0)||1,p=(a-i.y0+i.arc*4*(1-2*s))/d;this.at("fly-"+i.kind).add(c,h,u,-Math.atan2(o-i.z0,r-i.x0),i.size,void 0,0,0,0,0,i.size,Math.atan(p))}}render(t,e,n,i=0){if(Pi.uTime.value=(Pi.uTime.value+n)%3600,this.adapt(n),this.canvas.width!==Math.round(t*this.ratio)||this.canvas.height!==Math.round(e*this.ratio))this.gl.setPixelRatio(this.ratio),this.gl.setSize(t,e,!1);let s=this.eye,r=e-i,a=Math.tan(this.cam.fov*Math.PI/360),o=t/r,l=(o<1?s.span/o:s.span)/(2*a)*(e/r)*(o<1?.84:.9);this.shake=Math.max(0,this.shake-n*1.6);let c=this.shake*this.shake*.35,h=Math.sin(Pi.uTime.value*61)*c,u=Math.cos(Pi.uTime.value*53)*c;this.cam.aspect=t/e,this.cam.setViewOffset(t,e,0,i/2,t,e),this.cam.position.set(s.x+h,Math.sin(s.pitch)*l,s.y+Math.cos(s.pitch)*l+u),this.cam.lookAt(s.x+h,0,s.y+u),this.cam.updateProjectionMatrix(),this.cam.updateMatrixWorld();let d=this.scene.fog;d.near=this.theme.haze[0]+l*.8,d.far=this.theme.haze[1]+l*1.3;let p=Math.min(60,s.span*(o<1?.75/o:.75*o)+5),x=p*2/this.sun.shadow.mapSize.x,_=Math.round(s.x/x)*x,m=Math.round(s.y/x)*x,f=this.sun.shadow.camera;if(this.sun.position.set(_-22,40,m+13),this.sun.target.position.set(_,0,m),f.right!==p)f.left=f.bottom=-p,f.right=f.top=p,f.near=1,f.far=100,f.updateProjectionMatrix();this.scenery.tick(n),this.effects(n);for(let v of this.batches.values())v.end();this.gl.render(this.scene,this.cam)}adapt(t){if(this.frames++,this.spent+=t,this.spent<2)return;let e=this.frames/this.spent;if(this.frames=this.spent=0,document.hidden)return;if(this.slow=e<32?this.slow+1:0,this.slow<2)return;if(this.slow=0,this.ratio>1)this.ratio=Math.max(1,this.ratio-.35);else if(this.shadows)this.shadows=!1,this.sun.castShadow=!1;else if(this.ratio>.6)this.ratio-=.2}v=new O;screen(t,e,n,i,s){return this.v.set(t,n,e).project(this.cam),{x:(this.v.x*.5+.5)*i,y:(-this.v.y*.5+.5)*s,on:Math.abs(this.v.x)<1.15&&Math.abs(this.v.y)<1.15&&this.v.z<1}}pick(t,e,n,i){let s=0,r=0,a=0;for(let o=0;o<3;o++){this.v.set(t/n*2-1,-(e/i)*2+1,.5).unproject(this.cam).sub(this.cam.position);let l=(a-this.cam.position.y)/this.v.y;s=this.cam.position.x+this.v.x*l,r=this.cam.position.z+this.v.z*l,a=this.height(s,r)}return[s,r]}portrait(t,e,n=1,i="#ffffff"){let s={bg:this.scene.background,fog:this.scene.fog,sun:this.sun.castShadow},r=document.createElement("canvas"),a=this.at(t);r.width=r.height=e,this.world.visible=!1;for(let h of this.batches.values())h.begin(),h.end();a.begin(),a.add(0,0,0,-.5,1,new Lt(i),1,.6),a.end(),this.scene.background=null,this.scene.fog=null,this.sun.castShadow=!1,this.sun.position.set(-22,40,20),this.sun.target.position.set(0,0,0),this.sun.target.updateMatrixWorld();let o=a.mesh.geometry.boundingSphere??(a.mesh.geometry.computeBoundingSphere(),a.mesh.geometry.boundingSphere),l=new We(24,1,.1,60),c=o.radius*2.35/n+.4;return l.position.set(o.center.x+c*1.1,o.center.y+c*1.15,o.center.z+c*1.9),l.lookAt(o.center),this.gl.setPixelRatio(1),this.gl.setSize(e,e,!1),this.gl.setClearColor(0,0),this.gl.clear(),this.gl.render(this.scene,l),r.getContext("2d").drawImage(this.canvas,0,0),this.scene.background=s.bg,this.scene.fog=s.fog,this.sun.castShadow=s.sun,this.world.visible=!0,a.begin(),a.end(),r}}function kb(t){let n=document.createElement("canvas");n.width=n.height=512;let i=n.getContext("2d"),s=qs(5);i.fillStyle="#dcdcdc",i.fillRect(0,0,512,512);let r=(o,l,c,h)=>{for(let u of[-512,0,512])for(let d of[-512,0,512])if(o+u>-c&&o+u<512+c&&l+d>-c&&l+d<512+c)h(o+u,l+d)};for(let o=0;o<120;o++){let l=20+s()*55,c=s()<.5?0:255,h=.05+s()*.05;r(s()*512,s()*512,l,(u,d)=>{let p=i.createRadialGradient(u,d,0,u,d,l);p.addColorStop(0,`rgba(${c},${c},${c},${h})`),p.addColorStop(1,`rgba(${c},${c},${c},0)`),i.fillStyle=p,i.fillRect(u-l,d-l,l*2,l*2)})}for(let o=0;o<5200;o++){let l=4+s()*9,c=-1.57+(s()-.5)*1.3,h=s()<.5;i.strokeStyle=h?`rgba(255,255,255,${.1+s()*.16})`:`rgba(0,0,0,${.06+s()*.12})`,i.lineWidth=1+s(),r(s()*512,s()*512,14,(u,d)=>{i.beginPath(),i.moveTo(u,d),i.lineTo(u+Math.cos(c)*l,d+Math.sin(c)*l),i.stroke()})}let a=new ta(n);return a.wrapS=a.wrapT=Ur,a.colorSpace=Wr,a.anisotropy=Math.min(8,t.capabilities.getMaxAnisotropy()),a}function zb(t){let e=new la({color:t,transparent:!0,opacity:.82,shininess:90,specular:"#a8c8d8"});return e.onBeforeCompile=(n)=>{n.uniforms.uTime=Pi.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vPos;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPos = position.xz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vPos; uniform float uTime;`).replace("#include <normal_fragment_maps>",`vec2 p = vPos * 1.7; float a = uTime * .7;
        vec2 d = vec2(cos(p.x * 1.3 + a + sin(p.y * .9)) + .6 * cos(p.x * 2.9 - p.y * 1.7 + a * 1.6), cos(p.y * 1.5 - a + sin(p.x * 1.1)) + .6 * cos(p.y * 3.1 + p.x * 1.3 + a * 1.3)) * .09;
        normal = normalize((viewMatrix * vec4(d.x, 1., d.y, 0.)).xyz);`)},e}var _c=['<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#c98a12"/><circle cx="12" cy="11" r="9" fill="#ffc93c"/><path d="M12 5.5v11M9 8.3h4.6a2 2 0 0 1 0 4H10a2 2 0 0 0 0 4h5" transform="translate(0 -.8)" fill="none" stroke="#a66b08" stroke-width="1.7"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8 17 3l4 3.5-13 5.5z" fill="#b67c45"/><path d="m8 12 13-5.5v8L8 20z" fill="#8a5a2e"/><ellipse cx="5.8" cy="14" rx="4" ry="6" fill="#e6be86"/><ellipse cx="5.8" cy="14" rx="2" ry="3.2" fill="none" stroke="#a8713c" stroke-width="1.3"/></svg>','<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 16 3-8 7-4 7 5 1 8-6 4H7z" fill="#8c94a0"/><path d="m6 8 7-4 7 5-8 2z" fill="#c3cad4"/><path d="m12 11 8-2 1 8-6 4z" fill="#6c7480"/></svg>'],Hb='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.2 18.3 12 9.5l2.6 2.6-8.8 8.8a1.84 1.84 0 0 1-2.6-2.6zM10.5 6.2l3-3 4.2 1.2L21.5 8l-3.7 3.8-1.6-1.6-1.3 1.3-3.3-3.3.6-1z"/></svg>',Gb='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 6 6 6-6 6M13 6l6 6-6 6"/></svg>',Da=(t,e)=>t.map((n,i)=>n?`<span class="good${e&&e[i]<n?" miss":""}">${_c[i]}${n}</span>`:"").join("")||'<span class="good">umsonst</span>',zd=(t)=>t.toLocaleString("de",{maximumFractionDigits:1});class yc{v;icons=[];inset=0;root=document.createElement("div");open="";s=null;html=new Map;gone=0;tipUntil=0;tipText="";el(t){return this.root.querySelector(t)}constructor(t){this.v=t;this.root.innerHTML=`<div class="hud b-top" hidden></div><div class="hud b-tip" hidden></div><div class="hud b-toast off"></div><div class="hud b-list" hidden></div>
      <div class="hud b-acts" hidden><button class="run" data-b="run">${Gb}<span>Sprint</span></button><button class="main" data-b="menu">${Hb}<span>Bauen</span></button></div>
      <div class="hud b-mode" hidden></div><div class="hud b-grab" hidden><button data-b="grab"></button></div><section class="b-build" hidden aria-label="Bauen"></section><section class="b-sheet" hidden></section>`,document.body.append(this.root);for(let e of[".b-build",".b-sheet"])for(let n of["touchmove","pointerdown","pointermove"])this.el(e).addEventListener(n,(i)=>i.stopPropagation(),{passive:!0});this.root.addEventListener("pointerdown",(e)=>{let n=e.target.closest("[data-b=run],[data-b=grab]");if(!n)return;if(e.preventDefault(),n.dataset.b==="run")t.send({c:"run"}),Cn(12);else if(n.dataset.c)t.send({c:n.dataset.c}),Cn(8),n.animate([{scale:.97},{scale:1}],90)}),this.root.addEventListener("click",(e)=>{let n=e.target.closest("[data-b]");if(!n)return;let i=n.dataset,s=Number(i.n);if(i.b==="run"||i.b==="grab")return;if(Le("triangle",640,700,.04,.04),i.b==="menu")this.menu();else if(i.b==="close"||i.b==="cancel")this.cancel();else if(i.b==="pick")this.key(s);else if(i.b==="goods")this.show(this.open==="goods"?"":"goods");else if(i.b==="up")t.send({c:"up",id:t.picked});else if(i.b==="all")t.send({c:"up",id:t.picked,all:1});else if(i.b==="sell")t.send({c:"sell",id:t.picked}),this.cancel();else if(i.b==="tech")t.send({c:"tech",n:s});else if(i.b==="trade")t.send({c:"trade",a:Number(i.a),b:s});else if(i.b==="gift")t.send({c:"gift",to:Number(i.a),g:s}),this.toast("Verschenkt",`an ${t.name(Number(i.a))}`)})}set(t,e){let n=this.el(t);if(this.html.get(n)===e)return!1;return this.html.set(n,e),n.innerHTML=e,!0}reset(){this.open="",this.show(""),this.tipText=""}hide(){for(let t of this.root.children)t.hidden=!t.classList.contains("b-toast");this.open=""}toast(t,e=""){let n=this.el(".b-toast");this.set(".b-toast",`<p>${le(t)}</p>${e?`<small>${le(e)}</small>`:""}`),n.classList.remove("off"),clearTimeout(this.gone),this.gone=window.setTimeout(()=>n.classList.add("off"),2300)}menu(){this.v.placing=-1,this.show(this.open==="build"?"":"build")}cancel(){this.v.placing=-1,this.v.picked=0,this.show("")}key(t){let e=this.list()[t];if(e===void 0||!this.open_(e))return;this.v.choose(e),this.show("")}placed(){let t=this.v.game.defs.builds[this.v.placing];if(!t.shot||t.most)this.cancel()}show(t){if(this.open=t,t!=="pick")this.v.picked=0;if(this.s)this.update(this.s)}list(){return this.v.game.defs.builds.flatMap((t,e)=>t.hidden?[]:[e])}mine(t){let e=this.v.game.defs.builds.findIndex((n)=>n.id===t);return Object.values(this.s.b).filter((n)=>n[0]===e&&n[5]===this.v.you&&n[7]).length}open_(t){let e=this.v.game.defs.builds[t];return(!e.need||this.mine(e.need)>0)&&(!e.most||Object.values(this.s.b).filter((n)=>n[0]===t&&n[5]===this.v.you).length<e.most)}update(t){this.s=t;let e=this.v,{you:n,game:i}=e,s=i.defs,r=n>=0&&!t.over,a=i.info(t,e),o=t.r[n],l=r?i.grab?.(t,e)??null:null;if(this.el(".b-top").hidden=t.over,t.over)this.el(".b-toast").classList.add("off");if(this.set(".b-top",(o?`<button class="chip" data-b="goods" aria-label="Vorräte: tauschen und verschenken">${o.map((p,x)=>`<span class="good">${_c[x]}${p}</span>`).join("")}</button>`:"")+`<div class="chip"><span><b>${le(a.title)}</b><small>${le(a.text)}</small></span></div>`+(o?`<div class="chip" aria-label="Herzen">${Vb(t.h[n][4])}</div>`:"")))this.inset=Math.max(0,this.el(".b-top").offsetHeight-42);this.el(".b-acts").hidden=!r||!!l||e.placing>=0||!!this.open;let c=n>=0?t.h[n][8]:0;if(this.set(".b-acts .run span",c?String(c):"Sprint"),this.el(".b-acts .run").classList.toggle("wait",c>0),this.el(".b-grab").hidden=!l,l){let p=this.el(".b-grab button");if(p.dataset.c=l.c,this.set(".b-grab button",`${le(l.text)}<i style="width:${Math.round(l.done*100)}%"></i>`),this.open||e.placing>=0)e.placing=-1,this.open=""}let h=r&&!l?i.tip(t,e):"";if(h!==this.tipText)this.tipText=h,this.tipUntil=performance.now()+14e3,this.set(".b-tip",h?`<p>${le(h)}</p>`:"");this.el(".b-tip").hidden=!h||performance.now()>this.tipUntil||!!this.open||e.placing>=0;let u=this.el(".b-list");if(u.hidden=n>=0,n<0)this.set(".b-list",t.h.map((p,x)=>`<div class="${p[5]?"out":""}"><span class="dot" style="background:${on[e.lobby.seats[x]?.color??7]}"></span><span>${le(e.name(x))}</span><small>${t.k[x][0]} erlegt</small></div>`).join(""));let d=this.el(".b-mode");if(d.hidden=!(r&&e.placing>=0&&!this.open),!d.hidden){let p=s.builds[e.placing],x=p.size===1&&!p.shot&&!p.lure;this.set(".b-mode",`<div><b>${le(p.name)}</b>${Da(Aa(p,0,this.factor(e.placing,0)),o)} ${x?"Felder antippen oder Linie ziehen":p.vein?"Goldader antippen":p.socket?"Ruine antippen":"Feld antippen"}</div><button data-b="cancel">Fertig</button>`)}this.build(r),this.sheet(r)}factor(t,e,n=-1,i=-1){let s=this.s.h[this.v.you];return this.v.game.cost?.(this.s,this.v,t,e,n<0?Math.floor(s[0]):n,i<0?Math.floor(s[1]):i)??1}build(t){let e=this.el(".b-build");if(e.hidden=!t||this.open!=="build",e.hidden)return;let n=this.s.r[this.v.you],i=`<header><h2>Was baust du?</h2><button data-b="close" aria-label="Schließen">×</button></header><div class="b-grid">${this.list().map((s,r)=>{let a=this.v.game.defs.builds[s],o=Aa(a,0,this.factor(s,0)),l=this.open_(s),c=l?"":a.need&&!this.mine(a.need)?"braucht Werkstatt":"schon gebaut";return`<button data-b="pick" data-n="${r}" data-k="${s}" class="${l&&Ys(n,o)?"":"no"}"${l?"":" disabled"} title="${le(a.text)}"><kbd>${r<10?(r+1)%10:""}</kbd>${le(a.name)}<span class="price">${c?`<small>${c}</small>`:Da(o,n)}</span></button>`}).join("")}</div>`;if(this.set(".b-build",i))for(let s of e.querySelectorAll("[data-k]"))s.querySelector("kbd").after(Hd(this.icons[Number(s.dataset.k)][0]))}sheet(t){let e=this.el(".b-sheet"),n=this.v,i=this.s,s=n.game.defs;if(e.hidden=!t||this.open!=="goods"&&!(this.open==="pick"&&n.picked),e.hidden)return;let r=i.r[n.you],a=n.game.lab(i,n),o=(S)=>`<header><h2>${S}</h2><button data-b="close" aria-label="Schließen">×</button></header>`,l=e.scrollTop,c=()=>`<ul>${s.goods.flatMap((S,w)=>s.goods.map((g,M)=>w===M?"":`<li><span>${Ta[0]} ${S} gegen ${Ta[1]} ${g}</span><button data-b="trade" data-a="${w}" data-n="${M}"${a&&r[w]>=Ta[0]?"":" disabled"}>Tauschen</button></li>`)).join("")}</ul>`;if(this.open==="goods"){let S=n.lobby.seats.map((w,g)=>g===n.you?"":`<li><span><b>${le(w.name)}</b>${i.r[g].map((M,A)=>`${M} ${s.goods[A]}`).join(", ")}</span>${s.goods.map((M,A)=>`<button data-b="gift" data-a="${g}" data-n="${A}" aria-label="${mc} ${s.goods[A]} schenken"${r[A]>0?"":" disabled"}>${_c[A].replace("<svg",'<svg width="20"')}</button>`).join("")}</li>`).join("");if(this.set(".b-sheet",`${o("Vorräte")}<p>${mc} verschenken: auf den Rohstoff tippen.</p><ul>${S}</ul><p style="margin-top:12px">${a?"Tauschen":"Tauschen geht, sobald du eine Werkstatt hast."}</p>${a?c():""}`))e.scrollTop=l;return}let h=i.b[n.picked];if(!h)return;let u=s.builds[h[0]],d=h[3],p=h[5]===n.you,x=u.cost[d+1]?Aa(u,d+1,this.factor(h[0],d+1,h[1],h[2])):null,_=p?Object.values(i.b).filter((S)=>S[0]===h[0]&&S[5]===n.you&&S[3]<=d).length:0,m=(S,w,g="")=>{let M=w(d),A=x?w(d+1):void 0;return M===void 0?"":`<span>${S} ${zd(M)}${g}${A!==void 0&&A!==M?` <i>→ ${zd(A)}${g}</i>`:""}</span>`},f=m("Haltbarkeit",(S)=>u.hp[S])+m("Schaden",(S)=>u.shot?.[S].dmg)+m("Reichweite",(S)=>u.shot?.[S].range)+m("Gift je Sekunde",(S)=>u.shot?.[S].burn?.[0])+m("Bremst um",(S)=>{let w=u.shot?.[S].slow?.[0];return w===void 0?void 0:Math.round((1-w)*100)}," %")+m("Gold je Sekunde",(S)=>u.make?.[S][0])+m(`${s.goods[u.take?.good??1]} je Sekunde`,(S)=>u.take?.rate[S])+m("Flickt je Sekunde",(S)=>u.mend?u.mend.share[S]*100:void 0," %")+m("Stacheln",(S)=>u.thorns?.[S]),v=p&&a&&(u.id==="shop"||n.game.note?.(i,n,n.picked)==="lab")?`${n.game.study?.(i,n)?`<p style="margin-top:12px">${le(n.game.study(i,n))}</p>`:""}<ul>${s.techs.map((S,w)=>{let g=i.tech[n.you][w],M=S.cost[g];return`<li><span><b>${le(S.name)} ${g}/${S.cost.length}</b>${le(S.text)}</span>${M?`<button data-b="tech" data-n="${w}"${Ys(r,M)?"":" disabled"}>${Da(M,r)}</button>`:"<small>fertig</small>"}</li>`}).join("")}</ul><p style="margin-top:12px">Tauschen</p>${c()}`:"",b=n.game.note?.(i,n,n.picked)??"",y=`${o(`${le(u.name)}${u.hp.length>1?` <small>Stufe ${d+1} von ${u.hp.length}</small>`:""}`)}<p>${le(u.text)}${b&&b!=="lab"?` ${le(b)}.`:""}${h[8]?" Die Ader ist fast leer und bringt nur noch ein Drittel.":""}${p?"":` Gehört ${le(n.name(h[5]))}.`}</p>${u.hp.length>1?`<div class="steps">${u.hp.map((S,w)=>`<figure data-l="${w}"${w===d?' class="on"':w<d?' class="done"':""}><figcaption>${w+1}</figcaption></figure>`).join("")}</div>`:""}<div class="stats">${f}</div>${p?`<div class="row">${x?`<button class="yes" data-b="up"${h[6]<100||!Ys(r,x)?" disabled":""}>${h[6]<100?`Im Bau, ${h[6]} %`:`Ausbauen ${Da(x,r)}`}</button>${_>1?`<button data-b="all"${Ys(r,x)?"":" disabled"}>Alle ${_} ausbauen</button>`:""}`:u.hp.length>1?"<button disabled>Höchste Stufe</button>":""}${u.socket?"":'<button data-b="sell">Abreißen</button>'}</div>`:""}${v}`;if(this.set(".b-sheet",y)){for(let S of e.querySelectorAll(".steps [data-l]"))S.prepend(Hd(this.icons[h[0]][Number(S.dataset.l)]));e.scrollTop=l}}}var Hd=(t)=>{let e=document.createElement("canvas");return e.width=t.width,e.height=t.height,e.getContext("2d").drawImage(t,0,0),e},Vb=(t)=>Array.from({length:$s},(e,n)=>`<svg viewBox="0 0 24 24" width="19" aria-hidden="true"><path d="M12 21 3.5 12.4a5.4 5.4 0 0 1 8.5-6.5 5.4 5.4 0 0 1 8.5 6.5z" fill="${t>=n+.95?"#ff5470":t>n+.3?"#b0505f":"#0006"}" stroke="#0007" stroke-width="1.5"/></svg>`).join("");var vc=new Lt("#ffffff");class Mc{game;stage;land;lobby;s;watch=new URLSearchParams(location.search).get("watch")==="1";style="";ready=!1;bodies=new Map;towers=new Map;floats=[];bolts=[];taken=new Int32Array(0);placing=-1;picked=0;ghost=null;painted=new Set;look={x:0,y:0};zoom=1;size={w:1,h:1,lift:0};fingers=new Map;pinch=0;seen=0;mini=null;miniAt={x:0,y:0,s:0};director={i:0,mob:"",until:0};colors=[];panel;marks=[];me=null;constructor(t){this.game=t;let e=document.createElement("style");e.textContent=Ud,document.head.append(e),window.burg=this}get you(){return this.lobby.you}send(t){window.kit.send({t:"in",...t})}name(t){return this.lobby.seats[t]?.name??"?"}start(t,e){this.lobby=e,this.seen=0,this.land={...t,tiles:pc(t.tiles),zone:pc(t.zone)},this.taken=new Int32Array(t.w*t.h),this.bodies.clear(),this.towers.clear(),this.floats.length=this.bolts.length=this.marks.length=0,this.placing=-1,this.picked=0,this.me=null;let n=e.settings.map??"";if(!this.stage||this.style!==n){if(this.stage)this.stage.canvas.remove(),this.stage.gl.dispose(),this.stage.gl.forceContextLoss();this.style=n,this.stage=new bc(this.game.theme(n),this.watch||innerWidth>1e3),document.querySelector("#view").before(this.stage.canvas);let i=this.stage,{builds:s,mobs:r}=this.game.defs;for(let[a,o]of Object.entries({...Bd(),...this.game.more}))i.model(a,o);i.model("hero",()=>Od(this.game.hat)),r.forEach((a,o)=>i.model("m"+o,this.game.mobs[a.id])),s.forEach((a,o)=>{a.hp.forEach((l,c)=>i.model(`b${o}-${c}`,()=>this.game.build(a.id,c),"rise")),i.model("g"+o,()=>this.game.build(a.id,0),"clear")}),this.panel??=new yc(this),this.panel.icons=s.map((a,o)=>a.hp.map((l,c)=>i.portrait(`b${o}-${c}`,128,1.3,"#ffb52e")))}if(this.stage.build(this.land),this.drawMini(),this.colors=e.seats.map((i)=>new Lt(on[i.color])),this.stage.eye.x=t.w/2,this.stage.eye.y=t.h/2,!this.ready)this.ready=!0,this.listen();this.panel.reset()}snap(t,e){if(this.lobby=e,this.s=t,e.seats.length!==this.colors.length||this.seen===0)this.colors=e.seats.map((n)=>new Lt(on[n.color]));for(let n in t.gone)if(this.land.tiles[Number(n)]>=4)this.stage.clear(Number(n),this.seen===0);this.seen++,this.taken.fill(0);for(let n in t.b){let i=t.b[n],s=this.game.defs.builds[i[0]];for(let r=0;r<s.size*s.size;r++)this.taken[(i[2]+Math.floor(r/s.size))*this.land.w+i[1]+r%s.size]=Number(n)}if(this.picked&&!t.b[this.picked])this.picked=0;for(let n of t.ev)this.happen(n,t);this.panel.update(t)}near(t,e){let n=Math.hypot(t-this.stage.eye.x,e-this.stage.eye.y);return n>22?0:1/(1+(n/7)**2)}play(t,e,...n){let i=this.near(t,e);if(i>.06)Le(n[0],n[1],n[2],n[3],n[4]*i)}float(t,e,n,i,s=1.2){if(this.floats.length<40)this.floats.push({x:t,y:e,z:s,text:n,color:i,t:0})}happen(t,e){let[n,i,s,r,a,o]=t,l=this.stage,c=this.game.defs;if(n==="shot"){let h=e.b[i];if(!h)return;let u=c.builds[h[0]],d=h[1]+u.size/2,p=h[2]+u.size/2,x=this.tower(String(i)),_=this.game.fly[u.id],m=l.height(d,p)+(u.size>1?1.3:1.25+h[3]*.1);if(x.aim=Math.atan2(r-p,s-d),x.kick=1,!_){this.bolts.push({a:[d,m+.15,p],b:[s,l.height(s,r)+.5,r],t:0,seed:this.seen}),this.play(d,p,"sawtooth",1900,240,.16,.06);return}let[f,v,b]=_,y=(u.shot?.[h[3]].splash??0)>0,S=[s,.4,r];if(l.flights.push({kind:f,x0:d,y0:m,z0:p,arc:v*Math.min(1,Math.hypot(s-d,r-p)/5),t:0,time:Math.max(60,a),size:b,to:()=>{let w=this.bodies.get("m"+o);if(w)S[0]=w.x,S[2]=w.y,S[1]=l.height(w.x,w.y)+.45;return S},end:(w,g,M)=>{let A=f==="frost"?["#c8f2ff","#7fd4ff","#ffffff"]:f==="poison"?["#8be04a","#c9ff8a"]:f==="mud"?["#6b4a2b","#8a6238"]:y?["#8b8379","#c9bda8","#ffb54a"]:["#d8cbb2"];if(l.burst(w,g,M,y?12:3,y?3.2:1.6,A,y?.14:.07,.5),y)this.play(w,M,"noise",700,90,.28,.16)}}),u.size>1||v>1)this.play(d,p,"noise",420,120,.16,.1);else this.play(d,p,"triangle",520,210,.07,.05)}else if(n==="arc")this.bolts.push({a:[i,l.height(i,s)+.5,s],b:[r,l.height(r,a)+.5,a],t:0,seed:this.seen+i});else if(n==="die"){let h=c.mobs[r],u=h.size;if(l.burst(i,.4,s,Math.round(6+u*12),2+u*1.6,["#e8dcc4","#b9a888","#8a7a66"],.1+u*.09,.7),a===this.you)this.float(i,s,`+${h.gold}`,"#ffd75a");if(this.play(i,s,"sawtooth",190-u*60,50,.25+u*.2,.11),u>1)l.shake=Math.min(1.2,l.shake+.7*this.near(i,s))}else if(n==="ram"){let h=this.towers.get(String(r));if(h)h.hit=1;l.burst(i,.5,s,3,1.8,["#a98a5c","#8a8276","#d8c9a4"],.1,.5),this.play(i,s,"noise",320,70,.14,.16)}else if(n==="raze"){if(l.burst(i,.6,s,22,3.6,["#a98a5c","#8a8276","#6b5236","#d8c9a4"],.2,1),this.play(i,s,"noise",600,45,.7,.3),l.shake=Math.min(1,l.shake+.4*this.near(i,s)),a===this.you)Cn(60),this.float(i,s,`${c.builds[r].name} zerstört`,"#ff8f7a")}else if(n==="put")this.play(i,s,"noise",900,300,.09,.1),this.play(i,s,"square",170,120,.06,.05);else if(n==="up")l.burst(i,.9,s,10,2.2,["#ffe08a","#ffffff"],.08,.7,3),this.play(i,s,"triangle",440,880,.18,.09);else if(n==="fall"){let h=this.land.w;this.play(i%h+.5,Math.floor(i/h)+.5,"noise",500,60,.35,.1)}else if(n==="no"&&i===this.you)this.float(s+.5,r+.5,"geht hier nicht","#ff8f7a",.6),Le("square",150,110,.1,.05);else if(n==="gift"&&s===this.you)this.panel.toast(`${a} ${c.goods[r]}`,`Geschenk von ${this.name(i)}`),Le("triangle",600,1200,.2,.1);else if(n==="tech"&&i===this.you)Le("triangle",520,1040,.25,.1),this.panel.toast(c.techs[s].name,"erforscht");else this.game.event(t,e,this)}tower(t){let e=this.towers.get(t);if(!e)this.towers.set(t,e={aim:.6,kick:0,hit:0,hp:100});return e}draw(t,e,n,i,s,r){if(!this.stage)return;let a=this.stage,o=innerWidth,l=innerHeight,c=l>o&&this.you>=0,h=c?l-e.h:0,u=this.game.defs;this.size={w:o,h:l,lift:h*.62},a.begin(),i.h.forEach((x,_)=>{let m=n.h[_]??x,f=Math.hypot(x[0]-m[0],x[1]-m[1])>3,v=f?x[0]:Ci(m[0],x[0],s),b=f?x[1]:Ci(m[1],x[1],s),y=this.body("h"+_,v,b,x[4],r,7.5),S=x[3];if(_===this.you)this.me={x:v,y:b};let w=this.standing(v,b),g=S>1?1-Di()*(S===4?2.4:1.8)%1:0;if(S>1&&g<.12&&y.act<=0){y.act=.3;let A=v+Math.cos(x[2])*.7,I=b+Math.sin(x[2])*.7;a.burst(A,w+.5,I,2,1.3,S===2?["#c99a5c","#7da044"]:S===3?["#ffd75a","#a39a8c"]:["#ffe9a8","#d8c9a4"],.07,.4),this.play(v,b,S===2?"noise":"triangle",S===2?800:900,S===2?200:500,.06,.07)}if(y.act-=r,!(x[6]&&!x[5]&&Math.sin(Di()*22)>.2))a.at("hero").add(v,w,b,-hc(m[2],x[2],s),1,this.colors[_]??vc,y.phase,y.walk,g,y.hit,1,x[5]&&this.game.lies?1.35:0);if(x[7]&&Math.random()<r*30)a.burst(v,.1,b,1,.8,["#e0cfa8"],.12,.4,1)});let d=new Set;for(let x in i.m){let _=i.m[x],m=n.m[x]??_,f=Ci(m[1],_[1],s),v=Ci(m[2],_[2],s),b=u.mobs[_[0]],y=this.body("m"+x,f,v,_[4],r,4.6/Math.sqrt(b.size+.2));if(d.add("m"+x),_[5]&16&&y.act<=0)y.act=1;if(y.act>0)y.act=Math.max(0,y.act-r*2.6);let S=_[5]&1?this.game.muddy?3:1.2:_[5]&2?2.2:Math.min(1,y.hit),w=a.height(f,v)+(b.fly?1.25+Math.sin(Di()*2.5+Number(x))*.12:0);if(a.at("m"+_[0]).add(f,w,v,-hc(m[3],_[3],s),1,vc,y.phase,y.walk,y.act,S,1,_[5]&4?Math.sin(Di()*30)*.05:0),_[5]&8){if(Math.random()<.6)a.burst(f-Math.cos(_[3]),.15,v-Math.sin(_[3]),1,1.2,["#d8c29a","#b89c6e"],.25,.5,1)}else if(b.size>.8&&y.walk>.5&&Math.sin(y.phase)>.97){let g=this.near(f,v);if(b.size>1)a.shake=Math.max(a.shake,.3*g);this.play(f,v,"sine",62,34,.14,.2)}}for(let x of this.bodies.keys())if(x[0]==="m"&&!d.has(x))this.bodies.delete(x);for(let x in i.b){let _=i.b[x],m=u.builds[_[0]],[f,v]=m.id==="wall"?this.joint(_[1],_[2]):[void 0,0],b=`b${_[0]}-${_[3]}${f===void 0?"":"-"+f}`,y=_[1]+m.size/2,S=_[2]+m.size/2,w=this.tower(x);if(!a.has(b))a.model(b,()=>this.game.build(m.id,_[3],f),"rise");w.kick=Math.max(0,w.kick-r*5),w.hit=Math.max(0,w.hit-r*5);let g=m.size>1&&!m.shot?-1.5708:v*-1.5708;a.at(b).add(y,a.height(y,S),S,g,1,this.colors[_[5]]??vc,_[7]?1:_[6]/100,w.aim,w.kick,w.hit*.7)}for(let x of this.towers.keys())if(!i.b[x])this.towers.delete(x);let p=i.q[this.you];if(p)for(let x=1;x<p.length;x+=3)this.phantom(p[x],p[x+1],p[x+2],"#9fd0ff");if(this.placing>=0&&this.ghost)this.phantom(this.placing,...this.ghost,this.allowed(this.placing,...this.ghost)?"#8dff8a":"#ff6a5a");this.game.props?.(i,this,r),this.camera(i,r),a.render(o,l,r,this.size.lift),this.overlay(t,i,r)}joint(t,e){let{w:n,h:i,tiles:s}=this.land,r=(h,u)=>{if(h<0||u<0||h>=n||u>=i)return 2;let d=this.taken[u*n+h],p=d?this.game.defs.builds[this.s.b[d]?.[0]]:null;return p?p.id==="wall"?2:p.size===1?1:0:s[u*n+h]===8||s[u*n+h]===5?2:0},a=r(t+1,e),o=r(t,e+1),l=r(t-1,e),c=r(t,e-1);return wa(a+Math.min(l,1)>1&&a>0,o+Math.min(c,1)>1&&o>0,l+Math.min(a,1)>1&&l>0,c+Math.min(o,1)>1&&c>0)}phantom(t,e,n,i){let s=this.game.defs.builds[t].size/2,r=this.game.defs.builds[t].id==="wall";this.stage.at("g"+t).add(e+s,this.stage.height(e+s,n+s)+.02,n+s,s>.5&&!this.game.defs.builds[t].shot?-1.5708:r?this.joint(e,n)[1]*-1.5708:0,1,new Lt(i),1,.6,0,0)}standing(t,e){let n=this.taken[Math.floor(e)*this.land.w+Math.floor(t)],i=n?this.s.b[n]:null,s=Math.min(1,Math.min(t%1,1-t%1,e%1,1-e%1)*4);return this.stage.height(t,e)+(i?(this.game.defs.builds[i[0]].size>1?.5:.95)*s:0)}body(t,e,n,i,s,r){let a=this.bodies.get(t);if(!a)this.bodies.set(t,a={x:e,y:n,phase:Math.random()*6,walk:0,hit:0,act:0,hp:i});let o=Math.min(.5,Math.hypot(e-a.x,n-a.y)),l=o/Math.max(s,.001);return a.phase+=o*r,a.walk+=(Math.min(1,l/1.2)-a.walk)*Math.min(1,s*10),a.x=e,a.y=n,a.hit=i<a.hp?1:Math.max(0,a.hit-s*7),a.hp=i,a}keep(t,e,n){let i=Math.min(e/2,Math.max(0,n));return Math.max(i,Math.min(e-i,t))}camera(t,e){let n=this.stage.eye,i=(d)=>1-Math.exp(-e*d);if(this.you>=0&&this.me){let d=n.span*this.size.w/Math.min(this.size.w,this.size.h-this.size.lift)/2,[p,x]=[this.keep(this.me.x+this.look.x,this.land.w,d-5),this.keep(this.me.y+this.look.y,this.land.h,n.span*.5-4)],_=Math.hypot(p-n.x,x-n.y)>14,m=_?1:i(this.fingers.size?30:9);n.x+=(p-n.x)*m,n.y+=(x-n.y)*m,n.span+=(12.5*this.zoom-n.span)*i(12),n.pitch=.98;return}let s=this.director,r=this.game.defs.mobs;if(s.until-=e,s.until<=0||s.mob&&!t.m[s.mob]&&s.until>1.5){let d=1.5,p=s.mob;s.mob="";for(let x in t.m){let _=t.m[x],m=_[5]&16?1.5:0;for(let f in t.m){let v=t.m[f];if(Math.abs(v[1]-_[1])<6&&Math.abs(v[2]-_[2])<6)m+=r[v[0]].size}if(m<1)continue;for(let f in t.b){let v=t.b[f];if(Math.abs(v[1]-_[1])<4&&Math.abs(v[2]-_[2])<4){m+=2;break}}for(let f of t.h)if(!f[5]&&Math.hypot(f[0]-_[1],f[1]-_[2])<6)m+=2;if(x===p)m+=1;if(m>d)d=m,s.mob=x}if(!s.mob){s.i=(s.i+1)%t.h.length;for(let x=0;x<t.h.length&&t.h[s.i][5];x++)s.i=(s.i+1)%t.h.length}s.until=s.mob?6:9}let a=t.m[s.mob],o=[...t.h[s.i]??[]];if(!a&&!o.length)return;if(!a){let d=0,p=0,x=0;for(let _ in t.b){let m=t.b[_];if(m[5]===s.i)d++,p+=m[1],x+=m[2]}if(d>2)o[0]=p/d+.5,o[1]=x/d+.5}let l=n.span*this.size.w/this.size.h/2,c=this.keep(a?a[1]:o[0],this.land.w,l-5),h=this.keep(a?a[2]:o[1],this.land.h,n.span*.5-4);if(Math.hypot(c-n.x,h-n.y)>16)n.x=c,n.y=h;n.x+=(c-n.x)*i(1.6),n.y+=(h-n.y)*i(1.6),n.span+=(17-n.span)*i(2),n.pitch=.94}at(t,e,n){return this.stage.screen(t,e,n+this.stage.height(t,e),this.size.w,this.size.h)}ring(t,e,n,i,s,r="",a=2,o=[]){t.beginPath();for(let l=0;l<=44;l++){let c=l/44*6.2832,h=this.at(e+Math.cos(c)*i,n+Math.sin(c)*i,.04);l?t.lineTo(h.x,h.y):t.moveTo(h.x,h.y)}if(t.setLineDash(o),r)t.fillStyle=r,t.fill();t.lineWidth=a,t.strokeStyle=s,t.stroke(),t.setLineDash([])}guide(t,e,n,i,s,r=1.4){let a=this.at(e,n,r),{w:o,h:l,lift:c}=this.size,u=l-c-20,p=Math.max(13,Math.min(18,o/30));if(a.on&&a.x>26&&a.x<o-26&&a.y>96&&a.y<u){as(t,i,a.x,a.y-8+Math.sin(Di()*4)*3,p,s),t.fillStyle=s,t.beginPath(),t.moveTo(a.x-6,a.y+5),t.lineTo(a.x+6,a.y+5),t.lineTo(a.x,a.y+13),t.fill();return}if(!this.me)return;let x=Math.atan2(n-this.me.y,e-this.me.x),_=o/2,m=(96+u)/2,f=Math.min((o/2-26-14)/Math.max(.01,Math.abs(Math.cos(x))),((u-96)/2-14)/Math.max(.01,Math.abs(Math.sin(x)))),v=_+Math.cos(x)*f,b=m+Math.sin(x)*f;t.save(),t.translate(v,b),t.rotate(x),t.fillStyle=s,t.strokeStyle="rgba(0,0,0,.6)",t.lineWidth=3,t.beginPath(),t.moveTo(15,0),t.lineTo(-7,-11),t.lineTo(-2,0),t.lineTo(-7,11),t.closePath(),t.stroke(),t.fill(),t.restore();let y=t.measureText(i).width/2+8;as(t,i,Math.max(y,Math.min(o-y,v-Math.cos(x)*30)),b-Math.sin(x)*26+(Math.abs(Math.sin(x))<.5?20:0),p*.85,s)}bar(t,e,n,i,s,r,a=5){t.fillStyle="rgba(10,8,6,.72)",t.beginPath(),t.roundRect(e-i/2-1,n-1,i+2,a+2,3),t.fill(),t.fillStyle=r,t.beginPath(),t.roundRect(e-i/2,n,Math.max(2,i*s),a,2),t.fill()}overlay(t,e,n){let i=this.game.defs,s=Math.max(.7,Math.min(1.5,this.size.w/(this.stage.eye.span*30)));if(this.picked&&e.b[this.picked]){let r=e.b[this.picked],a=i.builds[r[0]],o=r[1]+a.size/2,l=r[2]+a.size/2,c=a.shot?.[r[3]],h=c?.range??a.take?.reach??a.mend?.reach??a.lure;if(this.ring(t,o,l,a.size*.72,"#ffffff","",3),h)this.ring(t,o,l,h,"rgba(255,255,255,.75)","rgba(255,255,255,.07)",2,[8,7])}if(this.placing>=0){let r=i.builds[this.placing],a=r.shot?.[0].range??r.take?.reach??r.mend?.reach??r.lure;if(this.grid(t,r.size),this.ghost&&a)this.ring(t,this.ghost[0]+r.size/2,this.ghost[1]+r.size/2,a,"rgba(255,255,255,.8)","rgba(255,255,255,.08)",2,[8,7]);if(r.vein||r.socket){for(let[o,l]of r.vein?this.land.veins:this.land.sockets)if(!this.taken[l*this.land.w+o])this.ring(t,o+1,l+1,1.25+Math.sin(Di()*5)*.1,"#ffd75a","rgba(255,215,90,.18)",3)}}this.game.overlay?.(e,this,t);for(let r=this.marks.length-1;r>=0;r--){let a=this.marks[r];if(a.t+=n*2.4,a.t>1){this.marks.splice(r,1);continue}this.ring(t,a.x,a.y,.5*(1-a.t)+.08,`rgba(160,255,140,${1-a.t})`,"",3)}for(let r in e.b){let a=e.b[r],o=i.builds[a[0]];if(a[4]>=99&&a[6]>=100)continue;let l=this.at(a[1]+o.size/2,a[2]+o.size/2,o.size>1?1.9:1.5);if(!l.on)continue;let c=(o.size>1?44:28)*s;if(a[4]<99)this.bar(t,l.x,l.y,c,a[4]/100,a[4]>55?"#8fd65c":a[4]>25?"#ffc640":"#ff5a3c");if(a[6]<100)this.bar(t,l.x,l.y-8,c,a[6]/100,"#7fc8ff",4)}for(let r in e.m){let a=e.m[r],o=this.bodies.get("m"+r),l=i.mobs[a[0]];if(!o||a[4]>=100&&!l.boss)continue;let c=this.at(o.x,o.y,(l.fly?1.6:.5)+l.size*1.35);if(!c.on)continue;if(this.bar(t,c.x,c.y,(20+l.size*42)*s,a[4]/100,l.boss?"#ff7a2a":"#ff5a3c",l.size>.8?6:4),l.boss)as(t,l.name,c.x,c.y-14,17*s,"#ffb068","var(--title), system-ui")}e.h.forEach((r,a)=>{let o=this.bodies.get("h"+a);if(!o)return;let l=this.at(o.x,o.y,1.45+this.standing(o.x,o.y)-this.stage.height(o.x,o.y));if(!l.on)return;if(as(t,this.name(a),l.x,l.y,Math.max(11,13.5*s),rs(on[this.lobby.seats[a]?.color??7],.25)),!r[5]&&r[4]<$s)this.bar(t,l.x,l.y+10,34*s,r[4]/$s,"#ff6b8a")});for(let r=this.bolts.length-1;r>=0;r--){let a=this.bolts[r];if(a.t+=n*5,a.t>=1){this.bolts.splice(r,1);continue}let o=this.stage.screen(a.a[0],a.a[2],a.a[1],this.size.w,this.size.h),l=this.stage.screen(a.b[0],a.b[2],a.b[1],this.size.w,this.size.h),c=7,h=Math.hypot(l.x-o.x,l.y-o.y)*.1;for(let[u,d]of[[7*s,`rgba(120,170,255,${.35*(1-a.t)})`],[2.4*s,`rgba(235,245,255,${1-a.t})`]]){t.beginPath(),t.moveTo(o.x,o.y);for(let p=1;p<c;p++)t.lineTo(Ci(o.x,l.x,p/c)+Math.sin(a.seed*7+p*12.9+Math.floor(a.t*4)*3)*h,Ci(o.y,l.y,p/c)+Math.cos(a.seed*5+p*7.7+Math.floor(a.t*4)*5)*h);t.lineTo(l.x,l.y),t.lineWidth=u,t.strokeStyle=d,t.lineJoin="round",t.stroke()}}for(let r=this.floats.length-1;r>=0;r--){let a=this.floats[r];if(a.t+=n*.9,a.t>=1){this.floats.splice(r,1);continue}let o=this.at(a.x,a.y,a.z+a.t*.9);t.globalAlpha=Math.min(1,(1-a.t)*2),as(t,a.text,o.x,o.y,Math.max(13,16*s),a.color),t.globalAlpha=1}if(!e.over)this.minimap(t,e)}grid(t,e){let n=this.ghost?{x:this.ghost[0]+e/2,y:this.ghost[1]+e/2}:this.me;if(!n)return;let i=4,s=Math.floor(n.x),r=Math.floor(n.y);t.lineWidth=1;for(let a=r-i;a<=r+i;a++)for(let o=s-i;o<=s+i;o++){let l=a*this.land.w+o,c=Math.hypot(o+.5-n.x,a+.5-n.y);if(c>i+.3||this.land.tiles[l]===void 0||this.land.tiles[l]>=4||this.land.tiles[l]===1||this.taken[l])continue;let h=[[o,a],[o+1,a],[o+1,a+1],[o,a+1]].map(([u,d])=>this.at(u,d,.03));t.strokeStyle=`rgba(255,255,255,${.42*(1-c/(i+1))})`,t.beginPath(),h.forEach((u,d)=>d?t.lineTo(u.x,u.y):t.moveTo(u.x,u.y)),t.closePath(),t.stroke()}}drawMini(){this.mini=Sc(this.land,this.game.map)}minimap(t,e){let n=this.you<0,i=n?Math.min(330,this.size.h*.36):Math.max(84,Math.min(124,this.size.w*.24)),s=n?18:10,r=n?this.size.h-i-18:56+this.panel.inset,a=i/this.land.w;this.miniAt={x:s,y:r,s:i},t.save(),t.beginPath(),t.roundRect(s,r,i,i,10),t.globalAlpha=.93,t.fillStyle="#000",t.fill(),t.clip(),t.imageSmoothingEnabled=!1,t.drawImage(this.mini,s,r,i,i),t.globalAlpha=1;for(let o in e.b){let l=e.b[o],c=this.game.defs.builds[l[0]].size;t.fillStyle=on[this.lobby.seats[l[5]]?.color??7],t.fillRect(s+l[1]*a,r+l[2]*a,Math.max(1.6,c*a),Math.max(1.6,c*a))}if(Math.sin(Di()*7)>-.3)for(let o of this.game.marks?.(e,this)??[])t.strokeStyle=o.c,t.lineWidth=n?4:2.5,t.beginPath(),t.arc(s+o.x*a,r+o.y*a,n?11:6,0,7),t.stroke();for(let o in e.m){let l=e.m[o],c=1.1+this.game.defs.mobs[l[0]].size*1.7*(n?1.5:1);t.fillStyle="#ff2a1e",t.beginPath(),t.arc(s+l[1]*a,r+l[2]*a,c,0,7),t.fill()}e.h.forEach((o,l)=>{t.fillStyle=on[this.lobby.seats[l]?.color??7],t.strokeStyle=l===this.you?"#fff":"#000",t.lineWidth=1.5,t.beginPath(),t.arc(s+o[0]*a,r+o[1]*a,l===this.you?4:n?5:3,0,7),t.fill(),t.stroke()}),t.restore(),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=1.5,t.beginPath(),t.roundRect(s,r,i,i,10),t.stroke()}allowed(t,e,n){let i=this.game.defs.builds[t];return Dd(this.land,(s)=>this.taken[s]>0,i,e,n)&&(this.game.may?.(this.s,this,t,e,n)??!0)}spot(t,e){return this.stage.pick(t,e,this.size.w,this.size.h)}aim(t,e){let[n,i]=this.spot(t,e),s=this.game.defs.builds[this.placing],r=Nd(this.land,s,Math.floor(n-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)),Math.floor(i-(s.vein||s.socket?0:(s.size-1)*.5)+(s.size>1&&!s.vein&&!s.socket?.5:0)));this.ghost=r}place(){if(this.placing<0||!this.ghost)return;let[t,e]=this.ghost,n=e*this.land.w+t;if(this.painted.has(n))return;if(!this.allowed(this.placing,t,e)){if(!this.painted.size)this.float(t+.5,e+.5,"geht hier nicht","#ff8f7a",.6),Le("square",150,110,.1,.05);return}this.painted.add(n),this.send({c:"build",k:this.placing,x:t,y:e}),Cn(10)}choose(t){this.placing=t,this.picked=0,this.ghost=null,this.painted.clear(),this.look.x=this.look.y=0}lines(){let t=this.game.defs.builds[this.placing];return t.size===1&&!t.shot&&!t.lure}listen(){let t=document.querySelector("#view"),e=this.fingers;t.addEventListener("pointerdown",(i)=>{if(!this.lobby.running||this.you<0||i.button>0){if(i.button===2)this.panel.cancel();return}try{t.setPointerCapture(i.pointerId)}catch{}if(e.set(i.pointerId,{x:i.clientX,y:i.clientY,x0:i.clientX,y0:i.clientY,moved:!1}),this.pinch=0,e.size===1&&this.placing>=0){if(this.painted.clear(),this.aim(i.clientX,i.clientY),this.lines())this.place()}}),t.addEventListener("pointermove",(i)=>{let s=e.get(i.pointerId);if(!s){if(i.pointerType==="mouse"&&this.placing>=0)this.aim(i.clientX,i.clientY);return}let r=i.clientX-s.x,a=i.clientY-s.y;if(s.x=i.clientX,s.y=i.clientY,Math.hypot(s.x-s.x0,s.y-s.y0)>10)s.moved=!0;if(e.size===2){let[o,l]=[...e.values()],c=Math.hypot(o.x-l.x,o.y-l.y);if(this.pinch)this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(this.pinch/c)));this.pinch=c;return}if(this.placing>=0){if(this.aim(s.x,s.y),this.lines())this.place();return}if(s.moved){let o=this.stage.eye.span*1.15/Math.min(this.size.w,this.size.h-this.size.lift);this.look.x=Math.max(-16,Math.min(16,this.look.x-r*o)),this.look.y=Math.max(-16,Math.min(16,this.look.y-a*o*1.2))}});let n=(i,s)=>{let r=e.get(i.pointerId);e.delete(i.pointerId);let a=this.pinch>0;if(!r||a){if(!e.size)this.pinch=0;return}if(this.placing>=0){if(s&&!this.lines()){this.painted.clear();let o=this.painted.size;if(this.place(),this.painted.size>o)this.panel.placed()}if(i.pointerType!=="mouse")this.ghost=null;return}if(s&&!r.moved)this.tap(r.x,r.y)};t.addEventListener("pointerup",(i)=>n(i,!0)),t.addEventListener("pointercancel",(i)=>n(i,!1)),t.addEventListener("wheel",(i)=>{this.zoom=Math.max(.65,Math.min(2.1,this.zoom*(i.deltaY>0?1.12:.89)))},{passive:!0}),window.addEventListener("keydown",(i)=>{if(!this.lobby?.running||this.you<0||i.repeat||document.activeElement instanceof HTMLInputElement)return;if(i.code==="Escape")this.panel.cancel();else if(/^Digit\d$/.test(i.code))this.panel.key((Number(i.code[5])+9)%10);else if(i.code==="KeyB")this.panel.menu();else if(i.code==="KeyU"&&this.picked)this.send({c:"up",id:this.picked})})}tap(t,e){let n=this.miniAt;if(t>n.x&&t<n.x+n.s&&e>n.y&&e<n.y+n.s){let a=this.land.w/n.s;this.go((t-n.x)*a,(e-n.y)*a);return}let[i,s]=this.spot(t,e),r=this.taken[Math.floor(s)*this.land.w+Math.floor(i)];if(!r){let[,a]=this.spot(t,e+this.size.w/this.stage.eye.span*.55);r=this.taken[Math.floor(a)*this.land.w+Math.floor(i)]}if(r){this.picked=this.picked===r?0:r,this.panel.show(this.picked?"pick":""),Le("triangle",700,760,.05,.05);return}if(this.picked){this.picked=0,this.panel.show("");return}this.go(i,s)}go(t,e){if(this.s.h[this.you]?.[5])return;this.send({c:"go",x:t,y:e}),this.marks.push({x:Math.floor(t)+.5,y:Math.floor(e)+.5,t:0}),this.look.x=this.look.y=0}input(t){if(t.aEdge)this.panel.menu();if(t.bEdge)this.send({c:"run"});if(Math.hypot(t.x,t.y)>.15)this.look.x*=.8,this.look.y*=.8;return{x:Math.round(t.x*20)/20,y:Math.round(t.y*20)/20}}result(t,e){return this.lobby=e,this.s=t,this.panel.hide(),this.game.result(t,this)}zone(t,e){return this.land.zone[Math.floor(e)*this.land.w+Math.floor(t)]??0}}var Di=()=>performance.now()/1e3;function Sc(t,e,n="#3b8fa3"){let{w:i,h:s,tiles:r,zone:a,veins:o}=t,l=document.createElement("canvas"),c=l.getContext("2d");l.width=i*2,l.height=s*2;for(let h=0;h<i*s;h++){let u=r[h],d=e[a[h]%e.length];c.fillStyle=u===4?n:u===5?rs(d,-.5):u===6?rs(d,-.3):u===8||u===10?"#3b3a3d":u===1?rs(d,-.4):u===3?rs(d,.25):d,c.fillRect(h%i*2,Math.floor(h/i)*2,2,2)}c.fillStyle="#ffd75a";for(let[h,u]of o)c.fillRect(h*2,u*2,4,4);return l}var os=[{id:"turm",name:"Wachturm",perk:"Türme schießen 25 % weiter"},{id:"tempel",name:"Tempel",perk:"Magie-Türme machen 40 % mehr Schaden"},{id:"schmiede",name:"Schmiede",perk:"Bauen und Ausbauen 20 % billiger"},{id:"bergwerk",name:"Bergwerk",perk:"Zwei Adern, Goldminen bringen 50 % mehr"},{id:"kloster",name:"Kloster",perk:"Gebäude flicken sich von selbst"},{id:"wasser",name:"Wasserburg",perk:"Wassergraben, Mauern halten 50 % mehr aus"},{id:"arena",name:"Arena",perk:"60 % mehr Gold für erlegte Gegner"},{id:"archiv",name:"Archiv",perk:"Forschen ohne Werkstatt und zum halben Preis"}];var Gd=2;var Vd=7,Wd=["Moor","Frosthang","Wüste","Dornwald"],wc=10.5,Na=(t,e,n,i)=>Array.from({length:n},(s,r)=>{let a=Math.round(t*e**r);return{dmg:a,...i(a,r)}}),Ua={goods:["Gold","Holz","Stein"],start:[110,80,60],store:{6:110,7:4200,9:260},builds:[{id:"fire",name:"Herdfeuer",text:"Erobert eine Ruine. Nur im Umkreis könnt ihr bauen. Das erste ist umsonst.",size:2,secs:3,socket:!0,hp:[900,1800,3600],cost:[[180,90,90],[140,80,80],[360,180,180]]},{id:"wall",name:"Mauer",text:"Schließt Lücken. Gegner gehen lieber einen Umweg, solange es einen gibt.",size:1,secs:1,hp:[200,520,1200,2700,6e3],cost:[[0,0,7],[8,0,10],[22,0,18],[60,10,32],[140,20,65]]},{id:"bow",name:"Bogenturm",text:"Trifft Boden und Luft. Schwach gegen Panzer.",size:1,secs:2.2,hp:[160,280,460,760,1200],cost:[[40,20,0],[40,20,5],[90,35,12],[190,60,25],[400,110,50]],shot:Na(9,1.95,5,(t,e)=>({way:"pfeil",range:5.8+e*.25,every:.8,speed:15}))},{id:"mortar",name:"Mörser",text:"Sprengt Gruppen und knackt Panzer. Nur am Boden.",size:1,secs:3.4,hp:[200,340,560,900],cost:[[100,20,40],[120,20,45],[270,40,90],[560,80,170]],shot:Na(30,2.05,4,(t,e)=>({way:"wucht",range:6.8+e*.3,every:2.2,speed:8,splash:1.5+e*.1,ground:!0}))},{id:"frost",name:"Frostkristall",text:"Bremst alles in der Nähe seines Ziels, auch in der Luft.",size:1,secs:2.8,hp:[150,260,430],cost:[[70,10,35],[95,15,40],[210,25,80]],shot:[[8,.6],[18,.5],[40,.4]].map(([t,e],n)=>({way:"magie",dmg:t,range:5.4+n*.4,every:1.5,speed:12,splash:1.3+n*.25,slow:[e,2.2]}))},{id:"rune",name:"Runenstein",text:"Blitze springen von Gegner zu Gegner. Gut gegen Geister und Dornen.",size:1,secs:3.4,hp:[180,300,500,820],cost:[[120,10,60],[140,10,60],[310,25,110],[640,50,210]],shot:Na(20,2,4,(t,e)=>({way:"magie",range:5.6+e*.25,every:1.5,speed:0,chain:2+e}))},{id:"kettle",name:"Giftkessel",text:"Wirkt langsam, aber lange. Gut gegen alles mit viel Leben.",size:1,secs:2.8,hp:[170,290,480],cost:[[80,45,10],[110,50,15],[240,100,30]],shot:[[10,9],[22,21],[48,48]].map(([t,e],n)=>({way:"magie",dmg:t,range:5+n*.4,every:1.7,speed:9,splash:1.1+n*.2,burn:[e,4],ground:!0}))},{id:"shop",name:"Werkstatt",text:"Schaltet die Balliste, Forschung und Tauschen frei.",size:2,secs:5,most:1,hp:[360],cost:[[80,60,40]]},{id:"bolt",name:"Balliste",text:"Sehr weit, sehr hart, langsam. Gut gegen Trolle und Könige.",size:1,secs:4,need:"shop",hp:[200,340,560,900],cost:[[150,60,30],[180,60,35],[380,120,70],[760,220,130]],shot:Na(85,2.1,4,(t,e)=>({way:"pfeil",range:9+e*.5,every:2.7,speed:22}))},{id:"mine",name:"Goldmine",text:"Muss auf eine Goldader.",size:2,secs:4,vein:!0,hp:[280,440,720,1150],cost:[[0,40,0],[60,30,10],[150,60,25],[330,110,50]],make:[[2.4,0,0],[4.4,0,0],[7.5,0,0],[12,0,0]]},{id:"saw",name:"Sägewerk",text:"Fällt Bäume im Umkreis.",size:2,secs:4,hp:[260,420,700],cost:[[35,10,10],[55,25,10],[130,55,25]],take:{tile:6,good:1,rate:[1.5,2.7,4.5],reach:7.5}},{id:"quarry",name:"Steinmetz",text:"Trägt Schutthaufen im Umkreis ab. Der Platz wird frei.",size:2,secs:4,hp:[280,450,750],cost:[[35,20,0],[60,30,5],[140,60,15]],take:{tile:9,good:2,rate:[1.4,2.5,4.2],reach:8.5}},{id:"hut",name:"Bauhütte",text:"Repariert alles im Umkreis von selbst.",size:2,secs:4,hp:[280,450,720],cost:[[70,40,30],[120,50,40],[260,90,80]],mend:{share:[.008,.015,.026],reach:5.5}}],mobs:[{id:"slime",name:"Schlickling",hp:78,speed:1.9,size:.42,dmg:14,every:1.2,gold:8,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"blob",name:"Schlicktropfen",hp:24,speed:2.5,size:.25,dmg:5,every:1,gold:2,bite:.5,soft:{pfeil:1.1,magie:.75}},{id:"wolf",name:"Frostwolf",hp:48,speed:3.5,size:.4,dmg:12,every:.9,gold:7,bite:1,soft:{pfeil:1.2}},{id:"troll",name:"Eistroll",hp:420,speed:1.5,size:.75,dmg:70,every:1.8,gold:38,bite:2,big:!0,soft:{pfeil:.85,magie:1.25}},{id:"beetle",name:"Panzerkäfer",hp:100,speed:2.05,size:.48,dmg:22,every:1.3,gold:11,bite:1,soft:{pfeil:.45,wucht:1.4}},{id:"scorpion",name:"Dünenskorpion",hp:300,speed:2.1,size:.7,dmg:48,every:1.3,gold:32,bite:1.5,big:!0,soft:{pfeil:.6,wucht:1.25}},{id:"thorn",name:"Dornling",hp:92,speed:2.3,size:.42,dmg:17,every:1.1,gold:9,bite:1,soft:{magie:1.3,wucht:.8}},{id:"raven",name:"Aschenkrähe",hp:46,speed:2.9,size:.35,dmg:11,every:1,gold:9,bite:.5,fly:!0},{id:"ghost",name:"Mauergeist",hp:130,speed:1.8,size:.42,dmg:24,every:1.4,gold:16,bite:1,fly:!0,soft:{pfeil:.35,magie:1.6}},{id:"king",name:"Steinkönig",hp:6500,speed:1.25,size:1.35,dmg:320,every:2.2,gold:500,bite:3,big:!0,boss:!0,soft:{pfeil:.8,wucht:1.1}}],techs:[{id:"dmg",name:"Scharfe Spitzen",text:"Türme +18 % Schaden",cost:[[90,30,20],[220,70,50],[480,150,100],[950,280,200]]},{id:"wall",name:"Alter Mörtel",text:"Gebäude +22 % Haltbarkeit",cost:[[70,20,60],[180,50,130],[400,100,260],[820,200,450]]},{id:"yield",name:"Gute Werkzeuge",text:"Minen, Sägewerke, Steinmetze +20 %",cost:[[90,40,20],[220,90,50],[460,180,100]]},{id:"hero",name:"Langbogen",text:"Ihr selbst schießt 60 % stärker und lauft 6 % schneller",cost:[[60,30,10],[150,60,20],[320,120,50],[650,240,100]]}]};var Xd=9;var qd=[{id:"vierlande",name:"Vier Lande",water:1,rough:1,hills:1},{id:"flut",name:"Nach der Flut",water:2.1,rough:.8,hills:.7},{id:"hochland",name:"Hochland",water:.4,rough:1.35,hills:1.9}],Wb=[["    #####    ","  ##^^^^##r  "," #^^^^^^^^#r "," #^^VV^^^^#  ","#^^^VV^^^^^# ","#^^^^^SS^^^# ","#^^^^^SS^^^# ","#^^^^^^^^^^# "," #^^^^^^^^#  "," r#^^^^^^#r  ","  ###^^##r   ","    r^^r     "],[" ##..#####..## "," #...........# ","r#.o..o.o..o.#r","r#...........# "," #.....SS..VV# ","  .....SS..VV# "," #...........# "," #.o..o.o..o.#r"," #...........#r"," ##r#######r## "],["########r    ","#......#rr   ","#.VV...######","#.VV........#","#......#....#","####.###.SS.#"," r#......SS.#","  #......#..#","rr..........#"," r#......#..#","  ###..#####r","    r..r     "],["  ######### "," ##......## ","##.VV..VV.##","#..VV..VV..#","#..........#","#r...SS...r#","##...SS...##"," #........# "," ##......## ","  ##r..r##  ","   #r..r#   "],["######.######","#...........#","#.#.#.#.#.#.#","#...r...r...#","#.#.......#.#","#.....SS....#","......SS.....","#.#.......#.#","#...r.VVr...#","#.#.#.VV#.#.#","#...........#","#############"],[" ~~~~~..~~~~~~ ","~~~####..####~~","~~##........##~","~~#..VV......#~","~~#..VV...r..#~","~~#.....SS...#~","~~#.r...SS...#~","~~#..........#~","~~##........##~","~~~#####..###~~"," ~~~~~~~..~~~~ "],["    ###..###    ","  ###......###  "," ##..........## "," #............# ","#.....r........#","#..........VV..#",".......SS..VV...",".......SS.......","#..............#","#....r.........#"," #.........r..# "," ##..........## ","  ###......###  ","    ###..###    "],["############ ","#..........# ","#.####.###.#r","#..........#r","#.###..SS... ","#......SS... ","#.###......# ","#.......VV.# ","#.####..VV.#r","#..........# ","#####..##### "]],Xb=(t,e)=>{let n=t;for(let i=0;i<e;i++)n=Array.from({length:n[0].length},(s,r)=>n.map((a)=>a[r]).reverse().join(""));return n},qb=(t)=>t<=4?74:t<=6?82:90;function $d(t,e,n){let i=qd.find((f)=>f.id===t)??qd[0],s=qs(n),r=qb(e),a=r/2,o=new Uint8Array(r*r),l=new Uint8Array(r*r),c=(f,v)=>v*r+f;for(let f=0;f<r;f++)for(let v=0;v<r;v++){let b=c(v,f),y=v+.5-a,S=f+.5-a,w=Math.hypot(y,S),g=Math.atan2(S,y)+(Ie(v/8,f/8,n)-.5)*.9,M=w<7+Ie(v/4,f/4,n+7)*3?4:g<-Math.PI/2||g>Math.PI?0:g<0?1:g<Math.PI/2?2:3;l[b]=M;let A=Math.min(v,f,r-1-v,r-1-f);if(A<2+Ie(v/4,f/4,n+5)*2){o[b]=M===0&&A<2?4:5;continue}if(M===4){o[b]=w<5?3:0;continue}let I=Ie(v/6,f/6,n+1),C=Ie(v/5+50,f/5,n+2),L=Ie(v/8,f/8+50,n+3),U=[.3,.16,.05,.12][M]*i.water,D=[.1,.25,.2,.1][M]*i.rough,k=[.26,.27,.1,.42][M],X=[.02,.2,.2,.1][M]*i.hills;if(I>1-U-.1)o[b]=4;else if(M===0&&I>.62-U*.3)o[b]=1;else if(L>1-D-.1)o[b]=5;else if(C>1-k-.1&&s()<(M===2?.5:.84))o[b]=6;else if(Ie(v/9+20,f/9+20,n+4)>.86-X)o[b]=2}let h=[0,1,2,3,4,6,7];for(let f=h.length-1;f>0;f--){let v=Math.floor(s()*(f+1));[h[f],h[v]]=[h[v],h[f]]}h.splice(Math.floor(s()*2),0,5);let u=[],d=[],p=[];h.forEach((f,v)=>{let b=Math.floor(v/2),y=-Math.PI+(b+.5)*(Math.PI/2)+(v%2?.4:-.4)+(s()-.5)*.12,S=r*(.315+s()*.05),w=Xb(Wb[f],Math.floor(s()*4)),g=w.length,M=w[0].length,A=(Z,H)=>Math.max(5,Math.min(r-5-H,Math.round(Z-H/2))),I=A(a+Math.cos(y)*S,M),C=A(a+Math.sin(y)*S,g),L={x:0,y:0,r:Math.max(M,g)/2,kind:f,gates:[],inner:[]},U=!1,D=[];for(let Z=C-2;Z<C+g+2;Z++)for(let H=I-2;H<I+M+2;H++){let Y=c(H,Z);if(o[Y]>=4&&Ie(H/2,Z/2,n)<.75)o[Y]=0}for(let Z=0;Z<g;Z++)for(let H=0;H<M;H++){let Y=w[Z][H],ct=c(I+H,C+Z);if(Y===" ")continue;if(o[ct]=Y==="#"?8:Y==="o"?10:Y==="r"?9:Y==="^"?2:Y==="~"?4:Y==="V"?7:0,Y==="V"&&!D.some(([ot,et])=>H-ot<2&&H>=ot&&Z-et<2))d.push([I+H,C+Z]),D.push([H,Z]);if(Y==="S"&&!U)U=!0,p.push([I+H,C+Z]),L.x=I+H+1,L.y=C+Z+1}let k=(Z)=>{let H=Z%r-I,Y=Math.floor(Z/r)-C;return H>0&&Y>0&&H<M-1&&Y<g-1&&w[Y][H]!==" "&&w[Y][H]!=="~"},X=[c(L.x,L.y)],z=new Set(X);for(let Z of X)for(let H of[1,r,-1,-r]){let Y=Z+H;if(!z.has(Y)&&k(Y)&&o[Y]<4)z.add(Y),X.push(Y)}L.inner=X,u.push(L)});let x=[[6,6],[r-7,6],[r-7,r-7],[6,r-7]],_=c(Math.floor(a),Math.floor(a));for(let[f,v]of x)for(let b=-2;b<=2;b++)for(let y=-2;y<=2;y++)o[c(f+y,v+b)]=0;Pd(o,r,_,[...x.map(([f,v])=>c(f,v)),...u.map((f)=>c(f.x,f.y))],!0);for(let f of u){f.inner=f.inner.filter((v)=>o[v]<4);for(let v of f.inner)if(o[v]===3)o[v]=0;Ld(o,r,_,f)}let m=Array.from({length:Math.max(8,e)},(f,v)=>{let b=v/Math.max(8,e)*Math.PI*2;return[a+Math.cos(b)*3,a+Math.sin(b)*3]});return{w:r,h:r,tiles:o,zone:l,veins:d,sockets:p,spots:u,starts:m,doors:x}}var Ec=(t,e,n)=>Math.sin(t*9.1+Math.sin(n*13.7)*1.3)*Math.sin(e*11.3+t*4.1)*Math.sin(n*12.7+e*5.3);function Tc(t,e){let n=t.length,{cell:i,blend:s}=e,r=e.shag??0,a=new Float64Array(n),o=[1e9,1e9,1e9],l=[-1e9,-1e9,-1e9];for(let A of t)for(let I of[A.a,A.b])for(let C=0;C<3;C++){let L=Math.max(...A.r)*(C===2?Math.max(1,A.wide??1):1)+s+i*2;o[C]=Math.min(o[C],I[C]-L),l[C]=Math.max(l[C],I[C]+L)}o[1]=Math.max(o[1],-i*2);let c=10,h=new Float64Array(n*c);t.forEach((A,I)=>{let C=A.wide??1,L=A.b[0]-A.a[0],U=A.b[1]-A.a[1],D=(A.b[2]-A.a[2])/C;h.set([...A.a,L,U,D,1/(L*L+U*U+D*D||1),A.r[0],A.r[1]-A.r[0],1/C],I*c)});let u=(A,I,C)=>{let L=1e9;for(let D=0;D<n;D++){let k=D*c,X=A-h[k],z=I-h[k+1],Z=(C-h[k+2])*h[k+9],H=h[k+3],Y=h[k+4],ct=h[k+5],ot=(X*H+z*Y+Z*ct)*h[k+6];ot=ot<0?0:ot>1?1:ot;let et=X-H*ot,at=z-Y*ot,Et=Z-ct*ot,It=Math.sqrt(et*et+at*at+Et*Et)-h[k+7]-h[k+8]*ot;if(a[D]=It,It<L)L=It}let U=0;for(let D=0;D<n;D++)if(a[D]-L<s*6)U+=Math.exp((L-a[D])/s);return L-s*(Math.log(U)-.2)+(r?r*Ec(A*1.4,I*2.6,C*2.6):0)},d=[0,1,2].map((A)=>Math.ceil((l[A]-o[A])/i/4)*4+1),[p,x,_]=d,m=new Float32Array(p*x*_),f=(A,I,C)=>(C*x+I)*p+A;for(let A=0;A<_;A+=4)for(let I=0;I<x;I+=4)for(let C=0;C<p;C+=4){let L=u(o[0]+(C+1.5)*i,o[1]+(I+1.5)*i,o[2]+(A+1.5)*i),U=Math.abs(L)<i*4.2+r;for(let D=A;D<Math.min(_,A+4);D++)for(let k=I;k<Math.min(x,I+4);k++)for(let X=C;X<Math.min(p,C+4);X++)m[f(X,k,D)]=U?u(o[0]+X*i,o[1]+k*i,o[2]+D*i):L}let v={pos:[],nrm:[],col:[],part:[],idx:[]},b=new Int32Array(p*x*_).fill(-1),y=t.map((A)=>new Lt(A.c)),S=new Lt(e.belly??"#888"),w=new Lt(e.back??"#888"),g=new Lt;for(let A=0;A<_-1;A++)for(let I=0;I<x-1;I++)for(let C=0;C<p-1;C++){let L=0,U=0,D=0,k=0,X=(j)=>m[f(C+(j&1),I+(j>>1&1),A+(j>>2))];for(let j=0;j<8;j++)for(let it of[1,2,4]){if(j&it)continue;let vt=X(j),yt=X(j|it);if(vt<0===yt<0)continue;let zt=vt/(vt-yt);L+=(j&1)+(it===1?zt:0),U+=(j>>1&1)+(it===2?zt:0),D+=(j>>2)+(it===4?zt:0),k++}if(!k)continue;let z=o[0]+(C+L/k)*i,Z=o[1]+(I+U/k)*i,H=o[2]+(A+D/k)*i;b[f(C,I,A)]=v.pos.length/3,v.pos.push(z,Math.max(0,Z),H);let Y=0,ct=0,ot=0;for(let j=0;j<8;j++){let it=X(j);Y+=j&1?it:-it,ct+=j&2?it:-it,ot+=j&4?it:-it}let et=Math.hypot(Y,ct,ot)||1;Y/=et,ct/=et,ot/=et,v.nrm.push(Y,ct,ot),u(z,Z,H);let at=0,Et=0,It=0,Dt=0,mt=0,jt=-1,Vt=0,Pt=Math.min(...a),Zt=new Map;for(let j=0;j<n;j++){let it=Math.exp((Pt-a[j])/(s*.8));if(it<.01)continue;at+=it,Et+=y[j].r*it,It+=y[j].g*it,Dt+=y[j].b*it;let vt=t[j];if(!vt.part){mt+=it;continue}let yt=vt.part+"|"+vt.pivot.join(),zt=(Zt.get(yt)??0)+it;if(Zt.set(yt,zt),zt>Vt)Vt=zt,jt=j}g.setRGB(Et/at,It/at,Dt/at);let P=Math.min(1,mt/at+.35);g.lerp(w,Math.max(0,ct-.35)*.85*P).lerp(S,Math.max(0,-ct-.1)*.8*P);let K=1+Ec(z*3.1+2,Z*3.7,H*3.3)*.16+Ec(z*.9,Z*1.3+1,H)*.14,G=1-Math.max(0,-ct)*.22;if(v.col.push(g.r*K*G,g.g*K*G,g.b*K*G),jt<0)v.part.push(0,0,0,0);else{let j=t[jt];v.part.push(...j.pivot,j.part+.98*(Vt/(Vt+mt)))}}let M=(A,I,C,L,U)=>{if(A<0||I<0||C<0||L<0)return;if(U)v.idx.push(A,C,I,I,C,L);else v.idx.push(A,I,C,I,L,C)};for(let A=1;A<_-1;A++)for(let I=1;I<x-1;I++)for(let C=1;C<p-1;C++){let L=m[f(C,I,A)]<0;if(L!==m[f(C+1,I,A)]<0)M(b[f(C,I-1,A-1)],b[f(C,I,A-1)],b[f(C,I-1,A)],b[f(C,I,A)],!L);if(L!==m[f(C,I+1,A)]<0)M(b[f(C-1,I,A-1)],b[f(C,I,A-1)],b[f(C-1,I,A)],b[f(C,I,A)],L);if(L!==m[f(C,I,A+1)]<0)M(b[f(C-1,I-1,A)],b[f(C,I-1,A)],b[f(C-1,I,A)],b[f(C,I,A)],!L)}return v}var Fa="#1d1612",$b="#dfe6ec",Xn=(t)=>{t(1),t(-1)},Oa=(t,e,n)=>t.stone[e>=n?4:e+1];function Yd(t,e,n,i,s,r,a){let o=Math.atan2(i,n/2),l=Math.hypot(i,n/2)+.06;Xn((c)=>{t.box(e,.035,l,"#ffffff",s,i/2+.02,r+c*n/4,{team:.82,rot:[c*o,0,0]});for(let h of[-1,1])t.rod([s+h*e/2,0,r+c*(n/2+.03)],[s+h*e/2,i+.12,r-c*.05],.03,.025,a.woodDark)}),t.rod([s-e/2-.08,i+.03,r],[s+e/2+.08,i+.03,r],.03,.03,a.woodLight)}function Rc(t,e,[n,i,s],r,a=22,o=r.woodDark){let l={part:a,pivot:[n,i,s]};for(let c=0;c<10;c++){let h=c/10*6.283;t.box(.09,6.4*e/10,.09,o,n+Math.cos(h)*e,i+Math.sin(h)*e,s,{...l,rot:[0,0,h]})}for(let c=0;c<3;c++)t.box(e*2,.05,.05,r.woodLight,n,i,s,{...l,rot:[0,0,c/3*Math.PI]});t.cyl(.07,.07,.15,8,r.iron,n,i,s,{...l,rot:[1.571,0,0]})}var Ac=(t,e,n,i,s)=>{t.brick(.36,.2,.28,s.iron,e,.21,n,{},.03);for(let r of[-.11,.11])Xn((a)=>t.cyl(.065,.065,.04,8,"#39424c",e+r,.07,n+a*.15,{rot:[1.571,0,0]}));for(let r=0;r<i;r++)t.rock(.08,"#ffcf3f",e-.1+r%3*.1,.33+Math.floor(r/3)*.07,n-.06+r%2*.12,{glow:.28})};function Zd(t,e,n){let i=Ra(n),[s,r,a]=Oa(t,e-1,2);if(e===0)return Xn((d)=>i.rod([.1,0,d*.5],[0,1.02,d*.34],.06,.05,t.woodDark).rod([-.3,.2,d*.44],[0,1,d*.34],.045,.04,t.woodLight)),i.cyl(.1,.1,.8,8,t.wood,0,.98,0,{rot:[1.571,0,0],part:22,pivot:[0,.98,0]}).rod([0,.94,0],[0,.5,0],.015,.015,t.woodLight).cyl(.13,.1,.18,9,t.woodLight,0,.45,0),Ac(i,.74,.1,2,t),i;let o=e>1,l=.72+e*.06;if(i.box(.1,l-.12,.5,Fa,.5,(l-.12)/2,0),o)Xn((d)=>i.brick(.5,l,.22,s,.36,l/2,d*.37,{},.03).brick(.56,.14,.28,a,.36,.07,d*.37,{},.03)),i.brick(.56,.16,1.02,r,.36,l+.03,0,{},.03).roof(.72,1.2,.36,"#ffffff",.32,l+.1,0,{team:.85});else Xn((d)=>i.rod([.55,0,d*.36],[.5,l,d*.3],.07,.06,t.woodDark)),i.brick(.14,.12,.84,t.wood,.5,l+.02,0).roof(.5,.96,.24,t.woodLight,.36,l+.08,0);let c=1.16+e*.18,h=.2+e*.03,u=e>2?t.gold:t.woodDark;for(let d of[-.72,-.22])Xn((p)=>i.rod([d,.1,p*.34],[-.47,c,p*.15],.055,.045,o?t.wood:t.woodDark));i.box(.5,.05,.05,t.woodLight,-.47,c*.55,.26).box(.5,.05,.05,t.woodLight,-.47,c*.55,-.26);for(let d of e>2?[-.1,.1]:[0])Rc(i,h,[-.47,c+.05,d],t,22,u);if(e>2)i.brick(.8,.2,.86,s,-.47,.2,0,{},.03).brick(.86,.06,.92,t.gold,-.47,.32,0,{glow:.1},.02);if(Xn((d)=>i.box(.5,.03,.03,t.iron,.78,.02,d*.1)),Ac(i,.78,0,2+e*2,t),e>1)Ac(i,.66,.66,e*2,t);return i}function Jd(t,e){let n=new kt,[i,s,r]=Oa(t,e,9),a=[e?.52:.1,.5+e*.06,e?-.3:-.2],o=.3+e*.07,l={part:22,pivot:a},c=e>1?.14:.07;if(e>1)n.brick(1.86,c,1.86,r,0,c/2,0,{},.04);else if(e)for(let u=0;u<6;u++)n.brick(1.8,c,.285,u%2?t.wood:t.woodLight,0,c/2,(u-2.5)*.3,{},.02);n.cyl(o,o,.03,20,$b,...a,{...l,rot:[1.571,0,0]}).cyl(.07,.07,.1,8,e>1?t.gold:t.iron,...a,{...l,rot:[1.571,0,0]});for(let u=0;u<12;u++){let d=u/12*6.283;n.box(.08,.08,.03,"#aab6c0",a[0]+Math.cos(d)*o,a[1]+Math.sin(d)*o,a[2],{...l,rot:[0,0,d+.6]})}n.brick(.8,.12,.17,t.wood,a[0],a[1]-.06,a[2]+.15).brick(.8,.12,.17,t.wood,a[0],a[1]-.06,a[2]-.15);for(let u of[-.3,.3])Xn((d)=>n.rod([a[0]+u,0,a[2]+d*.24],[a[0]+u,a[1]-.08,a[2]+d*.14],.04,.04,t.woodDark));if(n.cyl(.1,.1,.7,9,t.woodLight,a[0]-.16,a[1]+.08,a[2]+.15,{rot:[0,0,1.571]}),e===0)Yd(n,.8,.8,.62,-.45,-.3,t);if(e===1){for(let u of[-.8,.1])for(let d of[-.78,.2])n.rod([u,0,d],[u,.95,d],.06,.055,t.woodDark);n.roof(1.16,1.26,.42,t.woodLight,-.34,.92,-.29).box(1,.16,.03,"#ffffff",-.34,.86,.33,{team:1})}if(e===2)n.brick(1,.86,1.1,i,-.36,.55,-.28,{},.03).brick(1.06,.1,1.16,s,-.36,.98,-.28,{},.03).roof(1.24,1.36,.56,"#ffffff",-.36,1.02,-.28,{team:.85}).box(.03,.56,.6,Fa,.145,.43,-.3).brick(.06,.08,.76,t.wood,.17,.75,-.3),n.box(.24,.24,.02,"#ffd985",-.5,.6,.275,{glow:.4}).brick(.22,1.5,.22,s,-.7,.85,-.62,{},.03),Rc(n,.34,[-.36,.52,.4],t,22,t.gold);let h=[[3,0],[2,1],[1,2]].slice(0,e+1);for(let[u,d]of h)for(let p=0;p<u;p++)n.cyl(.105,.105,.8,8,(p+d)%2?t.woodLight:t.wood,.3,c+.1+d*.18,.66+(p-(u-1)/2)*.21,{rot:[0,0,1.571]});return n}function Kd(t,e){let n=new kt,[i,s,r]=Oa(t,e,9),a=1.15+e*.3,o=[-.35,a,-.35],l={part:21,pivot:o},c=["#cfcabb","#b9b4a5"];if(e)n.brick(1.86,.1+e*.02,1.86,e>1?r:t.wood,0,.05+e*.01,0,{},.03);if(e<2)for(let p=0;p<3;p++){let x=p*2.094+.4;n.rod([o[0]+Math.cos(x)*.36,0,o[2]+Math.sin(x)*.36],[o[0],a,o[2]],.05,.045,t.woodDark)}else n.brick(.6,.62,.6,i,o[0],.42,o[2],{},.03).brick(.68,.1,.68,s,o[0],.76,o[2],{},.03).rod([o[0],.7,o[2]],[o[0],a,o[2]],.1,.08,t.woodDark),Rc(n,.28,[o[0],.5,o[2]+.36],t,22,t.gold);let h=.7+e*.12;n.rod([o[0]-.4,a-.02,o[2]],[o[0]+h,a+.12,o[2]],.055,.045,t.wood,l).rod([o[0]+h-.04,a+.1,o[2]],[o[0]+h-.04,.9,o[2]],.014,.014,"#eee6d0",l).brick(.26,.22,.26,c[0],o[0]+h-.04,.8,o[2],l,.03).brick(.22,.2,.22,t.iron,o[0]-.36,a-.06,o[2],l,.03);let u=3+e*3,d=e?.12:0;for(let p=0;p<u;p++)n.brick(.34,.22,.28,c[p%2],.18+p%3*.3*(e?1.05:1),d+.11+Math.floor(p/3)*.225,.66-(e?0:p%2*.22),{rot:[0,e>1?0:p%3*.16-.1,0]},.03);if(e===0)n.brick(.4,.3,.34,c[0],.45,.15,-.25,{rot:[0,.3,0]},.04).rod([.5,.3,-.2],[.72,.56,-.1],.02,.02,t.woodLight).box(.35,.02,.35,"#ffffff",-.55,.02,.5,{team:1,rot:[0,.3,0]});else Yb(n,t,e,d);return n}function Yb(t,e,n,i){for(let s of[-.82,-.2])for(let r of[.3,.86])t.rod([s,i,r],[s,.72,r],.04,.04,e.woodDark);if(n>1)t.roof(.84,.84,.34,"#ffffff",-.51,.7,.58,{team:.85});else t.box(.8,.035,.74,"#ffffff",-.51,.75,.58,{team:.85,rot:[.16,0,0]});t.brick(.36,.3,.32,"#cfcabb",-.5,i+.15,.58,{},.03)}function jd(t,e){let n=new kt,[i,s,r]=Oa(t,e,9);if(e===0)Yd(n,1.3,1.3,.98,-.15,0,t),n.box(.02,.6,.4,Fa,.3,.32,0).brick(.34,.26,.5,t.wood,.68,.13,.55).cyl(.13,.13,.3,9,t.woodLight,.7,.15,-.55);if(e===1){n.cyl(.7,.76,.66,12,t.woodLight,-.1,.33,0).cyl(.74,.74,.08,12,"#ffffff",-.1,.58,0,{team:1});for(let a=0;a<8;a++){let o=a/8*6.283+.39;n.rod([-.1+Math.cos(o)*.77,0,Math.sin(o)*.77],[-.1+Math.cos(o)*.72,.68,Math.sin(o)*.72],.05,.045,t.woodDark)}n.cone(1,.52,12,"#c59a50",-.1,.92,0,{top:"#dcbc74"}).cone(.68,.5,12,"#d3ab60",-.1,1.2,0,{top:"#efd592"}).box(.05,.48,.34,Fa,.66,.26,0).brick(.06,.06,.46,t.woodDark,.68,.52,0)}if(e===2)n.brick(1.72,.12,1.6,r,-.05,.06,0,{},.03).brick(1.3,.8,1.2,i,-.15,.5,0,{},.03).brick(1.36,.09,1.26,s,-.15,.9,0,{},.03).roof(1.5,1.5,.7,"#ffffff",-.15,.94,0,{team:.85}).box(.04,.52,.34,t.woodDark,.505,.4,.1).brick(.08,.08,.46,s,.52,.7,.1),Xn((a)=>n.box(.04,.24,.2,"#ffd985",.505,.55,a*.4,{glow:.45})),n.brick(.3,1.5,.3,s,-.5,.95,-.5,{},.03).ball(.1,"#ff8a3a",-.5,1.74,-.5,{glow:.9,part:24,pivot:[-.5,1.7,-.5]}).brick(.34,.12,.18,t.iron,.74,.36,-.5).brick(.2,.24,.2,t.woodDark,.74,.18,-.5);return n.rod([.84,0,.72],[.84,.86,.72],.035,.03,t.woodDark).brick(.05,.3,.36,t.woodLight,.86,.82,.72,{},.02).box(.03,.2,.05,t.woodDark,.895,.79,.72).box(.03,.08,.2,e>1?t.gold:t.iron,.9,.9,.72),n}var js=(t,e)=>{let n=t.build(),i=n.getAttribute("position"),s=n.getAttribute("aPart");for(let r=0;r<i.count;r++)i.setXYZ(r,i.getX(r)*e,i.getY(r)*e,i.getZ(r)*e),s.setXYZW(r,s.getX(r)*e,s.getY(r)*e,s.getZ(r)*e,s.getW(r));return Object.assign(new kt,{build:()=>n})},De=(t)=>{t(1),t(-1)};function Qd(t,e){let n={part:3,pivot:[0,0,0]},i=new kt().ball(t,"#4f8f3a",0,t*.62,0,{...n,top:"#a8dc5c",s:[1.1,.8,1],glow:.12}).ball(t*.62,"#3c7431",-t*.55,t*.34,0,{...n,top:"#7fbf48",s:[1.3,.7,1.1]}).cyl(t*1.05,t*1.35,.06,14,"#3c7431",-t*.1,.03,0);De((s)=>{i.ball(t*.24,"#f4f7dc",t*.72,t*.95,s*t*.4,n).ball(t*.13,"#1b2412",t*.92,t*.97,s*t*.41,n)});for(let s=0;s<e;s++)i.ball(t*(.16+s%3*.05),"#c8f07a",Math.sin(s*2.4)*t*.6,t*(1.05+s%2*.16),Math.cos(s*2.4)*t*.5,{...n,glow:.35});return e?i.rod([-t*.2,t*1.2,t*.1],[-t*.45,t*1.85,t*.15],.02,.014,"#5d6d32",n).ball(t*.2,"#7c5a34",-t*.46,t*2,t*.15,{...n,s:[.6,1.3,.6]}):i}function Zb(){let t=[],n={part:3,pivot:[.36,.62,0]},i=(r,a,o,l,c={})=>t.push({a:r,b:a,r:[o,l],c:"#8ea3b8",...c});i([.3,.6,0],[0,.6,0],.21,.17),i([0,.6,0],[-.36,.6,0],.16,.15),i([.3,.68,0],[.5,.82,0],.17,.12,n),i([.5,.82,0],[.64,.82,0],.135,.1,n),i([.64,.79,0],[.86,.74,0],.075,.048,n),i([-.44,.64,0],[-.74,.46,0],.06,.1,{part:4,pivot:[-.44,.64,0]}),i([-.74,.46,0],[-.92,.4,0],.09,.02,{part:4,pivot:[-.44,.64,0],c:"#dfe9f2"}),De((r)=>{for(let[a,o]of[[.27,r>0?1:2],[-.34,r>0?2:1]]){let l={part:o,pivot:[a,.55,0]};i([a,.52,r*.11],[a+(a<0?-.07:.02),.26,r*.12],.1,.048,l),i([a+(a<0?-.07:.02),.26,r*.12],[a+.03,.05,r*.12],.045,.042,l)}});let s=new kt().skin(Tc(t,{cell:.048,blend:.03,belly:"#e3edf5",back:"#5e7388",shag:.018}));De((r)=>{s.cone(.06,.19,5,"#5e7388",.49,.99,r*.085,{...n,rot:[r*.2,0,.15],s:[.6,1,1]}).ball(.026,"#9ff0ff",.66,.87,r*.07,{...n,glow:1}).cone(.014,.06,4,"#ffffff",.82,.69,r*.035,{...n,rot:[3.14,0,0]})}),s.ball(.034,"#20262c",.9,.755,0,n);for(let r=0;r<5;r++)s.cone(.05,.2-r*.02,4,"#c9f0ff",.32-r*.14,.86-r*.03,0,{rot:[0,0,.5],glow:.3});return js(s,.92)}function lf(t){let e=[],n={part:3,pivot:[.12,1.42,0]},i=(a)=>({part:a>0?7:8,pivot:[.02,1.34,a*.42]}),s=(a,o,l,c,h={})=>e.push({a,b:o,r:[l,c],c:t.skin,...h});s([-.04,.72,0],[.02,1,0],.32,.36,{wide:1.15}),s([.02,1.02,0],[.04,1.3,0],.37,.34,{wide:1.3}),s([-.1,1.38,0],[-.12,1.3,0],.26,.28,{wide:1.3}),s([.14,1.46,0],[.26,1.56,0],.19,.2,n),s([.3,1.47,0],[.42,1.43,0],.15,.12,{...n,wide:1.2}),De((a)=>{let o=i(a),l={part:a>0?1:2,pivot:[0,.72,0]};s([.02,1.34,a*.42],[.1,.94,a*.56],.19,.13,o),s([.1,.94,a*.56],[.24,.6,a*.55],.135,.15,o),s([.25,.56,a*.55],[.3,.48,a*.54],.15,.12,o),s([0,.66,a*.2],[.03,.36,a*.24],.2,.14,l),s([.03,.36,a*.24],[.02,.1,a*.24],.13,.13,l),s([.02,.09,a*.24],[.17,.07,a*.25],.12,.08,l)});let r=new kt().skin(Tc(e,{cell:t.cell,blend:.05,belly:t.belly,back:t.back,shag:t.shag}));return De((a)=>{r.ball(.036,t.eye,.43,1.6,a*.09,{...n,glow:1})}),t.extra(r,n,i),js(r,t.scale)}var Jb=()=>lf({skin:"#6f93ad",back:"#8fb4c9",belly:"#c6dbe6",shag:.022,scale:.98,cell:.066,eye:"#ffe08a",extra(t,e,n){De((i)=>{t.horn([.34,1.4,i*.15],[.35,1,i*.2],[-.2,.3,0],.24,.045,"#d9cfae","#fff8e0",e).horn([.18,1.72,i*.13],[-.1,.8,i*.9],[.5,.5,0],.34,.06,"#4d6475","#cfeeff",e);for(let[s,r,a,o]of[[-.16,1.62,.3,.14],[-.26,1.5,.12,.17],[-.02,1.58,.44,.1]])t.cone(o,o*3.2,5,"#b9ecff",s,r,i*a,{rot:[i*.5,0,.5],glow:.35})}),t.box(.05,.05,.3,"#3b5060",.45,1.67,0,e).rod([.28,.55,.54],[.95,.95,.5],.06,.13,"#6b4c33",n(1)).cone(.08,.2,5,"#cfeeff",.95,1.1,.5,{...n(1),glow:.3}).cone(.07,.18,5,"#cfeeff",.82,.78,.5,{...n(1),rot:[3.1,0,0],glow:.3})}}),Kb=()=>lf({skin:"#77756f",back:"#8d8a80",belly:"#9a968a",shag:.03,scale:1.78,cell:.058,eye:"#7ff0c8",extra(t,e,n){t.cyl(.24,.22,.12,10,"#c9a23c",.22,1.77,0,{...e,glow:.12});for(let i=0;i<7;i++){let s=i/7*6.283;t.cone(.055,.26,4,"#e6c25a",.22+Math.cos(s)*.2,1.93,Math.sin(s)*.2,{...e,glow:.15})}De((i)=>{t.brick(.5,.26,.46,"#8f8b80",-.02,1.52,i*.5,{rot:[i*.25,0,0],jitter:.1});for(let s of[-.16,.12])t.brick(.17,.17,.2,"#a5a092",s,1.72,i*.56,{rot:[i*.25,0,0]});t.box(.03,.34,.035,"#4fe0ac",.4,1.12,i*.14,{rot:[0,0,i*.1],glow:1.1}).brick(.26,.3,.3,"#6b6962",.22,.66,i*.56,{...n(i),rot:[.1,.2,-.3]}).ball(.13,"#4d6b3a",-.32,1.28,i*.26,{top:"#86a85a",s:[.7,1,1.2]})}),t.box(.03,.035,.34,"#4fe0ac",.415,1.04,0,{glow:1.1}).rod([.28,.5,.54],[1,1.1,.5],.05,.05,"#5a4632",n(1)).brick(.3,.3,.62,"#8f8b80",1.02,1.14,.5,{...n(1),rot:[0,0,.7],jitter:.12}).box(.32,.06,.64,"#c9a23c",1.02,1.14,.5,{...n(1),rot:[0,0,.7]});for(let i=0;i<6;i++)t.brick(.16,.34+i%2*.12,.13,"#5f4a5e",-.38,.72-i%2*.05,-.38+i*.152,{rot:[0,0,-.14]})}});function cf(t,e,n,i,s,r){for(let a=0;a<e;a++)De((o)=>{let l=(a/(e-1)-.5)*r,c=(a+(o>0?1:0))%2?1:2,h={part:c,pivot:[l,s,0]},u=(a/(e-1)-.5)*.35;t.rod([l,s,o*i*.3],[l+u*.5,s+.12,o*i*.66],.045,.035,n,h).rod([l+u*.5,s+.12,o*i*.66],[l+u,.01,o*i],.035,.012,n,h)})}function jb(){let t=new kt,e={part:3,pivot:[.3,.3,0]};return cf(t,3,"#3d2a1c",.55,.24,.5),t.ball(.4,"#8a4a1e",-.1,.34,0,{top:"#e09a3c",s:[1.15,.78,.95]}).box(.86,.02,.03,"#3d2313",-.12,.655,0).ball(.26,"#5c3216",.34,.3,0,{...e,top:"#a8622a",s:[.8,.85,1.1]}).ball(.16,"#3d2313",.54,.25,0,{...e,s:[1,.8,1.15]}),De((n)=>{t.horn([.62,.22,n*.1],[1,.2,n*.9],[.6,0,-n*2.4],.32,.04,"#2c1a0e","#c98a4a",e).ball(.04,"#ffdf6a",.62,.34,n*.11,{...e,glow:.8});for(let[i,s]of[[.08,.2],[-.2,.24],[-.38,.14]])t.ball(.065,"#4d2a12",i,.58-Math.abs(i+.1)*.25,n*s,{s:[1,.45,1]})}),t.horn([.5,.36,0],[.8,.9,0],[.3,.2,0],.34,.055,"#3d2313","#e0aa62",e)}function Qb(){let t=new kt;cf(t,4,"#7d4c22",.72,.3,.7);for(let a=0;a<4;a++)t.ball(.3-a*.03,"#b5783a",.24-a*.22,.34,0,{top:"#e9b668",s:[.75,.62,1.15-a*.08]});let s={part:3,pivot:[-.5,.36,0]},r=[-.55,.38,0];for(let a=0;a<6;a++){let o=2.5-a*.48,l=[r[0]+Math.cos(o)*.22,r[1]+Math.sin(o)*.22,0];t.rod(r,l,.1-a*.008,.085-a*.008,a%2?"#b5783a":"#7d4c22",s).ball(.1-a*.008,"#e9b668",...l,s),r=l}return t.cone(.07,.26,6,"#3b2210",r[0]+.12,r[1]-.07,0,{...s,rot:[0,0,-2.1]}).ball(.045,"#8be04a",r[0]+.22,r[1]-.14,0,{...s,glow:.9}),De((a)=>{let o={part:a>0?7:8,pivot:[.35,.3,a*.25]};t.rod([.35,.32,a*.25],[.62,.34,a*.52],.07,.06,"#7d4c22",o).ball(.16,"#b5783a",.78,.34,a*.5,{...o,top:"#e9b668",s:[1.3,.7,.85]}).horn([.9,.35,a*.56],[1,0,a*.1],[0,0,-a*.9],.3,.06,"#7d4c22","#e9b668",o).horn([.9,.35,a*.44],[1,0,-a*.5],[0,0,a*.9],.24,.05,"#7d4c22","#e9b668",o).ball(.035,"#ff5a3c",.45,.5,a*.08,{glow:.9})}),t}function t_(){let t=new kt,e={part:3,pivot:[.05,.72,0]};De((s)=>{let r={part:s>0?1:2,pivot:[0,.42,s*.1]},a={part:s>0?7:8,pivot:[0,.72,s*.18]};t.rod([0,.44,s*.09],[.05,.2,s*.15],.07,.05,"#4b3a2c",r).rod([.05,.2,s*.15],[.02,0,s*.14],.05,.065,"#4b3a2c",r).rod([0,.72,s*.17],[.1,.5,s*.34],.055,.045,"#4b3a2c",a).rod([.1,.5,s*.34],[.32,.42,s*.32],.045,.03,"#4b3a2c",a);for(let o of[-1,0,1])t.cone(.022,.16,4,"#d9c79a",.38,.41+o*.03,s*.32+o*.045,{...a,rot:[0,0,-1.57]});t.ball(.04,"#ff7a3c",.17,.9,s*.07,{...e,glow:1})}),t.cyl(.17,.12,.42,7,"#4b3a2c",0,.6,0,{jitter:.2,top:"#6e5840"}).rock(.18,"#4b3a2c",.02,.88,0,{...e,top:"#7a6448",jitter:.2});for(let s=0;s<9;s++){let r=s*2.4;t.cone(.03,.24,4,"#d9c79a",Math.cos(r)*.13-.05,.5+s%4*.12,Math.sin(r)*.13*1.3,{rot:[Math.sin(r)*1.2,0,-Math.cos(r)*1.2]})}for(let[s,r,a,o]of[[-.04,1.05,0,.15],[-.12,.98,.12,.11],[-.12,.98,-.12,.11]])t.rock(o,"#5f7a2c",s,r,a,{...e,top:"#a3c04e",jitter:.2});return t.ball(.05,"#d8345a",.06,1.15,.08,e)}function e_(){let t=new kt;return t.ball(.17,"#2f3038",0,0,0,{top:"#565a6b",s:[1.6,.85,.9]}).ball(.12,"#2f3038",.3,.09,0,{top:"#565a6b"}).cone(.055,.2,5,"#e0a23c",.48,.07,0,{rot:[0,0,-1.65]}).box(.34,.03,.22,"#2f3038",-.36,.02,0),De((i)=>{let s={part:i>0?5:6,pivot:[0,.05,i*.1]};t.box(.32,.03,.36,"#2f3038",0,.06,i*.28,s).box(.25,.028,.26,"#565a6b",-.03,.06,i*.56,s);for(let r=0;r<3;r++)t.box(.07,.022,.26,"#2f3038",.05-r*.09,.06,i*(.76-r*.03),{...s,rot:[0,i*(.1+r*.16),0]});t.ball(.028,"#ff6a3c",.38,.13,i*.07,{glow:1})}),t}function n_(){let t=(n,i,s)=>({top:i,glow:s,part:3,pivot:[0,0,0]}),e=new kt;e.cone(.34,.8,9,"#3d7f8c",-.06,.02,0,{top:"#c9fff2",glow:.35,rot:[0,0,-.16]}).ball(.24,"#8fe3da",.04,.4,0,{top:"#eafff9",glow:.35}).ball(.16,"#12303a",.15,.38,0,{s:[.9,1.05,.95]});for(let n=0;n<5;n++)e.cone(.09,.4,5,"#2f6b78",-.12-n%2*.1,-.4,-.24+n*.12,{top:"#7fd6cf",glow:.25,rot:[3.14,0,.35]});return De((n)=>{e.ball(.036,"#f4ffb0",.28,.42,n*.065,{glow:1.2});let i={part:n>0?7:8,pivot:[0,.16,n*.2]};e.rod([0,.16,n*.2],[.34,.1,n*.3],.09,.05,"#7fd6cf",{...i,glow:.3}).ball(.065,"#dffff6",.38,.1,n*.3,{...i,glow:.4})}),e}var hf={slime:()=>Qd(.42,5),blob:()=>Qd(.25,0),wolf:Zb,troll:Jb,beetle:jb,scorpion:Qb,thorn:t_,raven:e_,ghost:n_,king:Kb},Qs="#a7a395",tr="#87847a",Ba="#5d5c5e",i_="#6e7686",Cc="#7d5a3a",Zs="#5a3f29",Ks="#a37c50",pn="#59626e",mn="#e9bd4a",Ee={part:20,pivot:[0,0,0]},tf=(t)=>t<2?[Qs,tr]:t<4?["#98a0aa","#757e8a"]:["#6b7180","#525866"],Ni={stone:[["#99958a","#b4b0a3","#77746b"],["#a39f93","#bfbbad","#7f7c72"],["#bdb8a9","#d8d3c4","#96917f"],["#8c97a8","#b0bac9","#667182"],["#555d74","#757f99","#3b4154"]],wood:"#8d6340",woodLight:"#b98a5a",woodDark:"#5f432c",iron:pn,gold:mn},s_=(t,e)=>t?Ed(Ni,t,e):Td(Ni,e),Js=(t,e,n,i=.37)=>Rd(t,Ni,e,n,i),r_={fire(t){let e=new kt;e.cyl(.98,1.05,.14,12,tr,0,.07,0,{jitter:.1}).cyl(.76,.84,.14,12,Qs,0,.2,0,{jitter:.1}).cyl(.44,.34,.34,10,Ba,0,.42,0).cyl(.48,.48,.08,10,t?mn:pn,0,.58,0,{glow:t?.15:0});let n=4+t*2;for(let i=0;i<n;i++){let s=i/n*6.283+.39,r=Math.cos(s)*.84,a=Math.sin(s)*.84;e.brick(.18,.5+t*.18,.18,Qs,r,.36+t*.09,a,{rot:[0,-s,0]}).cone(.12,.2,4,"#ffffff",r,.72+t*.18,a,{team:1,rot:[0,.785-s,0]})}for(let[i,s,r,a]of[[0,0,.75,"#ff7a1e"],[.13,.08,.5,"#ffae2e"],[-.14,.05,.55,"#ff9326"],[.02,-.13,.5,"#ffae2e"],[0,.02,.42,"#ffe27a"]])e.cone(.15+t*.03,r*(1+t*.25),6,a,i,.56+r*(1+t*.25)/2,s,{glow:1.3,part:24,pivot:[0,.56,0]});return e},bow(t){let e=new kt,n=Js(e,t,.86),i=1+t*.06;return e.rod([0,n,0],[0,n+.26,0],.06,.05,pn,Ee).brick(.6*i,.08,.11,Ks,.06,n+.31,0,Ee),De((s)=>{e.rod([.3*i,n+.32,0],[.2,n+.34,s*.26*i],.035,.028,t>2?mn:Cc,Ee).rod([.2,n+.34,s*.25*i],[.02,n+.33,s*.38*i],.028,.016,t>2?mn:Cc,Ee).rod([.02,n+.33,s*.37*i],[-.2,n+.34,0],.009,.009,"#eee6d0",Ee)}),e.rod([-.2,n+.38,0],[.42*i,n+.38,0],.015,.015,Ks,Ee).cone(.035,.11,5,"#e6edf3",.46*i,n+.38,0,{...Ee,rot:[0,0,-1.57]})},mortar(t){let e=new kt,n=Js(e,t,.5,.43),i=1+t*.08,s=.3*i,r=.44*i;De((a)=>{e.brick(.3,.26,.08,Zs,0,n+.14,a*.22,Ee)}),e.ball(.2*i,Ba,-.04,n+.18,0,Ee).rod([-.04,n+.16,0],[s,n+r,0],.18*i,.21*i,"#4a4f5a",Ee,12).rod([s-.05,n+r-.06,0],[s+.02,n+r+.03,0],.235*i,.235*i,t>2?mn:pn,Ee,12).rod([s+.01,n+r+.02,0],[s+.03,n+r+.045,0],.15*i,.15*i,"#15151a",Ee,10);for(let a=0;a<3;a++)e.ball(.09,"#2c2f36",-.33,n+.06+(a>1?.13:0),(a-.5)*.18-(a>1?.18:0));return e},frost(t){let e=new kt,n=Js(e,t,.52),i={part:23,pivot:[0,0,0],glow:.55},s=1+t*.18;for(let r=0;r<4;r++){let a=r*1.571+.785;e.horn([Math.cos(a)*.4,n,Math.sin(a)*.4],[Math.cos(a)*.3,1,Math.sin(a)*.3],[-Math.cos(a)*1.2,0,-Math.sin(a)*1.2],.42*s,.07,tf(t)[1],"#c8f0ff")}e.cone(.17*s,.42*s,6,"#6fd0ff",0,n+.5*s,0,{...i,top:"#f2fdff"}).cone(.17*s,.26*s,6,"#4fb4ee",0,n+.16*s,0,{...i,rot:[3.1416,0,0]});for(let r=0;r<=t+1;r++){let a=r/(t+2)*6.283;e.add(new kt().cone(.045,.16,5,"#a8e6ff",0,0,0).build(),"#a8e6ff",Math.cos(a)*.34,n+.34,Math.sin(a)*.34,i)}return e},rune(t){let e=new kt,[i,s]=tf(t),r=1.15+t*.16;e.cyl(.46,.52,.16,8,s,0,.08,0,{rot:[0,.39,0],jitter:.1}).cyl(.42,.42,.06,8,"#ffffff",0,.19,0,{team:1,rot:[0,.39,0]}).cyl(.17,.3,r,5,i,0,.18+r/2,0,{jitter:.2,rot:[0,.3,.02]});for(let o=0;o<5;o++){let l=o*1.2566+.93,c=.42+o%3*.28;for(let[h,u]of[[.08,.6],[-.08,-.6]])e.box(.03,.2,.045,"#9a7bff",Math.cos(l)*(.3-c*.085),c+h,Math.sin(l)*(.3-c*.085),{rot:[u,-l,0],glow:1.3})}let a={part:23,pivot:[0,0,0]};e.rock(.13+t*.025,"#c9b8ff",0,r+.42,0,{...a,glow:1});for(let o=0;o<2+t;o++){let l=o/(2+t)*6.283;e.rock(.075,s,Math.cos(l)*.32,r+.3,Math.sin(l)*.32,{...a,jitter:.2})}return t>2?e.cyl(.22,.22,.05,8,mn,0,r+.13,0,{glow:.2}):e},kettle(t){let e=new kt,n=Js(e,t,.34,.42),i=1+t*.1;for(let r=0;r<3;r++){let a=r*2.094+.5;e.rod([Math.cos(a)*.42,n,Math.sin(a)*.42],[0,n+1.02*i,0],.035,.03,Zs)}e.ball(.06,pn,0,n+1.02*i,0).rod([0,n+1*i,0],[0,n+.5*i,0],.012,.012,pn).ball(.3*i,"#3a3d45",0,n+.34*i,0,{s:[1,.82,1]}).cyl(.29*i,.29*i,.07,12,t>1?mn:pn,0,n+.5*i,0).cyl(.24*i,.24*i,.04,12,"#8be04a",0,n+.535*i,0,{glow:.9});for(let r=0;r<4+t;r++)e.ball(.05+r%2*.025,"#c9ff8a",Math.cos(r*2.4)*.14*i,n+(.58+r%3*.1)*i,Math.sin(r*2.4)*.14*i,{glow:.9,part:24,pivot:[0,n+.5*i,0]});return e},bolt(t){let e=new kt,n=Js(e,t,1.06),i=1+t*.09;return e.cyl(.14,.18,.22,8,pn,0,n+.11,0,Ee).brick(1*i,.12,.2,Zs,.05,n+.28,0,Ee).brick(.16,.2,.34,pn,.36*i,n+.3,0,Ee),De((s)=>{e.rod([.36*i,n+.34,s*.1],[.14,n+.38,s*.62*i],.06,.03,t>2?mn:pn,Ee).rod([.14,n+.38,s*.61*i],[-.36,n+.38,0],.013,.013,"#eee6d0",Ee)}),e.rod([-.36,n+.4,0],[.64*i,n+.4,0],.03,.03,Ks,Ee).cone(.07,.24,6,t>1?"#9ff0e0":"#e6edf3",.74*i,n+.4,0,{...Ee,rot:[0,0,-1.57],glow:t>1?.5:0}).cyl(.13,.13,.05,10,Ks,-.36,n+.28,.14,{...Ee,rot:[1.57,0,0]})},shop(){let t=new kt;t.brick(1.84,.14,1.76,tr,0,.07,0).brick(1.5,.78,1.3,"#b3aa96",-.05,.5,0,{jitter:.1}).roof(1.72,1.66,.86,"#f0ece6",-.05,.88,0,{team:.85});for(let[e,n]of[[-.82,-.68],[.72,-.68],[-.82,.68],[.72,.68]])t.brick(.2,.98,.2,Qs,e,.5,n).cone(.14,.26,4,i_,e,1.1,n,{rot:[0,.785,0]});return De((e)=>{t.box(.05,.3,.2,"#ffd27a",.72,.56,e*.42,{glow:.6}).cone(.14,.16,4,"#ffd27a",.715,.78,e*.42,{glow:.6,s:[.2,1,1],rot:[0,.785,0]})}),t.box(.06,.56,.34,Zs,.72,.42,0).cyl(.2,.2,.05,14,mn,.82,1.2,0,{rot:[0,0,1.571],glow:.15}).brick(.28,1.2,.28,tr,-.52,1.25,-.34).ball(.1,"#8a7bff",-.52,1.88,-.34,{glow:1,part:24,pivot:[-.52,1.84,-.34]}),t.brick(.3,.2,.18,pn,.5,.4,.98).brick(.2,.3,.14,Zs,.5,.15,.98)},mine:(t)=>Zd(Ni,t,"#7f7d78"),saw:(t)=>Jd(Ni,t),quarry:(t)=>Kd(Ni,t),hut:(t)=>jd(Ni,t)},uf=(t,e,n=2)=>t==="wall"?s_(e,n):r_[t](e),df={chest:()=>{let t=new kt().brick(.62,.3,.44,Cc,0,.16,0).cyl(.22,.22,.62,10,Ks,0,.3,0,{rot:[0,0,1.571]});for(let e of[-.24,0,.24])t.box(.06,.34,.46,mn,e,.17,0,{glow:.15}).cyl(.23,.23,.06,10,mn,e,.3,0,{rot:[0,0,1.571],glow:.15});return t.brick(.12,.14,.05,"#fff0b0",0,.28,.24,{glow:.5})},hearth:()=>{let t=new kt().cyl(.98,1.05,.1,12,tr,0,.05,0,{jitter:.14});for(let e=0;e<9;e++){let n=e/9*6.283;t.brick(.3,.2,.24,Qs,Math.cos(n)*.72,.17,Math.sin(n)*.72,{rot:[0,-n,.1*(e%3)],jitter:.1})}return t.cyl(.55,.55,.05,10,"#3a3532",0,.12,0).rod([-.3,.2,-.1],[.3,.2,.15],.06,.05,"#2e241d").rod([-.2,.22,.25],[.15,.22,-.3],.055,.05,"#392c22")},gate:()=>{let t=new kt;return De((e)=>{t.brick(.6,2.4,.6,Ba,0,1.2,e*1.35,{jitter:.14}).brick(.74,.3,.74,"#494a50",0,.15,e*1.35).horn([0,2.3,e*1.35],[0,1,-e*.5],[0,-.2,-e*1.6],1.5,.3,Ba,"#2f2f38")}),t.cyl(1.1,1.1,.08,16,"#c43bff",0,1.15,0,{rot:[0,0,1.571],glow:.9,top:"#4a1a7a"})}},ef=(t)=>{let e=Ca(1.45+t*.15,[[0,.95,0,.5],[.34,.82,.14,.36],[-.32,.84,-.1,.38]],"#3f5f3a","#7f9a55","#4d4234",.7);for(let n=0;n<11;n++){let i=n/11*6.283,s=.5+n%3*.08;e.rod([Math.cos(i)*s,1.3,Math.sin(i)*s],[Math.cos(i)*(s+.1),.55+n%3*.14,Math.sin(i)*(s+.1)],.055,.015,n%2?"#5c7a46":"#6f8c4e")}return e},nf=(t,e=1.3)=>{let n=new kt().rod([0,0,0],[.08,e*.6,0],.11,.07,t);for(let[i,s,r]of[[.45,1,.1],[-.35,1.05,.2],[.05,1.15,-.38],[-.15,.85,-.3]])n.rod([.07,e*.52,0],[i,e*s,r],.045,.012,t).rod([i*.6,e*s*.78,r*.6],[i*.9,e*(s+.16),r*.3],.02,.006,t);return n},sf=(t)=>{let e=new kt;e.cyl(.15,.17,1.2+t*.2,9,"#4d7a42",0,.6+t*.1,0,{top:"#8db05a"}).ball(.15,"#8db05a",0,1.2+t*.2,0);for(let[s,r]of t?[[1,.6],[-1,.8]]:[[1,.7]])e.rod([0,r,0],[s*.34,r+.06,0],.09,.09,"#4d7a42",{},8).rod([s*.34,r,0],[s*.34,r+.42,0],.095,.085,"#4d7a42",{top:"#8db05a"},8).ball(.085,"#8db05a",s*.34,r+.42,0);return e.ball(.06,"#ff7a8c",.05,1.34+t*.2,.03)},rf=(t)=>{let e=new kt;for(let i=0;i<5;i++){let s=i*1.257+t,r=.3+i%2*.12;e.horn([Math.cos(s)*r,0,Math.sin(s)*r],[Math.cos(s)*.5,1,Math.sin(s)*.5],[-Math.cos(s+.6)*2,.1,-Math.sin(s+.6)*2],1.5+i%3*.2,.09,"#43302c","#7a4f4a");for(let a=1;a<4;a++)e.cone(.03,.16,4,"#c9a98a",Math.cos(s)*(r+.1),a*.3,Math.sin(s)*(r+.1),{rot:[Math.sin(s)*1.3,0,-Math.cos(s)*1.3]})}for(let[i,s,r,a]of[[.1,1.05,.1,.34],[-.25,.8,-.15,.28],[.2,.7,-.25,.26]])e.rock(a,"#3c4a2c",i,s,r,{top:"#6f8040",jitter:.2,s:[1,.75,1]});return e.ball(.06,"#c42a4a",.25,1.1,.3).ball(.055,"#c42a4a",-.3,.95,.1)},af=()=>{let t=new kt;for(let[e,n,i]of[[0,0,.26],[.14,.08,.17],[-.1,.1,.14]])t.cyl(.025,.035,i,5,"#e6dcc4",e,i/2,n).ball(.09,"#7f4fa8",e,i,n,{top:"#c38ae6",s:[1,.6,1],glow:.25});return t},a_=()=>Wn("#4f6238","#93a558",6,.4).rod([.03,0,0],[.06,.52,.02],.01,.008,"#6d7a3c").cyl(.028,.028,.14,6,"#6b4426",.06,.54,.02),o_=()=>new kt().ball(.11,"#e9dfc8",0,.08,0,{s:[1.2,.9,1]}).ball(.03,"#2a2320",.1,.1,.05).ball(.03,"#2a2320",.1,.1,-.05).rod([-.25,.03,.2],[.05,.04,.28],.02,.02,"#e9dfc8"),l_=()=>{let t=new kt().brick(.66,.16,.66,"#8f8b82",0,.08,0).cyl(.23,.26,1.5,10,"#b5b0a2",0,.9,0,{jitter:.1});for(let e of[.55,1.05])t.cyl(.255,.255,.03,10,"#8f8b82",0,e,0);return t.brick(.6,.16,.6,"#a19c8e",.02,1.7,0,{rot:[.05,.1,.06]}).ball(.16,"#4d6b3a",.1,1.8,.05,{top:"#86a85a",s:[1.3,.4,1.2]})},of=()=>{let t=new kt;for(let[e,n,i,s,r]of[[-.18,.13,-.15,.4,.4],[.2,.12,.08,.36,-.3],[-.08,.11,.26,.32,.9],[.04,.32,-.02,.32,1.3],[.3,.09,-.28,.24,.2]])t.brick(s,s*.62,s*.72,n>.3?"#b3ae9f":"#99958a",e,n,i,{rot:[r*.2,r,r*.25],jitter:.16});return t.cyl(.13,.13,.36,8,"#b5b0a2",-.28,.13,.1,{rot:[1.571,0,.7]})},ff=(t)=>{let e=t==="hochland",n=t==="flut";return{sky:n?"#a9bdc6":e?"#c9cfe0":"#bccbc9",haze:[16,58],sun:e?"#fff0d8":"#ffe9c8",sunPower:2.7,air:"#cfdcff",earth:"#6f6a58",airPower:1.55,water:n?"#3f7f86":"#3a7780",soil:[["#5f6f3a","#7f8a4a"],["#eef3f8","#ffffff"],["#d9b06c","#e8c888"],["#54602f","#6f7238"],["#8f9866","#a8ab78"]],rock:["#5f6156","#8b97a6","#b07f50","#5a5348","#77756c"],mud:"#413c26",road:"#a39a84",hill:[["#748048","#8d9656"],["#c6d3e0","#e3ecf4"],["#c4945a","#d6ac70"],["#656a3a","#7f8046"],["#9ea676","#b2b584"]],bed:"#6b6a4a",trees:[[()=>ef(0),()=>ef(1),()=>nf("#5b5142")],[()=>Ia(1.7,"#2f5d55","#4f8272","#f4fafd"),()=>Ia(2.1,"#2b544f","#48786b","#f4fafd"),()=>Ia(1.3,"#34655a","#568a78","#eef6fb")],[()=>sf(0),()=>sf(1),()=>nf("#a98a62",1)],[()=>rf(0),()=>rf(1.4),()=>Ca(1.5,[[0,1,0,.5],[.3,.8,.2,.36],[-.3,.84,-.1,.38]],"#2f4426","#61762f","#3d2d26",.85)],[()=>Ca(1.4,[[0,1,0,.48],[.28,.82,.1,.34]],"#55793a","#a3bd5c")]],rocks:[0,1,2].map((i)=>()=>Pa("#63656b","#a2a4a6",i)),wall:[],ruin:(i,s)=>Ad({stone:["#98948a","#b3aea1","#716e66"],moss:"#5c7a3e",mossTop:"#93b35e"},i,s),prop:l_,rubble:of,vein:()=>Ra("#7f7d78"),decor:[[a_,()=>Wn("#4f6238","#93a558"),af,()=>Wn("#5f7040","#a5b262",7,.3)],[()=>Wn("#8fa5b0","#eef6fb",4,.16),()=>Pa("#9fb0c0","#f4fafd",1)].map((i,s)=>s?()=>js(i(),.3):i),[()=>Wn("#a08a4a","#e0cc88",4,.2),o_,()=>js(Pa("#b58452","#e8c088",2),.3)],[()=>Wn("#4a5a2a","#8a9a44",6,.28),af,()=>Wn("#5a3a34","#9a5a4a",5,.3)],[()=>Wn("#6f8a44","#b9c878"),()=>js(of(),.6)]],decorChance:[.36,.1,.13,.36,.16]}};var _f=["#6f7d42","#dfe7ee","#d9b272","#5b6634","#a3a886"],er=Ua.builds.findIndex((t)=>t.id==="fire"),gn=(t,e,n)=>{let i=Ua.builds.findIndex((s)=>s.id===n);return Object.values(t.b).filter((s)=>s[0]===i&&s[5]===e.you)},pf=(t)=>t>=60?`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`:`${t} s`,ls=(t,e,n)=>{let i=e.land.spots[n],s=t.b[e.taken[Math.floor(i.y)*e.land.w+Math.floor(i.x)]];return s?.[0]===er?s:void 0};function mf(t,e,n,i){let s=-1,r=wc;return e.land.spots.forEach((a,o)=>{if(!ls(t,e,o)?.[7])return;let l=Math.hypot(a.x-n,a.y-i);if(l<r)r=l,s=o}),s}var gf=(t,e)=>e.land.spots.some((n,i)=>{let s=ls(t,e,i);return n.kind===Vd&&s?.[5]===e.you&&s[7]}),xf=(t)=>t.map((e,n)=>(n===0?"":n===t.length-1?" und ":", ")+Wd[e]).join(""),Pc=!1,Ic=new Lt("#ffffff"),c_={defs:Ua,hat:"kapuze",theme:ff,build:uf,mobs:hf,more:df,map:_f,lies:!0,fly:{bow:["arrow",.35,1],mortar:["boulder",2.4,1],frost:["frost",.5,1],rune:null,kettle:["poison",1.5,1],bolt:["spear",.15,1]},info:(t)=>({title:t.final?"Der Steinkönig ist da":t.wave?`Welle ${t.wave} von ${t.waves}`:"Noch ist es still",text:t.final?`noch ${pf(t.next)} durchhalten`:`in ${pf(t.next)} aus ${t.from.length===4?"allen Landen":xf(t.from)}`}),lab:(t,e)=>gn(t,e,"shop").some((n)=>n[7])||gf(t,e),study:(t,e)=>gf(t,e)?"Im Archiv bekommst du die Hälfte der Kosten zurück.":"",tip(t,e){if(!gn(t,e,"fire").length)return"Such dir eine Ruine aus. Jede hat einen Vorteil. Dort Bauen, dann Herdfeuer: Das erste ist umsonst.";if(!gn(t,e,"fire").some((n)=>n[7]))return"Bleib beim Herdfeuer, bis es brennt.";if(!gn(t,e,"mine").length)return"Setz eine Goldmine auf die Ader in deiner Ruine.";if(!gn(t,e,"bow").length)return"Ein Bogenturm neben ein Tor: Dort müssen die Gegner durch.";if(gn(t,e,"wall").length<2)return"Mauer Lücken zu. Lass einen Weg offen, dann laufen sie dort an deinen Türmen vorbei.";if(!gn(t,e,"quarry").length&&t.r[e.you][2]<40)return"Stein wird knapp. Ein Steinmetz trägt Schutthaufen ab, oder tipp selbst auf einen.";if(t.wave>=2&&gn(t,e,"bow").every((n)=>n[3]===0))return"Tipp auf einen Turm und bau ihn aus.";if(t.wave>=4&&!gn(t,e,"shop").length)return"Die Werkstatt schaltet die Balliste und die Forschung frei.";if(t.wave>=5&&gn(t,e,"fire").length<2&&e.land.spots.some((n,i)=>!ls(t,e,i)))return"Genug Vorräte? Erobere mit einem zweiten Herdfeuer eine weitere Ruine.";return""},may:(t,e,n,i,s)=>n===er||mf(t,e,i+.5,s+.5)>=0,cost(t,e,n,i,s,r){if(n===er&&i===0&&!Pc)return 0;let a=mf(t,e,s,r);return a>=0&&e.land.spots[a].kind===Gd?.8:1},note(t,e,n){let i=t.b[n];if(i[0]!==er)return"";let s=e.land.spots.findIndex((a)=>Math.floor(a.x)===i[1]+1&&Math.floor(a.y)===i[2]+1),r=os[e.land.spots[s]?.kind];return!r?"":r.id==="archiv"&&i[5]===e.you?"lab":`${r.name}: ${r.perk}`},grab:(t,e)=>t.down[e.you]?{text:`Gleich wieder auf den Beinen: ${t.down[e.you]} s`,done:1-t.down[e.you]/10,c:""}:null,marks:(t,e)=>t.from.map((n)=>({x:e.land.doors[n][0],y:e.land.doors[n][1],c:"#ff6ae0"})),props(t,e){e.land.spots.forEach((n,i)=>{if(ls(t,e,i))return;let s=e.stage.height(n.x,n.y);if(e.stage.at("hearth").add(n.x,s,n.y,0,1,Ic),t.chest[i])e.stage.at("chest").add(n.x,s+.12,n.y,i*1.3,1,Ic)});for(let[n,i]of e.land.doors)e.stage.at("gate").add(n+.5,0,i+.5,-Math.atan2(e.land.h/2-i,e.land.w/2-n),1,Ic)},overlay(t,e,n){let i=t.h[e.you],s=e.you>=0&&!gn(t,e,"fire").length;if(e.land.spots.forEach((r,a)=>{let o=os[r.kind],l=ls(t,e,a),c=i?Math.hypot(r.x-i[0],r.y-i[1]):0;if(l?.[7]&&e.placing>=0&&e.placing!==er&&c<24)e.ring(n,r.x,r.y,wc,"rgba(255,190,90,.85)","",3,[12,8]);if(l)return;let h=e.at(r.x,r.y,1.1);if(h.on&&(e.you<0||c<14))h_(n,h.x,h.y,o.name,o.perk,e.you<0?1.15:1)}),s&&e.placing<0){let r=e.land.spots.map((a,o)=>({p:a,n:o,d:Math.hypot(a.x-i[0],a.y-i[1])})).filter((a)=>!ls(t,e,a.n)).sort((a,o)=>a.d-o.d);for(let a of r.slice(0,3))if(a.d>9)e.guide(n,a.p.x,a.p.y,os[a.p.kind].name,"#ffcf7a",.3)}for(let r in t.m)if(t.m[r][0]===Xd&&e.you>=0)e.guide(n,t.m[r][1],t.m[r][2],"","#7ff0c8",3.4)},event(t,e,n){let[i,s,r,a]=t,o=n.you;if(i==="wave"){let l=s===e.waves,c=t.slice(2);n.panel.toast(l?"Der Steinkönig kommt":`Welle ${s}`,l?"Erlegt ihn oder haltet durch":c.length===4?"aus allen Landen":`aus ${xf(c)}`),[0,.22].forEach((h,u)=>{Le("sawtooth",l?92:147,l?90:145,.7,.1,h),Le("triangle",(l?92:147)*(u?1.5:1),(l?92:147)*(u?1.49:1),.9,.16,h)})}else if(i==="lit"){if(s===o)Pc=!0;let l=n.land.spots[r];if(!l)return;if(n.stage.burst(l.x,.8,l.y,26,3.2,["#ff9326","#ffe27a","#ff5a1e"],.12,1.1,2),s===o)n.panel.toast(os[l.kind].name,os[l.kind].perk);[392,494,587].forEach((c,h)=>Le("triangle",c,c,.24,s===o?.13:.05,h*.1))}else if(i==="lost")n.panel.toast("Herdfeuer erloschen",s===o?"Deine Ruine ist gefallen":`Die Ruine von ${n.name(s)} ist gefallen`),[330,262,196].forEach((l,c)=>Le("triangle",l,l*.97,.32,.14,c*.16));else if(i==="loot"){if(n.stage.burst(r,.5,a,16,2.6,["#ffd75a","#fff0b0"],.1,.9),s===o)n.float(r,a,`+${t[4]} Gold, Holz und Stein`,"#ffd75a",1.6),[660,880,990].forEach((l,c)=>Le("triangle",l,l,.12,.1,c*.06))}else if(i==="bow"){let l=e.h[s];if(!l)return;n.stage.flights.push({kind:"arrow",x0:l[0],y0:.7+n.stage.height(l[0],l[1]),z0:l[1],to:()=>[r,.5,a],arc:.15,t:0,time:Math.max(60,Math.hypot(r-l[0],a-l[1])*60),size:.8}),n.play(l[0],l[1],"triangle",620,260,.06,.05)}else if(i==="bite"){let l=e.h[s];if(n.stage.burst(l[0],.7,l[1],8,2.4,["#ff5470","#ffd0d8"],.09,.6),s===o)Cn(90),n.stage.shake=.9,Le("square",210,70,.25,.14)}else if(i==="down"){if(s===o)n.panel.toast("Niedergeschlagen","Gleich stehst du wieder am Herdfeuer"),Cn(250),Le("triangle",420,110,.6,.16)}else if(i==="run"){let l=e.h[s];n.stage.burst(l[0],.1,l[1],8,1.8,["#d8d0b8"],.16,.5,2),n.play(l[0],l[1],"noise",1400,500,.18,.08)}else if(i==="end")(s?[392,494,587,784]:[330,277,220,165]).forEach((l,c)=>Le("triangle",l,l,.34,.16,c*.17))},result(t,e){let n=t.h.map((i,s)=>s).sort((i,s)=>t.k[s][0]-t.k[i][0]);return{title:t.win?"Die Mauern halten":"Das letzte Feuer ist aus",text:t.win?`${t.waves} Wellen überstanden, der Morgen graut.`:`In Welle ${t.wave} von ${t.waves} fiel die letzte Ruine.`,rows:n.map((i)=>({name:e.name(i),color:on[e.lobby.seats[i]?.color??7],value:`${t.k[i][0]} erlegt, ${t.k[i][4]} gebaut`}))}}};function h_(t,e,n,i,s,r){t.textAlign="center",t.textBaseline="middle",t.font=`400 ${17*r}px "New Rocker", serif`;let a=t.measureText(i).width;t.font=`600 ${12.5*r}px system-ui, sans-serif`;let o=Math.max(a,t.measureText(s).width)+20*r;t.fillStyle="rgba(24,26,34,.82)",t.beginPath(),t.roundRect(e-o/2,n-21*r,o,42*r,9*r),t.fill(),t.fillStyle="#dfe3ea",t.fillText(s,e,n+9*r),t.font=`400 ${17*r}px "New Rocker", serif`,t.fillStyle="#ffcf7a",t.fillText(i,e,n-8*r)}var bf=new Map;function u_(t,e){if(t!=="map")return null;let n=bf.get(e);if(!n){let i=Sc($d(e,4,5),_f);bf.set(e,n=uc(148,92,(s)=>s.drawImage(i,0,28,148,92,0,0,148,92)))}return uc(148,92,(i)=>i.drawImage(n,0,0))}var ka=new Mc(c_),d_=ka.start.bind(ka);ka.start=(t,e)=>{Pc=!1,d_(t,e)};Sd({id:"alte-mauern",title:"Alte Mauern",right:"buttons",view:ka,preview:u_,how:["<b>Gemeinsam:</b> Aus Moor, Frosthang, Wüste und Dornwald kommen Wellen und wollen eure Herdfeuer löschen. Solange eins brennt, seid ihr im Spiel.","<b>Ruine wählen:</b> Acht Ruinen, jede mit eigenem Grundriss und Vorteil. Ein Herdfeuer macht sie zu deiner, das erste ist umsonst. Gebaut wird nur im Umkreis.","<b>Gegner lenken:</b> Sie nehmen den kürzesten offenen Weg. Mauer Lücken zu, lass ein Tor frei und stell dort die Türme auf. Ist alles dicht, brechen sie durch.","<b>Türme mischen:</b> Panzerkäfer brauchen Mörser, Geister brauchen Magie, und nur Bogen, Balliste, Frost und Runen treffen in die Luft.","<b>Gold, Holz, Stein:</b> Goldmine auf eine Ader, Sägewerk an den Wald, Steinmetz zu den Schutthaufen. In leeren Ruinen stehen Kisten.","<b>Laufen und Bauen:</b> Links ziehen oder auf den Boden tippen. Auf ein eigenes Gebäude tippen, um es auszubauen. Anhöhen geben Türmen mehr Reichweite.","<b>Tastatur:</b> WASD laufen, Leertaste Baumenü, 1 bis 9 Gebäude, E Sprint, U ausbauen, Esc zurück."]});
