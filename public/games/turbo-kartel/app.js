var Ou="188";var Bu=0,Bl=1,zu=2;var ji=1,Hu=2,ks=3,Ws=0,an=1,xt=2,xi=0,Pr=1,jt=2,zl=3,Hl=4,Gu=5;var Vs=100,ku=101,Wu=102,Vu=103,Xu=104,qu=200,Yu=201,Zu=202,$u=203,Ju=204,Ku=205,Qu=206,ju=207,ed=208,td=209,nd=210,id=211,sd=212,rd=213,ad=214,od=0,ld=1,cd=2,Gl=3,hd=4,ud=5,dd=6,fd=7,pd=0,md=1,gd=2,ni=0,Lr=1,Nr=2,Dr=3,es=4,Ur=5,Fr=6,Or=7;var ts=301,Li=302,Br=303,zr=304,ja=1000,eo=1001,xd=1002,yn=1003,to=1004;var kl=1005;var xn=1006,_d=1007;var Ni=1008;var Wn=1009,vd=1010,yd=1011,Hr=1012,Wl=1013,Di=1014,Cn=1015,Jt=1016,Vl=1017,Xl=1018,ns=1020,Md=35902,Sd=35899,bd=1021,Ed=1022,Vn=1023,is=1026,_i=1027,Td=1028,ql=1029,ss=1030,Yl=1031;var Zl=1033,no=33776,io=33777,so=33778,ro=33779,$l=35840,Jl=35841,Kl=35842,Ql=35843,jl=36196,ec=37492,tc=37496,nc=37488,ic=37489,ao=37490,sc=37491,rc=37808,ac=37809,oc=37810,lc=37811,cc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,_c=37821,vc=36492,yc=36494,Mc=36495,Sc=36283,bc=36284,oo=36285,Ec=36286;var Tc=0,wd=1,rs="",Xs="srgb",wc="srgb-linear",Ac="linear",Mt="srgb";var Ad=512,Rd=513,Cd=514,Rc=515,Id=516,Pd=517,Cc=518,Ic=519;var Gr=35048;var Pc="300 es",Lc=2000;function Pp(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var Lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};if(typeof Float16Array<"u")Lp.Float16Array=Float16Array;function Np(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Tr(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ld(){let e=Tr("canvas");return e.style.display="block",e}var Kh={},Bs=null;function wr(...e){let t="THREE."+e.shift();if(Bs)Bs("log",t,...e);else console.log(t,...e)}function Nd(e){let t=e[0];if(typeof t==="string"&&t.startsWith("TSL:")){let n=e[1];if(n&&n.isStackTrace)e[0]+=" "+n.getLocation();else e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function $e(...e){e=Nd(e);let t="THREE."+e.shift();if(Bs)Bs("warn",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.warn(n.getError(t));else console.warn(t,...e)}}function Ze(...e){e=Nd(e);let t="THREE."+e.shift();if(Bs)Bs("error",t,...e);else{let n=e[0];if(n&&n.isStackTrace)console.error(n.getError(t));else console.error(t,...e)}}function Rn(...e){let t=e.join(" ");if(t in Kh)return;Kh[t]=!0,$e(...e)}function Dd(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var Ud={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class vi{addEventListener(e,t){if(this._listeners===void 0)this._listeners={};let n=this._listeners;if(n[e]===void 0)n[e]=[];if(n[e].indexOf(t)===-1)n[e].push(t)}hasEventListener(e,t){let n=this._listeners;if(n===void 0)return!1;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(t);if(s!==-1)i.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}}var sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=1234567,Mr=Math.PI/180,zs=180/Math.PI;function yi(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[n&63|128]+sn[n>>8&255]+"-"+sn[n>>16&255]+sn[n>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function tt(e,t,n){return Math.max(t,Math.min(n,e))}function Nc(e,t){return(e%t+t)%t}function Dp(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function Up(e,t,n){if(e!==t)return(n-e)/(t-e);else return 0}function Sr(e,t,n){return(1-n)*e+n*t}function Fp(e,t,n,i){return Sr(e,t,1-Math.exp(-n*i))}function Op(e,t=1){return t-Math.abs(Nc(e,t*2)-t)}function Bp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*(3-2*e)}function zp(e,t,n){if(e<=t)return 0;if(e>=n)return 1;return e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10)}function Hp(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Gp(e,t){return e+Math.random()*(t-e)}function kp(e){return e*(0.5-Math.random())}function Wp(e){if(e!==void 0)Qh=e;let t=Qh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Vp(e){return e*Mr}function Xp(e){return e*zs}function qp(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Yp(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function kr(e){return Math.pow(2,Math.floor(Math.log2(e)))}function Zp(e,t,n,i,s){let{cos:r,sin:a}=Math,o=r(n/2),l=a(n/2),c=r((t+i)/2),h=a((t+i)/2),d=r((t-i)/2),u=a((t-i)/2),g=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*p,l*g,o*c);break;case"YXY":e.set(l*g,o*h,l*p,o*c);break;case"ZYZ":e.set(l*p,l*g,o*h,o*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function lo(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=lo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function Uc(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=lo(t);if(n===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var Xn={DEG2RAD:Mr,RAD2DEG:zs,generateUUID:yi,clamp:tt,euclideanModulo:Nc,mapLinear:Dp,inverseLerp:Up,lerp:Sr,damp:Fp,pingpong:Op,smoothstep:Bp,smootherstep:zp,randInt:Hp,randFloat:Gp,randFloatSpread:kp,seededRandom:Wp,degToRad:Vp,radToDeg:Xp,isPowerOfTwo:qp,ceilPowerOfTwo:Yp,floorPowerOfTwo:kr,setQuaternionFromProperEuler:Zp,normalize:Uc,denormalize:Dc};class ne{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class on{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,r,a){let o=n[i+0],l=n[i+1],c=n[i+2],h=n[i+3],d=s[r+0],u=s[r+1],g=s[r+2],p=s[r+3];if(h!==p||o!==d||l!==u||c!==g){let _=o*d+l*u+c*g+h*p;if(_<0)d=-d,u=-u,g=-g,p=-p,_=-_;let f=1-a;if(_<0.9995){let m=Math.acos(_),S=Math.sin(m);f=Math.sin(f*m)/S,a=Math.sin(a*m)/S,o=o*f+d*a,l=l*f+u*a,c=c*f+g*a,h=h*f+p*a}else{o=o*f+d*a,l=l*f+u*a,c=c*f+g*a,h=h*f+p*a;let m=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=m,l*=m,c*=m,h*=m}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,r){let a=n[i],o=n[i+1],l=n[i+2],c=n[i+3],h=s[r],d=s[r+1],u=s[r+2],g=s[r+3];return e[t]=a*g+c*h+o*u-l*d,e[t+1]=o*g+c*d+l*h-a*u,e[t+2]=l*g+c*u+a*d-o*h,e[t+3]=c*g-a*h-o*d-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let{_x:n,_y:i,_z:s,_order:r}=e,{cos:a,sin:o}=Math,l=a(n/2),c=a(i/2),h=a(s/2),d=o(n/2),u=o(i/2),g=o(s/2);switch(r){case"XYZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"YXZ":this._x=d*c*h+l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"ZXY":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h-d*u*g;break;case"ZYX":this._x=d*c*h-l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h+d*u*g;break;case"YZX":this._x=d*c*h+l*u*g,this._y=l*u*h+d*c*g,this._z=l*c*g-d*u*h,this._w=l*c*h-d*u*g;break;case"XZY":this._x=d*c*h-l*u*g,this._y=l*u*h-d*c*g,this._z=l*c*g+d*u*h,this._w=l*c*h+d*u*g;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+r)}if(t===!0)this._onChangeCallback();return this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=n+a+h;if(d>0){let u=0.5/Math.sqrt(d+1);this._w=0.25/u,this._x=(c-o)*u,this._y=(s-l)*u,this._z=(r-i)*u}else if(n>a&&n>h){let u=2*Math.sqrt(1+n-a-h);this._w=(c-o)/u,this._x=0.25*u,this._y=(i+r)/u,this._z=(s+l)/u}else if(a>h){let u=2*Math.sqrt(1+a-n-h);this._w=(s-l)/u,this._x=(i+r)/u,this._y=0.25*u,this._z=(o+c)/u}else{let u=2*Math.sqrt(1+h-n-a);this._w=(r-i)/u,this._x=(s+l)/u,this._y=(o+c)/u,this._z=0.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;if(n<0.00000001)if(n=0,Math.abs(e.x)>Math.abs(e.z))this._x=-e.y,this._y=e.x,this._z=0,this._w=n;else this._x=0,this._y=-e.z,this._z=e.y,this._w=n;else this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n;return this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();if(e===0)this._x=0,this._y=0,this._z=0,this._w=1;else e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e;return this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,{_x:a,_y:o,_z:l,_w:c}=t;return this._x=n*c+r*a+i*l-s*o,this._y=i*c+r*o+s*a-n*l,this._z=s*c+r*l+n*o-i*a,this._w=r*c-n*a-i*o-s*l,this._onChangeCallback(),this}slerp(e,t){let{_x:n,_y:i,_z:s,_w:r}=e,a=this.dot(e);if(a<0)n=-n,i=-i,s=-s,r=-r,a=-a;let o=1-t;if(a<0.9995){let l=Math.acos(a),c=Math.sin(l);o=Math.sin(o*l)/c,t=Math.sin(t*l)/c,this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+i*t,this._z=this._z*o+s*t,this._w=this._w*o+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){if(n===void 0)n=this.z;return this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,{x:s,y:r,z:a,w:o}=e,l=2*(r*i-a*n),c=2*(a*t-s*i),h=2*(s*n-r*t);return this.x=t+o*l+r*h-a*c,this.y=n+o*c+a*l-s*h,this.z=i+o*h+s*c-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let{x:n,y:i,z:s}=e,{x:r,y:a,z:o}=t;return this.x=i*o-s*a,this.y=s*r-n*o,this.z=n*a-i*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ll.copy(this).projectOnVector(e),this.sub(ll)}reflect(e){return this.sub(ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var ll=new P,jh=new on;class je{static{this.prototype.isMatrix3=!0}constructor(e,t,n,i,s,r,a,o,l){if(this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l)}set(e,t,n,i,s,r,a,o,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=a,c[3]=t,c[4]=s,c[5]=o,c[6]=n,c[7]=r,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[3],o=n[6],l=n[1],c=n[4],h=n[7],d=n[2],u=n[5],g=n[8],p=i[0],_=i[3],f=i[6],m=i[1],S=i[4],E=i[7],y=i[2],T=i[5],w=i[8];return s[0]=r*p+a*m+o*y,s[3]=r*_+a*S+o*T,s[6]=r*f+a*E+o*w,s[1]=l*p+c*m+h*y,s[4]=l*_+c*S+h*T,s[7]=l*f+c*E+h*w,s[2]=d*p+u*m+g*y,s[5]=d*_+u*S+g*T,s[8]=d*f+u*E+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8];return t*r*c-t*a*l-n*s*c+n*a*o+i*s*l-i*r*o}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=c*r-a*l,d=a*o-c*s,u=l*s-r*o,g=t*h+n*d+i*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let p=1/g;return e[0]=h*p,e[1]=(i*l-c*n)*p,e[2]=(a*n-i*r)*p,e[3]=d*p,e[4]=(c*t-i*o)*p,e[5]=(i*s-a*t)*p,e[6]=u*p,e[7]=(n*o-l*t)*p,e[8]=(r*t-n*s)*p,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,r,a){let o=Math.cos(s),l=Math.sin(s);return this.set(n*o,n*l,-n*(o*r+l*a)+r+e,-i*l,i*o,-i*(-l*r+o*a)+a+t,0,0,1),this}scale(e,t){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(cl.makeScale(e,t)),this}rotate(e){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(cl.makeRotation(-e)),this}translate(e,t){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(cl.makeTranslation(e,t)),this}makeTranslation(e,t){if(e.isVector2)this.set(1,0,e.x,0,1,e.y,0,0,1);else this.set(1,0,e,0,1,t,0,0,1);return this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}var cl=new je,eu=new je().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),tu=new je().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function $p(){let e={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){if(this.enabled===!1||r===a||!r||!a)return s;if(this.spaces[r].transfer==="srgb")s.r=gi(s.r),s.g=gi(s.g),s.b=gi(s.b);if(this.spaces[r].primaries!==this.spaces[a].primaries)s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ);if(this.spaces[a].transfer==="srgb")s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b);return s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){if(s==="")return"linear";return this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[0.64,0.33,0.3,0.6,0.15,0.06],n=[0.2126,0.7152,0.0722],i=[0.3127,0.329];return e.define({["srgb-linear"]:{primaries:t,whitePoint:i,transfer:"linear",toXYZ:eu,fromXYZ:tu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:t,whitePoint:i,transfer:"srgb",toXYZ:eu,fromXYZ:tu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),e}var ot=$p();function gi(e){return e<0.04045?e*0.0773993808:Math.pow(e*0.9478672986+0.0521327014,2.4)}function Os(e){return e<0.0031308?e*12.92:1.055*Math.pow(e,0.41666)-0.055}var vs;class Fc{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src))return e.src;if(typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{if(vs===void 0)vs=Tr("canvas");vs.width=e.width,vs.height=e.height;let i=vs.getContext("2d");if(e instanceof ImageData)i.putImageData(e,0,0);else i.drawImage(e,0,0,e.width,e.height);n=vs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Tr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=gi(s[r]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)if(t instanceof Uint8Array||t instanceof Uint8ClampedArray)t[n]=Math.floor(gi(t[n]/255)*255);else t[n]=gi(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}var Jp=0;class Wr{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;if(typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement)e.set(t.videoWidth,t.videoHeight,0);else if(typeof VideoFrame<"u"&&t instanceof VideoFrame)e.set(t.displayWidth,t.displayHeight,0);else if(t!==null)e.set(t.width||0,t.height||0,t.depth||0);else e.set(0,0,0);return e}set needsUpdate(e){if(e===!0)this.version++}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,a=i.length;r<a;r++)if(i[r].isDataTexture)s.push(hl(i[r].image));else s.push(hl(i[r]))}else s=hl(i);n.url=s}if(!t)e.images[this.uuid]=n;return n}}function hl(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap)return Fc.getDataURL(e);else if(e.data)return{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name};else return $e("Texture: Unable to serialize Texture."),{}}var Kp=0,ul=new P;class Qt extends vi{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=1001,i=1001,s=1006,r=1008,a=1023,o=1009,l=Qt.DEFAULT_ANISOTROPY,c=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=yi(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=o,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=e&&e.depth&&e.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}if(i&&n&&(i.isVector2&&n.isVector2))i.copy(n);else if(i&&n&&(i.isVector3&&n.isVector3))i.copy(n);else if(i&&n&&(i.isMatrix3&&n.isMatrix3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)n.userData=this.userData;if(!t)e.textures[this.uuid]=n;return n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1000:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.x)%2)===1)e.x=Math.ceil(e.x)-e.x;else e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1000:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(e.y)%2)===1)e.y=Math.ceil(e.y)-e.y;else e.y=e.y-Math.floor(e.y);break}if(this.flipY)e.y=1-e.y;return e}set needsUpdate(e){if(e===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(e){if(e===!0)this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=300;Qt.DEFAULT_ANISOTROPY=1;class Tt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*t+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*t+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*t+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=tt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);if(n<0.0001)this.x=1,this.y=0,this.z=0;else this.x=e.x/n,this.y=e.y/n,this.z=e.z/n;return this}setAxisAngleFromRotationMatrix(e){let t,n,i,s,r=0.01,a=0.1,o=e.elements,l=o[0],c=o[4],h=o[8],d=o[1],u=o[5],g=o[9],p=o[2],_=o[6],f=o[10];if(Math.abs(c-d)<0.01&&Math.abs(h-p)<0.01&&Math.abs(g-_)<0.01){if(Math.abs(c+d)<0.1&&Math.abs(h+p)<0.1&&Math.abs(g+_)<0.1&&Math.abs(l+u+f-3)<0.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,E=(u+1)/2,y=(f+1)/2,T=(c+d)/4,w=(h+p)/4,x=(g+_)/4;if(S>E&&S>y)if(S<0.01)n=0,i=0.707106781,s=0.707106781;else n=Math.sqrt(S),i=T/n,s=w/n;else if(E>y)if(E<0.01)n=0.707106781,i=0,s=0.707106781;else i=Math.sqrt(E),n=T/i,s=x/i;else if(y<0.01)n=0.707106781,i=0.707106781,s=0;else s=Math.sqrt(y),n=w/s,i=x/s;return this.set(n,i,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(h-p)*(h-p)+(d-c)*(d-c));if(Math.abs(m)<0.001)m=1;return this.x=(_-g)/m,this.y=(h-p)/m,this.z=(d-c)/m,this.w=Math.acos((l+u+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=tt(this.x,e.x,t.x),this.y=tt(this.y,e.y,t.y),this.z=tt(this.z,e.z,t.z),this.w=tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=tt(this.x,e,t),this.y=tt(this.y,e,t),this.z=tt(this.z,e,t),this.w=tt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(tt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oc extends vi{constructor(e=1,t=1,n={}){super();n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t),this.textures=[];let i=n.count;for(let s=0;s<i;s++)this.textures[s]=new Qt({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(e.mapping!==void 0)t.mapping=e.mapping;if(e.wrapS!==void 0)t.wrapS=e.wrapS;if(e.wrapT!==void 0)t.wrapT=e.wrapT;if(e.wrapR!==void 0)t.wrapR=e.wrapR;if(e.magFilter!==void 0)t.magFilter=e.magFilter;if(e.minFilter!==void 0)t.minFilter=e.minFilter;if(e.format!==void 0)t.format=e.format;if(e.type!==void 0)t.type=e.type;if(e.anisotropy!==void 0)t.anisotropy=e.anisotropy;if(e.colorSpace!==void 0)t.colorSpace=e.colorSpace;if(e.flipY!==void 0)t.flipY=e.flipY;if(e.generateMipmaps!==void 0)t.generateMipmaps=e.generateMipmaps;if(e.mipmapsAutoUpdate!==void 0)t.mipmapsAutoUpdate=e.mipmapsAutoUpdate;if(e.internalFormat!==void 0)t.internalFormat=e.internalFormat;for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(e!==null&&e.renderTarget===null)e.renderTarget=this;this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++){let a=this.textures[s],o=a.images?a.images[0]:a.image;if(o.width=e,o.height=t,o.depth=n,a.isData3DTexture!==!0)a.isArrayTexture=o.depth>1}let i=this._depthTexture;if(this.textures.length===0&&i!==null&&i.renderTarget===this)i.image.width=e,i.image.height=t,i.image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wt extends Oc{constructor(e=1,t=1,n={}){super(e,t,n);this.isWebGLRenderTarget=!0}}class co extends Qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bc extends Qt{constructor(e=null,t=1,n=1,i=1){super(null);this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ut{static{this.prototype.isMatrix4=!0}constructor(e,t,n,i,s,r,a,o,l,c,h,d,u,g,p,_){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0)this.set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,p,_)}set(e,t,n,i,s,r,a,o,l,c,h,d,u,g,p,_){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=s,f[5]=r,f[9]=a,f[13]=o,f[2]=l,f[6]=c,f[10]=h,f[14]=d,f[3]=u,f[7]=g,f[11]=p,f[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ut().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){if(this.determinantAffine()===0)return e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this;return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/ys.setFromMatrixColumn(e,0).length(),s=1/ys.setFromMatrixColumn(e,1).length(),r=1/ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,{x:n,y:i,z:s}=e,r=Math.cos(n),a=Math.sin(n),o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let d=r*c,u=r*h,g=a*c,p=a*h;t[0]=o*c,t[4]=-o*h,t[8]=l,t[1]=u+g*l,t[5]=d-p*l,t[9]=-a*o,t[2]=p-d*l,t[6]=g+u*l,t[10]=r*o}else if(e.order==="YXZ"){let d=o*c,u=o*h,g=l*c,p=l*h;t[0]=d+p*a,t[4]=g*a-u,t[8]=r*l,t[1]=r*h,t[5]=r*c,t[9]=-a,t[2]=u*a-g,t[6]=p+d*a,t[10]=r*o}else if(e.order==="ZXY"){let d=o*c,u=o*h,g=l*c,p=l*h;t[0]=d-p*a,t[4]=-r*h,t[8]=g+u*a,t[1]=u+g*a,t[5]=r*c,t[9]=p-d*a,t[2]=-r*l,t[6]=a,t[10]=r*o}else if(e.order==="ZYX"){let d=r*c,u=r*h,g=a*c,p=a*h;t[0]=o*c,t[4]=g*l-u,t[8]=d*l+p,t[1]=o*h,t[5]=p*l+d,t[9]=u*l-g,t[2]=-l,t[6]=a*o,t[10]=r*o}else if(e.order==="YZX"){let d=r*o,u=r*l,g=a*o,p=a*l;t[0]=o*c,t[4]=p-d*h,t[8]=g*h+u,t[1]=h,t[5]=r*c,t[9]=-a*c,t[2]=-l*c,t[6]=u*h+g,t[10]=d-p*h}else if(e.order==="XZY"){let d=r*o,u=r*l,g=a*o,p=a*l;t[0]=o*c,t[4]=-h,t[8]=l*c,t[1]=d*h+p,t[5]=r*c,t[9]=u*h-g,t[2]=g*h-u,t[6]=a*c,t[10]=p*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,jp)}lookAt(e,t,n){let i=this.elements;if(_n.subVectors(e,t),_n.lengthSq()===0)_n.z=1;if(_n.normalize(),Ri.crossVectors(n,_n),Ri.lengthSq()===0){if(Math.abs(n.z)===1)_n.x+=0.0001;else _n.z+=0.0001;_n.normalize(),Ri.crossVectors(n,_n)}return Ri.normalize(),va.crossVectors(_n,Ri),i[0]=Ri.x,i[4]=va.x,i[8]=_n.x,i[1]=Ri.y,i[5]=va.y,i[9]=_n.y,i[2]=Ri.z,i[6]=va.z,i[10]=_n.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,s=this.elements,r=n[0],a=n[4],o=n[8],l=n[12],c=n[1],h=n[5],d=n[9],u=n[13],g=n[2],p=n[6],_=n[10],f=n[14],m=n[3],S=n[7],E=n[11],y=n[15],T=i[0],w=i[4],x=i[8],v=i[12],A=i[1],U=i[5],C=i[9],O=i[13],L=i[2],I=i[6],G=i[10],W=i[14],B=i[3],J=i[7],q=i[11],z=i[15];return s[0]=r*T+a*A+o*L+l*B,s[4]=r*w+a*U+o*I+l*J,s[8]=r*x+a*C+o*G+l*q,s[12]=r*v+a*O+o*W+l*z,s[1]=c*T+h*A+d*L+u*B,s[5]=c*w+h*U+d*I+u*J,s[9]=c*x+h*C+d*G+u*q,s[13]=c*v+h*O+d*W+u*z,s[2]=g*T+p*A+_*L+f*B,s[6]=g*w+p*U+_*I+f*J,s[10]=g*x+p*C+_*G+f*q,s[14]=g*v+p*O+_*W+f*z,s[3]=m*T+S*A+E*L+y*B,s[7]=m*w+S*U+E*I+y*J,s[11]=m*x+S*C+E*G+y*q,s[15]=m*v+S*O+E*W+y*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],r=e[1],a=e[5],o=e[9],l=e[13],c=e[2],h=e[6],d=e[10],u=e[14],g=e[3],p=e[7],_=e[11],f=e[15],m=o*u-l*d,S=a*u-l*h,E=a*d-o*h,y=r*u-l*c,T=r*d-o*c,w=r*h-a*c;return t*(p*m-_*S+f*E)-n*(g*m-_*y+f*T)+i*(g*S-p*y+f*w)-s*(g*E-p*T+_*w)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],s=e[1],r=e[5],a=e[9],o=e[2],l=e[6],c=e[10];return t*(r*c-a*l)-n*(s*c-a*o)+i*(s*l-r*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;if(e.isVector3)i[12]=e.x,i[13]=e.y,i[14]=e.z;else i[12]=e,i[13]=t,i[14]=n;return this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],r=e[4],a=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],u=e[11],g=e[12],p=e[13],_=e[14],f=e[15],m=t*a-n*r,S=t*o-i*r,E=t*l-s*r,y=n*o-i*a,T=n*l-s*a,w=i*l-s*o,x=c*p-h*g,v=c*_-d*g,A=c*f-u*g,U=h*_-d*p,C=h*f-u*p,O=d*f-u*_,L=m*O-S*C+E*U+y*A-T*v+w*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/L;return e[0]=(a*O-o*C+l*U)*I,e[1]=(i*C-n*O-s*U)*I,e[2]=(p*w-_*T+f*y)*I,e[3]=(d*T-h*w-u*y)*I,e[4]=(o*A-r*O-l*v)*I,e[5]=(t*O-i*A+s*v)*I,e[6]=(_*E-g*w-f*S)*I,e[7]=(c*w-d*E+u*S)*I,e[8]=(r*C-a*A+l*x)*I,e[9]=(n*A-t*C-s*x)*I,e[10]=(g*T-p*E+f*m)*I,e[11]=(h*E-c*T-u*m)*I,e[12]=(a*v-r*U-o*x)*I,e[13]=(t*U-n*v+i*x)*I,e[14]=(p*S-g*y-_*m)*I,e[15]=(c*y-h*S+d*m)*I,this}scale(e){let t=this.elements,{x:n,y:i,z:s}=e;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){if(e.isVector3)this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1);else this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1);return this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),s=1-n,{x:r,y:a,z:o}=e,l=s*r,c=s*a;return this.set(l*r+n,l*a-i*o,l*o+i*a,0,l*a+i*o,c*a+n,c*o-i*r,0,l*o-i*a,c*o+i*r,s*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,{_x:s,_y:r,_z:a,_w:o}=t,l=s+s,c=r+r,h=a+a,d=s*l,u=s*c,g=s*h,p=r*c,_=r*h,f=a*h,m=o*l,S=o*c,E=o*h,{x:y,y:T,z:w}=n;return i[0]=(1-(p+f))*y,i[1]=(u+E)*y,i[2]=(g-S)*y,i[3]=0,i[4]=(u-E)*T,i[5]=(1-(d+f))*T,i[6]=(_+m)*T,i[7]=0,i[8]=(g+S)*w,i[9]=(_-m)*w,i[10]=(1-(d+p))*w,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let r=ys.set(i[0],i[1],i[2]).length(),a=ys.set(i[4],i[5],i[6]).length(),o=ys.set(i[8],i[9],i[10]).length();if(s<0)r=-r;Bn.copy(this);let l=1/r,c=1/a,h=1/o;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=c,Bn.elements[5]*=c,Bn.elements[6]*=c,Bn.elements[8]*=h,Bn.elements[9]*=h,Bn.elements[10]*=h,t.setFromRotationMatrix(Bn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2*s/(t-e),h=2*s/(n-i),d=(t+e)/(t-e),u=(n+i)/(n-i),g,p;if(o)g=s/(r-s),p=r*s/(r-s);else if(a===2000)g=-(r+s)/(r-s),p=-2*r*s/(r-s);else if(a===2001)g=-r/(r-s),p=-r*s/(r-s);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,r,a=2000,o=!1){let l=this.elements,c=2/(t-e),h=2/(n-i),d=-(t+e)/(t-e),u=-(n+i)/(n-i),g,p;if(o)g=1/(r-s),p=r/(r-s);else if(a===2000)g=-2/(r-s),p=-(r+s)/(r-s);else if(a===2001)g=-1/(r-s),p=-s/(r-s);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}var ys=new P,Bn=new ut,Qp=new P(0,0,0),jp=new P(1,1,1),Ri=new P,va=new P,_n=new P,nu=new ut,iu=new on;class kn{constructor(e=0,t=0,n=0,i=kn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],a=i[8],o=i[1],l=i[5],c=i[9],h=i[2],d=i[6],u=i[10];switch(t){case"XYZ":if(this._y=Math.asin(tt(a,-1,1)),Math.abs(a)<0.9999999)this._x=Math.atan2(-c,u),this._z=Math.atan2(-r,s);else this._x=Math.atan2(d,l),this._z=0;break;case"YXZ":if(this._x=Math.asin(-tt(c,-1,1)),Math.abs(c)<0.9999999)this._y=Math.atan2(a,u),this._z=Math.atan2(o,l);else this._y=Math.atan2(-h,s),this._z=0;break;case"ZXY":if(this._x=Math.asin(tt(d,-1,1)),Math.abs(d)<0.9999999)this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,l);else this._y=0,this._z=Math.atan2(o,s);break;case"ZYX":if(this._y=Math.asin(-tt(h,-1,1)),Math.abs(h)<0.9999999)this._x=Math.atan2(d,u),this._z=Math.atan2(o,s);else this._x=0,this._z=Math.atan2(-r,l);break;case"YZX":if(this._z=Math.asin(tt(o,-1,1)),Math.abs(o)<0.9999999)this._x=Math.atan2(-c,l),this._y=Math.atan2(-h,s);else this._x=0,this._y=Math.atan2(a,u);break;case"XZY":if(this._z=Math.asin(-tt(r,-1,1)),Math.abs(r)<0.9999999)this._x=Math.atan2(d,l),this._y=Math.atan2(a,s);else this._x=Math.atan2(-c,u),this._y=0;break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}if(this._order=t,n===!0)this._onChangeCallback();return this}setFromQuaternion(e,t,n){return nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return iu.setFromEuler(this),this.setFromQuaternion(iu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){if(this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0)this._order=e[3];return this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kn.DEFAULT_ORDER="XYZ";class ho{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}var em=0,su=new P,Ms=new on,ui=new ut,ya=new P,ur=new P,tm=new P,nm=new on,ru=new P(1,0,0),au=new P(0,1,0),ou=new P(0,0,1),lu={type:"added"},im={type:"removed"},Ss={type:"childadded",child:null},dl={type:"childremoved",child:null},fl=!0,pl=!0;class Pt extends vi{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();let e=new P,t=new kn,n=new on,i=new P(1,1,1);function s(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ut},normalMatrix:{value:new je}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=fl,this.matrixWorldAutoUpdate=pl,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(ru,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(ou,e)}translateOnAxis(e,t){return su.copy(e).applyQuaternion(this.quaternion),this.position.add(su.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ru,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(ou,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){if(e.isVector3)ya.copy(e);else ya.set(e,t,n);let i=this.parent;if(this.updateWorldMatrix(!0,!1),ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)ui.lookAt(ur,ya,this.up);else ui.lookAt(ya,ur,this.up);if(this.quaternion.setFromRotationMatrix(ui),i)ui.extractRotation(i.matrixWorld),Ms.setFromRotationMatrix(ui),this.quaternion.premultiply(Ms.invert())}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}if(e===this)return Ze("Object3D.add: object can't be added as a child of itself.",e),this;if(e&&e.isObject3D)e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null;else Ze("Object3D.add: object not an instance of THREE.Object3D.",e);return this}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);if(t!==-1)e.parent=null,this.children.splice(t,1),e.dispatchEvent(im),dl.child=e,this.dispatchEvent(dl),dl.child=null;return this}removeFromParent(){let e=this.parent;if(e!==null)e.remove(this);return this}clear(){return this.remove(...this.children)}attach(e){if(this.updateWorldMatrix(!0,!1),ui.copy(this.matrixWorld).invert(),e.parent!==null)e.parent.updateWorldMatrix(!0,!1),ui.multiply(e.parent.matrixWorld);return e.applyMatrix4(ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lu),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}return}getObjectsByProperty(e,t,n=[]){if(this[e]===t)n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,e,tm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ur,nm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;if(t!==null)e(t),t.traverseAncestors(e)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let{x:t,y:n,z:i}=e,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*i,s[13]+=n-s[1]*t-s[5]*n-s[9]*i,s[14]+=i-s[2]*t-s[6]*n-s[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||e){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,e=!0}let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null){if(i.updateWorldMatrix(!0,!1)===!0)n=!0}if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||n){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,n=!0}if(t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==="string",n={};if(t)e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let i={};if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0)i.userData=this.userData;if(i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null)i.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)i.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isMesh)i.count=this.count;if(this.isInstancedMesh){if(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)i.instanceColor=this.instanceColor.toJSON();if(this.morphTexture!==null)i.morphTexture=this.morphTexture.toJSON(e)}if(this.isBatchedMesh){if(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map((a)=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map((a)=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null)i.colorsTexture=this._colorsTexture.toJSON(e);if(this.boundingSphere!==null)i.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)i.boundingBox=this.boundingBox.toJSON()}function s(a,o){if(a[o.uuid]===void 0)a[o.uuid]=o.toJSON(e);return o.uuid}if(this.isScene){if(this.background){if(this.background.isColor)i.background=this.background.toJSON();else if(this.background.isTexture)i.background=this.background.toJSON(e).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)i.environment=this.environment.toJSON(e).uuid}else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let o=a.shapes;if(Array.isArray(o))for(let l=0,c=o.length;l<c;l++){let h=o[l];s(e.shapes,h)}else s(e.shapes,o)}}if(this.isSkinnedMesh){if(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let o=0,l=this.material.length;o<l;o++)a.push(s(e.materials,this.material[o]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let o=this.animations[a];i.animations.push(s(e.animations,o))}}if(t){let a=r(e.geometries),o=r(e.materials),l=r(e.textures),c=r(e.images),h=r(e.shapes),d=r(e.skeletons),u=r(e.animations),g=r(e.nodes);if(a.length>0)n.geometries=a;if(o.length>0)n.materials=o;if(l.length>0)n.textures=l;if(c.length>0)n.images=c;if(h.length>0)n.shapes=h;if(d.length>0)n.skeletons=d;if(u.length>0)n.animations=u;if(g.length>0)n.nodes=g}return n.object=i,n;function r(a){let o=[];for(let l in a){let c=a[l];delete c.metadata,o.push(c)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),fl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),pl=e}}Pt.DEFAULT_UP=new P(0,1,0);class Dt extends Pt{constructor(){super();this.isGroup=!0,this.type="Group"}}var sm={type:"move"};class Vr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(e){if(this._targetRay!==null)this._targetRay.dispatchEvent(e);if(this._grip!==null)this._grip.dispatchEvent(e);if(this._hand!==null)this._hand.dispatchEvent(e);return this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){if(this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(e,t,n){let i=null,s=null,r=null,a=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(let p of e.hand.values()){let _=t.getJointPose(p,n),f=this._getHandJoint(l,p);if(_!==null)f.matrix.fromArray(_.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=_.radius;f.visible=_!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),u=0.02,g=0.005;if(l.inputState.pinching&&d>u+g)l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this});else if(!l.inputState.pinching&&d<=u-g)l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this})}else if(o!==null&&e.gripSpace){if(s=t.getPose(e.gripSpace,n),s!==null){if(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity)o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity);else o.hasLinearVelocity=!1;if(s.angularVelocity)o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity);else o.hasAngularVelocity=!1;if(o.eventsEnabled)o.dispatchEvent({type:"gripUpdated",data:e,target:this})}}if(a!==null){if(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null)i=s;if(i!==null){if(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity)a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity);else a.hasLinearVelocity=!1;if(i.angularVelocity)a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity);else a.hasAngularVelocity=!1;this.dispatchEvent(sm)}}}if(a!==null)a.visible=i!==null;if(o!==null)o.visible=s!==null;if(l!==null)l.visible=r!==null;return this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}var Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function ml(e,t,n){if(n<0)n+=1;if(n>1)n-=1;if(n<0.16666666666666666)return e+(t-e)*6*n;if(n<0.5)return t;if(n<0.6666666666666666)return e+(t-e)*6*(0.6666666666666666-n);return e}class Me{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;if(i&&i.isColor)this.copy(i);else if(typeof i==="number")this.setHex(i);else if(typeof i==="string")this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Nc(e,1),t=tt(t,0,1),n=tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=0.5?n*(1+t):n+t-n*t,r=2*n-s;this.r=ml(r,s,e+0.3333333333333333),this.g=ml(r,s,e),this.b=ml(r,s,e-0.3333333333333333)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(s){if(s===void 0)return;if(parseFloat(s)<1)$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);else if(r===6)return this.setHex(parseInt(s,16),t);else $e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Fd[e.toLowerCase()];if(n!==void 0)this.setHex(n,t);else $e("Color: Unknown color "+e);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gi(e.r),this.g=gi(e.g),this.b=gi(e.b),this}copyLinearToSRGB(e){return this.r=Os(e.r),this.g=Os(e.g),this.b=Os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(rn.copy(this),e),Math.round(tt(rn.r*255,0,255))*65536+Math.round(tt(rn.g*255,0,255))*256+Math.round(tt(rn.b*255,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(rn.copy(this),t);let{r:n,g:i,b:s}=rn,r=Math.max(n,i,s),a=Math.min(n,i,s),o,l,c=(a+r)/2;if(a===r)o=0,l=0;else{let h=r-a;switch(l=c<=0.5?h/(r+a):h/(2-r-a),r){case n:o=(i-s)/h+(i<s?6:0);break;case i:o=(s-n)/h+2;break;case s:o=(n-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e="srgb"){ot.workingToColorSpace(rn.copy(this),e);let{r:t,g:n,b:i}=rn;if(e!=="srgb")return`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`;return`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){if(this.getHSL(zn),e.getHSL(Xi),zn.s===0)zn.h=Xi.h;if(Xi.s===0)Xi.h=zn.h;let n=Sr(zn.h,Xi.h,t),i=Sr(zn.s,Xi.s,t),s=Sr(zn.l,Xi.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var rn=new Me;Me.NAMES=Fd;class Xr{constructor(e,t=0.00025){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new Xr(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qr extends Pt{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);if(this.fog!==null)t.object.fog=this.fog.toJSON();return t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}var Hn=new P,di=new P,gl=new P,fi=new P,bs=new P,Es=new P,cu=new P,xl=new P,_l=new P,vl=new P,yl=new Tt,Ml=new Tt,Sl=new Tt;class ti{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let s=i.lengthSq();if(s>0)return i.multiplyScalar(1/Math.sqrt(s));return i.set(0,0,0)}static getBarycoord(e,t,n,i,s){Hn.subVectors(i,t),di.subVectors(n,t),gl.subVectors(e,t);let r=Hn.dot(Hn),a=Hn.dot(di),o=Hn.dot(gl),l=di.dot(di),c=di.dot(gl),h=r*l-a*a;if(h===0)return s.set(0,0,0),null;let d=1/h,u=(l*o-a*c)*d,g=(r*c-a*o)*d;return s.set(1-u-g,g,u)}static containsPoint(e,t,n,i){if(this.getBarycoord(e,t,n,i,fi)===null)return!1;return fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,i,s,r,a,o){if(this.getBarycoord(e,t,n,i,fi)===null){if(o.x=0,o.y=0,"z"in o)o.z=0;if("w"in o)o.w=0;return null}return o.setScalar(0),o.addScaledVector(s,fi.x),o.addScaledVector(r,fi.y),o.addScaledVector(a,fi.z),o}static getInterpolatedAttribute(e,t,n,i,s,r){return yl.setScalar(0),Ml.setScalar(0),Sl.setScalar(0),yl.fromBufferAttribute(e,t),Ml.fromBufferAttribute(e,n),Sl.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(yl,s.x),r.addScaledVector(Ml,s.y),r.addScaledVector(Sl,s.z),r}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),di.subVectors(e,t),Hn.cross(di).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),di.subVectors(this.a,this.b),Hn.cross(di).length()*0.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return ti.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,s=this.c,r,a;bs.subVectors(i,n),Es.subVectors(s,n),xl.subVectors(e,n);let o=bs.dot(xl),l=Es.dot(xl);if(o<=0&&l<=0)return t.copy(n);_l.subVectors(e,i);let c=bs.dot(_l),h=Es.dot(_l);if(c>=0&&h<=c)return t.copy(i);let d=o*h-c*l;if(d<=0&&o>=0&&c<=0&&o-c>0)return r=o/(o-c),t.copy(n).addScaledVector(bs,r);vl.subVectors(e,s);let u=bs.dot(vl),g=Es.dot(vl);if(g>=0&&u<=g)return t.copy(s);let p=u*l-o*g;if(p<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Es,a);let _=c*g-u*h;if(_<=0&&h-c>=0&&u-g>=0)return cu.subVectors(s,i),a=(h-c)/(h-c+(u-g)),t.copy(i).addScaledVector(cu,a);let f=1/(_+p+d);return r=p*f,a=d*f,t.copy(n).addScaledVector(bs,r).addScaledVector(Es,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qn{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(0.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,a=s.count;r<a;r++){if(e.isMesh===!0)e.getVertexPosition(r,Gn);else Gn.fromBufferAttribute(s,r);Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn)}else{if(e.boundingBox!==void 0){if(e.boundingBox===null)e.computeBoundingBox();Ma.copy(e.boundingBox)}else{if(n.boundingBox===null)n.computeBoundingBox();Ma.copy(n.boundingBox)}Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){if(e.isEmpty())return!1;return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;if(e.normal.x>0)t=e.normal.x*this.min.x,n=e.normal.x*this.max.x;else t=e.normal.x*this.max.x,n=e.normal.x*this.min.x;if(e.normal.y>0)t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y;else t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y;if(e.normal.z>0)t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z;else t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z;return t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;if(this.getCenter(dr),Sa.subVectors(this.max,dr),Ts.subVectors(e.a,dr),ws.subVectors(e.b,dr),As.subVectors(e.c,dr),!bl(rm,Ts,ws,As,Sa))return!1;Ci.subVectors(ws,Ts),Ii.subVectors(As,ws),qi.subVectors(Ts,As);let t=[0,-Ci.z,Ci.y,0,-Ii.z,Ii.y,0,-qi.z,qi.y,Ci.z,0,-Ci.x,Ii.z,0,-Ii.x,qi.z,0,-qi.x,-Ci.y,Ci.x,0,-Ii.y,Ii.x,0,-qi.y,qi.x,0];if(!bl(t,Ts,ws,As,Sa))return!1;return ba.crossVectors(Ci,Ii),t=[ba.x,ba.y,ba.z],bl(t,Ts,ws,As,Sa)}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){if(this.isEmpty())e.makeEmpty();else this.getCenter(e.center),e.radius=this.getSize(Gn).length()*0.5;return e}intersect(e){if(this.min.max(e.min),this.max.min(e.max),this.isEmpty())this.makeEmpty();return this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){if(this.isEmpty())return this;return pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}var pi=[new P,new P,new P,new P,new P,new P,new P,new P],Gn=new P,Ma=new qn,Ts=new P,ws=new P,As=new P,Ci=new P,Ii=new P,qi=new P,dr=new P,Sa=new P,ba=new P,Yi=new P,rm=[1,0,0,0,1,0,0,0,1];function bl(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){Yi.fromArray(e,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=n.dot(Yi),h=i.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kt=new P,Ea=new ne,am=0;class At extends vi{constructor(e,t,n=!1){super();if(Array.isArray(e))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?lo(e):void 0}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];if(this.normalized)t=this._denormalize(t);return t}setX(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];if(this.normalized)t=this._denormalize(t);return t}setY(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];if(this.normalized)t=this._denormalize(t);return t}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];if(this.normalized)t=this._denormalize(t);return t}setW(e,t){if(this.normalized)t=this._normalize(t);return this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e*=this.itemSize,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dc(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uc(e,this.array)}}class Yr extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zr extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ke extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}}var om=new qn,fr=new P,El=new P;class ii{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;if(t!==void 0)n.copy(t);else om.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);if(t.copy(e),n>this.radius*this.radius)t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center);return t}getBoundingBox(e){if(this.isEmpty())return e.makeEmpty(),e;return e.set(this.center,this.center),e.expandByScalar(this.radius),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;fr.subVectors(e,this.center);let t=fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*0.5;this.center.addScaledVector(fr,i/n),this.radius+=i}return this}union(e){if(e.isEmpty())return this;if(this.isEmpty())return this.copy(e),this;if(this.center.equals(e.center)===!0)this.radius=Math.max(this.radius,e.radius);else El.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(fr.copy(e.center).add(El)),this.expandByPoint(fr.copy(e.center).sub(El));return this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}var lm=0,An=new ut,Tl=new Pt,Rs=new P,vn=new qn,pr=new qn,Qn=new P,Ta=new P,wa=new P;class ct extends vi{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){if(Array.isArray(e))this.index=new((Pp(e))?Zr:Yr)(e,1);else this.index=e;return this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;if(t!==void 0)t.applyMatrix4(e),t.needsUpdate=!0;let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;if(i!==void 0)i.transformDirection(e),i.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Tl.lookAt(e),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ke(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}if(e.length>t.count)$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");t.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new qn;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let s=t[n];if(vn.setFromBufferAttribute(s),this.morphTargetsRelative)Ta.addVectors(this.boundingBox.min,vn.min),wa.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ta),this.boundingBox.expandByPoint(wa);else this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new ii;let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(e),t)for(let s=0,r=t.length;s<r;s++){let a=t[s];if(pr.setFromBufferAttribute(a),this.morphTargetsRelative)Ta.addVectors(vn.min,pr.min),wa.addVectors(vn.max,pr.max),vn.expandByPoint(Ta),vn.expandByPoint(wa);else vn.expandByPoint(pr.min),vn.expandByPoint(pr.max)}vn.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Qn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Qn));if(t)for(let s=0,r=t.length;s<r;s++){let a=t[s],o=this.morphTargetsRelative;for(let l=0,c=a.count;l<c;l++){if(Qn.fromBufferAttribute(a,l),o)Rs.fromBufferAttribute(e,l),Qn.add(Rs);i=Math.max(i,n.distanceToSquared(Qn))}}if(this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius))Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:n,normal:i,uv:s}=t,r=this.getAttribute("tangent");if(r===void 0||r.count!==n.count)r=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",r);let a=[],o=[],l=new Uint8Array(n.count);for(let v=0;v<n.count;v++)a[v]=new P,o[v]=new P;let c=new P,h=new P,d=new P,u=new ne,g=new ne,p=new ne,_=new P,f=new P;function m(v,A,U){l[v]=l[A]=l[U]=1,c.fromBufferAttribute(n,v),h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,U),u.fromBufferAttribute(s,v),g.fromBufferAttribute(s,A),p.fromBufferAttribute(s,U),h.sub(c),d.sub(c),g.sub(u),p.sub(u);let C=1/(g.x*p.y-p.x*g.y);if(!isFinite(C))return;_.copy(h).multiplyScalar(p.y).addScaledVector(d,-g.y).multiplyScalar(C),f.copy(d).multiplyScalar(g.x).addScaledVector(h,-p.x).multiplyScalar(C),a[v].add(_),a[A].add(_),a[U].add(_),o[v].add(f),o[A].add(f),o[U].add(f)}let S=this.groups;if(S.length===0)S=[{start:0,count:e.count}];for(let v=0,A=S.length;v<A;++v){let U=S[v],{start:C,count:O}=U;for(let L=C,I=Math.min(e.count,C+O);L<I;L+=3)m(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let E=new P,y=new P,T=new P,w=new P;function x(v){T.fromBufferAttribute(i,v),w.copy(T);let A=a[v];if(E.copy(A),E.sub(T.multiplyScalar(T.dot(A))).normalize(),E.lengthSq()===0){if(Math.abs(w.x)<0.9)E.set(1,0,0);else E.set(0,1,0);E.crossVectors(w,E).normalize()}y.crossVectors(w,A);let C=y.dot(o[v])<0?-1:1;r.setXYZW(v,E.x,E.y,E.z,C)}for(let v=0,A=n.count;v<A;++v)if(l[v])x(v);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let i=new P,s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P;if(e)for(let d=0,u=e.count;d<u;d+=3){let g=e.getX(d+0),p=e.getX(d+1),_=e.getX(d+2);i.fromBufferAttribute(t,g),s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),a.fromBufferAttribute(n,g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),a.add(c),o.add(c),l.add(c),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let d=0,u=t.count;d<u;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),r.fromBufferAttribute(t,d+2),c.subVectors(r,s),h.subVectors(i,s),c.cross(h),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qn.fromBufferAttribute(e,t),Qn.normalize(),e.setXYZ(t,Qn.x,Qn.y,Qn.z)}toNonIndexed(){function e(a,o){let{array:l,itemSize:c,normalized:h}=a,d=new l.constructor(o.length*c),u=0,g=0;for(let p=0,_=o.length;p<_;p++){if(a.isInterleavedBufferAttribute)u=o[p]*a.data.stride+a.offset;else u=o[p]*c;for(let f=0;f<c;f++)d[g++]=l[u++]}return new At(d,c,h)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new ct,n=this.index.array,i=this.attributes;for(let a in i){let o=i[a],l=e(o,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let o=[],l=s[a];for(let c=0,h=l.length;c<h;c++){let d=l[c],u=e(d,n);o.push(u)}t.morphAttributes[a]=o}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let a=0,o=r.length;a<o;a++){let l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0)e.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)if(o[l]!==void 0)e[l]=o[l];return e}e.data={attributes:{}};let t=this.index;if(t!==null)e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)};let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let i={},s=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],c=[];for(let h=0,d=l.length;h<d;h++){let u=l[h];c.push(u.toJSON(e.data))}if(c.length>0)i[o]=c,s=!0}if(s)e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;if(r.length>0)e.data.groups=JSON.parse(JSON.stringify(r));let a=this.boundingSphere;if(a!==null)e.data.boundingSphere=a.toJSON();return e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;if(n!==null)this.setIndex(n.clone());let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let s=e.morphAttributes;for(let l in s){let c=[],h=s[l];for(let d=0,u=h.length;d<u;d++)c.push(h[d].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let l=0,c=r.length;l<c;l++){let h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;if(a!==null)this.boundingBox=a.clone();let o=e.boundingSphere;if(o!==null)this.boundingSphere=o.clone();return this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class uo{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){if(e===!0)this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,s=this.stride;i<s;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=hu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=this.array.slice(0).buffer;let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){if(e.arrayBuffers===void 0)e.arrayBuffers={};let t=hu(this.array);if(e.arrayBuffers[t]===void 0)e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function hu(e){if(e.buffer._uuid===void 0)e.buffer._uuid=yi();if(e.byteOffset===0&&e.byteLength===e.buffer.byteLength)return e.buffer._uuid;return e.buffer._uuid+":"+e.byteOffset+":"+e.byteLength}var dn=new P;class Hs{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?lo(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];if(this.normalized)n=this._denormalize(n);return n}setComponent(e,t,n){if(this.normalized)n=this._normalize(n);return this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){if(this.normalized)t=this._normalize(t);return this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];if(this.normalized)t=this._denormalize(t);return t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];if(this.normalized)t=this._denormalize(t);return t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];if(this.normalized)t=this._denormalize(t);return t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];if(this.normalized)t=this._denormalize(t);return t}setXY(e,t,n){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n);return this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,s){if(e=e*this.data.stride+this.offset,this.normalized)t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),s=this._normalize(s);return this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.clone(e);return new Hs(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(e){if(e===void 0){wr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[i+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else{if(e.interleavedBuffers===void 0)e.interleavedBuffers={};if(e.interleavedBuffers[this.data.uuid]===void 0)e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Dc(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Uc(e,this.data.array)}}var wl=new P,cm=new P,hm=new je;class ei{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=wl.subVectors(n,t).cross(cm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(wl),s=this.normal.dot(i);if(s===0){if(this.distanceToPoint(e.start)===0)return t.copy(e.start);return null}let r=-(e.start.dot(this.normal)+this.constant)/s;if(n===!0&&(r<0||r>1))return null;return t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),i=this.coplanarPoint(wl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}var um=0;class Yn extends vi{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){if(this._alphaTest>0!==e>0)this.version++;this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e===void 0)return;for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}if(i&&i.isColor)i.set(n);else if(i&&i.isVector2&&(n&&n.isVector2)||i&&i.isEuler&&(n&&n.isEuler)||i&&i.isVector3&&(n&&n.isVector3))i.copy(n);else this[t]=n}}toJSON(e){let t=e===void 0||typeof e==="string";if(t)e={textures:{},images:{}};let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor)n.color=this.color.getHex();if(this.roughness!==void 0)n.roughness=this.roughness;if(this.metalness!==void 0)n.metalness=this.metalness;if(this.sheen!==void 0)n.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)n.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)n.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)n.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)n.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)n.specular=this.specular.getHex();if(this.specularIntensity!==void 0)n.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)n.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)n.shininess=this.shininess;if(this.clearcoat!==void 0)n.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)n.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)n.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid;if(this.dispersion!==void 0)n.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)n.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)n.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)n.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid;if(this.anisotropy!==void 0)n.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)n.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid;if(this.map&&this.map.isTexture)n.map=this.map.toJSON(e).uuid;if(this.matcap&&this.matcap.isTexture)n.matcap=this.matcap.toJSON(e).uuid;if(this.alphaMap&&this.alphaMap.isTexture)n.alphaMap=this.alphaMap.toJSON(e).uuid;if(this.lightMap&&this.lightMap.isTexture)n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)n.roughnessMap=this.roughnessMap.toJSON(e).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)n.metalnessMap=this.metalnessMap.toJSON(e).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)n.emissiveMap=this.emissiveMap.toJSON(e).uuid;if(this.specularMap&&this.specularMap.isTexture)n.specularMap=this.specularMap.toJSON(e).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)n.specularColorMap=this.specularColorMap.toJSON(e).uuid;if(this.envMap&&this.envMap.isTexture){if(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0)n.combine=this.combine}if(this.envMapRotation!==void 0)n.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)n.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)n.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)n.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)n.gradientMap=this.gradientMap.toJSON(e).uuid;if(this.transmission!==void 0)n.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)n.transmissionMap=this.transmissionMap.toJSON(e).uuid;if(this.thickness!==void 0)n.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)n.thicknessMap=this.thicknessMap.toJSON(e).uuid;if(this.attenuationDistance!==void 0)n.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)n.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)n.size=this.size;if(this.sizeAttenuation!==void 0)n.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)n.clippingPlanes=this.clippingPlanes.map((s)=>s.toJSON());if(this.rotation!==void 0)n.rotation=this.rotation;if(this.depthPacking!==void 0)n.depthPacking=this.depthPacking;if(this.linewidth!==void 0)n.linewidth=this.linewidth;if(this.linecap!==void 0)n.linecap=this.linecap;if(this.linejoin!==void 0)n.linejoin=this.linejoin;if(this.dashSize!==void 0)n.dashSize=this.dashSize;if(this.gapSize!==void 0)n.gapSize=this.gapSize;if(this.scale!==void 0)n.scale=this.scale;if(this.wireframe!==void 0)n.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)n.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)n.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)n.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)n.flatShading=this.flatShading;if(this.fog!==void 0)n.fog=this.fog;if(Object.keys(this.userData).length>0)n.userData=this.userData;function i(s){let r=[];for(let a in s){let o=s[a];delete o.metadata,r.push(o)}return r}if(t){let s=i(e.textures),r=i(e.images);if(s.length>0)n.textures=s;if(r.length>0)n.images=r}return n}fromJSON(e,t){if(e.uuid!==void 0)this.uuid=e.uuid;if(e.name!==void 0)this.name=e.name;if(e.color!==void 0&&this.color!==void 0)this.color.setHex(e.color);if(e.roughness!==void 0)this.roughness=e.roughness;if(e.metalness!==void 0)this.metalness=e.metalness;if(e.sheen!==void 0)this.sheen=e.sheen;if(e.sheenColor!==void 0)this.sheenColor=new Me().setHex(e.sheenColor);if(e.sheenRoughness!==void 0)this.sheenRoughness=e.sheenRoughness;if(e.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(e.emissive);if(e.specular!==void 0&&this.specular!==void 0)this.specular.setHex(e.specular);if(e.specularIntensity!==void 0)this.specularIntensity=e.specularIntensity;if(e.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(e.specularColor);if(e.shininess!==void 0)this.shininess=e.shininess;if(e.clearcoat!==void 0)this.clearcoat=e.clearcoat;if(e.clearcoatRoughness!==void 0)this.clearcoatRoughness=e.clearcoatRoughness;if(e.diffuseRoughness!==void 0)this.diffuseRoughness=e.diffuseRoughness;if(e.dispersion!==void 0)this.dispersion=e.dispersion;if(e.retroreflectivity!==void 0)this.retroreflectivity=e.retroreflectivity;if(e.iridescence!==void 0)this.iridescence=e.iridescence;if(e.iridescenceIOR!==void 0)this.iridescenceIOR=e.iridescenceIOR;if(e.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum;if(e.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum;if(e.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1];if(e.transmission!==void 0)this.transmission=e.transmission;if(e.thickness!==void 0)this.thickness=e.thickness;if(e.attenuationDistance!==void 0)this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance;if(e.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(e.attenuationColor);if(e.anisotropy!==void 0)this.anisotropy=e.anisotropy;if(e.anisotropyRotation!==void 0)this.anisotropyRotation=e.anisotropyRotation;if(e.fog!==void 0)this.fog=e.fog;if(e.flatShading!==void 0)this.flatShading=e.flatShading;if(e.blending!==void 0)this.blending=e.blending;if(e.combine!==void 0)this.combine=e.combine;if(e.side!==void 0)this.side=e.side;if(e.shadowSide!==void 0)this.shadowSide=e.shadowSide;if(e.opacity!==void 0)this.opacity=e.opacity;if(e.transparent!==void 0)this.transparent=e.transparent;if(e.alphaTest!==void 0)this.alphaTest=e.alphaTest;if(e.alphaHash!==void 0)this.alphaHash=e.alphaHash;if(e.depthFunc!==void 0)this.depthFunc=e.depthFunc;if(e.depthTest!==void 0)this.depthTest=e.depthTest;if(e.depthWrite!==void 0)this.depthWrite=e.depthWrite;if(e.colorWrite!==void 0)this.colorWrite=e.colorWrite;if(e.clippingPlanes!==void 0)this.clippingPlanes=e.clippingPlanes.map((n)=>new ei().fromJSON(n));if(e.clipIntersection!==void 0)this.clipIntersection=e.clipIntersection;if(e.clipShadows!==void 0)this.clipShadows=e.clipShadows;if(e.depthPacking!==void 0)this.depthPacking=e.depthPacking;if(e.blendSrc!==void 0)this.blendSrc=e.blendSrc;if(e.blendDst!==void 0)this.blendDst=e.blendDst;if(e.blendEquation!==void 0)this.blendEquation=e.blendEquation;if(e.blendSrcAlpha!==void 0)this.blendSrcAlpha=e.blendSrcAlpha;if(e.blendDstAlpha!==void 0)this.blendDstAlpha=e.blendDstAlpha;if(e.blendEquationAlpha!==void 0)this.blendEquationAlpha=e.blendEquationAlpha;if(e.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(e.blendColor);if(e.blendAlpha!==void 0)this.blendAlpha=e.blendAlpha;if(e.stencilWriteMask!==void 0)this.stencilWriteMask=e.stencilWriteMask;if(e.stencilFunc!==void 0)this.stencilFunc=e.stencilFunc;if(e.stencilRef!==void 0)this.stencilRef=e.stencilRef;if(e.stencilFuncMask!==void 0)this.stencilFuncMask=e.stencilFuncMask;if(e.stencilFail!==void 0)this.stencilFail=e.stencilFail;if(e.stencilZFail!==void 0)this.stencilZFail=e.stencilZFail;if(e.stencilZPass!==void 0)this.stencilZPass=e.stencilZPass;if(e.stencilWrite!==void 0)this.stencilWrite=e.stencilWrite;if(e.wireframe!==void 0)this.wireframe=e.wireframe;if(e.wireframeLinewidth!==void 0)this.wireframeLinewidth=e.wireframeLinewidth;if(e.wireframeLinecap!==void 0)this.wireframeLinecap=e.wireframeLinecap;if(e.wireframeLinejoin!==void 0)this.wireframeLinejoin=e.wireframeLinejoin;if(e.rotation!==void 0)this.rotation=e.rotation;if(e.linewidth!==void 0)this.linewidth=e.linewidth;if(e.linecap!==void 0)this.linecap=e.linecap;if(e.linejoin!==void 0)this.linejoin=e.linejoin;if(e.dashSize!==void 0)this.dashSize=e.dashSize;if(e.gapSize!==void 0)this.gapSize=e.gapSize;if(e.scale!==void 0)this.scale=e.scale;if(e.polygonOffset!==void 0)this.polygonOffset=e.polygonOffset;if(e.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=e.polygonOffsetFactor;if(e.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=e.polygonOffsetUnits;if(e.dithering!==void 0)this.dithering=e.dithering;if(e.alphaToCoverage!==void 0)this.alphaToCoverage=e.alphaToCoverage;if(e.premultipliedAlpha!==void 0)this.premultipliedAlpha=e.premultipliedAlpha;if(e.forceSinglePass!==void 0)this.forceSinglePass=e.forceSinglePass;if(e.allowOverride!==void 0)this.allowOverride=e.allowOverride;if(e.visible!==void 0)this.visible=e.visible;if(e.toneMapped!==void 0)this.toneMapped=e.toneMapped;if(e.userData!==void 0)this.userData=e.userData;if(e.vertexColors!==void 0)if(typeof e.vertexColors==="number")this.vertexColors=e.vertexColors>0;else this.vertexColors=e.vertexColors;if(e.size!==void 0)this.size=e.size;if(e.sizeAttenuation!==void 0)this.sizeAttenuation=e.sizeAttenuation;if(e.map!==void 0)this.map=t[e.map]||null;if(e.matcap!==void 0)this.matcap=t[e.matcap]||null;if(e.alphaMap!==void 0)this.alphaMap=t[e.alphaMap]||null;if(e.bumpMap!==void 0)this.bumpMap=t[e.bumpMap]||null;if(e.bumpScale!==void 0)this.bumpScale=e.bumpScale;if(e.normalMap!==void 0)this.normalMap=t[e.normalMap]||null;if(e.normalMapType!==void 0)this.normalMapType=e.normalMapType;if(e.normalScale!==void 0){let n=e.normalScale;if(Array.isArray(n)===!1)n=[n,n];this.normalScale=new ne().fromArray(n)}if(e.displacementMap!==void 0)this.displacementMap=t[e.displacementMap]||null;if(e.displacementScale!==void 0)this.displacementScale=e.displacementScale;if(e.displacementBias!==void 0)this.displacementBias=e.displacementBias;if(e.roughnessMap!==void 0)this.roughnessMap=t[e.roughnessMap]||null;if(e.metalnessMap!==void 0)this.metalnessMap=t[e.metalnessMap]||null;if(e.emissiveMap!==void 0)this.emissiveMap=t[e.emissiveMap]||null;if(e.emissiveIntensity!==void 0)this.emissiveIntensity=e.emissiveIntensity;if(e.specularMap!==void 0)this.specularMap=t[e.specularMap]||null;if(e.specularIntensityMap!==void 0)this.specularIntensityMap=t[e.specularIntensityMap]||null;if(e.specularColorMap!==void 0)this.specularColorMap=t[e.specularColorMap]||null;if(e.envMap!==void 0)this.envMap=t[e.envMap]||null;if(e.envMapRotation!==void 0)this.envMapRotation.fromArray(e.envMapRotation);if(e.envMapIntensity!==void 0)this.envMapIntensity=e.envMapIntensity;if(e.reflectivity!==void 0)this.reflectivity=e.reflectivity;if(e.refractionRatio!==void 0)this.refractionRatio=e.refractionRatio;if(e.lightMap!==void 0)this.lightMap=t[e.lightMap]||null;if(e.lightMapIntensity!==void 0)this.lightMapIntensity=e.lightMapIntensity;if(e.aoMap!==void 0)this.aoMap=t[e.aoMap]||null;if(e.aoMapIntensity!==void 0)this.aoMapIntensity=e.aoMapIntensity;if(e.gradientMap!==void 0)this.gradientMap=t[e.gradientMap]||null;if(e.clearcoatMap!==void 0)this.clearcoatMap=t[e.clearcoatMap]||null;if(e.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null;if(e.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null;if(e.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale);if(e.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null;if(e.iridescenceMap!==void 0)this.iridescenceMap=t[e.iridescenceMap]||null;if(e.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null;if(e.transmissionMap!==void 0)this.transmissionMap=t[e.transmissionMap]||null;if(e.thicknessMap!==void 0)this.thicknessMap=t[e.thicknessMap]||null;if(e.anisotropyMap!==void 0)this.anisotropyMap=t[e.anisotropyMap]||null;if(e.sheenColorMap!==void 0)this.sheenColorMap=t[e.sheenColorMap]||null;if(e.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){if(e===!0)this.version++}}class $r extends Yn{constructor(e){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Cs,mr=new P,Is=new P,Ps=new P,Ls=new ne,gr=new ne,Od=new ut,Aa=new P,xr=new P,Ra=new P,uu=new ne,Al=new ne,du=new ne;class fo extends Pt{constructor(e=new $r){super();if(this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new ct;let t=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),n=new uo(t,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Hs(n,3,0,!1)),Cs.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Cs,this.material=e,this.center=new ne(0.5,0.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){if(e.camera===null)Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(Is.setFromMatrixScale(this.matrixWorld),Od.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)Is.multiplyScalar(-Ps.z);let n=this.material.rotation,i,s;if(n!==0)s=Math.cos(n),i=Math.sin(n);let r=this.center;Ca(Aa.set(-0.5,-0.5,0),Ps,r,Is,i,s),Ca(xr.set(0.5,-0.5,0),Ps,r,Is,i,s),Ca(Ra.set(0.5,0.5,0),Ps,r,Is,i,s),uu.set(0,0),Al.set(1,0),du.set(1,1);let a=e.ray.intersectTriangle(Aa,xr,Ra,!1,mr);if(a===null){if(Ca(xr.set(-0.5,0.5,0),Ps,r,Is,i,s),Al.set(0,1),a=e.ray.intersectTriangle(Aa,Ra,xr,!1,mr),a===null)return}let o=e.ray.origin.distanceTo(mr);if(o<e.near||o>e.far)return;t.push({distance:o,point:mr.clone(),uv:ti.getInterpolation(mr,Aa,xr,Ra,uu,Al,du,new ne),face:null,object:this})}copy(e,t){if(super.copy(e,t),e.center!==void 0)this.center.copy(e.center);return this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ca(e,t,n,i,s,r){if(Ls.subVectors(e,n).addScalar(0.5).multiply(i),s!==void 0)gr.x=r*Ls.x-s*Ls.y,gr.y=s*Ls.x+r*Ls.y;else gr.copy(Ls);e.copy(t),e.x+=gr.x,e.y+=gr.y,e.applyMatrix4(Od)}var mi=new P,Rl=new P,Ia=new P,Pa=new P;class po{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);if(n<0)return t.copy(this.origin);return t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=mi.subVectors(e,this.origin).dot(this.direction);if(t<0)return this.origin.distanceToSquared(e);return mi.copy(this.origin).addScaledVector(this.direction,t),mi.distanceToSquared(e)}distanceSqToSegment(e,t,n,i){Rl.copy(e).add(t).multiplyScalar(0.5),Ia.copy(t).sub(e).normalize(),Pa.copy(this.origin).sub(Rl);let s=e.distanceTo(t)*0.5,r=-this.direction.dot(Ia),a=Pa.dot(this.direction),o=-Pa.dot(Ia),l=Pa.lengthSq(),c=Math.abs(1-r*r),h,d,u,g;if(c>0)if(h=r*o-a,d=r*a-o,g=s*c,h>=0)if(d>=-g)if(d<=g){let p=1/c;h*=p,d*=p,u=h*(h+r*d+2*a)+d*(r*h+d+2*o)+l}else d=s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else d=-s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;else if(d<=-g)h=Math.max(0,-(-r*s+a)),d=h>0?-s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else if(d<=g)h=0,d=Math.min(Math.max(-s,-o),s),u=d*(d+2*o)+l;else h=Math.max(0,-(r*s+a)),d=h>0?s:Math.min(Math.max(-s,-o),s),u=-h*h+d*(d+2*o)+l;else d=r>0?-s:s,h=Math.max(0,-(r*d+a)),u=-h*h+d*(d+2*o)+l;if(n)n.copy(this.origin).addScaledVector(this.direction,h);if(i)i.copy(Rl).addScaledVector(Ia,d);return u}intersectSphere(e,t){if(e.radius<0)return null;mi.subVectors(e.center,this.origin);let n=mi.dot(this.direction),i=mi.dot(mi)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),a=n-r,o=n+r;if(o<0)return null;if(a<0)return this.at(o,t);return this.at(a,t)}intersectsSphere(e){if(e.radius<0)return!1;return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0){if(e.distanceToPoint(this.origin)===0)return 0;return null}let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);if(n===null)return null;return this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);if(t===0)return!0;if(e.normal.dot(this.direction)*t<0)return!0;return!1}intersectBox(e,t){let n,i,s,r,a,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;if(l>=0)n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l;else n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l;if(c>=0)s=(e.min.y-d.y)*c,r=(e.max.y-d.y)*c;else s=(e.max.y-d.y)*c,r=(e.min.y-d.y)*c;if(n>r||s>i)return null;if(s>n||isNaN(n))n=s;if(r<i||isNaN(i))i=r;if(h>=0)a=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h;else a=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h;if(n>o||a>i)return null;if(a>n||n!==n)n=a;if(o<i||i!==i)i=o;if(i<0)return null;return this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,mi)!==null}intersectTriangle(e,t,n,i,s){let r=this.origin,a=this.direction,{x:o,y:l,z:c}=a,h=e.x-r.x,d=e.y-r.y,u=e.z-r.z,g=t.x-r.x,p=t.y-r.y,_=t.z-r.z,f=n.x-r.x,m=n.y-r.y,S=n.z-r.z,E=Math.abs(o),y=Math.abs(l),T=Math.abs(c),w,x,v,A,U,C,O,L,I,G,W,B;if(E>=y&&E>=T)if(v=o,C=h,I=g,B=f,o>=0)w=l,x=c,A=d,U=u,O=p,L=_,G=m,W=S;else w=c,x=l,A=u,U=d,O=_,L=p,G=S,W=m;else if(y>=T)if(v=l,C=d,I=p,B=m,l>=0)w=c,x=o,A=u,U=h,O=_,L=g,G=S,W=f;else w=o,x=c,A=h,U=u,O=g,L=_,G=f,W=S;else if(v=c,C=u,I=_,B=S,c>=0)w=o,x=l,A=h,U=d,O=g,L=p,G=f,W=m;else w=l,x=o,A=d,U=h,O=p,L=g,G=m,W=f;if(v===0)return null;let J=w/v,q=x/v,z=1/v,ee=A-J*C,ae=U-q*C,Z=O-J*I,se=L-q*I,be=G-J*B,De=W-q*B,ze=be*se-De*Z,H=ee*De-ae*be,Se=Z*ae-se*ee;if(i){if(ze<0||H<0||Se<0)return null}else if((ze<0||H<0||Se<0)&&(ze>0||H>0||Se>0))return null;let ge=ze+H+Se;if(ge===0)return null;let ue=z*(ze*C+H*I+Se*B);if(ge>0?ue<0:ue>0)return null;return this.at(ue/ge,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut extends Yn{constructor(e){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}var fu=new ut,Zi=new po,La=new ii,pu=new P,Na=new P,Da=new P,Ua=new P,mu=new P,gu=new P,xu=new P,Fa=new ne,Oa=new ne,Ba=new ne,Cl=new Tt,za=new Tt,_u=new P,Ha=new P;class nt extends Pt{constructor(e=new ct,t=new Ut){super();this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let i=this.geometry,s=i.attributes[e],r=i.morphAttributes[e],a=i.morphTargetsRelative;n.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){za.setScalar(0);for(let l=0,c=r.length;l<c;l++){let h=o[l];if(h===0)continue;if(Cl.fromBufferAttribute(r[l],t),a)za.addScaledVector(Cl,h);else za.addScaledVector(Cl.sub(n),h)}n.add(za)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,s=this.matrixWorld;if(i===void 0)return;if(n.boundingSphere===null)n.computeBoundingSphere();if(La.copy(n.boundingSphere),La.applyMatrix4(s),Zi.copy(e.ray).recast(e.near),La.containsPoint(Zi.origin)===!1){if(Zi.intersectSphere(La,pu)===null)return;if(Zi.origin.distanceToSquared(pu)>(e.far-e.near)**2)return}if(fu.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(fu),n.boundingBox!==null){if(Zi.intersectsBox(n.boundingBox)===!1)return}this._computeIntersections(e,t,Zi)}_computeIntersections(e,t,n){let i,s=this.geometry,r=this.material,a=s.index,o=s.attributes.position,l=s.attributes.uv,c=s.attributes.uv1,h=s.attributes.normal,{groups:d,drawRange:u}=s;if(a!==null)if(Array.isArray(r))for(let g=0,p=d.length;g<p;g++){let _=d[g],f=r[_.materialIndex],m=Math.max(_.start,u.start),S=Math.min(a.count,Math.min(_.start+_.count,u.start+u.count));for(let E=m,y=S;E<y;E+=3){let T=a.getX(E),w=a.getX(E+1),x=a.getX(E+2);if(i=Ga(this,f,e,n,l,c,h,T,w,x),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),p=Math.min(a.count,u.start+u.count);for(let _=g,f=p;_<f;_+=3){let m=a.getX(_),S=a.getX(_+1),E=a.getX(_+2);if(i=Ga(this,r,e,n,l,c,h,m,S,E),i)i.faceIndex=Math.floor(_/3),t.push(i)}}else if(o!==void 0)if(Array.isArray(r))for(let g=0,p=d.length;g<p;g++){let _=d[g],f=r[_.materialIndex],m=Math.max(_.start,u.start),S=Math.min(o.count,Math.min(_.start+_.count,u.start+u.count));for(let E=m,y=S;E<y;E+=3){let T=E,w=E+1,x=E+2;if(i=Ga(this,f,e,n,l,c,h,T,w,x),i)i.faceIndex=Math.floor(E/3),i.face.materialIndex=_.materialIndex,t.push(i)}}else{let g=Math.max(0,u.start),p=Math.min(o.count,u.start+u.count);for(let _=g,f=p;_<f;_+=3){let m=_,S=_+1,E=_+2;if(i=Ga(this,r,e,n,l,c,h,m,S,E),i)i.faceIndex=Math.floor(_/3),t.push(i)}}}}function dm(e,t,n,i,s,r,a,o){let l;if(t.side===1)l=i.intersectTriangle(a,r,s,!0,o);else l=i.intersectTriangle(s,r,a,t.side===0,o);if(l===null)return null;Ha.copy(o),Ha.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Ha);if(c<n.near||c>n.far)return null;return{distance:c,point:Ha.clone(),object:e}}function Ga(e,t,n,i,s,r,a,o,l,c){e.getVertexAttribute("position",o,Na),e.getVertexAttribute("position",l,Da),e.getVertexAttribute("position",c,Ua);let h=dm(e,t,n,i,Na,Da,Ua,_u);if(h){let d=new P;if(ti.getBarycoord(_u,Na,Da,Ua,d),s)e.getVertexAttribute("uv",o,Fa),e.getVertexAttribute("uv",l,Oa),e.getVertexAttribute("uv",c,Ba),h.uv=new ne().addScaledVector(Fa,d.x).addScaledVector(Oa,d.y).addScaledVector(Ba,d.z);if(r)e.getVertexAttribute("uv1",o,Fa),e.getVertexAttribute("uv1",l,Oa),e.getVertexAttribute("uv1",c,Ba),h.uv1=new ne().addScaledVector(Fa,d.x).addScaledVector(Oa,d.y).addScaledVector(Ba,d.z);if(a){if(e.getVertexAttribute("normal",o,mu),e.getVertexAttribute("normal",l,gu),e.getVertexAttribute("normal",c,xu),h.normal=new P().addScaledVector(mu,d.x).addScaledVector(gu,d.y).addScaledVector(xu,d.z),h.normal.dot(i.direction)>0)h.normal.multiplyScalar(-1)}let u={a:o,b:l,c,normal:new P,materialIndex:0};ti.getNormal(Na,Da,Ua,u.normal),h.face=u,h.barycoord=d}return h}class qs extends Qt{constructor(e=null,t=1,n=1,i,s,r,a,o,l=1003,c=1003,h,d){super(null,r,a,o,l,c,i,s,h,d);this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ar extends At{constructor(e,t,n,i=1){super(e,t,n);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}var Ns=new ut,vu=new ut,ka=[],yu=new qn,fm=new ut,_r=new nt,vr=new ii;class Mn extends nt{constructor(e,t,n){super(e,t);this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fm)}computeBoundingBox(){let e=this.geometry,t=this.count;if(this.boundingBox===null)this.boundingBox=new qn;if(e.boundingBox===null)e.computeBoundingBox();this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),yu.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(yu)}computeBoundingSphere(){let e=this.geometry,t=this.count;if(this.boundingSphere===null)this.boundingSphere=new ii;if(e.boundingSphere===null)e.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),vr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){if(this.instanceColor===null)return t.setRGB(1,1,1);else return t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(vr.copy(this.boundingSphere),vr.applyMatrix4(n),e.ray.intersectsSphere(vr)===!1)return;for(let s=0;s<i;s++){this.getMatrixAt(s,Ns),vu.multiplyMatrices(n,Ns),_r.matrixWorld=vu,_r.raycast(e,ka);for(let r=0,a=ka.length;r<a;r++){let o=ka[r];o.instanceId=s,o.object=this,t.push(o)}ka.length=0}}setColorAt(e,t){if(this.instanceColor===null)this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3);return t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;if(this.morphTexture===null)this.morphTexture=new qs(new Float32Array(i*this.count),i,this.count,1028,1015);let s=this.morphTexture.source.data.data,r=0;for(let l=0;l<n.length;l++)r+=n[l];let a=this.geometry.morphTargetsRelative?1:1-r,o=i*e;return s[o]=a,s.set(n,o+1),this}updateMorphTargets(){}dispose(){if(super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null)this.instanceColor.dispose();if(this.morphTexture!==null)this.morphTexture.dispose(),this.morphTexture=null;if(this.previousMorphTexture!==null)this.previousMorphTexture.dispose(),this.previousMorphTexture=null}}var $i=new ii,pm=new ne(0.5,0.5),Wa=new P;class Ki{constructor(e=new ei,t=new ei,n=new ei,i=new ei,s=new ei,r=new ei){this.planes=[e,t,n,i,s,r]}set(e,t,n,i,s,r){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2000,n=!1){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],g=s[8],p=s[9],_=s[10],f=s[11],m=s[12],S=s[13],E=s[14],y=s[15];if(i[0].setComponents(l-r,u-c,f-g,y-m).normalize(),i[1].setComponents(l+r,u+c,f+g,y+m).normalize(),i[2].setComponents(l+a,u+h,f+p,y+S).normalize(),i[3].setComponents(l-a,u-h,f-p,y-S).normalize(),n)i[4].setComponents(o,d,_,E).normalize(),i[5].setComponents(l-o,u-d,f-_,y-E).normalize();else if(i[4].setComponents(l-o,u-d,f-_,y-E).normalize(),t===2000)i[5].setComponents(l+o,u+d,f+_,y+E).normalize();else if(t===2001)i[5].setComponents(o,d,_,E).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0){if(e.boundingSphere===null)e.computeBoundingSphere();$i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld)}else{let t=e.geometry;if(t.boundingSphere===null)t.computeBoundingSphere();$i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere($i)}intersectsSprite(e){$i.center.set(0,0,0);let t=pm.distanceTo(e.center);return $i.radius=0.7071067811865476+t,$i.applyMatrix4(e.matrixWorld),this.intersectsSphere($i)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wa.x=i.normal.x>0?e.max.x:e.min.x,Wa.y=i.normal.y>0?e.max.y:e.min.y,Wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var Mu=new ut;class mo{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let s=t[i];if(Mu.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[i]===void 0)n[i]=new Ki;n[i].setFromProjectionMatrix(Mu,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++){if(t[i]===void 0)t[i]=new Ki;t[i].copy(n[i])}return this._count=e._count,this}clone(){return new mo().copy(this)}}class zc extends Yn{constructor(e){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}var Su=new ut,Dl=new po,Va=new ii,Xa=new P;class Ys extends Pt{constructor(e=new ct,t=new zc){super();this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){if(super.copy(e,t),e.morphTargetInfluences!==void 0)this.morphTargetInfluences=e.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(e.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null)n.computeBoundingSphere();if(Va.copy(n.boundingSphere),Va.applyMatrix4(i),Va.radius+=s,e.ray.intersectsSphere(Va)===!1)return;Su.copy(i).invert(),Dl.copy(e.ray).applyMatrix4(Su);let a=s/i.getMaxScaleOnAxis(),o=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,r.start),u=Math.min(l.count,r.start+r.count);for(let g=d,p=u;g<p;g++){let _=l.getX(g);Xa.fromBufferAttribute(h,_),bu(Xa,_,o,i,e,t,this)}}else{let d=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let g=d,p=u;g<p;g++)Xa.fromBufferAttribute(h,g),bu(Xa,g,o,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function bu(e,t,n,i,s,r,a){let o=Dl.distanceSqToPoint(e);if(o<n){let l=new P;Dl.closestPointToPoint(e,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class go extends Qt{constructor(e=[],t=301,n,i,s,r,a,o,l,c){super(e,t,n,i,s,r,a,o,l,c);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zs extends Qt{constructor(e,t,n,i,s,r,a,o,l){super(e,t,n,i,s,r,a,o,l);this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ui extends Qt{constructor(e,t,n=1014,i,s,r,a=1003,o=1003,l,c=1026,h=1){if(c!==1026&&c!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,s,r,a,o,c,n,l);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class xo extends Ui{constructor(e,t=1014,n=301,i,s,r=1003,a=1003,o,l=1026){let c={width:e,height:e,depth:1},h=[c,c,c,c,c,c];super(e,e,t,n,i,s,r,a,o,l);this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class _o extends Qt{constructor(e=null){super();this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class rt extends ct{constructor(e=1,t=1,n=1,i=1,s=1,r=1){super();this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let a=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let o=[],l=[],c=[],h=[],d=0,u=0;g("z","y","x",-1,-1,n,t,e,r,s,0),g("z","y","x",1,-1,n,t,-e,r,s,1),g("x","z","y",1,1,e,n,t,i,r,2),g("x","z","y",1,-1,e,n,-t,i,r,3),g("x","y","z",1,-1,e,t,n,i,s,4),g("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2));function g(p,_,f,m,S,E,y,T,w,x,v){let A=E/w,U=y/x,C=E/2,O=y/2,L=T/2,I=w+1,G=x+1,W=0,B=0,J=new P;for(let q=0;q<G;q++){let z=q*U-O;for(let ee=0;ee<I;ee++){let ae=ee*A-C;J[p]=ae*m,J[_]=z*S,J[f]=L,l.push(J.x,J.y,J.z),J[p]=0,J[_]=0,J[f]=T>0?1:-1,c.push(J.x,J.y,J.z),h.push(ee/w),h.push(1-q/x),W+=1}}for(let q=0;q<x;q++)for(let z=0;z<w;z++){let ee=d+z+I*q,ae=d+z+I*(q+1),Z=d+(z+1)+I*(q+1),se=d+(z+1)+I*q;o.push(ee,ae,se),o.push(ae,Z,se),B+=6}a.addGroup(u,B,v),u+=B,d+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Mi extends ct{constructor(e=1,t=1,n=4,i=8,s=1){super();this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),s=Math.max(1,Math.floor(s));let r=[],a=[],o=[],l=[],c=t/2,h=Math.PI/2*e,d=t,u=2*h+d,g=n*2+s,p=i+1,_=new P,f=new P;for(let m=0;m<=g;m++){let S=0,E=0,y=0,T=0;if(m<=n){let v=m/n,A=v*Math.PI/2;E=-c-e*Math.cos(A),y=e*Math.sin(A),T=-e*Math.cos(A),S=v*h}else if(m<=n+s){let v=(m-n)/s;E=-c+v*t,y=e,T=0,S=h+v*d}else{let v=(m-n-s)/n,A=v*Math.PI/2;E=c+e*Math.sin(A),y=e*Math.cos(A),T=e*Math.sin(A),S=h+d+v*h}let w=Math.max(0,Math.min(1,S/u)),x=0;if(m===0)x=-0.5/i;else if(m===g)x=0.5/i;for(let v=0;v<=i;v++){let A=v/i,U=A*Math.PI*2,C=Math.sin(U),O=Math.cos(U);f.x=-y*O,f.y=E,f.z=y*C,a.push(f.x,f.y,f.z),_.set(-y*O,T,y*C),_.normalize(),o.push(_.x,_.y,_.z),l.push(A+x,w)}if(m>0){let v=(m-1)*p;for(let A=0;A<i;A++){let U=v+A,C=v+A+1,O=m*p+A,L=m*p+A+1;r.push(U,C,O),r.push(C,L,O)}}}this.setIndex(r),this.setAttribute("position",new ke(a,3)),this.setAttribute("normal",new ke(o,3)),this.setAttribute("uv",new ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class as extends ct{constructor(e=1,t=32,n=0,i=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let s=[],r=[],a=[],o=[],l=new P,c=new ne;r.push(0,0,0),a.push(0,0,1),o.push(0.5,0.5);for(let h=0,d=3;h<=t;h++,d+=3){let u=n+h/t*i;l.x=e*Math.cos(u),l.y=e*Math.sin(u),r.push(l.x,l.y,l.z),a.push(0,0,1),c.x=(r[d]/e+1)/2,c.y=(r[d+1]/e+1)/2,o.push(c.x,c.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(a,3)),this.setAttribute("uv",new ke(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ht extends ct{constructor(e=1,t=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o};let l=this;i=Math.floor(i),s=Math.floor(s);let c=[],h=[],d=[],u=[],g=0,p=[],_=n/2,f=0;if(m(),r===!1){if(e>0)S(!0);if(t>0)S(!1)}this.setIndex(c),this.setAttribute("position",new ke(h,3)),this.setAttribute("normal",new ke(d,3)),this.setAttribute("uv",new ke(u,2));function m(){let E=new P,y=new P,T=0,w=(t-e)/n;for(let x=0;x<=s;x++){let v=[],A=x/s,U=A*(t-e)+e;for(let C=0;C<=i;C++){let O=C/i,L=O*o+a,I=Math.sin(L),G=Math.cos(L);y.x=U*I,y.y=-A*n+_,y.z=U*G,h.push(y.x,y.y,y.z),E.set(I,w,G).normalize(),d.push(E.x,E.y,E.z),u.push(O,1-A),v.push(g++)}p.push(v)}for(let x=0;x<i;x++)for(let v=0;v<s;v++){let A=p[v][x],U=p[v+1][x],C=p[v+1][x+1],O=p[v][x+1];if(e>0||v!==0)c.push(A,U,O),T+=3;if(t>0||v!==s-1)c.push(U,C,O),T+=3}l.addGroup(f,T,0),f+=T}function S(E){let y=g,T=new ne,w=new P,x=0,v=E===!0?e:t,A=E===!0?1:-1;for(let C=1;C<=i;C++)h.push(0,_*A,0),d.push(0,A,0),u.push(0.5,0.5),g++;let U=g;for(let C=0;C<=i;C++){let L=C/i*o+a,I=Math.cos(L),G=Math.sin(L);w.x=v*G,w.y=_*A,w.z=v*I,h.push(w.x,w.y,w.z),d.push(0,A,0),T.x=I*0.5+0.5,T.y=G*0.5*A+0.5,u.push(T.x,T.y),g++}for(let C=0;C<i;C++){let O=y+C,L=U+C;if(E===!0)c.push(L,L+1,O);else c.push(L+1,L,O);x+=3}l.addGroup(f,x,E===!0?1:2),f+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ht(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fn extends ht{constructor(e=1,t=1,n=32,i=1,s=!1,r=0,a=Math.PI*2){super(0,e,t,n,i,s,r,a);this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(e){return new fn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $s extends ct{constructor(e=[],t=[],n=1,i=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let s=[],r=[];if(a(i),l(n),c(),this.setAttribute("position",new ke(s,3)),this.setAttribute("normal",new ke(s.slice(),3)),this.setAttribute("uv",new ke(r,2)),i===0)this.computeVertexNormals();else this.normalizeNormals();function a(m){let S=new P,E=new P,y=new P;for(let T=0;T<t.length;T+=3)u(t[T+0],S),u(t[T+1],E),u(t[T+2],y),o(S,E,y,m)}function o(m,S,E,y){let T=y+1,w=[];for(let x=0;x<=T;x++){w[x]=[];let v=m.clone().lerp(E,x/T),A=S.clone().lerp(E,x/T),U=T-x;for(let C=0;C<=U;C++)if(C===0&&x===T)w[x][C]=v;else w[x][C]=v.clone().lerp(A,C/U)}for(let x=0;x<T;x++)for(let v=0;v<2*(T-x)-1;v++){let A=Math.floor(v/2);if(v%2===0)d(w[x][A+1]),d(w[x+1][A]),d(w[x][A]);else d(w[x][A+1]),d(w[x+1][A+1]),d(w[x+1][A])}}function l(m){let S=new P;for(let E=0;E<s.length;E+=3)S.x=s[E+0],S.y=s[E+1],S.z=s[E+2],S.normalize().multiplyScalar(m),s[E+0]=S.x,s[E+1]=S.y,s[E+2]=S.z}function c(){let m=new P;for(let S=0;S<s.length;S+=3){m.x=s[S+0],m.y=s[S+1],m.z=s[S+2];let E=_(m)/2/Math.PI+0.5,y=f(m)/Math.PI+0.5;r.push(E,1-y)}g(),h()}function h(){for(let m=0;m<r.length;m+=6){let S=r[m+0],E=r[m+2],y=r[m+4],T=Math.max(S,E,y),w=Math.min(S,E,y);if(T>0.9&&w<0.1){if(S<0.2)r[m+0]+=1;if(E<0.2)r[m+2]+=1;if(y<0.2)r[m+4]+=1}}}function d(m){s.push(m.x,m.y,m.z)}function u(m,S){let E=m*3;S.x=e[E+0],S.y=e[E+1],S.z=e[E+2]}function g(){let m=new P,S=new P,E=new P,y=new P,T=new ne,w=new ne,x=new ne;for(let v=0,A=0;v<s.length;v+=9,A+=6){m.set(s[v+0],s[v+1],s[v+2]),S.set(s[v+3],s[v+4],s[v+5]),E.set(s[v+6],s[v+7],s[v+8]),T.set(r[A+0],r[A+1]),w.set(r[A+2],r[A+3]),x.set(r[A+4],r[A+5]),y.copy(m).add(S).add(E).divideScalar(3);let U=_(y);p(T,A+0,m,U),p(w,A+2,S,U),p(x,A+4,E,U)}}function p(m,S,E,y){if(y<0&&m.x===1)r[S]=m.x-1;if(E.x===0&&E.z===0)r[S]=y/2/Math.PI+0.5}function _(m){return Math.atan2(m.z,-m.x)}function f(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.vertices,e.indices,e.radius,e.detail)}}class In extends $s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,r,e,t);this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new In(e.radius,e.detail)}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),s=0;t.push(0);for(let r=1;r<=e;r++)n=this.getPoint(r/e),s+=n.distanceTo(i),t.push(s),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,s=n.length,r;if(t)r=t;else r=e*n[s-1];let a=0,o=s-1,l;while(a<=o)if(i=Math.floor(a+(o-a)/2),l=n[i]-r,l<0)a=i+1;else if(l>0)o=i-1;else{o=i;break}if(i=o,n[i]===r)return i/(s-1);let c=n[i],d=n[i+1]-c,u=(r-c)/d;return(i+u)/(s-1)}getTangent(e,t){let i=e-0.0001,s=e+0.0001;if(i<0)i=0;if(s>1)s=1;let r=this.getPoint(i),a=this.getPoint(s),o=t||(r.isVector2?new ne:new P);return o.copy(a).sub(r).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],s=[],r=[],a=new P,o=new ut;for(let u=0;u<=e;u++){let g=u/e;i[u]=this.getTangentAt(g,new P)}s[0]=new P,r[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);if(c<=l)l=c,n.set(1,0,0);if(h<=l)l=h,n.set(0,1,0);if(d<=l)n.set(0,0,1);a.crossVectors(i[0],n).normalize(),s[0].crossVectors(i[0],a),r[0].crossVectors(i[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(tt(i[u-1].dot(i[u]),-1,1));s[u].applyMatrix4(o.makeRotationAxis(a,g))}r[u].crossVectors(i[u],s[u])}if(t===!0){let u=Math.acos(tt(s[0].dot(s[e]),-1,1));if(u/=e,i[0].dot(a.crossVectors(s[0],s[e]))>0)u=-u;for(let g=1;g<=e;g++)s[g].applyMatrix4(o.makeRotationAxis(i[g],u*g)),r[g].crossVectors(i[g],s[g])}return{tangents:i,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Jr extends Pn{constructor(e=0,t=0,n=1,i=1,s=0,r=Math.PI*2,a=!1,o=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=o}getPoint(e,t=new ne){let n=t,i=Math.PI*2,s=this.aEndAngle-this.aStartAngle,r=Math.abs(s)<Number.EPSILON;while(s<0)s+=i;while(s>i)s-=i;if(s<Number.EPSILON)if(r)s=0;else s=i;if(this.aClockwise===!0&&!r)if(s===i)s=-i;else s=s-i;let a=this.aStartAngle+e*s,o=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,u=l-this.aY;o=d*c-u*h+this.aX,l=d*h+u*c+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Hc extends Jr{constructor(e,t,n,i,s,r){super(e,t,n,n,i,s,r);this.isArcCurve=!0,this.type="ArcCurve"}}function Gc(){let e=0,t=0,n=0,i=0;function s(r,a,o,l){e=r,t=o,n=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,g=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,g*=h,s(a,o,u,g)},calc:function(r){let a=r*r,o=a*r;return e+t*r+n*a+i*o}}}var Eu=new P,Tu=new P,Il=new Gc,Pl=new Gc,Ll=new Gc;class kc extends Pn{constructor(e=[],t=!1,n="centripetal",i=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,s=i.length,r=(s-(this.closed?0:1))*e,a=Math.floor(r),o=r-a;if(this.closed)a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s;else if(o===0&&a===s-1)a=s-2,o=1;let l,c;if(this.closed||a>0)l=i[(a-1)%s];else Tu.subVectors(i[0],i[1]).add(i[0]),l=Tu;let h=i[a%s],d=i[(a+1)%s];if(this.closed||a+2<s)c=i[(a+2)%s];else Eu.subVectors(i[s-1],i[s-2]).add(i[s-1]),c=Eu;if(this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?0.5:0.25,g=Math.pow(l.distanceToSquared(h),u),p=Math.pow(h.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(c),u);if(p<0.0001)p=1;if(g<0.0001)g=p;if(_<0.0001)_=p;Il.initNonuniformCatmullRom(l.x,h.x,d.x,c.x,g,p,_),Pl.initNonuniformCatmullRom(l.y,h.y,d.y,c.y,g,p,_),Ll.initNonuniformCatmullRom(l.z,h.z,d.z,c.z,g,p,_)}else if(this.curveType==="catmullrom")Il.initCatmullRom(l.x,h.x,d.x,c.x,this.tension),Pl.initCatmullRom(l.y,h.y,d.y,c.y,this.tension),Ll.initCatmullRom(l.z,h.z,d.z,c.z,this.tension);return n.set(Il.calc(o),Pl.calc(o),Ll.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wu(e,t,n,i,s){let r=(i-t)*0.5,a=(s-n)*0.5,o=e*e,l=e*o;return(2*n-2*i+r+a)*l+(-3*n+3*i-2*r-a)*o+r*e+n}function mm(e,t){let n=1-e;return n*n*t}function gm(e,t){return 2*(1-e)*e*t}function xm(e,t){return e*e*t}function br(e,t,n,i){return mm(e,t)+gm(e,n)+xm(e,i)}function _m(e,t){let n=1-e;return n*n*n*t}function vm(e,t){let n=1-e;return 3*n*n*e*t}function ym(e,t){return 3*(1-e)*e*e*t}function Mm(e,t){return e*e*e*t}function Er(e,t,n,i,s){return _m(e,t)+vm(e,n)+ym(e,i)+Mm(e,s)}class vo extends Pn{constructor(e=new ne,t=new ne,n=new ne,i=new ne){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ne){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Er(e,i.x,s.x,r.x,a.x),Er(e,i.y,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wc extends Pn{constructor(e=new P,t=new P,n=new P,i=new P){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Er(e,i.x,s.x,r.x,a.x),Er(e,i.y,s.y,r.y,a.y),Er(e,i.z,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yo extends Pn{constructor(e=new ne,t=new ne){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vc extends Pn{constructor(e=new P,t=new P){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;if(e===1)n.copy(this.v2);else n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1);return n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mo extends Pn{constructor(e=new ne,t=new ne,n=new ne){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(br(e,i.x,s.x,r.x),br(e,i.y,s.y,r.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xc extends Pn{constructor(e=new P,t=new P,n=new P){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,s=this.v1,r=this.v2;return n.set(br(e,i.x,s.x,r.x),br(e,i.y,s.y,r.y),br(e,i.z,s.z,r.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class So extends Pn{constructor(e=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,i=this.points,s=(i.length-1)*e,r=Math.floor(s),a=s-r,o=i[r===0?r:r-1],l=i[r],c=i[r>i.length-2?i.length-1:r+1],h=i[r>i.length-3?i.length-1:r+2];return n.set(wu(a,o.x,l.x,c.x,h.x),wu(a,o.y,l.y,c.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ne().fromArray(i))}return this}}var Ul=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:kc,CubicBezierCurve:vo,CubicBezierCurve3:Wc,EllipseCurve:Jr,LineCurve:yo,LineCurve3:Vc,QuadraticBezierCurve:Mo,QuadraticBezierCurve3:Xc,SplineCurve:So});class qc extends Pn{constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),s=0;while(s<i.length){if(i[s]>=n){let r=i[s]-n,a=this.curves[s],o=a.getLength(),l=o===0?0:1-r/o;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));if(this.autoClose)t.push(t[0]);return t}getPoints(e=12){let t=[],n;for(let i=0,s=this.curves;i<s.length;i++){let r=s[i],a=r.isEllipseCurve?e*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?e*r.points.length:e,o=r.getPoints(a);for(let l=0;l<o.length;l++){let c=o[l];if(n&&n.equals(c))continue;t.push(c),n=c}}if(this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0]))t.push(t[0]);return t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Ul[i.type]().fromJSON(i))}return this.cacheLengths=null,this}}class Qa extends qc{constructor(e){super();if(this.type="Path",this.currentPoint=new ne,e)this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new yo(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let s=new Mo(this.currentPoint.clone(),new ne(e,t),new ne(n,i));return this.curves.push(s),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,s,r){let a=new vo(this.currentPoint.clone(),new ne(e,t),new ne(n,i),new ne(s,r));return this.curves.push(a),this.currentPoint.set(s,r),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new So(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,s,r){let a=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+a,t+o,n,i,s,r),this}absarc(e,t,n,i,s,r){return this.absellipse(e,t,n,n,i,s,r),this}ellipse(e,t,n,i,s,r,a,o){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(e+l,t+c,n,i,s,r,a,o),this}absellipse(e,t,n,i,s,r,a,o){let l=new Jr(e,t,n,i,s,r,a,o);if(this.curves.length>0){let h=l.getPoint(0);if(!h.equals(this.currentPoint))this.lineTo(h.x,h.y)}this.curves.push(l);let c=l.getPoint(1);return this.currentPoint.copy(c),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Js extends Qa{constructor(e){super(e);this.uuid=yi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Qa().fromJSON(i))}return this}}function Sm(e,t,n=2){let i=t&&t.length,s=i?t[0]*n:e.length,r=Bd(e,0,s,n,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i)r=Am(e,t,r,n);if(e.length>80*n){o=e[0],l=e[1];let h=o,d=l;for(let u=n;u<s;u+=n){let g=e[u],p=e[u+1];if(g<o)o=g;if(p<l)l=p;if(g>h)h=g;if(p>d)d=p}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Rr(r,a,n,o,l,c,0),a}function Bd(e,t,n,i,s){let r;if(s===Bm(e,t,n,i)>0)for(let a=t;a<n;a+=i)r=Au(a/i|0,e[a],e[a+1],r);else for(let a=n-i;a>=t;a-=i)r=Au(a/i|0,e[a],e[a+1],r);if(r&&Gs(r,r.next))Ir(r),r=r.next;return r}function Qi(e,t){if(!e)return e;if(!t)t=e;let n=e,i;do if(i=!1,!n.steiner&&(Gs(n,n.next)||Nt(n.prev,n,n.next)===0)){if(Ir(n),n=t=n.prev,n===n.next)break;i=!0}else n=n.next;while(i||n!==t);return t}function Rr(e,t,n,i,s,r,a){if(!e)return;if(!a&&r)Lm(e,i,s,r);let o=e;while(e.prev!==e.next){let l=e.prev,c=e.next;if(r?Em(e,i,s,r):bm(e)){t.push(l.i,e.i,c.i),Ir(e),e=c.next,o=c.next;continue}if(e=c,e===o){if(!a)Rr(Qi(e),t,n,i,s,r,1);else if(a===1)e=Tm(Qi(e),t),Rr(e,t,n,i,s,r,2);else if(a===2)wm(e,t,n,i,s,r);break}}}function bm(e){let t=e.prev,n=e,i=e.next;if(Nt(t,n,i)>=0)return!1;let s=t.x,r=n.x,a=i.x,o=t.y,l=n.y,c=i.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),g=Math.max(o,l,c),p=i.next;while(p!==t){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=g&&yr(s,o,r,l,a,c,p.x,p.y)&&Nt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Em(e,t,n,i){let s=e.prev,r=e,a=e.next;if(Nt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,g=Math.min(o,l,c),p=Math.min(h,d,u),_=Math.max(o,l,c),f=Math.max(h,d,u),m=Fl(g,p,t,n,i),S=Fl(_,f,t,n,i),{prevZ:E,nextZ:y}=e;while(E&&E.z>=m&&y&&y.z<=S){if(E.x>=g&&E.x<=_&&E.y>=p&&E.y<=f&&E!==s&&E!==a&&yr(o,h,l,d,c,u,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;if(E=E.prevZ,y.x>=g&&y.x<=_&&y.y>=p&&y.y<=f&&y!==s&&y!==a&&yr(o,h,l,d,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}while(E&&E.z>=m){if(E.x>=g&&E.x<=_&&E.y>=p&&E.y<=f&&E!==s&&E!==a&&yr(o,h,l,d,c,u,E.x,E.y)&&Nt(E.prev,E,E.next)>=0)return!1;E=E.prevZ}while(y&&y.z<=S){if(y.x>=g&&y.x<=_&&y.y>=p&&y.y<=f&&y!==s&&y!==a&&yr(o,h,l,d,c,u,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tm(e,t){let n=e;do{let i=n.prev,s=n.next.next;if(!Gs(i,s)&&Hd(i,n,n.next,s)&&Cr(i,s)&&Cr(s,i))t.push(i.i,n.i,s.i),Ir(n),Ir(n.next),n=e=s;n=n.next}while(n!==e);return Qi(n)}function wm(e,t,n,i,s,r){let a=e;do{let o=a.next.next;while(o!==a.prev){if(a.i!==o.i&&Um(a,o)){let l=Gd(a,o);a=Qi(a,a.next),l=Qi(l,l.next),Rr(a,t,n,i,s,r,0),Rr(l,t,n,i,s,r,0);return}o=o.next}a=a.next}while(a!==e)}function Am(e,t,n,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:e.length,c=Bd(e,o,l,i,!1);if(c===c.next)c.steiner=!0;s.push(Dm(c))}s.sort(Rm);for(let r=0;r<s.length;r++)n=Cm(s[r],n);return n}function Rm(e,t){let n=e.x-t.x;if(n===0){if(n=e.y-t.y,n===0){let i=(e.next.y-e.y)/(e.next.x-e.x),s=(t.next.y-t.y)/(t.next.x-t.x);n=i-s}}return n}function Cm(e,t){let n=Im(e,t);if(!n)return t;let i=Gd(n,e);return Qi(i,i.next),Qi(n,n.next)}function Im(e,t){let n=t,{x:i,y:s}=e,r=-1/0,a;if(Gs(e,n))return n;do{if(Gs(e,n.next))return n.next;else if(s<=n.y&&s>=n.next.y&&n.next.y!==n.y){let d=n.x+(s-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(d<=i&&d>r){if(r=d,a=n.x<n.next.x?n:n.next,d===i)return a}}n=n.next}while(n!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;n=a;do{if(i>=n.x&&n.x>=l&&i!==n.x&&zd(s<c?i:r,s,l,c,s<c?r:i,s,n.x,n.y)){let d=Math.abs(s-n.y)/(i-n.x);if(Cr(n,e)&&(d<h||d===h&&(n.x>a.x||n.x===a.x&&Pm(a,n))))a=n,h=d}n=n.next}while(n!==o);return a}function Pm(e,t){return Nt(e.prev,e,t.prev)<0&&Nt(t.next,e,e.next)<0}function Lm(e,t,n,i){let s=e;do{if(s.z===0)s.z=Fl(s.x,s.y,t,n,i);s.prevZ=s.prev,s.nextZ=s.next,s=s.next}while(s!==e);s.prevZ.nextZ=null,s.prevZ=null,Nm(s)}function Nm(e){let t,n=1;do{let i=e,s;e=null;let r=null;t=0;while(i){t++;let a=i,o=0;for(let c=0;c<n;c++)if(o++,a=a.nextZ,!a)break;let l=n;while(o>0||l>0&&a){if(o!==0&&(l===0||!a||i.z<=a.z))s=i,i=i.nextZ,o--;else s=a,a=a.nextZ,l--;if(r)r.nextZ=s;else e=s;s.prevZ=r,r=s}i=a}r.nextZ=null,n*=2}while(t>1);return e}function Fl(e,t,n,i,s){return e=(e-n)*s|0,t=(t-i)*s|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Dm(e){let t=e,n=e;do{if(t.x<n.x||t.x===n.x&&t.y<n.y)n=t;t=t.next}while(t!==e);return n}function zd(e,t,n,i,s,r,a,o){return(s-a)*(t-o)>=(e-a)*(r-o)&&(e-a)*(i-o)>=(n-a)*(t-o)&&(n-a)*(r-o)>=(s-a)*(i-o)}function yr(e,t,n,i,s,r,a,o){return!(e===a&&t===o)&&zd(e,t,n,i,s,r,a,o)}function Um(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Fm(e,t)&&(Cr(e,t)&&Cr(t,e)&&Om(e,t)&&(Nt(e.prev,e,t.prev)||Nt(e,t.prev,t))||Gs(e,t)&&Nt(e.prev,e,e.next)>0&&Nt(t.prev,t,t.next)>0)}function Nt(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Gs(e,t){return e.x===t.x&&e.y===t.y}function Hd(e,t,n,i){let s=Ya(Nt(e,t,n)),r=Ya(Nt(e,t,i)),a=Ya(Nt(n,i,e)),o=Ya(Nt(n,i,t));if(s!==r&&a!==o)return!0;if(s===0&&qa(e,n,t))return!0;if(r===0&&qa(e,i,t))return!0;if(a===0&&qa(n,e,i))return!0;if(o===0&&qa(n,t,i))return!0;return!1}function qa(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ya(e){return e>0?1:e<0?-1:0}function Fm(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Hd(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Cr(e,t){return Nt(e.prev,e,e.next)<0?Nt(e,t,e.next)>=0&&Nt(e,e.prev,t)>=0:Nt(e,t,e.prev)<0||Nt(e,e.next,t)<0}function Om(e,t){let n=e,i=!1,s=(e.x+t.x)/2,r=(e.y+t.y)/2;do{if(n.y>r!==n.next.y>r&&n.next.y!==n.y&&s<(n.next.x-n.x)*(r-n.y)/(n.next.y-n.y)+n.x)i=!i;n=n.next}while(n!==e);return i}function Gd(e,t){let n=Ol(e.i,e.x,e.y),i=Ol(t.i,t.x,t.y),s=e.next,r=t.prev;return e.next=t,t.prev=e,n.next=s,s.prev=n,i.next=n,n.prev=i,r.next=i,i.prev=r,i}function Au(e,t,n,i){let s=Ol(e,t,n);if(!i)s.prev=s,s.next=s;else s.next=i.next,s.prev=i,i.next.prev=s,i.next=s;return s}function Ir(e){if(e.next.prev=e.prev,e.prev.next=e.next,e.prevZ)e.prevZ.nextZ=e.nextZ;if(e.nextZ)e.nextZ.prevZ=e.prevZ}function Ol(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bm(e,t,n,i){let s=0;for(let r=t,a=n-i;r<n;r+=i)s+=(e[a]-e[r])*(e[r+1]+e[a+1]),a=r;return s}class kd{static triangulate(e,t,n=2){return Sm(e,t,n)}}class Ji{static area(e){let t=e.length,n=0;for(let i=t-1,s=0;s<t;i=s++)n+=e[i].x*e[s].y-e[s].x*e[i].y;return n*0.5}static isClockWise(e){return Ji.area(e)<0}static triangulateShape(e,t){let n=[],i=[],s=[];Ru(e),Cu(n,e);let r=e.length;t.forEach(Ru);for(let o=0;o<t.length;o++)i.push(r),r+=t[o].length,Cu(n,t[o]);let a=kd.triangulate(n,i);for(let o=0;o<a.length;o+=3)s.push(a.slice(o,o+3));return s}}function Ru(e){let t=e.length;if(t>2&&e[t-1].equals(e[0]))e.pop()}function Cu(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}class Ks extends ct{constructor(e=new Js([new ne(0.5,0.5),new ne(-0.5,0.5),new ne(-0.5,-0.5),new ne(0.5,-0.5)]),t={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],s=[];for(let a=0,o=e.length;a<o;a++){let l=e[a];r(l)}this.setAttribute("position",new ke(i,3)),this.setAttribute("uv",new ke(s,2)),this.computeVertexNormals();function r(a){let o=[],l=t.curveSegments!==void 0?t.curveSegments:12,c=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:0.2,g=t.bevelSize!==void 0?t.bevelSize:u-0.1,p=t.bevelOffset!==void 0?t.bevelOffset:0,_=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,m=t.UVGenerator!==void 0?t.UVGenerator:zm,S,E=!1,y,T,w,x;if(f){S=f.getSpacedPoints(c),E=!0,d=!1;let te=f.isCatmullRomCurve3?f.closed:!1;y=f.computeFrenetFrames(c,te),T=new P,w=new P,x=new P}if(!d)_=0,u=0,g=0,p=0;let v=a.extractPoints(l),{shape:A,holes:U}=v;if(!Ji.isClockWise(A))A=A.reverse();for(let te=0,le=U.length;te<le;te++){let ce=U[te];if(Ji.isClockWise(ce))U[te]=ce.reverse()}function O(te){let Ee=te[0];for(let Pe=1;Pe<=te.length;Pe++){let Ue=Pe%te.length,ye=te[Ue],Be=ye.x-Ee.x,Ie=ye.y-Ee.y,We=Be*Be+Ie*Ie,D=Math.max(Math.abs(ye.x),Math.abs(ye.y),Math.abs(Ee.x),Math.abs(Ee.y)),St=0.000000000000000000010000000000000001*D*D;if(We<=St){te.splice(Ue,1),Pe--;continue}Ee=ye}}O(A),U.forEach(O);let L=U.length,I=A;for(let te=0;te<L;te++){let le=U[te];A=A.concat(le)}function G(te,le,ce){if(!le)Ze("ExtrudeGeometry: vec does not exist");return te.clone().addScaledVector(le,ce)}let W=A.length;function B(te,le,ce){let Ee,Pe,Ue,ye=te.x-le.x,Be=te.y-le.y,Ie=ce.x-te.x,We=ce.y-te.y,D=ye*ye+Be*Be,St=ye*We-Be*Ie;if(Math.abs(St)>Number.EPSILON){let qe=Math.sqrt(D),vt=Math.sqrt(Ie*Ie+We*We),fe=le.x-Be/qe,pt=le.y+ye/qe,Ye=ce.x-We/vt,Qe=ce.y+Ie/vt,Vt=((Ye-fe)*We-(Qe-pt)*Ie)/(ye*We-Be*Ie);Ee=fe+ye*Vt-te.x,Pe=pt+Be*Vt-te.y;let R=Ee*Ee+Pe*Pe;if(R<=2)return new ne(Ee,Pe);else Ue=Math.sqrt(R/2)}else{let qe=!1;if(ye>Number.EPSILON){if(Ie>Number.EPSILON)qe=!0}else if(ye<-Number.EPSILON){if(Ie<-Number.EPSILON)qe=!0}else if(Math.sign(Be)===Math.sign(We))qe=!0;if(qe)Ee=-Be,Pe=ye,Ue=Math.sqrt(D);else Ee=ye,Pe=Be,Ue=Math.sqrt(D/2)}return new ne(Ee/Ue,Pe/Ue)}let J=[];for(let te=0,le=I.length,ce=le-1,Ee=te+1;te<le;te++,ce++,Ee++){if(ce===le)ce=0;if(Ee===le)Ee=0;J[te]=B(I[te],I[ce],I[Ee])}let q=[],z,ee=J.concat();for(let te=0,le=L;te<le;te++){let ce=U[te];z=[];for(let Ee=0,Pe=ce.length,Ue=Pe-1,ye=Ee+1;Ee<Pe;Ee++,Ue++,ye++){if(Ue===Pe)Ue=0;if(ye===Pe)ye=0;z[Ee]=B(ce[Ee],ce[Ue],ce[ye])}q.push(z),ee=ee.concat(z)}let ae;if(_===0)ae=Ji.triangulateShape(I,U);else{let te=[],le=[];for(let ce=0;ce<_;ce++){let Ee=ce/_,Pe=u*Math.cos(Ee*Math.PI/2),Ue=g*Math.sin(Ee*Math.PI/2)+p;for(let ye=0,Be=I.length;ye<Be;ye++){let Ie=G(I[ye],J[ye],Ue);if(H(Ie.x,Ie.y,-Pe),Ee===0)te.push(Ie)}for(let ye=0,Be=L;ye<Be;ye++){let Ie=U[ye];z=q[ye];let We=[];for(let D=0,St=Ie.length;D<St;D++){let qe=G(Ie[D],z[D],Ue);if(H(qe.x,qe.y,-Pe),Ee===0)We.push(qe)}if(Ee===0)le.push(We)}}ae=Ji.triangulateShape(te,le)}let Z=ae.length,se=g+p;for(let te=0;te<W;te++){let le=d?G(A[te],ee[te],se):A[te];if(!E)H(le.x,le.y,0);else w.copy(y.normals[0]).multiplyScalar(le.x),T.copy(y.binormals[0]).multiplyScalar(le.y),x.copy(S[0]).add(w).add(T),H(x.x,x.y,x.z)}for(let te=1;te<=c;te++)for(let le=0;le<W;le++){let ce=d?G(A[le],ee[le],se):A[le];if(!E)H(ce.x,ce.y,h/c*te);else w.copy(y.normals[te]).multiplyScalar(ce.x),T.copy(y.binormals[te]).multiplyScalar(ce.y),x.copy(S[te]).add(w).add(T),H(x.x,x.y,x.z)}for(let te=_-1;te>=0;te--){let le=te/_,ce=u*Math.cos(le*Math.PI/2),Ee=g*Math.sin(le*Math.PI/2)+p;for(let Pe=0,Ue=I.length;Pe<Ue;Pe++){let ye=G(I[Pe],J[Pe],Ee);H(ye.x,ye.y,h+ce)}for(let Pe=0,Ue=U.length;Pe<Ue;Pe++){let ye=U[Pe];z=q[Pe];for(let Be=0,Ie=ye.length;Be<Ie;Be++){let We=G(ye[Be],z[Be],Ee);if(!E)H(We.x,We.y,h+ce);else H(We.x,We.y+S[c-1].y,S[c-1].x+ce)}}}be(),De();function be(){let te=i.length/3;if(d){let le=0,ce=W*le;for(let Ee=0;Ee<Z;Ee++){let Pe=ae[Ee];Se(Pe[2]+ce,Pe[1]+ce,Pe[0]+ce)}le=c+_*2,ce=W*le;for(let Ee=0;Ee<Z;Ee++){let Pe=ae[Ee];Se(Pe[0]+ce,Pe[1]+ce,Pe[2]+ce)}}else{for(let le=0;le<Z;le++){let ce=ae[le];Se(ce[2],ce[1],ce[0])}for(let le=0;le<Z;le++){let ce=ae[le];Se(ce[0]+W*c,ce[1]+W*c,ce[2]+W*c)}}n.addGroup(te,i.length/3-te,0)}function De(){let te=i.length/3,le=0;ze(I,le),le+=I.length;for(let ce=0,Ee=U.length;ce<Ee;ce++){let Pe=U[ce];ze(Pe,le),le+=Pe.length}n.addGroup(te,i.length/3-te,1)}function ze(te,le){let ce=te.length;while(--ce>=0){let Ee=ce,Pe=ce-1;if(Pe<0)Pe=te.length-1;for(let Ue=0,ye=c+_*2;Ue<ye;Ue++){let Be=W*Ue,Ie=W*(Ue+1),We=le+Ee+Be,D=le+Pe+Be,St=le+Pe+Ie,qe=le+Ee+Ie;ge(We,D,St,qe)}}}function H(te,le,ce){o.push(te),o.push(le),o.push(ce)}function Se(te,le,ce){ue(te),ue(le),ue(ce);let Ee=i.length/3,Pe=m.generateTopUV(n,i,Ee-3,Ee-2,Ee-1);Le(Pe[0]),Le(Pe[1]),Le(Pe[2])}function ge(te,le,ce,Ee){ue(te),ue(le),ue(Ee),ue(le),ue(ce),ue(Ee);let Pe=i.length/3,Ue=m.generateSideWallUV(n,i,Pe-6,Pe-3,Pe-2,Pe-1);Le(Ue[0]),Le(Ue[1]),Le(Ue[3]),Le(Ue[1]),Le(Ue[2]),Le(Ue[3])}function ue(te){i.push(o[te*3+0]),i.push(o[te*3+1]),i.push(o[te*3+2])}function Le(te){s.push(te.x),s.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Hm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}let i=e.options.extrudePath;if(i!==void 0)e.options.extrudePath=new Ul[i.type]().fromJSON(i);return new Ks(n,e.options)}}var zm={generateTopUV:function(e,t,n,i,s){let r=t[n*3],a=t[n*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ne(r,a),new ne(o,l),new ne(c,h)]},generateSideWallUV:function(e,t,n,i,s,r){let a=t[n*3],o=t[n*3+1],l=t[n*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],g=t[s*3+1],p=t[s*3+2],_=t[r*3],f=t[r*3+1],m=t[r*3+2];if(Math.abs(o-h)<Math.abs(a-c))return[new ne(a,1-l),new ne(c,1-d),new ne(u,1-p),new ne(_,1-m)];else return[new ne(o,1-l),new ne(h,1-d),new ne(g,1-p),new ne(f,1-m)]}};function Hm(e,t,n){if(n.shapes=[],Array.isArray(e))for(let i=0,s=e.length;i<s;i++){let r=e[i];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);if(n.options=Object.assign({},t),t.extrudePath!==void 0)n.options.extrudePath=t.extrudePath.toJSON();return n}class ln extends $s{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,s,e,t);this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ln(e.radius,e.detail)}}class Kr extends ct{constructor(e=[new ne(0,-0.5),new ne(0.5,0),new ne(0,0.5)],t=12,n=0,i=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=tt(i,0,Math.PI*2);let s=[],r=[],a=[],o=[],l=[],c=1/t,h=new P,d=new ne,u=new P,g=new P,p=new P,_=0,f=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,u.x=f*1,u.y=-_,u.z=f*0,p.copy(u),u.normalize(),o.push(u.x,u.y,u.z);break;case e.length-1:p.normalize(),o.push(p.x,p.y,p.z);break;default:_=e[m+1].x-e[m].x,f=e[m+1].y-e[m].y,u.x=f*1,u.y=-_,u.z=f*0,g.copy(u),u.x+=p.x,u.y+=p.y,u.z+=p.z,u.normalize(),o.push(u.x,u.y,u.z),p.copy(g)}for(let m=0;m<=t;m++){let S=n+m*c*i,E=Math.sin(S),y=Math.cos(S);for(let T=0;T<=e.length-1;T++){h.x=e[T].x*E,h.y=e[T].y,h.z=e[T].x*y,r.push(h.x,h.y,h.z),d.x=m/t,d.y=T/(e.length-1),a.push(d.x,d.y);let w=o[3*T+0]*E,x=o[3*T+1],v=o[3*T+0]*y;l.push(w,x,v)}}for(let m=0;m<t;m++)for(let S=0;S<e.length-1;S++){let E=S+m*e.length,y=E,T=E+e.length,w=E+e.length+1,x=E+1;s.push(y,T,x),s.push(w,x,T)}this.setIndex(s),this.setAttribute("position",new ke(r,3)),this.setAttribute("uv",new ke(a,2)),this.setAttribute("normal",new ke(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.points,e.segments,e.phiStart,e.phiLength)}}class os extends $s{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t);this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new os(e.radius,e.detail)}}class Sn extends ct{constructor(e=1,t=1,n=1,i=1){super();this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let s=e/2,r=t/2,a=Math.floor(n),o=Math.floor(i),l=a+1,c=o+1,h=e/a,d=t/o,u=[],g=[],p=[],_=[];for(let f=0;f<c;f++){let m=f*d-r;for(let S=0;S<l;S++){let E=S*h-s;g.push(E,-m,0),p.push(0,0,1),_.push(S/a),_.push(1-f/o)}}for(let f=0;f<o;f++)for(let m=0;m<a;m++){let S=m+l*f,E=m+l*(f+1),y=m+1+l*(f+1),T=m+1+l*f;u.push(S,E,T),u.push(E,y,T)}this.setIndex(u),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Qr extends ct{constructor(e=0.5,t=1,n=32,i=1,s=0,r=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:s,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);let a=[],o=[],l=[],c=[],h=e,d=(t-e)/i,u=new P,g=new ne;for(let p=0;p<=i;p++){for(let _=0;_<=n;_++){let f=s+_/n*r;u.x=h*Math.cos(f),u.y=h*Math.sin(f),o.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,c.push(g.x,g.y)}h+=d}for(let p=0;p<i;p++){let _=p*(n+1);for(let f=0;f<n;f++){let m=f+_,S=m,E=m+n+1,y=m+n+2,T=m+1;a.push(S,E,T),a.push(E,y,T)}}this.setIndex(a),this.setAttribute("position",new ke(o,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Rt extends ct{constructor(e=1,t=32,n=16,i=0,s=Math.PI*2,r=0,a=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(r+a,Math.PI),l=0,c=[],h=new P,d=new P,u=[],g=[],p=[],_=[];for(let f=0;f<=n;f++){let m=[],S=f/n,E=r+S*a,y=e*Math.cos(E),T=Math.sqrt(e*e-y*y),w=0;if(f===0&&r===0)w=0.5/t;else if(f===n&&o===Math.PI)w=-0.5/t;for(let x=0;x<=t;x++){let v=x/t,A=i+v*s;h.x=-T*Math.cos(A),h.y=y,h.z=T*Math.sin(A),g.push(h.x,h.y,h.z),d.copy(h).normalize(),p.push(d.x,d.y,d.z),_.push(v+w,1-S),m.push(l++)}c.push(m)}for(let f=0;f<n;f++)for(let m=0;m<t;m++){let S=c[f][m+1],E=c[f][m],y=c[f+1][m],T=c[f+1][m+1];if(f!==0||r>0)u.push(S,E,T);if(f!==n-1||o<Math.PI)u.push(E,y,T)}this.setIndex(u),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(p,3)),this.setAttribute("uv",new ke(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Rt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bn extends ct{constructor(e=1,t=0.4,n=12,i=48,s=Math.PI*2,r=0,a=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:s,thetaStart:r,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],d=new P,u=new P,g=new P;for(let p=0;p<=n;p++){let _=r+p/n*a;for(let f=0;f<=i;f++){let m=f/i*s;u.x=(e+t*Math.cos(_))*Math.cos(m),u.y=(e+t*Math.cos(_))*Math.sin(m),u.z=t*Math.sin(_),l.push(u.x,u.y,u.z),d.x=e*Math.cos(m),d.y=e*Math.sin(m),g.subVectors(u,d).normalize(),c.push(g.x,g.y,g.z),h.push(f/i),h.push(p/n)}}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){let f=(i+1)*p+_-1,m=(i+1)*(p-1)+_-1,S=(i+1)*(p-1)+_,E=(i+1)*p+_;o.push(f,m,E),o.push(m,S,E)}this.setIndex(o),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ls(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(Iu(s))if(s.isRenderTargetTexture)$e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null;else t[n][i]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function cn(e){let t={};for(let n=0;n<e.length;n++){let i=ls(e[n]);for(let s in i)t[s]=i[s]}return t}function Iu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Gm(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yc(e){let t=e.getRenderTarget();if(t===null)return e.outputColorSpace;if(t.isXRRenderTarget===!0)return t.texture.colorSpace;return ot.workingColorSpace}var Si={clone:ls,merge:cn},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mt extends Yn{constructor(e){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0)this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;if(r&&r.isTexture)t.uniforms[i]={type:"t",value:r.toJSON(e).uuid};else if(r&&r.isColor)t.uniforms[i]={type:"c",value:r.getHex()};else if(r&&r.isVector2)t.uniforms[i]={type:"v2",value:r.toArray()};else if(r&&r.isVector3)t.uniforms[i]={type:"v3",value:r.toArray()};else if(r&&r.isVector4)t.uniforms[i]={type:"v4",value:r.toArray()};else if(r&&r.isMatrix3)t.uniforms[i]={type:"m3",value:r.toArray()};else if(r&&r.isMatrix4)t.uniforms[i]={type:"m4",value:r.toArray()};else t.uniforms[i]={value:r}}if(Object.keys(this.defines).length>0)t.defines=this.defines;t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)if(this.extensions[i]===!0)n[i]=!0;if(Object.keys(n).length>0)t.extensions=n;return t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(i.value);break;case"v2":this.uniforms[n].value=new ne().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Tt().fromArray(i.value);break;case"m3":this.uniforms[n].value=new je().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0)this.defines=e.defines;if(e.vertexShader!==void 0)this.vertexShader=e.vertexShader;if(e.fragmentShader!==void 0)this.fragmentShader=e.fragmentShader;if(e.glslVersion!==void 0)this.glslVersion=e.glslVersion;if(e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];if(e.lights!==void 0)this.lights=e.lights;if(e.clipping!==void 0)this.clipping=e.clipping;return this}}class jr extends mt{constructor(e){super(e);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dt extends Yn{constructor(e){super();this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class En extends dt{constructor(e){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){if(this._anisotropy>0!==e>0)this.version++;this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){if(this._clearcoat>0!==e>0)this.version++;this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){if(this._diffuseRoughness>0!==e>0)this.version++;this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){if(this._iridescence>0!==e>0)this.version++;this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){if(this._dispersion>0!==e>0)this.version++;this._dispersion=e}get reflectivity(){return tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+0.4*e)/(1-0.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){if(this._retroreflectivity>0!==e>0)this.version++;this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){if(this._sheen>0!==e>0)this.version++;this._sheen=e}get transmission(){return this._transmission}set transmission(e){if(this._transmission>0!==e>0)this.version++;this._transmission=e}get iridescenceThicknessRange(){return Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Rn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class bo extends Yn{constructor(e){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Me(16777215),this.specular=new Me(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Eo extends Yn{constructor(e){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Zc extends Yn{constructor(e){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class $c extends Yn{constructor(e){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ds(e,t){if(!e||e.constructor===t)return e;if(typeof t.BYTES_PER_ELEMENT==="number")return new t(e);return Array.prototype.slice.call(e)}function Za(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}class cs{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],s=t[n-1];n:{e:{let r;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=i,i=t[++n],e<i)break e}r=t.length;break t}if(!(e>=s)){let a=t[1];if(e<a)n=2,s=a;for(let o=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(i=s,s=t[--n-1],e>=s)break e}r=n,n=0;break t}break n}while(n<r){let a=n+r>>>1;if(e<t[a])r=a;else n=a+1}if(i=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)t[r]=n[s+r];return t}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class Jc extends cs{constructor(e,t,n,i){super(e,t,n,i);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,s=e-2,r=e+1,a=i[s],o=i[r];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:s=e,a=2*t-n;break;case 2402:s=i.length-2,a=t+i[s]-i[s+1];break;default:s=e,a=n}if(o===void 0)switch(this.getSettings_().endingEnd){case 2401:r=e,o=2*n-t;break;case 2402:r=1,o=n+i[1]-i[0];break;default:r=e-1,o=t}let l=(n-t)*0.5,c=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(o-n),this._offsetPrev=s*c,this._offsetNext=r*c}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-t)/(i-t),p=g*g,_=p*g,f=-d*_+2*d*p-d*g,m=(1+d)*_+(-1.5-2*d)*p+(-0.5+d)*g+1,S=(-1-u)*_+(1.5+u)*p+0.5*g,E=u*_-u*p;for(let y=0;y!==a;++y)s[y]=f*r[c+y]+m*r[l+y]+S*r[o+y]+E*r[h+y];return s}}class Kc extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=(n-t)/(i-t),h=1-c;for(let d=0;d!==a;++d)s[d]=r[l+d]*h+r[o+d]*c;return s}}class Qc extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class jc extends cs{interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=e*a,l=o-a,c=this.inTangents,h=this.outTangents;if(!c||!h){let g=(n-t)/(i-t),p=1-g;for(let _=0;_!==a;++_)s[_]=r[l+_]*p+r[o+_]*g;return s}let d=a*2,u=e-1;for(let g=0;g!==a;++g){let p=r[l+g],_=r[o+g],f=u*d+g*2,m=h[f],S=h[f+1],E=e*d+g*2,y=c[E],T=c[E+1],w=Xm(n,t,m,y,i);s[g]=Wd(w,p,S,T,_)}return s}}function Wd(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function Vm(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function Xm(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=Wd(r,t,n,i,s)-e;if(Math.abs(o)<0.0000000001)break;let l=Vm(r,t,n,i,s);if(Math.abs(l)<0.0000000001)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Ln{constructor(e,t,n,i){if(e===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ds(t,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ds(e.times,Array),values:Ds(e.values,Array)};let i=e.getInterpolation();if(i!==e.DefaultInterpolation)n.interpolation=i;if(Za(e.settings))n.settings={inTangents:Ds(e.settings.inTangents,Array),outTangents:Ds(e.settings.outTangents,Array)}}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Qc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new jc(this.times,this.values,this.getValueSize(),e);if(this.settings)t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents;return t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;if(Za(this.settings))Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e)}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;if(Za(this.settings))Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e)}return this}trim(e,t){let n=this.times,i=n.length,s=0,r=i-1;while(s!==i&&n[s]<e)++s;while(r!==-1&&n[r]>t)--r;if(++r,s!==0||r!==i){if(s>=r)r=Math.max(r,1),s=r-1;let a=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*a,r*a)}return this}validate(){let e=!0,t=this.getValueSize();if(t-Math.floor(t)!==0)Ze("KeyframeTrack: Invalid value size in track.",this),e=!1;let n=this.times,i=this.values,s=n.length;if(s===0)Ze("KeyframeTrack: Track is empty.",this),e=!1;let r=null;for(let a=0;a!==s;a++){let o=n[a];if(typeof o==="number"&&isNaN(o)){Ze("KeyframeTrack: Time is not a valid number.",this,a,o),e=!1;break}if(r!==null&&r>o){Ze("KeyframeTrack: Out of order keys.",this,a,o,r),e=!1;break}r=o}if(i!==void 0){if(Np(i))for(let a=0,o=i.length;a!==o;++a){let l=i[a];if(isNaN(l)){Ze("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,s=e.length-1,r=1;for(let a=1;a<s;++a){let o=!1,l=e[a],c=e[a+1];if(l!==c&&(a!==1||l!==e[0]))if(!i){let h=a*n,d=h-n,u=h+n;for(let g=0;g!==n;++g){let p=t[h+g];if(p!==t[d+g]||p!==t[u+g]){o=!0;break}}}else o=!0;if(o){if(a!==r){e[r]=e[a];let h=a*n,d=r*n;for(let u=0;u!==n;++u)t[d+u]=t[h+u]}++r}}if(s>0){e[r]=e[s];for(let a=s*n,o=r*n,l=0;l!==n;++l)t[o+l]=t[a+l];++r}if(r!==e.length)this.times=e.slice(0,r),this.values=t.slice(0,r*n);else this.times=e,this.values=t;return this}clone(){let e=this.times.slice(),t=this.values.slice(),i=new this.constructor(this.name,e,t);if(i.createInterpolant=this.createInterpolant,Za(this.settings))i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return i}}function Pu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function Lu(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=2301;class hs extends Ln{constructor(e,t,n){super(e,t,n)}}hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=2300;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;class eh extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}eh.prototype.ValueTypeName="color";class th extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}th.prototype.ValueTypeName="number";class nh extends cs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let s=this.resultBuffer,r=this.sampleValues,a=this.valueSize,o=(n-t)/(i-t),l=e*a;for(let c=l+a;l!==c;l+=4)on.slerpFlat(s,0,r,l-a,r,l,o);return s}}class To extends Ln{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}}To.prototype.ValueTypeName="quaternion";To.prototype.InterpolantFactoryMethodSmooth=void 0;class us extends Ln{constructor(e,t,n){super(e,t,n)}}us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=2300;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;class ih extends Ln{constructor(e,t,n,i){super(e,t,n,i)}}ih.prototype.ValueTypeName="vector";class sh{constructor(e,t,n){let i=this,s=!1,r=0,a=0,o=void 0,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(c){if(a++,s===!1){if(i.onStart!==void 0)i.onStart(c,r,a)}s=!0},this.itemEnd=function(c){if(r++,i.onProgress!==void 0)i.onProgress(c,r,a);if(r===a){if(s=!1,i.onLoad!==void 0)i.onLoad()}},this.itemError=function(c){if(i.onError!==void 0)i.onError(c)},this.resolveURL=function(c){if(c=c.normalize("NFC"),o)return o(c);return c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);if(h!==-1)l.splice(h,2);return this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let u=l[h],g=l[h+1];if(u.global)u.lastIndex=0;if(u.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var Vd=new sh;class rh{constructor(e){if(this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,s){n.load(e,i,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}rh.DEFAULT_MATERIAL_NAME="__DEFAULT";class wo extends Pt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super();this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ao extends wo{constructor(e,t,n){super(e,n);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}var Nl=new ut,Nu=new P,Du=new P;class ah{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=1009,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Nu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Nu),Du.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Du),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Nl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,r=i?i.z/s.x:1,a=i?i.w/s.y:1,o=i?i.x/s.x:0,l=i?i.y/s.y:0;if(e.coordinateSystem===2001||e.reversedDepth)t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,1,0,0,0,0,1);else t.set(0.5*r,0,0,0.5*r+o,0,0.5*a,0,0.5*a+l,0,0,0.5,0.5,0,0,0,1);t.multiply(Nl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}var $a=new P,Ja=new on,jn=new P;class Ro extends Pt{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){if(super.updateMatrixWorld(e),this.matrixWorld.decompose($a,Ja,jn),jn.x===1&&jn.y===1&&jn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose($a,Ja,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let i=super.updateWorldMatrix(e,t,n);if(this.matrixWorld.decompose($a,Ja,jn),jn.x===1&&jn.y===1&&jn.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose($a,Ja,jn.set(1,1,1)).invert();return i}clone(){return new this.constructor().copy(this)}}var Pi=new P,Uu=new ne,Fu=new ne;class gn extends Ro{constructor(e=50,t=1,n=0.1,i=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=0.5*this.getFilmHeight()/e;this.fov=zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mr*0.5*this.fov);return 0.5*this.getFilmHeight()/e}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(Mr*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Pi.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z),Pi.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-e/Pi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,n,i,s,r){if(this.aspect=e/t,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mr*0.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-0.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:o,fullHeight:l}=r;s+=r.offsetX*i/o,t-=r.offsetY*n/l,i*=r.width/o,n*=r.height/l}let a=this.filmOffset;if(a!==0)s+=e*a/this.getFilmWidth();this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null)t.object.view=Object.assign({},this.view);return t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Qs extends Ro{constructor(e=-1,t=1,n=1,i=-1,s=0.1,r=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,r){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,a=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,r=s+l*this.view.width,a-=c*this.view.offsetY,o=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);if(t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null)t.object.view=Object.assign({},this.view);return t}}class Xd extends ah{constructor(){super(new Qs(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class Co extends wo{constructor(e,t){super(e,t);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Xd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}var Us=-90,Fs=1;class ea extends Pt{constructor(e,t,n){super();this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new gn(Us,Fs,e,t);i.layers=this.layers,this.add(i);let s=new gn(Us,Fs,e,t);s.layers=this.layers,this.add(s);let r=new gn(Us,Fs,e,t);r.layers=this.layers,this.add(r);let a=new gn(Us,Fs,e,t);a.layers=this.layers,this.add(a);let o=new gn(Us,Fs,e,t);o.layers=this.layers,this.add(o);let l=new gn(Us,Fs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,s,r,a,o]=t;for(let l of t)this.remove(l);if(e===2000)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;if(this.coordinateSystem!==e.coordinateSystem)this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem();let[s,r,a,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let p=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;if(e.isWebGLRenderer===!0)_=e.state.buffers.depth.getReversed();else _=e.reversedDepthBuffer;if(e.setRenderTarget(n,0,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,s),e.setRenderTarget(n,1,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,r),e.setRenderTarget(n,2,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,a),e.setRenderTarget(n,3,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,o),e.setRenderTarget(n,4,i),_&&e.autoClear===!1)e.clearDepth();if(e.render(t,l),n.texture.mipmapsAutoUpdate=p,e.setRenderTarget(n,5,i),_&&e.autoClear===!1)e.clearDepth();e.render(t,c),e.setRenderTarget(h,d,u),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class oh extends gn{constructor(e=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Io{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){if(this._document=e,e.hidden!==void 0)this._pageVisibilityHandler=qm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1)}disconnect(){if(this._pageVisibilityHandler!==null)this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null;this._document=null}getDelta(){return this._delta/1000}getElapsed(){return this._elapsed/1000}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){if(this._pageVisibilityHandler!==null&&this._document.hidden===!0)this._delta=0;else this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta;return this}}function qm(){if(this._document.hidden===!1)this.reset()}var lh="\\[\\]\\.:\\/",Ym=new RegExp("["+lh+"]","g"),ch="[^"+lh+"]",Zm="[^"+lh.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",ch),Jm=/(WCOD+)?/.source.replace("WCOD",Zm),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ch),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ch),jm=new RegExp("^"+$m+Jm+Km+Qm+"$"),e0=["material","materials","bones","map"],Ka=["__proto__","constructor","prototype"];class qd{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];if(i!==void 0)i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){if(!(e&&e.isAnimationObjectGroup))return new yt(e,t,n);else return new yt.Composite(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(e){let t=jm.exec(e);if(t===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);if(e0.indexOf(s)!==-1)n.nodeName=n.nodeName.substring(0,i),n.objectName=s}if(n.propertyName===null||n.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let a=s[r];if(a.name===t||a.uuid===t)return a;let o=n(a.children);if(o)return o}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,{objectName:n,propertyName:i,propertyIndex:s}=t;if(!e)e=yt.findNode(this.rootNode,t.nodeName),this.node=e;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ka.includes(n)||Ka.includes(t.objectIndex)||Ka.includes(i)||Ka.includes(s)){Ze("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let r=e[i];if(r===void 0){let l=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;if(this.targetObject=e,e.isMaterial===!0)a=this.Versioning.NeedsUpdate;else if(e.isObject3D===!0)a=this.Versioning.MatrixWorldNeedsUpdate;let o=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(e.morphTargetDictionary[s]!==void 0)s=e.morphTargetDictionary[s]}if(r[s]===void 0){Ze("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else if(r.fromArray!==void 0&&r.toArray!==void 0)o=this.BindingType.HasFromToArray,this.resolvedProperty=r;else if(Array.isArray(r))o=this.BindingType.EntireArray,this.resolvedProperty=r;else this.propertyName=i;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=qd;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);class Yd{static{this.prototype.isMatrix2=!0}constructor(e,t,n,i){if(this.elements=[1,0,0,1],e!==void 0)this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=i,this}}function hh(e,t,n,i){let s=t0(i);switch(n){case 1021:return e*t;case 1028:return e*t/s.components*s.byteLength;case 1029:return e*t/s.components*s.byteLength;case 1030:return e*t*2/s.components*s.byteLength;case 1031:return e*t*2/s.components*s.byteLength;case 1022:return e*t*3/s.components*s.byteLength;case 1023:return e*t*4/s.components*s.byteLength;case 1033:return e*t*4/s.components*s.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function t0(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));if(typeof window<"u")if(window.__THREE__)$e("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="188";function gf(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){if(t===!0)return;if(n===null)return;if(e===null)return;i=e.requestAnimationFrame(s),t=!0},stop:function(){if(e!==null)e.cancelAnimationFrame(i);t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function r0(e){let t=new WeakMap;function n(l,c){let{array:h,usage:d}=l,u=h.byteLength,g=e.createBuffer();e.bindBuffer(c,g),e.bufferData(c,h,d),l.onUploadCallback();let p;if(h instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=e.HALF_FLOAT;else if(h instanceof Uint16Array)p=e.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=e.SHORT;else if(h instanceof Uint32Array)p=e.UNSIGNED_INT;else if(h instanceof Int32Array)p=e.INT;else if(h instanceof Int8Array)p=e.BYTE;else if(h instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,h){let{array:d,updateRanges:u}=c;if(e.bindBuffer(h,l),u.length===0)e.bufferSubData(h,0,d);else{u.sort(s);let g=0;for(let p=1;p<u.length;p++){let _=u[g],f=u[p];if(f.start<=_.start+_.count+1)_.count=Math.max(_.count,f.start+f.count-_.start);else++g,u[g]=f}u.length=g+1;for(let p=0,_=u.length;p<_;p++){let f=u[p];e.bufferSubData(h,f.start*d.BYTES_PER_ELEMENT,d,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){if(l.isInterleavedBufferAttribute)l=l.data;return t.get(l)}function a(l){if(l.isInterleavedBufferAttribute)l=l.data;let c=t.get(l);if(c)e.deleteBuffer(c.buffer),t.delete(l)}function o(l,c){if(l.isInterleavedBufferAttribute)l=l.data;if(l.isGLBufferAttribute){let d=t.get(l);if(!d||d.version<l.version)t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,n(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var a0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,c0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,h0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,d0=`#ifdef USE_AOMAP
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
#endif`,f0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,p0=`#ifdef USE_BATCHING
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
#endif`,m0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,g0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,v0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,T0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,w0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,C0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,D0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,X0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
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
}`,Y0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Z0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,J0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,K0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vg=`#if defined( USE_MORPHCOLORS )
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
#endif`,yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Og=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Zg=`#ifdef USE_SKINNING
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
#endif`,$g=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;var ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ax=`uniform sampler2D t2D;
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
}`,ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lx=`uniform float backgroundBlurriness;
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
}`,cx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ux=`#include <common>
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
}`,dx=`#if DEPTH_PACKING == 3200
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
}`,fx=`#define DISTANCE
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
}`,px=`#define DISTANCE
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
}`,mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xx=`uniform float scale;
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
}`,_x=`uniform vec3 diffuse;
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
}`,vx=`#include <common>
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
}`,yx=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define STANDARD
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Lx=`#define TOON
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
}`,Nx=`uniform float size;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Ux=`#include <common>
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
}`,Fx=`uniform vec3 color;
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
}`,Ox=`uniform float rotation;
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
}`,Bx=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:a0,alphahash_pars_fragment:o0,alphamap_fragment:l0,alphamap_pars_fragment:c0,alphatest_fragment:h0,alphatest_pars_fragment:u0,aomap_fragment:d0,aomap_pars_fragment:f0,batching_pars_vertex:p0,batching_vertex:m0,begin_vertex:g0,beginnormal_vertex:x0,bsdfs:_0,iridescence_fragment:v0,bumpmap_pars_fragment:y0,clipping_planes_fragment:M0,clipping_planes_pars_fragment:S0,clipping_planes_pars_vertex:b0,clipping_planes_vertex:E0,color_fragment:T0,color_pars_fragment:w0,color_pars_vertex:A0,color_vertex:R0,common:C0,defaultnormal_vertex:I0,displacementmap_pars_vertex:P0,displacementmap_vertex:L0,emissivemap_fragment:N0,emissivemap_pars_fragment:D0,colorspace_fragment:U0,colorspace_pars_fragment:F0,envmap_fragment:O0,envmap_common_pars_fragment:B0,envmap_pars_fragment:z0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:K0,envmap_vertex:G0,fog_vertex:k0,fog_pars_vertex:W0,fog_fragment:V0,fog_pars_fragment:X0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:Y0,lights_lambert_fragment:Z0,lights_lambert_pars_fragment:$0,lights_pars_begin:J0,lights_toon_fragment:Q0,lights_toon_pars_fragment:j0,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:xg,morphinstance_vertex:_g,morphcolor_vertex:vg,morphnormal_vertex:yg,morphtarget_pars_vertex:Mg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:wg,normal_vertex:Ag,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Cg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Ng,packing:Dg,premultiplied_alpha_fragment:Ug,project_vertex:Fg,dithering_fragment:Og,dithering_pars_fragment:Bg,roughnessmap_fragment:zg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:kg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Vg,skinbase_vertex:Xg,skinning_pars_vertex:qg,skinning_vertex:Yg,skinnormal_vertex:Zg,specularmap_fragment:$g,specularmap_pars_fragment:Jg,tonemapping_fragment:Kg,tonemapping_pars_fragment:Qg,transmission_fragment:jg,transmission_pars_fragment:ex,uv_pars_fragment:tx,uv_pars_vertex:nx,uv_vertex:ix,worldpos_vertex:sx,background_vert:rx,background_frag:ax,backgroundCube_vert:ox,backgroundCube_frag:lx,cube_vert:cx,cube_frag:hx,depth_vert:ux,depth_frag:dx,distance_vert:fx,distance_frag:px,equirect_vert:mx,equirect_frag:gx,linedashed_vert:xx,linedashed_frag:_x,meshbasic_vert:vx,meshbasic_frag:yx,meshlambert_vert:Mx,meshlambert_frag:Sx,meshmatcap_vert:bx,meshmatcap_frag:Ex,meshnormal_vert:Tx,meshnormal_frag:wx,meshphong_vert:Ax,meshphong_frag:Rx,meshphysical_vert:Cx,meshphysical_frag:Ix,meshtoon_vert:Px,meshtoon_frag:Lx,points_vert:Nx,points_frag:Dx,shadow_vert:Ux,shadow_frag:Fx,sprite_vert:Ox,sprite_frag:Bx};class Do extends Wt{constructor(e=1,t={}){super(e,e,t);this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new go(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new rt(5,5,5),s=new mt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:xi});s.uniforms.tEquirect.value=t;let r=new nt(i,s),a=t.minFilter;if(t.minFilter===Ni)t.minFilter=xn;return new ea(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,i);e.setRenderTarget(s)}}class ph{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ea(1,10,null),this._boxMesh=new nt(new rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;if(e.mapping===ts||e.mapping===Li){if(this._cubemapMaterial===null)this._cubemapMaterial=$d(this._name);n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=Zd(this._name);n=this._equirectMaterial}return n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let i=this._boxMesh,s=this._cubeCamera;i.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),s.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=$d(this._name),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=Zd(this._name),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function No(e,t,n){return new Do(e,{minFilter:Ni,generateMipmaps:t,type:Jt,colorSpace:wc,depthBuffer:n})}function er(e,t,n){return new mt({name:e,uniforms:t,vertexShader:it.cube_vert,fragmentShader:n,side:an,blending:xi,depthTest:!1,depthWrite:!1})}function Zd(e){return er(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $d(e){return er(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,Jd=256,Hx=512;class xf{constructor(e){this._cubeMapGenerator=new ph(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let i=t*9-1,s=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,r=Math.min(Math.max(kr(6/s),16),zx),a=Math.min(2*r,Jd),o=2/a,l=2/r,c=Math.max(Math.sqrt(Math.max(s*s-l*l/3-o*o/6,0)),0.25*l);if(n!==null&&n.width!==r)n.dispose(),n=null;if(n===null)n=No(r,!1,!1),n.texture.minFilter=xn;let h=this._getSourceTarget(e);if(this._blurMaterial===null)this._blurMaterial=Gx();let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-0.5/(c*c),d.level.value=Math.log2(h.width/a),d.sourceSize.value=a,d.radius.value=r>16?Math.ceil(4*c/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===ts||e.mapping===Li?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(kr(i),Jd),Hx);if(this._sourceTarget!==null&&this._sourceTarget.width!==s)this._sourceTarget.dispose(),this._sourceTarget=null;if(this._sourceTarget===null)this._sourceTarget=No(s,!0,!1);return this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function Gx(){return er("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ae={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ne(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},ri={basic:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:cn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:cn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:cn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Me(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:cn([Ae.points,Ae.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:cn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:cn([Ae.common,Ae.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:cn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:cn([Ae.sprite,Ae.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:cn([Ae.common,Ae.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:cn([Ae.lights,Ae.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};ri.physical={uniforms:cn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Po={r:0,b:0,g:0},kx=new ut,_f=new je;_f.set(-1,0,0,0,1,0,0,0,1);function Wx(e,t,n,i,s,r){let a=new Me(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,g=new WeakMap,p=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;if((x===ts||x===Li||x===Br||x===zr)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1)w=f(T);else w=t.get(w)}return w}function f(T){let w=T.background,x=g.get(T);if(x===void 0)x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},g.set(T,x);let v=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==v){let A=w.image;if(!(A&&(w.isCubeTexture===!0?A.length===6&&A.includes(void 0)===!1:A.height>0)))return null;if(p===null)p=new xf(e);if(x.renderTarget=p.fromTexture(w,v,x.renderTarget),x.texture!==w){if(x.texture!==null)x.texture.removeEventListener("dispose",x.onTextureDispose);w.addEventListener("dispose",x.onTextureDispose),x.texture=w}x.version=w.pmremVersion,x.blurriness=v}return x.renderTarget.texture}function m(T){let w=!1,x=_(T);if(x===null)E(a,o);else if(x&&x.isColor)E(x,1),w=!0;let v=e.xr.getEnvironmentBlendMode();if(v==="additive")n.buffers.color.setClear(0,0,0,1,r);else if(v==="alpha-blend")n.buffers.color.setClear(0,0,0,0,r);if(e.autoClear||w)n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)}function S(T,w){let x=_(w);if(x&&x.isCubeTexture){if(c===void 0)c=new nt(new rt(1,1,1),new mt({name:"BackgroundCubeMaterial",uniforms:ls(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,A,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c);if(c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1)c.material.uniforms.backgroundRotation.value.premultiply(_f);if(c.material.toneMapped=ot.getTransfer(x.colorSpace)!==Mt,h!==x||d!==x.version||u!==e.toneMapping)c.material.needsUpdate=!0,h=x,d=x.version,u=e.toneMapping;c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)}else if(x&&x.isTexture){if(l===void 0)l=new nt(new Sn(2,2),new mt({name:"BackgroundMaterial",uniforms:ls(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l);if(l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ot.getTransfer(x.colorSpace)!==Mt,x.matrixAutoUpdate===!0)x.updateMatrix();if(l.material.uniforms.uvTransform.value.copy(x.matrix),h!==x||d!==x.version||u!==e.toneMapping)l.material.needsUpdate=!0,h=x,d=x.version,u=e.toneMapping;l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)}}function E(T,w){T.getRGB(Po,Yc(e)),n.buffers.color.setClear(Po.r,Po.g,Po.b,w,r)}function y(){if(c!==void 0)c.geometry.dispose(),c.material.dispose(),c=void 0;if(l!==void 0)l.geometry.dispose(),l.material.dispose(),l=void 0;if(g=new WeakMap,p!==null)p.dispose(),p=null}return{getClearColor:function(){return a},setClearColor:function(T,w=1){a.set(T),o=w,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,E(a,o)},render:m,addToRenderList:S,dispose:y}}function Vx(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(C,O,L,I,G){let W=!1,B=d(C,I,L,O);if(r!==B)r=B,c(r.object);if(W=g(C,I,L,G),W)p(C,I,L,G);if(G!==null)t.update(G,e.ELEMENT_ARRAY_BUFFER);if(W||a){if(a=!1,y(C,O,L,I),G!==null)e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(G).buffer)}}function l(){return e.createVertexArray()}function c(C){return e.bindVertexArray(C)}function h(C){return e.deleteVertexArray(C)}function d(C,O,L,I){let G=I.wireframe===!0,W=i[O.id];if(W===void 0)W={},i[O.id]=W;let B=C.isInstancedMesh===!0?C.id:0,J=W[B];if(J===void 0)J={},W[B]=J;let q=J[L.id];if(q===void 0)q={},J[L.id]=q;let z=q[G];if(z===void 0)z=u(l()),q[G]=z;return z}function u(C){let O=[],L=[],I=[];for(let G=0;G<n;G++)O[G]=0,L[G]=0,I[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:L,attributeDivisors:I,object:C,attributes:{},index:null}}function g(C,O,L,I){let G=r.attributes,W=O.attributes,B=0,J=L.getAttributes();for(let q in J)if(J[q].location>=0){let ee=G[q],ae=W[q];if(ae===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)ae=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)ae=C.instanceColor}if(ee===void 0)return!0;if(ee.attribute!==ae)return!0;if(ae&&ee.data!==ae.data)return!0;B++}if(r.attributesNum!==B)return!0;if(r.index!==I)return!0;return!1}function p(C,O,L,I){let G={},W=O.attributes,B=0,J=L.getAttributes();for(let q in J)if(J[q].location>=0){let ee=W[q];if(ee===void 0){if(q==="instanceMatrix"&&C.instanceMatrix)ee=C.instanceMatrix;if(q==="instanceColor"&&C.instanceColor)ee=C.instanceColor}let ae={};if(ae.attribute=ee,ee&&ee.data)ae.data=ee.data;G[q]=ae,B++}r.attributes=G,r.attributesNum=B,r.index=I}function _(){let C=r.newAttributes;for(let O=0,L=C.length;O<L;O++)C[O]=0}function f(C){m(C,0)}function m(C,O){let L=r.newAttributes,I=r.enabledAttributes,G=r.attributeDivisors;if(L[C]=1,I[C]===0)e.enableVertexAttribArray(C),I[C]=1;if(G[C]!==O)e.vertexAttribDivisor(C,O),G[C]=O}function S(){let C=r.newAttributes,O=r.enabledAttributes;for(let L=0,I=O.length;L<I;L++)if(O[L]!==C[L])e.disableVertexAttribArray(L),O[L]=0}function E(C,O,L,I,G,W,B){if(B===!0)e.vertexAttribIPointer(C,O,L,G,W);else e.vertexAttribPointer(C,O,L,I,G,W)}function y(C,O,L,I){_();let G=I.attributes,W=L.getAttributes(),B=O.defaultAttributeValues;for(let J in W){let q=W[J];if(q.location>=0){let z=G[J];if(z===void 0){if(J==="instanceMatrix"&&C.instanceMatrix)z=C.instanceMatrix;if(J==="instanceColor"&&C.instanceColor)z=C.instanceColor}if(z!==void 0){let ee=z.normalized,ae=z.itemSize,Z=t.get(z);if(Z===void 0)continue;let{buffer:se,type:be,bytesPerElement:De}=Z,ze=be===e.INT||be===e.UNSIGNED_INT||z.gpuType===Wl;if(z.isInterleavedBufferAttribute){let H=z.data,Se=H.isInterleavedBuffer===!0?H.stride:H.itemSize,ge=z.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let ue=0;ue<q.locationSize;ue++)m(q.location+ue,H.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=H.meshPerAttribute*H.count}else for(let ue=0;ue<q.locationSize;ue++)f(q.location+ue);e.bindBuffer(e.ARRAY_BUFFER,se);for(let ue=0;ue<q.locationSize;ue++)E(q.location+ue,ae/q.locationSize,be,ee,Se*De,(ge+ae/q.locationSize*ue)*De,ze)}else{if(z.isInstancedBufferAttribute){for(let H=0;H<q.locationSize;H++)m(q.location+H,z.meshPerAttribute);if(C.isInstancedMesh!==!0&&I._maxInstanceCount===void 0)I._maxInstanceCount=z.meshPerAttribute*z.count}else for(let H=0;H<q.locationSize;H++)f(q.location+H);e.bindBuffer(e.ARRAY_BUFFER,se);for(let H=0;H<q.locationSize;H++)E(q.location+H,ae/q.locationSize,be,ee,ae*De,ae/q.locationSize*H*De,ze)}}else if(B!==void 0){let ee=B[J];if(ee!==void 0)switch(ee.length){case 2:e.vertexAttrib2fv(q.location,ee);break;case 3:e.vertexAttrib3fv(q.location,ee);break;case 4:e.vertexAttrib4fv(q.location,ee);break;default:e.vertexAttrib1fv(q.location,ee)}}}}S()}function T(){A();for(let C in i){let O=i[C];for(let L in O){let I=O[L];for(let G in I){let W=I[G];for(let B in W)h(W[B].object),delete W[B];delete I[G]}}delete i[C]}}function w(C){if(i[C.id]===void 0)return;let O=i[C.id];for(let L in O){let I=O[L];for(let G in I){let W=I[G];for(let B in W)h(W[B].object),delete W[B];delete I[G]}}delete i[C.id]}function x(C){for(let O in i){let L=i[O];for(let I in L){let G=L[I];if(G[C.id]===void 0)continue;let W=G[C.id];for(let B in W)h(W[B].object),delete W[B];delete G[C.id]}}}function v(C){for(let O in i){let L=i[O],I=C.isInstancedMesh===!0?C.id:0,G=L[I];if(G===void 0)continue;for(let W in G){let B=G[W];for(let J in B)h(B[J].object),delete B[J];delete G[W]}if(delete L[I],Object.keys(L).length===0)delete i[O]}}function A(){if(U(),a=!0,r===s)return;r=s,c(r.object)}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:U,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:f,disableUnusedAttributes:S}}function Xx(e,t,n){let i;function s(l){i=l}function r(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){if(h===0)return;e.drawArraysInstanced(i,l,c,h),n.update(c,i,h)}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function qx(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){if(x!==Vn&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function o(x){let v=x===Jt&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));if(x!==Wn&&x!==Cn&&!v&&i.convert(x)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function l(x){if(x==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";x="mediump"}if(x==="mediump"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let c=n.precision!==void 0?n.precision:"highp",h=l(c);if(h!==c)$e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h;let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;if(n.reversedDepthBuffer===!0&&d===!1)$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(n.logarithmicDepthBuffer===!0&&d===!0)$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),p=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_TEXTURE_SIZE),f=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),E=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),T=e.getParameter(e.MAX_SAMPLES),w=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:S,maxVaryings:E,maxFragmentUniforms:y,maxSamples:T,samples:w}}function Yx(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ei,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let g=d.length!==0||u||i!==0||s;return s=u,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,g){let{clippingPlanes:p,clipIntersection:_,clipShadows:f}=d,m=e.get(d);if(!s||p===null||p.length===0||r&&!f)if(r)h(null);else c();else{let S=r?0:i,E=S*4,y=m.clippingState||null;l.value=y,y=h(p,u,E,g);for(let T=0;T!==E;++T)y[T]=n[T];m.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){if(l.value!==n)l.value=n,l.needsUpdate=i>0;t.numPlanes=i,t.numIntersection=0}function h(d,u,g,p){let _=d!==null?d.length:0,f=null;if(_!==0){if(f=l.value,p!==!0||f===null){let m=g+_*4,S=u.matrixWorldInverse;if(o.getNormalMatrix(S),f===null||f.length<m)f=new Float32Array(m);for(let E=0,y=g;E!==_;++E,y+=4)a.copy(d[E]).applyMatrix4(S,o),a.normal.toArray(f,y),f[y+3]=a.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}var Kd=256,Zx=3,$x=20,vf=256,yf=16,Jx=3,Kx=new P,Qx=new Me;class js{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ph(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=0.1,i=100,s={}){let{size:r=256,position:a=Kx}=s,o=this._renderer;this._setSize(r);let l=this._allocateTarget(),c=this._getSourceTarget(!0);if(t>0)c.texture.mipmapsAutoUpdate=!1;let{autoClear:h,autoClearColor:d,autoClearDepth:u,autoClearStencil:g}=o,p=e.background;if(o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,p===null)e.background=o.getClearColor(Qx);let _=new ea(n,i,c);if(_.position.copy(a),_.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=u,o.autoClearStencil=g,e.background=p,t>0)c.texture.mipmapsAutoUpdate=!0,this._blur(l,t);return this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Kd,kr(e))}_fromTexture(e,t){if(e.mapping===ts||e.mapping===Li)this._setSize(e.image.length===0?Kd:e.image[0].width||e.image[0].image.width);else this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=No(e,!1,!1),n=Math.log2(e)-Zx;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;if(n===null||n.width!==t||e&&n.depthBuffer===!1){if(n!==null)n.dispose();this._sourceTarget=No(t,!0,e)}return this._sourceTarget}_applyPMREM(e){if(this._ggxMaterial===null)this._ggxMaterial=jx(),this._integrationMaterial=e_();let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/yf);for(let r=0;r<=n;r++){let a=js.lodToRoughness(r,n);if(r>n-Jx)s.roughness.value=a,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let o=a>0?Math.log2(t)+0.5*Math.log2(6/(vf*Math.pow(a,4)))+0.5:0;i.roughness.value=a,i.lodBias.value=o,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){if(this._blurMaterial===null)this._blurMaterial=t_();let n=this._blurMaterial,i=n.uniforms,s=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),i.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}}function jx(){return er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vf}u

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
	`)}function e_(){return er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:yf}},`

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
	`)}function t_(){return er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$x}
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
	`)}function n_(e){let t=new WeakMap,n=new WeakMap,i=null;function s(u,g=!1){if(u===null||u===void 0)return null;if(g)return a(u);return r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Br||g===zr)if(t.has(u)){let p=t.get(u).texture;return o(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let _=new Do(p.height);return _.fromEquirectangularTexture(e,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,p=g===Br||g===zr,_=g===ts||g===Li;if(p||_){let f=n.get(u),m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m){if(i===null)i=new js(e);return f=p?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),f.texture}else if(f!==void 0)return f.texture;else{let S=u.image;if(p&&S&&S.height>0||_&&S&&l(S)){if(i===null)i=new js(e);return f=p?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,n.set(u,f),u.addEventListener("dispose",h),f.texture}else return null}}}return u}function o(u,g){if(g===Br)u.mapping=ts;else if(g===zr)u.mapping=Li;return u}function l(u){let g=0,p=6;for(let _=0;_<p;_++)if(u[_]!==void 0)g++;return g===p}function c(u){let g=u.target;g.removeEventListener("dispose",c);let p=t.get(g);if(p!==void 0)t.delete(g),p.dispose()}function h(u){let g=u.target;g.removeEventListener("dispose",h);let p=n.get(g);if(p!==void 0)n.delete(g),p.dispose()}function d(){if(t=new WeakMap,n=new WeakMap,i!==null)i.dispose(),i=null}return{get:s,dispose:d}}function i_(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);if(s===null)Rn("WebGLRenderer: "+i+" extension not supported.");return s}}}function s_(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry((p)=>delete s[p]);function o(p){l(p.target)}function l(p){if(p.index!==null)t.remove(p.index);for(let f in p.attributes)t.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);if(_)t.remove(_),r.delete(p);if(i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0)delete p._maxInstanceCount;n.memory.geometries--}function c(p,_){if(s[_.id]!==void 0)return _;return _.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),n.memory.geometries++,_}function h(p){let _=p.attributes;for(let f in _)t.update(_[f],e.ARRAY_BUFFER)}function d(p){let _=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let S=_!==null?_.count:f.count-1,y=new(f.count>=65535?Zr:Yr)(Math.ceil(S/3)*6,1),T=y.array;if(_!==null){let x=_.array;m=_.version;for(let v=0,A=0;v<S;v+=3){let U=x[v+0],C=x[v+1],O=x[v+2];T[A++]=U,T[A++]=C,T[A++]=C,T[A++]=O,T[A++]=O,T[A++]=U}}else{m=f.version;for(let x=0,v=0;x<S;x+=3){let A=x+0,U=x+1,C=x+2;T[v++]=A,T[v++]=U,T[v++]=U,T[v++]=C,T[v++]=C,T[v++]=A}}y.version=m;let w=r.get(p);if(w)t.remove(w);r.set(p,y)}function u(p){let _=r.get(p);if(_){let f=p.index;if(f!==null){if(_.version<f.version)d(p)}}else d(p);return r.get(p)}function g(){for(let p in s){let _=s[p].deref();if(_!==void 0)l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function r_(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){e.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,g){if(g===0)return;e.drawElementsInstanced(i,u,r,d*a,g),n.update(u,i,g)}function h(d,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,g);let _=0;for(let f=0;f<g;f++)_+=u[f];n.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function o_(e,t,n){let i=new WeakMap,s=new Tt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==d){let A=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",A)};if(u!==void 0)u.texture.dispose();let g=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],E=0;if(g===!0)E=1;if(p===!0)E=2;if(_===!0)E=3;let y=o.attributes.position.count*E,T=1;if(y>t.maxTextureSize)T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize;let w=new Float32Array(y*T*4*d),x=new co(w,y,T,d);x.type=Cn,x.needsUpdate=!0;let v=E*4;for(let U=0;U<d;U++){let C=f[U],O=m[U],L=S[U],I=y*T*4*U;for(let G=0;G<C.count;G++){let W=G*v;if(g===!0)s.fromBufferAttribute(C,G),w[I+W+0]=s.x,w[I+W+1]=s.y,w[I+W+2]=s.z,w[I+W+3]=0;if(p===!0)s.fromBufferAttribute(O,G),w[I+W+4]=s.x,w[I+W+5]=s.y,w[I+W+6]=s.z,w[I+W+7]=0;if(_===!0)s.fromBufferAttribute(L,G),w[I+W+8]=s.x,w[I+W+9]=s.y,w[I+W+10]=s.z,w[I+W+11]=L.itemSize===4?s.w:1}}u={count:d,texture:x,size:new ne(y,T)},i.set(o,u),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];let p=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(e,"morphTargetBaseInfluence",p),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:r}}function l_(e,t,n,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h)t.update(u),r.set(u,h);if(c.isInstancedMesh){if(c.hasEventListener("dispose",l)===!1)c.addEventListener("dispose",l);if(r.get(c)!==h){if(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null)n.update(c.instanceColor,e.ARRAY_BUFFER);r.set(c,h)}}if(c.isSkinnedMesh){let g=c.skeleton;if(r.get(g)!==h)g.update(),r.set(g,h)}return u}function o(){r=new WeakMap}function l(c){let h=c.target;if(h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null)n.remove(h.instanceColor)}return{update:a,dispose:o}}var c_={[Lr]:"LINEAR_TONE_MAPPING",[Nr]:"REINHARD_TONE_MAPPING",[Dr]:"CINEON_TONE_MAPPING",[es]:"ACES_FILMIC_TONE_MAPPING",[Fr]:"AGX_TONE_MAPPING",[Or]:"NEUTRAL_TONE_MAPPING",[Ur]:"CUSTOM_TONE_MAPPING"};function h_(e,t,n,i,s,r){let a=new Wt(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ct;h.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ke([0,2,0,0,2,0],2));let d=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new nt(h,d),g=new Qs(-1,1,1,-1,0,1),p=null,_=null,f=!1,m,S=null,E=[],y=!1,T=performance.now();this.setSize=function(w,x){if(a.setSize(w,x),o!==null)o.setSize(w,x);if(l!==null)l.setSize(w,x);for(let v=0;v<E.length;v++){let A=E[v];if(A.setSize)A.setSize(w,x)}},this.setEffects=function(w){E=w,y=E.length>0&&E[0].isRenderPass===!0;let{width:x,height:v}=a;if(E.length>0&&o===null)o=new Wt(x,v,{type:Jt,depthBuffer:!1,stencilBuffer:!1}),l=new Wt(x,v,{type:Jt,depthBuffer:!1,stencilBuffer:!1});let A=s===!0&&E.some((U)=>U.needsDepthTexture===!0);if(A!==(a.depthTexture!==null)){if(A===!0&&c===null){if(c=new Ui(x,v),r===!0)c.format=_i,c.type=ns}a.dispose(),a.depthTexture=A?c:null,a.resolveDepthBuffer=A,a.storeMultisampledDepthBuffer=A}for(let U=0;U<E.length;U++){let C=E[U];if(C.setSize)C.setSize(x,v);if(A&&C.needsDepthTexture===!0&&C.setDepthTexture)C.setDepthTexture(c)}},this.begin=function(w,x){if(f)return!1;if(w.toneMapping===ni&&E.length===0)return!1;if(S=x,x!==null){let{width:v,height:A}=x;if(a.width!==v||a.height!==A)this.setSize(v,A)}if(y===!1)w.setRenderTarget(a);return m=w.toneMapping,w.toneMapping=ni,!0},this.hasRenderPass=function(){return y},this.end=function(w){w.toneMapping=m,f=!0;let x=performance.now(),v=(x-T)/1000;T=x;let A=a,U=o;for(let C=0;C<E.length;C++){let O=E[C];if(O.enabled===!1)continue;if(O.render(w,U,A,v),O.needsSwap!==!1)A=U,U=U===o?l:o}if(p!==w.outputColorSpace||_!==w.toneMapping){if(p=w.outputColorSpace,_=w.toneMapping,d.defines={},ot.getTransfer(p)===Mt)d.defines.SRGB_TRANSFER="";let C=c_[_];if(C)d.defines[C]="";d.needsUpdate=!0}d.uniforms.tDiffuse.value=A.texture,w.setRenderTarget(S),w.render(u,g),S=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){if(a.dispose(),o!==null)o.dispose();if(l!==null)l.dispose();if(c!==null)c.dispose();h.dispose(),d.dispose()}}var Mf=new Qt,Sf=new Ui(1,1),bf=new xo(1),Ef=new co,Tf=new Bc,wf=new go,Qd=[],jd=[],ef=new Float32Array(16),tf=new Float32Array(9),nf=new Float32Array(4);function tr(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=Qd[s];if(r===void 0)r=new Float32Array(s),Qd[s]=r;if(t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function qt(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Yt(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Uo(e,t){let n=jd[t];if(n===void 0)n=new Int32Array(t),jd[t]=n;for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function u_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1f(this.addr,t),n[0]=t}function d_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2fv(this.addr,t),Yt(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else if(t.r!==void 0){if(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b}else{if(qt(n,t))return;e.uniform3fv(this.addr,t),Yt(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4fv(this.addr,t),Yt(n,t)}}function m_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Yt(n,t)}else{if(qt(n,i))return;nf.set(i),e.uniformMatrix2fv(this.addr,!1,nf),Yt(n,i)}}function g_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Yt(n,t)}else{if(qt(n,i))return;tf.set(i),e.uniformMatrix3fv(this.addr,!1,tf),Yt(n,i)}}function x_(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(qt(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Yt(n,t)}else{if(qt(n,i))return;ef.set(i),e.uniformMatrix4fv(this.addr,!1,ef),Yt(n,i)}}function __(e,t){let n=this.cache;if(t=Number(t),n[0]===t)return;e.uniform1i(this.addr,t),n[0]=t}function v_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2iv(this.addr,t),Yt(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(qt(n,t))return;e.uniform3iv(this.addr,t),Yt(n,t)}}function M_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4iv(this.addr,t),Yt(n,t)}}function S_(e,t){let n=this.cache;if(n[0]===t)return;e.uniform1ui(this.addr,t),n[0]=t}function b_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y)e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y}else{if(qt(n,t))return;e.uniform2uiv(this.addr,t),Yt(n,t)}}function E_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z}else{if(qt(n,t))return;e.uniform3uiv(this.addr,t),Yt(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0){if(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w}else{if(qt(n,t))return;e.uniform4uiv(this.addr,t),Yt(n,t)}}function Fo(e){if(e.version===0)e.compareFunction=Ic,e.needsUpdate=!0;return e}function w_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_2D_SHADOW)r=Fo(Sf);else r=Mf;n.setTexture2D(t||r,s)}function A_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture3D(t||Tf,s)}function R_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;let r;if(this.type===e.SAMPLER_CUBE_SHADOW)r=Fo(bf);else r=wf;n.setTextureCube(t||r,s)}function C_(e,t,n){let i=this.cache,s=n.allocateTextureUnit();if(i[0]!==s)e.uniform1i(this.addr,s),i[0]=s;n.setTexture2DArray(t||Ef,s)}function I_(e){switch(e){case 5126:return u_;case 35664:return d_;case 35665:return f_;case 35666:return p_;case 35674:return m_;case 35675:return g_;case 35676:return x_;case 5124:case 35670:return __;case 35667:case 35671:return v_;case 35668:case 35672:return y_;case 35669:case 35673:return M_;case 5125:return S_;case 36294:return b_;case 36295:return E_;case 36296:return T_;case 35678:case 36198:case 36298:case 36306:case 35682:return w_;case 35679:case 36299:case 36307:return A_;case 35680:case 36300:case 36308:case 36293:return R_;case 36289:case 36303:case 36311:case 36292:return C_}}function P_(e,t){e.uniform1fv(this.addr,t)}function L_(e,t){let n=tr(t,this.size,2);e.uniform2fv(this.addr,n)}function N_(e,t){let n=tr(t,this.size,3);e.uniform3fv(this.addr,n)}function D_(e,t){let n=tr(t,this.size,4);e.uniform4fv(this.addr,n)}function U_(e,t){let n=tr(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function F_(e,t){let n=tr(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function O_(e,t){let n=tr(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function B_(e,t){e.uniform1iv(this.addr,t)}function z_(e,t){e.uniform2iv(this.addr,t)}function H_(e,t){e.uniform3iv(this.addr,t)}function G_(e,t){e.uniform4iv(this.addr,t)}function k_(e,t){e.uniform1uiv(this.addr,t)}function W_(e,t){e.uniform2uiv(this.addr,t)}function V_(e,t){e.uniform3uiv(this.addr,t)}function X_(e,t){e.uniform4uiv(this.addr,t)}function q_(e,t,n){let i=this.cache,s=t.length,r=Uo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Yt(i,r);let a;if(this.type===e.SAMPLER_2D_SHADOW)a=Fo(Sf);else a=Mf;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function Y_(e,t,n){let i=this.cache,s=t.length,r=Uo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Yt(i,r);for(let a=0;a!==s;++a)n.setTexture3D(t[a]||Tf,r[a])}function Z_(e,t,n){let i=this.cache,s=t.length,r=Uo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Yt(i,r);let a;if(this.type===e.SAMPLER_CUBE_SHADOW)a=Fo(bf);else a=wf;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function $_(e,t,n){let i=this.cache,s=t.length,r=Uo(n,s);if(!qt(i,r))e.uniform1iv(this.addr,r),Yt(i,r);for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||Ef,r[a])}function J_(e){switch(e){case 5126:return P_;case 35664:return L_;case 35665:return N_;case 35666:return D_;case 35674:return U_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return G_;case 5125:return k_;case 36294:return W_;case 36295:return V_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return $_}}class Af{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I_(t.type)}}class Rf{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J_(t.type)}}class Cf{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let a=i[s];a.setValue(e,t[a.id],n)}}}var uh=/(\w+)(\])?(\[|\.)?/g;function sf(e,t){e.seq.push(t),e.map[t.id]=t}function K_(e,t,n){let i=e.name,s=i.length;uh.lastIndex=0;while(!0){let r=uh.exec(i),a=uh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l)o=o|0;if(c===void 0||c==="["&&a+2===s){sf(n,c===void 0?new Af(o,e,t):new Rf(o,e,t));break}else{let d=n.map[o];if(d===void 0)d=new Cf(o),sf(n,d);n=d}}}class ia{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let a=e.getActiveUniform(t,r),o=e.getUniformLocation(t,a.name);K_(a,o,this)}let i=[],s=[];for(let r of this.seq)if(r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW)i.push(r);else s.push(r);if(i.length>0)this.seq=i.concat(s)}setValue(e,t,n,i){let s=this.map[t];if(s!==void 0)s.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];if(i!==void 0)this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,r=t.length;s!==r;++s){let a=t[s],o=n[a.id];if(o.needsUpdate!==!1)a.setValue(e,o.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];if(r.id in t)n.push(r)}return n}}function rf(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var Q_=37297,j_=0;function ev(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var af=new je;function tv(e){ot._getMatrix(af,ot.workingColorSpace,e);let t=`mat3( ${af.elements.map((n)=>n.toFixed(4))} )`;switch(ot.getTransfer(e)){case Ac:return[t,"LinearTransferOETF"];case Mt:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function of(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+ev(e.getShaderSource(t),o)}else return r}function nv(e,t){let n=tv(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[Lr]:"Linear",[Nr]:"Reinhard",[Dr]:"Cineon",[es]:"ACESFilmic",[Fr]:"AgX",[Or]:"Neutral",[Ur]:"Custom"};function sv(e,t){let n=iv[t];if(n===void 0)return $e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var Lo=new P;function rv(){ot.getLuminanceCoefficients(Lo);let e=Lo.x.toFixed(4),t=Lo.y.toFixed(4),n=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function av(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function ov(e){let t=[];for(let n in e){let i=e[n];if(i===!1)continue;t.push("#define "+n+" "+i)}return t.join(`
`)}function lv(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;if(r.type===e.FLOAT_MAT2)o=2;if(r.type===e.FLOAT_MAT3)o=3;if(r.type===e.FLOAT_MAT4)o=4;n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function na(e){return e!==""}function lf(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function cf(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(e){return e.replace(cv,hv)}function hv(e,t){let n=it[t];if(n===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fh(n)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hf(e){return e.replace(uv,dv)}function dv(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uf(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`;return t}var fv={[ji]:"SHADOWMAP_TYPE_PCF",[ks]:"SHADOWMAP_TYPE_VSM"};function pv(e){return fv[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[Li]:"ENVMAP_MODE_REFRACTION"};function gv(e){if(e.envMap===!1)return"ENVMAP_MODE_REFLECTION";return mv[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[pd]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function _v(e){if(e.envMap===!1)return"ENVMAP_BLENDING_NONE";return xv[e.combine]||"ENVMAP_BLENDING_NONE"}function vv(e,t,n,i){let s=e.getContext(),{defines:r,vertexShader:a,fragmentShader:o}=n,l=pv(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(n),d=_v(n),u=av(n),g=ov(r),p=s.createProgram(),_,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";if(n.isRawShaderMaterial){if(_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(na).join(`
`),_.length>0)_+=`
`;if(f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(na).join(`
`),f.length>0)f+=`
`}else _=[uf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),f=[uf(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ni?"#define TONE_MAPPING":"",n.toneMapping!==ni?it.tonemapping_pars_fragment:"",n.toneMapping!==ni?sv("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,nv("linearToOutputTexel",n.outputColorSpace),rv(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(na).join(`
`);if(a=fh(a),a=lf(a,n),a=cf(a,n),o=fh(o),o=lf(o,n),o=cf(o,n),a=hf(a),o=hf(o),n.isRawShaderMaterial!==!0)m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",n.glslVersion===Pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f;let S=m+_+a,E=m+f+o,y=rf(s,s.VERTEX_SHADER,S),T=rf(s,s.FRAGMENT_SHADER,E);if(s.attachShader(p,y),s.attachShader(p,T),n.index0AttributeName!==void 0)s.bindAttribLocation(p,0,n.index0AttributeName);else if(n.hasPositionAttribute===!0)s.bindAttribLocation(p,0,"position");s.linkProgram(p);function w(U){if(e.debug.checkShaderErrors){let C=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(y)||"",L=s.getShaderInfoLog(T)||"",I=C.trim(),G=O.trim(),W=L.trim(),B=!0,J=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError==="function")e.debug.onShaderError(s,p,y,T);else{let q=of(s,y,"vertex"),z=of(s,T,"fragment");Ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+I+`
`+q+`
`+z)}else if(I!=="")$e("WebGLProgram: Program Info Log:",I);else if(G===""||W==="")J=!1;if(J)U.diagnostics={runnable:B,programLog:I,vertexShader:{log:G,prefix:_},fragmentShader:{log:W,prefix:f}}}s.deleteShader(y),s.deleteShader(T),x=new ia(s,p),v=lv(s,p)}let x;this.getUniforms=function(){if(x===void 0)w(this);return x};let v;this.getAttributes=function(){if(v===void 0)w(this);return v};let A=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(A===!1)A=s.getProgramParameter(p,Q_);return A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=j_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var yv=0;class If{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);if(i.has(t)===!1)i.add(t),t.usedTimes++;if(i.has(n)===!1)i.add(n),n.usedTimes++;return this}remove(e){let t=this.materialCache.get(e);for(let n of t)if(n.usedTimes--,n.usedTimes===0)this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);if(n===void 0)n=new Set,t.set(e,n);return n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);if(n===void 0)n=new Pf(e),t.set(e,n);return n}}class Pf{constructor(e){this.id=yv++,this.code=e,this.usedTimes=0}}function Mv(e){return e===ss||e===ao||e===oo}function Sv(e,t,n,i,s,r){let a=new ho,o=new If,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){if(l.add(x),x===0)return"uv";return`uv${x}`}function p(x,v,A,U,C,O){let L=U.fog,I=C.geometry,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?U.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=t.get(x.envMap||G,W),J=u[x.type],q=i.precision;if(x.precision!==null){if(q=i.getMaxPrecision(x.precision),q!==x.precision)$e("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead.")}let z=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,ee=z!==void 0?z.length:0,ae=0;if(I.morphAttributes.position!==void 0)ae=1;if(I.morphAttributes.normal!==void 0)ae=2;if(I.morphAttributes.color!==void 0)ae=3;let Z,se,be,De;if(J){let we=ri[J];Z=we.vertexShader,se=we.fragmentShader}else{Z=x.vertexShader,se=x.fragmentShader;let we=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,we,st),be=we.id,De=st.id}let ze=e.getRenderTarget(),H=e.state.buffers.depth.getReversed(),Se=C.isInstancedMesh===!0,ge=C.isBatchedMesh===!0,ue=!!x.map,Le=!!x.matcap,te=!!B,le=te&&B.isPMREMTexture===!0,ce=!!x.aoMap,Ee=!!x.lightMap,Pe=!!x.bumpMap&&x.wireframe===!1,Ue=!!x.normalMap,ye=!!x.displacementMap,Be=!!x.emissiveMap,Ie=!!x.metalnessMap,We=!!x.roughnessMap,D=x.anisotropy>0,St=x.clearcoat>0,qe=x.diffuseRoughness>0,vt=x.dispersion>0,fe=x.retroreflectivity>0,pt=x.iridescence>0,Ye=x.sheen>0,Qe=x.transmission>0,Vt=D&&!!x.anisotropyMap,R=St&&!!x.clearcoatMap,M=St&&!!x.clearcoatNormalMap,k=St&&!!x.clearcoatRoughnessMap,oe=qe&&!!x.diffuseRoughnessMap,ie=pt&&!!x.iridescenceMap,de=pt&&!!x.iridescenceThicknessMap,xe=Ye&&!!x.sheenColorMap,K=Ye&&!!x.sheenRoughnessMap,j=!!x.specularMap,me=!!x.specularColorMap,Ve=!!x.specularIntensityMap,N=Qe&&!!x.transmissionMap,Q=Qe&&!!x.thicknessMap,re=!!x.gradientMap,he=!!x.alphaMap,Te=x.alphaTest>0,Re=!!x.alphaHash,Ne=!!x.extensions,pe=ni;if(x.toneMapped){if(ze===null||ze.isXRRenderTarget===!0)pe=e.toneMapping}let et=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ge={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Z,fragmentShader:se,defines:x.defines,customVertexShaderID:be,customFragmentShaderID:De,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:ge,batchingColor:ge&&C._colorsTexture!==null,instancing:Se,instancingColor:Se&&C.instanceColor!==null,instancingMorph:Se&&C.morphTexture!==null,outputColorSpace:ze===null?e.outputColorSpace:ze.isXRRenderTarget===!0?ze.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ue,matcap:Le,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:le,envMapMaxLod:le?et.length-1:null,envMapSize:le?et[0].width:null,aoMap:ce,lightMap:Ee,bumpMap:Pe,normalMap:Ue,displacementMap:ye,emissiveMap:Be,normalMapObjectSpace:Ue&&x.normalMapType===wd,normalMapTangentSpace:Ue&&x.normalMapType===Tc,packedNormalMap:Ue&&x.normalMapType===Tc&&Mv(x.normalMap.format),metalnessMap:Ie,roughnessMap:We,anisotropy:D,anisotropyMap:Vt,clearcoat:St,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:k,diffuseRoughness:qe,diffuseRoughnessMap:oe,dispersion:vt,retroreflection:fe,iridescence:pt,iridescenceMap:ie,iridescenceThicknessMap:de,sheen:Ye,sheenColorMap:xe,sheenRoughnessMap:K,specularMap:j,specularColorMap:me,specularIntensityMap:Ve,transmission:Qe,transmissionMap:N,thicknessMap:Q,gradientMap:re,opaque:x.transparent===!1&&x.blending===Pr&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:Te,alphaHash:Re,combine:x.combine,mapUv:ue&&g(x.map.channel),aoMapUv:ce&&g(x.aoMap.channel),lightMapUv:Ee&&g(x.lightMap.channel),bumpMapUv:Pe&&g(x.bumpMap.channel),normalMapUv:Ue&&g(x.normalMap.channel),displacementMapUv:ye&&g(x.displacementMap.channel),emissiveMapUv:Be&&g(x.emissiveMap.channel),metalnessMapUv:Ie&&g(x.metalnessMap.channel),roughnessMapUv:We&&g(x.roughnessMap.channel),anisotropyMapUv:Vt&&g(x.anisotropyMap.channel),clearcoatMapUv:R&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:de&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(x.sheenRoughnessMap.channel),specularMapUv:j&&g(x.specularMap.channel),specularColorMapUv:me&&g(x.specularColorMap.channel),specularIntensityMapUv:Ve&&g(x.specularIntensityMap.channel),transmissionMapUv:N&&g(x.transmissionMap.channel),thicknessMapUv:Q&&g(x.thicknessMap.channel),alphaMapUv:he&&g(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Ue||D),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!I.attributes.uv&&(ue||he),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:H,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ae,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter((we)=>we.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:e.shadowMap.enabled&&A.length>0,shadowMapType:e.shadowMap.type,toneMapping:pe,decodeVideoTexture:ue&&x.map.isVideoTexture===!0&&ot.getTransfer(x.map.colorSpace)===Mt,decodeVideoTextureEmissive:Be&&x.emissiveMap.isVideoTexture===!0&&ot.getTransfer(x.emissiveMap.colorSpace)===Mt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ne&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&x.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(x){let v=[];if(x.shaderID)v.push(x.shaderID);else v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID);if(x.defines!==void 0)for(let A in x.defines)v.push(A),v.push(x.defines[A]);if(x.isRawShaderMaterial===!1)f(v,x),m(v,x);return v.push(x.customProgramCacheKey),v.join()}function f(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapPMREM),x.push(v.envMapMaxLod),x.push(v.envMapSize),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.diffuseRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.numSunLights),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numSunLightShadows),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbeGrids),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function m(x,v){if(a.disableAll(),v.instancing)a.enable(0);if(v.instancingColor)a.enable(1);if(v.instancingMorph)a.enable(2);if(v.matcap)a.enable(3);if(v.envMap)a.enable(4);if(v.normalMapObjectSpace)a.enable(5);if(v.normalMapTangentSpace)a.enable(6);if(v.clearcoat)a.enable(7);if(v.iridescence)a.enable(8);if(v.alphaTest)a.enable(9);if(v.vertexColors)a.enable(10);if(v.vertexAlphas)a.enable(11);if(v.vertexUv1s)a.enable(12);if(v.vertexUv2s)a.enable(13);if(v.vertexUv3s)a.enable(14);if(v.vertexTangents)a.enable(15);if(v.anisotropy)a.enable(16);if(v.alphaHash)a.enable(17);if(v.batching)a.enable(18);if(v.dispersion)a.enable(19);if(v.retroreflection)a.enable(24);if(v.diffuseRoughness)a.enable(25);if(v.batchingColor)a.enable(20);if(v.gradientMap)a.enable(21);if(v.packedNormalMap)a.enable(22);if(v.vertexNormals)a.enable(23);if(x.push(a.mask),a.disableAll(),v.fog)a.enable(0);if(v.useFog)a.enable(1);if(v.flatShading)a.enable(2);if(v.logarithmicDepthBuffer)a.enable(3);if(v.reversedDepthBuffer)a.enable(4);if(v.skinning)a.enable(5);if(v.morphTargets)a.enable(6);if(v.morphNormals)a.enable(7);if(v.morphColors)a.enable(8);if(v.premultipliedAlpha)a.enable(9);if(v.shadowMapEnabled)a.enable(10);if(v.doubleSided)a.enable(11);if(v.flipSided)a.enable(12);if(v.useDepthPacking)a.enable(13);if(v.dithering)a.enable(14);if(v.transmission)a.enable(15);if(v.sheen)a.enable(16);if(v.opaque)a.enable(17);if(v.pointsUvs)a.enable(18);if(v.decodeVideoTexture)a.enable(19);if(v.decodeVideoTextureEmissive)a.enable(20);if(v.alphaToCoverage)a.enable(21);if(v.numLightProbeGrids>0)a.enable(22);if(v.hasPositionAttribute)a.enable(23);x.push(a.mask)}function S(x){let v=u[x.type],A;if(v){let U=ri[v];A=Si.clone(U.uniforms)}else A=x.uniforms;return A}function E(x,v){let A=h.get(v);if(A!==void 0)++A.usedTimes;else A=new vv(e,v,x,s),c.push(A),h.set(v,A);return A}function y(x){if(--x.usedTimes===0){let v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:S,acquireProgram:E,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function bv(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);if(o===void 0)o={},e.set(a,o);return o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function Ev(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.material.id!==t.material.id)return e.material.id-t.material.id;else if(e.materialVariant!==t.materialVariant)return e.materialVariant-t.materialVariant;else if(e.z!==t.z)return e.z-t.z;else return e.id-t.id}function df(e,t){if(e.groupOrder!==t.groupOrder)return e.groupOrder-t.groupOrder;else if(e.renderOrder!==t.renderOrder)return e.renderOrder-t.renderOrder;else if(e.z!==t.z)return t.z-e.z;else return e.id-t.id}function ff(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(u){let g=0;if(u.isInstancedMesh)g+=2;if(u.isSkinnedMesh)g+=1;return g}function o(u,g,p,_,f,m){let S=e[t];if(S===void 0)S={id:u.id,object:u,geometry:g,material:p,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:f,group:m},e[t]=S;else S.id=u.id,S.object=u,S.geometry=g,S.material=p,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=f,S.group=m;return t++,S}function l(u,g,p,_,f,m,S){if(S.reversedDepth===!0)f=-f;let E=o(u,g,p,_,f,m);if(p.transmission>0)i.push(E);else if(p.transparent===!0)s.push(E);else n.push(E)}function c(u,g,p,_,f,m){let S=o(u,g,p,_,f,m);if(p.transmission>0)i.unshift(S);else if(p.transparent===!0)s.unshift(S);else n.unshift(S)}function h(u,g){if(n.length>1)n.sort(u||Ev);if(i.length>1)i.sort(g||df);if(s.length>1)s.sort(g||df)}function d(){for(let u=t,g=e.length;u<g;u++){let p=e[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function Tv(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;if(r===void 0)a=new ff,e.set(i,[a]);else if(s>=r.length)a=new ff,r.push(a);else a=r[s];return a}function n(){e=new WeakMap}return{get:t,dispose:n}}function wv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new P,color:new Me};break;case"SpotLight":n={position:new P,direction:new P,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Me,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":n={color:new Me,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function Av(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1000};break}return e[t.id]=n,n}}}var Rv=0;function Cv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Iv(e){let t=new wv,n=Av(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new P,r=new ut,a=new ut;function o(c){let h=0,d=0,u=0,g=0,p=0,_=0,f=0,m=0,S=0,E=0,y=0,T=0,w=0,x=0,v=0,A=0;c.sort(Cv);for(let C=0,O=c.length;C<O;C++){let L=c[C],{color:I,intensity:G,distance:W}=L,B=null;if(L.shadow&&L.shadow.map)if(L.shadow.map.texture.format===ss)B=L.shadow.map.texture;else B=L.shadow.map.depthTexture||L.shadow.map.texture;if(L.isAmbientLight)h+=I.r*G,d+=I.g*G,u+=I.b*G;else if(L.isSunLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,z=n.get(L);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=z,i.sunShadowMap[p]=B;let ee=q.getViewportCount();for(let ae=0;ae<ee;ae++)i.sunShadowMatrix[_+ae]=q.getMatrix(ae),i.sunShadowCascade[_+ae]=q._cascadeData[ae];_+=ee,p++}i.sun[g]=J,g++}else if(L.isDirectionalLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let q=L.shadow,z=n.get(L);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,i.directionalShadow[f]=z,i.directionalShadowMap[f]=B,i.directionalShadowMatrix[f]=L.shadow.matrix,T++}i.directional[f]=J,f++}else if(L.isSpotLight){let J=t.get(L);J.position.setFromMatrixPosition(L.matrixWorld),J.color.copy(I).multiplyScalar(G),J.distance=W,J.coneCos=Math.cos(L.angle),J.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),J.decay=L.decay,i.spot[S]=J;let q=L.shadow;if(L.map){if(i.spotLightMap[v]=L.map,v++,q.updateMatrices(L),L.castShadow)A++}if(i.spotLightMatrix[S]=q.matrix,L.castShadow){let z=n.get(L);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,i.spotShadow[S]=z,i.spotShadowMap[S]=B,x++}S++}else if(L.isRectAreaLight){let J=t.get(L);J.color.copy(I).multiplyScalar(G),J.halfWidth.set(L.width*0.5,0,0),J.halfHeight.set(0,L.height*0.5,0),i.rectArea[E]=J,E++}else if(L.isPointLight){let J=t.get(L);if(J.color.copy(L.color).multiplyScalar(L.intensity),J.distance=L.distance,J.decay=L.decay,L.castShadow){let q=L.shadow,z=n.get(L);z.shadowIntensity=q.intensity,z.shadowBias=q.bias,z.shadowNormalBias=q.normalBias,z.shadowRadius=q.radius,z.shadowMapSize=q.mapSize,z.shadowCameraNear=q.camera.near,z.shadowCameraFar=q.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=L.shadow.matrix,w++}i.point[m]=J,m++}else if(L.isHemisphereLight){let J=t.get(L);J.skyColor.copy(L.color).multiplyScalar(G),J.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[y]=J,y++}}if(E>0)if(e.has("OES_texture_float_linear")===!0)i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2;else i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2;i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;if(U.sunLength!==g||U.directionalLength!==f||U.pointLength!==m||U.spotLength!==S||U.rectAreaLength!==E||U.hemiLength!==y||U.numSunShadows!==p||U.numDirectionalShadows!==T||U.numPointShadows!==w||U.numSpotShadows!==x||U.numSpotMaps!==v)i.sun.length=g,i.directional.length=f,i.spot.length=S,i.rectArea.length=E,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+v-A,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=A,U.sunLength=g,U.directionalLength=f,U.pointLength=m,U.spotLength=S,U.rectAreaLength=E,U.hemiLength=y,U.numSunShadows=p,U.numDirectionalShadows=T,U.numPointShadows=w,U.numSpotShadows=x,U.numSpotMaps=v,i.version=Rv++}function l(c,h){let d=0,u=0,g=0,p=0,_=0,f=0,m=h.matrixWorldInverse;for(let S=0,E=c.length;S<E;S++){let y=c[S];if(y.isSunLight){let T=i.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),d++}else if(y.isDirectionalLight){let T=i.directional[u];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),u++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*0.5,0,0),T.halfHeight.set(0,y.height*0.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let T=i.point[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),g++}else if(y.isHemisphereLight){let T=i.hemi[f];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:i}}function pf(e){let t=new Iv(e),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){if(d.isLightProbeGrid)s.push(d);else n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(n,d)}let h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pv(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;if(a===void 0)o=new pf(e),t.set(s,[o]);else if(r>=a.length)o=new pf(e),a.push(o);else o=a[r];return o}function i(){t=new WeakMap}return{get:n,dispose:i}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],Uv=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],mf=new ut,ta=new P,dh=new P;function Fv(e,t,n){let i=new Ki,s=new ne,r=new ne,a=new Tt,o=new Zc,l=new $c,c={},h=n.maxTextureSize,d={[Ws]:an,[an]:Ws,[xt]:xt},u=new mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Lv,fragmentShader:Nv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let p=new ct;p.setAttribute("position",new At(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let _=new nt(p,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ji;let m=this.type;this.render=function(w,x,v){if(f.enabled===!1)return;if(f.autoUpdate===!1&&f.needsUpdate===!1)return;if(w.length===0)return;if(this.type===Hu)$e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ji;let A=e.getRenderTarget(),U=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),O=e.state;if(O.setBlending(xi),O.buffers.depth.getReversed()===!0)O.buffers.color.setClear(0,0,0,0);else O.buffers.color.setClear(1,1,1,1);O.buffers.depth.setTest(!0),O.setScissorTest(!1);let L=m!==this.type;if(L)x.traverse(function(I){if(I.material)if(Array.isArray(I.material))I.material.forEach((G)=>G.needsUpdate=!0);else I.material.needsUpdate=!0});for(let I=0,G=w.length;I<G;I++){let W=w[I],B=W.shadow;if(B===void 0){$e("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),s.x>h||s.y>h){if(s.x>h)r.x=Math.floor(h/J.x),s.x=r.x*J.x,B.mapSize.x=r.x;if(s.y>h)r.y=Math.floor(h/J.y),s.y=r.y*J.y,B.mapSize.y=r.y}let q=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||L===!0){if(B.map!==null){if(B.map.depthTexture!==null)B.map.depthTexture.dispose(),B.map.depthTexture=null;B.map.dispose()}if(this.type===ks){if(W.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Wt(s.x,s.y,{format:ss,type:Jt,minFilter:xn,magFilter:xn,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new Ui(s.x,s.y,Cn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=is,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=yn,B.map.depthTexture.magFilter=yn}else{if(W.isPointLight)B.map=new Do(s.x),B.map.depthTexture=new xo(s.x,Di);else B.map=new Wt(s.x,s.y),B.map.depthTexture=new Ui(s.x,s.y,Di);if(B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=is,this.type===ji)B.map.depthTexture.compareFunction=q?Cc:Rc,B.map.depthTexture.minFilter=xn,B.map.depthTexture.magFilter=xn;else B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=yn,B.map.depthTexture.magFilter=yn}B.camera.updateProjectionMatrix()}if(B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y))B.map.setSize(s.x,s.y);let z=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();if(W.isPointLight!==!0)B.updateMatrices(W,v);let ee=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:v.layers;for(let ae=0;ae<z;ae++){let Z=B.getCamera(ae);if(W.isPointLight){let{camera:se,matrix:be}=B,De=W.distance||se.far;if(De!==se.far)se.far=De,se.updateProjectionMatrix();ta.setFromMatrixPosition(W.matrixWorld),se.position.copy(ta),dh.copy(se.position),dh.add(Dv[ae]),se.up.copy(Uv[ae]),se.lookAt(dh),se.updateMatrixWorld(),be.makeTranslation(-ta.x,-ta.y,-ta.z),mf.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),B._frustum.setFromProjectionMatrix(mf,se.coordinateSystem,se.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,ae),e.clear();else{if(ae===0)e.setRenderTarget(B.map),e.clear();let se=B.getViewport(ae);a.set(r.x*se.x,r.y*se.y,r.x*se.z,r.y*se.w),O.viewport(a)}i=B.getFrustum(ae),y(x,v,Z,W,ee,this.type)}if(B.isPointLightShadow!==!0&&this.type===ks)S(B,v);B.needsUpdate=!1}m=this.type,f.needsUpdate=!1,e.setRenderTarget(A,U,C)};function S(w,x){let v=t.update(_);if(u.defines.VSM_SAMPLES!==w.blurSamples)u.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0;if(w.mapPass===null)w.mapPass=new Wt(s.x,s.y,{format:ss,type:Jt});else if(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)w.mapPass.setSize(w.map.width,w.map.height);u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,e.setRenderTarget(w.mapPass),e.clear(),e.renderBufferDirect(x,null,v,u,_,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,e.setRenderTarget(w.map),e.clear(),e.renderBufferDirect(x,null,v,g,_,null)}function E(w,x,v,A){let U=null,C=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)U=C;else if(U=v.isPointLight===!0?l:o,e.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=U.uuid,L=x.uuid,I=c[O];if(I===void 0)I={},c[O]=I;let G=I[L];if(G===void 0)G=U.clone(),I[L]=G,x.addEventListener("dispose",T);U=G}if(U.visible=x.visible,U.wireframe=x.wireframe,A===ks)U.side=x.shadowSide!==null?x.shadowSide:x.side;else U.side=x.shadowSide!==null?x.shadowSide:d[x.side];if(U.alphaMap=x.alphaMap,U.alphaTest=x.alphaToCoverage===!0?0.5:x.alphaTest,U.map=x.map,U.clipShadows=x.clipShadows,U.clippingPlanes=x.clippingPlanes,U.clipIntersection=x.clipIntersection,U.displacementMap=x.displacementMap,U.displacementScale=x.displacementScale,U.displacementBias=x.displacementBias,U.wireframeLinewidth=x.wireframeLinewidth,U.linewidth=x.linewidth,v.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let O=e.properties.get(U);O.light=v}return U}function y(w,x,v,A,U,C){if(w.visible===!1)return;if(w.layers.test(U)&&(w.isMesh||w.isLine||w.isPoints)){if((w.castShadow||w.receiveShadow&&C===ks)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let I=t.update(w),G=w.material;if(Array.isArray(G)){let W=I.groups;for(let B=0,J=W.length;B<J;B++){let q=W[B],z=G[q.materialIndex];if(z&&z.visible){let ee=E(w,z,A,C);w.onBeforeShadow(e,w,x,v,I,ee,q),e.renderBufferDirect(v,null,I,ee,w,q),w.onAfterShadow(e,w,x,v,I,ee,q)}}}else if(G.visible){let W=E(w,G,A,C);w.onBeforeShadow(e,w,x,v,I,W,null),e.renderBufferDirect(v,null,I,W,w,null),w.onAfterShadow(e,w,x,v,I,W,null)}}}let L=w.children;for(let I=0,G=L.length;I<G;I++)y(L[I],x,v,A,U,C)}function T(w){w.target.removeEventListener("dispose",T);for(let v in c){let A=c[v],U=w.target.uuid;if(U in A)A[U].dispose(),delete A[U]}}}function Ov(e,t){function n(){let N=!1,Q=new Tt,re=null,he=new Tt(0,0,0,0);return{setMask:function(Te){if(re!==Te&&!N)e.colorMask(Te,Te,Te,Te),re=Te},setLocked:function(Te){N=Te},setClear:function(Te,Re,Ne,pe,et){if(et===!0)Te*=pe,Re*=pe,Ne*=pe;if(Q.set(Te,Re,Ne,pe),he.equals(Q)===!1)e.clearColor(Te,Re,Ne,pe),he.copy(Q)},reset:function(){N=!1,re=null,he.set(-1,0,0,0)}}}function i(){let N=!1,Q=!1,re=null,he=null,Te=null;return{setReversed:function(Re){if(Q!==Re){let Ne=t.get("EXT_clip_control");if(Re)Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT);else Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT);Q=Re;let pe=Te;Te=null,this.setClear(pe)}},getReversed:function(){return Q},setTest:function(Re){if(Re)H(e.DEPTH_TEST);else Se(e.DEPTH_TEST)},setMask:function(Re){if(re!==Re&&!N)e.depthMask(Re),re=Re},setFunc:function(Re){if(Q)Re=Ud[Re];if(he!==Re){switch(Re){case od:e.depthFunc(e.NEVER);break;case ld:e.depthFunc(e.ALWAYS);break;case cd:e.depthFunc(e.LESS);break;case Gl:e.depthFunc(e.LEQUAL);break;case hd:e.depthFunc(e.EQUAL);break;case ud:e.depthFunc(e.GEQUAL);break;case dd:e.depthFunc(e.GREATER);break;case fd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}he=Re}},setLocked:function(Re){N=Re},setClear:function(Re){if(Te!==Re){if(Te=Re,Q)Re=1-Re;e.clearDepth(Re)}},reset:function(){N=!1,re=null,he=null,Te=null,Q=!1}}}function s(){let N=!1,Q=null,re=null,he=null,Te=null,Re=null,Ne=null,pe=null,et=null;return{setTest:function(Ge){if(!N)if(Ge)H(e.STENCIL_TEST);else Se(e.STENCIL_TEST)},setMask:function(Ge){if(Q!==Ge&&!N)e.stencilMask(Ge),Q=Ge},setFunc:function(Ge,we,st){if(re!==Ge||he!==we||Te!==st)e.stencilFunc(Ge,we,st),re=Ge,he=we,Te=st},setOp:function(Ge,we,st){if(Re!==Ge||Ne!==we||pe!==st)e.stencilOp(Ge,we,st),Re=Ge,Ne=we,pe=st},setLocked:function(Ge){N=Ge},setClear:function(Ge){if(et!==Ge)e.clearStencil(Ge),et=Ge},reset:function(){N=!1,Q=null,re=null,he=null,Te=null,Re=null,Ne=null,pe=null,et=null}}}let r=new n,a=new i,o=new s,l={},c=new WeakMap,h={},d={},u={},g=new WeakMap,p=[],_=null,f=!1,m=null,S=null,E=null,y=null,T=null,w=null,x=null,v=new Me(0,0,0),A=0,U=!1,C=null,O=null,L=null,I=null,G=null,W=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,J=0,q=e.getParameter(e.VERSION);if(q.indexOf("WebGL")!==-1)J=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=J>=1;else if(q.indexOf("OpenGL ES")!==-1)J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=J>=2;let z=null,ee={},ae=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),se=new Tt().fromArray(ae),be=new Tt().fromArray(Z);function De(N,Q,re,he){let Te=new Uint8Array(4),Re=e.createTexture();e.bindTexture(N,Re),e.texParameteri(N,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(N,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ne=0;Ne<re;Ne++)if(N===e.TEXTURE_3D||N===e.TEXTURE_2D_ARRAY)e.texImage3D(Q,0,e.RGBA,1,1,he,0,e.RGBA,e.UNSIGNED_BYTE,Te);else e.texImage2D(Q+Ne,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return Re}let ze={};ze[e.TEXTURE_2D]=De(e.TEXTURE_2D,e.TEXTURE_2D,1),ze[e.TEXTURE_CUBE_MAP]=De(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ze[e.TEXTURE_2D_ARRAY]=De(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ze[e.TEXTURE_3D]=De(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(e.DEPTH_TEST),a.setFunc(Gl),Ue(!1),ye(Bl),H(e.CULL_FACE),Ee(xi);function H(N){if(h[N]!==!0)e.enable(N),h[N]=!0}function Se(N){if(h[N]!==!1)e.disable(N),h[N]=!1}function ge(N,Q){if(N===e.FRAMEBUFFER){if(u[e.DRAW_FRAMEBUFFER]===Q&&u[e.READ_FRAMEBUFFER]===Q)return!1;return e.bindFramebuffer(e.FRAMEBUFFER,Q),u[e.DRAW_FRAMEBUFFER]=Q,u[e.READ_FRAMEBUFFER]=Q,!0}if(u[N]===Q)return!1;return e.bindFramebuffer(N,Q),u[N]=Q,!0}function ue(N){if(N===e.FRAMEBUFFER)N=e.DRAW_FRAMEBUFFER;return u[N]||null}function Le(N,Q){let re=p,he=!1;if(N){if(re=g.get(Q),re===void 0)re=[],g.set(Q,re);let Te=N.textures;if(re.length!==Te.length||re[0]!==e.COLOR_ATTACHMENT0){for(let Re=0,Ne=Te.length;Re<Ne;Re++)re[Re]=e.COLOR_ATTACHMENT0+Re;re.length=Te.length,he=!0}}else if(re[0]!==e.BACK)re[0]=e.BACK,he=!0;if(he)e.drawBuffers(re)}function te(N){if(_!==N)return e.useProgram(N),_=N,!0;return!1}let le={[Vs]:e.FUNC_ADD,[ku]:e.FUNC_SUBTRACT,[Wu]:e.FUNC_REVERSE_SUBTRACT};le[Vu]=e.MIN,le[Xu]=e.MAX;let ce={[qu]:e.ZERO,[Yu]:e.ONE,[Zu]:e.SRC_COLOR,[Ju]:e.SRC_ALPHA,[nd]:e.SRC_ALPHA_SATURATE,[ed]:e.DST_COLOR,[Qu]:e.DST_ALPHA,[$u]:e.ONE_MINUS_SRC_COLOR,[Ku]:e.ONE_MINUS_SRC_ALPHA,[td]:e.ONE_MINUS_DST_COLOR,[ju]:e.ONE_MINUS_DST_ALPHA,[id]:e.CONSTANT_COLOR,[sd]:e.ONE_MINUS_CONSTANT_COLOR,[rd]:e.CONSTANT_ALPHA,[ad]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(N,Q,re,he,Te,Re,Ne,pe,et,Ge){if(N===xi){if(f===!0)Se(e.BLEND),f=!1;return}if(f===!1)H(e.BLEND),f=!0;if(N!==Gu){if(N!==m||Ge!==U){if(S!==Vs||T!==Vs)e.blendEquation(e.FUNC_ADD),S=Vs,T=Vs;if(Ge)switch(N){case Pr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jt:e.blendFunc(e.ONE,e.ONE);break;case zl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Hl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ze("WebGLState: Invalid blending: ",N);break}else switch(N){case Pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case jt:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case zl:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",N);break}E=null,y=null,w=null,x=null,v.set(0,0,0),A=0,m=N,U=Ge}return}if(Te=Te||Q,Re=Re||re,Ne=Ne||he,Q!==S||Te!==T)e.blendEquationSeparate(le[Q],le[Te]),S=Q,T=Te;if(re!==E||he!==y||Re!==w||Ne!==x)e.blendFuncSeparate(ce[re],ce[he],ce[Re],ce[Ne]),E=re,y=he,w=Re,x=Ne;if(pe.equals(v)===!1||et!==A)e.blendColor(pe.r,pe.g,pe.b,et),v.copy(pe),A=et;m=N,U=!1}function Pe(N,Q){N.side===xt?Se(e.CULL_FACE):H(e.CULL_FACE);let re=N.side===an;if(Q)re=!re;Ue(re),N.blending===Pr&&N.transparent===!1?Ee(xi):Ee(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let he=N.stencilWrite;if(o.setTest(he),he)o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass);Ie(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?H(e.SAMPLE_ALPHA_TO_COVERAGE):Se(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){if(C!==N){if(N)e.frontFace(e.CW);else e.frontFace(e.CCW);C=N}}function ye(N){if(N!==Bu){if(H(e.CULL_FACE),N!==O)if(N===Bl)e.cullFace(e.BACK);else if(N===zu)e.cullFace(e.FRONT);else e.cullFace(e.FRONT_AND_BACK)}else Se(e.CULL_FACE);O=N}function Be(N){if(N!==L){if(B)e.lineWidth(N);L=N}}function Ie(N,Q,re){if(N){if(H(e.POLYGON_OFFSET_FILL),I!==Q||G!==re){if(I=Q,G=re,a.getReversed())Q=-Q,re=-re;e.polygonOffset(Q,re)}}else Se(e.POLYGON_OFFSET_FILL)}function We(N){if(N)H(e.SCISSOR_TEST);else Se(e.SCISSOR_TEST)}function D(N){if(N===void 0)N=e.TEXTURE0+W-1;if(z!==N)e.activeTexture(N),z=N}function St(N,Q,re){if(re===void 0)if(z===null)re=e.TEXTURE0+W-1;else re=z;let he=ee[re];if(he===void 0)he={type:void 0,texture:void 0},ee[re]=he;if(he.type!==N||he.texture!==Q){if(z!==re)e.activeTexture(re),z=re;e.bindTexture(N,Q||ze[N]),he.type=N,he.texture=Q}}function qe(){let N=ee[z];if(N!==void 0&&N.type!==void 0)e.bindTexture(N.type,null),N.type=void 0,N.texture=void 0}function vt(){try{e.compressedTexImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function fe(){try{e.compressedTexImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function pt(){try{e.texSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Ye(){try{e.texSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Qe(){try{e.compressedTexSubImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function Vt(){try{e.compressedTexSubImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function R(){try{e.texStorage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function M(){try{e.texStorage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function k(){try{e.texImage2D(...arguments)}catch(N){Ze("WebGLState:",N)}}function oe(){try{e.texImage3D(...arguments)}catch(N){Ze("WebGLState:",N)}}function ie(N){if(d[N]!==void 0)return d[N];else return e.getParameter(N)}function de(N,Q){if(d[N]!==Q)e.pixelStorei(N,Q),d[N]=Q}function xe(N){if(se.equals(N)===!1)e.scissor(N.x,N.y,N.z,N.w),se.copy(N)}function K(N){if(be.equals(N)===!1)e.viewport(N.x,N.y,N.z,N.w),be.copy(N)}function j(N,Q){let re=c.get(Q);if(re===void 0)re=new WeakMap,c.set(Q,re);let he=re.get(N);if(he===void 0)he=e.getUniformBlockIndex(Q,N.name),e.uniformBlockBinding(Q,he,he),re.set(N,he)}function me(N,Q,re){let Te=c.get(Q).get(N);if(l[Te]!==re)e.bindBufferBase(e.UNIFORM_BUFFER,Te,re),l[Te]=re}function Ve(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},z=null,ee={},u={},l={},g=new WeakMap,p=[],_=null,f=!1,m=null,S=null,E=null,y=null,T=null,w=null,x=null,v=new Me(0,0,0),A=0,U=!1,C=null,O=null,L=null,I=null,G=null,se.set(0,0,e.canvas.width,e.canvas.height),be.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:Se,bindFramebuffer:ge,getBoundFramebuffer:ue,drawBuffers:Le,useProgram:te,setBlending:Ee,setMaterial:Pe,setFlipSided:Ue,setCullFace:ye,setLineWidth:Be,setPolygonOffset:Ie,setScissorTest:We,activeTexture:D,bindTexture:St,unbindTexture:qe,compressedTexImage2D:vt,compressedTexImage3D:fe,texImage2D:k,texImage3D:oe,pixelStorei:de,getParameter:ie,updateUBOMapping:j,uniformBlockBinding:me,texStorage2D:R,texStorage3D:M,texSubImage2D:pt,texSubImage3D:Ye,compressedTexSubImage2D:Qe,compressedTexSubImage3D:Vt,scissor:xe,viewport:K,reset:Ve}}function Bv(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,d=new Set,u,g=new WeakMap,p=new Set,_=new FinalizationRegistry((R)=>p.delete(R)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(R){}function m(R,M){return f?new OffscreenCanvas(R,M):Tr("canvas")}function S(R,M,k){let oe=1,ie=Vt(R);if(ie.width>k||ie.height>k)oe=k/Math.max(ie.width,ie.height);if(oe<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(oe*ie.width),xe=Math.floor(oe*ie.height);if(u===void 0)u=m(de,xe);let K=M?m(de,xe):u;return K.width=de,K.height=xe,K.getContext("2d").drawImage(R,0,0,de,xe),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+de+"x"+xe+")."),K}else{if("data"in R)$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+").");return R}return R}function E(R){if(R.type===Cn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1))return!1;return R.generateMipmaps}function y(R){e.generateMipmap(R)}function T(R){if(R.isWebGLCubeRenderTarget)return e.TEXTURE_CUBE_MAP;if(R.isWebGL3DRenderTarget)return e.TEXTURE_3D;if(R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture)return e.TEXTURE_2D_ARRAY;return e.TEXTURE_2D}function w(R,M,k,oe,ie,de=!1){if(R!==null){if(e[R]!==void 0)return e[R];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xe;if(oe){if(xe=t.get("EXT_texture_norm16"),!xe)$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let K=M;if(M===e.RED){if(k===e.FLOAT)K=e.R32F;if(k===e.HALF_FLOAT)K=e.R16F;if(k===e.UNSIGNED_BYTE)K=e.R8;if(k===e.UNSIGNED_SHORT&&xe)K=xe.R16_EXT;if(k===e.SHORT&&xe)K=xe.R16_SNORM_EXT}if(M===e.RED_INTEGER){if(k===e.UNSIGNED_BYTE)K=e.R8UI;if(k===e.UNSIGNED_SHORT)K=e.R16UI;if(k===e.UNSIGNED_INT)K=e.R32UI;if(k===e.BYTE)K=e.R8I;if(k===e.SHORT)K=e.R16I;if(k===e.INT)K=e.R32I}if(M===e.RG){if(k===e.FLOAT)K=e.RG32F;if(k===e.HALF_FLOAT)K=e.RG16F;if(k===e.UNSIGNED_BYTE)K=e.RG8;if(k===e.UNSIGNED_SHORT&&xe)K=xe.RG16_EXT;if(k===e.SHORT&&xe)K=xe.RG16_SNORM_EXT}if(M===e.RG_INTEGER){if(k===e.UNSIGNED_BYTE)K=e.RG8UI;if(k===e.UNSIGNED_SHORT)K=e.RG16UI;if(k===e.UNSIGNED_INT)K=e.RG32UI;if(k===e.BYTE)K=e.RG8I;if(k===e.SHORT)K=e.RG16I;if(k===e.INT)K=e.RG32I}if(M===e.RGB_INTEGER){if(k===e.UNSIGNED_BYTE)K=e.RGB8UI;if(k===e.UNSIGNED_SHORT)K=e.RGB16UI;if(k===e.UNSIGNED_INT)K=e.RGB32UI;if(k===e.BYTE)K=e.RGB8I;if(k===e.SHORT)K=e.RGB16I;if(k===e.INT)K=e.RGB32I}if(M===e.RGBA_INTEGER){if(k===e.UNSIGNED_BYTE)K=e.RGBA8UI;if(k===e.UNSIGNED_SHORT)K=e.RGBA16UI;if(k===e.UNSIGNED_INT)K=e.RGBA32UI;if(k===e.BYTE)K=e.RGBA8I;if(k===e.SHORT)K=e.RGBA16I;if(k===e.INT)K=e.RGBA32I}if(M===e.RGB){if(k===e.UNSIGNED_SHORT&&xe)K=xe.RGB16_EXT;if(k===e.SHORT&&xe)K=xe.RGB16_SNORM_EXT;if(k===e.UNSIGNED_INT_5_9_9_9_REV)K=e.RGB9_E5;if(k===e.UNSIGNED_INT_10F_11F_11F_REV)K=e.R11F_G11F_B10F}if(M===e.RGBA){let j=de?Ac:ot.getTransfer(ie);if(k===e.FLOAT)K=e.RGBA32F;if(k===e.HALF_FLOAT)K=e.RGBA16F;if(k===e.UNSIGNED_BYTE)K=j===Mt?e.SRGB8_ALPHA8:e.RGBA8;if(k===e.UNSIGNED_SHORT&&xe)K=xe.RGBA16_EXT;if(k===e.SHORT&&xe)K=xe.RGBA16_SNORM_EXT;if(k===e.UNSIGNED_SHORT_4_4_4_4)K=e.RGBA4;if(k===e.UNSIGNED_SHORT_5_5_5_1)K=e.RGB5_A1}if(K===e.R16F||K===e.R32F||K===e.RG16F||K===e.RG32F||K===e.RGBA16F||K===e.RGBA32F)t.get("EXT_color_buffer_float");return K}function x(R,M){let k;if(R){if(M===null||M===Di||M===ns)k=e.DEPTH24_STENCIL8;else if(M===Cn)k=e.DEPTH32F_STENCIL8;else if(M===Hr)k=e.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(M===null||M===Di||M===ns)k=e.DEPTH_COMPONENT24;else if(M===Cn)k=e.DEPTH_COMPONENT32F;else if(M===Hr)k=e.DEPTH_COMPONENT16;return k}function v(R,M){if(E(R)===!0||R.isFramebufferTexture&&R.minFilter!==yn&&R.minFilter!==xn)return Math.log2(Math.max(M.width,M.height))+1;else if(R.mipmaps.length>0)return R.mipmaps.length;else if(R.isCompressedTexture&&Array.isArray(R.image))return M.mipmaps.length;else return 1}function A(R){let M=new WeakRef(R);i.get(R).__ref=M,p.add(M),_.register(R,M,M)}function U(R){let M=i.get(R).__ref;if(M===void 0)return;p.delete(M),_.unregister(M)}function C(R){L(R.target)}function O(R){I(R.target)}function L(R){if(R.removeEventListener("dispose",C),U(R),W(R),R.isVideoTexture)h.delete(R);if(R.isHTMLTexture)d.delete(R)}function I(R){R.removeEventListener("dispose",O),U(R),J(R)}function G(){for(let R of p){let M=R.deref();if(M===void 0)continue;if(M.isRenderTarget===!0)I(M);else L(M)}p.clear(),d.clear()}function W(R){let M=i.get(R);if(M.__webglInit===void 0)return;let k=R.source,oe=g.get(k);if(oe){let ie=oe[M.__cacheKey];if(ie.usedTimes--,ie.usedTimes===0)B(R);if(Object.keys(oe).length===0)g.delete(k)}i.remove(R)}function B(R){let M=i.get(R);e.deleteTexture(M.__webglTexture);let k=R.source,oe=g.get(k);delete oe[M.__cacheKey],a.memory.textures--}function J(R){let M=i.get(R);if(M.__depthDisposeCallback)M.__depthDisposeCallback();let k=R.depthTexture;if(k&&k.renderTarget===R)L(k);if(R.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(M.__webglFramebuffer[ie]))for(let de=0;de<M.__webglFramebuffer[ie].length;de++)e.deleteFramebuffer(M.__webglFramebuffer[ie][de]);else e.deleteFramebuffer(M.__webglFramebuffer[ie]);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer[ie])}else{if(Array.isArray(M.__webglFramebuffer))for(let ie=0;ie<M.__webglFramebuffer.length;ie++)e.deleteFramebuffer(M.__webglFramebuffer[ie]);else e.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer)e.deleteRenderbuffer(M.__webglDepthbuffer);if(M.__webglMultisampledFramebuffer)e.deleteFramebuffer(M.__webglMultisampledFramebuffer);if(M.__webglColorRenderbuffer){for(let ie=0;ie<M.__webglColorRenderbuffer.length;ie++)if(M.__webglColorRenderbuffer[ie])e.deleteRenderbuffer(M.__webglColorRenderbuffer[ie])}if(M.__webglDepthRenderbuffer)e.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let oe=R.textures;for(let ie=0,de=oe.length;ie<de;ie++){let xe=i.get(oe[ie]);if(xe.__webglTexture)e.deleteTexture(xe.__webglTexture),a.memory.textures--;i.remove(oe[ie])}i.remove(R)}let q=0;function z(){q=0}function ee(){return q}function ae(R){q=R}function Z(){let R=q;if(R>=s.maxTextures)$e("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures);return q+=1,R}function se(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function be(R,M){let k=i.get(R);if(R.isVideoTexture)Ye(R);if(R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&k.__version!==R.version){let oe=R.image;if(oe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(k,R,M);return}}else if(R.isExternalTexture)k.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D,k.__webglTexture,e.TEXTURE0+M)}function De(R,M){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ee(k,R,M);return}else if(R.isExternalTexture)k.__webglTexture=R.sourceTexture?R.sourceTexture:null;n.bindTexture(e.TEXTURE_2D_ARRAY,k.__webglTexture,e.TEXTURE0+M)}function ze(R,M){let k=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&k.__version!==R.version){Ee(k,R,M);return}n.bindTexture(e.TEXTURE_3D,k.__webglTexture,e.TEXTURE0+M)}function H(R,M){let k=i.get(R);if(R.version>0&&k.__version!==R.version){Pe(k,R,M);return}n.bindTexture(e.TEXTURE_CUBE_MAP,k.__webglTexture,e.TEXTURE0+M)}let Se={[ja]:e.REPEAT,[eo]:e.CLAMP_TO_EDGE,[xd]:e.MIRRORED_REPEAT},ge={[yn]:e.NEAREST,[to]:e.NEAREST_MIPMAP_NEAREST,[kl]:e.NEAREST_MIPMAP_LINEAR,[xn]:e.LINEAR,[_d]:e.LINEAR_MIPMAP_NEAREST,[Ni]:e.LINEAR_MIPMAP_LINEAR},ue={[Ad]:e.NEVER,[Ic]:e.ALWAYS,[Rd]:e.LESS,[Rc]:e.LEQUAL,[Cd]:e.EQUAL,[Cc]:e.GEQUAL,[Id]:e.GREATER,[Pd]:e.NOTEQUAL};function Le(R,M){let{magFilter:k,minFilter:oe}=M;if(M.type===Cn&&M.format!==is&&M.format!==_i&&t.has("OES_texture_float_linear")===!1){if(k!==yn||oe!==yn&&oe!==to)Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.");k=yn,oe=oe!==yn&&oe!==xn&&M.mipmaps.length>0?to:yn}if(e.texParameteri(R,e.TEXTURE_WRAP_S,Se[M.wrapS]),e.texParameteri(R,e.TEXTURE_WRAP_T,Se[M.wrapT]),R===e.TEXTURE_3D||R===e.TEXTURE_2D_ARRAY)e.texParameteri(R,e.TEXTURE_WRAP_R,Se[M.wrapR]);if(e.texParameteri(R,e.TEXTURE_MAG_FILTER,ge[k]),e.texParameteri(R,e.TEXTURE_MIN_FILTER,ge[oe]),M.compareFunction)e.texParameteri(R,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(R,e.TEXTURE_COMPARE_FUNC,ue[M.compareFunction]);if(t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===yn)return;if(M.minFilter!==kl&&M.minFilter!==Ni)return;if(M.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let ie=t.get("EXT_texture_filter_anisotropic");e.texParameterf(R,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function te(R,M){let k=!1;if(R.__webglInit===void 0)R.__webglInit=!0,M.addEventListener("dispose",C),A(M);let oe=M.source,ie=g.get(oe);if(ie===void 0)ie={},g.set(oe,ie);let de=se(M);if(de!==R.__cacheKey){if(ie[de]===void 0)ie[de]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,k=!0;ie[de].usedTimes++;let xe=ie[R.__cacheKey];if(xe!==void 0){if(ie[R.__cacheKey].usedTimes--,xe.usedTimes===0)B(M)}R.__cacheKey=de,R.__webglTexture=ie[de].texture}return k}function le(R,M,k){return Math.floor(Math.floor(R/k)/M)}function ce(R,M,k,oe){let de=R.updateRanges;if(de.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,M.width,M.height,k,oe,M.data);else{de.sort((Ve,N)=>Ve.start-N.start);let xe=0;for(let Ve=1;Ve<de.length;Ve++){let N=de[xe],Q=de[Ve],re=N.start+N.count,he=le(Q.start,M.width,4),Te=le(N.start,M.width,4);if(Q.start<=re+1&&he===Te&&le(Q.start+Q.count-1,M.width,4)===he)N.count=Math.max(N.count,Q.start+Q.count-N.start);else++xe,de[xe]=Q}de.length=xe+1;let K=n.getParameter(e.UNPACK_ROW_LENGTH),j=n.getParameter(e.UNPACK_SKIP_PIXELS),me=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,M.width);for(let Ve=0,N=de.length;Ve<N;Ve++){let Q=de[Ve],re=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),Te=re%M.width,Re=Math.floor(re/M.width),Ne=he,pe=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(e.UNPACK_SKIP_ROWS,Re),n.texSubImage2D(e.TEXTURE_2D,0,Te,Re,Ne,1,k,oe,M.data)}R.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,K),n.pixelStorei(e.UNPACK_SKIP_PIXELS,j),n.pixelStorei(e.UNPACK_SKIP_ROWS,me)}}function Ee(R,M,k){let oe=e.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)oe=e.TEXTURE_2D_ARRAY;if(M.isData3DTexture)oe=e.TEXTURE_3D;let ie=te(R,M),de=M.source;n.bindTexture(oe,R.__webglTexture,e.TEXTURE0+k);let xe=i.get(de);if(de.version!==xe.__version||ie===!0){if(n.activeTexture(e.TEXTURE0+k),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let pe=ot.getPrimaries(ot.workingColorSpace),et=M.colorSpace===rs?null:ot.getPrimaries(M.colorSpace),Ge=M.colorSpace===rs||pe===et?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment);let j=S(M.image,!1,s.maxTextureSize);j=Qe(M,j);let me=r.convert(M.format,M.colorSpace),Ve=r.convert(M.type),N=w(M.internalFormat,me,Ve,M.normalized,M.colorSpace,M.isVideoTexture);Le(oe,M);let Q,re=M.mipmaps,he=M.isVideoTexture!==!0,Te=xe.__version===void 0||ie===!0,Re=de.dataReady,Ne=v(M,j);if(M.isDepthTexture){if(N=x(M.format===_i,M.type),Te)if(he)n.texStorage2D(e.TEXTURE_2D,1,N,j.width,j.height);else n.texImage2D(e.TEXTURE_2D,0,N,j.width,j.height,0,me,Ve,null)}else if(M.isDataTexture)if(re.length>0){if(he&&Te)n.texStorage2D(e.TEXTURE_2D,Ne,N,re[0].width,re[0].height);for(let pe=0,et=re.length;pe<et;pe++)if(Q=re[pe],he){if(Re)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,Q.width,Q.height,me,Ve,Q.data)}else n.texImage2D(e.TEXTURE_2D,pe,N,Q.width,Q.height,0,me,Ve,Q.data);M.generateMipmaps=!1}else if(he){if(Te)n.texStorage2D(e.TEXTURE_2D,Ne,N,j.width,j.height);if(Re)ce(M,j,me,Ve)}else n.texImage2D(e.TEXTURE_2D,0,N,j.width,j.height,0,me,Ve,j.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(he&&Te)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,N,re[0].width,re[0].height,j.depth);for(let pe=0,et=re.length;pe<et;pe++)if(Q=re[pe],M.format!==Vn)if(me!==null)if(he){if(Re)if(M.layerUpdates.size>0){let Ge=hh(Q.width,Q.height,M.format,M.type);for(let we of M.layerUpdates){let st=Q.data.subarray(we*Ge/Q.data.BYTES_PER_ELEMENT,(we+1)*Ge/Q.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,we,Q.width,Q.height,1,me,st)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,Q.width,Q.height,j.depth,me,Q.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,pe,N,Q.width,Q.height,j.depth,0,Q.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(Re)n.texSubImage3D(e.TEXTURE_2D_ARRAY,pe,0,0,0,Q.width,Q.height,j.depth,me,Ve,Q.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,pe,N,Q.width,Q.height,j.depth,0,me,Ve,Q.data);if(M.layerUpdates.size>0)M.clearLayerUpdates()}else{if(he&&Te)n.texStorage2D(e.TEXTURE_2D,Ne,N,re[0].width,re[0].height);for(let pe=0,et=re.length;pe<et;pe++)if(Q=re[pe],M.format!==Vn)if(me!==null)if(he){if(Re)n.compressedTexSubImage2D(e.TEXTURE_2D,pe,0,0,Q.width,Q.height,me,Q.data)}else n.compressedTexImage2D(e.TEXTURE_2D,pe,N,Q.width,Q.height,0,Q.data);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(he){if(Re)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,Q.width,Q.height,me,Ve,Q.data)}else n.texImage2D(e.TEXTURE_2D,pe,N,Q.width,Q.height,0,me,Ve,Q.data)}else if(M.isDataArrayTexture)if(he){if(Te)n.texStorage3D(e.TEXTURE_2D_ARRAY,Ne,N,j.width,j.height,j.depth);if(Re)if(M.layerUpdates.size>0){let pe=hh(j.width,j.height,M.format,M.type);for(let et of M.layerUpdates){let Ge=j.data.subarray(et*pe/j.data.BYTES_PER_ELEMENT,(et+1)*pe/j.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,et,j.width,j.height,1,me,Ve,Ge)}M.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,me,Ve,j.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,N,j.width,j.height,j.depth,0,me,Ve,j.data);else if(M.isData3DTexture)if(he){if(Te)n.texStorage3D(e.TEXTURE_3D,Ne,N,j.width,j.height,j.depth);if(Re)n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,me,Ve,j.data)}else n.texImage3D(e.TEXTURE_3D,0,N,j.width,j.height,j.depth,0,me,Ve,j.data);else if(M.isFramebufferTexture){if(Te)if(he)n.texStorage2D(e.TEXTURE_2D,Ne,N,j.width,j.height);else{let pe=j.width,et=j.height;for(let Ge=0;Ge<Ne;Ge++)n.texImage2D(e.TEXTURE_2D,Ge,N,pe,et,0,me,Ve,null),pe>>=1,et>>=1}}else if(M.isHTMLTexture){if(typeof e.texElementSubImage2D==="function"){let pe=e.canvas;if(pe.getAttribute("content")!=="drawable")pe.setAttribute("content","drawable");if(!j.hasAttribute("drawable"))j.setAttribute("drawable","");if(j.parentNode!==pe){pe.appendChild(j),d.add(M),pe.onpaint=(st)=>{let Gt=st.changedElements;for(let wn of d)if(Gt.includes(wn.image))wn.needsUpdate=!0},pe.requestPaint();return}let et;try{et=pe.getElementImageDefaultSize(j)}catch(st){if(st.name!=="InvalidStateError")throw st;pe.requestPaint();return}let Ge=Math.ceil(et.width),we=Math.ceil(et.height);if(Ge===0||we===0)return;if(Te||R.__width!==Ge||R.__height!==we)n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Ge,we,0,e.RGBA,e.UNSIGNED_BYTE,null),R.__width=Ge,R.__height=we;e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:Ge,height:we}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(re.length>0){if(he&&Te){let pe=Vt(re[0]);n.texStorage2D(e.TEXTURE_2D,Ne,N,pe.width,pe.height)}for(let pe=0,et=re.length;pe<et;pe++)if(Q=re[pe],he){if(Re)n.texSubImage2D(e.TEXTURE_2D,pe,0,0,me,Ve,Q)}else n.texImage2D(e.TEXTURE_2D,pe,N,me,Ve,Q);M.generateMipmaps=!1}else if(he){if(Te){let pe=Vt(j);n.texStorage2D(e.TEXTURE_2D,Ne,N,pe.width,pe.height)}if(Re)n.texSubImage2D(e.TEXTURE_2D,0,0,0,me,Ve,j)}else n.texImage2D(e.TEXTURE_2D,0,N,me,Ve,j);if(E(M)&&M.mipmapsAutoUpdate===!0)y(oe);if(xe.__version=de.version,M.onUpdate)M.onUpdate(M)}R.__version=M.version}function Pe(R,M,k){if(M.image.length!==6)return;let oe=te(R,M),ie=M.source;n.bindTexture(e.TEXTURE_CUBE_MAP,R.__webglTexture,e.TEXTURE0+k);let de=i.get(ie);if(ie.version!==de.__version||oe===!0){n.activeTexture(e.TEXTURE0+k);let xe=ot.getPrimaries(ot.workingColorSpace),K=M.colorSpace===rs?null:ot.getPrimaries(M.colorSpace),j=M.colorSpace===rs||xe===K?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let me=M.isCompressedTexture||M.image[0].isCompressedTexture,Ve=M.image[0]&&M.image[0].isDataTexture,N=[];for(let we=0;we<6;we++){if(!me&&!Ve)N[we]=S(M.image[we],!0,s.maxCubemapSize);else N[we]=Ve?M.image[we].image:M.image[we];N[we]=Qe(M,N[we])}let Q=N[0],re=r.convert(M.format,M.colorSpace),he=r.convert(M.type),Te=w(M.internalFormat,re,he,M.normalized,M.colorSpace),Re=M.isVideoTexture!==!0,Ne=de.__version===void 0||oe===!0,pe=ie.dataReady,et=v(M,Q);Le(e.TEXTURE_CUBE_MAP,M);let Ge;if(M.isDepthTexture){if(Te=x(M.format===_i,M.type),Ne)if(Re)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,Te,Q.width,Q.height);else for(let we=0;we<6;we++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,Q.width,Q.height,0,re,he,null)}else if(me){if(Re&&Ne)n.texStorage2D(e.TEXTURE_CUBE_MAP,et,Te,Q.width,Q.height);for(let we=0;we<6;we++){Ge=N[we].mipmaps;for(let st=0;st<Ge.length;st++){let Gt=Ge[st];if(M.format!==Vn)if(re!==null)if(Re){if(pe)n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,0,0,Gt.width,Gt.height,re,Gt.data)}else n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,Te,Gt.width,Gt.height,0,Gt.data);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(Re){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,0,0,Gt.width,Gt.height,re,he,Gt.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st,Te,Gt.width,Gt.height,0,re,he,Gt.data)}}}else{if(Ge=M.mipmaps,Re&&Ne){if(Ge.length>0)et++;let we=Vt(N[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,et,Te,we.width,we.height)}for(let we=0;we<6;we++)if(Ve){if(Re){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,N[we].width,N[we].height,re,he,N[we].data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,N[we].width,N[we].height,0,re,he,N[we].data);for(let st=0;st<Ge.length;st++){let wn=Ge[st].image[we].image;if(Re){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,0,0,wn.width,wn.height,re,he,wn.data)}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,Te,wn.width,wn.height,0,re,he,wn.data)}}else{if(Re){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,re,he,N[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Te,re,he,N[we]);for(let st=0;st<Ge.length;st++){let Gt=Ge[st];if(Re){if(pe)n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,0,0,re,he,Gt.image[we])}else n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+we,st+1,Te,re,he,Gt.image[we])}}}if(E(M)&&M.mipmapsAutoUpdate===!0)y(e.TEXTURE_CUBE_MAP);if(de.__version=ie.version,M.onUpdate)M.onUpdate(M)}R.__version=M.version}function Ue(R,M,k,oe,ie,de){let xe=r.convert(k.format,k.colorSpace),K=r.convert(k.type),j=w(k.internalFormat,xe,K,k.normalized,k.colorSpace),me=i.get(M),Ve=i.get(k);if(Ve.__renderTarget=M,!me.__hasExternalTextures){let N=Math.max(1,M.width>>de),Q=Math.max(1,M.height>>de);if(ie===e.TEXTURE_3D||ie===e.TEXTURE_2D_ARRAY)n.texImage3D(ie,de,j,N,Q,M.depth,0,xe,K,null);else n.texImage2D(ie,de,j,N,Q,0,xe,K,null)}if(n.bindFramebuffer(e.FRAMEBUFFER,R),pt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,ie,Ve.__webglTexture,0,fe(M));else if(ie===e.TEXTURE_2D||ie>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)e.framebufferTexture2D(e.FRAMEBUFFER,oe,ie,Ve.__webglTexture,de);n.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(R,M,k){if(e.bindRenderbuffer(e.RENDERBUFFER,R),M.depthBuffer){let oe=M.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,de=x(M.stencilBuffer,ie),xe=M.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(pt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(M),de,M.width,M.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(M),de,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,de,M.width,M.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,xe,e.RENDERBUFFER,R)}else{let oe=M.textures;for(let ie=0;ie<oe.length;ie++){let de=oe[ie],xe=r.convert(de.format,de.colorSpace),K=r.convert(de.type),j=w(de.internalFormat,xe,K,de.normalized,de.colorSpace);if(pt(M))o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(M),j,M.width,M.height);else if(k)e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(M),j,M.width,M.height);else e.renderbufferStorage(e.RENDERBUFFER,j,M.width,M.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Be(R,M,k){let oe=M.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(M.depthTexture);ie.__renderTarget=M;let de=oe?M.depthTexture.image[0]:M.depthTexture.image;if(!ie.__webglTexture||de.width!==M.width||de.height!==M.height)de.width=M.width,de.height=M.height,M.depthTexture.needsUpdate=!0;if(oe)H(M.depthTexture,0);else be(M.depthTexture,0);let xe=ie.__webglTexture,K=fe(M),j=oe?e.TEXTURE_CUBE_MAP_POSITIVE_X+k:e.TEXTURE_2D,me=M.depthTexture.format===_i?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(M.depthTexture.format===is)if(pt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,j,xe,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,me,j,xe,0);else if(M.depthTexture.format===_i)if(pt(M))o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,me,j,xe,0,K);else e.framebufferTexture2D(e.FRAMEBUFFER,me,j,xe,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(R){let M=i.get(R),k=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let oe=R.depthTexture;if(M.__depthDisposeCallback)M.__depthDisposeCallback();if(oe){let ie=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),M.__depthDisposeCallback=ie}M.__boundDepthTexture=oe}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(k)for(let oe=0;oe<6;oe++)Be(M.__webglFramebuffer[oe],R,oe);else if(R.texture.mipmaps.length>0)Be(M.__webglFramebuffer[0],R,0);else Be(M.__webglFramebuffer,R,0);else if(k){M.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[oe]),M.__webglDepthbuffer[oe]===void 0)M.__webglDepthbuffer[oe]=e.createRenderbuffer(),ye(M.__webglDepthbuffer[oe],R,!1);else{let ie=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,de)}}else{if(R.texture.mipmaps.length>0)n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer[0]);else n.bindFramebuffer(e.FRAMEBUFFER,M.__webglFramebuffer);if(M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=e.createRenderbuffer(),ye(M.__webglDepthbuffer,R,!1);else{let ie=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,ie,e.RENDERBUFFER,de)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function We(R,M,k){let oe=i.get(R);if(M!==void 0)Ue(oe.__webglFramebuffer,R,R.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0);if(k!==void 0)Ie(R)}function D(R){let M=R.texture,k=i.get(R),oe=i.get(M);R.addEventListener("dispose",O),A(R);let ie=R.textures,de=R.isWebGLCubeRenderTarget===!0,xe=ie.length>1;if(!xe){if(oe.__webglTexture===void 0)oe.__webglTexture=e.createTexture();oe.__version=M.version,a.memory.textures++}if(de){k.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){k.__webglFramebuffer[K]=[];for(let j=0;j<M.mipmaps.length;j++)k.__webglFramebuffer[K][j]=e.createFramebuffer()}else k.__webglFramebuffer[K]=e.createFramebuffer()}else{if(M.mipmaps.length>0){k.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)k.__webglFramebuffer[K]=e.createFramebuffer()}else k.__webglFramebuffer=e.createFramebuffer();if(xe)for(let K=0,j=ie.length;K<j;K++){let me=i.get(ie[K]);if(me.__webglTexture===void 0)me.__webglTexture=e.createTexture(),a.memory.textures++}if(R.samples>0&&pt(R)===!1){k.__webglMultisampledFramebuffer=e.createFramebuffer(),k.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let K=0;K<ie.length;K++){let j=ie[K];k.__webglColorRenderbuffer[K]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,k.__webglColorRenderbuffer[K]);let me=r.convert(j.format,j.colorSpace),Ve=r.convert(j.type),N=w(j.internalFormat,me,Ve,j.normalized,j.colorSpace,R.isXRRenderTarget===!0),Q=fe(R);e.renderbufferStorageMultisample(e.RENDERBUFFER,Q,N,R.width,R.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+K,e.RENDERBUFFER,k.__webglColorRenderbuffer[K])}if(e.bindRenderbuffer(e.RENDERBUFFER,null),R.depthBuffer)k.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(k.__webglDepthRenderbuffer,R,!0);n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(de){n.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),Le(e.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Ue(k.__webglFramebuffer[K][j],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,j);else Ue(k.__webglFramebuffer[K],R,M,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);if(E(M))y(e.TEXTURE_CUBE_MAP);else if(M.mipmaps.length>0)e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}else if(xe){for(let K=0,j=ie.length;K<j;K++){let me=ie[K],Ve=i.get(me),N=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)N=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(N,Ve.__webglTexture),Le(N,me),Ue(k.__webglFramebuffer,R,me,e.COLOR_ATTACHMENT0+K,N,0),E(me))y(N)}n.unbindTexture()}else{let K=e.TEXTURE_2D;if(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)K=R.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY;if(n.bindTexture(K,oe.__webglTexture),Le(K,M),M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)Ue(k.__webglFramebuffer[j],R,M,e.COLOR_ATTACHMENT0,K,j);else Ue(k.__webglFramebuffer,R,M,e.COLOR_ATTACHMENT0,K,0);if(E(M))y(K);else if(M.mipmaps.length>0)e.texParameteri(K,e.TEXTURE_MAX_LEVEL,M.mipmaps.length-1);n.unbindTexture()}if(R.depthBuffer)Ie(R)}function St(R){let M=R.textures;for(let k=0,oe=M.length;k<oe;k++){let ie=M[k];if(E(ie)&&ie.mipmapsAutoUpdate===!0){let de=T(R),xe=i.get(ie).__webglTexture;n.bindTexture(de,xe),y(de),n.unbindTexture()}}}let qe=[];function vt(R){if(R.samples>0){if(pt(R)===!1){let{textures:M,width:k,height:oe}=R,ie=e.COLOR_BUFFER_BIT,de=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,xe=i.get(R),K=M.length>1;if(K)for(let me=0;me<M.length;me++)n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,null,0);if(n.bindFramebuffer(e.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0)n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer[0]);else n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let me=0;me<M.length;me++){if(R.resolveDepthBuffer){if(R.depthBuffer)ie|=e.DEPTH_BUFFER_BIT;if(R.stencilBuffer&&R.resolveStencilBuffer)ie|=e.STENCIL_BUFFER_BIT}if(K){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Ve=i.get(M[me]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Ve,0)}if(e.blitFramebuffer(0,0,k,oe,0,0,k,oe,ie,e.NEAREST),l===!0){if(qe.length=0,qe.push(e.COLOR_ATTACHMENT0+me),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1)qe.push(de);e.invalidateFramebuffer(e.READ_FRAMEBUFFER,qe)}}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),K)for(let me=0;me<M.length;me++){n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.RENDERBUFFER,xe.__webglColorRenderbuffer[me]);let Ve=i.get(M[me]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,xe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+me,e.TEXTURE_2D,Ve,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[M])}}}function fe(R){return Math.min(s.maxSamples,R.samples)}function pt(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ye(R){let M=a.render.frame;if(h.get(R)!==M)h.set(R,M),R.update()}function Qe(R,M){let{colorSpace:k,format:oe,type:ie}=R;if(R.isCompressedTexture===!0||R.isVideoTexture===!0)return M;if(k!==wc&&k!==rs)if(ot.getTransfer(k)===Mt){if(oe!==Vn||ie!==Wn)$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else Ze("WebGLTextures: Unsupported texture color space:",k);return M}function Vt(R){if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement)c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height;else if(typeof VideoFrame<"u"&&R instanceof VideoFrame)c.width=R.displayWidth,c.height=R.displayHeight;else c.width=R.width,c.height=R.height;return c}this.allocateTextureUnit=Z,this.resetTextureUnits=z,this.getTextureUnits=ee,this.setTextureUnits=ae,this.setTexture2D=be,this.setTexture2DArray=De,this.setTexture3D=ze,this.setTextureCube=H,this.rebindTextures=We,this.setupRenderTarget=D,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=pt,this.dispose=G}function zv(e,t){function n(i,s=rs){let r,a=ot.getTransfer(s);if(i===Wn)return e.UNSIGNED_BYTE;if(i===Vl)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Xl)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Md)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===vd)return e.BYTE;if(i===yd)return e.SHORT;if(i===Hr)return e.UNSIGNED_SHORT;if(i===Wl)return e.INT;if(i===Di)return e.UNSIGNED_INT;if(i===Cn)return e.FLOAT;if(i===Jt)return e.HALF_FLOAT;if(i===bd)return e.ALPHA;if(i===Ed)return e.RGB;if(i===Vn)return e.RGBA;if(i===is)return e.DEPTH_COMPONENT;if(i===_i)return e.DEPTH_STENCIL;if(i===Td)return e.RED;if(i===ql)return e.RED_INTEGER;if(i===ss)return e.RG;if(i===Yl)return e.RG_INTEGER;if(i===Zl)return e.RGBA_INTEGER;if(i===no||i===io||i===so||i===ro)if(a===Mt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===no)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===no)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===$l||i===Jl||i===Kl||i===Ql)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===$l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Jl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ql)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jl||i===ec||i===tc||i===nc||i===ic||i===ao||i===sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===jl||i===ec)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nc)return r.COMPRESSED_R11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ao)return r.COMPRESSED_RG11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ac)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===oc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===lc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_c)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vc||i===yc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vc)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===bc||i===oo||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(i===ns)return e.UNSIGNED_INT_24_8;return e[i]!==void 0?e[i]:null}return{convert:n}}var Hv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`;class Lf{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _o(e.texture);if(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)this.depthNear=e.depthNear,this.depthFar=e.depthFar;this.texture=n}}getMesh(e){if(this.texture!==null){if(this.mesh===null){let t=e.cameras[0].viewport,n=new mt({vertexShader:Hv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new nt(new Sn(20,20),n)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Nf extends vi{constructor(e,t){super();let n=this,i=null,s=1,r=null,a="local-floor",o=1,l=null,c=null,h=null,d=null,u=null,g=null,p=typeof XRWebGLBinding<"u",_=new Lf,f={},m=t.getContextAttributes(),S=null,E=null,y=[],T=[],w=new ne,x=null,v=null,A=new gn;A.viewport=new Tt;let U=new gn;U.viewport=new Tt;let C=[A,U],O=new oh,L=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let se=y[Z];if(se===void 0)se=new Vr,y[Z]=se;return se.getTargetRaySpace()},this.getControllerGrip=function(Z){let se=y[Z];if(se===void 0)se=new Vr,y[Z]=se;return se.getGripSpace()},this.getHand=function(Z){let se=y[Z];if(se===void 0)se=new Vr,y[Z]=se;return se.getHandSpace()};function G(Z){let se=T.indexOf(Z.inputSource);if(se===-1)return;let be=y[se];if(be!==void 0)be.update(Z.inputSource,Z.frame,l||r),be.dispatchEvent({type:Z.type,data:Z.inputSource})}function W(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",B);for(let Z=0;Z<y.length;Z++){let se=T[Z];if(se===null)continue;T[Z]=null,y[Z].disconnect(se)}L=null,I=null,_.reset();for(let Z in f)delete f[Z];if(e.setRenderTarget(S),u=null,d=null,h=null,i=null,E=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(x),e.setSize(w.width,w.height,!1),v!==null){let Z=v.camera;Z.fov=v.fov,Z.zoom=v.zoom,Z.updateProjectionMatrix(),v=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){if(s=Z,n.isPresenting===!0)$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){if(a=Z,n.isPresenting===!0)$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){if(h===null&&p)h=new XRWebGLBinding(i,t);return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",W),i.addEventListener("inputsourceschange",B),m.xrCompatible!==!0)await t.makeXRCompatible();if(x=e.getPixelRatio(),e.getSize(w),!(p&&("createProjectionLayer"in XRWebGLBinding.prototype))){let be={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),E=new Wt(u.framebufferWidth,u.framebufferHeight,{format:Vn,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be=null,De=null,ze=null;if(m.depth)ze=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=m.stencil?_i:is,De=m.stencil?ns:Di;let H={colorFormat:t.RGBA8,depthFormat:ze,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(H),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),E=new Wt(d.textureWidth,d.textureHeight,{format:Vn,type:Wn,depthTexture:new Ui(d.textureWidth,d.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(o),l=null,r=await i.requestReferenceSpace(a),ae.setContext(i),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function B(Z){for(let se=0;se<Z.removed.length;se++){let be=Z.removed[se],De=T.indexOf(be);if(De>=0)T[De]=null,y[De].disconnect(be)}for(let se=0;se<Z.added.length;se++){let be=Z.added[se],De=T.indexOf(be);if(De===-1){for(let H=0;H<y.length;H++)if(H>=T.length){T.push(be),De=H;break}else if(T[H]===null){T[H]=be,De=H;break}if(De===-1)break}let ze=y[De];if(ze)ze.connect(be)}}function J(Z,se){if(se===null)Z.matrixWorld.copy(Z.matrix);else Z.matrixWorld.multiplyMatrices(se.matrixWorld,Z.matrix);Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let{near:se,far:be}=Z;if(_.texture!==null){if(_.depthNear>0)se=_.depthNear;if(_.depthFar>0)be=_.depthFar}if(O.near=U.near=A.near=se,O.far=U.far=A.far=be,L!==O.near||I!==O.far)i.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,I=O.far;O.layers.mask=Z.layers.mask|6,A.layers.mask=O.layers.mask&-5,U.layers.mask=O.layers.mask&-3;let De=Z.parent,ze=O.cameras;J(O,De);for(let H=0;H<ze.length;H++)J(ze[H],De);if(O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),v===null&&Z.isPerspectiveCamera)v={camera:Z,fov:Z.fov,zoom:Z.zoom};q(Z,O,De)};function q(Z,se,be){if(be===null)Z.matrix.copy(se.matrixWorld);else Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(se.matrixWorld);if(Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(se.projectionMatrix),Z.projectionMatrixInverse.copy(se.projectionMatrixInverse),Z.isPerspectiveCamera)Z.fov=zs*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1}this.getCamera=function(){return O},this.getFoveation=function(){if(d===null&&u===null)return;return o},this.setFoveation=function(Z){if(o=Z,d!==null)d.fixedFoveation=Z;if(u!==null&&u.fixedFoveation!==void 0)u.fixedFoveation=Z},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(Z){return f[Z]};let z=null;function ee(Z,se){if(c=se.getViewerPose(l||r),g=se,c!==null){let be=c.views;if(u!==null)e.setRenderTargetFramebuffer(E,u.framebuffer),e.setRenderTarget(E);let De=!1;if(be.length!==O.cameras.length)O.cameras.length=0,De=!0;for(let ge=0;ge<be.length;ge++){let ue=be[ge],Le=null;if(u!==null)Le=u.getViewport(ue);else{let le=h.getViewSubImage(d,ue);if(Le=le.viewport,ge===0)e.setRenderTargetTextures(E,le.colorTexture,le.depthStencilTexture),e.setRenderTarget(E)}let te=C[ge];if(te===void 0)te=new gn,te.layers.enable(ge),te.viewport=new Tt,C[ge]=te;if(te.matrix.fromArray(ue.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ue.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(Le.x,Le.y,Le.width,Le.height),ge===0)O.matrix.copy(te.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale);if(De===!0)O.cameras.push(te)}let ze=i.enabledFeatures;if(ze&&ze.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&p){h=n.getBinding();let ge=h.getDepthInformation(be[0]);if(ge&&ge.isValid&&ge.texture)_.init(ge,i.renderState)}if(ze&&ze.includes("camera-access")&&p){e.state.unbindTexture(),h=n.getBinding();for(let ge=0;ge<be.length;ge++){let ue=be[ge].camera;if(ue){let Le=f[ue];if(!Le)Le=new _o,f[ue]=Le;let te=h.getCameraImage(ue);Le.sourceTexture=te}}}}for(let be=0;be<y.length;be++){let De=T[be],ze=y[be];if(De!==null&&ze!==void 0)ze.update(De,se,l||r)}if(z)z(Z,se);if(se.detectedPlanes)n.dispatchEvent({type:"planesdetected",data:se});g=null}let ae=new gf;ae.setAnimationLoop(ee),this.setAnimationLoop=function(Z){z=Z},this.dispose=function(){}}}var kv=new ut,Df=new je;Df.set(-1,0,0,0,1,0,0,0,1);function Wv(e,t){function n(f,m){if(f.matrixAutoUpdate===!0)f.updateMatrix();m.value.copy(f.matrix)}function i(f,m){if(m.color.getRGB(f.fogColor.value,Yc(e)),m.isFog)f.fogNear.value=m.near,f.fogFar.value=m.far;else if(m.isFogExp2)f.fogDensity.value=m.density}function s(f,m,S,E,y){if(m.isNodeMaterial)m.uniformsNeedUpdate=!1;else if(m.isMeshBasicMaterial)r(f,m);else if(m.isMeshLambertMaterial){if(r(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshToonMaterial)r(f,m),d(f,m);else if(m.isMeshPhongMaterial){if(r(f,m),h(f,m),m.envMap)f.envMapIntensity.value=m.envMapIntensity}else if(m.isMeshStandardMaterial){if(r(f,m),u(f,m),m.isMeshPhysicalMaterial)g(f,m,y)}else if(m.isMeshMatcapMaterial)r(f,m),p(f,m);else if(m.isMeshDepthMaterial)r(f,m);else if(m.isMeshDistanceMaterial)r(f,m),_(f,m);else if(m.isMeshNormalMaterial)r(f,m);else if(m.isLineBasicMaterial){if(a(f,m),m.isLineDashedMaterial)o(f,m)}else if(m.isPointsMaterial)l(f,m,S,E);else if(m.isSpriteMaterial)c(f,m);else if(m.isShadowMaterial)f.color.value.copy(m.color),f.opacity.value=m.opacity;else if(m.isShaderMaterial)m.uniformsNeedUpdate=!1}function r(f,m){if(f.opacity.value=m.opacity,m.color)f.diffuse.value.copy(m.color);if(m.emissive)f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);if(m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.bumpMap){if(f.bumpMap.value=m.bumpMap,n(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===an)f.bumpScale.value*=-1}if(m.normalMap){if(f.normalMap.value=m.normalMap,n(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===an)f.normalScale.value.negate()}if(m.displacementMap)f.displacementMap.value=m.displacementMap,n(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias;if(m.emissiveMap)f.emissiveMap.value=m.emissiveMap,n(m.emissiveMap,f.emissiveMapTransform);if(m.specularMap)f.specularMap.value=m.specularMap,n(m.specularMap,f.specularMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest;let S=t.get(m),{envMap:E,envMapRotation:y}=S;if(E){if(f.envMap.value=E,f.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1)f.envMapRotation.value.premultiply(Df);f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio}if(m.lightMap)f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,n(m.lightMap,f.lightMapTransform);if(m.aoMap)f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,n(m.aoMap,f.aoMapTransform)}function a(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map)f.map.value=m.map,n(m.map,f.mapTransform)}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,S,E){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*S,f.scale.value=E*0.5,m.map)f.map.value=m.map,n(m.map,f.uvTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function c(f,m){if(f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map)f.map.value=m.map,n(m.map,f.mapTransform);if(m.alphaMap)f.alphaMap.value=m.alphaMap,n(m.alphaMap,f.alphaMapTransform);if(m.alphaTest>0)f.alphaTest.value=m.alphaTest}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,0.0001)}function d(f,m){if(m.gradientMap)f.gradientMap.value=m.gradientMap}function u(f,m){if(f.metalness.value=m.metalness,m.metalnessMap)f.metalnessMap.value=m.metalnessMap,n(m.metalnessMap,f.metalnessMapTransform);if(f.roughness.value=m.roughness,m.roughnessMap)f.roughnessMap.value=m.roughnessMap,n(m.roughnessMap,f.roughnessMapTransform);if(m.envMap)f.envMapIntensity.value=m.envMapIntensity}function g(f,m,S){if(f.ior.value=m.ior,m.diffuseRoughness>0){if(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap)f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,n(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform)}if(m.sheen>0){if(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap)f.sheenColorMap.value=m.sheenColorMap,n(m.sheenColorMap,f.sheenColorMapTransform);if(m.sheenRoughnessMap)f.sheenRoughnessMap.value=m.sheenRoughnessMap,n(m.sheenRoughnessMap,f.sheenRoughnessMapTransform)}if(m.clearcoat>0){if(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap)f.clearcoatMap.value=m.clearcoatMap,n(m.clearcoatMap,f.clearcoatMapTransform);if(m.clearcoatRoughnessMap)f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,n(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform);if(m.clearcoatNormalMap){if(f.clearcoatNormalMap.value=m.clearcoatNormalMap,n(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===an)f.clearcoatNormalScale.value.negate()}}if(m.dispersion>0)f.dispersion.value=m.dispersion;if(m.retroreflectivity>0)f.retroreflectivity.value=m.retroreflectivity;if(m.iridescence>0){if(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap)f.iridescenceMap.value=m.iridescenceMap,n(m.iridescenceMap,f.iridescenceMapTransform);if(m.iridescenceThicknessMap)f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,n(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform)}if(m.transmission>0){if(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap)f.transmissionMap.value=m.transmissionMap,n(m.transmissionMap,f.transmissionMapTransform);if(f.thickness.value=m.thickness,m.thicknessMap)f.thicknessMap.value=m.thicknessMap,n(m.thicknessMap,f.thicknessMapTransform);f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)}if(m.anisotropy>0){if(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap)f.anisotropyMap.value=m.anisotropyMap,n(m.anisotropyMap,f.anisotropyMapTransform)}if(f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap)f.specularColorMap.value=m.specularColorMap,n(m.specularColorMap,f.specularColorMapTransform);if(m.specularIntensityMap)f.specularIntensityMap.value=m.specularIntensityMap,n(m.specularIntensityMap,f.specularIntensityMapTransform)}function p(f,m){if(m.matcap)f.matcap.value=m.matcap}function _(f,m){let S=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Vv(e,t,n,i){let s={},r={};function a(S,E){let y=E.program;i.uniformBlockBinding(S,y,s[S.id])}function o(S,E){let y=s[S.id];if(y===void 0)p(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",f);let T=E.program;i.updateUBOMapping(S,T);let w=t.render.frame;if(r[S.id]!==w)c(S),r[S.id]=w}function l(S){let E=e.createBuffer(),{__size:y,usage:T}=S;return e.bindBuffer(e.UNIFORM_BUFFER,E),e.bufferData(e.UNIFORM_BUFFER,y,T),e.bindBuffer(e.UNIFORM_BUFFER,null),E}function c(S){let E=s[S.id],{uniforms:y,__cache:T}=S;e.bindBuffer(e.UNIFORM_BUFFER,E);for(let w=0,x=y.length;w<x;w++){let v=y[w];if(Array.isArray(v))for(let A=0,U=v.length;A<U;A++)h(v[A],w,A,T);else h(v,w,0,T)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function h(S,E,y,T){if(u(S,E,y,T)===!0){let{__offset:w,value:x}=S;if(Array.isArray(x)){let v=0;for(let A=0;A<x.length;A++){let U=x[A],C=_(U,!0);d(U,S.__data,v),v+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,w,S.__data)}}function d(S,E,y){if(typeof S==="number"||typeof S==="boolean")E[y]=S;else if(S.isMatrix3)E[y]=S.elements[0],E[y+1]=S.elements[1],E[y+2]=S.elements[2],E[y+3]=0,E[y+4]=S.elements[3],E[y+5]=S.elements[4],E[y+6]=S.elements[5],E[y+7]=0,E[y+8]=S.elements[6],E[y+9]=S.elements[7],E[y+10]=S.elements[8],E[y+11]=0;else if(ArrayBuffer.isView(S))E.set(S.subarray(0,E.length-y),y);else S.toArray(E,y)}function u(S,E,y,T){let w=S.value,x=E+"_"+y;if(Array.isArray(w)){if(T[x]===void 0)T[x]=[];let v=T[x],A=!1;for(let U=0;U<w.length;U++)if(g(w[U],v,U)===!0)A=!0;return A}return g(w,T,x)}function g(S,E,y){if(E[y]===void 0){if(typeof S==="number"||typeof S==="boolean")E[y]=S;else if(ArrayBuffer.isView(S))E[y]=S.slice();else E[y]=S.clone();return!0}else{let T=E[y];if(typeof S==="number"||typeof S==="boolean"){if(T!==S)return E[y]=S,!0}else if(ArrayBuffer.isView(S))return!0;else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function p(S){let E=S.uniforms,y=0,T=16;for(let x=0,v=E.length;x<v;x++){let A=Array.isArray(E[x])?E[x]:[E[x]];for(let U=0,C=A.length;U<C;U++){let O=A[U],L=Array.isArray(O.value)?O.value:[O.value],I=Array.isArray(E[x])||Array.isArray(O.value),G=y;for(let B=0,J=L.length;B<J;B++){let q=L[B],z=_(q,I),ee=y%T,ae=ee%z.boundary,Z=ee+ae;if(y+=ae,Z!==0&&T-Z<z.storage)y+=T-Z;if(B===0)G=y;y+=z.storage}let W=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new W((y-G)/Float32Array.BYTES_PER_ELEMENT),O.__offset=G}}let w=y%T;if(w>0)y+=T-w;return S.__size=y,S.__cache={},this}function _(S,E){let y={boundary:0,storage:0};if(typeof S==="number"||typeof S==="boolean")y.boundary=4,y.storage=4;else if(S.isVector2)y.boundary=8,y.storage=8;else if(S.isVector3||S.isColor)y.boundary=16,y.storage=12;else if(S.isVector4)y.boundary=16,y.storage=16;else if(S.isMatrix3)y.boundary=16,y.storage=48;else if(S.isMatrix4)y.boundary=16,y.storage=64;else if(S.isTexture)$e("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(S))y.boundary=16,y.storage=S.byteLength;else $e("WebGLRenderer: Unsupported uniform value type.",S);if(E===!0)y.boundary=16,y.storage=Math.ceil(y.storage/16)*16;return y}function f(S){let E=S.target;E.removeEventListener("dispose",f),e.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let S in s)e.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),si=null;function qv(){if(si===null)si=new qs(Xv,16,16,ss,Jt),si.name="DFG_LUT",si.minFilter=xn,si.magFilter=xn,si.wrapS=eo,si.wrapT=eo,si.generateMipmaps=!1,si.needsUpdate=!0;return si}class mh{constructor(e={}){let{canvas:t=Ld(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Wn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=r;let p=u,_=new Set([Zl,Yl,ql]),f=new Set([Wn,Di,Hr,ns,Vl,Xl]),m=new Uint32Array(4),S=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[],intensity:[]},y=null,T=null,w=[],x=[],v=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,U=!1,C=null,O=null,L=null,I=null;this._outputColorSpace=Xs;let G=0,W=0,B=null,J=-1,q=null,z=new Tt,ee=new Tt,ae=null,Z=new Me(0),se=0,{width:be,height:De}=t,ze=1,H=null,Se=null,ge=new Tt(0,0,be,De),ue=new Tt(0,0,be,De),Le=!1,te=new Ki,le=new mo,ce=!1,Ee=!1,Pe=new ut,Ue=new P,ye=new Tt,Be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function We(){return B===null?ze:1}let D=n;function St(b,F){return t.getContext(b,F)}let qe,vt,fe,pt,Ye,Qe,Vt,R,M,k,oe,ie,de,xe,K,j,me,Ve,N,Q,re,he,Te;try{let b={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t)t.setAttribute("data-engine",`three.js r${Ou}`);if(t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),D===null){if(D=St("webgl2",b),D===null)if(St("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(b){throw t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),Ze("WebGLRenderer: "+b.message),b}function Re(){if(qe=new i_(D),qe.init(),re=new zv(D,qe),vt=new qx(D,qe,e,re),fe=new Ov(D,qe),vt.reversedDepthBuffer&&d)fe.buffers.depth.setReversed(!0);O=D.createFramebuffer(),L=D.createFramebuffer(),I=D.createFramebuffer(),pt=new a_(D),Ye=new bv,Qe=new Bv(D,qe,fe,Ye,vt,re,pt),Vt=new n_(A),R=new r0(D),he=new Vx(D,R),M=new s_(D,R,pt,he),k=new l_(D,M,R,he,pt),Ve=new o_(D,vt,Qe),K=new Yx(Ye),oe=new Sv(A,Vt,qe,vt,he,K),ie=new Wv(A,Ye),de=new Tv,xe=new Pv(qe),me=new Wx(A,Vt,fe,k,g,o),j=new Fv(A,k,vt),Te=new Vv(D,pt,vt,fe),N=new Xx(D,qe,pt),Q=new r_(D,qe,pt),pt.programs=oe.programs,A.capabilities=vt,A.extensions=qe,A.properties=Ye,A.renderLists=de,A.shadowMap=j,A.state=fe,A.info=pt}if(p!==Wn)v=new h_(p,t.width,t.height,a,i,s);let Ne=new Nf(A,D);this.xr=Ne,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let b=qe.get("WEBGL_lose_context");if(b)b.loseContext()},this.forceContextRestore=function(){let b=qe.get("WEBGL_lose_context");if(b)b.restoreContext()},this.getPixelRatio=function(){return ze},this.setPixelRatio=function(b){if(b===void 0||b===ze)return;ze=b,this.setSize(be,De,!1)},this.getSize=function(b){return b.set(be,De)},this.setSize=function(b,F,Y=!0){if(Ne.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}if(be=b,De=F,t.width=Math.floor(b*ze),t.height=Math.floor(F*ze),Y===!0)t.style.width=b+"px",t.style.height=F+"px";if(v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(be*ze,De*ze).floor()},this.setDrawingBufferSize=function(b,F,Y){if(be=b,De=F,ze=Y,t.width=Math.floor(b*Y),t.height=Math.floor(F*Y),v!==null)v.setSize(t.width,t.height);this.setViewport(0,0,b,F)},this.setEffects=function(b){if(p===Wn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}v.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(z)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,F,Y,V){if(b.isVector4)ge.set(b.x,b.y,b.z,b.w);else ge.set(b,F,Y,V);fe.viewport(z.copy(ge).multiplyScalar(We()).round())},this.getScissor=function(b){return b.copy(ue)},this.setScissor=function(b,F,Y,V){if(b.isVector4)ue.set(b.x,b.y,b.z,b.w);else ue.set(b,F,Y,V);fe.scissor(ee.copy(ue).multiplyScalar(We()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(b){fe.setScissorTest(Le=b)},this.setOpaqueSort=function(b){H=b},this.setTransparentSort=function(b){Se=b},this.getClearColor=function(b){return b.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,Y=!0){let V=0;if(b){let X=!1;if(B!==null){let _e=B.texture.format;X=_.has(_e)}if(X){let _e=B.texture.type,Fe=f.has(_e),ve=me.getClearColor(),Ce=me.getClearAlpha(),{r:Xe,g:Je,b:lt}=ve;if(Fe)m[0]=Xe,m[1]=Je,m[2]=lt,m[3]=Ce,D.clearBufferuiv(D.COLOR,0,m);else S[0]=Xe,S[1]=Je,S[2]=lt,S[3]=Ce,D.clearBufferiv(D.COLOR,0,S)}else V|=D.COLOR_BUFFER_BIT}if(F)V|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(Y)V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(V!==0)D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),C=b},this.dispose=function(){if(t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),v!==null)v.dispose();me.dispose(),de.dispose(),xe.dispose(),Qe.dispose(),Ye.dispose(),Vt.dispose(),k.dispose(),M.dispose(),he.dispose(),Te.dispose(),oe.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Gh),Ne.removeEventListener("sessionend",kh),ki.stop()};function pe(b){b.preventDefault(),wr("WebGLRenderer: Context Lost."),U=!0}function et(){wr("WebGLRenderer: Context Restored."),U=!1;let b=pt.autoReset,F=j.enabled,Y=j.autoUpdate,V=j.needsUpdate,X=j.type;Re(),pt.autoReset=b,j.enabled=F,j.autoUpdate=Y,j.needsUpdate=V,j.type=X}function Ge(b){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function we(b){let F=b.target;F.removeEventListener("dispose",we),st(F)}function st(b){Gt(b),Ye.remove(b)}function Gt(b){let F=Ye.get(b).programs;if(F!==void 0){if(F.forEach(function(Y){oe.releaseProgram(Y)}),b.isShaderMaterial||b.isNodeMaterial)oe.releaseShaderCache(b)}}this.renderBufferDirect=function(b,F,Y,V,X,_e){if(F===null)F=Be;let Fe=X.isMesh&&X.matrixWorld.determinantAffine()<0,ve=Rp(b,F,Y,V,X);fe.setMaterial(V,Fe);let Ce=Y.index,Xe=1;if(V.wireframe===!0){if(Ce=M.getWireframeAttribute(Y),Ce===void 0)return;Xe=2}let Je=Y.drawRange,lt=Y.attributes.position,He=Je.start*Xe,at=(Je.start+Je.count)*Xe;if(_e!==null)He=Math.max(He,_e.start*Xe),at=Math.min(at,(_e.start+_e.count)*Xe);if(Ce!==null)He=Math.max(He,0),at=Math.min(at,Ce.count);else if(lt!==void 0&&lt!==null)He=Math.max(He,0),at=Math.min(at,lt.count);let Ft=at-He;if(Ft<0||Ft===1/0)return;he.setup(X,V,ve,Y,Ce);let Et,bt=N;if(Ce!==null)Et=R.get(Ce),bt=Q,bt.setIndex(Et);if(X.isMesh)if(V.wireframe===!0)fe.setLineWidth(V.wireframeLinewidth*We()),bt.setMode(D.LINES);else bt.setMode(D.TRIANGLES);else if(X.isLine){let tn=V.linewidth;if(tn===void 0)tn=1;if(fe.setLineWidth(tn*We()),X.isLineSegments)bt.setMode(D.LINES);else if(X.isLineLoop)bt.setMode(D.LINE_LOOP);else bt.setMode(D.LINE_STRIP)}else if(X.isPoints)bt.setMode(D.POINTS);else if(X.isSprite)bt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(!qe.get("WEBGL_multi_draw")){let{_multiDrawStarts:tn,_multiDrawCounts:Oe,_multiDrawCount:un}=X,gt=Ce?R.get(Ce).bytesPerElement:1,Wi=Ye.get(V).currentProgram.getUniforms();for(let nn=0;nn<un;nn++)Wi.setValue(D,"_gl_DrawID",nn),bt.render(tn[nn]/gt,Oe[nn])}else bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else if(X.isInstancedMesh)bt.renderInstances(He,Ft,X.count);else if(Y.isInstancedBufferGeometry){let tn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Oe=Math.min(Y.instanceCount,tn);bt.renderInstances(He,Ft,Oe)}else bt.render(He,Ft)};function wn(b,F,Y,V){if(C!==null&&b.isNodeMaterial)C.setObject(V,b);if(ce===!0)K.setState(b,Y,!1);if(b.transparent===!0&&b.side===xt&&b.forceSinglePass===!1)b.side=an,b.needsUpdate=!0,hr(b,F,V),b.side=Ws,b.needsUpdate=!0,hr(b,F,V),b.side=xt;else hr(b,F,V)}this.compile=function(b,F,Y=null){if(Y===null)Y=b;if(C!==null)C.renderStart(b,F,Y);if(T=xe.get(Y),T.init(F),x.push(T),Y.traverseVisible(function(X){if(X.isLight&&X.layers.test(F.layers)){if(T.pushLight(X),X.castShadow)T.pushShadow(X)}}),b!==Y)b.traverseVisible(function(X){if(X.isLight&&X.layers.test(F.layers)){if(T.pushLight(X),X.castShadow)T.pushShadow(X)}});if(T.setupLights(),C!==null)C.updateLights(T.state.lightsArray);if(Ee=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Ee),ce===!0)K.setGlobalState(this.clippingPlanes,F);if(C!==null)j.render(T.state.shadowsArray,Y,F);let V=new Set;if(b.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _e=X.material;if(_e)if(Array.isArray(_e))for(let Fe=0;Fe<_e.length;Fe++){let ve=_e[Fe];wn(ve,Y,F,X),V.add(ve)}else wn(_e,Y,F,X),V.add(_e)}),T=x.pop(),C!==null)C.renderEnd();return V},this.compileAsync=function(b,F,Y=null){let V=this.compile(b,F,Y);return new Promise((X)=>{function _e(){if(V.forEach(function(Fe){let Ce=Ye.get(Fe).currentProgram;if(Ce===void 0||Ce.isReady())V.delete(Fe)}),V.size===0){X(b);return}setTimeout(_e,10)}if(qe.get("KHR_parallel_shader_compile")!==null)_e();else setTimeout(_e,10)})};let al=null;function wp(b){if(al)al(b)}function Gh(){ki.stop()}function kh(){ki.start()}let ki=new gf;if(ki.setAnimationLoop(wp),typeof self<"u")ki.setContext(self);this.setAnimationLoop=function(b){al=b,Ne.setAnimationLoop(b),b===null?ki.stop():ki.start()},Ne.addEventListener("sessionstart",Gh),Ne.addEventListener("sessionend",kh),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C!==null)C.renderStart(b,F);let Y=Ne.enabled===!0&&Ne.isPresenting===!0,V=v!==null&&(B===null||Y)&&v.begin(A,B);if(b.matrixWorldAutoUpdate===!0)b.updateMatrixWorld();if(F.parent===null&&F.matrixWorldAutoUpdate===!0)F.updateMatrixWorld();if(Ne.enabled===!0&&Ne.isPresenting===!0&&(v===null||v.isCompositing()===!1)){if(Ne.cameraAutoUpdate===!0)Ne.updateCamera(F);F=Ne.getCamera()}if(b.isScene===!0)b.onBeforeRender(A,b,F,B);if(T=xe.get(b,x.length),T.init(F),T.state.textureUnits=Qe.getTextureUnits(),x.push(T),Pe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera)le.setFromArrayCamera(F);else te.setFromProjectionMatrix(Pe,Lc,F.reversedDepth);if(Ee=this.localClippingEnabled,ce=K.init(this.clippingPlanes,Ee),y=de.get(b,w.length),y.init(),w.push(y),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let Fe=A.xr.getDepthSensingMesh();if(Fe!==null)ol(Fe,F,-1/0,A.sortObjects)}if(ol(b,F,0,A.sortObjects),y.finish(),C!==null)C.updateLights(T.state.lightsArray);if(A.sortObjects===!0)y.sort(H,Se);if(Ie=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Ie)me.addToRenderList(y,b);if(this.info.autoReset===!0)this.info.reset();if(ce===!0)K.beginShadows();let X=T.state.shadowsArray;if(j.render(X,b,F),ce===!0)K.endShadows();if((V&&v.hasRenderPass())===!1){let Fe=y.opaque,ve=y.transmissive;if(T.setupLights(),F.isArrayCamera){let Ce=F.cameras;if(ve.length>0)for(let Xe=0,Je=Ce.length;Xe<Je;Xe++){let lt=Ce[Xe];Vh(Fe,ve,b,lt)}if(Ie)me.render(b);for(let Xe=0,Je=Ce.length;Xe<Je;Xe++){let lt=Ce[Xe];Wh(y,b,lt,lt.viewport)}}else{if(ve.length>0)Vh(Fe,ve,b,F);if(Ie)me.render(b);Wh(y,b,F)}}if(B!==null&&W===0)Qe.updateMultisampleRenderTarget(B),Qe.updateRenderTargetMipmap(B);if(V)v.end(A);if(b.isScene===!0)b.onAfterRender(A,b,F);if(he.resetDefaultState(),J=-1,q=null,x.pop(),x.length>0){if(T=x[x.length-1],Qe.setTextureUnits(T.state.textureUnits),ce===!0)K.setGlobalState(A.clippingPlanes,T.state.camera)}else T=null;if(w.pop(),w.length>0)y=w[w.length-1];else y=null;if(C!==null)C.renderEnd()};function ol(b,F,Y,V){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD){if(b.autoUpdate===!0)b.update(F)}else if(b.isLight){if(T.pushLight(b),b.castShadow)T.pushShadow(b)}else if(b.isSprite){let Fe=F.isArrayCamera?le:te;if(!b.frustumCulled||b.intersectsFrustum(Fe)){if(V)ye.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Pe);let ve=k.update(b),Ce=b.material;if(Ce.visible)y.push(b,ve,Ce,Y,ye.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=F.isArrayCamera?le:te;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let ve=k.update(b),Ce=b.material;if(V){if(b.boundingSphere!==void 0){if(b.boundingSphere===null)b.computeBoundingSphere();ye.copy(b.boundingSphere.center)}else{if(ve.boundingSphere===null)ve.computeBoundingSphere();ye.copy(ve.boundingSphere.center)}ye.applyMatrix4(b.matrixWorld).applyMatrix4(Pe)}if(Array.isArray(Ce)){let Xe=ve.groups;for(let Je=0,lt=Xe.length;Je<lt;Je++){let He=Xe[Je],at=Ce[He.materialIndex];if(at&&at.visible)y.push(b,ve,at,Y,ye.z,He,F)}}else if(Ce.visible)y.push(b,ve,Ce,Y,ye.z,null,F)}}}let _e=b.children;for(let Fe=0,ve=_e.length;Fe<ve;Fe++)ol(_e[Fe],F,Y,V)}function Wh(b,F,Y,V){let{opaque:X,transmissive:_e,transparent:Fe}=b;if(T.setupLightsView(Y),ce===!0)K.setGlobalState(A.clippingPlanes,Y);if(V)fe.viewport(z.copy(V));if(X.length>0)xa(X,F,Y);if(_e.length>0)xa(_e,F,Y);if(Fe.length>0)xa(Fe,F,Y);fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Vh(b,F,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){let He=qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Wt(1,1,{generateMipmaps:!0,type:He?Jt:Wn,minFilter:Ni,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let _e=T.state.transmissionRenderTarget[V.id],Fe=V.viewport||z;_e.setSize(Fe.z*A.transmissionResolutionScale,Fe.w*A.transmissionResolutionScale);let ve=A.getRenderTarget(),Ce=A.getActiveCubeFace(),Xe=A.getActiveMipmapLevel();if(A.setRenderTarget(_e),A.getClearColor(Z),se=A.getClearAlpha(),se<1)A.setClearColor(16777215,0.5);if(A.clear(),Ie)me.render(Y);let Je=A.toneMapping;A.toneMapping=ni;let lt=V.viewport;if(V.viewport!==void 0)V.viewport=void 0;if(T.setupLightsView(V),ce===!0)K.setGlobalState(A.clippingPlanes,V);if(xa(b,Y,V),Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e),qe.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let at=0,Ft=F.length;at<Ft;at++){let Et=F[at],{object:bt,geometry:tn,material:Oe,group:un}=Et;if(Oe.side===xt&&bt.layers.test(V.layers)){let gt=Oe.side;Oe.side=an,Oe.needsUpdate=!0,Xh(bt,Y,V,tn,Oe,un),Oe.side=gt,Oe.needsUpdate=!0,He=!0}}if(He===!0)Qe.updateMultisampleRenderTarget(_e),Qe.updateRenderTargetMipmap(_e)}if(A.setRenderTarget(ve,Ce,Xe),A.setClearColor(Z,se),lt!==void 0)V.viewport=lt;A.toneMapping=Je}function xa(b,F,Y){let V=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_e=b.length;X<_e;X++){let Fe=b[X],{object:ve,geometry:Ce,group:Xe}=Fe,Je=Fe.material;if(Je.allowOverride===!0&&V!==null)Je=V;if(ve.layers.test(Y.layers))Xh(ve,F,Y,Ce,Je,Xe)}}function Xh(b,F,Y,V,X,_e){if(C!==null&&X.isNodeMaterial)C.setObject(b,X);if(b.onBeforeRender(A,F,Y,V,X,_e),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),X.onBeforeRender(A,F,Y,V,b,_e),X.transparent===!0&&X.side===xt&&X.forceSinglePass===!1)X.side=an,X.needsUpdate=!0,A.renderBufferDirect(Y,F,V,X,b,_e),X.side=Ws,X.needsUpdate=!0,A.renderBufferDirect(Y,F,V,X,b,_e),X.side=xt;else A.renderBufferDirect(Y,F,V,X,b,_e);b.onAfterRender(A,F,Y,V,X,_e)}function qh(b){let F=0;for(let Y of b)if(Y.texture!==null)F++;return F}function hr(b,F,Y){if(F.isScene!==!0)F=Be;let V=Ye.get(b),X=T.state.lights,_e=T.state.shadowsArray,Fe=X.state.version,ve=oe.getParameters(b,X.state,_e,F,Y,T.state.lightProbeGridArray),Ce=oe.getProgramCacheKey(ve),Xe=V.programs;V.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,V.fog=F.fog;let Je=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;if(V.envMap=Vt.get(b.envMap||V.environment,Je),V.envMapRotation=V.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Xe===void 0)b.addEventListener("dispose",we),Xe=new Map,V.programs=Xe,V.programVariants=new Map;let lt=Xe.get(Ce);if(lt!==void 0){if(V.currentProgram===lt&&V.lightsStateVersion===Fe)return Zh(b,ve),lt}else{if(ve.uniforms=oe.getUniforms(b),C!==null&&b.isNodeMaterial)C.build(b,Y,ve);b.onBeforeCompile(ve,A),lt=oe.acquireProgram(ve,Ce),Xe.set(Ce,lt),V.uniforms=ve.uniforms}let He=V.uniforms;if(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)He.clippingPlanes=K.uniform;if(Zh(b,ve),V.needsLights=Ip(b),V.lightsStateVersion=Fe,V.needsLights)He.ambientLightColor.value=X.state.ambient,He.sunLights.value=X.state.sun,He.sunLightShadows.value=X.state.sunShadow,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.sunShadowMatrix.value=X.state.sunShadowMatrix,He.sunShadowCascade.value=X.state.sunShadowCascade,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix;return V.numLightProbeGrids=qh(T.state.lightProbeGridArray),V.currentProgram=lt,V.uniformsList=null,lt}function Ap(b,F,Y,V,X){let _e=Ye.get(b),Fe=_e.currentProgram.id+","+V+","+X,ve=_e.programVariants.get(Fe);if(ve===void 0)ve=hr(b,F,Y),_e.programVariants.set(Fe,ve);else _e.currentProgram=ve,_e.uniformsList=null,_e.outputColorSpace=V,_e.toneMapping=X;return ve}function Yh(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=ia.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Zh(b,F){let Y=Ye.get(b);Y.outputColorSpace=F.outputColorSpace,Y.batching=F.batching,Y.batchingColor=F.batchingColor,Y.instancing=F.instancing,Y.instancingColor=F.instancingColor,Y.instancingMorph=F.instancingMorph,Y.skinning=F.skinning,Y.morphTargets=F.morphTargets,Y.morphNormals=F.morphNormals,Y.morphColors=F.morphColors,Y.morphTargetsCount=F.morphTargetsCount,Y.numClippingPlanes=F.numClippingPlanes,Y.numIntersection=F.numClipIntersection,Y.vertexAlphas=F.vertexAlphas,Y.vertexTangents=F.vertexTangents,Y.toneMapping=F.toneMapping}function Rp(b,F,Y,V,X){if(F.isScene!==!0)F=Be;Qe.resetTextureUnits();let _e=F.fog,Fe=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?F.environment:null,ve=B===null?A.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ot.workingColorSpace,Ce=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Xe=Vt.get(V.envMap||Fe,Ce),Je=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,lt=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),He=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,Ft=!!Y.morphAttributes.color,Et=ni;if(V.toneMapped){if(B===null||B.isXRRenderTarget===!0)Et=A.toneMapping}let bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,tn=bt!==void 0?bt.length:0,Oe=Ye.get(V),un=T.state.lights;if(ce===!0){if(Ee===!0||b!==q){let wt=b===q&&V.id===J;K.setState(V,b,wt)}}let gt=!1,Wi=!1;if(V.version===Oe.__version){if(Oe.needsLights&&Oe.lightsStateVersion!==un.state.version)gt=!0;else if(X.isBatchedMesh&&Oe.batching===!1)gt=!0;else if(!X.isBatchedMesh&&Oe.batching===!0)gt=!0;else if(X.isBatchedMesh&&Oe.batchingColor===!0&&X._colorsTexture===null)gt=!0;else if(X.isBatchedMesh&&Oe.batchingColor===!1&&X._colorsTexture!==null)gt=!0;else if(X.isInstancedMesh&&Oe.instancing===!1)gt=!0;else if(!X.isInstancedMesh&&Oe.instancing===!0)gt=!0;else if(X.isSkinnedMesh&&Oe.skinning===!1)gt=!0;else if(!X.isSkinnedMesh&&Oe.skinning===!0)gt=!0;else if(X.isInstancedMesh&&Oe.instancingColor===!0&&X.instanceColor===null)gt=!0;else if(X.isInstancedMesh&&Oe.instancingColor===!1&&X.instanceColor!==null)gt=!0;else if(X.isInstancedMesh&&Oe.instancingMorph===!0&&X.morphTexture===null)gt=!0;else if(X.isInstancedMesh&&Oe.instancingMorph===!1&&X.morphTexture!==null)gt=!0;else if(Oe.envMap!==Xe)gt=!0;else if(V.fog===!0&&Oe.fog!==_e)gt=!0;else if(Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==K.numPlanes||Oe.numIntersection!==K.numIntersection))gt=!0;else if(Oe.vertexAlphas!==Je)gt=!0;else if(Oe.vertexTangents!==lt)gt=!0;else if(Oe.morphTargets!==He)gt=!0;else if(Oe.morphNormals!==at)gt=!0;else if(Oe.morphColors!==Ft)gt=!0;else if(Oe.morphTargetsCount!==tn)gt=!0;else if(Oe.numLightProbeGrids!==qh(T.state.lightProbeGridArray))gt=!0;else if(Oe.outputColorSpace!==ve||Oe.toneMapping!==Et)Wi=!0}else gt=!0,Oe.__version=V.version;let nn=Oe.currentProgram;if(gt===!0||Wi===!0){if(nn=Wi===!0?Ap(V,F,X,ve,Et):hr(V,F,X),C&&V.isNodeMaterial)C.onUpdateProgram(V,nn,Oe)}let _a=!1,Ai=!1,Vi=!1,ft=nn.getUniforms(),$t=Oe.uniforms;if(fe.useProgram(nn.program))_a=!0,Ai=!0,Vi=!0;if(V.id!==J)J=V.id,Ai=!0;if(_a||q!==b){if(fe.buffers.depth.getReversed()&&b.reversedDepth!==!0)b._reversedDepth=!0,b.updateProjectionMatrix();ft.setValue(D,"projectionMatrix",b.projectionMatrix),ft.setValue(D,"viewMatrix",b.matrixWorldInverse);let Xt=ft.map.cameraPosition;if(Xt!==void 0)Xt.setValue(D,Ue.setFromMatrixPosition(b.matrixWorld));if(vt.logarithmicDepthBuffer)ft.setValue(D,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2));if(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)ft.setValue(D,"isOrthographic",b.isOrthographicCamera===!0);if(q!==b)q=b,Ai=!0,Vi=!0}if(Oe.needsLights){if(un.state.sunShadowMap.length>0)ft.setValue(D,"sunShadowMap",un.state.sunShadowMap,Qe);if(un.state.directionalShadowMap.length>0)ft.setValue(D,"directionalShadowMap",un.state.directionalShadowMap,Qe);if(un.state.spotShadowMap.length>0)ft.setValue(D,"spotShadowMap",un.state.spotShadowMap,Qe);if(un.state.pointShadowMap.length>0)ft.setValue(D,"pointShadowMap",un.state.pointShadowMap,Qe)}if(X.isSkinnedMesh){ft.setOptional(D,X,"bindMatrix"),ft.setOptional(D,X,"bindMatrixInverse");let wt=X.skeleton;if(wt){if(wt.boneTexture===null)wt.computeBoneTexture();ft.setValue(D,"boneTexture",wt.boneTexture,Qe)}}if(X.isBatchedMesh){if(ft.setOptional(D,X,"batchingTexture"),ft.setValue(D,"batchingTexture",X._matricesTexture,Qe),ft.setOptional(D,X,"batchingIdTexture"),ft.setValue(D,"batchingIdTexture",X._indirectTexture,Qe),ft.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null)ft.setValue(D,"batchingColorTexture",X._colorsTexture,Qe)}let On=Y.morphAttributes;if(On.position!==void 0||On.normal!==void 0||On.color!==void 0)Ve.update(X,Y,nn);if(Ai||Oe.receiveShadow!==X.receiveShadow)Oe.receiveShadow=X.receiveShadow,ft.setValue(D,"receiveShadow",X.receiveShadow);if((V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&F.environment!==null)$t.envMapIntensity.value=F.environmentIntensity;if($t.dfgLUT!==void 0)$t.dfgLUT.value=qv();if(Ai){if(ft.setValue(D,"toneMappingExposure",A.toneMappingExposure),Oe.needsLights)Cp($t,Vi);if(_e&&V.fog===!0)ie.refreshFogUniforms($t,_e);if(ie.refreshMaterialUniforms($t,V,ze,De,T.state.transmissionRenderTarget[b.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let wt=E,Xt=0;for(let Kn of T.state.lightProbeGridArray){if(Kn.texture===null)continue;wt.textures[Xt]=Kn.texture,wt.min[Xt]=Kn.boundingBox.min,wt.max[Xt]=Kn.boundingBox.max,wt.resolution[Xt]=Kn.resolution,wt.intensity[Xt]=Kn.intensity,Xt++}for(let Kn in wt)wt[Kn].length=Xt;$t.probesSH.value=wt.textures,$t.probesMin.value=wt.min,$t.probesMax.value=wt.max,$t.probesResolution.value=wt.resolution,$t.probesIntensity.value=wt.intensity}ia.upload(D,Yh(Oe),$t,Qe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0)ia.upload(D,Yh(Oe),$t,Qe),V.uniformsNeedUpdate=!1;if(V.isSpriteMaterial)ft.setValue(D,"center",X.center);if(ft.setValue(D,"modelViewMatrix",X.modelViewMatrix),ft.setValue(D,"normalMatrix",X.normalMatrix),ft.setValue(D,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let wt=V.uniformsGroups;for(let Xt=0,Kn=wt.length;Xt<Kn;Xt++){let Jh=wt[Xt];Te.update(Jh,nn),Te.bind(Jh,nn)}}return nn}function Cp(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Ip(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(b,F,Y){let V=Ye.get(b);if(V.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1)V.__useRenderToTexture=!1;Ye.get(b.texture).__webglTexture=F,Ye.get(b.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let Y=Ye.get(b);Y.__webglFramebuffer=F,Y.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,Y=0){B=b,G=F,W=Y;let V=null,X=!1,_e=!1;if(b){let ve=Ye.get(b);if(ve.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),z.copy(b.viewport),ee.copy(b.scissor),ae=b.scissorTest,fe.viewport(z),fe.scissor(ee),fe.setScissorTest(ae),J=-1;return}else if(ve.__webglFramebuffer===void 0)Qe.setupRenderTarget(b);else if(ve.__hasExternalTextures)Qe.rebindTextures(b,Ye.get(b.texture).__webglTexture,Ye.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Je=b.depthTexture;if(ve.__boundDepthTexture!==Je){if(Je!==null&&Ye.has(Je)&&(b.width!==Je.image.width||b.height!==Je.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(b)}}let Ce=b.texture;if(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)_e=!0;let Xe=Ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget){if(Array.isArray(Xe[F]))V=Xe[F][Y];else V=Xe[F];X=!0}else if(b.samples>0&&Qe.useMultisampledRTT(b)===!1)V=Ye.get(b).__webglMultisampledFramebuffer;else if(Array.isArray(Xe))V=Xe[Y];else V=Xe;z.copy(b.viewport),ee.copy(b.scissor),ae=b.scissorTest}else z.copy(ge).multiplyScalar(ze).round(),ee.copy(ue).multiplyScalar(ze).round(),ae=Le;if(Y!==0)V=O;if(fe.bindFramebuffer(D.FRAMEBUFFER,V))fe.drawBuffers(b,V);if(fe.viewport(z),fe.scissor(ee),fe.setScissorTest(ae),X){let ve=Ye.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,ve.__webglTexture,Y)}else if(_e){let ve=F;for(let Ce=0;Ce<b.textures.length;Ce++){let Xe=Ye.get(b.textures[Ce]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ce,Xe.__webglTexture,Y,ve)}}else if(b!==null&&Y!==0){let ve=Ye.get(b.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,Y)}J=-1};function $h(b){let F=Ye.get(b);if(F.__readFormat!==b.format||F.__readType!==b.type)F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=vt.textureFormatReadable(b.format),F.__typeReadable=vt.textureTypeReadable(b.type);return F}if(this.readRenderTargetPixels=function(b,F,Y,V,X,_e,Fe,ve=0){if(!(b&&b.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0)Ce=Ce[Fe];if(Array.isArray(Ce))Ce=Ce[0];if(Ce){let Xe=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ce);try{let Je=b.textures[ve],{format:lt,type:He}=Je;if(b.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+ve);let at=$h(Je);if(at.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(at.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(F>=0&&F<=b.width-V&&(Y>=0&&Y<=b.height-X))D.readPixels(F,Y,V,X,re.convert(lt),re.convert(He),_e)}finally{fe.bindFramebuffer(D.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,F,Y,V,X,_e,Fe,ve=0){if(!(b&&b.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Ye.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0)Ce=Ce[Fe];if(Array.isArray(Ce))Ce=Ce[0];if(Ce)if(F>=0&&F<=b.width-V&&(Y>=0&&Y<=b.height-X)){let Xe=fe.getBoundFramebuffer(D.READ_FRAMEBUFFER);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Ce);let Je=b.textures[ve],{format:lt,type:He}=Je;if(b.textures.length>1)D.readBuffer(D.COLOR_ATTACHMENT0+ve);let at=$h(Je);if(at.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(at.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(F,Y,V,X,re.convert(lt),re.convert(He),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(D.READ_FRAMEBUFFER,Xe);let Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dd(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ft),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ft),D.deleteSync(Et),_e}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(b.image.width*V),_e=Math.floor(b.image.height*V),Fe=F!==null?F.x:0,ve=F!==null?F.y:0;Qe.setTexture2D(b,0),fe.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,Y,0,0,Fe,ve,X,_e),fe.unbindTexture()},this.copyTextureToTexture=function(b,F,Y=null,V=null,X=0,_e=0){let Fe,ve,Ce,Xe,Je,lt,He,at,Ft,Et=b.isCompressedTexture?b.mipmaps[_e]:b.image;if(Y!==null)Fe=Y.max.x-Y.min.x,ve=Y.max.y-Y.min.y,Ce=Y.isBox3?Y.max.z-Y.min.z:1,Xe=Y.min.x,Je=Y.min.y,lt=Y.isBox3?Y.min.z:0;else{let ft=Math.pow(2,-X);if(Fe=Math.floor(b.width*ft),ve=Math.floor(b.height*ft),b.isDataArrayTexture)Ce=Et.depth;else if(b.isData3DTexture)Ce=Math.floor(Et.depth*ft);else Ce=1;Xe=0,Je=0,lt=0}if(V!==null)He=V.x,at=V.y,Ft=V.z;else He=0,at=0,Ft=0;let bt=re.convert(F.format),tn=re.convert(F.type),Oe;if(F.isData3DTexture)Qe.setTexture3D(F,0),Oe=D.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)Qe.setTexture2DArray(F,0),Oe=D.TEXTURE_2D_ARRAY;else Qe.setTexture2D(F,0),Oe=D.TEXTURE_2D;fe.activeTexture(D.TEXTURE0),fe.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),fe.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),fe.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let un=fe.getParameter(D.UNPACK_ROW_LENGTH),gt=fe.getParameter(D.UNPACK_IMAGE_HEIGHT),Wi=fe.getParameter(D.UNPACK_SKIP_PIXELS),nn=fe.getParameter(D.UNPACK_SKIP_ROWS),_a=fe.getParameter(D.UNPACK_SKIP_IMAGES);fe.pixelStorei(D.UNPACK_ROW_LENGTH,Et.width),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Et.height),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Xe),fe.pixelStorei(D.UNPACK_SKIP_ROWS,Je),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,lt);let Ai=b.isDataArrayTexture||b.isData3DTexture,Vi=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let ft=Ye.get(b),$t=Ye.get(F),On=Ye.get(ft.__renderTarget),wt=Ye.get($t.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,On.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Xt=0;Xt<Ce;Xt++){if(Ai)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.get(b).__webglTexture,X,lt+Xt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.get(F).__webglTexture,_e,Ft+Xt);D.blitFramebuffer(Xe,Je,Xe+Fe,Je+ve,He,at,He+Fe,at+ve,D.DEPTH_BUFFER_BIT,D.NEAREST)}fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||b.isRenderTargetTexture||Ye.has(b)){let ft=Ye.get(b),$t=Ye.get(F);fe.bindFramebuffer(D.READ_FRAMEBUFFER,L),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,I);for(let On=0;On<Ce;On++){if(Ai)D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ft.__webglTexture,X,lt+On);else D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ft.__webglTexture,X);if(Vi)D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,$t.__webglTexture,_e,Ft+On);else D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,$t.__webglTexture,_e);if(X!==0)D.blitFramebuffer(Xe,Je,Xe+Fe,Je+ve,He,at,He+Fe,at+ve,D.COLOR_BUFFER_BIT,D.NEAREST);else if(Vi)D.copyTexSubImage3D(Oe,_e,He,at,Ft+On,Xe,Je,Fe,ve);else D.copyTexSubImage2D(Oe,_e,He,at,Xe,Je,Fe,ve)}fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Vi)if(b.isDataTexture||b.isData3DTexture)D.texSubImage3D(Oe,_e,He,at,Ft,Fe,ve,Ce,bt,tn,Et.data);else if(F.isCompressedArrayTexture)D.compressedTexSubImage3D(Oe,_e,He,at,Ft,Et.width,Et.height,Ce,bt,Et.data);else D.texSubImage3D(Oe,_e,He,at,Ft,Fe,ve,Ce,bt,tn,Et);else if(b.isDataTexture)D.texSubImage2D(D.TEXTURE_2D,_e,He,at,Fe,ve,bt,tn,Et.data);else if(b.isCompressedTexture)D.compressedTexSubImage2D(D.TEXTURE_2D,_e,He,at,Et.width,Et.height,bt,Et.data);else D.texSubImage2D(D.TEXTURE_2D,_e,He,at,Fe,ve,bt,tn,Et);if(fe.pixelStorei(D.UNPACK_ROW_LENGTH,un),fe.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gt),fe.pixelStorei(D.UNPACK_SKIP_PIXELS,Wi),fe.pixelStorei(D.UNPACK_SKIP_ROWS,nn),fe.pixelStorei(D.UNPACK_SKIP_IMAGES,_a),_e===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0)D.generateMipmap(Oe);fe.unbindTexture()},this.initRenderTarget=function(b){if(Ye.get(b).__webglFramebuffer===void 0)Qe.setupRenderTarget(b)},this.initTexture=function(b){if(b.isCubeTexture)Qe.setTextureCube(b,0);else if(b.isData3DTexture)Qe.setTexture3D(b,0);else if(b.isDataArrayTexture||b.isCompressedArrayTexture)Qe.setTexture2DArray(b,0);else Qe.setTexture2D(b,0);fe.unbindTexture()},this.resetState=function(){G=0,W=0,B=null,fe.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Lc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}var nr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Nn{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var Yv=new Qs(-1,1,1,-1,0,1);class Uf extends ct{constructor(){super();this.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ke([0,2,0,0,2,0],2))}}var Zv=new Uf;class ds{constructor(e){this._mesh=new nt(Zv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Yv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class gh extends Nn{constructor(e,t="tDiffuse"){super();if(this.textureID=t,this.uniforms=null,this.material=null,e instanceof mt)this.uniforms=e.uniforms,this.material=e;else if(e)this.uniforms=Si.clone(e.uniforms),this.material=new mt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader});this._fsQuad=new ds(this.material)}render(e,t,n){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=n.texture;if(this._fsQuad.material=this.material,this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Oo extends Nn{constructor(e,t){super();this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,a;if(this.inverse)r=0,a=1;else r=1,a=0;if(s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,r,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear)e.clear();if(e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear)e.clear();e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class xh extends Nn{constructor(){super();this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class _h{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ne);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gh(nr),this.copyPass.material.blending=xi,this.timer=new Io}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);if(t!==-1)this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){if(this.timer.update(),e===void 0)e=this.timer.getDelta();let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,s=this.passes.length;i<s;i++){let r=this.passes[i];if(r.enabled===!1)continue;if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let a=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}if(Oo!==void 0){if(r instanceof Oo)n=!0;else if(r instanceof xh)n=!1}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ne);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}var sa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class vh extends Nn{constructor(){super();this.isOutputPass=!0,this.uniforms=Si.clone(sa.uniforms),this.material=new jr({name:sa.name,uniforms:this.uniforms,vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){if(this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping){if(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===Mt)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===Lr)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===Nr)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===Dr)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===es)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===Fr)this.material.defines.AGX_TONE_MAPPING="";else if(this._toneMapping===Or)this.material.defines.NEUTRAL_TONE_MAPPING="";else if(this._toneMapping===Ur)this.material.defines.CUSTOM_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)e.setRenderTarget(null),this._fsQuad.render(e);else{if(e.setRenderTarget(t),this.clear)e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil);this._fsQuad.render(e)}}dispose(){this.material.dispose(),this._fsQuad.dispose()}}var Ff={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class fs extends Nn{constructor(e,t=1,n,i){super();this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ne(e.x,e.y):new ne(256,256),this.clearColor=new Me(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(s,r,{type:Jt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let h=new Wt(s,r,{type:Jt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+c,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);let d=new Wt(s,r,{type:Jt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+c,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),r=Math.round(r/2)}let a=Ff;this.highPassUniforms=Si.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new mt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let o=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(o[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new ne(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let l=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Si.clone(nr.uniforms),this.blendMaterial=new mt({uniforms:this.copyUniforms,vertexShader:nr.vertexShader,fragmentShader:nr.fragmentShader,premultipliedAlpha:!0,blending:jt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Me,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new ds(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new ne(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let r=e.autoClear;if(e.autoClear=!1,e.setClearColor(this.clearColor,0),s)e.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e);this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let o=0;o<this.nMips;o++)this._fsQuad.material=this.separableBlurMaterials[o],this.separableBlurMaterials[o].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[o].uniforms.direction.value=fs.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[o]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[o].uniforms.colorTexture.value=this.renderTargetsHorizontal[o].texture,this.separableBlurMaterials[o].uniforms.direction.value=fs.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[o]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[o];if(this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s)e.state.buffers.stencil.setTest(!0);if(this.renderToScreen)e.setRenderTarget(null),this._fsQuad.render(e);else e.setRenderTarget(n),this._fsQuad.render(e);e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=r}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(0.39894*Math.exp(-0.5*r*r/(n*n))/n);let i=[],s=[];for(let r=1;r<e;r+=2){let a=t[r],o=r+1<e?t[r+1]:0,l=a+o;i.push((r*a+(r+1)*o)/l),s.push(l)}return new mt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ne(0.5,0.5)},direction:{value:new ne(0.5,0.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}fs.BlurDirectionX=new ne(1,0);fs.BlurDirectionY=new ne(0,1);var $v=[[0,3,5,7,10],[0,2,3,7,8],[0,2,4,7,9]],Jv=[[45,41,48,43],[40,43,38,36],[43,47,40,45]],ai=(e)=>440*2**((e-69)/12);class yh{constructor(){this.muted=!1,this.engines=new Map,this.step=0,this.mode=0,this.intense=!1}start(){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=this.ctx=new e;this.master=t.createGain(),this.master.gain.value=this.muted?0:0.5;let n=t.createDynamicsCompressor();this.master.connect(n).connect(t.destination),this.music=t.createGain(),this.music.gain.value=0.32,this.music.connect(this.master);let i=t.createBuffer(1,t.sampleRate,t.sampleRate),s=i.getChannelData(0);for(let r=0;r<s.length;r++)s[r]=Math.random()*2-1;this.noise=i,this.nextAt=t.currentTime+0.1,setInterval(()=>this.sequence(),60)}toggle(){if(this.muted=!this.muted,this.start(),this.master)this.master.gain.value=this.muted?0:0.5;return this.muted}tone(e,t,n,i="square",s=0.2,r=this.ctx?.currentTime,a=this.master){if(!this.ctx)return;let o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=i,o.frequency.setValueAtTime(e,r),o.frequency.exponentialRampToValueAtTime(Math.max(20,t),r+n),l.gain.setValueAtTime(s,r),l.gain.exponentialRampToValueAtTime(0.0008,r+n),o.connect(l).connect(a),o.start(r),o.stop(r+n+0.02)}hiss(e,t,n,i=this.ctx?.currentTime,s="bandpass",r=this.master){if(!this.ctx)return;let a=this.ctx.createBufferSource(),o=this.ctx.createBiquadFilter(),l=this.ctx.createGain();a.buffer=this.noise,o.type=s,o.frequency.value=e,l.gain.setValueAtTime(n,i),l.gain.exponentialRampToValueAtTime(0.0008,i+t),a.connect(o).connect(l).connect(r),a.start(i,Math.random()*0.5,t+0.02)}sequence(){let e=this.ctx;if(e.state!=="running"){this.nextAt=e.currentTime+0.1;return}let t=60/(this.intense?138:104)/4;while(this.nextAt<e.currentTime+0.2){let n=this.step++,i=this.nextAt,s=Math.floor(n/16),r=this.music,a=Jv[this.mode][s%4],o=$v[this.mode];if(n%4===0)this.tone(150,42,0.16,"sine",this.intense?0.9:0.4,i,r);if(n%8===4&&this.intense)this.hiss(1800,0.14,0.4,i,"bandpass",r);if(n%2)this.hiss(8000,0.04,0.14,i,"highpass",r);if([0,3,6,8,11,14].includes(n%16))this.tone(ai(a-12),ai(a-12),t*1.7,"sawtooth",0.24,i,r);let l=[0,2,4,1,3,5,2,4][(n+s*3)%8];if(n%16<12||s%2)this.tone(ai(a+12+o[l%5]+(l>4?12:0)),ai(a+12+o[l%5]),t*1.4,"triangle",0.28,i,r);this.nextAt+=t}}engine(e,t,n,i,s){if(!this.ctx)return;let r=this.engines.get(e);if(!r){if(!i)return;let l=this.ctx.createOscillator(),c=this.ctx.createOscillator(),h=this.ctx.createBiquadFilter(),d=this.ctx.createGain();l.type="sawtooth",c.type="triangle",h.type="lowpass",d.gain.value=0,l.connect(h),c.connect(h),h.connect(d).connect(this.master),l.start(),c.start(),r={o:l,o2:c,f:h,g:d},this.engines.set(e,r)}let a=this.ctx.currentTime,o=58+t*3.1+(n?45:0);r.o.frequency.setTargetAtTime(o,a,0.08),r.o2.frequency.setTargetAtTime(o*1.505,a,0.08),r.f.frequency.setTargetAtTime(280+t*22+(n?900:0),a,0.1),r.g.gain.setTargetAtTime(i?0.07/Math.sqrt(s):0,a,0.1)}stopEngine(e){let t=this.engines.get(e);if(!t)return;t.o.stop(),t.o2.stop(),t.g.disconnect(),this.engines.delete(e)}event(e){if(!this.ctx)return;let t=this.ctx.currentTime;switch(e.t){case"spark":this.tone(700+e.v*130,1100+e.v*160,0.1,"triangle",0.22);break;case"boost":this.hiss(900,0.7,0.35),this.tone(180,720,0.45,"sawtooth",0.12);break;case"item":[0,4,9].forEach((n,i)=>this.tone(ai(72+n),ai(74+n),0.12,"square",0.1,t+i*0.05));break;case"hit":this.hiss(400,0.5,0.6),this.tone(500,60,0.6,"square",0.18);break;case"block":this.tone(1300,500,0.3,"sine",0.3);break;case"wave":this.tone(90,420,0.5,"sine",0.5),this.hiss(600,0.5,0.4);break;case"hook":this.tone(1500,260,0.3,"sawtooth",0.14);break;case"fall":this.tone(620,70,1.1,"triangle",0.28);break;case"land":this.tone(130,45,0.18,"sine",0.5);break;case"trick":this.tone(500,1500,0.25,"triangle",0.22);break;case"bump":this.hiss(260,0.13,0.4);break;case"trap":this.tone(320,160,0.2,"square",0.12);break;case"lap":[0,7,12].forEach((n,i)=>this.tone(ai(69+n),ai(69+n),0.2,"triangle",0.25,t+i*0.1));break;case"finish":[0,4,7,12,16].forEach((n,i)=>this.tone(ai(64+n),ai(64+n),0.35,"square",0.13,t+i*0.11));break;case"count":this.tone(e.v?440:880,e.v?440:880,e.v?0.2:0.6,"square",0.2);break}}}var Oi=3500;class Mh{constructor(e){this.pos=new Float32Array(Oi*3),this.colr=new Float32Array(Oi*4),this.size=new Float32Array(Oi),this.vel=new Float32Array(Oi*3),this.meta=new Float32Array(Oi*4),this.next=0,this.limit=Oi;let t=new ct;t.setAttribute("position",new At(this.pos,3).setUsage(Gr)),t.setAttribute("aColor",new At(this.colr,4).setUsage(Gr)),t.setAttribute("aSize",new At(this.size,1).setUsage(Gr)),this.points=new Ys(t,new mt({transparent:!0,depthWrite:!1,blending:jt,uniforms:{scale:{value:600}},vertexShader:`attribute vec4 aColor; attribute float aSize; varying vec4 c; uniform float scale;
        void main(){ c = aColor; vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = min(aSize * scale / max(-m.z, .5), 160.); }`,fragmentShader:"varying vec4 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., 0., d); gl_FragColor = vec4(c.rgb * (a * a + smoothstep(.35, 0., d)) * c.a, 1.); }"})),this.points.frustumCulled=!1,this.scene=e,e.add(this.points),this.rings=[],this.beams=new Map,this.trails=new Map,this.tmp=new Me,this.beam("warm",new P,new P(0,0,1),-1),this.beams.get("warm").visible=!1}setLimit(e){this.limit=Math.min(Oi,e),this.next=0,this.meta.fill(0);let t=this.points.geometry;t.setDrawRange(0,this.limit);for(let n of["position","aColor","aSize"].map((i)=>t.attributes[i]))if(n.clearUpdateRanges(),this.limit<Oi)n.addUpdateRange(0,this.limit*n.itemSize)}emit(e,t,n,i,s,r,a,o,l,c=0){let h=this.next;this.next=(h+1)%this.limit,this.pos.set([e,t,n],h*3),this.vel.set([i,s,r],h*3),this.tmp.set(a),this.colr.set([this.tmp.r*1.6,this.tmp.g*1.6,this.tmp.b*1.6,1],h*4),this.meta.set([o,o,c,l],h*4)}burst(e,t,n,i,{life:s=0.7,size:r=0.5,gravity:a=9,up:o=0.6}={}){for(let l=0;l<n;l++){let c=Math.random()*6.283,h=Math.random()*2-1,d=Math.sqrt(1-h*h),u=i*(0.4+Math.random()*0.6);this.emit(e.x,e.y+0.6,e.z,Math.cos(c)*d*u,(h*0.5+o)*u,Math.sin(c)*d*u,t,s*(0.5+Math.random()*0.5),r,a)}}shockwave(e,t,n=22){let i=new nt(new Qr(0.82,1,64).rotateX(-Math.PI/2),new Ut({color:new Me(t).multiplyScalar(2.5),transparent:!0,blending:jt,depthWrite:!1,side:xt}));i.position.set(e.x,e.y+0.8,e.z),this.scene.add(i),this.rings.push({m:i,t:0,radius:n})}beam(e,t,n,i){let s=this.beams.get(e);if(!s){let a=new ht(1,1,1,6,1,!0).rotateX(Math.PI/2);s=new nt(a,new Ut({color:new Me("#7df9ff").multiplyScalar(2.6),transparent:!0,opacity:0.8,blending:jt,depthWrite:!1})),this.beams.set(e,s),this.scene.add(s)}s.position.copy(t).add(n).multiplyScalar(0.5),s.lookAt(n);let r=0.08+Math.sin(i*40)*0.03;s.scale.set(r,r,t.distanceTo(n)),s.userData.seen=i}trail(e,t,n,i){let r=this.trails.get(e);if(!r){let c=new ct,h=[];c.setAttribute("position",new At(new Float32Array(312),3)),c.setAttribute("color",new At(new Float32Array(312),3));for(let u=0;u<2;u++)for(let g=0;g<25;g++){let p=(u*26+g)*2;h.push(p,p+1,p+2,p+1,p+3,p+2)}c.setIndex(h);let d=new nt(c,new Ut({vertexColors:!0,transparent:!0,blending:jt,depthWrite:!1,side:xt}));d.frustumCulled=!1,this.scene.add(d),r={m:d,hist:[[],[]]},this.trails.set(e,r)}let a=r.m.geometry.attributes.position,o=r.m.geometry.attributes.color,l=this.tmp.set(n);t.forEach((c,h)=>{let d=r.hist[h];if(d[0]&&Math.hypot(d[0].x-c.x,d[0].z-c.z)>12)d.length=0;d.unshift({x:c.x,y:c.y,z:c.z,a:i}),d.length=Math.min(d.length,26);for(let u=0;u<26;u++){let g=d[Math.min(u,d.length-1)],p=(h*26+u)*2,_=0.11*(1-u/26),f=u<d.length?g.a*(1-u/26)**2:0;a.setXYZ(p,g.x,g.y+_,g.z),a.setXYZ(p+1,g.x,g.y-_,g.z),o.setXYZ(p,l.r*f,l.g*f,l.b*f),o.setXYZ(p+1,l.r*f,l.g*f,l.b*f)}}),r.m.visible=r.hist.some((c)=>c.some((h)=>h.a>0)),a.needsUpdate=o.needsUpdate=!0}dropTrail(e){let t=this.trails.get(e);if(!t)return;this.scene.remove(t.m),t.m.geometry.dispose(),t.m.material.dispose(),this.trails.delete(e)}update(e,t){let{pos:n,vel:i,meta:s,colr:r,size:a}=this;for(let o=0;o<this.limit;o++){let l=o*4,c=o*3;if(s[l]<=0){a[o]=0;continue}s[l]-=e;let h=Math.max(0,s[l]/s[l+1]);i[c+1]-=s[l+2]*e,n[c]+=i[c]*e,n[c+1]+=i[c+1]*e,n[c+2]+=i[c+2]*e,r[l+3]=h,a[o]=s[l+3]*(0.4+0.6*h)}for(let o of["position","aColor","aSize"])this.points.geometry.attributes[o].needsUpdate=!0;this.rings=this.rings.filter((o)=>{if(o.t+=e/0.55,o.t>=1)return this.scene.remove(o.m),o.m.geometry.dispose(),o.m.material.dispose(),!1;return o.m.scale.setScalar(1+o.radius*(1-(1-o.t)**2)),o.m.material.opacity=1-o.t,!0});for(let o of this.beams.values())o.visible=o.userData.seen===t}}var ra=(e)=>`<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4">${e}</svg>`,Of={turbo:ra('<path d="M24 4c8 7 10 16 7 25H17C14 20 16 11 24 4Z" fill="#ff7a3d" stroke="#ffd9c2"/><circle cx="24" cy="18" r="4" fill="#fff"/><path d="M18 35l-3 9M24 35v9M30 35l3 9" stroke="#ffd166"/>'),falle:ra('<circle cx="24" cy="24" r="8" fill="#ff3d6e"/><path d="M24 5a19 19 0 0 1 17 11M43 28a19 19 0 0 1-13 14M20 43A19 19 0 0 1 6 29M8 14a19 19 0 0 1 8-7" stroke="#ff8fab"/>'),haken:ra('<path d="M6 42 25 23" stroke="#7df9ff"/><path d="M22 14c8-7 18-3 19 6M34 26c-7 8-1 16-1 16M22 14l12 12" stroke="#d6fdff"/>'),welle:ra('<circle cx="24" cy="24" r="4" fill="#c4b5fd"/><path d="M15 15a13 13 0 0 0 0 18M33 15a13 13 0 0 1 0 18" stroke="#c4b5fd"/><path d="M8 8a23 23 0 0 0 0 32M40 8a23 23 0 0 1 0 32" stroke="#8b5cf6"/>'),schild:ra('<path d="M24 4 41 11v12c0 11-8 18-17 21C15 41 7 34 7 23V11Z" fill="#35f0a055" stroke="#8ff7cf"/><path d="m16 24 6 6 11-12" stroke="#fff"/>')},Bf={turbo:"Turbo",falle:"Magnetfalle",haken:"Greifhaken",welle:"Schallwelle",schild:"Schild"};function Bi(e){return Math.atan2(Math.sin(e),Math.cos(e))}function Kv(e,t,n,i,s){return 0.5*(2*t+(n-e)*s+(2*e-5*t+4*n-i)*s*s+(3*t-e-3*n+i)*s*s*s)}function aa(e,t,n){let i=e.length,s=e;for(let r=0;r<t;r++)s=s.map((a,o)=>{let l=0;for(let c=-n;c<=n;c++)l+=s[(o+c+i)%i];return l/(n*2+1)});return s}function Qv(e){let t=e.points,n=[];for(let f=0;f<t.length;f++){let[m,S,E,y]=[-1,0,1,2].map((T)=>t[(f+T+t.length)%t.length]);for(let T=0;T<60;T++){let w=T/60;n.push([0,1,2].map((x)=>Kv(m[x],S[x],E[x],y[x],w)))}}let i=[0];for(let f=0;f<n.length;f++){let m=n[f],S=n[(f+1)%n.length];i.push(i[f]+Math.hypot(S[0]-m[0],S[2]-m[2]))}let s=i[n.length],r=Math.round(s/3),a=[],o=[],l=[];for(let f=0,m=0;f<r;f++){let S=f/r*s;while(i[m+1]<S)m++;let E=(S-i[m])/(i[m+1]-i[m]),y=n[m],T=n[(m+1)%n.length];a.push(y[0]+(T[0]-y[0])*E),o.push(y[1]+(T[1]-y[1])*E),l.push(y[2]+(T[2]-y[2])*E)}a=aa(a,3,3),o=aa(o,3,5),l=aa(l,3,3);let c=0;for(let f=0;f<r;f++)c+=Math.hypot(a[(f+1)%r]-a[f],l[(f+1)%r]-l[f]);let h=c/r,d=a.map((f,m)=>{let S=(m-1+r)%r,E=(m+1)%r;return Math.atan2(a[E]-a[S],l[E]-l[S])}),u=aa(d.map((f,m)=>Bi(d[(m+1)%r]-d[(m-1+r)%r])/(2*h)),1,2),g=aa(u.map((f)=>Math.max(-0.3,Math.min(0.3,f*9))),2,4),p=(f,m)=>f.map((S)=>Number(S.toFixed(m))),_=e.jumps.map(({at:f,gap:m})=>[f*c,f*c+m]);return{id:e.id,name:e.name,theme:e.theme,length:c,step:h,halfWidth:e.halfWidth,edge:e.halfWidth+3,x:p(a,3),y:p(o,3),z:p(l,3),h:p(d,5),k:p(u,5),bank:p(g,4),gaps:_,open:e.open.map(([f,m])=>[f*c,m*c]),pads:[...e.jumps.map(({at:f})=>({kind:"jump",s:f*c-5,d:0,w:e.halfWidth+3})),...e.boosts.map(({at:f,d:m})=>({kind:"boost",s:f*c,d:m,w:2.6}))],sparks:e.sparks.flatMap(({at:f,d:m,n:S,dd:E=0})=>Array.from({length:S},(y,T)=>({s:(f*c+T*6)%c,d:m+E*T})))}}function Bo(e,t){return e.find(([n,i])=>t>=n&&t<=i)}function _t(e,t,n=0){let i=e.x.length,s=(t%e.length+e.length)%e.length/e.step%i,r=Math.floor(s),a=(r+1)%i,o=s-r,l=(h)=>h[r]+(h[a]-h[r])*o,c=e.h[r]+Bi(e.h[a]-e.h[r])*o;return{x:l(e.x)-Math.cos(c)*n,y:l(e.y)+l(e.bank)*n,z:l(e.z)+Math.sin(c)*n,h:c,k:l(e.k),bank:l(e.bank),slope:(e.y[a]-e.y[r])/e.step}}var zo=[{id:"daemmerinseln",name:"Dämmerinseln",theme:"daemmerung",halfWidth:9,points:[[0,0,0],[0,0,80],[2,3,160],[45,8,228],[118,12,232],[165,13,180],[165,11,105],[212,8,52],[285,6,45],[330,5,-15],[308,6,-92],[232,11,-125],[158,15,-112],[92,11,-158],[28,4,-172],[-4,0,-120],[0,0,-60]],jumps:[{at:0.345,gap:17},{at:0.695,gap:17}],open:[[0.325,0.38],[0.675,0.73]],boosts:[{at:0.09,d:4},{at:0.47,d:-4},{at:0.63,d:3},{at:0.93,d:0}],sparks:[{at:0.05,d:-5,n:5},{at:0.13,d:0,n:5,dd:1},{at:0.24,d:4,n:5},{at:0.39,d:-4,n:5,dd:2},{at:0.52,d:5,n:5},{at:0.58,d:-5,n:5},{at:0.79,d:0,n:5},{at:0.87,d:-4,n:5,dd:2}]},{id:"neonhafen",name:"Neonhafen",theme:"neon",halfWidth:9,points:[[0,0,0],[0,0,85],[32,0,160],[105,3,180],[165,9,138],[165,14,62],[105,16,18],[30,16,18],[-45,16,18],[-120,13,22],[-185,9,-20],[-190,5,-95],[-135,2,-150],[-60,0,-162],[-6,0,-120],[0,0,-60]],jumps:[{at:0.52,gap:18}],open:[[0.49,0.56]],boosts:[{at:0.05,d:-4},{at:0.2,d:4},{at:0.43,d:0},{at:0.8,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.13,d:-4,n:5,dd:2},{at:0.26,d:0,n:5},{at:0.36,d:5,n:5},{at:0.47,d:-5,n:5,dd:1},{at:0.65,d:4,n:5},{at:0.76,d:-5,n:5},{at:0.92,d:0,n:5}]},{id:"polarpass",name:"Polarlicht-Pass",theme:"polar",halfWidth:8.5,points:[[0,0,0],[0,4,85],[-38,12,155],[-115,22,168],[-172,29,118],[-240,31,92],[-305,27,128],[-372,19,98],[-378,11,18],[-315,8,-42],[-232,12,-38],[-172,11,-92],[-165,5,-170],[-92,1,-212],[-18,0,-175],[0,0,-90]],jumps:[{at:0.245,gap:17},{at:0.49,gap:16}],open:[[0.22,0.28],[0.465,0.53]],boosts:[{at:0.06,d:3},{at:0.18,d:-3},{at:0.42,d:3},{at:0.56,d:-4},{at:0.9,d:0}],sparks:[{at:0.03,d:-5,n:5},{at:0.12,d:0,n:5,dd:1},{at:0.2,d:-4,n:5},{at:0.36,d:4,n:5,dd:-2},{at:0.44,d:-5,n:5},{at:0.6,d:4,n:5},{at:0.73,d:0,n:5},{at:0.84,d:-4,n:5,dd:2}]},{id:"herbstwald",name:"Herbstwald",theme:"wald",halfWidth:8,points:[[0,0,0],[0,1,90],[-22,5,170],[-82,12,215],[-152,18,195],[-192,22,132],[-252,26,92],[-325,25,108],[-385,19,62],[-378,13,-20],[-310,9,-62],[-232,9,-38],[-168,7,-68],[-150,4,-138],[-92,1,-190],[-26,0,-165],[0,0,-90]],jumps:[{at:0.445,gap:0}],open:[],boosts:[{at:0.07,d:-3},{at:0.27,d:3},{at:0.6,d:0},{at:0.91,d:3}],sparks:[{at:0.03,d:4,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.21,d:4,n:5},{at:0.33,d:0,n:5},{at:0.4,d:-4,n:5},{at:0.52,d:4,n:5,dd:-2},{at:0.67,d:-4,n:5},{at:0.76,d:0,n:5,dd:1},{at:0.86,d:-4,n:5}]},{id:"glutschlucht",name:"Glutschlucht",theme:"schlucht",halfWidth:8.5,points:[[0,0,0],[0,0,100],[28,2,180],[100,6,216],[176,11,188],[214,15,116],[282,19,84],[352,20,118],[424,17,96],[440,12,18],[386,8,-42],[304,8,-40],[236,9,-84],[222,7,-160],[150,3,-206],[66,0,-186],[10,0,-112]],jumps:[{at:0.415,gap:0}],open:[],boosts:[{at:0.06,d:3},{at:0.29,d:-3},{at:0.56,d:3},{at:0.72,d:-3},{at:0.94,d:0}],sparks:[{at:0.03,d:-4,n:5},{at:0.11,d:4,n:5,dd:-2},{at:0.2,d:-4,n:5},{at:0.33,d:0,n:5},{at:0.47,d:5,n:5},{at:0.6,d:-4,n:5,dd:2},{at:0.68,d:4,n:5},{at:0.8,d:0,n:5},{at:0.88,d:4,n:5,dd:-2}]},{id:"perlengrund",name:"Perlengrund",theme:"riff",halfWidth:9,points:[[0,0,0],[0,2,90],[-34,7,164],[-108,11,190],[-176,9,152],[-190,5,76],[-248,2,28],[-324,4,44],[-392,10,8],[-398,16,-72],[-340,19,-126],[-262,17,-112],[-196,13,-150],[-122,7,-196],[-46,2,-172],[-4,0,-96]],jumps:[{at:0.335,gap:17},{at:0.76,gap:17}],open:[[0.31,0.37],[0.735,0.8]],boosts:[{at:0.05,d:0},{at:0.21,d:4},{at:0.45,d:-4},{at:0.61,d:3},{at:0.92,d:-3}],sparks:[{at:0.08,d:4,n:5},{at:0.15,d:-5,n:5},{at:0.26,d:0,n:5,dd:1},{at:0.41,d:4,n:5},{at:0.5,d:-4,n:5,dd:2},{at:0.57,d:5,n:5},{at:0.68,d:-5,n:5},{at:0.85,d:0,n:5},{at:0.95,d:5,n:5}]},{id:"aschekrater",name:"Aschekrater",theme:"krater",halfWidth:9,points:[[0,0,0],[0,0,95],[38,3,172],[120,9,196],[192,16,156],[206,22,74],[150,26,18],[70,28,24],[-14,28,32],[-98,27,40],[-170,22,6],[-204,15,-66],[-172,9,-140],[-98,4,-178],[-30,0,-148],[-2,0,-76]],jumps:[{at:0.215,gap:16},{at:0.765,gap:17}],open:[[0.19,0.25],[0.74,0.8]],boosts:[{at:0.05,d:-4},{at:0.16,d:3},{at:0.47,d:0},{at:0.62,d:-4},{at:0.93,d:4}],sparks:[{at:0.03,d:5,n:5},{at:0.12,d:-4,n:5,dd:2},{at:0.29,d:4,n:5},{at:0.36,d:-5,n:5},{at:0.44,d:4,n:5,dd:-2},{at:0.54,d:-4,n:5},{at:0.67,d:4,n:5},{at:0.84,d:0,n:5},{at:0.9,d:-5,n:5}]}].map(Qv);var jv=["#22d3ee","#f97316","#a3e635","#f43f5e","#eab308","#c084fc","#3b82f6","#f9a8d4","#10b981","#e2e8f0"],Sh=30,V1=jv.length;var ey=[{pace:[0.5,0.58,0.62],drift:!1,items:"none",wait:1,front:!1},{pace:[0.6,0.68,0.74],drift:!1,items:"harmless",wait:3,front:!1},{pace:[0.7,0.78,0.85],drift:!1,items:"harmless",wait:2,front:!1},{pace:[0.78,0.87,0.95],drift:!0,items:"all",wait:2,front:!0},{pace:[0.86,0.95,1.04],drift:!0,items:"all",wait:1,front:!0},{pace:[0.94,1,1.08],drift:!0,items:"all",wait:0.5,front:!0}],bh=["Kinderleicht","Sehr leicht","Leicht","Mittel","Schwer","Extrem"];var X1=ey[4],ty=2,q1=1/(Sh*ty);var Y1=6*Sh;var Z1=30*Sh;var pn=(e)=>document.getElementById(e),oi=(e,t)=>{let n=document.createElement("div");return n.className=e,t?.append(n),n},bi=(e,t)=>{if(e.textContent!==t)e.textContent=t},zf=(e)=>`${Math.floor(e/60)}:${(e%60).toFixed(1).padStart(4,"0")}`;function Hf(e){if(e<=1)return[1,1];if(e===2)return[2,1];if(e<=4)return[2,2];if(e<=6)return[3,2];if(e<=9)return[3,3];return[4,3]}class Eh{constructor(){this.views=[],this.signature=""}layout(e,t,n){let i=e.map((s)=>`${s.mode}:${s.id}`).join()+t+n;if(i===this.signature)return;this.signature=i,pn("views").replaceChildren(),this.views=e.map((s,r)=>{let a=oi(`view${e.length>1?" split":""}${s.mode==="chase"?"":" cam"}`,pn("views"));if(Object.assign(a.style,{left:`${r%t/t*100}%`,top:`${Math.floor(r/t)/n*100}%`,width:`${100/t}%`,height:`${100/n}%`}),a.style.setProperty("--w",`${1/t}vw`),a.style.setProperty("--h",`${1/n}vh`),s.mode!=="chase")return{tag:s.mode==="watch"?oi("tag",a):null};let o={box:a,note:oi("note",a),who:oi("who",a),lap:oi("lap",a),place:oi("place",a),speed:oi("speed",a),mod:oi("module",a)};o.cells=oi("cells",o.mod);for(let c=0;c<5;c++)o.cells.append(document.createElement("b"));o.slot=oi("slot",o.mod),o.mini=Object.assign(document.createElement("canvas"),{className:"mini",width:360,height:360}),a.append(o.mini);let l=document.createElement("i");return o.whoText=document.createElement("span"),o.who.append(l,o.whoText),o.swatch=l,o.lapText=document.createTextNode(""),o.lapTime=document.createElement("small"),o.lap.append(o.lapText,o.lapTime),o.placeText=document.createTextNode(""),o.placeOf=document.createElement("small"),o.place.append(o.placeText,o.placeOf),o})}update(e,t,n,i){let s=this.views[e];if(!s||!t)return;if(!s.box){if(s.tag)bi(s.tag,`Live: ${t.name}`);return}bi(s.whoText,t.name),s.swatch.style.background=t.color;let r=`${t.place}.`;if(s.placeText.data!==r)s.placeText.data=r;bi(s.placeOf,`/ ${n.karts.length}`),s.place.style.color=["#ffd166","#e6ecff","#ffb08a"][t.place-1]??"#fff";let a=t.fin===null?`Runde ${t.lap}/${n.laps}`:"ZIEL!";if(s.lapText.data!==a)s.lapText.data=a;bi(s.lapTime,zf(t.fin??n.time));let o=`${Math.round(Math.abs(t.v)*4.2)} km/h`;if(bi(s.speed,o),[...s.cells.children].forEach((l,c)=>l.classList.toggle("on",c<t.sparks||Boolean(t.item))),s.item!==t.item)s.item=t.item,s.slot.innerHTML=t.item?Of[t.item]:"",s.slot.classList.toggle("full",Boolean(t.item));if(i&&!s.note.classList.contains("show"))this.note(e,"Falsche Richtung!","#ff5c7a")}note(e,t,n="#ffd166"){let i=this.views[e]?.note;if(!i)return;i.textContent=t,i.style.color=n,i.classList.remove("show"),i.offsetWidth,i.classList.add("show"),i.onanimationend=()=>i.classList.remove("show")}center(e){let t=document.createElement("span");t.textContent=e,pn("center").replaceChildren(t),t.onanimationend=()=>t.remove()}setTrack(e){let[i,s,r,a]=[Math.min(...e.x),Math.max(...e.x),Math.min(...e.z),Math.max(...e.z)],o=308/Math.max(s-i,a-r);this.proj=(d,u)=>[180-(d-(i+s)/2)*o,180-(u-(r+a)/2)*o],this.trackMap=Object.assign(document.createElement("canvas"),{width:360,height:360});let l=this.trackMap.getContext("2d");l.beginPath(),e.x.forEach((d,u)=>l.lineTo(...this.proj(d,e.z[u]))),l.closePath(),l.lineJoin="round",l.lineWidth=17,l.strokeStyle="#0c0a1ad0",l.stroke(),l.lineWidth=8,l.strokeStyle="#ffffffcc",l.stroke();let[c,h]=this.proj(e.x[0],e.z[0]);l.fillStyle="#ff7a3d",l.fillRect(c-12,h-3,24,6)}map(e){let t=this.views.filter((i)=>i.mini);if(!t.length)return;let n=(this.mapSource??=Object.assign(document.createElement("canvas"),{width:360,height:360})).getContext("2d");n.clearRect(0,0,360,360),n.drawImage(this.trackMap,0,0);for(let i of[...e].sort((s,r)=>Number(r.bot)-Number(s.bot))){let[s,r]=this.proj(i.x,i.z);n.beginPath(),n.arc(s,r,i.bot?8:12,0,7),n.fillStyle=i.color,n.fill(),n.lineWidth=3,n.strokeStyle=i.bot?"#0c0a1a":"#fff",n.stroke()}for(let i of t){let s=i.mini.getContext("2d");s.clearRect(0,0,360,360),s.drawImage(this.mapSource,0,0)}}panels(e,t,n){let i=e.phase==="lobby",s=e.phase==="finished",r=e.karts.filter((o)=>!o.bot);pn("lobby").hidden=!i,pn("result").hidden=!s,pn("join").hidden=!i&&!s,document.body.classList.toggle("race",!i&&!s);let a=JSON.stringify([e.phase,e.track,e.bots,e.round,e.karts.map((o)=>[o.id,o.name,o.color,s&&o.points,s&&o.fin])]);if(a===this.panelSig)return;if(this.panelSig=a,i)pn("tracks").replaceChildren(...t.map((o,l)=>{let c=document.createElement("button");return c.type="button",c.textContent=o.name,c.className=l===e.track?"on":"",c.onclick=()=>n({type:"track",index:l}),c})),bi(pn("bots"),`Bots: ${bh[e.bots]}`),pn("bots").onclick=()=>n({type:"bots",level:(e.bots+1)%bh.length}),pn("players").replaceChildren(...r.map((o)=>{let l=document.createElement("li");return l.textContent=o.name,l.style.borderColor=o.color,l})),pn("start").disabled=!r.length,bi(pn("start"),r.length?"START":"QR-Code mit dem Handy scannen");if(s){let o=[...e.karts].sort((l,c)=>l.place-c.place);bi(pn("resultTitle"),`${o[0].name} gewinnt!`),bi(pn("next"),`WEITER: ${t[(e.track+1)%t.length].name}`),pn("resultRows").replaceChildren(...o.map((l)=>{let c=document.createElement("tr");c.className=l.bot?"":"me";let h=[`${l.place}.`,l.name,l.fin===null?"–":zf(l.fin),String(l.points)].map((u)=>{let g=document.createElement("td");return g.textContent=u,g}),d=document.createElement("i");return d.style.background=l.color,h[1].prepend(d),c.append(...h),c}))}}}var zi=512,Ho=32;function ny(){let e=4711,t=new Float32Array(65536).map(()=>((e=e*16807%2147483647)-1)/2147483646),n=(r,a,o,l)=>{let c=Math.floor(r),h=Math.floor(a),d=r-c,u=a-h;d=d*d*(3-2*d),u=u*u*(3-2*u);let g=(f,m)=>t[m%o*251+f%o+l&65535],p=g(c,h)+(g(c+1,h)-g(c,h))*d,_=g(c,h+1)+(g(c+1,h+1)-g(c,h+1))*d;return p+(_-p)*u},i=new Uint8Array(zi*zi*4);for(let r=0,a=0;r<zi;r++)for(let o=0;o<zi;o++,a+=4){let l=o/zi*Ho,c=r/zi*Ho,h=[1,2,4,8].map((d,u)=>n(l*d,c*d,Ho*d,u*7919));i[a]=h[0]*255,i[a+1]=(h[0]*0.5+h[1]*0.25+h[2]*0.125+h[3]*0.0625+0.03)*255,i[a+2]=(h[0]*0.5+h[1]*0.3+h[2]*0.2)*255,i[a+3]=255}let s=new qs(i,zi,zi,Vn);return s.wrapS=s.wrapT=ja,s.magFilter=xn,s.minFilter=Ni,s.generateMipmaps=!0,s.needsUpdate=!0,s}var ps={value:ny()},ko=`uniform sampler2D grain; vec3 grainAt(vec2 p){ return texture2D(grain, p / ${Ho}.).rgb; }`,Th=new WeakMap,Go=new WeakMap;function iy(e){let t=e.clearcoat>0||e.metalness>=0.6,n={color:e.color.clone().multiplyScalar(1-e.metalness*0.45),emissive:e.emissive,emissiveIntensity:e.emissiveIntensity,map:e.map,vertexColors:e.vertexColors,flatShading:e.flatShading,side:e.side,transparent:e.transparent,opacity:e.opacity,depthWrite:e.depthWrite,blending:e.blending,fog:e.fog},i=t?new bo({...n,specular:"#8a8a8a",shininess:60}):new Eo(n);if(Object.hasOwn(e,"onBeforeCompile"))i.onBeforeCompile=e.onBeforeCompile,i.defines={LITE:1};return i}function oa(e,t){e.traverse((n)=>{let i=n.material;if(!i)return;if(t&&i.isMeshStandardMaterial){let s=Th.get(i);if(!s)Th.set(i,s=iy(i)),Go.set(s,i);n.material=s}else if(!t&&Go.has(i))n.material=Go.get(i);else if(i.isShaderMaterial&&i.uniforms.grain&&Boolean(i.defines.LITE)!==t){if(t)i.defines.LITE=1;else delete i.defines.LITE;i.needsUpdate=!0}})}function Gf(e){for(let t of[e,Th.get(e),Go.get(e)])t?.map?.dispose(),t?.dispose()}var la=new P;function Dn(e,t,n,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;la.copy(t),la[i]=0,la.normalize();let c=0.5*a/(a+o),h=1-la.angleTo(e)/l;if(Math.sign(la[n])===1)return h*c;else return o/(a+o)+c+c*(1-h)}class ir extends rt{constructor(e=1,t=1,n=1,i=2,s=0.1){let r=i*2+1;s=Math.min(e/2,t/2,n/2,s);super(1,1,1,r,r,r);if(this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:i,radius:s},r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new P,l=new P,c=new P(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=h.length/6,p=new P,_=0.5/r;for(let f=0,m=0;f<h.length;f+=3,m+=2)switch(o.fromArray(h,f),l.copy(o),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),h[f+0]=c.x*Math.sign(o.x)+l.x*s,h[f+1]=c.y*Math.sign(o.y)+l.y*s,h[f+2]=c.z*Math.sign(o.z)+l.z*s,d[f+0]=l.x,d[f+1]=l.y,d[f+2]=l.z,Math.floor(f/g)){case 0:p.set(1,0,0),u[m+0]=Dn(p,l,"z","y",s,n),u[m+1]=1-Dn(p,l,"y","z",s,t);break;case 1:p.set(-1,0,0),u[m+0]=1-Dn(p,l,"z","y",s,n),u[m+1]=1-Dn(p,l,"y","z",s,t);break;case 2:p.set(0,1,0),u[m+0]=1-Dn(p,l,"x","z",s,e),u[m+1]=Dn(p,l,"z","x",s,n);break;case 3:p.set(0,-1,0),u[m+0]=1-Dn(p,l,"x","z",s,e),u[m+1]=1-Dn(p,l,"z","x",s,n);break;case 4:p.set(0,0,1),u[m+0]=1-Dn(p,l,"x","y",s,e),u[m+1]=1-Dn(p,l,"y","x",s,t);break;case 5:p.set(0,0,-1),u[m+0]=Dn(p,l,"x","y",s,e),u[m+1]=1-Dn(p,l,"y","x",s,t);break}}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.segments,e.radius)}}function zt(e,t=!1){let n=e[0].index!==null,i=new Set(Object.keys(e[0].attributes)),s=new Set(Object.keys(e[0].morphAttributes)),r={},a={},o=e[0].morphTargetsRelative,l=new ct;l.morphTargetsRelative=o;let c=0;for(let h=0;h<e.length;++h){let d=e[h],u=0,g=0;if(n!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;if(r[p]===void 0)r[p]=[];r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==e[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;if(a[p]===void 0)a[p]=[];a[p].push(d.morphAttributes[p]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(n)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(n){let h=0,d=[];for(let u=0;u<e.length;++u){let g=e[u].index;for(let p=0;p<g.count;++p)d.push(g.getX(p)+h);h+=e[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=kf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)continue;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let g=[];for(let _=0;_<a[h].length;++_)g.push(a[h][_][u]);let p=kf(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function kf(e){let t,n,i,s=-1,r=0;for(let c=0;c<e.length;++c){let h=e[c];if(t===void 0)t=h.array.constructor;if(t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0)n=h.itemSize;if(n!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0)i=h.normalized;if(i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Cn:h.gpuType;if(s===-1)s=d;if(s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*n}let a=new t(r),o=new At(a,n,i),l=0;for(let c=0;c<e.length;++c){let h=e[c];if(h.isInterleavedBufferAttribute){let d=l/n;for(let u=0,g=h.count;u<g;u++)for(let p=0;p<n;p++){let _=h.getComponent(u,p);o.setComponent(u+d,p,_)}}else a.set(h.array,l);l+=h.count*n}if(s!==void 0)o.gpuType=s;return o}var sy=new Float64Array(1),iE=new Int32Array(sy.buffer);function Vf(e,t=3.4,n=26){let i=[],s=[];for(let[a,o,l,c]of e)for(let h=0;h<n;h++){let d=h/n*Math.PI*2,u=Math.cos(d),g=Math.sin(d),p=(_)=>Math.sign(_)*Math.abs(_)**(2/t);i.push(p(u)*o,(l+c)/2+p(g)*(c-l)/2,a)}for(let a=0;a<e.length-1;a++)for(let o=0;o<n;o++){let l=a*n+o,c=a*n+(o+1)%n;s.push(l,c,l+n,c,c+n,l+n)}for(let[a,o]of[[0,!0],[e.length-1,!1]]){let[l,,c,h]=e[a],d=i.length/3;i.push(0,(c+h)/2,l);for(let u=0;u<n;u++){let g=a*n+u,p=a*n+(u+1)%n;s.push(...o?[d,p,g]:[d,g,p])}}let r=new ct;return r.setAttribute("position",new ke(i,3)),r.setIndex(s),r.computeVertexNormals(),r}var ry=Vf([[-2.2,0.72,0.42,0.8],[-2.08,0.9,0.3,0.93],[-1.4,1,0.24,0.96],[-0.6,0.93,0.2,0.84],[0.3,0.9,0.2,0.8],[1,0.97,0.21,0.83],[1.6,0.95,0.23,0.72],[2.1,0.8,0.27,0.56],[2.34,0.55,0.32,0.46]]),Wf=Vf([[-1.95,0.08,0.8,0.86],[-1.5,0.22,0.78,1.06],[-1.05,0.27,0.76,1.22],[-0.92,0.22,0.78,1.16]],2.2,14),ay=new Rt(1,18,12).scale(0.24,0.42,0.66),oy=new ht(0.4,0.4,0.3,26).rotateZ(Math.PI/2),ly=new ht(0.27,0.24,0.32,20).rotateZ(Math.PI/2),cy=new rt(0.34,0.5,0.055),hy=new ht(0.98,1.08,0.46,24,1,!0,-0.72,1.44).translate(0,0,-0.86);function Xf(e,{paint:t,DARK:n,CHROME:i,lit:s,std:r,glow:a,mesh:o,bake:l}){let c=r("#15161a",{roughness:0.9});e.add(o(ry,t),o(Wf,t,-0.42),o(Wf,t,0.42)),e.add(o(new ht(0.68,0.6,0.16,24).scale(1,1,0.92),n,0,0.8,-0.28));for(let d of[-1,1]){for(let u of[1.38,-1.4])e.add(o(ay,t,d*0.88,0.52,u));e.add(o(new rt(0.07,0.24,0.1),a("#fff3d0",2.6),d*0.68,0.5,2.18)),e.add(o(new rt(0.62,0.035,0.42),n,d*0.55,0.2,2.2)),e.add(o(new rt(0.07,0.3,0.08),a("#ff2436",2.2),d*0.74,0.66,-2.16)),e.add(o(new rt(0.05,0.3,0.3),n,d*0.6,1.02,-1.98),o(new rt(0.1,0.12,0.16),t,d*1.05,0.98,0.42)),e.add(o(new ht(0.095,0.095,0.2,14).rotateX(Math.PI/2),i,d*0.3,0.4,-2.2)),e.add(o(new rt(0.05,0.05,1.5),s,d*0.93,0.32,0))}e.add(o(new rt(1.72,0.045,0.36),n,0,1.18,-2.02),o(new rt(0.9,0.16,0.05),n,0,0.37,2.33)),e.add(o(new rt(1.2,0.2,0.08),n,0,0.42,-2.18)),l(e);let h=o(hy,new En({color:"#cfe8f2",roughness:0.05,transparent:!0,opacity:0.3,clearcoat:1,side:xt,depthWrite:!1}),0,1,0.42);return h.rotation.x=-0.42,e.add(h),[[-1,1.38],[1,1.38],[-1,-1.4],[1,-1.4]].map(([d,u])=>{let g=new Dt,p=new Dt;p.add(o(oy,c),o(ly,n));for(let _=0;_<3;_++){let f=o(cy,i);f.rotation.x=_*Math.PI/3,p.add(f)}return l(p),g.add(p),g.position.set(d*0.95,0.4,u),e.add(g),{steer:g,spin:p,front:u>0}})}var sr=5,Wo=24,ca=Xn.smoothstep,Xo=Xn.lerp,uy=(e,t)=>Math.sin(e*0.013+1.3)*Math.cos(t*0.011)*9+Math.sin(e*0.031+t*0.024)*4+Math.sin(t*0.057-e*0.043)*1.6,dy={drop:0.55,wild:(e,t,n,i)=>e+uy(n,i)*ca(t,22,90)+ca(t,60,230)*26,blend:[6,28]};function fy(e,t,n,i){let s=1/0,r=0,a=0,o=0;for(let m=0;m<e.x.length;m+=2){let S=(e.x[m]-t)**2+(e.z[m]-n)**2;if(S<s)s=S,r=m;let E=1/(S*S+1);a+=e.y[m]*E,o+=E}let l=Math.sqrt(s),c=e.h[r],h=t-e.x[r],d=n-e.z[r],u=h*Math.sin(c)+d*Math.cos(c),g=-h*Math.cos(c)+d*Math.sin(c),_=_t(e,r*e.step+Xn.clamp(u,-6,6),Xn.clamp(g,-e.edge-5,e.edge+5)).y-i.drop-ca(l,e.edge+1,e.edge+8)*0.8,f=i.wild(a/o,l,t,n);return{y:Xo(_,f,ca(l,e.edge+i.blend[0],e.edge+i.blend[1])),dist:l}}function Zt(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=new Me(t),s=e.attributes.position,r=[];for(let a=0;a<s.count;a++){let o=n?n(s.getX(a),s.getY(a),s.getZ(a)):1;r.push(i.r*o,i.g*o,i.b*o)}return e.setAttribute("color",new ke(r,3)),e}function Vo(e,t=!1){let n=[Zt(new ht(0.16,0.36,5,6).translate(0,2.5,0),"#4a3728")],i=6;for(let r=0;r<6;r++){let a=r*2.4+e,o=r?1.45:0,l=5+(r*1.7+e)%3.1,c=1.55+(r*0.77+e)%0.75,h=new ln(t?c*1.12:c,t?0:1),d=h.attributes.position;for(let u=0;u<d.count;u++){let g=d.getX(u),p=d.getY(u),_=d.getZ(u),f=1+Math.sin(g*5+e)*Math.cos(_*4+p*6)*0.17;d.setXYZ(u,g*f,p*f*0.85,_*f)}n.push(Zt(h.translate(Math.sin(a)*o,l,Math.cos(a)*o),"#ffffff",(u,g)=>0.5+0.5*ca(g,3.4,8.6)))}let s=zt(n);return s.computeVertexNormals(),s}function py(){let e=[Zt(new ht(0.14,0.34,3,6).translate(0,1.5,0),"#4b382b")];for(let n=0;n<6;n++){let i=2.35-n*0.36,s=new fn(i,2.6,9,1),r=s.attributes.position;for(let a=0;a<r.count;a++)if(r.getY(a)<0){let o=Math.atan2(r.getX(a),r.getZ(a)),l=0.86+0.2*Math.sin(o*4.5+n*2);r.setXYZ(a,r.getX(a)*l,r.getY(a)-0.3*l,r.getZ(a)*l)}e.push(Zt(s.translate(0,3+n*1.5,0),"#ffffff",(a,o,l)=>0.45+0.55*Math.min(1,Math.hypot(a,l)/i)))}let t=zt(e);return t.computeVertexNormals(),t}function my(){let e=[],t=[];for(let i=0;i<6;i++){let s=i*1.05,a=Math.sin(s*3)*0.22,o=Math.cos(s*2)*0.22,l=Math.cos(s)*0.07,c=Math.sin(s)*0.07,h=0.55+i%3*0.2;e.push(a-l,0,o-c,a+l,0,o+c,a+Math.sin(s)*0.28,h,o+Math.cos(s)*0.28),t.push(0.45,0.45,0.45,0.45,0.45,0.45,1.15,1.15,1.15)}let n=new ct;return n.setAttribute("position",new ke(e,3)),n.setAttribute("normal",new ke(e.map((i,s)=>s%3===1?1:0),3)),n.setAttribute("color",new ke(t,3)),n}function gy(){let e=[],t=(i,s,r,a,o)=>e.push(Zt(new ht(0.24,0.24,i,7).rotateZ(Math.PI/2).rotateY(o?Math.PI/2:0).translate(s,r,a),"#8a5a3a"));for(let i=0;i<7;i++){let s=0.25+i*0.45;t(7.4,0,s,2.6),t(7.4,0,s,-2.6),t(5.8,3.4,s+0.22,0,1),t(5.8,-3.4,s+0.22,0,1)}let n=new ht(3.1,3.1,6.7,3,1).rotateX(Math.PI/2).rotateY(Math.PI/2).scale(1,0.62,1).translate(0,4.15,0);e.push(Zt(n,"#7a4e34"));for(let i of[-1,1])e.push(Zt(new rt(8.6,0.22,4.5).rotateX(i*0.72).translate(0,4.75,i*1.65),"#4c5a4a"));return e.push(Zt(new rt(0.9,3,0.9).translate(2,5.9,-0.9),"#77706c")),e.push(Zt(new rt(1.3,2.3,0.2).translate(-1.4,1.2,2.85),"#3f2a1e")),zt(e)}function qo({scene:e,track:t,bounds:n,clock:i,shape:s,color:r,roughness:a=1}){let[o,l,c,h]=n,u=o-240,g=c-240,p=Math.ceil((l-o+480)/sr),_=Math.ceil((h-c+480)/sr),f=new Float32Array((p+1)*(_+1)),m=new Float32Array(f.length),S=new Float32Array(f.length*3),E=[];for(let x=0;x<=_;x++)for(let v=0;v<=p;v++){let A=x*(p+1)+v,U=u+v*sr,C=g+x*sr,O=fy(t,U,C,s);if(f[A]=O.y,m[A]=O.dist,S.set([U,O.y,C],A*3),v<p&&x<_)E.push(A,A+p+1,A+1,A+1,A+p+1,A+p+2)}let y=new ct;y.setAttribute("position",new At(S,3)),y.setIndex(E),y.computeVertexNormals();let T=new dt({color:"#ffffff",roughness:a});T.onBeforeCompile=(x)=>{Object.assign(x.uniforms,{grain:ps,time:i}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW, vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW = position; vUp = normal;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vW, vUp; uniform float time;
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      #ifdef LITE
      ${ko}
      float n2(vec2 p){ return grainAt(p).r; }
      float f2(vec2 p){ return grainAt(p).b; }
      #else
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
      float f2(vec2 p){ return n2(p) * .5 + n2(p * 2.1 + 7.) * .3 + n2(p * 4.7 + 3.) * .2; }
      #endif`).replace("#include <color_fragment>",`${r}
        diffuseColor.rgb = c;`)};for(let x=0;x<_;x+=Wo)for(let v=0;v<p;v+=Wo){let A=new ct,U=[],C=new qn,O=new P;for(let I of["position","normal"])A.setAttribute(I,y.attributes[I]);for(let I=x;I<Math.min(_,x+Wo);I++)for(let G=v;G<Math.min(p,v+Wo);G++){let W=(I*p+G)*6;for(let B=W;B<W+6;B++)U.push(E[B]),C.expandByPoint(O.fromArray(S,E[B]*3))}A.setIndex(U),A.boundingSphere=C.getBoundingSphere(new ii);let L=new nt(A,T);L.receiveShadow=!0,L.renderOrder=5,e.add(L)}return(x,v)=>{let A=(x-u)/sr,U=(v-g)/sr,C=Math.floor(A),O=Math.floor(U);if(C<0||O<0||C>=p||O>=_)return null;let L=O*(p+1)+C,I=A-C,G=U-O;return{y:Xo(Xo(f[L],f[L+1],I),Xo(f[L+p+1],f[L+p+2],I),G),dist:m[L]}}}function qf({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,bounds:a,updates:o,theme:l}){let[c,h,d,u]=a,g=qo({scene:e,track:t,bounds:a,clock:i,shape:dy,color:`
        vec2 q = vW.xz; float patch1 = f2(q * .06), fine = f2(q * 1.3);
        vec3 grass = mix(vec3(.10, .15, .035), vec3(.24, .25, .06), fine);
        vec3 litter = mix(vec3(.26, .10, .025), vec3(.50, .25, .05), f2(q * 2.3 + 5.));
        vec3 c = mix(grass, litter, smoothstep(.42, .62, patch1 + (fine - .5) * .3));
        vec2 cell = floor(q * 3.2); float leaf = step(.86, h2(cell)) * smoothstep(.42, .3, length(fract(q * 3.2) - .5)) * smoothstep(.5, .1, fwidth(q.x) * 3.);
        c = mix(c, mix(vec3(.75, .22, .03), vec3(.85, .55, .08), h2(cell + 3.)), leaf * .85);`}),p=(C)=>[c-C+n()*(h-c+C*2),d-C+n()*(u-d+C*2)],_=[],f=[];for(let C=0;C<500&&_.length<6;C++){let[O,L]=p(10),I=g(O,L);if(I.dist<t.edge+13||I.dist>t.edge+26||_.some((B)=>Math.hypot(B.x-O,B.z-L)<90))continue;let G=t.x.map((B,J)=>[(B-O)**2+(t.z[J]-L)**2,J]).sort((B,J)=>B[0]-J[0])[0][1],W=Math.atan2(t.x[G]-O,t.z[G]-L);_.push({x:O,y:I.y-0.5,z:L,r:W,s:1.15}),f.push({x:O+Math.sin(W)*3.3+Math.cos(W)*1.5,y:I.y+1.7,z:L+Math.cos(W)*3.3-Math.sin(W)*1.5,r:W})}let m=new dt({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,gy(),m,_,s),r(e,new rt(1.4,1,0.1),new Ut({color:new Me("#ffc36b").multiplyScalar(1.8)}),f,!1);let S=[],E=[],y=[],T=[],w=[],x=["#d9541e","#e8962a","#c23b1c","#e6b93a","#a9842b","#7f8a35"],v=["#2f5a38","#274c33","#3d6637"],A=(C)=>C[Math.floor(n()*C.length)];for(let C=0;C<14000&&S.length+E.length+y.length<1500;C++){let[O,L]=p(170),I=g(O,L);if(!I||I.dist<t.edge+4.5)continue;if(I.dist>48&&n()<0.86)continue;if(_.some((B)=>Math.hypot(B.x-O,B.z-L)<10))continue;let G=Math.sin(O*0.021)+Math.cos(L*0.027),W={x:O,y:I.y-0.25,z:L,r:n()*6.28};if(G+n()*1.4>0.95)S.push({...W,s:1.25+n()*1.1,c:A(v)});else(n()<0.5?E:y).push({...W,s:1.05+n()*0.9,c:A(x)})}let U=new dt({vertexColors:!0,roughness:0.9,flatShading:!0});r(e,py(),U,S,s),r(e,Vo(0.4),U,E,s,1/0,Vo(0.4,!0)),r(e,Vo(2.1),U,y,s,1/0,Vo(2.1,!0));for(let C=0;C<t.length;C+=0.55){let O=n()<0.5?-1:1,L=_t(t,C,O*(t.edge+1+n()*n()*13)),I=g(L.x,L.z);if(I.dist<t.edge+0.7)continue;if(w.push({x:L.x,y:I.y-0.05,z:L.z,r:n()*6,s:0.8+n()*1.1,c:A(["#7d8a34","#a89a3f","#5f7a35","#b9873a"])}),n()<0.035&&I.dist>t.edge+2.5)T.push({x:L.x,y:I.y,z:L.z,r:n()*6,s:0.5+n()*1.2})}r(e,my(),new dt({vertexColors:!0,roughness:1,side:xt}),w,!1,140),r(e,new In(1,0).scale(1,0.65,0.8),new dt({color:"#7d7f78",roughness:0.95,flatShading:!0}),T,s,260),wh({scene:e,track:t,rnd:n,clock:i,theme:l})}function wh({scene:e,track:t,rnd:n,clock:i,theme:s}){let r=[],a=new P(...s.sun).normalize();for(let u=20;u<t.length;u+=34){let g=n()<0.5?-1:1,p=_t(t,u+n()*20,g*(t.edge+3+n()*9));r.push({x:p.x,y:p.y,z:p.z,w:1.6+n()*2.4})}let o=new Mn(new Sn(1,30).translate(0,13,0),new mt({transparent:!0,depthWrite:!1,blending:jt,side:xt,uniforms:{time:i,c:{value:new Me(s.sunColor)}},vertexShader:"varying vec2 v; varying float d; void main(){ v = uv; vec4 m = modelViewMatrix * instanceMatrix * vec4(position, 1.); d = -m.z; gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec2 v; varying float d; uniform float time; uniform vec3 c;
      void main(){ float x = 1. - abs(v.x * 2. - 1.); gl_FragColor = vec4(c * x * x * smoothstep(0., .3, v.y) * smoothstep(1., .55, v.y) * .16 * (.8 + .2 * sin(time * .7 + v.x * 9.)) * smoothstep(4., 22., d) * smoothstep(150., 60., d), 1.); }`}),r.length),l=new Pt,c=new P(0,1,0),h=new on().setFromUnitVectors(c,new P(a.x,Math.max(0.9,a.y),a.z).normalize()),d=new on().setFromAxisAngle(c,Math.atan2(a.x,a.z)+Math.PI/2);r.forEach((u,g)=>{l.position.set(u.x,u.y-1,u.z),l.quaternion.copy(h).multiply(d),l.scale.set(u.w,1,1),l.updateMatrix(),o.setMatrixAt(g,l.matrix)}),e.add(o)}function rr(e,{count:t,colors:n,size:i,fall:s,sway:r,round:a=!1}){let o=new Float32Array(t*3),l=new Float32Array(t*3),c=new Me;for(let u=0;u<t;u++)o.set([Math.random()*70,Math.random()*30,Math.random()*70],u*3),c.set(n[u%n.length]),l.set([c.r,c.g,c.b],u*3);let h=new ct;h.setAttribute("position",new At(o,3)),h.setAttribute("aColor",new At(l,3));let d=new Ys(h,new mt({transparent:!0,depthWrite:!1,uniforms:{time:e,scale:{value:600},size:{value:i},fall:{value:s},sway:{value:r}},vertexShader:`attribute vec3 aColor; varying vec3 vC; varying float vA, vR; uniform float time, scale, size, fall, sway;
      void main(){ vec3 b = vec3(70., 30., 70.), q = position; float k = position.x * 7. + position.z; q.y -= time * fall * (.7 + .3 * sin(k)); q.xz += sway * vec2(sin(time * .9 + k), cos(time * .7 + k * 1.3));
        q = mod(q - cameraPosition + b * .5, b) - b * .5 + cameraPosition; vec4 m = viewMatrix * vec4(q, 1.); vC = aColor; vR = time * 2.5 + k; vA = smoothstep(35., 22., -m.z) * smoothstep(1.5, 4., -m.z);
        gl_Position = projectionMatrix * m; gl_PointSize = size * scale / max(-m.z, 1.); }`,fragmentShader:a?"varying vec3 vC; varying float vA; void main(){ float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard; gl_FragColor = vec4(vC, vA * (.25 + .75 * smoothstep(.55, .95, r) + smoothstep(.3, .0, length(gl_PointCoord - vec2(.35)))));  }":"varying vec3 vC; varying float vA, vR; void main(){ vec2 p = gl_PointCoord - .5; p = mat2(cos(vR), -sin(vR), sin(vR), cos(vR)) * p; p.y *= 1.4 + sin(vR * 1.3) * .7; if (length(p) > .42) discard; gl_FragColor = vec4(vC, vA); }"}));return d.frustumCulled=!1,d}var Zo=Xn.smoothstep,ms=Math.PI*2,Yo=(e={})=>new dt({vertexColors:!0,roughness:0.9,flatShading:!0,...e}),Ah=([e,t,n,i],s,r)=>[e-r+s()*(t-e+r*2),n-r+s()*(i-n+r*2)];function $o(e,t,n=1){let i=e.attributes.position;for(let s=0;s<i.count;s++){let r=i.getX(s),a=i.getY(s),o=i.getZ(s),l=Math.sin(r*2.3+n)*Math.cos(o*2.7+a*1.9)+Math.sin(a*3.1+r*1.3+n*2)*0.6;i.setXYZ(s,r*(1+l*t),a,o*(1+l*t))}return e}var xy=(e)=>{let t=Math.floor(e/9),n=e/9-t;return(t+Zo(n,0.45,0.95))*9},_y={drop:0.5,blend:[5,22],wild:(e,t,n,i)=>e+xy(Zo(t+Math.sin(n*0.05)*9+Math.cos(i*0.043)*9,24,105)*58)+Math.sin(n*0.09)*Math.cos(i*0.08)*1.2};function vy(){let e=(n,i,s,r,a)=>Zt(new Mi(n,i,3,9).translate(s,r,a),"#4f7a3d",(o,l,c)=>0.75+0.35*Math.abs(Math.sin(Math.atan2(o-s,c-a)*4.5))),t=(n,i,s)=>[Zt(new Mi(0.27,0.9,3,8).rotateZ(Math.PI/2).translate(n*0.75,i,0),"#456c36"),e(0.28,s,n*1.3,i+s/2,0)];return zt([e(0.45,4.6,0,2.5,0),...t(1,2.2,1.7),...t(-1,2.9,1.2)])}function yy(e){let t=[],n=0;for(let i=0;i<6;i++){let s=i===5?1.5:1.35-i*0.13+(i*7+e)%3*0.16,r=1.1+(i*5+e)%4*0.35;t.push(Zt($o(new ht(s*0.9,s,r,9,1).toNonIndexed(),0.1,e+i).translate(0,n+r/2,0),["#a5482a","#c9703f","#8c3420"][i%3])),n+=r}return zt(t)}function My(){let e=[],t=0;for(let[n,i,s]of[[1.25,0.28,"#b5623a"],[1.02,0.16,"#8f3a22"],[0.96,0.2,"#c27a4b"],[0.9,0.13,"#9b4326"],[0.86,0.22,"#c9824f"]])e.push(Zt($o(new ht(n*0.94,n,i,20,1).toNonIndexed(),0.09,t*9),s).translate(0,t+i/2,0)),t+=i;return zt(e)}function Jf({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o}){let l=qo({scene:e,track:t,bounds:o,clock:i,shape:_y,color:`
        vec2 q = vW.xz; float fine = f2(q * 1.1), wide = f2(q * .05); float flatness = smoothstep(.72, .93, normalize(vUp).y);
        float b = fract(vW.y * .16 + wide * .5), t = fract(vW.y * .055 + wide * .3);
        vec3 rock = mix(vec3(.50, .16, .06), vec3(.72, .34, .15), smoothstep(.15, .5, b)); rock = mix(rock, vec3(.34, .09, .05), smoothstep(.7, .8, b)); rock = mix(rock, vec3(.80, .54, .33), smoothstep(.8, .9, t) * .7);
        rock *= .7 + .5 * f2(vec2(q.x + q.y, vW.y * .7) * .8);
        vec3 sand = mix(vec3(.62, .30, .13), vec3(.80, .48, .24), wide * .7 + fine * .4); sand *= .92 + .08 * sin(q.x * 1.7 + q.y * .9 + fine * 5.);
        vec3 c = mix(rock, sand, flatness);`}),c=Yo(),h=[];for(let y=0;y<400&&h.length<26;y++){let[T,w]=Ah(o,n,225),x=a(t,T,w),v=14+n()*26;if(x.dist<v*1.4+40||h.some((A)=>Math.hypot(A.x-T,A.z-w)<(A.s[0]+v)*1.2))continue;h.push({x:T,y:(l(T,w)?.y??x.y+40)-8,z:w,r:n()*ms,s:[v,34+n()*44,v*(0.7+n()*0.5)]})}r(e,My(),c,h,s);let d=$o(new bn(t.edge+7,4.2,9,26,Math.PI).toNonIndexed(),0.06,3).scale(1,0.95,1.5);Zt(d,"#ffffff");let u=[],g=new Me,p=d.attributes.position;for(let y=0;y<p.count;y+=3){g.set(["#a5482a","#c9703f","#8c3420","#d18a55"][Math.floor((p.getY(y)+40)/2.2)%4]);for(let T=0;T<3;T++)u.push(g.r,g.g,g.b)}d.setAttribute("color",new ke(u,3)),d.computeVertexNormals(),r(e,d,c,[0.13,0.5,0.78].map((y)=>{let T=_t(t,y*t.length);return{x:T.x,y:T.y-3,z:T.z,r:T.h}}),s);let _=[],f=[[],[]],m=[],S=[];for(let y=6;y<t.length;y+=2.2){let T=n()<0.5?-1:1,w=_t(t,y,T*(t.edge+3.5+n()*n()*34)),x=l(w.x,w.z);if(!x||x.dist<t.edge+3)continue;let v={x:w.x,y:x.y-0.2,z:w.z,r:n()*ms},A=n();if(Math.abs((l(w.x+3,w.z+3)?.y??x.y)-x.y)>2.4)continue;if(A<0.2)_.push({...v,s:0.8+n()*0.8});else if(A<0.29&&x.dist>t.edge+9)f[m.length%2].push({...v,y:v.y-0.6,s:1.1+n()*1.5});else if(A<0.5)m.push({...v,s:0.5+n()*1.6,c:n()<0.5?"#a9593a":"#c47d52"});else S.push({...v,s:0.6+n()*0.9,c:["#9a8a4a","#7f7f45","#b59a58"][Math.floor(n()*3)]})}r(e,vy(),Yo({flatShading:!1}),_,s),f.forEach((y,T)=>r(e,yy(T*2+1),c,y,s)),r(e,new In(1,0).scale(1.1,0.75,0.9),new dt({roughness:0.95,flatShading:!0}),m,s,300);let E=zt(Array.from({length:9},(y,T)=>new fn(0.07,1.3,3).translate(0,0.6,0).rotateZ(0.35+T%3*0.3).rotateY(T*0.7)));r(e,E,new dt({roughness:1}),S,!1,200)}var Sy={drop:7,blend:[8,34],wild:(e,t,n,i)=>e-9+Math.sin(n*0.03)*Math.cos(i*0.026)*5+Zo(t,45,200)*30};function Yf(e){let t=[],n=(i,s,r,a,o,l,c,h)=>{let d=new P(a,1,o).normalize(),u=new P(i,s,r).addScaledVector(d,l),g=new ht(c*0.7,c,l,6).translate(0,l/2,0).applyQuaternion(new on().setFromUnitVectors(new P(0,1,0),d)).translate(i,s,r);if(t.push(Zt(g,"#ffffff",(p,_)=>0.55+_*0.13)),h)for(let p=0;p<3;p++){let _=p*2.1+e+h;n(u.x,u.y,u.z,a+Math.sin(_)*0.75,o+Math.cos(_)*0.75,l*0.72,c*0.68,h-1)}};return n(0,0,0,0.1,0,1.3,0.3,2),zt(t)}var by=()=>zt([[0,0,2.6,0.5],[0.8,0.3,1.8,0.4],[-0.6,0.6,2.1,0.42],[0.1,-0.8,1.4,0.36]].map(([e,t,n,i])=>Zt(new ht(i*1.25,i*0.75,n,9,1,!0).translate(e,n/2,t),"#ffffff",(s,r)=>0.45+r/n*0.7))),Zf=(e=4)=>{let t=new ln(1,e).scale(1,0.7,1);return Zt(t,"#ffffff",(n,i,s)=>0.62+0.4*Math.abs(Math.sin(n*9+Math.sin(s*8)*1.6+i*5)))};function $f(e){let t=new Rt(1,40,8,0,Math.PI,0,Math.PI/2),n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getX(i),r=n.getY(i),a=n.getZ(i),o=Math.hypot(s,a),l=1+Math.cos(Math.atan2(s,a)*11)*0.07*o;n.setXYZ(i,s*l*1.15,r*0.42,a*l)}return t.computeVertexNormals(),e>0?t.rotateX(-e):t.scale(1,-1,1)}function Kf(e){let{scene:t,track:n,rnd:i,clock:s,shadows:r,scatter:a,bounds:o,updates:l}=e,c=qo({scene:t,track:n,bounds:o,clock:s,shape:Sy,color:`
        vec2 q = vW.xz; float fine = f2(q * .8), wide = f2(q * .045);
        vec3 c = mix(vec3(.30, .30, .22), vec3(.50, .46, .32), wide); c *= .86 + .14 * sin(q.x * 1.9 + q.y * 1.1 + fine * 6.);
        c = mix(c, vec3(.07, .20, .17), smoothstep(.55, .75, f2(q * .09 + 9.)) * .75);
        vec2 w = q * .22; float k = abs(sin(w.x * 1.3 + n2(w + time * .35) * 4.) + sin(w.y * 1.5 + n2(w * 1.3 - time * .3) * 4.));
        c += vec3(.22, .50, .44) * pow(1. - clamp(k * .9, 0., 1.), 4.) * .8;`}),h=["#ff7a6b","#ff9ec7","#ffc24d","#b48cff","#5fe0c0","#ff5f8f"],d=()=>h[Math.floor(i()*h.length)],u=[[],[],[],[]],g=[],p=[];for(let z=0;z<9000&&u.flat().length<900;z++){let[ee,ae]=Ah(o,i,60),Z=c(ee,ae);if(!Z||Z.dist<3||Z.dist>55&&i()<0.8)continue;if(Math.sin(ee*0.055)+Math.cos(ae*0.049)+i()*1.3<0.7)continue;let se=(0.8+i()*1.3)*(Z.dist>n.edge+4?1.7:0.8),be={x:ee,y:Z.y-0.2,z:ae,r:i()*ms,c:d()},De=Math.floor(i()*5);if(De<4)u[De].push({...be,s:se});else p.push({...be,s:se*1.3,c:"#4d7476"})}let _=Yo({roughness:0.65,side:xt,flatShading:!1});[Yf(0.3),Yf(1.7),by(),Zf()].forEach((z,ee)=>a(t,z,_,u[ee],r,1/0,ee===3?Zf(1):null)),a(t,new In(1.3,1),new dt({roughness:1,flatShading:!0}),p,r);for(let z=0;z<n.length;z+=1.5){let ee=i()<0.5?-1:1,ae=_t(n,z,ee*(n.edge+5+i()*26)),Z=c(ae.x,ae.z);if(!Z||Z.dist<n.edge+4||Math.sin(z*0.045)<-0.1)continue;g.push({x:ae.x,y:Z.y-0.3,z:ae.z,r:i()*ms,s:[1+i()*0.8,9+i()*15,1],c:i()<0.5?"#3f8f4a":"#6d9a3a"})}let f=zt([0,1.1,2.2].map((z)=>new Sn(0.75,1,1,10).translate(0,0.5,0.25).rotateY(z))),m=f.attributes.position;for(let z=0;z<m.count;z++){let ee=m.getY(z),ae=Math.sin(Math.min(1,ee*1.15+0.1)*Math.PI)*0.8+0.2;m.setX(z,m.getX(z)*ae),m.setZ(z,m.getZ(z)*ae)}let S=new dt({roughness:0.7,side:xt});S.onBeforeCompile=(z)=>{z.uniforms.time=s,z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
uniform float time;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      float ph = instanceMatrix[3].x * .3 + instanceMatrix[3].z * .2; transformed.x += sin(time * 1.1 + ph + position.y * 3.5) * position.y * 1.1; transformed.z += cos(time * .8 + ph + position.y * 2.5) * position.y * .8;`)},a(t,f,S,g,!1);let E=$f(0),y=$f(0.75),T=new En({color:"#f7c9d6",roughness:0.35,clearcoat:0.6,side:xt}),w=[0.03,0.19,0.4,0.58,0.7,0.88].map((z,ee)=>{let ae=ee%2?-1:1,Z=_t(n,z*n.length,ae*(n.edge+8));return{x:Z.x,y:Z.y-1.4,z:Z.z,r:Z.h+ae*Math.PI/2,s:4.6}});a(t,E,T,w,r),a(t,y,T,w,r),a(t,new Rt(0.3,20,14),new Ut({color:new Me("#fff3df").multiplyScalar(1.5)}),w.map((z)=>({...z,x:z.x+Math.sin(z.r)*2.2,y:z.y+0.9,z:z.z+Math.cos(z.r)*2.2})),!1),a(t,$o(new ht(1,1.5,12,9,4),0.12),new dt({color:"#4d7476",roughness:1,flatShading:!0}),w.map((z)=>({...z,x:z.x+Math.sin(z.r)*1.5,z:z.z+Math.cos(z.r)*1.5,y:z.y-7.7,s:[3,1,3]})),r);let x=new Rt(0.5,10,7).scale(0.34,0.62,1.25),v=new fn(0.42,0.7,4).scale(0.3,1,1).rotateX(Math.PI/2).translate(0,0,-0.85),A=zt([x,v]),U=9,C=16,O=new Mn(A,new dt({roughness:0.35,metalness:0.25}),U*C),L=Array.from({length:U},(z,ee)=>({p:_t(n,(ee+0.5)/U*n.length,(ee%2?1:-1)*16),r:15+i()*12,v:(0.22+i()*0.12)*(ee%2?1:-1),y:7+i()*6,c:["#ffb12e","#ff6b5b","#f4f7ff","#ffe14d"][ee%4]})),I=Array.from({length:C},()=>[i()*0.42,(i()-0.5)*3.5,(i()-0.5)*6,i()*6]);L.forEach((z,ee)=>I.forEach((ae,Z)=>O.setColorAt(ee*C+Z,new Me(z.c)))),O.frustumCulled=!1;let G=new Ut({color:new Me("#ff9ee6").multiplyScalar(0.8),transparent:!0,opacity:0.5,depthWrite:!1,side:xt}),W=zt([new Rt(1,14,7,0,ms,0,Math.PI/2),...Array.from({length:6},(z,ee)=>new ht(0.05,0.02,2.6,4,1).translate(Math.sin(ee*1.05)*0.55,-1.2,Math.cos(ee*1.05)*0.55))].map((z)=>z.toNonIndexed())),B=Array.from({length:34},(z,ee)=>{let ae=_t(n,ee/34*n.length+i()*20,(i()<0.5?-1:1)*(n.edge+5+i()*20));return{x:ae.x,y:ae.y+4+i()*11,z:ae.z,s:0.9+i()*1.3,o:i()*ms}}),J=new Mn(W,G,B.length);J.frustumCulled=!1,t.add(O,J);let q=new Pt;l.push((z)=>{L.forEach((ee,ae)=>I.forEach(([Z,se,be,De],ze)=>{let H=(z*Math.abs(ee.v)-Z)*Math.sign(ee.v)+ae,Se=ee.r+be;q.position.set(ee.p.x+Math.cos(H)*Se,ee.p.y+ee.y+se+Math.sin(z*1.3+De)*0.4,ee.p.z+Math.sin(H)*Se),q.rotation.set(0,Math.atan2(-Math.sin(H)*ee.v,Math.cos(H)*ee.v)+Math.sin(z*9+De)*0.16,0),q.scale.setScalar(1.15),q.updateMatrix(),O.setMatrixAt(ae*C+ze,q.matrix)})),B.forEach((ee,ae)=>{let Z=Math.sin(z*1.6+ee.o);q.position.set(ee.x,ee.y+Math.sin(z*0.4+ee.o)*1.6,ee.z),q.rotation.set(0,ee.o,0),q.scale.set(ee.s*(1+Z*0.13),ee.s*(1-Z*0.16),ee.s*(1+Z*0.13)),q.updateMatrix(),J.setMatrixAt(ae,q.matrix)}),O.instanceMatrix.needsUpdate=J.instanceMatrix.needsUpdate=!0}),wh(e)}function Qf({scene:e,track:t,rnd:n,clock:i,shadows:s,scatter:r,nearest:a,bounds:o,updates:l,theme:c}){let h=c.seaY,d=[],u=[],g=(L,I,G,W,B)=>{for(let J=0;J<W;J++){let q=J*2.4,z=Math.sqrt(J/W)*B,ee=L+Math.cos(q)*z,ae=I+Math.sin(q)*z,Z=a(t,ee,ae),se=1.5+n()*1.1,be=G-z*0.9-n()*5;if(Z.dist<t.edge+se+2.5)be=Math.min(be,Z.y-4-n()*3);if(be<h+1)continue;let De=0.75+n()*0.5;if(d.push({x:ee,y:h-1,z:ae,r:0.3,s:[se,be-h+1,se],c:new Me("#5a5054").multiplyScalar(De)}),n()<0.06)u.push({x:ee,y:be+0.03,z:ae,r:0.3,s:[se*0.8,0.12,se*0.8]})}};for(let L=0;L<t.length;L+=26){let I=_t(t,L);if(!t.gaps.some(([G,W])=>L>G-8&&L<W+8))g(I.x,I.z,I.y-3,13,6)}for(let L=12;L<t.length;L+=21){let I=n()<0.5?-1:1,G=t.edge+13+n()*20,W=_t(t,L,I*G);if(a(t,W.x,W.z).dist>t.edge+9)g(W.x,W.z,W.y+5+n()*17,30,10)}for(let L=0;L<200&&d.length<2300;L++){let[I,G]=Ah(o,n,150);if(a(t,I,G).dist>50)g(I,G,4+n()*46,34,12)}let p=Zt(new ht(1,1.04,1,6).translate(0,0.5,0),"#ffffff",(L,I)=>0.45+0.65*I);r(e,p,Yo({roughness:0.75,metalness:0.15}),d,s),r(e,new ht(1,1,1,6),new Ut({color:new Me("#ff6a1c").multiplyScalar(1.7)}),u,!1);let _=10,f=o[3]+250,m=210,S=new ht(34,235,m,72,26,!0),E=S.attributes.position;for(let L=0;L<E.count;L++){let I=E.getX(L),G=E.getY(L),W=E.getZ(L),B=Math.atan2(I,W),J=G/m+0.5,q=(1-0.32*Math.sin(J*Math.PI))*(1+Math.sin(B*13+J*3)*0.035+Math.sin(B*5+1)*0.06);E.setXYZ(L,I*q,G+Math.sin(B*7)*5*J,W*q)}S.computeVertexNormals();let y=new mt({fog:!1,side:xt,uniforms:{time:i,fogC:{value:new Me(c.fog)}},vertexShader:"varying vec2 v; varying vec3 n; void main(){ v = uv; n = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 v; varying vec3 n; uniform float time; uniform vec3 fogC;
      float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float ns(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
      void main(){ float x = v.x * 26. + (ns(v * vec2(18., 9.)) - .5) * 2.4 * (1.2 - v.y); float lane = step(.6, h(vec2(floor(x), 4.)));
        float w = (.10 + .16 * v.y) * lane; float s = smoothstep(w, w * .25, abs(fract(x) - .5)) * smoothstep(h(vec2(floor(x), 9.)) * .55, h(vec2(floor(x), 9.)) * .55 + .12, v.y);
        float flow = .65 + .5 * ns(vec2(x * 3., v.y * 26. + time * 1.1));
        vec3 c = mix(vec3(.09, .05, .055), vec3(.19, .10, .09), ns(v * vec2(70., 30.))) * (.6 + .5 * max(dot(normalize(n), normalize(vec3(-.5, .5, -.7))), 0.));
        c = mix(fogC * .75, c, .35 + .55 * v.y); c += vec3(1.25, .26, .03) * s * flow + vec3(1.1, .22, .03) * smoothstep(.93, 1., v.y) * .9; gl_FragColor = vec4(c, 1.); }`}),T=new nt(S,y);T.position.set(_,h+m/2-12,f),e.add(T);let w=70,x=new Mn(new ln(2.2,0),new Ut({color:new Me("#ff7a20").multiplyScalar(2.2)}),w),v=Array.from({length:w},()=>({a:n()*ms,v:5+n()*17,up:46+n()*34,o:n()*9,s:0.5+n()})),A=26,U=new Mn(new ln(1,2),new dt({color:"#4a3436",roughness:1,flatShading:!0,emissive:"#7a2208",emissiveIntensity:0.35,fog:!1}),A);x.frustumCulled=U.frustumCulled=!1,e.add(x,U);let C=new Pt,O=h+m-16;l.push((L)=>{v.forEach((I,G)=>{let W=(L+I.o)%9/1.1;C.position.set(_+Math.cos(I.a)*I.v*W,O+I.up*W-9*W*W,f+Math.sin(I.a)*I.v*W),C.rotation.set(W,W*2,0),C.scale.setScalar(W<8.2&&C.position.y>h?I.s:0.001),C.updateMatrix(),x.setMatrixAt(G,C.matrix)});for(let I=0;I<A;I++){let G=(I/A+L*0.012)%1,W=20+G*62;C.position.set(_+G*G*150+Math.sin(I*2.4)*W*0.45,O+8+G*190,f+Math.cos(I*2.4)*W*0.45),C.rotation.set(I,I*2+L*0.05,0),C.scale.setScalar(W*Math.min(1,G*8)*(1-Zo(G,0.82,1))),C.updateMatrix(),U.setMatrixAt(I,C.matrix)}x.instanceMatrix.needsUpdate=U.instanceMatrix.needsUpdate=!0})}function Jo(e,t,n){let i=1/0,s=0;for(let r=0;r<e.x.length;r+=2){let a=(e.x[r]-t)**2+(e.z[r]-n)**2;if(a<i)i=a,s=e.y[r]}return{dist:Math.sqrt(i),y:s}}var ha={value:5};function Ey(e){let t=e;return()=>((t=t*16807%2147483647)-1)/2147483646}var el=`
  float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  #ifdef LITE
  ${ko}
  float noise(vec2 p){ return grainAt(p).r; }
  float fbm(vec2 p){ return grainAt(p).g; }
  #else
  float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
  uniform int octaves; // weniger Stufen = schneller; was fehlt, ersetzt der Mittelwert
  float fbm(vec2 p){ float a = .5, s = 0.; for(int i=0;i<5;i++){ if (i >= octaves) break; s += a*noise(p); p = p*2.03 + 17.; a *= .5; } return s + a - .03125; }
  #endif
`,Ty={daemmerung:{top:"#28245e",mid:"#a8486f",low:"#ff9d5c",fog:"#d67f78",fogDensity:0.0021,sun:[-0.55,0.2,0.8],sunColor:"#ffd9a0",sunPower:3.2,ambient:["#b79cf0","#6b3a4c",1.5],stars:0.35,aurora:0,clouds:1,sea:0,seaA:"#7a3f72",seaB:"#ffb98a",road:"#3a3150",roadAlt:"#463a60",neonL:"#ff7a3d",neonR:"#ffd166",rail:"#ff9d5c",slab:"#2a2138",bloom:0.42,exposure:1},neon:{top:"#04030d",mid:"#1c0f45",low:"#7a1f7e",fog:"#2a1350",fogDensity:0.003,sun:[0.4,0.55,-0.6],sunColor:"#9db4ff",sunPower:1.5,ambient:["#5a4bd0","#1a0f30",1.7],stars:0.8,aurora:0,clouds:0.35,sea:1,seaA:"#070a1e",seaB:"#c026d3",road:"#141627",roadAlt:"#1b1e36",neonL:"#22d3ee",neonR:"#f0359c",rail:"#22d3ee",slab:"#10111f",bloom:0.6,exposure:1.05},polar:{top:"#030f24",mid:"#0f3350",low:"#5fa5b5",fog:"#6fa9bb",fogDensity:0.0023,sun:[0.65,0.35,0.5],sunColor:"#e3f1ff",sunPower:2.3,ambient:["#a5dcff","#41607c",1.5],stars:1,aurora:1,clouds:0.3,sea:2,seaA:"#0a3148",seaB:"#cfeef5",road:"#33506b",roadAlt:"#3d5e7c",neonL:"#5eead4",neonR:"#a78bfa",rail:"#5eead4",slab:"#25394f",bloom:0.42,exposure:1},wald:{country:!0,leaves:!0,dust:["#a8400f","#a86a10"],top:"#4f86bd",mid:"#b9cdc9",low:"#ffdf9e",fog:"#dcc592",fogDensity:0.0042,sun:[-0.6,0.34,0.62],sunColor:"#ffdca0",sunPower:4,ambient:["#cfdcf0","#6b5a30",1.35],stars:0,aurora:0,clouds:0.8,sea:null,seaA:"#000",seaB:"#000",road:"#45474a",roadAlt:"#4b4c4e",neonL:"#e9e6da",neonR:"#e9e6da",rail:"#b9bfc4",slab:"#5b5348",bloom:0.26,exposure:0.95},schlucht:{country:!0,dust:["#c98a55","#a5623a"],top:"#2f7fb8",mid:"#8fc3cf",low:"#ffd9a8",fog:"#e8b98c",fogDensity:0.0029,sun:[0.62,0.42,0.5],sunColor:"#ffe0b0",sunPower:4.4,ambient:["#bcd9f0","#9a5230",1.35],stars:0,aurora:0,clouds:0.35,sea:null,seaA:"#000",seaB:"#000",road:"#54474a",roadAlt:"#5a4c4d",neonL:"#f3e6cf",neonR:"#f3e6cf",rail:"#a87b5e",slab:"#7b4630",bloom:0.22,exposure:0.92},riff:{top:"#8fe8ee",mid:"#1f8fae",low:"#0a4a6e",fog:"#0e5c7c",fogDensity:0.0062,sun:[0.25,0.9,0.35],sunColor:"#d9fff2",sunPower:1.9,ambient:["#7fd6e6","#1d5a63",1.25],stars:0,aurora:0,clouds:0,sea:null,seaA:"#000",seaB:"#000",road:"#1d4a5c",roadAlt:"#245a6b",neonL:"#6ff7dc",neonR:"#ff9ec7",rail:"#6ff7dc",slab:"#173a49",bloom:0.5,exposure:1},krater:{top:"#0c0709",mid:"#2f1216",low:"#a5330f",fog:"#4a1a14",fogDensity:0.0032,sun:[0.6,0.45,-0.6],sunColor:"#ffb27a",sunPower:2.4,ambient:["#8a5a5e","#c2410c",1.5],stars:0.25,aurora:0,clouds:0.7,sea:3,seaY:-11,seaA:"#1a0b09",seaB:"#ff5a12",road:"#2b2629",roadAlt:"#343034",neonL:"#ffb020",neonR:"#ff4a1c",rail:"#ff7a1c",slab:"#1d191b",bloom:0.55,exposure:1.05}},Ht=(e)=>new Me(e),jo=(e,t=2)=>new Ut({color:Ht(e).multiplyScalar(t)});function wy(e){let t=new mt({side:an,depthWrite:!1,fog:!1,uniforms:{octaves:ha,grain:ps,time:{value:0},top:{value:Ht(e.top)},mid:{value:Ht(e.mid)},low:{value:Ht(e.low)},sun:{value:new P(...e.sun).normalize()},sunColor:{value:Ht(e.sunColor)},stars:{value:e.stars},aurora:{value:e.aurora},clouds:{value:e.clouds}},vertexShader:"varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position.z = gl_Position.w * .999999; }",fragmentShader:el+`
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
      }`}),n=new nt(new Rt(1000,48,24),t);return n.frustumCulled=!1,n.renderOrder=10,n}function Ay(e,t,n){let i=new mt({fog:!1,uniforms:{octaves:ha,grain:ps,time:{value:0},a:{value:Ht(e.seaA)},b:{value:Ht(e.seaB)},fogC:{value:Ht(e.fog)},dens:{value:e.fogDensity},sun:{value:new P(...e.sun).normalize()},sunColor:{value:Ht(e.sunColor)}},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`#define MODE ${e.sea??0}
`+el+`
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
      }`}),s=new nt(new as(1500,48),i);return s.rotation.x=-Math.PI/2,s.renderOrder=5,s.position.set(t,e.seaY??-36,n),s}function ar(e,t,{skip:n=()=>!1,from:i=0,to:s=e.length,sub:r=2}={}){let a=[],o=[],l=[],c=e.step/r,h=Math.max(1,Math.round((s-i)/c)),d=(s-i)/h;for(let g=0;g<h;g++){let p=i+g*d,_=p+d;if(n((p+_)/2))continue;for(let f=0;f<t.length-1;f++){let m=a.length/3;for(let[S,E]of[[p,t[f]],[p,t[f+1]],[_,t[f]],[_,t[f+1]]]){let y=_t(e,S,E[0]);a.push(y.x,y.y+E[1],y.z),o.push(E[0],S)}l.push(m,m+1,m+2,m+1,m+3,m+2)}}let u=new ct;return u.setAttribute("position",new ke(a,3)),u.setAttribute("aTrack",new ke(o,2)),u.setIndex(l),u.computeVertexNormals(),u}function Ry(e,t,n,i){let s=new dt({color:"#ffffff",roughness:0.55,metalness:0.25});return s.onBeforeCompile=(r)=>{Object.assign(r.uniforms,{octaves:ha,grain:ps,time:n,cA:{value:Ht(e.road)},cB:{value:Ht(e.roadAlt)},nL:{value:Ht(e.neonL)},nR:{value:Ht(e.neonR)},hw:{value:t.halfWidth},edge:{value:t.edge}}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aTrack; varying vec2 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT = aTrack;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        #define COUNTRY ${i}
        #define LEAVES ${e.leaves?"1.":"0."}
        varying vec2 vT; uniform float time, hw, edge; uniform vec3 cA, cB, nL, nR; vec3 roadGlow; float wear; ${el}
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
totalEmissiveRadiance += roadGlow;`)},s}function Cy(e,t){return new mt({transparent:!0,depthWrite:!1,side:xt,blending:jt,uniforms:{time:t,c:{value:Ht(e)}},vertexShader:`attribute vec2 aTrack; varying vec2 vT; varying float vUp; varying float vZ;
      void main(){ vT = aTrack; vUp = float(gl_VertexID % 2); vec4 m = modelViewMatrix * vec4(position, 1.); vZ = -m.z; gl_Position = projectionMatrix * m; }`,fragmentShader:`varying vec2 vT; varying float vUp, vZ; uniform float time; uniform vec3 c;
      void main(){ float l = smoothstep(.42, .5, abs(fract(vT.y / 2.2 + vUp * .5 - time * .8) - .5)) * smoothstep(120., 20., vZ);
        gl_FragColor = vec4(c * (.10 + l * .4), 1.) * exp(-vZ * .006); }`})}function Iy(e,t){return new mt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{time:t,c:{value:Ht(e)}},vertexShader:"attribute vec2 aTrack; attribute float aSide; varying vec2 vT; varying float vS; void main(){ vT = aTrack; vS = aSide; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec2 vT; varying float vS; uniform float time; uniform vec3 c;
      void main(){ float a = abs(vS); float f = fract(vT.y / 1.7 + a * .8 - time * 2.6);
        float ch = smoothstep(.0, .08, f) * smoothstep(.55, .47, f); float rim = smoothstep(.93, .96, a);
        gl_FragColor = vec4(c * (.35 + ch * 2.4 + rim * 2.), .5 + .5 * max(ch, rim)); }`})}function Ko(e,t,n){return Math.sin(e*1.7+t*2.3)*0.5+Math.sin(t*3.1+n*1.9)*0.3+Math.sin(n*4.3+e*3.7)*0.2}function jf(e,t,n,i,s){let r=new ln(1,t),a=r.attributes.position,o=[],[l,c,h]=[Ht(n),Ht(i),Ht(s)];for(let g=0;g<a.count;g++){let p=a.getX(g),_=a.getY(g),f=a.getZ(g),m=1+Ko(p*2+e,_*2,f*2+e)*0.22;if(p*=m,f*=m,_>0)_=Math.min(_*0.35,0.05)+Ko(p*3,e,f*3)*0.02;else{let S=1-0.55*Math.pow(-_,1.3);p*=S,f*=S,_=_*1.5+Ko(p*6,_*5+e,f*6)*0.16}a.setXYZ(g,p,_,f)}if(r.index)r=r.toNonIndexed();r.computeVertexNormals();let d=r.attributes.position,u=r.attributes.normal;for(let g=0;g<d.count;g+=3){let p=(d.getY(g)+d.getY(g+1)+d.getY(g+2))/3,f=p>-0.06&&u.getY(g)>0.3?l.clone().multiplyScalar(0.85+Math.abs(Ko(d.getX(g)*5,1,d.getZ(g)*5))*0.4):c.clone().lerp(h,(Math.sin(p*16+e)+1)/2);for(let m=0;m<3;m++)o.push(f.r,f.g,f.b)}return r.setAttribute("color",new ke(o,3)),r}function Qo(e,t,n){if(e.index)e=e.toNonIndexed();e.deleteAttribute("uv");let i=Ht(t),s=[];for(let r=0;r<e.attributes.position.count;r++){let a=n?n(e.attributes.position.getY(r)):1;s.push(i.r*a,i.g*a,i.b*a)}return e.setAttribute("color",new ke(s,3)),e}var ep={daemmerung:(e)=>{let t=(n,i,s,r,a)=>Qo(new ln(e?r*1.12:r,e?0:1).translate(n,i,s),a);return zt([Qo(new ht(0.16,0.3,2.6,6).translate(0,1.3,0),"#5b3a4a"),t(0,3.4,0,1.4,"#ff7f6b"),t(0.9,2.8,0.3,0.9,"#ffa36c"),t(-0.7,2.9,-0.5,1,"#e85d75")])},polar:()=>zt([Qo(new ht(0.16,0.24,1,6).translate(0,0.5,0),"#3d3340"),...[0,1,2].map((e)=>Qo(new fn(1.5-e*0.4,1.9,7).translate(0,1.6+e*1.05,0),"#24606a",(t)=>t>1.2+e*1.05?2.6:0.8))])};function Py(){return zt([[0,0,1,0],[0.7,0.2,0.6,0.35],[-0.6,-0.3,0.7,-0.3]].map(([e,t,n,i])=>new fn(0.42*n,3.4*n,6).translate(0,1.4*n,0).rotateZ(-i).translate(e,0,t).toNonIndexed()))}var tp=150;function Hi(e,t,n,i,s,r=1/0,a=null){let o=new Map;for(let l of i){let c=i.length<40?"":`${Math.floor(l.x/tp)},${Math.floor(l.z/tp)}`;if(!o.has(c))o.set(c,[]);o.get(c).push(l)}for(let l of o.values())Ly(e,t,n,l,s,r,a)}function Ly(e,t,n,i,s,r,a){let o=new Mn(t,n,i.length),l=new Pt;i.forEach((c,h)=>{if(l.position.set(c.x,c.y,c.z),l.rotation.set(0,c.r??0,0),Array.isArray(c.s))l.scale.set(...c.s);else l.scale.setScalar(c.s??1);if(l.updateMatrix(),o.setMatrixAt(h,l.matrix),c.c)o.setColorAt(h,Ht(c.c))}),o.castShadow=o.receiveShadow=s,o.computeBoundingSphere(),Object.assign(o.userData,{far:r,full:t,lite:a}),e.add(o)}function Ny(e,t,n){let i=document.createElement("canvas");i.width=1024,i.height=160;let s=i.getContext("2d");s.fillStyle="#0a0818",s.fillRect(0,0,1024,160);for(let o=0;o<64;o++)for(let l=0;l<2;l++)if((o+l)%2)s.fillStyle="#ffffff",s.fillRect(o*16,l*12,16,12),s.fillRect(o*16,136+l*12,16,12);let r=s.createLinearGradient(200,0,824,0);r.addColorStop(0,t),r.addColorStop(1,n),s.fillStyle=r,s.font="italic 900 88px system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(e,512,84,980);let a=new Zs(i);return a.colorSpace=Xs,a.anisotropy=8,a}function Dy(e){let t=new dt({color:"#12132a",roughness:0.35,metalness:0.6});return t.onBeforeCompile=(n)=>{Object.assign(n.uniforms,{octaves:ha,grain:ps,time:e}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 wp = instanceMatrix * vec4(position, 1.); vP = wp.xyz; vN = normal; vSeed = instanceMatrix[3].x * .37 + instanceMatrix[3].z;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vN; varying float vSeed; uniform float time; ${el}`).replace("#include <emissivemap_fragment>",`
        if (abs(vN.y) < .5) { vec2 uv = vec2((abs(vN.x) > .5 ? vP.z : vP.x) / 2.6, vP.y / 3.2); vec2 id = floor(uv), f = fract(uv);
          float h = hash(id + floor(vSeed)); float on = step(.6, h); float win = smoothstep(.14, .2, f.x) * smoothstep(.86, .8, f.x) * smoothstep(.25, .3, f.y) * smoothstep(.8, .74, f.y);
          float hue = hash(vec2(floor(vSeed), 3.)); vec3 wc = hue < .4 ? vec3(.2, .8, 1.) : hue < .7 ? vec3(1., .25, .7) : vec3(1., .7, .3);
          float flick = .75 + .25 * step(.02, fract(h * 37. + time * .07));
          float far = smoothstep(.9, .3, max(fwidth(uv.x), fwidth(uv.y)));
          totalEmissiveRadiance += wc * mix(.16, on * win * (.35 + h) * flick, far) * 1.1; }`)},t}function np(e){let n=Ty[e.theme],i={value:0},s=new qr;s.fog=new Xr(n.fog,n.fogDensity);let r=Ey(e.name.length*7919+13),a=[],o=Math.min(...e.x),l=Math.max(...e.x),c=Math.min(...e.z),h=Math.max(...e.z),d=(o+l)/2,u=(c+h)/2,g=wy(n),p=Ay(n,d,u);s.add(g);let _=Boolean(n.country);if(n.sea===null)p.geometry.dispose(),p.material.dispose();else s.add(p);let[f,m,S]=n.ambient,E=new Ao(f,m,S);s.add(E);let y=new Co(n.sunColor,n.sunPower),T=new P(...n.sun).normalize();T.y=Math.max(T.y,0.55),T.normalize(),y.castShadow=!0,y.shadow.mapSize.set(2048,2048),Object.assign(y.shadow.camera,{left:-48,right:48,top:48,bottom:-48,near:1,far:260}),y.shadow.bias=-0.0006,y.shadow.normalBias=0.05,s.add(y,y.target);let w=(H)=>Bo(e.gaps,H),x=(H)=>w(H)||Bo(e.open,H),v=e.edge,A=[-v,-e.halfWidth,-e.halfWidth/3,e.halfWidth/3,e.halfWidth,v].map((H)=>[H,0]),U=new nt(ar(e,A,{skip:w}),Ry(n,e,i,_));U.receiveShadow=!0,U.renderOrder=2,s.add(U);let C=new nt(ar(e,[[v,0],[v+0.5,-0.5],[v-1.5,-1.7],[-v+1.5,-1.7],[-v-0.5,-0.5],[-v,0]],{skip:w}),new dt({color:n.slab,roughness:0.6,metalness:0.4,side:xt,flatShading:!0}));if(C.castShadow=!0,s.add(C),_){let H=new dt({color:n.rail,metalness:0.75,roughness:0.42,side:xt});for(let Se of[-1,1]){let ge=Se*(v+0.15),ue=Se*(v+0.02),Le=new nt(ar(e,[[ge,0.5],[ue,0.58],[ue,0.68],[ge,0.76],[ue,0.84],[ue,0.94],[ge,1.02]],{skip:x}),H);Le.castShadow=!0,s.add(Le)}}else for(let H of[-1,1]){let Se=H<0?n.neonL:n.neonR,ge=H*(v+0.15);s.add(new nt(ar(e,[[ge-0.13,1.15],[ge,1.3],[ge+0.13,1.15],[ge-0.13,1.15]],{skip:x}),jo(Se,1.5))),s.add(new nt(ar(e,[[ge,0.1],[ge,1.15]],{skip:x}),Cy(Se,i)))}let O=[];for(let H=0;H<e.length;H+=_?6:12)if(!x(H))for(let Se of[-1,1]){let ge=_t(e,H,Se*(v+0.15));O.push({x:ge.x,y:ge.y+0.6,z:ge.z,r:ge.h})}Hi(s,_?new rt(0.16,1.1,0.16).translate(0,-0.2,0):new rt(0.35,1.5,0.6),new dt({color:n.slab,metalness:0.7,roughness:0.3}),O,!0);for(let H of e.pads){let Se=H.kind==="jump",ge=Se?e.halfWidth:H.w,ue=Se?0.05:0.04,Le=ar(e,[[H.d-ge,ue],[H.d,ue],[H.d+ge,ue]],{from:H.s-3,to:H.s+(Se?5:3),sub:3}),te=Le.attributes.aTrack;Le.setAttribute("aSide",new ke(Array.from({length:te.count},(le,ce)=>(te.getX(ce)-H.d)/ge),1)),s.add(new nt(Le,Iy(Se?"#ffb020":"#35f0a0",i)))}let L=new bn(v+1.6,0.35,8,40,Math.PI),I=new bn(v+1.15,0.1,6,40,Math.PI),G=new dt({color:n.slab,metalness:0.8,roughness:0.25}),W=[0,...e.pads.filter((H)=>H.kind==="jump").map((H)=>(H.s+3)/e.length),0.16,0.42,0.6,0.84];W.slice(0,_?1:W.length).forEach((H,Se)=>{let ge=_t(e,H*e.length+(Se?0:1.6)),ue=new Dt,Le=new nt(L,G);if(Le.castShadow=!0,ue.add(Le,new nt(I,jo(Se%2?n.neonL:n.neonR,_?0.8:2.2))),Se===0){let te=Ny("TURBO KARTEL",_?"#ffb13d":n.neonR,_?"#e8542a":n.neonL),le=new nt(new Sn(20,3.1),new Ut({map:te,color:"#a8a8b4"})),ce=le.clone();le.position.set(0,8.6,-0.25),le.rotation.y=Math.PI,ce.position.set(0,8.6,0.25),ue.add(le,ce)}ue.position.set(ge.x,ge.y-0.6,ge.z),ue.rotation.set(0,ge.h,0),s.add(ue)});let B=(H)=>({x:o-H+r()*(l-o+H*2),z:c-H+r()*(h-c+H*2)}),J=null;if(e.theme==="polar")J=rr(i,{count:900,colors:["#ffffff"],size:0.1,fall:2.2,sway:1.2});let q={scene:s,track:e,rnd:r,clock:i,shadows:!0,scatter:Hi,nearest:Jo,bounds:[o,l,c,h],updates:a,theme:n};if(e.theme==="schlucht")J=rr(i,{count:160,colors:["#e0a878","#c98a5a"],size:0.09,fall:0.3,sway:3}),Jf(q);else if(e.theme==="riff")J=rr(i,{count:420,colors:["#d8fff8","#a8f0ff"],size:0.2,fall:-1.7,sway:0.5,round:!0}),Kf(q);else if(e.theme==="krater")J=rr(i,{count:420,colors:["#ff9a3c","#ff5a1c","#ffd27a"],size:0.1,fall:-1.5,sway:1.4}),Qf(q);else if(e.theme==="wald")J=rr(i,{count:260,colors:["#d9541e","#e8a02a","#c23b1c","#b98a2e"],size:0.26,fall:1.3,sway:1.6}),qf(q);else if(e.theme==="neon"){let H=[],Se=[];for(let Ue=0;Ue<900&&H.length<230;Ue++){let ye=B(260),Be=9+r()*15,Ie=9+r()*15,We=Jo(e,ye.x,ye.z);if(We.dist<v+Math.max(Be,Ie)*0.75+3)continue;let D=We.dist<60?38+r()*45:50+r()*120;H.push({x:ye.x,y:-36+D/2,z:ye.z,s:[Be,D,Ie]}),Se.push({x:ye.x,y:-36+D+0.2,z:ye.z,s:[Be*1.03,0.5,Ie*1.03],c:["#22d3ee","#f0359c","#ffb020","#8b5cf6"][Ue%4]})}Hi(s,new rt(1,1,1),Dy(i),H,!1),Hi(s,new rt(1,1,1),new Ut({color:new Me(1.5,1.5,1.5)}),Se,!1);let ge=90,ue=new Mn(new rt(0.9,0.5,3.4),new Ut,ge),Le=Array.from({length:ge},(Ue,ye)=>(ue.setColorAt(ye,Ht(ye%2?"#ff4d6d":"#d9f2ff").multiplyScalar(2)),{axis:ye%2,lane:r()*700-350,y:34+ye%4*9+r()*2,o:r()*1000,v:22+r()*18}));ue.frustumCulled=!1,s.add(ue);let te=new ut,le=new on,ce=new P(1,1,1),Ee=new P,Pe=new P(0,1,0);a.push((Ue)=>{Le.forEach((ye,Be)=>{let Ie=(ye.o+Ue*ye.v)%1000-500;Ee.set(d+(ye.axis?Ie:ye.lane),ye.y,u+(ye.axis?ye.lane:Ie)),ue.setMatrixAt(Be,te.compose(Ee,le.setFromAxisAngle(Pe,ye.axis?Math.PI/2:0),ce))}),ue.instanceMatrix.needsUpdate=!0})}else{let H=e.theme==="polar",Se=(Be)=>[1,2,3].map((Ie)=>H?jf(Ie*3.3,Be,"#e6f6ff","#4b6f8f","#8fc1d8"):jf(Ie*3.3,Be,"#4fae8d","#6b4257","#a8606a")),ge=Se(7),ue=Se(4),Le=[[],[],[]],te=[],le=[],ce=[];for(let Be=0;Be<900&&Le.flat().length<95;Be++){let Ie=B(230),We=9+r()*r()*46,D=Jo(e,Ie.x,Ie.z),St;if(D.dist>We*1.25+v+3)St=D.dist>140?-20+r()*60:D.y-7+r()*9;else if(We<30)St=D.y-13-r()*5;else continue;if(Le.flat().some((vt)=>Math.hypot(vt.x-Ie.x,vt.z-Ie.z)<(vt.r0+We)*1.05))continue;Le[Be%3].push({...Ie,y:St,r0:We,r:r()*6.28,s:[We,We*(0.7+r()*0.4),We]});let qe=D.dist<We*1.25+v+3;for(let vt=0;vt<We*0.75;vt++){let fe=r()*6.28,pt=Math.sqrt(r())*We*0.72,Ye={x:Ie.x+Math.sin(fe)*pt,y:St+We*0.02,z:Ie.z+Math.cos(fe)*pt,r:r()*6};if(r()<(H?0.35:0.16))le.push({...Ye,s:(0.7+r()*1.5)*(H&&!qe?1.9:1),c:H?"#9fe8ff":["#ff9df0","#ffd166"][vt%2]});else te.push({...Ye,s:1+r()*1.1})}if(!H&&We>20&&!qe&&ce.length<7)ce.push({x:Ie.x,y:St,z:Ie.z})}let Ee=new dt({vertexColors:!0,roughness:0.92,flatShading:!0});if(ge.forEach((Be,Ie)=>Hi(s,Be,Ee,Le[Ie],!0,1/0,ue[Ie])),Hi(s,ep[e.theme](),new dt({vertexColors:!0,roughness:0.85,flatShading:!0}),te,!0,1/0,H?null:ep[e.theme](!0)),Hi(s,Py(),new En({color:"#ffffff",emissive:H?"#2a86a8":"#7a2f6a",emissiveIntensity:0.7,roughness:0.12,metalness:0.1,clearcoat:1,flatShading:!0}),le,!0),H){let Be=[];for(let Ie=0;Ie<300&&Be.length<46;Ie++){let We=B(170),D=5+r()*11;if(Jo(e,We.x,We.z).dist>D+v+8)Be.push({...We,y:4+r()*10,r:r()*6,s:[D,50+r()*50,D]})}Hi(s,new ht(0.12,1,1,6,5).toNonIndexed(),new En({color:"#a9e0f2",emissive:"#114b66",roughness:0.18,metalness:0.15,clearcoat:1,flatShading:!0}),Be,!0)}let Pe=new dt({color:"#fff1dc",roughness:0.7,side:xt}),Ue=new dt({color:"#f3d9c0",roughness:0.8,flatShading:!0}),ye=new dt({color:"#c4475d",roughness:0.7,flatShading:!0});for(let Be of ce){let Ie=new Dt,We=new Dt,D=new nt(new ht(1.7,2.7,9,8).translate(0,4.5,0),Ue),St=new nt(new fn(2.3,3,8).translate(0,10.4,0),ye);for(let qe=0;qe<4;qe++)We.add(new nt(new rt(1.3,7,0.12).translate(0.5,4,0).rotateZ(qe*Math.PI/2),Pe));We.position.set(0,9,2.5),Ie.add(D,St,We),Ie.traverse((qe)=>qe.castShadow=!0),Ie.position.set(Be.x,Be.y,Be.z),Ie.rotation.y=r()*6,Ie.scale.setScalar(1.5),s.add(Ie),a.push((qe)=>We.rotation.z=qe*0.7+Be.x)}}if(J)s.add(J);let z=new os(0.62).scale(0.75,1.25,0.75),ee=new Mn(z,new dt({color:"#ffd34d",emissive:"#ffab1a",emissiveIntensity:1.7,roughness:0.2,metalness:0.3,flatShading:!0}),e.sparks.length);ee.frustumCulled=!1;let ae=e.sparks.map((H)=>_t(e,H.s,H.d)).map((H)=>({...H,y:H.y+1.25})),Z=e.sparks.map(()=>1);s.add(ee);let se=new Pt,be=s.children.filter((H)=>H.userData.far);for(let H of s.children)if(H.userData.far||H.isMesh&&H!==g&&!H.isInstancedMesh)H.updateMatrix(),H.matrixAutoUpdate=!1;let De=1000,ze=120;return{scene:s,theme:n,sparkPos:ae,focusSun(H){y.target.position.copy(H),y.position.copy(H).addScaledVector(T,120)},setPointScale(H){if(J)J.material.uniforms.scale.value=H},setShadows(H){y.castShadow=H},setDetail({noise:H,view:Se,reflections:ge,lite:ue},Le){ha.value=H,De=2.1/n.fogDensity*Se*(Le?0.7:1),ze=Le||ue?70:120,s.environment=ge?this.envTarget.texture:null,E.intensity=S*(ge?1:1.3)},setLite(H){oa(s,H)},followCamera(H){g.position.copy(H);for(let Se of be){let ge=Se.boundingSphere.center.distanceTo(H)-Se.boundingSphere.radius;if(Se.visible=ge<Math.min(De,Se.userData.far),Se.userData.lite)Se.geometry=ge>ze?Se.userData.lite:Se.userData.full}},update(H,Se,ge){i.value=H,g.material.uniforms.time.value=H,p.material.uniforms.time.value=H;for(let ue of a)ue(H);ae.forEach((ue,Le)=>{Z[Le]+=((ge.has(Le)?0:1)-Z[Le])*Math.min(1,Se*(ge.has(Le)?30:6)),se.position.set(ue.x,ue.y+Math.sin(H*2.6+Le)*0.18,ue.z),se.rotation.y=H*2.2+Le*0.5,se.scale.setScalar(Math.max(0.0001,Z[Le])),se.updateMatrix(),ee.setMatrixAt(Le,se.matrix)}),ee.instanceMatrix.needsUpdate=!0},environment(H){let Se=new js(H),ge=new qr;ge.add(g);let ue=Se.fromScene(ge,0,0.1,2000);s.add(g),s.environment=ue.texture,s.environmentIntensity=0.4,Se.dispose(),this.envTarget=ue,s.traverse((Le)=>{if(Le.material?.isMeshPhysicalMaterial||Le.material?.metalness>=0.3)Object.assign(Le.material,{envMap:ue.texture,envMapIntensity:0.4})})},dispose(){this.envTarget?.dispose(),s.traverse((H)=>{H.geometry?.dispose(),H.userData.full?.dispose(),H.userData.lite?.dispose();for(let Se of[H.material].flat())if(Se)Gf(Se);if(H.isInstancedMesh||H.isLight)H.dispose?.()})}}}var Ih=new Map,sp=(e,t)=>Ih.get(e)??Ih.set(e,t()).get(e),Ei=(e,t)=>sp(`glow${e}${t}`,()=>jo(e,t)),en=(e,t={})=>sp(`std${e}${JSON.stringify(t)}`,()=>new dt({color:e,roughness:0.5,...t})),rp=null,ap=(e)=>Object.assign(e,{envMap:rp,envMapIntensity:0.4});function op(e){rp=e;for(let t of Ih.values())if(t.isMeshStandardMaterial)ap(t)}var Uy=new dt({vertexColors:!0,roughness:0.5});function Fy(e){let t=[];e.updateMatrixWorld(!0);let n=e.matrixWorld.clone().invert();return e.traverse((i)=>{if(!i.isMesh||i.material.transparent)return;let s=i.geometry.clone().applyMatrix4(new ut().multiplyMatrices(n,i.matrixWorld));if(s.index)s=s.toNonIndexed();for(let h of Object.keys(s.attributes))if(!["position","normal"].includes(h)&&!(h==="color"&&i.material.vertexColors))s.deleteAttribute(h);let{r,g:a,b:o}=i.material.color,l=s.attributes.color,c=new Float32Array(s.attributes.position.count*3);for(let h=0;h<c.length;h+=3)c.set([r*(l?.getX(h/3)??1),a*(l?.getY(h/3)??1),o*(l?.getZ(h/3)??1)],h);s.setAttribute("color",new At(c,3)),t.push(s)}),new nt(zt(t),Uy)}function Ph(e){let t=new Map;for(let n of[...e.children]){if(!n.isMesh||n.userData.wing)continue;n.updateMatrix();let i=n.geometry.clone().applyMatrix4(n.matrix);if(i.index)i=i.toNonIndexed();for(let s of Object.keys(i.attributes))if(s!=="position"&&s!=="normal"&&!(s==="color"&&n.material.vertexColors))i.deleteAttribute(s);t.set(n.material,[...t.get(n.material)??[],i]),e.remove(n)}for(let[n,i]of t)e.add(new nt(zt(i),n))}var gs=en("#1b1e2b",{metalness:0.75,roughness:0.32}),Lh=en("#c9d3e6",{metalness:1,roughness:0.16}),Ke=(e,t,n=0,i=0,s=0)=>{let r=new nt(e,t);return r.position.set(n,i,s),r};function Oy(){let e=new Js;e.moveTo(0,2.1),e.bezierCurveTo(0.45,2,0.6,1.2,0.72,0.5),e.bezierCurveTo(0.85,-0.2,0.95,-0.7,0.8,-1.5),e.lineTo(-0.8,-1.5),e.bezierCurveTo(-0.95,-0.7,-0.85,-0.2,-0.72,0.5),e.bezierCurveTo(-0.6,1.2,-0.45,2,0,2.1);let t=new Ks(e,{depth:0.3,bevelEnabled:!0,bevelThickness:0.14,bevelSize:0.12,bevelSegments:4,curveSegments:14});t.rotateX(Math.PI/2).translate(0,0.62,0);let n=t.attributes.position;for(let i=0;i<n.count;i++){let s=n.getZ(i),r=n.getY(i);n.setY(i,0.32+(r-0.32)*(1.15-Math.max(0,s)*0.3)+Math.max(0,s)*0.02)}return t.computeVertexNormals(),t}var By=Oy(),zy=new Mi(0.24,2.3,6,14).rotateX(Math.PI/2),Hy=new rt(0.75,0.08,0.36),Gy=new ht(0.3,0.38,0.9,18).rotateX(Math.PI/2),ky=new bn(0.29,0.065,8,24),Wy=new as(0.27,20).rotateY(Math.PI),ip=new fn(0.25,1,14,1,!0).rotateX(-Math.PI/2).translate(0,0,-0.5),Vy=new Rt(0.52,20,12,0,Math.PI*2,0,Math.PI/2),Xy=(()=>{let e=new Js;return e.moveTo(0,0),e.lineTo(0.85,0),e.lineTo(0.15,0.8),e.lineTo(-0.22,0.85),e.closePath(),new Ks(e,{depth:0.05,bevelEnabled:!0,bevelSize:0.02,bevelThickness:0.02,bevelSegments:1}).rotateY(-Math.PI/2)})(),Rh=new Rt(0.1,12,10);function Ch(e,t,n,i,s=1,r="#ffffff"){for(let a of[-i,i]){let o=Ke(Rh,en(r,{roughness:0.15}),a,t,n);o.scale.setScalar(s);let l=Ke(Rh,en("#0c0a18",{roughness:0.05}),a*0.96,t,n+0.055*s);l.scale.setScalar(0.62*s);let c=Ke(Rh,Ei("#ffffff",1.2),a*0.96+0.025,t+0.035*s,n+0.105*s);c.scale.setScalar(0.2*s),e.add(o,l,c)}}var qy=[function(t){let n=new Dt;n.add(Ke(new ir(0.62,0.4,0.42,3,0.1),Lh,0,0.1,0)),n.add(Ke(new ir(0.86,0.68,0.66,4,0.14),en("#eef2ff",{roughness:0.3}),0,0.66,0)),n.add(Ke(new ir(0.68,0.48,0.1,3,0.05),en("#070a16",{roughness:0.08}),0,0.66,0.32));let i=Ei(t,2.2);for(let s of[-0.17,0.17])n.add(Ke(new rt(0.1,0.17,0.02),i,s,0.71,0.38));return n.add(Ke(new rt(0.22,0.045,0.02),i,0,0.53,0.38)),n.add(Ke(new ht(0.02,0.02,0.35),gs,0.2,1.15,0),Ke(new Rt(0.075,12,8),i,0.2,1.35,0)),n},function(t){let n=new Dt,i=new Kr([[0,-0.25],[0.12,-0.2],[0.42,0.15],[0.52,0.5],[0.42,0.85],[0.16,1.02],[0,1.04]].map(([h,d])=>new ne(h,d)),22),s=i.attributes.position,r=[],a=new Me("#fdf3e3"),o=new Me("#a64fb8"),l=new Me;for(let h=0;h<s.count;h++)l.copy(a).lerp(o,Xn.smoothstep(s.getY(h),0.35,0.85)),r.push(l.r,l.g,l.b);i.setAttribute("color",new ke(r,3)),n.add(Ke(i,en("#fff",{vertexColors:!0})));let c=new Rt(0.5,10,8).scale(0.26,1,0.08).translate(0,0.45,0);for(let h=0;h<5;h++){let d=Ke(c,en(h%2?"#5cc46a":"#3e9d5b"),0,0.98,0);d.rotation.set(-0.35-h%2*0.25,0,(h-2)*0.42,"YXZ"),n.add(d)}return Ch(n,0.58,0.44,0.17,1.25),n.add(Ke(new bn(0.42,0.075,8,22).rotateX(Math.PI/2),en(t),0,0.2,0)),n},function(t){let n=new Dt,i=new En({color:t,emissive:t,emissiveIntensity:0.45,roughness:0.15,transparent:!0,opacity:0.78,clearcoat:1});n.add(Ke(new Rt(0.5,24,14,0,6.3,0,1.75),i,0,0.6,0)),n.add(Ke(new Rt(0.2,14,10),Ei("#fff3c4",1.3),0,0.72,-0.08));for(let r=0;r<7;r++){let a=r/7*6.28;n.add(Ke(new Mi(0.05,0.42,3,6),i,Math.sin(a)*0.32,0.28,Math.cos(a)*0.32))}Ch(n,0.62,0.45,0.17,1.1);let s=new En({color:"#dff6ff",roughness:0.03,transparent:!0,opacity:0.16,clearcoat:1,depthWrite:!1});return n.add(Ke(new Rt(0.74,24,16),s,0,0.58,0)),n},function(t){let n=new Dt,i=en("#f1dfc8",{roughness:1,flatShading:!0});n.add(Ke(new ln(0.42,2),en("#c79f7a",{roughness:1,flatShading:!0}),0,0.12,0)),n.add(Ke(new ln(0.43,2),i,0,0.72,0));for(let r=0;r<9;r++){let a=r/9*6.28;n.add(Ke(new ln(0.17,0),i,Math.sin(a)*0.36,0.38,Math.cos(a)*0.34))}Ch(n,0.75,0.34,0.2,1.6,"#2a1c33");let s=new Rt(0.5,14,8).scale(0.9,1.1,0.06);for(let r of[-1,1]){let a=Ke(s,en(t,{roughness:0.6}),r*0.55,0.5,-0.32);a.rotation.set(0.2,r*0.5,-r*0.7),a.userData.wing=r;let o=Ke(new fn(0.075,0.6,5).translate(0,0.3,0),en("#8a5f49"),r*0.15,1.08,0.05);o.rotation.set(0.35,0,-r*0.5),n.add(a,o)}return n},function(t){let n=new Dt,i=en("#6e7389",{roughness:0.9,flatShading:!0});n.add(Ke(new In(0.46),i,0,0.12,0));let s=Ke(new In(0.44),i,0,0.76,0.04);s.scale.set(1.15,0.9,1),n.add(s,Ke(new rt(0.78,0.15,0.26),en("#52566b",{flatShading:!0}),0,0.93,0.32));let r=Ei(t,2.6);for(let a of[-0.19,0.19])n.add(Ke(new rt(0.17,0.09,0.05),r,a,0.79,0.45));n.add(Ke(new os(0.14),r,0,0.22,0.43));for(let a of[-1,1])n.add(Ke(new In(0.23),i,a*0.55,0.28,0.1));return n}];function Yy(e,t){let n=document.createElement("canvas");n.width=512,n.height=96;let i=n.getContext("2d");i.font="800 50px system-ui, sans-serif",i.textAlign="center",i.textBaseline="middle",i.lineJoin="round",i.lineWidth=12,i.strokeStyle="#0a0818dd",i.strokeText(e,256,48,480),i.fillStyle=t,i.fillText(e,256,48,480);let s=new Zs(n);s.colorSpace=Xs;let r=new fo(new $r({map:s,transparent:!0,depthWrite:!1,fog:!1}));return r.scale.set(4.6,0.86,1),r.position.y=3.3,r}var Zy=new mt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 v; void main(){ v = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor = vec4(0., 0., .02, .55 * smoothstep(1., .25, length(v))); }"}),$y=(e)=>new mt({transparent:!0,depthWrite:!1,blending:jt,uniforms:{c:{value:new Me(e)},time:{value:0}},vertexShader:"varying vec3 n, e, p; void main(){ vec4 m = modelViewMatrix * vec4(position, 1.); p = position; n = normalize(normalMatrix * normal); e = normalize(-m.xyz); gl_Position = projectionMatrix * m; }",fragmentShader:`varying vec3 n, e, p; uniform vec3 c; uniform float time;
    void main(){ float f = pow(1. - abs(dot(n, e)), 2.2); float b = smoothstep(.9, 1., sin(p.y * 7. - time * 6.)); gl_FragColor = vec4(c * (f * 1.6 + b * .22 + .05), 1.); }`});function Jy(e,t,n){e.add(Ke(By,t)),e.add(Ke(new rt(0.22,0.03,2.5),en("#f7f7ff",{roughness:0.3}),0,0.79,0.2));let i=Ke(new bn(0.55,0.075,8,28).rotateX(Math.PI/2),gs,0,0.8,-0.35);e.add(i,Ke(Vy,gs,0,0.55,-0.35));for(let s of[-1,1]){e.add(Ke(zy,t,s*1.18,0.3,0.05)),e.add(Ke(new rt(0.06,0.05,2.2),n,s*1.41,0.3,0.05));for(let a of[0.6,-0.7])e.add(Ke(Hy,gs,s*0.82,0.38,a));e.add(Ke(new Rt(0.1,10,8),Ei("#fff6d8",2.5),s*0.3,0.45,2));let r=Ke(Xy,t,s*0.86+0.02,0.62,-1.35);r.rotation.z=-s*0.28,e.add(r)}for(let s of[-1,1])e.add(Ke(Gy,gs,s*0.46,0.5,-1.6),Ke(ky,Lh,s*0.46,0.5,-2.06),Ke(Wy,n,s*0.46,0.5,-2.05));Ph(e)}function lp(e,t,n=!1){let i=new Dt;i.rotation.order="YXZ";let s=new Dt;s.rotation.order="YXZ",i.add(s);let r=ap(new En({color:e.color,roughness:0.4,metalness:0.1,clearcoat:0.8,clearcoatRoughness:0.08})),a=Ei(e.color,1.7),o=[];if(n)o=Xf(s,{paint:r,DARK:gs,CHROME:Lh,lit:a,std:en,glow:Ei,mesh:Ke,bake:Ph});else Jy(s,r,a);let l=[],c=new Ut({color:new Me(e.color).lerp(new Me("#fff"),0.25).multiplyScalar(1.7),transparent:!0,opacity:0.75,blending:jt,depthWrite:!1,side:xt});for(let f of[-1,1]){let m=n?Ke(ip,c,f*0.3,0.4,-2.28):Ke(ip,c,f*0.46,0.5,-2.06);l.push(m),s.add(m)}let h=qy[e.pilot](e.color);Ph(h),h.position.set(0,n?0.72:0.86,n?-0.36:-0.35),h.scale.setScalar(n?0.8:1.05),s.add(h);let d=s.children.filter((f)=>!l.includes(f)),u=Fy(s);u.visible=!1,s.add(u),s.traverse((f)=>f.castShadow=t&&!f.material?.transparent);let g=Ke(new Rt(2.35,32,20),$y(e.color),0,0.7,0);g.visible=!1,s.add(g);let p=Ke(new Sn(4,5.2).rotateX(-Math.PI/2),Zy,0,0.04,0);p.rotation.order="YXZ";let _=Yy(e.name,e.color);return i.add(_),{root:i,body:s,pilot:h,wheels:o,car:n,flames:l,shield:g,under:p,label:_,key:Nh(e),setFar(f){if(u.visible===f)return;u.visible=f;for(let m of d)m.visible=!f},dispose(){i.traverse((f)=>{if(f.isMesh)f.geometry.dispose();if(f.isSprite)f.material.map.dispose(),f.material.dispose()}),i.removeFromParent(),p.removeFromParent()}}}var Nh=(e)=>`${e.color}|${e.pilot}|${e.name}`;function cp(){let e=new Dt;e.add(Ke(new Rt(0.62,18,12),gs,0,0.8,0));let t=new Dt;for(let n=0;n<3;n++){let i=Ke(new bn(1.05,0.07,8,26,4.6),Ei(n===1?"#ffb020":"#ff3d6e",2.4));i.rotation.set(n*1.05,n*2.1,0),t.add(i)}return t.position.y=0.8,e.add(t,Ke(new Rt(0.3,12,8),Ei("#ff3d6e",2.4),0,1.25,0)),e.userData.ring=t,e}var Jn=(e)=>document.getElementById(e),_s=new URLSearchParams(location.search),Tn=new Eh,Un=new yh,Ky=["#cfe3ff","#5eead4","#ffb020","#ff4fd8"],hn=[{name:"sparsam",pixels:520000,samples:0,post:!1,shadows:!1,noise:2,view:0.6,reflections:!1,lite:!0},{name:"niedrig",pixels:925000,samples:0,post:!1,shadows:!1,noise:3,view:0.75,reflections:!1,lite:!0},{name:"mittel",pixels:1300000,samples:2,post:!0,shadows:!1,noise:4,view:1,reflections:!1,lite:!1},{name:"hoch",pixels:3200000,samples:4,post:!0,shadows:!0,noise:5,view:1,reflections:!0,lite:!1}],ga=["eco","low","mid","high"].indexOf(_s.get("q")),Fh=(()=>{try{let e=JSON.parse(sessionStorage.getItem("kartGrafik"));return hn[e?.quality]?e:null}catch{return null}})(),Qy=/smart-?tv|smarttv|tizen|web0s|webos|hbbtv|bravia|aft[a-z]|android tv|googletv|crkey|vidaa|viera/i.test(navigator.userAgent),Lt=ga>=0?ga:Fh?.quality??(Qy?1:2),pp=ga<0,ci=ga<0&&Fh?.share===0.6?0.6:1,Zn=ga<0&&Fh?.halfRate===!0,Ct;try{Ct=new mh({canvas:Jn("gl"),antialias:!hn[Lt].post,powerPreference:"high-performance"})}catch(e){throw Jn("status").textContent="Dieser Browser unterstützt kein WebGL 2. Bitte einen anderen Browser oder Laptop am TV nutzen.",e}Ct.debug.checkShaderErrors=_s.has("debug");Ct.toneMapping=es;Ct.shadowMap.enabled=!0;Ct.shadowMap.type=ji;class mp extends Nn{constructor(){super();this.needsSwap=!1}render(e,t,n){bp(n)}}var hi=null,li=null;function Oh(){let e=hn[Lt];if(hi?.dispose(),li?.dispose(),hi=li=null,e.post){hi=new _h(Ct,new Wt(4,4,{type:Jt,samples:e.samples})),li=new fs(new ne(4,4),0.5,0.55,0.92);let t=li.setSize.bind(li);li.setSize=(n,i)=>t(Math.ceil(n/2),Math.ceil(i/2)),hi.addPass(new mp),hi.addPass(li),hi.addPass(new vh)}if(Bh(),It)gp();else xp(zh)}function gp(){let{lite:e}=hn[Lt];if(It.setDetail(hn[Lt],mn.length>2),It.setLite(e),Ot.setLimit(e?1000:1/0),document.body.classList.toggle("lite",e),il=!0,li)li.strength=It.theme.bloom}function Bh(){Ct.setPixelRatio(Math.min(devicePixelRatio,1.5,Math.sqrt(hn[Lt].pixels*ci/(innerWidth*innerHeight)))),Ct.setSize(innerWidth,innerHeight,!1),hi?.setPixelRatio(Ct.getPixelRatio()),hi?.setSize(innerWidth,innerHeight)}addEventListener("resize",Bh);var zh=0,Kt=null,It=null,Ot=null,il=!1,Fn=new Map,ua=new Map;function xp(e){zh=e,Kt=zo[e];for(let t of Fn.values())t.dispose();Fn.clear(),ua.clear(),It?.dispose(),It=np(Kt),It.environment(Ct),op(It.envTarget.texture),Ot=new Mh(It.scene),Ct.toneMappingExposure=It.theme.exposure,gp(),Tn.setTrack(Kt),Un.mode=e%3}var hp="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",_p=(e)=>Array.from({length:e},()=>hp[Math.floor(Math.random()*hp.length)]).join(""),sl=/^[A-Z0-9]{4}$/i.test(_s.get("room")??"")?_s.get("room").toUpperCase():_p(4),jy="tv-"+_p(10);_s.set("room",sl);history.replaceState(null,"",`?${_s}`);var fa=0.075,tl=0.02,or=null,$n=[],Ti=null,Bt=null,Uh=location.host,cr=[],vp=(e)=>{if(or?.readyState===WebSocket.OPEN)or.send(JSON.stringify(e))};function yp(){let e=new URLSearchParams({room:sl,pid:jy,watch:"1"});or=new WebSocket(`${location.protocol==="https:"?"wss:":"ws:"}//${location.host}/ws/turbo-kartel?${e}`),or.onopen=()=>{Jn("status").textContent="",$n=[],Ti=null},or.onclose=()=>{Jn("status").textContent="Verbindung verloren, verbinde neu…",setTimeout(yp,1500)},or.onmessage=(t)=>{let n=JSON.parse(t.data);if(n.type==="state")eM(n)}}function eM(e){let t=performance.now()/1000,n=e.tick/e.rate,i=t-n;if(Ti===null||Math.abs(i-Ti)>0.5)Ti=i;else Ti+=(i-Ti)*(i<Ti?0.1:0.01);tl=Math.max(tl*0.995,Math.min(0.15,i-Ti));let s=1.2/e.rate+tl;if(fa+=(s-fa)*(s>fa?0.06:0.01),e.phase==="countdown"&&e.count!==Bt?.count&&e.count>0&&e.count<4)Tn.center(String(e.count)),Un.event({t:"count",v:e.count});if(e.phase==="countdown"&&Bt?.phase!=="countdown")Hh=t+2.5,da=nl=0,xs=null;if(e.phase==="playing"&&Bt?.phase==="countdown")Tn.center("LOS!"),Un.event({t:"count",v:0});if(e.track!==zh)xp(e.track),$n=[];e.t=n,e.byId=new Map(e.karts.map((r)=>[r.id,r]));for(let r of e.events)cr.push({...r,at:n});if(cr.length>200)cr.splice(0,100);if($n.push(e),$n.length>40)$n.shift();Bt=e,Un.intense=e.phase==="playing"||e.phase==="countdown",Tn.panels(e,zo,vp)}function Mp(){let e=`${location.protocol}//${Uh}/g/turbo-kartel/pad.html?room=${sl}`;Jn("room").textContent=sl,Jn("joinUrl").textContent=e;let t=window.qrcode(0,"M");t.addData(e),t.make(),Jn("qr").innerHTML=t.createSvgTag({cellSize:4,margin:0,scalable:!0})}function Sp(){if(!/^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname))return;fetch("/api/info").then((e)=>e.json()).then((e)=>{if(e.advertisedHost&&e.advertisedHost!==Uh)Uh=e.advertisedHost,Mp()}).catch(()=>{})}Mp();Sp();setInterval(Sp,15000);function tM(e){let t=$n.length-1;while(t>0&&$n[t].t>e)t--;if(t>0&&t===$n.length-1)t--;let n=$n[t],i=$n[t+1]??n,s=i===n?0:Math.max(0,Math.min(3,(e-n.t)/(i.t-n.t)));return i.karts.map((r)=>{let a=n.byId.get(r.id);if(!a||Math.hypot(a.x-r.x,a.z-r.z)>9)return r;let o=(c)=>a[c]+(r[c]-a[c])*s,l=r.s-a.s;if(Math.abs(l)>Kt.length/2)l-=Math.sign(l)*Kt.length;return{...r,x:o("x"),y:o("y"),z:o("z"),v:o("v"),spin:o("spin"),steer:o("steer"),s:a.s+l*s,h:a.h+Bi(r.h-a.h)*s}})}var pa=(e,t,n)=>new P(e,t,n),wi=(e,t,n,i)=>e+(t-e)*(1-Math.exp(-n*i));function nM(e,t,n,i,s){let r=Fn.get(e.id);if(r&&r.key!==Nh(e))r.dispose(),r=null;if(!r){if(r=lp(e,!0,It.theme.country),Object.assign(r,{lean:0,yaw:0,pitch:0,roll:0,flame:0.3,trickAt:-9,phase:Math.random()*6}),hn[Lt].lite)oa(r.root,!0);It.scene.add(r.root,r.under),il=!0,Fn.set(e.id,r)}if(Bt.phase==="lobby"){let _=_t(Kt,5+t%2*1.5,(t-(n-1)/2)*Math.min(3.6,17/n));Object.assign(e,{x:_.x,y:_.y,z:_.z,h:_.h,s:5,v:0})}r.k=e;let a=_t(Kt,e.s),o=e.y-(a.y+0),l=Bi(e.h-a.h);r.pitch=wi(r.pitch,e.air?Math.max(-0.35,Math.min(0.35,-(e.y-(r.lastY??e.y))/Math.max(s,0.001)*0.018)):-Math.atan(a.slope)*Math.cos(l),10,s),r.roll=wi(r.roll,e.air?0:-Math.atan(a.bank)*Math.cos(l),10,s),r.lastY=e.y,r.lean=wi(r.lean,r.car?-e.steer*0.045-e.drift*0.06:e.steer*0.16+e.drift*0.2,9,s);for(let _ of r.wheels)if(_.spin.rotation.x+=e.v/0.4*s,_.front)_.steer.rotation.y=-e.steer*0.4+e.drift*0.45;r.yaw=wi(r.yaw,-e.drift*0.48-e.steer*0.1,8,s),r.root.position.set(e.x,e.y+(r.car?0.02:0.32+Math.sin(i*3.1+r.phase)*0.06),e.z),r.root.rotation.set(r.pitch,e.h,r.roll);let c=Math.min(1,(i-r.trickAt)/0.6);r.body.rotation.set(0,r.yaw+(e.spin>0?(1-e.spin/1.1)*Math.PI*4:0),r.lean+(c<1?c*Math.PI*2:0)),r.pilot.rotation.set(Math.sin(i*9+r.phase)*0.025,-e.steer*0.35,e.steer*0.12);for(let _ of r.pilot.children)if(_.userData.wing)_.rotation.y=_.userData.wing*(0.5+Math.sin(i*22)*0.35);r.blink=e.safe&&e.spin<=0&&Math.sin(i*38)>0.4,r.flame=wi(r.flame,e.boost>0?r.car?1.7:2.6:r.car?0.001:0.35+Math.abs(e.v)/45,12,s);for(let _ of r.flames)_.scale.set(...r.car?[0.45,0.45]:e.boost>0?[1.35,1.35]:[1,1],r.flame*(0.85+Math.random()*0.3));r.shield.visible=e.shield>0&&(e.shield>1.2||Math.sin(i*26)>-0.2),r.shield.material.uniforms.time.value=i,r.under.visible=!e.fall&&!(e.air&&Kt.gaps.some(([_,f])=>e.s>_&&e.s<f));let h=[-Math.cos(a.h),Math.sin(a.h)],d=(e.x-a.x)*h[0]+(e.z-a.z)*h[1];e.d=d,r.under.position.set(e.x,a.y+a.bank*d+0.06,e.z),r.under.rotation.set(-Math.atan(a.slope),e.h,-Math.atan(a.bank)),r.under.scale.setScalar(Math.max(0.35,1-Math.max(0,o)*0.12));let u=[Math.sin(e.h+r.yaw),Math.cos(e.h+r.yaw)],g=[-u[1],u[0]],p=(_,f,m)=>pa(e.x-u[0]*_+g[0]*f,e.y+m,e.z-u[1]*_+g[1]*f);r.emit=(r.emit??0)+s*60;while(r.emit>=1){r.emit--;let _=e.v*0.45,f=()=>Math.random()-0.5;if(e.boost>0)for(let m of[-0.46,0.46]){let S=p(2.4,m,0.8);Ot.emit(S.x,S.y,S.z,u[0]*_+f()*3,f()*2,u[1]*_+f()*3,Math.random()<0.5?"#ffb35c":e.color,0.35,0.8)}if(e.drift&&!e.air){let m=p(1.2,e.drift*1.2,0.3),S=Ky[e.lvl];for(let E=0;E<1+e.lvl;E++)Ot.emit(m.x,m.y,m.z,u[0]*_*0.6-g[0]*e.drift*5+f()*5,2+Math.random()*4.5,u[1]*_*0.6-g[1]*e.drift*5+f()*5,S,0.4,0.3+e.lvl*0.1,14)}if(r.car&&!e.air&&e.v>12&&Math.random()<(Math.abs(e.d??0)>Kt.halfWidth?0.9:0.12)){let m=p(1.6,f()*1.8,0.2);Ot.emit(m.x,m.y,m.z,u[0]*_*0.7+f()*5,2+Math.random()*3,u[1]*_*0.7+f()*5,It.theme.dust[Math.random()<0.5?0:1],0.8,0.22,6)}if(e.spin>0&&Math.random()<0.5){let m=p(0,f()*2,1.8);Ot.emit(m.x,m.y,m.z,f()*4,3,f()*4,"#ffd166",0.5,0.4)}}return Ot.trail(e.id,r.car?[p(2.2,-0.74,0.66),p(2.2,0.74,0.66)]:[p(1.5,-1.3,0.62),p(1.5,1.3,0.62)],r.car?"#ff2436":e.color,e.boost>0?1.7:r.car?0:e.v>25?0.55:0),r}function iM(e,t){let n=Fn.get(e.id);if(!n?.k)return;let i=n.root.position,s=mn.findIndex((r)=>r.mode==="chase"&&r.id===e.id);switch(e.t){case"spark":Ot.burst(i,"#ffd34d",12,7,{life:0.5,size:0.4});break;case"boost":if(s>=0)mn[s].kick=1;break;case"hit":Ot.burst(i,"#ff5c7a",40,13),Ot.burst(i,"#ffd166",25,9);break;case"block":Ot.shockwave(i,n.k.color,4),Ot.burst(i,n.k.color,25,10);break;case"wave":Ot.shockwave(i,"#a78bfa"),Ot.shockwave(i,n.k.color,15);break;case"land":Ot.burst(i,"#dfe8ff",16,7,{up:0.15,size:0.6,gravity:3});break;case"bump":Ot.burst(i,"#ffe2a8",10,8,{life:0.35,size:0.25});break;case"trick":n.trickAt=t;break;case"finish":for(let r of["#ffd166","#ff7a3d","#5eead4","#f0359c"])Ot.burst(i,r,45,17,{life:1.6,up:1});break}if(s<0)return;if(Un.event(e),e.t==="hit"||e.t==="bump"||e.t==="land")mn[s].shake=Math.max(mn[s].shake,e.t==="hit"?1:0.35);if(e.t==="lap")Tn.note(s,e.v===Bt.laps?"Letzte Runde!":`Runde ${e.v}`);if(e.t==="finish")Tn.note(s,`${n.k.place}. Platz!`);if(e.t==="hit")Tn.note(s,"Erwischt!","#ff5c7a");if(e.t==="block")Tn.note(s,"Abgewehrt!","#8ff7cf");if(e.t==="trick")Tn.note(s,"Trick!","#5eead4");if(e.t==="item")Tn.note(s,Bf[e.v],"#ffffff")}var mn=[],Gi=1,lr=1,sM=(e,t)=>({mode:e,id:t,cam:new gn(68,1,0.3,2200),yaw:null,shake:0,kick:0,y:0,roll:0,slope:0});function rM(e){let t,n=e.filter((i)=>!i.bot);if(Bt.phase==="lobby")t=[["orbit","lobby"]];else if(Bt.phase==="finished")t=[["winner",e.find((i)=>i.place===1)?.id]];else{t=n.map((i)=>["chase",i.id]),[Gi,lr]=Hf(t.length);for(let i=1;t.length<Gi*lr;i++)t.push(["watch",`P${i}`])}if(t.length===1)Gi=lr=1;mn=t.map(([i,s])=>mn.find((r)=>r.mode===i&&r.id===s)??sM(i,s)),Tn.layout(mn,Gi,lr),It.setDetail(hn[Lt],mn.length>2),It.setShadows(hn[Lt].shadows&&mn.length<=2)}function aM(e,t,n,i){let s=e.cam;s.aspect=i;let r=Bt.karts.filter((a)=>!a.bot).length;if(e.mode==="orbit"){if(r){let a=_t(Kt,5),o=a.h+Math.sin(t*0.22)*0.75,l=Math.min(22,11+r*2.2);s.position.set(a.x+Math.sin(o)*l,a.y+3.6,a.z+Math.cos(o)*l),s.lookAt(a.x,a.y+1.6,a.z),s.setViewOffset(100,100,-14,-4,100,100)}else{let a=_t(Kt,t*26,Math.sin(t*0.3)*12),o=_t(Kt,t*26+45);s.position.set(a.x,a.y+11+Math.sin(t*0.4)*4,a.z),s.lookAt(o.x,o.y+1,o.z),s.clearViewOffset()}s.fov=58}else{let a=e.mode==="watch"?Bt.karts.find((l)=>l.place===Number(e.id.slice(1)))?.id:e.id,o=Fn.get(a)?.k;if(!o)return;if(e.shown=o,e.mode==="winner"){let l=o.h+Math.PI+Math.sin(t*0.3)*1.2+Math.PI*0.8;s.position.set(o.x+Math.sin(l)*9,o.y+3.2,o.z+Math.cos(l)*9),s.lookAt(o.x,o.y+1.4,o.z),s.setViewOffset(100,100,-18,0,100,100),s.fov=55}else if(e.mode==="watch"){let l=_t(Kt,o.s+16,Math.sin(t*0.25)*7);if(l.y+=5.5,!e.pos||e.pos.distanceTo(pa(l.x,l.y,l.z))>60)e.pos=pa(l.x,l.y,l.z);e.pos.lerp(pa(l.x,l.y,l.z),1-Math.exp(-3*n)),s.position.copy(e.pos),s.lookAt(o.x,o.y+1,o.z),s.fov=55}else{if(e.yaw===null||Math.hypot(s.position.x-o.x,s.position.z-o.z)>30)e.yaw=o.h,e.y=o.y,e.slope=_t(Kt,o.s).slope;let l=Bi(_t(Kt,o.s+9).h-o.h),c=Math.abs(l)<1.2?l*0.45:0;e.yaw+=Bi(o.h+c-o.drift*0.16-e.yaw)*(1-Math.exp(-5*n)),e.y=o.fall?e.y:wi(e.y,o.y,12,n);let h=[Math.sin(e.yaw),Math.cos(e.yaw)];e.kick=Math.max(0,e.kick-n*1.2),e.shake=Math.max(0,e.shake-n*2.2);let d=e.shake*e.shake*0.3,u=6.6+Math.abs(o.v)*0.025+e.kick*1.1,g=e.slope=wi(e.slope,_t(Kt,o.s).slope,6,n);s.position.set(o.x-h[0]*u+Math.sin(t*47)*0.5*d,e.y+3.35-g*u*0.6+Math.sin(t*61)*0.5*d,o.z-h[1]*u),s.lookAt(o.x+h[0]*7,e.y+1.3+g*6,o.z+h[1]*7),e.roll=wi(e.roll,-o.steer*0.012-o.drift*0.03,4,n),s.rotateZ(e.roll);let p=i<1.1?80:i>2.2?56:66;e.fov=wi(e.fov??p,p+(o.boost>0?14:0)+Math.max(0,o.v-30)*0.3,6,n),s.fov=e.fov}}s.updateProjectionMatrix()}function bp(e){let t=e?e.width:Ct.domElement.width,n=e?e.height:Ct.domElement.height,i=Ct.getPixelRatio();if(Ct.setRenderTarget(e),Ct.autoClear=!0,mn.forEach((s,r)=>{let a=Math.floor(t/Gi),o=Math.floor(n/lr),l=r%Gi*a,c=n-(Math.floor(r/Gi)+1)*o;if(e)e.viewport.set(l,c,a,o),e.scissor.set(l,c,a,o),e.scissorTest=!0,Ct.setRenderTarget(e);else Ct.setViewport(l/i,c/i,a/i,o/i),Ct.setScissor(l/i,c/i,a/i,o/i),Ct.setScissorTest(!0);let h=s.mode==="chase";for(let[g,p]of Fn)p.root.visible=!p.blink&&(!h||g===s.id||p.root.position.distanceTo(s.cam.position)>5.4),p.setFar(p.root.position.distanceTo(s.cam.position)>(mn.length>2||hn[Lt].lite?28:45)),p.label.visible=h?g!==s.id&&p.k&&Math.hypot(p.k.x-s.cam.position.x,p.k.z-s.cam.position.z)<75:Bt.phase==="lobby";let d=s.mode==="orbit"||!s.shown?_t(Kt,5):s.shown;It.focusSun(pa(d.x+Math.sin(d.h)*14,d.y,d.z+Math.cos(d.h)*14)),It.followCamera(s.cam.position);let u=o/(2*Math.tan(s.cam.fov*Math.PI/360));Ot.points.material.uniforms.scale.value=u,It.setPointScale(u),Ct.render(It.scene,s.cam)}),e)e.viewport.set(0,0,t,n),e.scissor.set(0,0,t,n),e.scissorTest=!1;else Ct.setScissorTest(!1)}var up=performance.now()/1000,Hh=0,dp=0,fp=0,Dh=new Map;function Ep(e=performance.now()){requestAnimationFrame(Ep);let t=e/1000,n=t-up,i=Math.min(0.1,n),s=Bt?.phase==="playing"||Bt?.phase==="countdown";if((!s||Zn)&&n<0.027)return;if(up=t,!Bt||!$n.length||!It)return;let r=t-Ti-fa,a=tM(r);for(let[p,_]of Fn)if(!Bt.byId.has(p))_.dispose(),Fn.delete(p),Ot.dropTrail(p),Un.stopEngine(p);rM(a),a.forEach((p,_)=>nM(p,_,a.length,t,i));while(cr.length&&cr[0].at<=r)iM(cr.shift(),t);for(let p of a){let _=Fn.get(p.id),f=p.hook&&Fn.get(p.hook);if(f)Ot.beam(p.id,_.root.position.clone().setY(_.root.position.y+0.6),f.root.position.clone().setY(f.root.position.y+0.6),t)}let o=new Set(Bt.traps.map((p)=>p.id));for(let p of Bt.traps)if(!ua.has(p.id)){let _=cp();if(_.position.set(p.x,p.y,p.z),hn[Lt].lite)oa(_,!0);It.scene.add(_),ua.set(p.id,_)}for(let[p,_]of ua){if(o.has(p)){_.userData.ring.rotation.set(t*1.7,t*2.3,0);continue}Ot.burst(_.position,"#ff3d6e",30,11),It.scene.remove(_),ua.delete(p)}It.update(t,i,new Set(Bt.taken)),Ot.update(i,t);let{lite:l,post:c}=hn[Lt],h=t-dp>(l?0.15:0.09),d=s&&t-fp>(l?0.12:0.06);if(h)dp=t;if(d)fp=t;let u=innerWidth/Gi/(innerHeight/lr),g=a.filter((p)=>!p.bot);mn.forEach((p,_)=>{if(aM(p,t,i,u),p.mode==="orbit"||p.mode==="winner")return;let f=p.shown;if(!f)return;let m=p.mode==="chase"&&f.v>6&&!f.spin&&Math.cos(f.h-_t(Kt,f.s).h)<-0.3;if(Dh.set(p.id,m?(Dh.get(p.id)??0)+i:0),h)Tn.update(_,f,Bt,Dh.get(p.id)>0.8)});for(let p of g)Un.engine(p.id,Math.abs(p.v),p.boost>0,Bt.phase==="playing"||Bt.phase==="countdown",g.length);if(d)Tn.map(a);if(il&&!c)Ct.compile(It.scene,mn[0].cam);if(il=!1,hi)hi.render(i);else bp(null);if(s&&!document.hidden&&t>Hh)oM(n,t)}var da=0,nl=0,rl=0,xs=null;function oM(e,t){if(da+=Math.min(e,0.5),nl++,da<2)return;let n=da/nl;if(da=nl=0,rl=Math.round(1/n),!pp)return;if(Zn?n<0.041666666666666664:n<0.022222222222222223){xs=null;return}let i=Lt;if(xs&&n>xs.mean*0.92&&xs.quality===Lt&&!Zn)ci=xs.share,Zn=!0;else if(!Zn&&n<0.03225806451612903&&Lt<=1&&ci<1)Zn=!0;else{let s={mean:n,quality:Lt,share:ci};if(ci===1)ci=0.6;else if(Lt>0)Lt--,ci=1;else{if(Zn)return;Zn=!0}xs=s}if(Hh=t+1.5,Tp(),Lt!==i)Oh();else Bh()}var Tp=()=>{try{sessionStorage.setItem("kartGrafik",JSON.stringify({quality:Lt,share:ci,halfRate:Zn}))}catch{}};setInterval(()=>{let{width:e,height:t}=Ct.domElement,n=`Grafik (Q): ${hn[Lt].name} · ${e}×${t}${rl?` · ${rl} Bilder/s`:""}`,i=document.querySelector('[data-act="quality"]');if(i.textContent!==n)i.textContent=n},1000);var ma={sound(){if(!Un.ctx)Un.start();else Un.toggle();document.querySelector('[data-act="sound"]').textContent=Un.muted?"Ton an (M)":"Ton aus (M)"},quality(){pp=!1,ci=1,Zn=!1,Lt=(Lt+hn.length-1)%hn.length,Tp(),Oh(),Jn("status").textContent=`Grafik: ${hn[Lt].name}`,setTimeout(()=>Jn("status").textContent="",1500)},full(){if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.()}};for(let e of document.querySelectorAll("[data-act]"))e.onclick=()=>ma[e.dataset.act]();addEventListener("keydown",(e)=>{let t=e.key.toLowerCase();if(t==="m")ma.sound();if(t==="q")ma.quality();if(t==="f")ma.full()});Jn("start").onclick=Jn("next").onclick=()=>{if(!Un.ctx)ma.sound();vp({type:"start_round"})};Oh();yp();Ep();if(_s.has("debug"))window.__kart={sleds:Fn,renderer:Ct,get scene(){return It.scene},get bloom(){return li},get state(){return Bt},get views(){return mn},get tempo(){return{quality:Lt,share:ci,halfRate:Zn,rate:rl,delay:fa,jitter:tl}}};
