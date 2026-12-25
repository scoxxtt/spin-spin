(()=>{var _d=0,_u=1,vd=2;var pr=1,yd=2,da=3,zs=0,Pn=1,Ht=2,ys=0,pa=1,wn=2,vu=3,yu=4,Md=5;var mr=100,Sd=101,bd=102,Ed=103,Td=104,wd=200,Ad=201,Rd=202,Cd=203,Mu=204,Su=205,Id=206,Pd=207,Ld=208,Dd=209,Nd=210,Ud=211,Fd=212,Bd=213,Od=214,Xl=0,ql=1,Yl=2,Jr=3,Zl=4,Jl=5,$l=6,Kl=7,bu=0,Hd=1,zd=2,Ji=0,Eo=1,To=2,wo=3,Ao=4,Ro=5,Co=6,gr=7;var Eu=300,Ms=301,ks=302,Io=303,Po=304,Gi=1e3,zi=1001,Ql=1002,Sn=1003,Tc=1004;var Tu=1005;var kn=1006,kd=1007;var xr=1008;var si=1009,wu=1010,Au=1011,ma=1012,wc=1013,Di=1014,ni=1015,Cn=1016,Ac=1017,Rc=1018,_r=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,Ni=1023,Vi=1026,$i=1027,Cc=1028,Ic=1029,Gs=1030,Pc=1031;var Lc=1033,Lo=33776,Do=33777,No=33778,Uo=33779,Dc=35840,Nc=35841,Uc=35842,Fc=35843,Bc=36196,Oc=37492,Hc=37496,zc=37488,kc=37489,Fo=37490,Gc=37491,Vc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,Jc=37814,$c=37815,Kc=37816,Qc=37817,jc=37818,eh=37819,th=37820,nh=37821,ih=36492,sh=36494,rh=36495,ah=36283,oh=36284,Bo=36285,lh=36286;var Ja=2300,jl=2301,Vl=2302,au=2303,ou=2400,lu=2401,cu=2402;var Gd=3200;var ch=0,Vd=1,Ss="",mn="srgb",$a="srgb-linear",Ka="linear",Jt="srgb";var Wl=7680;var Wd=519,Xd=512,qd=513,Yd=514,Lu=515,Zd=516,Jd=517,Du=518,Nu=519,Uu=35044,hh=35048;var Fu="300 es",gi=2e3,$r=2001;function y0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var M0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(M0.Float16Array=Float16Array);function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $d(){let n=Qa("canvas");return n.style.display="block",n}var Rf={},Kr=null;function ja(...n){let e="THREE."+n.shift();Kr?Kr("log",e,...n):console.log(e,...n)}function Kd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function pt(...n){n=Kd(n);let e="THREE."+n.shift();if(Kr)Kr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function gt(...n){n=Kd(n);let e="THREE."+n.shift();if(Kr)Kr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ki(...n){let e=n.join(" ");e in Rf||(Rf[e]=!0,pt(...n))}function Qd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var jd={[Xl]:Xl,[Yl]:$l,[Zl]:Zl,[Jr]:Jl,[ql]:ql,[$l]:Yl,[Kl]:Kl,[Jl]:Jr},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Cf=1234567,Xa=Math.PI/180,Qr=180/Math.PI;function bs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Bu(n,e){return(n%e+e)%e}function b0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function E0(n,e,t){return n!==e?(t-n)/(e-n):0}function qa(n,e,t){return(1-t)*n+t*e}function T0(n,e,t,i){return qa(n,e,1-Math.exp(-t*i))}function w0(n,e=1){return e-Math.abs(Bu(n,e*2)-e)}function A0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function R0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function C0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function I0(n,e){return n+Math.random()*(e-n)}function P0(n){return n*(.5-Math.random())}function L0(n){n!==void 0&&(Cf=n);let e=Cf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function D0(n){return n*Xa}function N0(n){return n*Qr}function U0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function F0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Oo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function B0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),f=a((e+i)/2),p=r((e-i)/2),u=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*p,l*u,o*h);break;case"YZY":n.set(l*u,o*f,l*p,o*h);break;case"ZXZ":n.set(l*p,l*u,o*f,o*h);break;case"XZX":n.set(o*f,l*g,l*d,o*h);break;case"YXY":n.set(l*d,o*f,l*g,o*h);break;case"ZYZ":n.set(l*g,l*d,o*f,o*h);break;default:pt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ou(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Hu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Ui={DEG2RAD:Xa,RAD2DEG:Qr,generateUUID:bs,clamp:It,euclideanModulo:Bu,mapLinear:b0,inverseLerp:E0,lerp:qa,damp:T0,pingpong:w0,smoothstep:A0,smootherstep:R0,randInt:C0,randFloat:I0,randFloatSpread:P0,seededRandom:L0,degToRad:D0,radToDeg:N0,isPowerOfTwo:U0,ceilPowerOfTwo:F0,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:B0,normalize:Hu,denormalize:Ou},Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],f=i[s+2],p=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],y=r[a+3];if(p!==y||l!==u||h!==d||f!==g){let x=l*u+h*d+f*g+p*y;x<0&&(u=-u,d=-d,g=-g,y=-y,x=-x);let c=1-o;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);c=Math.sin(c*M)/T,o=Math.sin(o*M)/T,l=l*c+u*o,h=h*c+d*o,f=f*c+g*o,p=p*c+y*o}else{l=l*c+u*o,h=h*c+d*o,f=f*c+g*o,p=p*c+y*o;let M=1/Math.sqrt(l*l+h*h+f*f+p*p);l*=M,h*=M,f*=M,p*=M}}e[t]=l,e[t+1]=h,e[t+2]=f,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],f=i[s+3],p=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+f*p+l*d-h*u,e[t+1]=l*g+f*u+h*p-o*d,e[t+2]=h*g+f*d+o*u-l*p,e[t+3]=f*g-o*p-l*u-h*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(s/2),p=o(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*p+h*d*g,this._y=h*d*p-u*f*g,this._z=h*f*g+u*d*p,this._w=h*f*p-u*d*g;break;case"YXZ":this._x=u*f*p+h*d*g,this._y=h*d*p-u*f*g,this._z=h*f*g-u*d*p,this._w=h*f*p+u*d*g;break;case"ZXY":this._x=u*f*p-h*d*g,this._y=h*d*p+u*f*g,this._z=h*f*g+u*d*p,this._w=h*f*p-u*d*g;break;case"ZYX":this._x=u*f*p-h*d*g,this._y=h*d*p+u*f*g,this._z=h*f*g-u*d*p,this._w=h*f*p+u*d*g;break;case"YZX":this._x=u*f*p+h*d*g,this._y=h*d*p+u*f*g,this._z=h*f*g-u*d*p,this._w=h*f*p-u*d*g;break;case"XZY":this._x=u*f*p-h*d*g,this._y=h*d*p-u*f*g,this._z=h*f*g+u*d*p,this._w=h*f*p+u*d*g;break;default:pt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],f=t[6],p=t[10],u=i+o+p;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>p){let d=2*Math.sqrt(1+i-o-p);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>p){let d=2*Math.sqrt(1+o-i-p);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+p-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,f=t._w;return this._x=i*f+a*o+s*h-r*l,this._y=s*f+a*l+r*o-i*h,this._z=r*f+a*h+i*l-s*o,this._w=a*f-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,t=Math.sin(t*h)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(If.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(If.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),f=2*(o*t-r*s),p=2*(r*i-a*t);return this.x=t+l*h+a*p-o*f,this.y=i+l*f+o*h-r*p,this.z=s+l*p+r*f-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new q,If=new Hn,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],p=i[7],u=i[2],d=i[5],g=i[8],y=s[0],x=s[3],c=s[6],M=s[1],T=s[4],_=s[7],b=s[2],E=s[5],m=s[8];return r[0]=a*y+o*M+l*b,r[3]=a*x+o*T+l*E,r[6]=a*c+o*_+l*m,r[1]=h*y+f*M+p*b,r[4]=h*x+f*T+p*E,r[7]=h*c+f*_+p*m,r[2]=u*y+d*M+g*b,r[5]=u*x+d*T+g*E,r[8]=u*c+d*_+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8];return t*a*f-t*o*h-i*r*f+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],p=f*a-o*h,u=o*l-f*r,d=h*r-a*l,g=t*p+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=p*y,e[1]=(s*h-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=d*y,e[7]=(i*l-h*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nh.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nh.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nh=new St,Pf=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lf=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function O0(){let n={enabled:!0,workingColorSpace:$a,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?Ka:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[$a]:{primaries:e,whitePoint:i,transfer:Ka,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:Pf,fromXYZ:Lf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var Ot=O0();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ir,ec=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ir===void 0&&(Ir=Qa("canvas")),Ir.width=e.width,Ir.height=e.height;let s=Ir.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ir}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return pt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H0=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uh(s[a].image)):r.push(Uh(s[a]))}else r=Uh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Uh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ec.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(pt("Texture: Unable to serialize Texture."),{})}var z0=0,Fh=new q,Rn=class n extends Wi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=zi,s=zi,r=kn,a=xr,o=Ni,l=si,h=n.DEFAULT_ANISOTROPY,f=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=bs(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){pt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Eu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Gi:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Ql:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Gi:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Ql:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Eu;Rn.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],f=l[4],p=l[8],u=l[1],d=l[5],g=l[9],y=l[2],x=l[6],c=l[10];if(Math.abs(f-u)<.01&&Math.abs(p-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(p+y)<.1&&Math.abs(g+x)<.1&&Math.abs(h+d+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,_=(d+1)/2,b=(c+1)/2,E=(f+u)/4,m=(p+y)/4,S=(g+x)/4;return T>_&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=m/i):_>b?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=E/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=m/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(p-y)*(p-y)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(p-y)/M,this.z=(u-f)/M,this.w=Math.acos((h+d+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},tc=class extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends tc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},eo=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var nc=class extends Rn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,h,f,p,u,d,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,f,p,u,d,g,y,x)}set(e,t,i,s,r,a,o,l,h,f,p,u,d,g,y,x){let c=this.elements;return c[0]=e,c[4]=t,c[8]=i,c[12]=s,c[1]=r,c[5]=a,c[9]=o,c[13]=l,c[2]=h,c[6]=f,c[10]=p,c[14]=u,c[3]=d,c[7]=g,c[11]=y,c[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*f,d=a*p,g=o*f,y=o*p;t[0]=l*f,t[4]=-l*p,t[8]=h,t[1]=d+g*h,t[5]=u-y*h,t[9]=-o*l,t[2]=y-u*h,t[6]=g+d*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,d=l*p,g=h*f,y=h*p;t[0]=u+y*o,t[4]=g*o-d,t[8]=a*h,t[1]=a*p,t[5]=a*f,t[9]=-o,t[2]=d*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,d=l*p,g=h*f,y=h*p;t[0]=u-y*o,t[4]=-a*p,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*f,t[9]=y-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,d=a*p,g=o*f,y=o*p;t[0]=l*f,t[4]=g*h-d,t[8]=u*h+y,t[1]=l*p,t[5]=y*h+u,t[9]=d*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,d=a*h,g=o*l,y=o*h;t[0]=l*f,t[4]=y-u*p,t[8]=g*p+d,t[1]=p,t[5]=a*f,t[9]=-o*f,t[2]=-h*f,t[6]=d*p+g,t[10]=u-y*p}else if(e.order==="XZY"){let u=a*l,d=a*h,g=o*l,y=o*h;t[0]=l*f,t[4]=-p,t[8]=h*f,t[1]=u*p+y,t[5]=a*f,t[9]=d*p-g,t[2]=g*p-d,t[6]=o*f,t[10]=y*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k0,e,G0)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ls.crossVectors(i,oi),Ls.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ls.crossVectors(i,oi)),Ls.normalize(),ll.crossVectors(oi,Ls),s[0]=Ls.x,s[4]=ll.x,s[8]=oi.x,s[1]=Ls.y,s[5]=ll.y,s[9]=oi.y,s[2]=Ls.z,s[6]=ll.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],p=i[5],u=i[9],d=i[13],g=i[2],y=i[6],x=i[10],c=i[14],M=i[3],T=i[7],_=i[11],b=i[15],E=s[0],m=s[4],S=s[8],N=s[12],P=s[1],F=s[5],I=s[9],R=s[13],D=s[2],H=s[6],G=s[10],k=s[14],se=s[3],ee=s[7],re=s[11],ce=s[15];return r[0]=a*E+o*P+l*D+h*se,r[4]=a*m+o*F+l*H+h*ee,r[8]=a*S+o*I+l*G+h*re,r[12]=a*N+o*R+l*k+h*ce,r[1]=f*E+p*P+u*D+d*se,r[5]=f*m+p*F+u*H+d*ee,r[9]=f*S+p*I+u*G+d*re,r[13]=f*N+p*R+u*k+d*ce,r[2]=g*E+y*P+x*D+c*se,r[6]=g*m+y*F+x*H+c*ee,r[10]=g*S+y*I+x*G+c*re,r[14]=g*N+y*R+x*k+c*ce,r[3]=M*E+T*P+_*D+b*se,r[7]=M*m+T*F+_*H+b*ee,r[11]=M*S+T*I+_*G+b*re,r[15]=M*N+T*R+_*k+b*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],f=e[2],p=e[6],u=e[10],d=e[14],g=e[3],y=e[7],x=e[11],c=e[15],M=l*d-h*u,T=o*d-h*p,_=o*u-l*p,b=a*d-h*f,E=a*u-l*f,m=a*p-o*f;return t*(y*M-x*T+c*_)-i*(g*M-x*b+c*E)+s*(g*T-y*b+c*m)-r*(g*_-y*E+x*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],f=e[10];return t*(a*f-o*h)-i*(r*f-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],f=e[8],p=e[9],u=e[10],d=e[11],g=e[12],y=e[13],x=e[14],c=e[15],M=t*o-i*a,T=t*l-s*a,_=t*h-r*a,b=i*l-s*o,E=i*h-r*o,m=s*h-r*l,S=f*y-p*g,N=f*x-u*g,P=f*c-d*g,F=p*x-u*y,I=p*c-d*y,R=u*c-d*x,D=M*R-T*I+_*F+b*P-E*N+m*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/D;return e[0]=(o*R-l*I+h*F)*H,e[1]=(s*I-i*R-r*F)*H,e[2]=(y*m-x*E+c*b)*H,e[3]=(u*E-p*m-d*b)*H,e[4]=(l*P-a*R-h*N)*H,e[5]=(t*R-s*P+r*N)*H,e[6]=(x*_-g*m-c*T)*H,e[7]=(f*m-u*_+d*T)*H,e[8]=(a*I-o*P+h*S)*H,e[9]=(i*P-t*I-r*S)*H,e[10]=(g*E-y*_+c*M)*H,e[11]=(p*_-f*E-d*M)*H,e[12]=(o*N-a*F-l*S)*H,e[13]=(t*F-i*N+s*S)*H,e[14]=(y*T-g*b-x*M)*H,e[15]=(f*b-p*T+u*M)*H,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,f=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+i,f*l-s*a,0,h*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,f=a+a,p=o+o,u=r*h,d=r*f,g=r*p,y=a*f,x=a*p,c=o*p,M=l*h,T=l*f,_=l*p,b=i.x,E=i.y,m=i.z;return s[0]=(1-(y+c))*b,s[1]=(d+_)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(d-_)*E,s[5]=(1-(u+c))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(g+T)*m,s[9]=(x-M)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Pr.set(s[0],s[1],s[2]).length(),o=Pr.set(s[4],s[5],s[6]).length(),l=Pr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bi.copy(this);let h=1/a,f=1/o,p=1/l;return bi.elements[0]*=h,bi.elements[1]*=h,bi.elements[2]*=h,bi.elements[4]*=f,bi.elements[5]*=f,bi.elements[6]*=f,bi.elements[8]*=p,bi.elements[9]*=p,bi.elements[10]*=p,t.setFromRotationMatrix(bi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=gi,l=!1){let h=this.elements,f=2*r/(t-e),p=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===gi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===$r)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=p,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=gi,l=!1){let h=this.elements,f=2/(t-e),p=2/(i-s),u=-(t+e)/(t-e),d=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===gi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===$r)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=p,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Pr=new q,bi=new Nt,k0=new q(0,0,0),G0=new q(1,1,1),Ls=new q,ll=new q,oi=new q,Df=new Nt,Nf=new Hn,Ri=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],f=s[9],p=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:pt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Df.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Df,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nf.setFromEuler(this),this.setFromQuaternion(Nf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},V0=0,Uf=new q,Lr=new Hn,cs=new Nt,cl=new q,Na=new q,W0=new q,X0=new Hn,Ff=new q(1,0,0),Bf=new q(0,1,0),Of=new q(0,0,1),Hf={type:"added"},q0={type:"removed"},Dr={type:"childadded",child:null},Bh={type:"childremoved",child:null},Oh=!0,Hh=!0,Gn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new q,t=new Ri,i=new Hn,s=new q(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new St}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Oh,this.matrixWorldAutoUpdate=Hh,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.multiply(Lr),this}rotateOnWorldAxis(e,t){return Lr.setFromAxisAngle(e,t),this.quaternion.premultiply(Lr),this}rotateX(e){return this.rotateOnAxis(Ff,e)}rotateY(e){return this.rotateOnAxis(Bf,e)}rotateZ(e){return this.rotateOnAxis(Of,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ff,e)}translateY(e){return this.translateOnAxis(Bf,e)}translateZ(e){return this.translateOnAxis(Of,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?cl.copy(e):cl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(Na,cl,this.up):cs.lookAt(cl,Na,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),Lr.setFromRotationMatrix(cs),this.quaternion.premultiply(Lr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q0),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hf),Dr.child=e,this.dispatchEvent(Dr),Dr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,e,W0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Na,X0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let p=l[h];r(e.shapes,p)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),f=a(e.images),p=a(e.shapes),u=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),p.length>0&&(i.shapes=p),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hh=e}};Gn.DEFAULT_UP=new q(0,1,0);var Ge=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,i),c=this._getHandJoint(h,y);x!==null&&(c.matrix.fromArray(x.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=x.radius),c.visible=x!==null}let f=h.joints["index-finger-tip"],p=h.joints["thumb-tip"],u=f.position.distanceTo(p.position),d=.02,g=.005;h.inputState.pinching&&u>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ge;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ep={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ei={h:0,s:0,l:0},tr={h:0,s:0,l:0};function zh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ot.workingColorSpace){if(e=Bu(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=zh(a,r,e+1/3),this.g=zh(a,r,e),this.b=zh(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function i(r){r!==void 0&&parseFloat(r)<1&&pt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:pt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);pt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=ep[e.toLowerCase()];return i!==void 0?this.setHex(i,t):pt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Ot.workingToColorSpace(Yn.copy(this),e),Math.round(It(Yn.r*255,0,255))*65536+Math.round(It(Yn.g*255,0,255))*256+Math.round(It(Yn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let p=a-o;switch(h=f<=.5?p/(a+o):p/(2-a-o),a){case i:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-i)/p+2;break;case r:l=(i-s)/p+4;break}l/=6}return e.h=l,e.s=h,e.l=f,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=mn){Ot.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ei),this.setHSL(Ei.h+e,Ei.s+t,Ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ei),e.getHSL(tr),Ei.s===0&&(Ei.h=tr.h),tr.s===0&&(tr.h=Ei.h);let i=qa(Ei.h,tr.h,t),s=qa(Ei.s,tr.s,t),r=qa(Ei.l,tr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Ie;Ie.NAMES=ep;var no=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ci=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ti=new q,hs=new q,kh=new q,us=new q,Nr=new q,Ur=new q,zf=new q,Gh=new q,Vh=new q,Wh=new q,Xh=new rn,qh=new rn,Yh=new rn,ta=class n{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ti.subVectors(e,t),s.cross(Ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ti.subVectors(s,t),hs.subVectors(i,t),kh.subVectors(e,t);let a=Ti.dot(Ti),o=Ti.dot(hs),l=Ti.dot(kh),h=hs.dot(hs),f=hs.dot(kh),p=a*h-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,d=(h*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,us.x),l.addScaledVector(a,us.y),l.addScaledVector(o,us.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Xh,r.x),a.addScaledVector(qh,r.y),a.addScaledVector(Yh,r.z),a}static isFrontFacing(e,t,i,s){return Ti.subVectors(i,t),hs.subVectors(e,t),Ti.cross(hs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Ti.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Nr.subVectors(s,i),Ur.subVectors(r,i),Gh.subVectors(e,i);let l=Nr.dot(Gh),h=Ur.dot(Gh);if(l<=0&&h<=0)return t.copy(i);Vh.subVectors(e,s);let f=Nr.dot(Vh),p=Ur.dot(Vh);if(f>=0&&p<=f)return t.copy(s);let u=l*p-f*h;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Nr,a);Wh.subVectors(e,r);let d=Nr.dot(Wh),g=Ur.dot(Wh);if(g>=0&&d<=g)return t.copy(r);let y=d*h-l*g;if(y<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Ur,o);let x=f*g-d*p;if(x<=0&&p-f>=0&&d-g>=0)return zf.subVectors(r,s),o=(p-f)/(p-f+(d-g)),t.copy(s).addScaledVector(zf,o);let c=1/(x+y+u);return a=y*c,o=u*c,t.copy(i).addScaledVector(Nr,a).addScaledVector(Ur,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=wi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wi):wi.fromBufferAttribute(r,a),wi.applyMatrix4(e.matrixWorld),this.expandByPoint(wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hl.copy(i.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,wi),wi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ua),ul.subVectors(this.max,Ua),Fr.subVectors(e.a,Ua),Br.subVectors(e.b,Ua),Or.subVectors(e.c,Ua),!Zh(Z0,Fr,Br,Or,ul)))return!1;Ds.subVectors(Br,Fr),Ns.subVectors(Or,Br),nr.subVectors(Fr,Or);let t=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-nr.z,nr.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,nr.z,0,-nr.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-nr.y,nr.x,0];return Zh(t,Fr,Br,Or,ul)?(fl.crossVectors(Ds,Ns),t=[fl.x,fl.y,fl.z],Zh(t,Fr,Br,Or,ul)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new q,new q,new q,new q,new q,new q,new q,new q],wi=new q,hl=new Xi,Fr=new q,Br=new q,Or=new q,Ds=new q,Ns=new q,nr=new q,Ua=new q,ul=new q,fl=new q,ir=new q,Z0=[1,0,0,0,1,0,0,0,1];function Zh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ir.fromArray(n,r);let o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=e.dot(ir),h=t.dot(ir),f=i.dot(ir);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var In=new q,dl=new Se,J0=0,sn=class extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Uu,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.array)}};var or=class extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var lr=class extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}},$0=new Xi,Fa=new q,Jh=new q,qi=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fa.subVectors(e,this.center);let t=Fa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Fa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fa.copy(e.center).add(Jh)),this.expandByPoint(Fa.copy(e.center).sub(Jh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},K0=0,mi=new Nt,$h=new Gn,Hr=new q,li=new Xi,Ba=new Xi,Oi=new q,pl=new q,ml=new q,At=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(y0(e)?lr:or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new St().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,i){return mi.makeTranslation(e,t,i),this.applyMatrix4(mi),this}scale(e,t,i){return mi.makeScale(e,t,i),this.applyMatrix4(mi),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&pt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(pl.addVectors(this.boundingBox.min,li.min),ml.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(pl),this.boundingBox.expandByPoint(ml)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ba.setFromBufferAttribute(o),this.morphTargetsRelative?(pl.addVectors(li.min,Ba.min),ml.addVectors(li.max,Ba.max),li.expandByPoint(pl),li.expandByPoint(ml)):(li.expandByPoint(Ba.min),li.expandByPoint(Ba.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Oi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Oi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)Oi.fromBufferAttribute(o,h),l&&(Hr.fromBufferAttribute(e,h),Oi.add(Hr)),s=Math.max(s,i.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new q,l[N]=new q;let f=new q,p=new q,u=new q,d=new Se,g=new Se,y=new Se,x=new q,c=new q;function M(N,P,F){h[N]=h[P]=h[F]=1,f.fromBufferAttribute(i,N),p.fromBufferAttribute(i,P),u.fromBufferAttribute(i,F),d.fromBufferAttribute(r,N),g.fromBufferAttribute(r,P),y.fromBufferAttribute(r,F),p.sub(f),u.sub(f),g.sub(d),y.sub(d);let I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(x.copy(p).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(I),c.copy(u).multiplyScalar(g.x).addScaledVector(p,-y.x).multiplyScalar(I),o[N].add(x),o[P].add(x),o[F].add(x),l[N].add(c),l[P].add(c),l[F].add(c))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,P=T.length;N<P;++N){let F=T[N],I=F.start,R=F.count;for(let D=I,H=Math.min(e.count,I+R);D<H;D+=3)M(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new q,b=new q,E=new q,m=new q;function S(N){E.fromBufferAttribute(s,N),m.copy(E);let P=o[N];_.copy(P),_.sub(E.multiplyScalar(E.dot(P))).normalize(),_.lengthSq()===0&&(Math.abs(m.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(m,_).normalize()),b.crossVectors(m,P);let I=b.dot(l[N])<0?-1:1;a.setXYZW(N,_.x,_.y,_.z,I)}for(let N=0,P=i.count;N<P;++N)h[N]&&S(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,h=new q,f=new q,p=new q;if(e)for(let u=0,d=e.count;u<d;u+=3){let g=e.getX(u+0),y=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),h.fromBufferAttribute(i,x),o.add(f),l.add(f),h.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),p.subVectors(s,r),f.cross(p),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Oi.fromBufferAttribute(e,t),Oi.normalize(),e.setXYZ(t,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function e(o,l){let h=o.array,f=o.itemSize,p=o.normalized,u=new h.constructor(l.length*f),d=0,g=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*f;for(let c=0;c<f;c++)u[g++]=h[d++]}return new sn(u,f,p)}if(this.index===null)return pt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let f=0,p=h.length;f<p;f++){let u=h[f],d=e(u,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let p=0,u=h.length;p<u;p++){let d=h[p];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(t))}let r=e.morphAttributes;for(let h in r){let f=[],p=r[h];for(let u=0,d=p.length;u<d;u++)f.push(p[u].clone(t));this.morphAttributes[h]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,f=a.length;h<f;h++){let p=a[h];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},io=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function kf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=bs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ti=new q,na=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyMatrix4(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.applyNormalMatrix(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ti.fromBufferAttribute(this,t),ti.transformDirection(e),this.setXYZ(t,ti.x,ti.y,ti.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ja("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ja("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ou(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hu(e,this.data.array)}},Kh=new q,Q0=new q,j0=new St,Ai=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Kh.subVectors(i,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||j0.getNormalMatrix(e),s=this.coplanarPoint(Kh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},em=0,Ii=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=pa,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Su,this.blendEquation=mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wl,this.stencilZFail=Wl,this.stencilZPass=Wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){pt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){pt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ai().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ia=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zr,Oa=new q,kr=new q,Gr=new q,Vr=new Se,Ha=new Se,tp=new Nt,gl=new q,za=new q,xl=new q,Gf=new Se,Qh=new Se,Vf=new Se,so=class extends Gn{constructor(e=new ia){if(super(),this.isSprite=!0,this.type="Sprite",zr===void 0){zr=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new io(t,5);zr.setIndex([0,1,2,0,2,3]),zr.setAttribute("position",new na(i,3,0,!1)),zr.setAttribute("uv",new na(i,2,3,!1))}this.geometry=zr,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),kr.setFromMatrixScale(this.matrixWorld),tp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&kr.multiplyScalar(-Gr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;_l(gl.set(-.5,-.5,0),Gr,a,kr,s,r),_l(za.set(.5,-.5,0),Gr,a,kr,s,r),_l(xl.set(.5,.5,0),Gr,a,kr,s,r),Gf.set(0,0),Qh.set(1,0),Vf.set(1,1);let o=e.ray.intersectTriangle(gl,za,xl,!1,Oa);if(o===null&&(_l(za.set(-.5,.5,0),Gr,a,kr,s,r),Qh.set(0,1),o=e.ray.intersectTriangle(gl,xl,za,!1,Oa),o===null))return;let l=e.ray.origin.distanceTo(Oa);l<e.near||l>e.far||t.push({distance:l,point:Oa.clone(),uv:ta.getInterpolation(Oa,gl,za,xl,Gf,Qh,Vf,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function _l(n,e,t,i,s,r){Vr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ha.x=r*Vr.x-s*Vr.y,Ha.y=s*Vr.x+r*Vr.y):Ha.copy(Vr),n.copy(e),n.x+=Ha.x,n.y+=Ha.y,n.applyMatrix4(tp)}var ds=new q,jh=new q,vl=new q,yl=new q,sa=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ds)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ds.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ds.copy(this.origin).addScaledVector(this.direction,t),ds.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){jh.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),yl.copy(this.origin).sub(jh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vl),o=yl.dot(this.direction),l=-yl.dot(vl),h=yl.lengthSq(),f=Math.abs(1-a*a),p,u,d,g;if(f>0)if(p=a*l-o,u=a*o-l,g=r*f,p>=0)if(u>=-g)if(u<=g){let y=1/f;p*=y,u*=y,d=p*(p+a*u+2*o)+u*(a*p+u+2*l)+h}else u=r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+h;else u=-r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+h;else u<=-g?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+h):u<=g?(p=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+u*(u+2*l)+h);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),d=-p*p+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(jh).addScaledVector(vl,u),d}intersectSphere(e,t){if(e.radius<0)return null;ds.subVectors(e.center,this.origin);let i=ds.dot(this.direction),s=ds.dot(ds)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,f=1/this.direction.y,p=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,l=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,l=(e.min.z-u.z)*p),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ds)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,p=e.x-a.x,u=e.y-a.y,d=e.z-a.z,g=t.x-a.x,y=t.y-a.y,x=t.z-a.z,c=i.x-a.x,M=i.y-a.y,T=i.z-a.z,_=Math.abs(l),b=Math.abs(h),E=Math.abs(f),m,S,N,P,F,I,R,D,H,G,k,se;if(_>=b&&_>=E?(N=l,I=p,H=g,se=c,l>=0?(m=h,S=f,P=u,F=d,R=y,D=x,G=M,k=T):(m=f,S=h,P=d,F=u,R=x,D=y,G=T,k=M)):b>=E?(N=h,I=u,H=y,se=M,h>=0?(m=f,S=l,P=d,F=p,R=x,D=g,G=T,k=c):(m=l,S=f,P=p,F=d,R=g,D=x,G=c,k=T)):(N=f,I=d,H=x,se=T,f>=0?(m=l,S=h,P=p,F=u,R=g,D=y,G=c,k=M):(m=h,S=l,P=u,F=p,R=y,D=g,G=M,k=c)),N===0)return null;let ee=m/N,re=S/N,ce=1/N,be=P-ee*I,Oe=F-re*I,de=R-ee*H,Ae=D-re*H,De=G-ee*se,qe=k-re*se,Ne=De*Ae-qe*de,tt=be*qe-Oe*De,Tt=de*Oe-Ae*be;if(s){if(Ne<0||tt<0||Tt<0)return null}else if((Ne<0||tt<0||Tt<0)&&(Ne>0||tt>0||Tt>0))return null;let V=Ne+tt+Tt;if(V===0)return null;let Y=ce*(Ne*I+tt*H+Tt*se);return(V>0?Y<0:Y>0)?null:this.at(Y/V,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Wf=new Nt,sr=new sa,Ml=new qi,Xf=new q,Sl=new q,bl=new q,El=new q,qf=new q,Yf=new q,Zf=new q,Tl=new Se,wl=new Se,Al=new Se,eu=new rn,Rl=new rn,Jf=new q,Cl=new q,He=class extends Gn{constructor(e=new At,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Rl.setScalar(0);for(let h=0,f=a.length;h<f;h++){let p=l[h];p!==0&&(eu.fromBufferAttribute(a[h],t),o?Rl.addScaledVector(eu,p):Rl.addScaledVector(eu.sub(i),p))}i.add(Rl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(r),sr.copy(e.ray).recast(e.near),!(Ml.containsPoint(sr.origin)===!1&&(sr.intersectSphere(Ml,Xf)===null||sr.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Wf.copy(r).invert(),sr.copy(e.ray).applyMatrix4(Wf),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,sr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,p=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],c=a[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let _=M,b=T;_<b;_+=3){let E=o.getX(_),m=o.getX(_+1),S=o.getX(_+2);s=Il(this,c,e,i,h,f,p,E,m,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let x=g,c=y;x<c;x+=3){let M=o.getX(x),T=o.getX(x+1),_=o.getX(x+2);s=Il(this,a,e,i,h,f,p,M,T,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],c=a[x.materialIndex],M=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let _=M,b=T;_<b;_+=3){let E=_,m=_+1,S=_+2;s=Il(this,c,e,i,h,f,p,E,m,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let x=g,c=y;x<c;x+=3){let M=x,T=x+1,_=x+2;s=Il(this,a,e,i,h,f,p,M,T,_),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function tm(n,e,t,i,s,r,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===zs,o),l===null)return null;Cl.copy(o),Cl.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Cl);return h<t.near||h>t.far?null:{distance:h,point:Cl.clone(),object:n}}function Il(n,e,t,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Sl),n.getVertexAttribute("position",l,bl),n.getVertexAttribute("position",h,El);let f=tm(n,e,t,i,Sl,bl,El,Jf);if(f){let p=new q;ta.getBarycoord(Jf,Sl,bl,El,p),s&&(n.getVertexAttribute("uv",o,Tl),n.getVertexAttribute("uv",l,wl),n.getVertexAttribute("uv",h,Al),f.uv=new Se().addScaledVector(Tl,p.x).addScaledVector(wl,p.y).addScaledVector(Al,p.z)),r&&(n.getVertexAttribute("uv1",o,Tl),n.getVertexAttribute("uv1",l,wl),n.getVertexAttribute("uv1",h,Al),f.uv1=new Se().addScaledVector(Tl,p.x).addScaledVector(wl,p.y).addScaledVector(Al,p.z)),a&&(n.getVertexAttribute("normal",o,qf),n.getVertexAttribute("normal",l,Yf),n.getVertexAttribute("normal",h,Zf),f.normal=new q().addScaledVector(qf,p.x).addScaledVector(Yf,p.y).addScaledVector(Zf,p.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new q,materialIndex:0};ta.getNormal(Sl,bl,El,u.normal),f.face=u,f.barycoord=p}return f}var ro=class extends Rn{constructor(e=null,t=1,i=1,s,r,a,o,l,h=Sn,f=Sn,p,u){super(null,a,o,l,h,f,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ra=class extends sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Wr=new Nt,$f=new Nt,Pl=[],Kf=new Xi,nm=new Nt,ka=new He,Ga=new qi,cr=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,nm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wr),Kf.copy(e.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Kf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Wr),Ga.copy(e.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Ga)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ga.copy(this.boundingSphere),Ga.applyMatrix4(i),e.ray.intersectsSphere(Ga)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),$f.multiplyMatrices(i,Wr),ka.matrixWorld=$f,ka.raycast(e,Pl);for(let a=0,o=Pl.length;a<o;a++){let l=Pl[a];l.instanceId=r,l.object=this,t.push(l)}Pl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ro(new Float32Array(s*this.count),s,this.count,Cc,ni));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rr=new qi,im=new Se(.5,.5),Ll=new q,Fs=class{constructor(e=new Ai,t=new Ai,i=new Ai,s=new Ai,r=new Ai,a=new Ai){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=gi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],f=r[4],p=r[5],u=r[6],d=r[7],g=r[8],y=r[9],x=r[10],c=r[11],M=r[12],T=r[13],_=r[14],b=r[15];if(s[0].setComponents(h-a,d-f,c-g,b-M).normalize(),s[1].setComponents(h+a,d+f,c+g,b+M).normalize(),s[2].setComponents(h+o,d+p,c+y,b+T).normalize(),s[3].setComponents(h-o,d-p,c-y,b-T).normalize(),i)s[4].setComponents(l,u,x,_).normalize(),s[5].setComponents(h-l,d-u,c-x,b-_).normalize();else if(s[4].setComponents(h-l,d-u,c-x,b-_).normalize(),t===gi)s[5].setComponents(h+l,d+u,c+x,b+_).normalize();else if(t===$r)s[5].setComponents(l,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(e){rr.center.set(0,0,0);let t=im.distanceTo(e.center);return rr.radius=.7071067811865476+t,rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ll.x=s.normal.x>0?e.max.x:e.min.x,Ll.y=s.normal.y>0?e.max.y:e.min.y,Ll.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qf=new Nt,ic=class n{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Qf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fs),i[s].setFromProjectionMatrix(Qf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Fs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var aa=class extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sc=new q,rc=new q,jf=new Nt,Va=new sa,Dl=new qi,tu=new q,ed=new q,ac=class extends Gn{constructor(e=new At,t=new aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)sc.fromBufferAttribute(t,s-1),rc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=sc.distanceTo(rc);e.setAttribute("lineDistance",new ot(i,1))}else pt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;jf.copy(s).invert(),Va.copy(e.ray).applyMatrix4(jf);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=d,x=g-1;y<x;y+=h){let c=f.getX(y),M=f.getX(y+1),T=Nl(this,e,Va,l,c,M,y);T&&t.push(T)}if(this.isLineLoop){let y=f.getX(g-1),x=f.getX(d),c=Nl(this,e,Va,l,y,x,g-1);c&&t.push(c)}}else{let d=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=d,x=g-1;y<x;y+=h){let c=Nl(this,e,Va,l,y,y+1,y);c&&t.push(c)}if(this.isLineLoop){let y=Nl(this,e,Va,l,g-1,d,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(sc.fromBufferAttribute(o,s),rc.fromBufferAttribute(o,r),t.distanceSqToSegment(sc,rc,tu,ed)>i)return;tu.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(tu);if(!(h<e.near||h>e.far))return{distance:h,point:ed.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var td=new q,nd=new q,ao=class extends ac{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)td.fromBufferAttribute(t,s),nd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+td.distanceTo(nd);e.setAttribute("lineDistance",new ot(i,1))}else pt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oc=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new Nt,hu=new sa,Ul=new qi,Fl=new q,oa=class extends Gn{constructor(e=new At,t=new oc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(s),Ul.radius+=r,e.ray.intersectsSphere(Ul)===!1)return;id.copy(s).invert(),hu.copy(e.ray).applyMatrix4(id);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=u,y=d;g<y;g++){let x=h.getX(g);Fl.fromBufferAttribute(p,x),sd(Fl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),d=Math.min(p.count,a.start+a.count);for(let g=u,y=d;g<y;g++)Fl.fromBufferAttribute(p,g),sd(Fl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function sd(n,e,t,i,s,r,a){let o=hu.distanceSqToPoint(n);if(o<t){let l=new q;hu.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var oo=class extends Rn{constructor(e=[],t=Ms,i,s,r,a,o,l,h,f){super(e,t,i,s,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ms=class extends Rn{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends Rn{constructor(e,t,i=Di,s,r,a,o=Sn,l=Sn,h,f=Vi,p=1){if(f!==Vi&&f!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends gs{constructor(e,t=Di,i=Ms,s,r,a=Sn,o=Sn,l,h=Vi){let f={width:e,height:e,depth:1},p=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,h),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class n extends At{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],f=[],p=[],u=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2));function g(y,x,c,M,T,_,b,E,m,S,N){let P=_/m,F=b/S,I=_/2,R=b/2,D=E/2,H=m+1,G=S+1,k=0,se=0,ee=new q;for(let re=0;re<G;re++){let ce=re*F-R;for(let be=0;be<H;be++){let Oe=be*P-I;ee[y]=Oe*M,ee[x]=ce*T,ee[c]=D,h.push(ee.x,ee.y,ee.z),ee[y]=0,ee[x]=0,ee[c]=E>0?1:-1,f.push(ee.x,ee.y,ee.z),p.push(be/m),p.push(1-re/S),k+=1}}for(let re=0;re<S;re++)for(let ce=0;ce<m;ce++){let be=u+ce+H*re,Oe=u+ce+H*(re+1),de=u+(ce+1)+H*(re+1),Ae=u+(ce+1)+H*re;l.push(be,Oe,Ae),l.push(Oe,de,Ae),se+=6}o.addGroup(d,se,N),d+=se,u+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var xs=class n extends At{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new q,f=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let d=i+p/t*s;h.x=e*Math.cos(d),h.y=e*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vt=class n extends At{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],p=[],u=[],d=[],g=0,y=[],x=i/2,c=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function M(){let _=new q,b=new q,E=0,m=(t-e)/i;for(let S=0;S<=r;S++){let N=[],P=S/r,F=P*(t-e)+e;for(let I=0;I<=s;I++){let R=I/s,D=R*l+o,H=Math.sin(D),G=Math.cos(D);b.x=F*H,b.y=-P*i+x,b.z=F*G,p.push(b.x,b.y,b.z),_.set(H,m,G).normalize(),u.push(_.x,_.y,_.z),d.push(R,1-P),N.push(g++)}y.push(N)}for(let S=0;S<s;S++)for(let N=0;N<r;N++){let P=y[N][S],F=y[N+1][S],I=y[N+1][S+1],R=y[N][S+1];(e>0||N!==0)&&(f.push(P,F,R),E+=3),(t>0||N!==r-1)&&(f.push(F,I,R),E+=3)}h.addGroup(c,E,0),c+=E}function T(_){let b=g,E=new Se,m=new q,S=0,N=_===!0?e:t,P=_===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,x*P,0),u.push(0,P,0),d.push(.5,.5),g++;let F=g;for(let I=0;I<=s;I++){let D=I/s*l+o,H=Math.cos(D),G=Math.sin(D);m.x=N*G,m.y=x*P,m.z=N*H,p.push(m.x,m.y,m.z),u.push(0,P,0),E.x=H*.5+.5,E.y=G*.5*P+.5,d.push(E.x,E.y),g++}for(let I=0;I<s;I++){let R=b+I,D=F+I;_===!0?f.push(D,D+1,R):f.push(D+1,D,R),S+=3}h.addGroup(c,S,_===!0?1:2),c+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yi=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class n extends At{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),f(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new q,_=new q,b=new q;for(let E=0;E<t.length;E+=3)d(t[E+0],T),d(t[E+1],_),d(t[E+2],b),l(T,_,b,M)}function l(M,T,_,b){let E=b+1,m=[];for(let S=0;S<=E;S++){m[S]=[];let N=M.clone().lerp(_,S/E),P=T.clone().lerp(_,S/E),F=E-S;for(let I=0;I<=F;I++)I===0&&S===E?m[S][I]=N:m[S][I]=N.clone().lerp(P,I/F)}for(let S=0;S<E;S++)for(let N=0;N<2*(E-S)-1;N++){let P=Math.floor(N/2);N%2===0?(u(m[S][P+1]),u(m[S+1][P]),u(m[S][P])):(u(m[S][P+1]),u(m[S+1][P+1]),u(m[S+1][P]))}}function h(M){let T=new q;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(M),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function f(){let M=new q;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let _=x(M)/2/Math.PI+.5,b=c(M)/Math.PI+.5;a.push(_,1-b)}g(),p()}function p(){for(let M=0;M<a.length;M+=6){let T=a[M+0],_=a[M+2],b=a[M+4],E=Math.max(T,_,b),m=Math.min(T,_,b);E>.9&&m<.1&&(T<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,T){let _=M*3;T.x=e[_+0],T.y=e[_+1],T.z=e[_+2]}function g(){let M=new q,T=new q,_=new q,b=new q,E=new Se,m=new Se,S=new Se;for(let N=0,P=0;N<r.length;N+=9,P+=6){M.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),_.set(r[N+6],r[N+7],r[N+8]),E.set(a[P+0],a[P+1]),m.set(a[P+2],a[P+3]),S.set(a[P+4],a[P+5]),b.copy(M).add(T).add(_).divideScalar(3);let F=x(b);y(E,P+0,M,F),y(m,P+2,T,F),y(S,P+4,_,F)}}function y(M,T,_,b){b<0&&M.x===1&&(a[T]=M.x-1),_.x===0&&_.z===0&&(a[T]=b/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function c(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new q,s=[],r=[],a=[],o=new q,l=new Nt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new q)}r[0]=new q,a[0]=new q;let h=Number.MAX_VALUE,f=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=h&&(h=f,i.set(1,0,0)),p<=h&&(h=p,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(It(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(It(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},la=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*f-d*p+this.aX,h=u*p+d*f+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lc=class extends la{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,f,p){let u=(a-r)/h-(o-r)/(h+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+p)+(l-o)/p;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var rd=new q,ad=new q,nu=new zu,iu=new zu,su=new zu,Pi=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new q){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,f;this.closed||o>0?h=s[(o-1)%r]:(ad.subVectors(s[0],s[1]).add(s[0]),h=ad);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(p),d),y=Math.pow(p.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),nu.initNonuniformCatmullRom(h.x,p.x,u.x,f.x,g,y,x),iu.initNonuniformCatmullRom(h.y,p.y,u.y,f.y,g,y,x),su.initNonuniformCatmullRom(h.z,p.z,u.z,f.z,g,y,x)}else this.curveType==="catmullrom"&&(nu.initCatmullRom(h.x,p.x,u.x,f.x,this.tension),iu.initCatmullRom(h.y,p.y,u.y,f.y,this.tension),su.initCatmullRom(h.z,p.z,u.z,f.z,this.tension));return i.set(nu.calc(l),iu.calc(l),su.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new q().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function od(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function sm(n,e){let t=1-n;return t*t*e}function rm(n,e){return 2*(1-n)*n*e}function am(n,e){return n*n*e}function Ya(n,e,t,i){return sm(n,e)+rm(n,t)+am(n,i)}function om(n,e){let t=1-n;return t*t*t*e}function lm(n,e){let t=1-n;return 3*t*t*n*e}function cm(n,e){return 3*(1-n)*n*n*e}function hm(n,e){return n*n*n*e}function Za(n,e,t,i,s){return om(n,e)+lm(n,t)+cm(n,i)+hm(n,s)}var uo=class extends ci{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cc=class extends ci{constructor(e=new q,t=new q,i=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Za(e,s.x,r.x,a.x,o.x),Za(e,s.y,r.y,a.y,o.y),Za(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends ci{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xi=class extends ci{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new q){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends ci{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends ci{constructor(e=new q,t=new q,i=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new q){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ya(e,s.x,r.x,a.x),Ya(e,s.y,r.y,a.y),Ya(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],f=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return i.set(od(o,l.x,h.x,f.x,p.x),od(o,l.y,h.y,f.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},hc=Object.freeze({__proto__:null,ArcCurve:lc,CatmullRomCurve3:Pi,CubicBezierCurve:uo,CubicBezierCurve3:cc,EllipseCurve:la,LineCurve:fo,LineCurve3:xi,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),uc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let f=l[h];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new hc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},hi=class extends uc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fo(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new po(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new uo(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+h,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new la(e,t,i,s,r,a,o,l);if(this.curves.length>0){let p=h.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(h);let f=h.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},un=class extends hi{constructor(e){super(e),this.uuid=bs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new hi().fromJSON(s))}return this}};function um(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=np(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=gm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,p=l;for(let u=t;u<s;u+=t){let d=n[u],g=n[u+1];d<o&&(o=d),g<l&&(l=g),d>f&&(f=d),g>p&&(p=g)}h=Math.max(f-o,p-l),h=h!==0?32767/h:0}return xo(r,a,t,o,l,h,0),a}function np(n,e,t,i,s){let r;if(s===Am(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ld(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ld(a/i|0,n[a],n[a+1],r);return r&&ca(r,r.next)&&(vo(r),r=r.next),r}function hr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ca(t,t.next)||Mn(t.prev,t,t.next)===0)){if(vo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Mm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?dm(n,i,s,r):fm(n)){e.push(l.i,n.i,h.i),vo(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=pm(hr(n),e),xo(n,e,t,i,s,r,2)):a===2&&mm(n,e,t,i,s,r):xo(hr(n),e,t,i,s,r,1);break}}}function fm(n){let e=n.prev,t=n,i=n.next;if(Mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,f=Math.min(s,r,a),p=Math.min(o,l,h),u=Math.max(s,r,a),d=Math.max(o,l,h),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=p&&g.y<=d&&Wa(s,o,r,l,a,h,g.x,g.y)&&Mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function dm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,f=s.y,p=r.y,u=a.y,d=Math.min(o,l,h),g=Math.min(f,p,u),y=Math.max(o,l,h),x=Math.max(f,p,u),c=uu(d,g,e,t,i),M=uu(y,x,e,t,i),T=n.prevZ,_=n.nextZ;for(;T&&T.z>=c&&_&&_.z<=M;){if(T.x>=d&&T.x<=y&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Wa(o,f,l,p,h,u,T.x,T.y)&&Mn(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=d&&_.x<=y&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&Wa(o,f,l,p,h,u,_.x,_.y)&&Mn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=c;){if(T.x>=d&&T.x<=y&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Wa(o,f,l,p,h,u,T.x,T.y)&&Mn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=M;){if(_.x>=d&&_.x<=y&&_.y>=g&&_.y<=x&&_!==s&&_!==a&&Wa(o,f,l,p,h,u,_.x,_.y)&&Mn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function pm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!ca(i,s)&&sp(i,t,t.next,s)&&_o(i,s)&&_o(s,i)&&(e.push(i.i,t.i,s.i),vo(t),vo(t.next),t=n=s),t=t.next}while(t!==n);return hr(t)}function mm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Em(a,o)){let l=rp(a,o);a=hr(a,a.next),l=hr(l,l.next),xo(a,e,t,i,s,r,0),xo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function gm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,h=np(n,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(bm(h))}s.sort(xm);for(let r=0;r<s.length;r++)t=_m(s[r],t);return t}function xm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function _m(n,e){let t=vm(n,e);if(!t)return e;let i=rp(t,n);return hr(i,i.next),hr(t,t.next)}function vm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(ca(n,t))return t;do{if(ca(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let p=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>r&&(r=p,a=t.x<t.next.x?t:t.next,p===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,h=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&ip(s<h?i:r,s,l,h,s<h?r:i,s,t.x,t.y)){let p=Math.abs(s-t.y)/(i-t.x);_o(t,n)&&(p<f||p===f&&(t.x>a.x||t.x===a.x&&ym(a,t)))&&(a=t,f=p)}t=t.next}while(t!==o);return a}function ym(n,e){return Mn(n.prev,n,e.prev)<0&&Mn(e.next,n,n.next)<0}function Mm(n,e,t,i){let s=n;do s.z===0&&(s.z=uu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function uu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function bm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ip(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Wa(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ip(n,e,t,i,s,r,a,o)}function Em(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Tm(n,e)&&(_o(n,e)&&_o(e,n)&&wm(n,e)&&(Mn(n.prev,n,e.prev)||Mn(n,e.prev,e))||ca(n,e)&&Mn(n.prev,n,n.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ca(n,e){return n.x===e.x&&n.y===e.y}function sp(n,e,t,i){let s=Ol(Mn(n,e,t)),r=Ol(Mn(n,e,i)),a=Ol(Mn(t,i,n)),o=Ol(Mn(t,i,e));return!!(s!==r&&a!==o||s===0&&Bl(n,t,e)||r===0&&Bl(n,i,e)||a===0&&Bl(t,n,i)||o===0&&Bl(t,e,i))}function Bl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ol(n){return n>0?1:n<0?-1:0}function Tm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&sp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _o(n,e){return Mn(n.prev,n,n.next)<0?Mn(n,e,n.next)>=0&&Mn(n,n.prev,e)>=0:Mn(n,e,n.prev)<0||Mn(n,n.next,e)<0}function wm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function rp(n,e){let t=fu(n.i,n.x,n.y),i=fu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ld(n,e,t,i){let s=fu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Am(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var du=class{static triangulate(e,t,i=2){return um(e,t,i)}},ar=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];cd(e),hd(i,e);let a=e.length;t.forEach(cd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,hd(i,t[l]);let o=du.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var gn=class n extends At{constructor(e=new un([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,c=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Rm,T,_=!1,b,E,m,S;if(c){T=c.getSpacedPoints(f),_=!0,u=!1;let te=c.isCatmullRomCurve3?c.closed:!1;b=c.computeFrenetFrames(f,te),E=new q,m=new q,S=new q}u||(x=0,d=0,g=0,y=0);let N=o.extractPoints(h),P=N.shape,F=N.holes;!ar.isClockWise(P)&&(P=P.reverse());for(let te=0,Q=F.length;te<Q;te++){let X=F[te];ar.isClockWise(X)&&(F[te]=X.reverse())}function R(te){let X=10000000000000001e-36,ie=te[0];for(let Z=1;Z<=te.length;Z++){let ne=Z%te.length,oe=te[ne],_e=oe.x-ie.x,Ue=oe.y-ie.y,st=_e*_e+Ue*Ue,j=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(ie.x),Math.abs(ie.y)),Qt=X*j*j;if(st<=Qt){te.splice(ne,1),Z--;continue}ie=oe}}R(P),F.forEach(R);let D=F.length,H=P;for(let te=0;te<D;te++){let Q=F[te];P=P.concat(Q)}function G(te,Q,X){return Q||gt("ExtrudeGeometry: vec does not exist"),te.clone().addScaledVector(Q,X)}let k=P.length;function se(te,Q,X){let ie,Z,ne,oe=te.x-Q.x,_e=te.y-Q.y,Ue=X.x-te.x,st=X.y-te.y,j=oe*oe+_e*_e,Qt=oe*st-_e*Ue;if(Math.abs(Qt)>Number.EPSILON){let Rt=Math.sqrt(j),jt=Math.sqrt(Ue*Ue+st*st),Be=Q.x-_e/Rt,cn=Q.y+oe/Rt,Ke=X.x-st/jt,Qe=X.y+Ue/jt,U=((Ke-Be)*st-(Qe-cn)*Ue)/(oe*st-_e*Ue);ie=Be+oe*U-te.x,Z=cn+_e*U-te.y;let C=ie*ie+Z*Z;if(C<=2)return new Se(ie,Z);ne=Math.sqrt(C/2)}else{let Rt=!1;oe>Number.EPSILON?Ue>Number.EPSILON&&(Rt=!0):oe<-Number.EPSILON?Ue<-Number.EPSILON&&(Rt=!0):Math.sign(_e)===Math.sign(st)&&(Rt=!0),Rt?(ie=-_e,Z=oe,ne=Math.sqrt(j)):(ie=oe,Z=_e,ne=Math.sqrt(j/2))}return new Se(ie/ne,Z/ne)}let ee=[];for(let te=0,Q=H.length,X=Q-1,ie=te+1;te<Q;te++,X++,ie++)X===Q&&(X=0),ie===Q&&(ie=0),ee[te]=se(H[te],H[X],H[ie]);let re=[],ce,be=ee.concat();for(let te=0,Q=D;te<Q;te++){let X=F[te];ce=[];for(let ie=0,Z=X.length,ne=Z-1,oe=ie+1;ie<Z;ie++,ne++,oe++)ne===Z&&(ne=0),oe===Z&&(oe=0),ce[ie]=se(X[ie],X[ne],X[oe]);re.push(ce),be=be.concat(ce)}let Oe;if(x===0)Oe=ar.triangulateShape(H,F);else{let te=[],Q=[];for(let X=0;X<x;X++){let ie=X/x,Z=d*Math.cos(ie*Math.PI/2),ne=g*Math.sin(ie*Math.PI/2)+y;for(let oe=0,_e=H.length;oe<_e;oe++){let Ue=G(H[oe],ee[oe],ne);tt(Ue.x,Ue.y,-Z),ie===0&&te.push(Ue)}for(let oe=0,_e=D;oe<_e;oe++){let Ue=F[oe];ce=re[oe];let st=[];for(let j=0,Qt=Ue.length;j<Qt;j++){let Rt=G(Ue[j],ce[j],ne);tt(Rt.x,Rt.y,-Z),ie===0&&st.push(Rt)}ie===0&&Q.push(st)}}Oe=ar.triangulateShape(te,Q)}let de=Oe.length,Ae=g+y;for(let te=0;te<k;te++){let Q=u?G(P[te],be[te],Ae):P[te];_?(m.copy(b.normals[0]).multiplyScalar(Q.x),E.copy(b.binormals[0]).multiplyScalar(Q.y),S.copy(T[0]).add(m).add(E),tt(S.x,S.y,S.z)):tt(Q.x,Q.y,0)}for(let te=1;te<=f;te++)for(let Q=0;Q<k;Q++){let X=u?G(P[Q],be[Q],Ae):P[Q];_?(m.copy(b.normals[te]).multiplyScalar(X.x),E.copy(b.binormals[te]).multiplyScalar(X.y),S.copy(T[te]).add(m).add(E),tt(S.x,S.y,S.z)):tt(X.x,X.y,p/f*te)}for(let te=x-1;te>=0;te--){let Q=te/x,X=d*Math.cos(Q*Math.PI/2),ie=g*Math.sin(Q*Math.PI/2)+y;for(let Z=0,ne=H.length;Z<ne;Z++){let oe=G(H[Z],ee[Z],ie);tt(oe.x,oe.y,p+X)}for(let Z=0,ne=F.length;Z<ne;Z++){let oe=F[Z];ce=re[Z];for(let _e=0,Ue=oe.length;_e<Ue;_e++){let st=G(oe[_e],ce[_e],ie);_?tt(st.x,st.y+T[f-1].y,T[f-1].x+X):tt(st.x,st.y,p+X)}}}De(),qe();function De(){let te=s.length/3;if(u){let Q=0,X=k*Q;for(let ie=0;ie<de;ie++){let Z=Oe[ie];Tt(Z[2]+X,Z[1]+X,Z[0]+X)}Q=f+x*2,X=k*Q;for(let ie=0;ie<de;ie++){let Z=Oe[ie];Tt(Z[0]+X,Z[1]+X,Z[2]+X)}}else{for(let Q=0;Q<de;Q++){let X=Oe[Q];Tt(X[2],X[1],X[0])}for(let Q=0;Q<de;Q++){let X=Oe[Q];Tt(X[0]+k*f,X[1]+k*f,X[2]+k*f)}}i.addGroup(te,s.length/3-te,0)}function qe(){let te=s.length/3,Q=0;Ne(H,Q),Q+=H.length;for(let X=0,ie=F.length;X<ie;X++){let Z=F[X];Ne(Z,Q),Q+=Z.length}i.addGroup(te,s.length/3-te,1)}function Ne(te,Q){let X=te.length;for(;--X>=0;){let ie=X,Z=X-1;Z<0&&(Z=te.length-1);for(let ne=0,oe=f+x*2;ne<oe;ne++){let _e=k*ne,Ue=k*(ne+1),st=Q+ie+_e,j=Q+Z+_e,Qt=Q+Z+Ue,Rt=Q+ie+Ue;V(st,j,Qt,Rt)}}}function tt(te,Q,X){l.push(te),l.push(Q),l.push(X)}function Tt(te,Q,X){Y(te),Y(Q),Y(X);let ie=s.length/3,Z=M.generateTopUV(i,s,ie-3,ie-2,ie-1);xe(Z[0]),xe(Z[1]),xe(Z[2])}function V(te,Q,X,ie){Y(te),Y(Q),Y(ie),Y(Q),Y(X),Y(ie);let Z=s.length/3,ne=M.generateSideWallUV(i,s,Z-6,Z-3,Z-2,Z-1);xe(ne[0]),xe(ne[1]),xe(ne[3]),xe(ne[1]),xe(ne[2]),xe(ne[3])}function Y(te){s.push(l[te*3+0]),s.push(l[te*3+1]),s.push(l[te*3+2])}function xe(te){r.push(te.x),r.push(te.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Cm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new hc[s.type]().fromJSON(s)),new n(i,e.options)}},Rm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],f=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(h,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],f=e[i*3+1],p=e[i*3+2],u=e[s*3],d=e[s*3+1],g=e[s*3+2],y=e[r*3],x=e[r*3+1],c=e[r*3+2];return Math.abs(o-f)<Math.abs(a-h)?[new Se(a,1-l),new Se(h,1-p),new Se(u,1-g),new Se(y,1-c)]:[new Se(o,1-l),new Se(f,1-p),new Se(d,1-g),new Se(x,1-c)]}};function Cm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _s=class n extends ho{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},ur=class n extends At{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],f=1/t,p=new q,u=new Se,d=new q,g=new q,y=new q,x=0,c=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,c=e[M+1].y-e[M].y,d.x=c*1,d.y=-x,d.z=c*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=e[M+1].x-e[M].x,c=e[M+1].y-e[M].y,d.x=c*1,d.y=-x,d.z=c*0,g.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(g)}for(let M=0;M<=t;M++){let T=i+M*f*s,_=Math.sin(T),b=Math.cos(T);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*_,p.y=e[E].y,p.z=e[E].x*b,a.push(p.x,p.y,p.z),u.x=M/t,u.y=E/(e.length-1),o.push(u.x,u.y);let m=l[3*E+0]*_,S=l[3*E+1],N=l[3*E+0]*b;h.push(m,S,N)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let _=T+M*e.length,b=_,E=_+e.length,m=_+e.length+1,S=_+1;r.push(b,E,S),r.push(m,S,E)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},fr=class n extends ho{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yt=class n extends At{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,f=l+1,p=e/o,u=t/l,d=[],g=[],y=[],x=[];for(let c=0;c<f;c++){let M=c*u-a;for(let T=0;T<h;T++){let _=T*p-r;g.push(_,-M,0),y.push(0,0,1),x.push(T/o),x.push(1-c/l)}}for(let c=0;c<l;c++)for(let M=0;M<o;M++){let T=M+h*c,_=M+h*(c+1),b=M+1+h*(c+1),E=M+1+h*c;d.push(T,_,E),d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Li=class n extends At{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],f=[],p=e,u=(t-e)/s,d=new q,g=new Se;for(let y=0;y<=s;y++){for(let x=0;x<=i;x++){let c=r+x/i*a;d.x=p*Math.cos(c),d.y=p*Math.sin(c),l.push(d.x,d.y,d.z),h.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,f.push(g.x,g.y)}p+=u}for(let y=0;y<s;y++){let x=y*(i+1);for(let c=0;c<i;c++){let M=c+x,T=M,_=M+i+1,b=M+i+2,E=M+1;o.push(T,_,E),o.push(_,b,E)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var xn=class n extends At{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,f=[],p=new q,u=new q,d=[],g=[],y=[],x=[];for(let c=0;c<=i;c++){let M=[],T=c/i,_=a+T*o,b=e*Math.cos(_),E=Math.sqrt(e*e-b*b),m=0;c===0&&a===0?m=.5/t:c===i&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let N=S/t,P=s+N*r;p.x=-E*Math.cos(P),p.y=b,p.z=E*Math.sin(P),g.push(p.x,p.y,p.z),u.copy(p).normalize(),y.push(u.x,u.y,u.z),x.push(N+m,1-T),M.push(h++)}f.push(M)}for(let c=0;c<i;c++)for(let M=0;M<t;M++){let T=f[c][M+1],_=f[c][M],b=f[c+1][M],E=f[c+1][M+1];(c!==0||a>0)&&d.push(T,_,E),(c!==i-1||l<Math.PI)&&d.push(_,b,E)}this.setIndex(d),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _n=class n extends At{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],h=[],f=[],p=[],u=new q,d=new q,g=new q;for(let y=0;y<=i;y++){let x=a+y/i*o;for(let c=0;c<=s;c++){let M=c/s*r;d.x=(e+t*Math.cos(x))*Math.cos(M),d.y=(e+t*Math.cos(x))*Math.sin(M),d.z=t*Math.sin(x),h.push(d.x,d.y,d.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(d,u).normalize(),f.push(g.x,g.y,g.z),p.push(c/s),p.push(y/i)}}for(let y=1;y<=i;y++)for(let x=1;x<=s;x++){let c=(s+1)*y+x-1,M=(s+1)*(y-1)+x-1,T=(s+1)*(y-1)+x,_=(s+1)*y+x;l.push(c,M,_),l.push(M,T,_)}this.setIndex(l),this.setAttribute("position",new ot(h,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vn=class n extends At{constructor(e=new mo(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,l=new q,h=new Se,f=new q,p=[],u=[],d=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ot(p,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function y(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),M(),c()}function x(T){f=e.getPointAt(T/t,f);let _=a.normals[T],b=a.binormals[T];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,S=Math.sin(m),N=-Math.cos(m);l.x=N*_.x+S*b.x,l.y=N*_.y+S*b.y,l.z=N*_.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,p.push(o.x,o.y,o.z)}}function c(){for(let T=1;T<=t;T++)for(let _=1;_<=s;_++){let b=(s+1)*(T-1)+(_-1),E=(s+1)*T+(_-1),m=(s+1)*T+_,S=(s+1)*(T-1)+_;g.push(b,E,S),g.push(E,m,S)}}function M(){for(let T=0;T<=t;T++)for(let _=0;_<=s;_++)h.x=T/t,h.y=_/s,d.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new hc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function vr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ud(s))s.isRenderTargetTexture?(pt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=vr(n[t]);for(let s in i)e[s]=i[s]}return e}function ud(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Im(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ku(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var Es={clone:vr,merge:Jn},Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new q().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new St().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ha=class extends nn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ch,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var fc=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Hl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Bs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ou,endingEnd:ou}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lu:r=e,o=2*t-i;break;case cu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case lu:a=e,l=2*i-t;break;case cu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,f=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-t)/(s-t),y=g*g,x=y*g,c=-u*x+2*u*y-u*g,M=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*g+1,T=(-1-d)*x+(1.5+d)*y+.5*g,_=d*x-d*y;for(let b=0;b!==o;++b)r[b]=c*a[f+b]+M*a[h+b]+T*a[l+b]+_*a[p+b];return r}},mc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=(i-t)/(s-t),p=1-f;for(let u=0;u!==o;++u)r[u]=a[h+u]*p+a[l+u]*f;return r}},gc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends Bs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,f=this.inTangents,p=this.outTangents;if(!f||!p){let g=(i-t)/(s-t),y=1-g;for(let x=0;x!==o;++x)r[x]=a[h+x]*y+a[l+x]*g;return r}let u=o*2,d=e-1;for(let g=0;g!==o;++g){let y=a[h+g],x=a[l+g],c=d*u+g*2,M=p[c],T=p[c+1],_=e*u+g*2,b=f[_],E=f[_+1],m=Nm(i,t,M,b,s);r[g]=ap(m,y,T,E,x)}return r}};function ap(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Dm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Nm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=ap(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Dm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ui=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xr(t,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Xr(e.times,Array),values:Xr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Hl(e.settings)&&(i.settings={inTangents:Xr(e.settings.inTangents,Array),outTangents:Xr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ja:t=this.InterpolantFactoryMethodDiscrete;break;case jl:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break;case au:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return pt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ja;case this.InterpolantFactoryMethodLinear:return jl;case this.InterpolantFactoryMethodSmooth:return Vl;case this.InterpolantFactoryMethodBezier:return au}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Hl(this.settings)&&(fd(this.settings.inTangents,e),fd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Hl(this.settings)&&(dd(this.settings.inTangents,e),dd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(gt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(gt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){gt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){gt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&S0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){gt("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],f=e[o+1];if(h!==f&&(o!==1||h!==e[0]))if(s)l=!0;else{let p=o*i,u=p-i,d=p+i;for(let g=0;g!==i;++g){let y=t[p+g];if(y!==t[u+g]||y!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let p=o*i,u=a*i;for(let d=0;d!==i;++d)t[u+d]=t[p+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Hl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function fd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function dd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=jl;var Os=class extends ui{constructor(e,t,i){super(e,t,i)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Ja;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};_c.prototype.ValueTypeName="color";var vc=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};vc.prototype.ValueTypeName="number";var yc=class extends Bs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let f=h+o;h!==f;h+=4)Hn.slerpFlat(r,0,a,h-o,a,h,l);return r}},yo=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new yc(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Hs=class extends ui{constructor(e,t,i){super(e,t,i)}};Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=Ja;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends ui{constructor(e,t,i,s){super(e,t,i,s)}};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,p){return h.push(f,p),this},this.removeHandler=function(f){let p=h.indexOf(f);return p!==-1&&h.splice(p,2),this},this.getHandler=function(f){for(let p=0,u=h.length;p<u;p+=2){let d=h[p],g=h[p+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},op=new Sc,bc=class{constructor(e){this.manager=e!==void 0?e:op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ua=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},vs=class extends ua{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ru=new Nt,pd=new q,md=new q,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fs,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;pd.setFromMatrixPosition(e.matrixWorld),t.position.copy(pd),md.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(md),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===$r||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},zl=new q,kl=new Hn,Hi=new q,So=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zl,kl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,Hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(zl,kl,Hi),Hi.x===1&&Hi.y===1&&Hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zl,kl,Hi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new q,gd=new Se,xd=new Se,An=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Qr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Qr*2*Math.atan(Math.tan(Xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Us.x,Us.y).multiplyScalar(-e/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Us.x,Us.y).multiplyScalar(-e/Us.z)}getViewSize(e,t){return this.getViewBounds(e,gd,xd),t.subVectors(xd,gd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var pu=class extends Mo{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends ua{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},dr=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},mu=class extends Mo{constructor(){super(new dr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new mu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qr=-90,Yr=1,fa=class extends Gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(qr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new An(qr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new An(qr,Yr,e,t);a.layers=this.layers,this.add(a);let o=new An(qr,Yr,e,t);o.layers=this.layers,this.add(o);let l=new An(qr,Yr,e,t);l.layers=this.layers,this.add(l);let h=new An(qr,Yr,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,f]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(p,u,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ec=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Um.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Um(){this._document.hidden===!1&&this.reset()}var Gu="\\[\\]\\.:\\/",Fm=new RegExp("["+Gu+"]","g"),Vu="[^"+Gu+"]",Bm="[^"+Gu.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Vu),Hm=/(WCOD+)?/.source.replace("WCOD",Bm),zm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vu),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vu),Gm=new RegExp("^"+Om+Hm+zm+km+"$"),Vm=["material","materials","bones","map"],Gl=["__proto__","constructor","prototype"],gu=class{constructor(e,t,i){let s=i||hn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},hn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(e){let t=Gm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){pt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Gl.includes(i)||Gl.includes(t.objectIndex)||Gl.includes(s)||Gl.includes(r)){gt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===h){h=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;gt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){gt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=gu;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ay=new Float32Array(1);var xu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Wu(n,e,t,i){let s=Wm(i);switch(t){case Iu:return n*e;case Cc:return n*e/s.components*s.byteLength;case Ic:return n*e/s.components*s.byteLength;case Gs:return n*e*2/s.components*s.byteLength;case Pc:return n*e*2/s.components*s.byteLength;case Pu:return n*e*3/s.components*s.byteLength;case Ni:return n*e*4/s.components*s.byteLength;case Lc:return n*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nc:case Fc:return Math.max(n,16)*Math.max(e,8)/4;case Dc:case Uc:return Math.max(n,8)*Math.max(e,8)/2;case Bc:case Oc:case zc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Fo:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case th:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ih:case sh:case rh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ah:case oh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bo:case lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wm(n){switch(n){case si:case wu:return{byteLength:1,components:1};case ma:case Au:case Cn:return{byteLength:2,components:1};case Ac:case Rc:return{byteLength:2,components:4};case Di:case wc:case ni:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?pt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Jm(n){let e=new WeakMap;function t(l,h){let f=l.array,p=l.usage,u=f.byteLength,d=n.createBuffer();n.bindBuffer(h,d),n.bufferData(h,f,p),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:d,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,f){let p=h.array,u=h.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,p);else{u.sort(s);let d=0;for(let g=1;g<u.length;g++){let y=u[d],x=u[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++d,u[d]=x)}u.length=d+1;for(let g=0,y=u.length;g<y;g++){let x=u[g];n.bufferSubData(f,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=e.get(l);(!p||p.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,h),f.version=l.version}}return{get:r,remove:a,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,Qm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jm=`#ifdef USE_ALPHAMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
}`,Bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Og=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kg=`#ifdef USE_ANISOTROPY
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
#endif`,Gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wg=`BlinnPhongMaterial material;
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
#endif`,Jg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,fx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ox=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vx=`#ifdef USE_TRANSMISSION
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
#endif`,Wx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$x=`uniform sampler2D t2D;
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
}`,e1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t1=`#include <common>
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
}`,n1=`#if DEPTH_PACKING == 3200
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
}`,i1=`#define DISTANCE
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
}`,s1=`#define DISTANCE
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
}`,r1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,a1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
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
}`,l1=`uniform vec3 diffuse;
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
}`,c1=`#include <common>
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#define LAMBERT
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
}`,f1=`#define LAMBERT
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
}`,d1=`#define MATCAP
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
}`,p1=`#define MATCAP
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
}`,m1=`#define NORMAL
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
}`,g1=`#define NORMAL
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
}`,x1=`#define PHONG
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
}`,_1=`#define PHONG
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
}`,v1=`#define STANDARD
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
}`,y1=`#define STANDARD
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
}`,M1=`#define TOON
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
}`,S1=`#define TOON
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
}`,b1=`uniform float size;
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
}`,E1=`uniform vec3 diffuse;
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
}`,T1=`#include <common>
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
}`,w1=`uniform vec3 color;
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
}`,A1=`uniform float rotation;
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
}`,R1=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:$m,alphahash_pars_fragment:Km,alphamap_fragment:Qm,alphamap_pars_fragment:jm,alphatest_fragment:eg,alphatest_pars_fragment:tg,aomap_fragment:ng,aomap_pars_fragment:ig,batching_pars_vertex:sg,batching_vertex:rg,begin_vertex:ag,beginnormal_vertex:og,bsdfs:lg,iridescence_fragment:cg,bumpmap_pars_fragment:hg,clipping_planes_fragment:ug,clipping_planes_pars_fragment:fg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:pg,color_fragment:mg,color_pars_fragment:gg,color_pars_vertex:xg,color_vertex:_g,common:vg,defaultnormal_vertex:yg,displacementmap_pars_vertex:Mg,displacementmap_vertex:Sg,emissivemap_fragment:bg,emissivemap_pars_fragment:Eg,colorspace_fragment:Tg,colorspace_pars_fragment:wg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Ig,envmap_physical_pars_fragment:kg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ng,fog_pars_fragment:Ug,gradientmap_pars_fragment:Fg,lightmap_pars_fragment:Bg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Hg,lights_pars_begin:zg,lights_toon_fragment:Gg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Wg,lights_phong_pars_fragment:Xg,lights_physical_fragment:qg,lights_physical_pars_fragment:Yg,lights_fragment_begin:Zg,lights_fragment_maps:Jg,lights_fragment_end:$g,lightprobes_pars_fragment:Kg,logdepthbuf_fragment:Qg,logdepthbuf_pars_fragment:jg,logdepthbuf_pars_vertex:ex,logdepthbuf_vertex:tx,map_fragment:nx,map_pars_fragment:ix,map_particle_fragment:sx,map_particle_pars_fragment:rx,metalnessmap_fragment:ax,metalnessmap_pars_fragment:ox,morphinstance_vertex:lx,morphcolor_vertex:cx,morphnormal_vertex:hx,morphtarget_pars_vertex:ux,morphtarget_vertex:fx,normal_fragment_begin:dx,normal_fragment_maps:px,normal_pars_fragment:mx,normal_pars_vertex:gx,normal_vertex:xx,normalmap_pars_fragment:_x,clearcoat_normal_fragment_begin:vx,clearcoat_normal_fragment_maps:yx,clearcoat_pars_fragment:Mx,iridescence_pars_fragment:Sx,opaque_fragment:bx,packing:Ex,premultiplied_alpha_fragment:Tx,project_vertex:wx,dithering_fragment:Ax,dithering_pars_fragment:Rx,roughnessmap_fragment:Cx,roughnessmap_pars_fragment:Ix,shadowmap_pars_fragment:Px,shadowmap_pars_vertex:Lx,shadowmap_vertex:Dx,shadowmask_pars_fragment:Nx,skinbase_vertex:Ux,skinning_pars_vertex:Fx,skinning_vertex:Bx,skinnormal_vertex:Ox,specularmap_fragment:Hx,specularmap_pars_fragment:zx,tonemapping_fragment:kx,tonemapping_pars_fragment:Gx,transmission_fragment:Vx,transmission_pars_fragment:Wx,uv_pars_fragment:Xx,uv_pars_vertex:qx,uv_vertex:Yx,worldpos_vertex:Zx,background_vert:Jx,background_frag:$x,backgroundCube_vert:Kx,backgroundCube_frag:Qx,cube_vert:jx,cube_frag:e1,depth_vert:t1,depth_frag:n1,distance_vert:i1,distance_frag:s1,equirect_vert:r1,equirect_frag:a1,linedashed_vert:o1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:h1,meshlambert_vert:u1,meshlambert_frag:f1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:x1,meshphong_frag:_1,meshphysical_vert:v1,meshphysical_frag:y1,meshtoon_vert:M1,meshtoon_frag:S1,points_vert:b1,points_frag:E1,shadow_vert:T1,shadow_frag:w1,sprite_vert:A1,sprite_frag:R1},ko=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:vr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:ys});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===xr&&(t.minFilter=kn),new fa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},ph=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fa(1,10,null),this._boxMesh=new He(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ms||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function mh(n,e,t){return new ko(n,{minFilter:xr,generateMipmaps:e,type:Cn,colorSpace:$a,depthBuffer:t})}function _a(n,e,t){return new nn({name:n,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:Pn,blending:ys,depthTest:!1,depthWrite:!1})}function lp(n){return _a(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function cp(n){return _a(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C1=256,hp=256,I1=512,Yu=class{constructor(e){this._cubeMapGenerator=new ph(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oo(6/r),16),C1),o=Math.min(2*a,hp),l=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=mh(a,!1,!1),i.texture.minFilter=kn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P1());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ms||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Oo(s),hp),I1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P1(){return _a("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var et={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Qi={basic:{uniforms:Jn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Jn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Jn([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Jn([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Jn([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Jn([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Jn([et.points,et.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Jn([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Jn([et.common,et.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Jn([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Jn([et.sprite,et.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Jn([et.common,et.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Jn([et.lights,et.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Qi.physical={uniforms:Jn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var fh={r:0,b:0,g:0},L1=new Nt,Ip=new St;Ip.set(-1,0,0,0,1,0,0,0,1);function D1(n,e,t,i,s,r){let a=new Ie(0),o=s===!0?0:1,l,h,f=null,p=0,u=null,d=new WeakMap,g=null;function y(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let m=E.mapping;(m===Ms||m===ks||m===Io||m===Po)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(b):E=e.get(E)}return E}function x(b){let E=b.background,m=d.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(b,m));let S=b.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==S){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new Yu(n)),m.renderTarget=g.fromTexture(E,S,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function c(b){let E=!1,m=y(b);m===null?T(a,o):m&&m.isColor&&(T(m,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,E){let m=y(E);m&&m.isCubeTexture?(h===void 0&&(h=new He(new Tn(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:vr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,N,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(L1.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Ip),h.material.toneMapped=Ot.getTransfer(m.colorSpace)!==Jt,(f!==m||p!==m.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=m,p=m.version,u=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new He(new Yt(2,2),new nn({name:"BackgroundMaterial",uniforms:vr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(m.colorSpace)!==Jt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||p!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=m,p=m.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,E){b.getRGB(fh,ku(n)),t.buffers.color.setClear(fh.r,fh.g,fh.b,E,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:c,addToRenderList:M,dispose:_}}function N1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(F,I,R,D,H){let G=!1,k=p(F,D,R,I);r!==k&&(r=k,h(r.object)),G=d(F,D,R,H),G&&g(F,D,R,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,_(F,I,R,D),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function l(){return n.createVertexArray()}function h(F){return n.bindVertexArray(F)}function f(F){return n.deleteVertexArray(F)}function p(F,I,R,D){let H=D.wireframe===!0,G=i[I.id];G===void 0&&(G={},i[I.id]=G);let k=F.isInstancedMesh===!0?F.id:0,se=G[k];se===void 0&&(se={},G[k]=se);let ee=se[R.id];ee===void 0&&(ee={},se[R.id]=ee);let re=ee[H];return re===void 0&&(re=u(l()),ee[H]=re),re}function u(F){let I=[],R=[],D=[];for(let H=0;H<t;H++)I[H]=0,R[H]=0,D[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:D,object:F,attributes:{},index:null}}function d(F,I,R,D){let H=r.attributes,G=I.attributes,k=0,se=R.getAttributes();for(let ee in se)if(se[ee].location>=0){let ce=H[ee],be=G[ee];if(be===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(be=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(be=F.instanceColor)),ce===void 0||ce.attribute!==be||be&&ce.data!==be.data)return!0;k++}return r.attributesNum!==k||r.index!==D}function g(F,I,R,D){let H={},G=I.attributes,k=0,se=R.getAttributes();for(let ee in se)if(se[ee].location>=0){let ce=G[ee];ce===void 0&&(ee==="instanceMatrix"&&F.instanceMatrix&&(ce=F.instanceMatrix),ee==="instanceColor"&&F.instanceColor&&(ce=F.instanceColor));let be={};be.attribute=ce,ce&&ce.data&&(be.data=ce.data),H[ee]=be,k++}r.attributes=H,r.attributesNum=k,r.index=D}function y(){let F=r.newAttributes;for(let I=0,R=F.length;I<R;I++)F[I]=0}function x(F){c(F,0)}function c(F,I){let R=r.newAttributes,D=r.enabledAttributes,H=r.attributeDivisors;R[F]=1,D[F]===0&&(n.enableVertexAttribArray(F),D[F]=1),H[F]!==I&&(n.vertexAttribDivisor(F,I),H[F]=I)}function M(){let F=r.newAttributes,I=r.enabledAttributes;for(let R=0,D=I.length;R<D;R++)I[R]!==F[R]&&(n.disableVertexAttribArray(R),I[R]=0)}function T(F,I,R,D,H,G,k){k===!0?n.vertexAttribIPointer(F,I,R,H,G):n.vertexAttribPointer(F,I,R,D,H,G)}function _(F,I,R,D){y();let H=D.attributes,G=R.getAttributes(),k=I.defaultAttributeValues;for(let se in G){let ee=G[se];if(ee.location>=0){let re=H[se];if(re===void 0&&(se==="instanceMatrix"&&F.instanceMatrix&&(re=F.instanceMatrix),se==="instanceColor"&&F.instanceColor&&(re=F.instanceColor)),re!==void 0){let ce=re.normalized,be=re.itemSize,Oe=e.get(re);if(Oe===void 0)continue;let de=Oe.buffer,Ae=Oe.type,De=Oe.bytesPerElement,qe=Ae===n.INT||Ae===n.UNSIGNED_INT||re.gpuType===wc;if(re.isInterleavedBufferAttribute){let Ne=re.data,tt=Ne.isInterleavedBuffer===!0?Ne.stride:Ne.itemSize,Tt=re.offset;if(Ne.isInstancedInterleavedBuffer||Ne.isInstancedBufferAttribute){for(let V=0;V<ee.locationSize;V++)c(ee.location+V,Ne.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ne.meshPerAttribute*Ne.count)}else for(let V=0;V<ee.locationSize;V++)x(ee.location+V);n.bindBuffer(n.ARRAY_BUFFER,de);for(let V=0;V<ee.locationSize;V++)T(ee.location+V,be/ee.locationSize,Ae,ce,tt*De,(Tt+be/ee.locationSize*V)*De,qe)}else{if(re.isInstancedBufferAttribute){for(let Ne=0;Ne<ee.locationSize;Ne++)c(ee.location+Ne,re.meshPerAttribute);F.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ne=0;Ne<ee.locationSize;Ne++)x(ee.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Ne=0;Ne<ee.locationSize;Ne++)T(ee.location+Ne,be/ee.locationSize,Ae,ce,be*De,be/ee.locationSize*Ne*De,qe)}}else if(k!==void 0){let ce=k[se];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(ee.location,ce);break;case 3:n.vertexAttrib3fv(ee.location,ce);break;case 4:n.vertexAttrib4fv(ee.location,ce);break;default:n.vertexAttrib1fv(ee.location,ce)}}}}M()}function b(){N();for(let F in i){let I=i[F];for(let R in I){let D=I[R];for(let H in D){let G=D[H];for(let k in G)f(G[k].object),delete G[k];delete D[H]}}delete i[F]}}function E(F){if(i[F.id]===void 0)return;let I=i[F.id];for(let R in I){let D=I[R];for(let H in D){let G=D[H];for(let k in G)f(G[k].object),delete G[k];delete D[H]}}delete i[F.id]}function m(F){for(let I in i){let R=i[I];for(let D in R){let H=R[D];if(H[F.id]===void 0)continue;let G=H[F.id];for(let k in G)f(G[k].object),delete G[k];delete H[F.id]}}}function S(F){for(let I in i){let R=i[I],D=F.isInstancedMesh===!0?F.id:0,H=R[D];if(H!==void 0){for(let G in H){let k=H[G];for(let se in k)f(k[se].object),delete k[se];delete H[G]}delete R[D],Object.keys(R).length===0&&delete i[I]}}}function N(){P(),a=!0,r!==s&&(r=s,h(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:x,disableUnusedAttributes:M}}function U1(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function o(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let d=0;d<f;d++)u+=h[d];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function F1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Ni&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==si&&m!==ni&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",f=l(h);f!==h&&(pt("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&pt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&pt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),c=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:c,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:_,maxSamples:b,samples:E}}function B1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ai,o=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let d=p.length!==0||u||i!==0||s;return s=u,i=p.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=f(p,u,0)},this.setState=function(p,u,d){let g=p.clippingPlanes,y=p.clipIntersection,x=p.clipShadows,c=n.get(p);if(!s||g===null||g.length===0||r&&!x)r?f(null):h();else{let M=r?0:i,T=M*4,_=c.clippingState||null;l.value=_,_=f(g,u,T,d);for(let b=0;b!==T;++b)_[b]=t[b];c.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(p,u,d,g){let y=p!==null?p.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let c=d+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<c)&&(x=new Float32Array(c));for(let T=0,_=d;T!==y;++T,_+=4)a.copy(p[T]).applyMatrix4(M,o),a.normal.toArray(x,_),x[_+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var up=256,O1=3,z1=20,Pp=256,Lp=16,k1=3,G1=new q,V1=new Ie,xa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ph(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=G1}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(V1));let x=new fa(i,s,f);return x.position.copy(o),x.update(l,e),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(up,Oo(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===ks?this._setSize(e.image.length===0?up:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=mh(e,!1,!1),i=Math.log2(e)-O1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=W1(),this._integrationMaterial=X1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Lp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-k1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Pp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=q1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function W1(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pp}u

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
	`)}function X1(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lp}},`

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
	`)}function q1(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${z1}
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
	`)}function Y1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Io||d===Po)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new ko(g.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",h),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Io||d===Po,y=d===Ms||d===ks;if(g||y){let x=t.get(u),c=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==c)return i===null&&(i=new xa(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return g&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new xa(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,d){return d===Io?u.mapping=Ms:d===Po&&(u.mapping=ks),u}function l(u){let d=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&d++;return d===g}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:p}}function Z1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ki("WebGLRenderer: "+i+" extension not supported."),s}}}function J1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function f(g){let y=g.attributes;for(let x in y)e.update(y[x],n.ARRAY_BUFFER)}function p(g){let y=g.index,x=g.attributes.position,c=0;if(x===void 0)return;let M=y!==null?y.count:x.count-1,T=x.count>=65535?lr:or,_=new T(Math.ceil(M/3)*6,1),b=_.array;if(y!==null){let m=y.array;c=y.version;for(let S=0,N=0;S<M;S+=3){let P=m[S+0],F=m[S+1],I=m[S+2];b[N++]=P,b[N++]=F,b[N++]=F,b[N++]=I,b[N++]=I,b[N++]=P}}else{c=x.version;for(let m=0,S=0;m<M;m+=3){let N=m+0,P=m+1,F=m+2;b[S++]=N,b[S++]=P,b[S++]=P,b[S++]=F,b[S++]=F,b[S++]=N}}_.version=c;let E=r.get(g);E&&e.remove(E),r.set(g,_)}function u(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&p(g)}else p(g);return r.get(g)}function d(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:h,update:f,getWireframeAttribute:u,dispose:d}}function $1(n,e,t){let i;function s(p){i=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){n.drawElements(i,u,r,p*a),t.update(u,i,1)}function h(p,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,p*a,d),t.update(u,i,d))}function f(p,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,p,0,d);let y=0;for(let x=0;x<d;x++)y+=u[x];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function K1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:gt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Q1(n,e,t){let i=new WeakMap,s=new rn;function r(a,o,l){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==p){let N=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let _=o.attributes.position.count*T,b=1;_>e.maxTextureSize&&(b=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let E=new Float32Array(_*b*4*p),m=new eo(E,_,b,p);m.type=ni,m.needsUpdate=!0;let S=T*4;for(let P=0;P<p;P++){let F=x[P],I=c[P],R=M[P],D=_*b*4*P;for(let H=0;H<F.count;H++){let G=H*S;d===!0&&(s.fromBufferAttribute(F,H),E[D+G+0]=s.x,E[D+G+1]=s.y,E[D+G+2]=s.z,E[D+G+3]=0),g===!0&&(s.fromBufferAttribute(I,H),E[D+G+4]=s.x,E[D+G+5]=s.y,E[D+G+6]=s.z,E[D+G+7]=0),y===!0&&(s.fromBufferAttribute(R,H),E[D+G+8]=s.x,E[D+G+9]=s.y,E[D+G+10]=s.z,E[D+G+11]=R.itemSize===4?s.w:1)}}u={count:p,texture:m,size:new Se(_,b)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let y=0;y<h.length;y++)d+=h[y];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function j1(n,e,t,i,s){let r=new WeakMap;function a(h){let f=s.render.frame,p=h.geometry,u=e.get(h,p);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var e_={[Eo]:"LINEAR_TONE_MAPPING",[To]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Co]:"AGX_TONE_MAPPING",[gr]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function t_(n,e,t,i,s,r){let a=new bn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,f=new At;f.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ot([0,2,0,0,2,0],2));let p=new ha({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(f,p),d=new dr(-1,1,1,-1,0,1),g=null,y=null,x=!1,c,M=null,T=[],_=!1,b=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let S=0;S<T.length;S++){let N=T[S];N.setSize&&N.setSize(E,m)}},this.setEffects=function(E){T=E,_=T.length>0&&T[0].isRenderPass===!0;let m=a.width,S=a.height;T.length>0&&o===null&&(o=new bn(m,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(m,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(P=>P.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&h===null&&(h=new gs(m,S),r===!0&&(h.format=$i,h.type=_r)),a.dispose(),a.depthTexture=N?h:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let P=0;P<T.length;P++){let F=T[P];F.setSize&&F.setSize(m,S),N&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(E,m){if(x||E.toneMapping===Ji&&T.length===0)return!1;if(M=m,m!==null){let S=m.width,N=m.height;(a.width!==S||a.height!==N)&&this.setSize(S,N)}return _===!1&&E.setRenderTarget(a),c=E.toneMapping,E.toneMapping=Ji,!0},this.hasRenderPass=function(){return _},this.end=function(E){E.toneMapping=c,x=!0;let m=performance.now(),S=(m-b)/1e3;b=m;let N=a,P=o;for(let F=0;F<T.length;F++){let I=T[F];I.enabled!==!1&&(I.render(E,P,N,S),I.needsSwap!==!1&&(N=P,P=P===o?l:o))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,p.defines={},Ot.getTransfer(g)===Jt&&(p.defines.SRGB_TRANSFER="");let F=e_[y];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(M),E.render(u,d),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),p.dispose()}}var Dp=new Rn,Np=new gs(1,1),Up=new lo(1),Fp=new eo,Bp=new nc,Op=new oo,fp=[],dp=[],pp=new Float32Array(16),mp=new Float32Array(9),gp=new Float32Array(4);function va(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=fp[s];if(r===void 0&&(r=new Float32Array(s),fp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xh(n,e){let t=dp[e];t===void 0&&(t=new Int32Array(e),dp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function n_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function i_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function a_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;gp.set(i),n.uniformMatrix2fv(this.addr,!1,gp),Fn(t,i)}}function o_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;mp.set(i),n.uniformMatrix3fv(this.addr,!1,mp),Fn(t,i)}}function l_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;pp.set(i),n.uniformMatrix4fv(this.addr,!1,pp),Fn(t,i)}}function c_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function f_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function d_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function _h(n){return n.version===0&&(n.compareFunction=Nu,n.needsUpdate=!0),n}function x_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=_h(Np):r=Dp,t.setTexture2D(e||r,s)}function __(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Bp,s)}function v_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=_h(Up):r=Op,t.setTextureCube(e||r,s)}function y_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Fp,s)}function M_(n){switch(n){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return a_;case 35675:return o_;case 35676:return l_;case 5124:case 35670:return c_;case 35667:case 35671:return h_;case 35668:case 35672:return u_;case 35669:case 35673:return f_;case 5125:return d_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return x_;case 35679:case 36299:case 36307:return __;case 35680:case 36300:case 36308:case 36293:return v_;case 36289:case 36303:case 36311:case 36292:return y_}}function S_(n,e){n.uniform1fv(this.addr,e)}function b_(n,e){let t=va(e,this.size,2);n.uniform2fv(this.addr,t)}function E_(n,e){let t=va(e,this.size,3);n.uniform3fv(this.addr,t)}function T_(n,e){let t=va(e,this.size,4);n.uniform4fv(this.addr,t)}function w_(n,e){let t=va(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function A_(n,e){let t=va(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function R_(n,e){let t=va(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function C_(n,e){n.uniform1iv(this.addr,e)}function I_(n,e){n.uniform2iv(this.addr,e)}function P_(n,e){n.uniform3iv(this.addr,e)}function L_(n,e){n.uniform4iv(this.addr,e)}function D_(n,e){n.uniform1uiv(this.addr,e)}function N_(n,e){n.uniform2uiv(this.addr,e)}function U_(n,e){n.uniform3uiv(this.addr,e)}function F_(n,e){n.uniform4uiv(this.addr,e)}function B_(n,e,t){let i=this.cache,s=e.length,r=xh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=_h(Np):a=Dp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function O_(n,e,t){let i=this.cache,s=e.length,r=xh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bp,r[a])}function H_(n,e,t){let i=this.cache,s=e.length,r=xh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=_h(Up):a=Op;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function z_(n,e,t){let i=this.cache,s=e.length,r=xh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Fp,r[a])}function k_(n){switch(n){case 5126:return S_;case 35664:return b_;case 35665:return E_;case 35666:return T_;case 35674:return w_;case 35675:return A_;case 35676:return R_;case 5124:case 35670:return C_;case 35667:case 35671:return I_;case 35668:case 35672:return P_;case 35669:case 35673:return L_;case 5125:return D_;case 36294:return N_;case 36295:return U_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return H_;case 36289:case 36303:case 36311:case 36292:return z_}}var Zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=M_(t.type)}},Ju=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k_(t.type)}},$u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function xp(n,e){n.seq.push(e),n.map[e.id]=e}function G_(n,e,t){let i=n.name,s=i.length;for(Xu.lastIndex=0;;){let r=Xu.exec(i),a=Xu.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){xp(t,h===void 0?new Zu(o,n,e):new Ju(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new $u(o),xp(t,p)),t=p}}}var ga=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);G_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function _p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var V_=37297,W_=0;function X_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var vp=new St;function q_(n){Ot._getMatrix(vp,Ot.workingColorSpace,n);let e=`mat3( ${vp.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case Ka:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return pt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+X_(n.getShaderSource(e),o)}else return r}function Y_(n,e){let t=q_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Z_={[Eo]:"Linear",[To]:"Reinhard",[wo]:"Cineon",[Ao]:"ACESFilmic",[Co]:"AgX",[gr]:"Neutral",[Ro]:"Custom"};function J_(n,e){let t=Z_[e];return t===void 0?(pt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dh=new q;function $_(){Ot.getLuminanceCoefficients(dh);let n=dh.x.toFixed(4),e=dh.y.toFixed(4),t=dh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function Q_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function j_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zo(n){return n!==""}function Mp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ku(n){return n.replace(ev,tv)}function tv(n,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ku(t)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bp(n){return n.replace(nv,iv)}function iv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ep(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var sv={[pr]:"SHADOWMAP_TYPE_PCF",[da]:"SHADOWMAP_TYPE_VSM"};function rv(n){return sv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var av={[ks]:"ENVMAP_MODE_REFRACTION"};function ov(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":av[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lv={[bu]:"ENVMAP_BLENDING_MULTIPLY",[Hd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function cv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":lv[n.combine]||"ENVMAP_BLENDING_NONE"}function hv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=rv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ov(t),p=cv(t),u=K_(t),d=Q_(r),g=s.createProgram(),y,x,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(zo).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(zo).join(`
`),x.length>0&&(x+=`
`)):(y=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),x=[Ep(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?J_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,Y_("linearToOutputTexel",t.outputColorSpace),$_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),a=Ku(a),a=Mp(a,t),a=Sp(a,t),o=Ku(o),o=Mp(o,t),o=Sp(o,t),a=bp(a),o=bp(o),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=c+y+a,T=c+x+o,_=_p(s,s.VERTEX_SHADER,M),b=_p(s,s.FRAGMENT_SHADER,T);s.attachShader(g,_),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(P){if(n.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(_)||"",R=s.getShaderInfoLog(b)||"",D=F.trim(),H=I.trim(),G=R.trim(),k=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,_,b);else{let ee=yp(s,_,"vertex"),re=yp(s,b,"fragment");gt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+ee+`
`+re)}else D!==""?pt("WebGLProgram: Program Info Log:",D):(H===""||G==="")&&(se=!1);se&&(P.diagnostics={runnable:k,programLog:D,vertexShader:{log:H,prefix:y},fragmentShader:{log:G,prefix:x}})}s.deleteShader(_),s.deleteShader(b),m=new ga(s,g),S=j_(s,g)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,V_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=W_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=b,this}var uv=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ju(e),t.set(e,i)),i}},ju=class{constructor(e){this.id=uv++,this.code=e,this.usedTimes=0}};function fv(n){return n===Gs||n===Fo||n===Bo}function dv(n,e,t,i,s,r){let a=new to,o=new Qu,l=new Set,h=[],f=new Map,p=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,S,N,P,F,I){let R=P.fog,D=F.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,k=e.get(m.envMap||H,G),se=u[m.type],ee=i.precision;m.precision!==null&&(ee=i.getMaxPrecision(m.precision),ee!==m.precision&&pt("WebGLProgram.getParameters:",m.precision,"not supported, using",ee,"instead."));let re=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ce=re!==void 0?re.length:0,be=0;D.morphAttributes.position!==void 0&&(be=1),D.morphAttributes.normal!==void 0&&(be=2),D.morphAttributes.color!==void 0&&(be=3);let Oe,de,Ae,De;if(se){let Ze=Qi[se];Oe=Ze.vertexShader,de=Ze.fragmentShader}else{Oe=m.vertexShader,de=m.fragmentShader;let Ze=o.getVertexShaderStage(m),wt=o.getFragmentShaderStage(m);o.update(m,Ze,wt),Ae=Ze.id,De=wt.id}let qe=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),tt=F.isInstancedMesh===!0,Tt=F.isBatchedMesh===!0,V=!!m.map,Y=!!m.matcap,xe=!!k,te=xe&&k.isPMREMTexture===!0,Q=!!m.aoMap,X=!!m.lightMap,ie=!!m.bumpMap&&m.wireframe===!1,Z=!!m.normalMap,ne=!!m.displacementMap,oe=!!m.emissiveMap,_e=!!m.metalnessMap,Ue=!!m.roughnessMap,st=m.anisotropy>0,j=m.clearcoat>0,Qt=m.diffuseRoughness>0,Rt=m.dispersion>0,jt=m.retroreflectivity>0,Be=m.iridescence>0,cn=m.sheen>0,Ke=m.transmission>0,Qe=st&&!!m.anisotropyMap,U=j&&!!m.clearcoatMap,C=j&&!!m.clearcoatNormalMap,le=j&&!!m.clearcoatRoughnessMap,Le=Qt&&!!m.diffuseRoughnessMap,ue=Be&&!!m.iridescenceMap,ke=Be&&!!m.iridescenceThicknessMap,We=cn&&!!m.sheenColorMap,ve=cn&&!!m.sheenRoughnessMap,Ee=!!m.specularMap,Ve=!!m.specularColorMap,rt=!!m.specularIntensityMap,$=Ke&&!!m.transmissionMap,ye=Ke&&!!m.thicknessMap,Re=!!m.gradientMap,Fe=!!m.alphaMap,Xe=m.alphaTest>0,Ye=!!m.alphaHash,mt=!!m.extensions,Ce=Ji;m.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(Ce=n.toneMapping);let Et=te?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,lt={shaderID:se,shaderType:m.type,shaderName:m.name,vertexShader:Oe,fragmentShader:de,defines:m.defines,customVertexShaderID:Ae,customFragmentShaderID:De,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ee,batching:Tt,batchingColor:Tt&&F._colorsTexture!==null,instancing:tt,instancingColor:tt&&F.instanceColor!==null,instancingMorph:tt&&F.morphTexture!==null,outputColorSpace:qe===null?n.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:V,matcap:Y,envMap:xe,envMapMode:xe&&k.mapping,envMapPMREM:te,envMapMaxLod:te?Et.length-1:null,envMapSize:te?Et[0].width:null,aoMap:Q,lightMap:X,bumpMap:ie,normalMap:Z,displacementMap:ne,emissiveMap:oe,normalMapObjectSpace:Z&&m.normalMapType===Vd,normalMapTangentSpace:Z&&m.normalMapType===ch,packedNormalMap:Z&&m.normalMapType===ch&&fv(m.normalMap.format),metalnessMap:_e,roughnessMap:Ue,anisotropy:st,anisotropyMap:Qe,clearcoat:j,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:le,diffuseRoughness:Qt,diffuseRoughnessMap:Le,dispersion:Rt,retroreflection:jt,iridescence:Be,iridescenceMap:ue,iridescenceThicknessMap:ke,sheen:cn,sheenColorMap:We,sheenRoughnessMap:ve,specularMap:Ee,specularColorMap:Ve,specularIntensityMap:rt,transmission:Ke,transmissionMap:$,thicknessMap:ye,gradientMap:Re,opaque:m.transparent===!1&&m.blending===pa&&m.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Xe,alphaHash:Ye,combine:m.combine,mapUv:V&&d(m.map.channel),aoMapUv:Q&&d(m.aoMap.channel),lightMapUv:X&&d(m.lightMap.channel),bumpMapUv:ie&&d(m.bumpMap.channel),normalMapUv:Z&&d(m.normalMap.channel),displacementMapUv:ne&&d(m.displacementMap.channel),emissiveMapUv:oe&&d(m.emissiveMap.channel),metalnessMapUv:_e&&d(m.metalnessMap.channel),roughnessMapUv:Ue&&d(m.roughnessMap.channel),anisotropyMapUv:Qe&&d(m.anisotropyMap.channel),clearcoatMapUv:U&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:le&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Le&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:We&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ve&&d(m.sheenRoughnessMap.channel),specularMapUv:Ee&&d(m.specularMap.channel),specularColorMapUv:Ve&&d(m.specularColorMap.channel),specularIntensityMapUv:rt&&d(m.specularIntensityMap.channel),transmissionMapUv:$&&d(m.transmissionMap.channel),thicknessMapUv:ye&&d(m.thicknessMap.channel),alphaMapUv:Fe&&d(m.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Z||st),vertexNormals:!!D.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!D.attributes.uv&&(V||Fe),fog:!!R,useFog:m.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||D.attributes.normal===void 0&&Z===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ne,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:be,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ze=>Ze.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:V&&m.map.isVideoTexture===!0&&Ot.getTransfer(m.map.colorSpace)===Jt,decodeVideoTextureEmissive:oe&&m.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(m.emissiveMap.colorSpace)===Jt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ht,flipSided:m.side===Pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:mt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&m.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function y(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)S.push(N),S.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(x(S,m),c(S,m)),S.push(m.customProgramCacheKey),S.join()}function x(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function c(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let S=u[m.type],N;if(S){let P=Qi[S];N=Es.clone(P.uniforms)}else N=m.uniforms;return N}function T(m,S){let N=f.get(S);return N!==void 0?++N.usedTimes:(N=new hv(n,S,m,s),h.push(N),f.set(S,N)),N}function _(m){if(--m.usedTimes===0){let S=h.indexOf(m);h[S]=h[h.length-1],h.pop(),f.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:M,acquireProgram:T,releaseProgram:_,releaseShaderCache:b,programs:h,dispose:E}}function pv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function mv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Tp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,y,x,c){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:c},n[e]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=x,M.group=c),e++,M}function l(u,d,g,y,x,c,M){M.reversedDepth===!0&&(x=-x);let T=o(u,d,g,y,x,c);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function h(u,d,g,y,x,c){let M=o(u,d,g,y,x,c);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,d){t.length>1&&t.sort(u||mv),i.length>1&&i.sort(d||Tp),s.length>1&&s.sort(d||Tp)}function p(){for(let u=e,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:p,sort:f}}function gv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new wp,n.set(i,[a])):s>=r.length?(a=new wp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function xv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new Ie};break;case"SpotLight":t={position:new q,direction:new q,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new q,halfWidth:new q,halfHeight:new q};break}return n[e.id]=t,t}}}function _v(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var vv=0;function yv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Mv(n){let e=new xv,t=_v(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new Nt,a=new Nt;function o(h){let f=0,p=0,u=0,d=0,g=0,y=0,x=0,c=0,M=0,T=0,_=0,b=0,E=0,m=0,S=0,N=0;h.sort(yv);for(let F=0,I=h.length;F<I;F++){let R=h[F],D=R.color,H=R.intensity,G=R.distance,k=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Gs?k=R.shadow.map.texture:k=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)f+=D.r*H,p+=D.g*H,u+=D.b*H;else if(R.isSunLight){let se=e.get(R);if(se.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,re=t.get(R);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),i.sunShadow[g]=re,i.sunShadowMap[g]=k;let ce=ee.getViewportCount();for(let be=0;be<ce;be++)i.sunShadowMatrix[y+be]=ee.getMatrix(be),i.sunShadowCascade[y+be]=ee._cascadeData[be];y+=ce,g++}i.sun[d]=se,d++}else if(R.isDirectionalLight){let se=e.get(R);if(se.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let ee=R.shadow,re=t.get(R);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,i.directionalShadow[x]=re,i.directionalShadowMap[x]=k,i.directionalShadowMatrix[x]=R.shadow.matrix,b++}i.directional[x]=se,x++}else if(R.isSpotLight){let se=e.get(R);se.position.setFromMatrixPosition(R.matrixWorld),se.color.copy(D).multiplyScalar(H),se.distance=G,se.coneCos=Math.cos(R.angle),se.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),se.decay=R.decay,i.spot[M]=se;let ee=R.shadow;if(R.map&&(i.spotLightMap[S]=R.map,S++,ee.updateMatrices(R),R.castShadow&&N++),i.spotLightMatrix[M]=ee.matrix,R.castShadow){let re=t.get(R);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,i.spotShadow[M]=re,i.spotShadowMap[M]=k,m++}M++}else if(R.isRectAreaLight){let se=e.get(R);se.color.copy(D).multiplyScalar(H),se.halfWidth.set(R.width*.5,0,0),se.halfHeight.set(0,R.height*.5,0),i.rectArea[T]=se,T++}else if(R.isPointLight){let se=e.get(R);if(se.color.copy(R.color).multiplyScalar(R.intensity),se.distance=R.distance,se.decay=R.decay,R.castShadow){let ee=R.shadow,re=t.get(R);re.shadowIntensity=ee.intensity,re.shadowBias=ee.bias,re.shadowNormalBias=ee.normalBias,re.shadowRadius=ee.radius,re.shadowMapSize=ee.mapSize,re.shadowCameraNear=ee.camera.near,re.shadowCameraFar=ee.camera.far,i.pointShadow[c]=re,i.pointShadowMap[c]=k,i.pointShadowMatrix[c]=R.shadow.matrix,E++}i.point[c]=se,c++}else if(R.isHemisphereLight){let se=e.get(R);se.skyColor.copy(R.color).multiplyScalar(H),se.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[_]=se,_++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=p,i.ambient[2]=u;let P=i.hash;(P.sunLength!==d||P.directionalLength!==x||P.pointLength!==c||P.spotLength!==M||P.rectAreaLength!==T||P.hemiLength!==_||P.numSunShadows!==g||P.numDirectionalShadows!==b||P.numPointShadows!==E||P.numSpotShadows!==m||P.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=x,i.spot.length=M,i.rectArea.length=T,i.point.length=c,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-N,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=N,P.sunLength=d,P.directionalLength=x,P.pointLength=c,P.spotLength=M,P.rectAreaLength=T,P.hemiLength=_,P.numSunShadows=g,P.numDirectionalShadows=b,P.numPointShadows=E,P.numSpotShadows=m,P.numSpotMaps=S,i.version=vv++)}function l(h,f){let p=0,u=0,d=0,g=0,y=0,x=0,c=f.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){let _=h[M];if(_.isSunLight){let b=i.sun[p];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(c),p++}else if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(c),u++}else if(_.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(c),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(c),g++}else if(_.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(c),a.identity(),r.copy(_.matrixWorld),r.premultiply(c),a.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(_.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(c),d++}else if(_.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(c),x++}}}return{setup:o,setupView:l,state:i}}function Ap(n){let e=new Mv(n),t=[],i=[],s=[];function r(p){f.camera=p,t.length=0,i.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function h(p){e.setupView(t,p)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Sv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Ap(n),e.set(s,[o])):r>=a.length?(o=new Ap(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,Tv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],wv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Rp=new Nt,Ho=new q,qu=new q;function Av(n,e,t){let i=new Fs,s=new Se,r=new Se,a=new rn,o=new fc,l=new dc,h={},f=t.maxTextureSize,p={[zs]:Pn,[Pn]:zs,[Ht]:Ht},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:bv,fragmentShader:Ev}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let c=this.type;this.render=function(E,m,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===yd&&(pt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let N=n.getRenderTarget(),P=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ys),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let R=c!==this.type;R&&m.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(H=>H.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,H=E.length;D<H;D++){let G=E[D],k=G.shadow;if(k===void 0){pt("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let se=k.getFrameExtents();s.multiply(se),r.copy(k.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/se.x),s.x=r.x*se.x,k.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/se.y),s.y=r.y*se.y,k.mapSize.y=r.y));let ee=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ee,k.map===null||R===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===da){if(G.isPointLight){pt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new bn(s.x,s.y,{format:Gs,type:Cn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new gs(s.x,s.y,ni),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=Vi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Sn,k.map.depthTexture.magFilter=Sn}else G.isPointLight?(k.map=new ko(s.x),k.map.depthTexture=new lo(s.x,Di)):(k.map=new bn(s.x,s.y),k.map.depthTexture=new gs(s.x,s.y,Di)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=Vi,this.type===pr?(k.map.depthTexture.compareFunction=ee?Du:Lu,k.map.depthTexture.minFilter=kn,k.map.depthTexture.magFilter=kn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Sn,k.map.depthTexture.magFilter=Sn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let re=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,S);let ce=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let be=0;be<re;be++){let Oe=k.getCamera(be);if(G.isPointLight){let de=k.camera,Ae=k.matrix,De=G.distance||de.far;De!==de.far&&(de.far=De,de.updateProjectionMatrix()),Ho.setFromMatrixPosition(G.matrixWorld),de.position.copy(Ho),qu.copy(de.position),qu.add(Tv[be]),de.up.copy(wv[be]),de.lookAt(qu),de.updateMatrixWorld(),Ae.makeTranslation(-Ho.x,-Ho.y,-Ho.z),Rp.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Rp,de.coordinateSystem,de.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,be),n.clear();else{be===0&&(n.setRenderTarget(k.map),n.clear());let de=k.getViewport(be);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),I.viewport(a)}i=k.getFrustum(be),_(m,S,Oe,G,ce,this.type)}k.isPointLightShadow!==!0&&this.type===da&&M(k,S),k.needsUpdate=!1}c=this.type,x.needsUpdate=!1,n.setRenderTarget(N,P,F)};function M(E,m){let S=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(s.x,s.y,{format:Gs,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(m,null,S,u,y,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(m,null,S,d,y,null)}function T(E,m,S,N){let P=null,F=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)P=F;else if(P=S.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=P.uuid,R=m.uuid,D=h[I];D===void 0&&(D={},h[I]=D);let H=D[R];H===void 0&&(H=P.clone(),D[R]=H,m.addEventListener("dispose",b)),P=H}if(P.visible=m.visible,P.wireframe=m.wireframe,N===da?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:p[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let I=n.properties.get(P);I.light=S}return P}function _(E,m,S,N,P,F){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===da)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let D=e.update(E),H=E.material;if(Array.isArray(H)){let G=D.groups;for(let k=0,se=G.length;k<se;k++){let ee=G[k],re=H[ee.materialIndex];if(re&&re.visible){let ce=T(E,re,N,F);E.onBeforeShadow(n,E,m,S,D,ce,ee),n.renderBufferDirect(S,null,D,ce,E,ee),E.onAfterShadow(n,E,m,S,D,ce,ee)}}}else if(H.visible){let G=T(E,H,N,F);E.onBeforeShadow(n,E,m,S,D,G,null),n.renderBufferDirect(S,null,D,G,E,null),E.onAfterShadow(n,E,m,S,D,G,null)}}let R=E.children;for(let D=0,H=R.length;D<H;D++)_(R[D],m,S,N,P,F)}function b(E){E.target.removeEventListener("dispose",b);for(let S in h){let N=h[S],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Rv(n,e){function t(){let $=!1,ye=new rn,Re=null,Fe=new rn(0,0,0,0);return{setMask:function(Xe){Re!==Xe&&!$&&(n.colorMask(Xe,Xe,Xe,Xe),Re=Xe)},setLocked:function(Xe){$=Xe},setClear:function(Xe,Ye,mt,Ce,Et){Et===!0&&(Xe*=Ce,Ye*=Ce,mt*=Ce),ye.set(Xe,Ye,mt,Ce),Fe.equals(ye)===!1&&(n.clearColor(Xe,Ye,mt,Ce),Fe.copy(ye))},reset:function(){$=!1,Re=null,Fe.set(-1,0,0,0)}}}function i(){let $=!1,ye=!1,Re=null,Fe=null,Xe=null;return{setReversed:function(Ye){if(ye!==Ye){let mt=e.get("EXT_clip_control");Ye?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),ye=Ye;let Ce=Xe;Xe=null,this.setClear(Ce)}},getReversed:function(){return ye},setTest:function(Ye){Ye?Ne(n.DEPTH_TEST):tt(n.DEPTH_TEST)},setMask:function(Ye){Re!==Ye&&!$&&(n.depthMask(Ye),Re=Ye)},setFunc:function(Ye){if(ye&&(Ye=jd[Ye]),Fe!==Ye){switch(Ye){case Xl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Yl:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Fe=Ye}},setLocked:function(Ye){$=Ye},setClear:function(Ye){Xe!==Ye&&(Xe=Ye,ye&&(Ye=1-Ye),n.clearDepth(Ye))},reset:function(){$=!1,Re=null,Fe=null,Xe=null,ye=!1}}}function s(){let $=!1,ye=null,Re=null,Fe=null,Xe=null,Ye=null,mt=null,Ce=null,Et=null;return{setTest:function(lt){$||(lt?Ne(n.STENCIL_TEST):tt(n.STENCIL_TEST))},setMask:function(lt){ye!==lt&&!$&&(n.stencilMask(lt),ye=lt)},setFunc:function(lt,Ze,wt){(Re!==lt||Fe!==Ze||Xe!==wt)&&(n.stencilFunc(lt,Ze,wt),Re=lt,Fe=Ze,Xe=wt)},setOp:function(lt,Ze,wt){(Ye!==lt||mt!==Ze||Ce!==wt)&&(n.stencilOp(lt,Ze,wt),Ye=lt,mt=Ze,Ce=wt)},setLocked:function(lt){$=lt},setClear:function(lt){Et!==lt&&(n.clearStencil(lt),Et=lt)},reset:function(){$=!1,ye=null,Re=null,Fe=null,Xe=null,Ye=null,mt=null,Ce=null,Et=null}}}let r=new t,a=new i,o=new s,l={},h=new WeakMap,f={},p={},u={},d=new WeakMap,g=[],y=null,x=!1,c=null,M=null,T=null,_=null,b=null,E=null,m=null,S=new Ie(0,0,0),N=0,P=!1,F=null,I=null,R=null,D=null,H=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,se=0,ee=n.getParameter(n.VERSION);ee.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=se>=1):ee.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=se>=2);let re=null,ce={},be=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),de=new rn().fromArray(be),Ae=new rn().fromArray(Oe);function De($,ye,Re,Fe){let Xe=new Uint8Array(4),Ye=n.createTexture();n.bindTexture($,Ye),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let mt=0;mt<Re;mt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Fe,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(ye+mt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return Ye}let qe={};qe[n.TEXTURE_2D]=De(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=De(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[n.TEXTURE_2D_ARRAY]=De(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=De(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ne(n.DEPTH_TEST),a.setFunc(Jr),Z(!1),ne(_u),Ne(n.CULL_FACE),X(ys);function Ne($){f[$]!==!0&&(n.enable($),f[$]=!0)}function tt($){f[$]!==!1&&(n.disable($),f[$]=!1)}function Tt($,ye){return $===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ye&&u[n.READ_FRAMEBUFFER]===ye?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ye),u[n.DRAW_FRAMEBUFFER]=ye,u[n.READ_FRAMEBUFFER]=ye,!0):u[$]===ye?!1:(n.bindFramebuffer($,ye),u[$]=ye,!0)}function V($){return $===n.FRAMEBUFFER&&($=n.DRAW_FRAMEBUFFER),u[$]||null}function Y($,ye){let Re=g,Fe=!1;if($){Re=d.get(ye),Re===void 0&&(Re=[],d.set(ye,Re));let Xe=$.textures;if(Re.length!==Xe.length||Re[0]!==n.COLOR_ATTACHMENT0){for(let Ye=0,mt=Xe.length;Ye<mt;Ye++)Re[Ye]=n.COLOR_ATTACHMENT0+Ye;Re.length=Xe.length,Fe=!0}}else Re[0]!==n.BACK&&(Re[0]=n.BACK,Fe=!0);Fe&&n.drawBuffers(Re)}function xe($){return y!==$?(n.useProgram($),y=$,!0):!1}let te={[mr]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[bd]:n.FUNC_REVERSE_SUBTRACT};te[Ed]=n.MIN,te[Td]=n.MAX;let Q={[wd]:n.ZERO,[Ad]:n.ONE,[Rd]:n.SRC_COLOR,[Mu]:n.SRC_ALPHA,[Nd]:n.SRC_ALPHA_SATURATE,[Ld]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Cd]:n.ONE_MINUS_SRC_COLOR,[Su]:n.ONE_MINUS_SRC_ALPHA,[Dd]:n.ONE_MINUS_DST_COLOR,[Pd]:n.ONE_MINUS_DST_ALPHA,[Ud]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[Od]:n.ONE_MINUS_CONSTANT_ALPHA};function X($,ye,Re,Fe,Xe,Ye,mt,Ce,Et,lt){if($===ys){x===!0&&(tt(n.BLEND),x=!1);return}if(x===!1&&(Ne(n.BLEND),x=!0),$!==Md){if($!==c||lt!==P){if((M!==mr||b!==mr)&&(n.blendEquation(n.FUNC_ADD),M=mr,b=mr),lt)switch($){case pa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFunc(n.ONE,n.ONE);break;case vu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case yu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:gt("WebGLState: Invalid blending: ",$);break}else switch($){case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vu:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",$);break}T=null,_=null,E=null,m=null,S.set(0,0,0),N=0,c=$,P=lt}return}Xe=Xe||ye,Ye=Ye||Re,mt=mt||Fe,(ye!==M||Xe!==b)&&(n.blendEquationSeparate(te[ye],te[Xe]),M=ye,b=Xe),(Re!==T||Fe!==_||Ye!==E||mt!==m)&&(n.blendFuncSeparate(Q[Re],Q[Fe],Q[Ye],Q[mt]),T=Re,_=Fe,E=Ye,m=mt),(Ce.equals(S)===!1||Et!==N)&&(n.blendColor(Ce.r,Ce.g,Ce.b,Et),S.copy(Ce),N=Et),c=$,P=!1}function ie($,ye){$.side===Ht?tt(n.CULL_FACE):Ne(n.CULL_FACE);let Re=$.side===Pn;ye&&(Re=!Re),Z(Re),$.blending===pa&&$.transparent===!1?X(ys):X($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let Fe=$.stencilWrite;o.setTest(Fe),Fe&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),_e($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?Ne(n.SAMPLE_ALPHA_TO_COVERAGE):tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z($){F!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),F=$)}function ne($){$!==_d?(Ne(n.CULL_FACE),$!==I&&($===_u?n.cullFace(n.BACK):$===vd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):tt(n.CULL_FACE),I=$}function oe($){$!==R&&(k&&n.lineWidth($),R=$)}function _e($,ye,Re){$?(Ne(n.POLYGON_OFFSET_FILL),(D!==ye||H!==Re)&&(D=ye,H=Re,a.getReversed()&&(ye=-ye,Re=-Re),n.polygonOffset(ye,Re))):tt(n.POLYGON_OFFSET_FILL)}function Ue($){$?Ne(n.SCISSOR_TEST):tt(n.SCISSOR_TEST)}function st($){$===void 0&&($=n.TEXTURE0+G-1),re!==$&&(n.activeTexture($),re=$)}function j($,ye,Re){Re===void 0&&(re===null?Re=n.TEXTURE0+G-1:Re=re);let Fe=ce[Re];Fe===void 0&&(Fe={type:void 0,texture:void 0},ce[Re]=Fe),(Fe.type!==$||Fe.texture!==ye)&&(re!==Re&&(n.activeTexture(Re),re=Re),n.bindTexture($,ye||qe[$]),Fe.type=$,Fe.texture=ye)}function Qt(){let $=ce[re];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch($){gt("WebGLState:",$)}}function jt(){try{n.compressedTexImage3D(...arguments)}catch($){gt("WebGLState:",$)}}function Be(){try{n.texSubImage2D(...arguments)}catch($){gt("WebGLState:",$)}}function cn(){try{n.texSubImage3D(...arguments)}catch($){gt("WebGLState:",$)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch($){gt("WebGLState:",$)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch($){gt("WebGLState:",$)}}function U(){try{n.texStorage2D(...arguments)}catch($){gt("WebGLState:",$)}}function C(){try{n.texStorage3D(...arguments)}catch($){gt("WebGLState:",$)}}function le(){try{n.texImage2D(...arguments)}catch($){gt("WebGLState:",$)}}function Le(){try{n.texImage3D(...arguments)}catch($){gt("WebGLState:",$)}}function ue($){return p[$]!==void 0?p[$]:n.getParameter($)}function ke($,ye){p[$]!==ye&&(n.pixelStorei($,ye),p[$]=ye)}function We($){de.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),de.copy($))}function ve($){Ae.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),Ae.copy($))}function Ee($,ye){let Re=h.get(ye);Re===void 0&&(Re=new WeakMap,h.set(ye,Re));let Fe=Re.get($);Fe===void 0&&(Fe=n.getUniformBlockIndex(ye,$.name),n.uniformBlockBinding(ye,Fe,Fe),Re.set($,Fe))}function Ve($,ye,Re){let Xe=h.get(ye).get($);l[Xe]!==Re&&(n.bindBufferBase(n.UNIFORM_BUFFER,Xe,Re),l[Xe]=Re)}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},p={},re=null,ce={},u={},l={},d=new WeakMap,g=[],y=null,x=!1,c=null,M=null,T=null,_=null,b=null,E=null,m=null,S=new Ie(0,0,0),N=0,P=!1,F=null,I=null,R=null,D=null,H=null,de.set(0,0,n.canvas.width,n.canvas.height),Ae.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ne,disable:tt,bindFramebuffer:Tt,getBoundFramebuffer:V,drawBuffers:Y,useProgram:xe,setBlending:X,setMaterial:ie,setFlipSided:Z,setCullFace:ne,setLineWidth:oe,setPolygonOffset:_e,setScissorTest:Ue,activeTexture:st,bindTexture:j,unbindTexture:Qt,compressedTexImage2D:Rt,compressedTexImage3D:jt,texImage2D:le,texImage3D:Le,pixelStorei:ke,getParameter:ue,updateUBOMapping:Ee,uniformBlockBinding:Ve,texStorage2D:U,texStorage3D:C,texSubImage2D:Be,texSubImage3D:cn,compressedTexSubImage2D:Ke,compressedTexSubImage3D:Qe,scissor:We,viewport:ve,reset:rt}}function Cv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Se,f=new WeakMap,p=new Set,u,d=new WeakMap,g=new Set,y=new FinalizationRegistry(U=>g.delete(U)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(U,C){return x?new OffscreenCanvas(U,C):Qa("canvas")}function M(U,C,le){let Le=1,ue=Qe(U);if((ue.width>le||ue.height>le)&&(Le=le/Math.max(ue.width,ue.height)),Le<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ke=Math.floor(Le*ue.width),We=Math.floor(Le*ue.height);u===void 0&&(u=c(ke,We));let ve=C?c(ke,We):u;return ve.width=ke,ve.height=We,ve.getContext("2d").drawImage(U,0,0,ke,We),pt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ke+"x"+We+")."),ve}else return"data"in U&&pt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),U;return U}function T(U){return U.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function _(U){n.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(U,C,le,Le,ue,ke=!1){if(U!==null){if(n[U]!==void 0)return n[U];pt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let We;Le&&(We=e.get("EXT_texture_norm16"),We||pt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=C;if(C===n.RED&&(le===n.FLOAT&&(ve=n.R32F),le===n.HALF_FLOAT&&(ve=n.R16F),le===n.UNSIGNED_BYTE&&(ve=n.R8),le===n.UNSIGNED_SHORT&&We&&(ve=We.R16_EXT),le===n.SHORT&&We&&(ve=We.R16_SNORM_EXT)),C===n.RED_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.R8UI),le===n.UNSIGNED_SHORT&&(ve=n.R16UI),le===n.UNSIGNED_INT&&(ve=n.R32UI),le===n.BYTE&&(ve=n.R8I),le===n.SHORT&&(ve=n.R16I),le===n.INT&&(ve=n.R32I)),C===n.RG&&(le===n.FLOAT&&(ve=n.RG32F),le===n.HALF_FLOAT&&(ve=n.RG16F),le===n.UNSIGNED_BYTE&&(ve=n.RG8),le===n.UNSIGNED_SHORT&&We&&(ve=We.RG16_EXT),le===n.SHORT&&We&&(ve=We.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.RG8UI),le===n.UNSIGNED_SHORT&&(ve=n.RG16UI),le===n.UNSIGNED_INT&&(ve=n.RG32UI),le===n.BYTE&&(ve=n.RG8I),le===n.SHORT&&(ve=n.RG16I),le===n.INT&&(ve=n.RG32I)),C===n.RGB_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),le===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),le===n.UNSIGNED_INT&&(ve=n.RGB32UI),le===n.BYTE&&(ve=n.RGB8I),le===n.SHORT&&(ve=n.RGB16I),le===n.INT&&(ve=n.RGB32I)),C===n.RGBA_INTEGER&&(le===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),le===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),le===n.UNSIGNED_INT&&(ve=n.RGBA32UI),le===n.BYTE&&(ve=n.RGBA8I),le===n.SHORT&&(ve=n.RGBA16I),le===n.INT&&(ve=n.RGBA32I)),C===n.RGB&&(le===n.UNSIGNED_SHORT&&We&&(ve=We.RGB16_EXT),le===n.SHORT&&We&&(ve=We.RGB16_SNORM_EXT),le===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),le===n.UNSIGNED_INT_10F_11F_11F_REV&&(ve=n.R11F_G11F_B10F)),C===n.RGBA){let Ee=ke?Ka:Ot.getTransfer(ue);le===n.FLOAT&&(ve=n.RGBA32F),le===n.HALF_FLOAT&&(ve=n.RGBA16F),le===n.UNSIGNED_BYTE&&(ve=Ee===Jt?n.SRGB8_ALPHA8:n.RGBA8),le===n.UNSIGNED_SHORT&&We&&(ve=We.RGBA16_EXT),le===n.SHORT&&We&&(ve=We.RGBA16_SNORM_EXT),le===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),le===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function m(U,C){let le;return U?C===null||C===Di||C===_r?le=n.DEPTH24_STENCIL8:C===ni?le=n.DEPTH32F_STENCIL8:C===ma&&(le=n.DEPTH24_STENCIL8,pt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Di||C===_r?le=n.DEPTH_COMPONENT24:C===ni?le=n.DEPTH_COMPONENT32F:C===ma&&(le=n.DEPTH_COMPONENT16),le}function S(U,C){return T(U)===!0||U.isFramebufferTexture&&U.minFilter!==Sn&&U.minFilter!==kn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function N(U){let C=new WeakRef(U);i.get(U).__ref=C,g.add(C),y.register(U,C,C)}function P(U){let C=i.get(U).__ref;C!==void 0&&(g.delete(C),y.unregister(C))}function F(U){R(U.target)}function I(U){D(U.target)}function R(U){U.removeEventListener("dispose",F),P(U),G(U),U.isVideoTexture&&f.delete(U),U.isHTMLTexture&&p.delete(U)}function D(U){U.removeEventListener("dispose",I),P(U),se(U)}function H(){for(let U of g){let C=U.deref();C!==void 0&&(C.isRenderTarget===!0?D(C):R(C))}g.clear(),p.clear()}function G(U){let C=i.get(U);if(C.__webglInit===void 0)return;let le=U.source,Le=d.get(le);if(Le){let ue=Le[C.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&k(U),Object.keys(Le).length===0&&d.delete(le)}i.remove(U)}function k(U){let C=i.get(U);n.deleteTexture(C.__webglTexture);let le=U.source,Le=d.get(le);delete Le[C.__cacheKey],a.memory.textures--}function se(U){let C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();let le=U.depthTexture;if(le&&le.renderTarget===U&&R(le),U.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(C.__webglFramebuffer[ue]))for(let ke=0;ke<C.__webglFramebuffer[ue].length;ke++)n.deleteFramebuffer(C.__webglFramebuffer[ue][ke]);else n.deleteFramebuffer(C.__webglFramebuffer[ue]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ue])}else{if(Array.isArray(C.__webglFramebuffer))for(let ue=0;ue<C.__webglFramebuffer.length;ue++)n.deleteFramebuffer(C.__webglFramebuffer[ue]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ue=0;ue<C.__webglColorRenderbuffer.length;ue++)C.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ue]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Le=U.textures;for(let ue=0,ke=Le.length;ue<ke;ue++){let We=i.get(Le[ue]);We.__webglTexture&&(n.deleteTexture(We.__webglTexture),a.memory.textures--),i.remove(Le[ue])}i.remove(U)}let ee=0;function re(){ee=0}function ce(){return ee}function be(U){ee=U}function Oe(){let U=ee;return U>=s.maxTextures&&pt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,U}function de(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function Ae(U,C){let le=i.get(U);if(U.isVideoTexture&&cn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&le.__version!==U.version){let Le=U.image;if(Le===null)pt("WebGLRenderer: Texture marked for update but no image data found.");else if(Le.complete===!1)pt("WebGLRenderer: Texture marked for update but image is incomplete");else{X(le,U,C);return}}else U.isExternalTexture&&(le.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,le.__webglTexture,n.TEXTURE0+C)}function De(U,C){let le=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&le.__version!==U.version){X(le,U,C);return}else U.isExternalTexture&&(le.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,le.__webglTexture,n.TEXTURE0+C)}function qe(U,C){let le=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&le.__version!==U.version){X(le,U,C);return}t.bindTexture(n.TEXTURE_3D,le.__webglTexture,n.TEXTURE0+C)}function Ne(U,C){let le=i.get(U);if(U.version>0&&le.__version!==U.version){ie(le,U,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,le.__webglTexture,n.TEXTURE0+C)}let tt={[Gi]:n.REPEAT,[zi]:n.CLAMP_TO_EDGE,[Ql]:n.MIRRORED_REPEAT},Tt={[Sn]:n.NEAREST,[Tc]:n.NEAREST_MIPMAP_NEAREST,[Tu]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[kd]:n.LINEAR_MIPMAP_NEAREST,[xr]:n.LINEAR_MIPMAP_LINEAR},V={[Xd]:n.NEVER,[Nu]:n.ALWAYS,[qd]:n.LESS,[Lu]:n.LEQUAL,[Yd]:n.EQUAL,[Du]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function Y(U,C){let le=C.magFilter,Le=C.minFilter;if(C.type===ni&&C.format!==Vi&&C.format!==$i&&e.has("OES_texture_float_linear")===!1&&((le!==Sn||Le!==Sn&&Le!==Tc)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),le=Sn,Le=Le!==Sn&&Le!==kn&&C.mipmaps.length>0?Tc:Sn),n.texParameteri(U,n.TEXTURE_WRAP_S,tt[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,tt[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,tt[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Tt[le]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Tt[Le]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,V[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Sn||C.minFilter!==Tu&&C.minFilter!==xr||C.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function xe(U,C){let le=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",F),N(C));let Le=C.source,ue=d.get(Le);ue===void 0&&(ue={},d.set(Le,ue));let ke=de(C);if(ke!==U.__cacheKey){ue[ke]===void 0&&(ue[ke]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,le=!0),ue[ke].usedTimes++;let We=ue[U.__cacheKey];We!==void 0&&(ue[U.__cacheKey].usedTimes--,We.usedTimes===0&&k(C)),U.__cacheKey=ke,U.__webglTexture=ue[ke].texture}return le}function te(U,C,le){return Math.floor(Math.floor(U/le)/C)}function Q(U,C,le,Le){let ke=U.updateRanges;if(ke.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,le,Le,C.data);else{ke.sort((rt,$)=>rt.start-$.start);let We=0;for(let rt=1;rt<ke.length;rt++){let $=ke[We],ye=ke[rt],Re=$.start+$.count,Fe=te(ye.start,C.width,4),Xe=te($.start,C.width,4);ye.start<=Re+1&&Fe===Xe&&te(ye.start+ye.count-1,C.width,4)===Fe?$.count=Math.max($.count,ye.start+ye.count-$.start):(++We,ke[We]=ye)}ke.length=We+1;let ve=t.getParameter(n.UNPACK_ROW_LENGTH),Ee=t.getParameter(n.UNPACK_SKIP_PIXELS),Ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let rt=0,$=ke.length;rt<$;rt++){let ye=ke[rt],Re=Math.floor(ye.start/4),Fe=Math.ceil(ye.count/4),Xe=Re%C.width,Ye=Math.floor(Re/C.width),mt=Fe,Ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ye),t.texSubImage2D(n.TEXTURE_2D,0,Xe,Ye,mt,Ce,le,Le,C.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ve),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve)}}function X(U,C,le){let Le=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Le=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Le=n.TEXTURE_3D);let ue=xe(U,C),ke=C.source;t.bindTexture(Le,U.__webglTexture,n.TEXTURE0+le);let We=i.get(ke);if(ke.version!==We.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+le),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Ce=Ot.getPrimaries(Ot.workingColorSpace),Et=C.colorSpace===Ss?null:Ot.getPrimaries(C.colorSpace),lt=C.colorSpace===Ss||Ce===Et?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Ee=M(C.image,!1,s.maxTextureSize);Ee=Ke(C,Ee);let Ve=r.convert(C.format,C.colorSpace),rt=r.convert(C.type),$=E(C.internalFormat,Ve,rt,C.normalized,C.colorSpace,C.isVideoTexture);Y(Le,C);let ye,Re=C.mipmaps,Fe=C.isVideoTexture!==!0,Xe=We.__version===void 0||ue===!0,Ye=ke.dataReady,mt=S(C,Ee);if(C.isDepthTexture)$=m(C.format===$i,C.type),Xe&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,$,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,$,Ee.width,Ee.height,0,Ve,rt,null));else if(C.isDataTexture)if(Re.length>0){Fe&&Xe&&t.texStorage2D(n.TEXTURE_2D,mt,$,Re[0].width,Re[0].height);for(let Ce=0,Et=Re.length;Ce<Et;Ce++)ye=Re[Ce],Fe?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,ye.width,ye.height,Ve,rt,ye.data):t.texImage2D(n.TEXTURE_2D,Ce,$,ye.width,ye.height,0,Ve,rt,ye.data);C.generateMipmaps=!1}else Fe?(Xe&&t.texStorage2D(n.TEXTURE_2D,mt,$,Ee.width,Ee.height),Ye&&Q(C,Ee,Ve,rt)):t.texImage2D(n.TEXTURE_2D,0,$,Ee.width,Ee.height,0,Ve,rt,Ee.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Fe&&Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,$,Re[0].width,Re[0].height,Ee.depth);for(let Ce=0,Et=Re.length;Ce<Et;Ce++)if(ye=Re[Ce],C.format!==Ni)if(Ve!==null)if(Fe){if(Ye)if(C.layerUpdates.size>0){let lt=Wu(ye.width,ye.height,C.format,C.type);for(let Ze of C.layerUpdates){let wt=ye.data.subarray(Ze*lt/ye.data.BYTES_PER_ELEMENT,(Ze+1)*lt/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,Ze,ye.width,ye.height,1,Ve,wt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,ye.width,ye.height,Ee.depth,Ve,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ce,$,ye.width,ye.height,Ee.depth,0,ye.data,0,0);else pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?Ye&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,ye.width,ye.height,Ee.depth,Ve,rt,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ce,$,ye.width,ye.height,Ee.depth,0,Ve,rt,ye.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Fe&&Xe&&t.texStorage2D(n.TEXTURE_2D,mt,$,Re[0].width,Re[0].height);for(let Ce=0,Et=Re.length;Ce<Et;Ce++)ye=Re[Ce],C.format!==Ni?Ve!==null?Fe?Ye&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ce,0,0,ye.width,ye.height,Ve,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,Ce,$,ye.width,ye.height,0,ye.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,ye.width,ye.height,Ve,rt,ye.data):t.texImage2D(n.TEXTURE_2D,Ce,$,ye.width,ye.height,0,Ve,rt,ye.data)}else if(C.isDataArrayTexture)if(Fe){if(Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,mt,$,Ee.width,Ee.height,Ee.depth),Ye)if(C.layerUpdates.size>0){let Ce=Wu(Ee.width,Ee.height,C.format,C.type);for(let Et of C.layerUpdates){let lt=Ee.data.subarray(Et*Ce/Ee.data.BYTES_PER_ELEMENT,(Et+1)*Ce/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Et,Ee.width,Ee.height,1,Ve,rt,lt)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ve,rt,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,$,Ee.width,Ee.height,Ee.depth,0,Ve,rt,Ee.data);else if(C.isData3DTexture)Fe?(Xe&&t.texStorage3D(n.TEXTURE_3D,mt,$,Ee.width,Ee.height,Ee.depth),Ye&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ve,rt,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,$,Ee.width,Ee.height,Ee.depth,0,Ve,rt,Ee.data);else if(C.isFramebufferTexture){if(Xe)if(Fe)t.texStorage2D(n.TEXTURE_2D,mt,$,Ee.width,Ee.height);else{let Ce=Ee.width,Et=Ee.height;for(let lt=0;lt<mt;lt++)t.texImage2D(n.TEXTURE_2D,lt,$,Ce,Et,0,Ve,rt,null),Ce>>=1,Et>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ce=n.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),Ee.hasAttribute("drawable")||Ee.setAttribute("drawable",""),Ee.parentNode!==Ce){Ce.appendChild(Ee),p.add(C),Ce.onpaint=wt=>{let pn=wt.changedElements;for(let Qn of p)pn.includes(Qn.image)&&(Qn.needsUpdate=!0)},Ce.requestPaint();return}let Et;try{Et=Ce.getElementImageDefaultSize(Ee)}catch(wt){if(wt.name!=="InvalidStateError")throw wt;Ce.requestPaint();return}let lt=Math.ceil(Et.width),Ze=Math.ceil(Et.height);if(lt===0||Ze===0)return;(Xe||U.__width!==lt||U.__height!==Ze)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,lt,Ze,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=lt,U.__height=Ze),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ee,{width:lt,height:Ze}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Re.length>0){if(Fe&&Xe){let Ce=Qe(Re[0]);t.texStorage2D(n.TEXTURE_2D,mt,$,Ce.width,Ce.height)}for(let Ce=0,Et=Re.length;Ce<Et;Ce++)ye=Re[Ce],Fe?Ye&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,Ve,rt,ye):t.texImage2D(n.TEXTURE_2D,Ce,$,Ve,rt,ye);C.generateMipmaps=!1}else if(Fe){if(Xe){let Ce=Qe(Ee);t.texStorage2D(n.TEXTURE_2D,mt,$,Ce.width,Ce.height)}Ye&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ve,rt,Ee)}else t.texImage2D(n.TEXTURE_2D,0,$,Ve,rt,Ee);T(C)&&C.mipmapsAutoUpdate===!0&&_(Le),We.__version=ke.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ie(U,C,le){if(C.image.length!==6)return;let Le=xe(U,C),ue=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+le);let ke=i.get(ue);if(ue.version!==ke.__version||Le===!0){t.activeTexture(n.TEXTURE0+le);let We=Ot.getPrimaries(Ot.workingColorSpace),ve=C.colorSpace===Ss?null:Ot.getPrimaries(C.colorSpace),Ee=C.colorSpace===Ss||We===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ve=C.isCompressedTexture||C.image[0].isCompressedTexture,rt=C.image[0]&&C.image[0].isDataTexture,$=[];for(let Ze=0;Ze<6;Ze++)!Ve&&!rt?$[Ze]=M(C.image[Ze],!0,s.maxCubemapSize):$[Ze]=rt?C.image[Ze].image:C.image[Ze],$[Ze]=Ke(C,$[Ze]);let ye=$[0],Re=r.convert(C.format,C.colorSpace),Fe=r.convert(C.type),Xe=E(C.internalFormat,Re,Fe,C.normalized,C.colorSpace),Ye=C.isVideoTexture!==!0,mt=ke.__version===void 0||Le===!0,Ce=ue.dataReady,Et=S(C,ye);Y(n.TEXTURE_CUBE_MAP,C);let lt;if(C.isDepthTexture){if(Xe=m(C.format===$i,C.type),mt)if(Ye)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Xe,ye.width,ye.height);else for(let Ze=0;Ze<6;Ze++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Xe,ye.width,ye.height,0,Re,Fe,null)}else if(Ve){Ye&&mt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Xe,ye.width,ye.height);for(let Ze=0;Ze<6;Ze++){lt=$[Ze].mipmaps;for(let wt=0;wt<lt.length;wt++){let pn=lt[wt];C.format!==Ni?Re!==null?Ye?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt,0,0,pn.width,pn.height,Re,pn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt,Xe,pn.width,pn.height,0,pn.data):pt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ye?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt,0,0,pn.width,pn.height,Re,Fe,pn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt,Xe,pn.width,pn.height,0,Re,Fe,pn.data)}}}else{if(lt=C.mipmaps,Ye&&mt){lt.length>0&&Et++;let Ze=Qe($[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Et,Xe,Ze.width,Ze.height)}for(let Ze=0;Ze<6;Ze++)if(rt){Ye?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,$[Ze].width,$[Ze].height,Re,Fe,$[Ze].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Xe,$[Ze].width,$[Ze].height,0,Re,Fe,$[Ze].data);for(let wt=0;wt<lt.length;wt++){let Qn=lt[wt].image[Ze].image;Ye?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt+1,0,0,Qn.width,Qn.height,Re,Fe,Qn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt+1,Xe,Qn.width,Qn.height,0,Re,Fe,Qn.data)}}else{Ye?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,0,0,Re,Fe,$[Ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,0,Xe,Re,Fe,$[Ze]);for(let wt=0;wt<lt.length;wt++){let pn=lt[wt];Ye?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt+1,0,0,Re,Fe,pn.image[Ze]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ze,wt+1,Xe,Re,Fe,pn.image[Ze])}}}T(C)&&C.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),ke.__version=ue.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Z(U,C,le,Le,ue,ke){let We=r.convert(le.format,le.colorSpace),ve=r.convert(le.type),Ee=E(le.internalFormat,We,ve,le.normalized,le.colorSpace),Ve=i.get(C),rt=i.get(le);if(rt.__renderTarget=C,!Ve.__hasExternalTextures){let $=Math.max(1,C.width>>ke),ye=Math.max(1,C.height>>ke);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ke,Ee,$,ye,C.depth,0,We,ve,null):t.texImage2D(ue,ke,Ee,$,ye,0,We,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Be(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Le,ue,rt.__webglTexture,0,jt(C)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Le,ue,rt.__webglTexture,ke),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(U,C,le){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){let Le=C.depthTexture,ue=Le&&Le.isDepthTexture?Le.type:null,ke=m(C.stencilBuffer,ue),We=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Be(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt(C),ke,C.width,C.height):le?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt(C),ke,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ke,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,We,n.RENDERBUFFER,U)}else{let Le=C.textures;for(let ue=0;ue<Le.length;ue++){let ke=Le[ue],We=r.convert(ke.format,ke.colorSpace),ve=r.convert(ke.type),Ee=E(ke.internalFormat,We,ve,ke.normalized,ke.colorSpace);Be(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,jt(C),Ee,C.width,C.height):le?n.renderbufferStorageMultisample(n.RENDERBUFFER,jt(C),Ee,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(U,C,le){let Le=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(C.depthTexture);ue.__renderTarget=C;let ke=Le?C.depthTexture.image[0]:C.depthTexture.image;(!ue.__webglTexture||ke.width!==C.width||ke.height!==C.height)&&(ke.width=C.width,ke.height=C.height,C.depthTexture.needsUpdate=!0),Le?Ne(C.depthTexture,0):Ae(C.depthTexture,0);let We=ue.__webglTexture,ve=jt(C),Ee=Le?n.TEXTURE_CUBE_MAP_POSITIVE_X+le:n.TEXTURE_2D,Ve=C.depthTexture.format===$i?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Vi)Be(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ve,Ee,We,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ve,Ee,We,0);else if(C.depthTexture.format===$i)Be(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ve,Ee,We,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,Ve,Ee,We,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(U){let C=i.get(U),le=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let Le=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Le){let ue=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Le.removeEventListener("dispose",ue)};Le.addEventListener("dispose",ue),C.__depthDisposeCallback=ue}C.__boundDepthTexture=Le}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(le)for(let Le=0;Le<6;Le++)oe(C.__webglFramebuffer[Le],U,Le);else U.texture.mipmaps.length>0?oe(C.__webglFramebuffer[0],U,0):oe(C.__webglFramebuffer,U,0);else if(le){C.__webglDepthbuffer=[];for(let Le=0;Le<6;Le++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Le]),C.__webglDepthbuffer[Le]===void 0)C.__webglDepthbuffer[Le]=n.createRenderbuffer(),ne(C.__webglDepthbuffer[Le],U,!1);else{let ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=C.__webglDepthbuffer[Le];n.bindRenderbuffer(n.RENDERBUFFER,ke),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ke)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),ne(C.__webglDepthbuffer,U,!1);else{let ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ke=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ke),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ke)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ue(U,C,le){let Le=i.get(U);C!==void 0&&Z(Le.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),le!==void 0&&_e(U)}function st(U){let C=U.texture,le=i.get(U),Le=i.get(C);U.addEventListener("dispose",I),N(U);let ue=U.textures,ke=U.isWebGLCubeRenderTarget===!0,We=ue.length>1;if(We||(Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture()),Le.__version=C.version,a.memory.textures++),ke){le.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(C.mipmaps.length>0){le.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)le.__webglFramebuffer[ve][Ee]=n.createFramebuffer()}else le.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(C.mipmaps.length>0){le.__webglFramebuffer=[];for(let ve=0;ve<C.mipmaps.length;ve++)le.__webglFramebuffer[ve]=n.createFramebuffer()}else le.__webglFramebuffer=n.createFramebuffer();if(We)for(let ve=0,Ee=ue.length;ve<Ee;ve++){let Ve=i.get(ue[ve]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Be(U)===!1){le.__webglMultisampledFramebuffer=n.createFramebuffer(),le.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let Ee=ue[ve];le.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,le.__webglColorRenderbuffer[ve]);let Ve=r.convert(Ee.format,Ee.colorSpace),rt=r.convert(Ee.type),$=E(Ee.internalFormat,Ve,rt,Ee.normalized,Ee.colorSpace,U.isXRRenderTarget===!0),ye=jt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,$,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,le.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(le.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(le.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ke){t.bindTexture(n.TEXTURE_CUBE_MAP,Le.__webglTexture),Y(n.TEXTURE_CUBE_MAP,C);for(let ve=0;ve<6;ve++)if(C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)Z(le.__webglFramebuffer[ve][Ee],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else Z(le.__webglFramebuffer[ve],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);T(C)?_(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(We){for(let ve=0,Ee=ue.length;ve<Ee;ve++){let Ve=ue[ve],rt=i.get(Ve),$=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&($=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,rt.__webglTexture),Y($,Ve),Z(le.__webglFramebuffer,U,Ve,n.COLOR_ATTACHMENT0+ve,$,0),T(Ve)&&_($)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ve=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Le.__webglTexture),Y(ve,C),C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)Z(le.__webglFramebuffer[Ee],U,C,n.COLOR_ATTACHMENT0,ve,Ee);else Z(le.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,ve,0);T(C)?_(ve):C.mipmaps.length>0&&n.texParameteri(ve,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&_e(U)}function j(U){let C=U.textures;for(let le=0,Le=C.length;le<Le;le++){let ue=C[le];if(T(ue)&&ue.mipmapsAutoUpdate===!0){let ke=b(U),We=i.get(ue).__webglTexture;t.bindTexture(ke,We),_(ke),t.unbindTexture()}}}let Qt=[];function Rt(U){if(U.samples>0){if(Be(U)===!1){let C=U.textures,le=U.width,Le=U.height,ue=n.COLOR_BUFFER_BIT,ke=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=i.get(U),ve=C.length>1;if(ve)for(let Ve=0;Ve<C.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,We.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let Ve=0;Ve<C.length;Ve++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,We.__webglColorRenderbuffer[Ve]);let rt=i.get(C[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,le,Le,0,0,le,Le,ue,n.NEAREST),l===!0&&(Qt.length=0,Qt.push(n.COLOR_ATTACHMENT0+Ve),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Qt.push(ke),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let Ve=0;Ve<C.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,We.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,We.__webglColorRenderbuffer[Ve]);let rt=i.get(C[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,We.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,We.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function jt(U){return Math.min(s.maxSamples,U.samples)}function Be(U){let C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function cn(U){let C=a.render.frame;f.get(U)!==C&&(f.set(U,C),U.update())}function Ke(U,C){let le=U.colorSpace,Le=U.format,ue=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||le!==$a&&le!==Ss&&(Ot.getTransfer(le)===Jt?(Le!==Ni||ue!==si)&&pt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",le)),C}function Qe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=Oe,this.resetTextureUnits=re,this.getTextureUnits=ce,this.setTextureUnits=be,this.setTexture2D=Ae,this.setTexture2DArray=De,this.setTexture3D=qe,this.setTextureCube=Ne,this.rebindTextures=Ue,this.setupRenderTarget=st,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=Z,this.useMultisampledRTT=Be,this.dispose=H}function Iv(n,e){function t(i,s=Ss){let r,a=Ot.getTransfer(s);if(i===si)return n.UNSIGNED_BYTE;if(i===Ac)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ru)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Cu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wu)return n.BYTE;if(i===Au)return n.SHORT;if(i===ma)return n.UNSIGNED_SHORT;if(i===wc)return n.INT;if(i===Di)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===Iu)return n.ALPHA;if(i===Pu)return n.RGB;if(i===Ni)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===$i)return n.DEPTH_STENCIL;if(i===Cc)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===Gs)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===No||i===Uo)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Nc||i===Uc||i===Fc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bc||i===Oc||i===Hc||i===zc||i===kc||i===Fo||i===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bc||i===Oc)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fo)return r.COMPRESSED_RG11_EAC;if(i===Gc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===jc||i===eh||i===th||i===nh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$c)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===eh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===th)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===sh||i===rh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ih)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===oh||i===Bo||i===lh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_r?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new nn({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tf=class extends Wi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,p=null,u=null,d=null,g=null,y=typeof XRWebGLBinding<"u",x=new ef,c={},M=t.getContextAttributes(),T=null,_=null,b=[],E=[],m=new Se,S=null,N=null,P=new An;P.viewport=new rn;let F=new An;F.viewport=new rn;let I=[P,F],R=new Ec,D=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Ae=b[de];return Ae===void 0&&(Ae=new ea,b[de]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function(de){let Ae=b[de];return Ae===void 0&&(Ae=new ea,b[de]=Ae),Ae.getGripSpace()},this.getHand=function(de){let Ae=b[de];return Ae===void 0&&(Ae=new ea,b[de]=Ae),Ae.getHandSpace()};function G(de){let Ae=E.indexOf(de.inputSource);if(Ae===-1)return;let De=b[Ae];De!==void 0&&(De.update(de.inputSource,de.frame,h||a),De.dispatchEvent({type:de.type,data:de.inputSource}))}function k(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",se);for(let de=0;de<b.length;de++){let Ae=E[de];Ae!==null&&(E[de]=null,b[de].disconnect(Ae))}D=null,H=null,x.reset();for(let de in c)delete c[de];if(e.setRenderTarget(T),d=null,u=null,p=null,s=null,_=null,Oe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),N!==null){let de=N.camera;de.fov=N.fov,de.zoom=N.zoom,de.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){r=de,i.isPresenting===!0&&pt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){o=de,i.isPresenting===!0&&pt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(de){h=de},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return p===null&&y&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",k),s.addEventListener("inputsourceschange",se),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let De=null,qe=null,Ne=null;M.depth&&(Ne=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=M.stencil?$i:Vi,qe=M.stencil?_r:Di);let tt={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(tt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),_=new bn(u.textureWidth,u.textureHeight,{format:Ni,type:si,depthTexture:new gs(u.textureWidth,u.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let De={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new bn(d.framebufferWidth,d.framebufferHeight,{format:Ni,type:si,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Oe.setContext(s),Oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function se(de){for(let Ae=0;Ae<de.removed.length;Ae++){let De=de.removed[Ae],qe=E.indexOf(De);qe>=0&&(E[qe]=null,b[qe].disconnect(De))}for(let Ae=0;Ae<de.added.length;Ae++){let De=de.added[Ae],qe=E.indexOf(De);if(qe===-1){for(let tt=0;tt<b.length;tt++)if(tt>=E.length){E.push(De),qe=tt;break}else if(E[tt]===null){E[tt]=De,qe=tt;break}if(qe===-1)break}let Ne=b[qe];Ne&&Ne.connect(De)}}function ee(de,Ae){Ae===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Ae.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let Ae=de.near,De=de.far;x.texture!==null&&(x.depthNear>0&&(Ae=x.depthNear),x.depthFar>0&&(De=x.depthFar)),R.near=F.near=P.near=Ae,R.far=F.far=P.far=De,(D!==R.near||H!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),D=R.near,H=R.far),R.layers.mask=de.layers.mask|6,P.layers.mask=R.layers.mask&-5,F.layers.mask=R.layers.mask&-3;let qe=de.parent,Ne=R.cameras;ee(R,qe);for(let tt=0;tt<Ne.length;tt++)ee(Ne[tt],qe);R.projectionMatrix.copy(P.projectionMatrix),R.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&de.isPerspectiveCamera&&(N={camera:de,fov:de.fov,zoom:de.zoom}),re(de,R,qe)};function re(de,Ae,De){De===null?de.matrix.copy(Ae.matrixWorld):(de.matrix.copy(De.matrixWorld),de.matrix.invert(),de.matrix.multiply(Ae.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Ae.projectionMatrix),de.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Qr*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(de){l=de,u!==null&&(u.fixedFoveation=de),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=de)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(de){return c[de]};let ce=null;function be(de,Ae){if(f=Ae.getViewerPose(h||a),g=Ae,f!==null){let De=f.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let qe=!1;De.length!==R.cameras.length&&(R.cameras.length=0,qe=!0);for(let V=0;V<De.length;V++){let Y=De[V],xe=null;if(d!==null)xe=d.getViewport(Y);else{let Q=p.getViewSubImage(u,Y);xe=Q.viewport,V===0&&(e.setRenderTargetTextures(_,Q.colorTexture,Q.depthStencilTexture),e.setRenderTarget(_))}let te=I[V];te===void 0&&(te=new An,te.layers.enable(V),te.viewport=new rn,I[V]=te),te.matrix.fromArray(Y.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Y.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(xe.x,xe.y,xe.width,xe.height),V===0&&(R.matrix.copy(te.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),qe===!0&&R.cameras.push(te)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){p=i.getBinding();let V=p.getDepthInformation(De[0]);V&&V.isValid&&V.texture&&x.init(V,s.renderState)}if(Ne&&Ne.includes("camera-access")&&y){e.state.unbindTexture(),p=i.getBinding();for(let V=0;V<De.length;V++){let Y=De[V].camera;if(Y){let xe=c[Y];xe||(xe=new co,c[Y]=xe);let te=p.getCameraImage(Y);xe.sourceTexture=te}}}}for(let De=0;De<b.length;De++){let qe=E[De],Ne=b[De];qe!==null&&Ne!==void 0&&Ne.update(qe,Ae,h||a)}ce&&ce(de,Ae),Ae.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ae}),g=null}let Oe=new Cp;Oe.setAnimationLoop(be),this.setAnimationLoop=function(de){ce=de},this.dispose=function(){}}},Dv=new Nt,Hp=new St;Hp.set(-1,0,0,0,1,0,0,0,1);function Nv(n,e){function t(x,c){x.matrixAutoUpdate===!0&&x.updateMatrix(),c.value.copy(x.matrix)}function i(x,c){c.color.getRGB(x.fogColor.value,ku(n)),c.isFog?(x.fogNear.value=c.near,x.fogFar.value=c.far):c.isFogExp2&&(x.fogDensity.value=c.density)}function s(x,c,M,T,_){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(x,c):c.isMeshLambertMaterial?(r(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(x,c),p(x,c)):c.isMeshPhongMaterial?(r(x,c),f(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(x,c),u(x,c),c.isMeshPhysicalMaterial&&d(x,c,_)):c.isMeshMatcapMaterial?(r(x,c),g(x,c)):c.isMeshDepthMaterial?r(x,c):c.isMeshDistanceMaterial?(r(x,c),y(x,c)):c.isMeshNormalMaterial?r(x,c):c.isLineBasicMaterial?(a(x,c),c.isLineDashedMaterial&&o(x,c)):c.isPointsMaterial?l(x,c,M,T):c.isSpriteMaterial?h(x,c):c.isShadowMaterial?(x.color.value.copy(c.color),x.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(x,c){x.opacity.value=c.opacity,c.color&&x.diffuse.value.copy(c.color),c.emissive&&x.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(x.map.value=c.map,t(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.bumpMap&&(x.bumpMap.value=c.bumpMap,t(c.bumpMap,x.bumpMapTransform),x.bumpScale.value=c.bumpScale,c.side===Pn&&(x.bumpScale.value*=-1)),c.normalMap&&(x.normalMap.value=c.normalMap,t(c.normalMap,x.normalMapTransform),x.normalScale.value.copy(c.normalScale),c.side===Pn&&x.normalScale.value.negate()),c.displacementMap&&(x.displacementMap.value=c.displacementMap,t(c.displacementMap,x.displacementMapTransform),x.displacementScale.value=c.displacementScale,x.displacementBias.value=c.displacementBias),c.emissiveMap&&(x.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,x.emissiveMapTransform)),c.specularMap&&(x.specularMap.value=c.specularMap,t(c.specularMap,x.specularMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest);let M=e.get(c),T=M.envMap,_=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(_)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Hp),x.reflectivity.value=c.reflectivity,x.ior.value=c.ior,x.refractionRatio.value=c.refractionRatio),c.lightMap&&(x.lightMap.value=c.lightMap,x.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,x.lightMapTransform)),c.aoMap&&(x.aoMap.value=c.aoMap,x.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,x.aoMapTransform))}function a(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,c.map&&(x.map.value=c.map,t(c.map,x.mapTransform))}function o(x,c){x.dashSize.value=c.dashSize,x.totalSize.value=c.dashSize+c.gapSize,x.scale.value=c.scale}function l(x,c,M,T){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.size.value=c.size*M,x.scale.value=T*.5,c.map&&(x.map.value=c.map,t(c.map,x.uvTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function h(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.rotation.value=c.rotation,c.map&&(x.map.value=c.map,t(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function f(x,c){x.specular.value.copy(c.specular),x.shininess.value=Math.max(c.shininess,1e-4)}function p(x,c){c.gradientMap&&(x.gradientMap.value=c.gradientMap)}function u(x,c){x.metalness.value=c.metalness,c.metalnessMap&&(x.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,x.metalnessMapTransform)),x.roughness.value=c.roughness,c.roughnessMap&&(x.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,x.roughnessMapTransform)),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)}function d(x,c,M){x.ior.value=c.ior,c.diffuseRoughness>0&&(x.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),c.sheen>0&&(x.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),x.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(x.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,x.sheenColorMapTransform)),c.sheenRoughnessMap&&(x.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,x.sheenRoughnessMapTransform))),c.clearcoat>0&&(x.clearcoat.value=c.clearcoat,x.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(x.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,x.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(x.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Pn&&x.clearcoatNormalScale.value.negate())),c.dispersion>0&&(x.dispersion.value=c.dispersion),c.retroreflectivity>0&&(x.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(x.iridescence.value=c.iridescence,x.iridescenceIOR.value=c.iridescenceIOR,x.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(x.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,x.iridescenceMapTransform)),c.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),c.transmission>0&&(x.transmission.value=c.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),c.transmissionMap&&(x.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,x.transmissionMapTransform)),x.thickness.value=c.thickness,c.thicknessMap&&(x.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=c.attenuationDistance,x.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(x.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(x.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=c.specularIntensity,x.specularColor.value.copy(c.specularColor),c.specularColorMap&&(x.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,x.specularColorMapTransform)),c.specularIntensityMap&&(x.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,c){c.matcap&&(x.matcap.value=c.matcap)}function y(x,c){let M=e.get(c).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Uv(n,e,t,i){let s={},r={};function a(M,T){let _=T.program;i.uniformBlockBinding(M,_,s[M.id])}function o(M,T){let _=s[M.id];_===void 0&&(g(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",x));let b=T.program;i.updateUBOMapping(M,b);let E=e.render.frame;r[M.id]!==E&&(h(M),r[M.id]=E)}function l(M){let T=n.createBuffer(),_=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,_,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function h(M){let T=s[M.id],_=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,m=_.length;E<m;E++){let S=_[E];if(Array.isArray(S))for(let N=0,P=S.length;N<P;N++)f(S[N],E,N,b);else f(S,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,T,_,b){if(u(M,T,_,b)===!0){let E=M.__offset,m=M.value;if(Array.isArray(m)){let S=0;for(let N=0;N<m.length;N++){let P=m[N],F=y(P,!0);p(P,M.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function p(M,T,_){typeof M=="number"||typeof M=="boolean"?T[_]=M:M.isMatrix3?(T[_]=M.elements[0],T[_+1]=M.elements[1],T[_+2]=M.elements[2],T[_+3]=0,T[_+4]=M.elements[3],T[_+5]=M.elements[4],T[_+6]=M.elements[5],T[_+7]=0,T[_+8]=M.elements[6],T[_+9]=M.elements[7],T[_+10]=M.elements[8],T[_+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-_),_):M.toArray(T,_)}function u(M,T,_,b){let E=M.value,m=T+"_"+_;if(Array.isArray(E)){b[m]===void 0&&(b[m]=[]);let S=b[m],N=!1;for(let P=0;P<E.length;P++)d(E[P],S,P)===!0&&(N=!0);return N}return d(E,b,m)}function d(M,T,_){if(T[_]===void 0)return typeof M=="number"||typeof M=="boolean"?T[_]=M:ArrayBuffer.isView(M)?T[_]=M.slice():T[_]=M.clone(),!0;{let b=T[_];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return T[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function g(M){let T=M.uniforms,_=0,b=16;for(let m=0,S=T.length;m<S;m++){let N=Array.isArray(T[m])?T[m]:[T[m]];for(let P=0,F=N.length;P<F;P++){let I=N[P],R=Array.isArray(I.value)?I.value:[I.value],D=Array.isArray(T[m])||Array.isArray(I.value),H=_;for(let k=0,se=R.length;k<se;k++){let ee=R[k],re=y(ee,D),ce=_%b,be=ce%re.boundary,Oe=ce+be;_+=be,Oe!==0&&b-Oe<re.storage&&(_+=b-Oe),k===0&&(H=_),_+=re.storage}let G=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new G((_-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}let E=_%b;return E>0&&(_+=b-E),M.__size=_,M.__cache={},this}function y(M,T){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?pt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):pt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function x(M){let T=M.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function c(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:c}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Bv(){return Ki===null&&(Ki=new ro(Fv,16,16,Gs,Cn),Ki.name="DFG_LUT",Ki.minFilter=kn,Ki.magFilter=kn,Ki.wrapS=zi,Ki.wrapT=zi,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var gh=class{constructor(e={}){let{canvas:t=$d(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:d=si}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=d,x=new Set([Lc,Pc,Ic]),c=new Set([si,Di,ma,_r,Ac,Rc]),M=new Uint32Array(4),T=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,m=[],S=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,F=!1,I=null,R=null,D=null,H=null;this._outputColorSpace=mn;let G=0,k=0,se=null,ee=-1,re=null,ce=new rn,be=new rn,Oe=null,de=new Ie(0),Ae=0,De=t.width,qe=t.height,Ne=1,tt=null,Tt=null,V=new rn(0,0,De,qe),Y=new rn(0,0,De,qe),xe=!1,te=new Fs,Q=new ic,X=!1,ie=!1,Z=new Nt,ne=new q,oe=new rn,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function st(){return se===null?Ne:1}let j=i;function Qt(v,A){return t.getContext(v,A)}let Rt,jt,Be,cn,Ke,Qe,U,C,le,Le,ue,ke,We,ve,Ee,Ve,rt,$,ye,Re,Fe,Xe,Ye;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Et,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),j===null){let A="webgl2";if(j=Qt(A,v),j===null)throw Qt(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(v){throw t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),gt("WebGLRenderer: "+v.message),v}function mt(){Rt=new Z1(j),Rt.init(),Fe=new Iv(j,Rt),jt=new F1(j,Rt,e,Fe),Be=new Rv(j,Rt),jt.reversedDepthBuffer&&u&&Be.buffers.depth.setReversed(!0),R=j.createFramebuffer(),D=j.createFramebuffer(),H=j.createFramebuffer(),cn=new K1(j),Ke=new pv,Qe=new Cv(j,Rt,Be,Ke,jt,Fe,cn),U=new Y1(P),C=new Jm(j),Xe=new N1(j,C),le=new J1(j,C,cn,Xe),Le=new j1(j,le,C,Xe,cn),$=new Q1(j,jt,Qe),Ee=new B1(Ke),ue=new dv(P,U,Rt,jt,Xe,Ee),ke=new Nv(P,Ke),We=new gv,ve=new Sv(Rt),rt=new D1(P,U,Be,Le,g,l),Ve=new Av(P,Le,jt),Ye=new Uv(j,cn,jt,Be),ye=new U1(j,Rt,cn),Re=new $1(j,Rt,cn),cn.programs=ue.programs,P.capabilities=jt,P.extensions=Rt,P.properties=Ke,P.renderLists=We,P.shadowMap=Ve,P.state=Be,P.info=cn}y!==si&&(N=new t_(y,t.width,t.height,o,s,r));let Ce=new tf(P,j);this.xr=Ce,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let v=Rt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Rt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(v){v===void 0||v===Ne||(Ne=v,this.setSize(De,qe,!1))},this.getSize=function(v){return v.set(De,qe)},this.setSize=function(v,A,B=!0){if(Ce.isPresenting){pt("WebGLRenderer: Can't change size while VR device is presenting.");return}De=v,qe=A,t.width=Math.floor(v*Ne),t.height=Math.floor(A*Ne),B===!0&&(t.style.width=v+"px",t.style.height=A+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.getDrawingBufferSize=function(v){return v.set(De*Ne,qe*Ne).floor()},this.setDrawingBufferSize=function(v,A,B){De=v,qe=A,Ne=B,t.width=Math.floor(v*B),t.height=Math.floor(A*B),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.setEffects=function(v){if(y===si){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let A=0;A<v.length;A++)if(v[A].isOutputPass===!0){pt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(ce)},this.getViewport=function(v){return v.copy(V)},this.setViewport=function(v,A,B,L){v.isVector4?V.set(v.x,v.y,v.z,v.w):V.set(v,A,B,L),Be.viewport(ce.copy(V).multiplyScalar(st()).round())},this.getScissor=function(v){return v.copy(Y)},this.setScissor=function(v,A,B,L){v.isVector4?Y.set(v.x,v.y,v.z,v.w):Y.set(v,A,B,L),Be.scissor(be.copy(Y).multiplyScalar(st()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(v){Be.setScissorTest(xe=v)},this.setOpaqueSort=function(v){tt=v},this.setTransparentSort=function(v){Tt=v},this.getClearColor=function(v){return v.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(v=!0,A=!0,B=!0){let L=0;if(v){let z=!1;if(se!==null){let fe=se.texture.format;z=x.has(fe)}if(z){let fe=se.texture.type,Te=c.has(fe),he=rt.getClearColor(),Me=rt.getClearAlpha(),we=he.r,nt=he.g,_t=he.b;Te?(M[0]=we,M[1]=nt,M[2]=_t,M[3]=Me,j.clearBufferuiv(j.COLOR,0,M)):(T[0]=we,T[1]=nt,T[2]=_t,T[3]=Me,j.clearBufferiv(j.COLOR,0,T))}else L|=j.COLOR_BUFFER_BIT}A&&(L|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(L|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L!==0&&j.clear(L)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),I=v},this.dispose=function(){t.removeEventListener("webglcontextlost",Et,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),N!==null&&N.dispose(),rt.dispose(),We.dispose(),ve.dispose(),Qe.dispose(),Ke.dispose(),U.dispose(),Le.dispose(),le.dispose(),Xe.dispose(),Ye.dispose(),ue.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Ia),Ce.removeEventListener("sessionend",Pa),jn.stop()};function Et(v){v.preventDefault(),ja("WebGLRenderer: Context Lost."),F=!0}function lt(){ja("WebGLRenderer: Context Restored."),F=!1;let v=cn.autoReset,A=Ve.enabled,B=Ve.autoUpdate,L=Ve.needsUpdate,z=Ve.type;mt(),cn.autoReset=v,Ve.enabled=A,Ve.autoUpdate=B,Ve.needsUpdate=L,Ve.type=z}function Ze(v){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function wt(v){let A=v.target;A.removeEventListener("dispose",wt),pn(A)}function pn(v){Qn(v),Ke.remove(v)}function Qn(v){let A=Ke.get(v).programs;A!==void 0&&(A.forEach(function(B){ue.releaseProgram(B)}),(v.isShaderMaterial||v.isNodeMaterial)&&ue.releaseShaderCache(v))}this.renderBufferDirect=function(v,A,B,L,z,fe){A===null&&(A=_e);let Te=z.isMesh&&z.matrixWorld.determinantAffine()<0,he=O(v,A,B,L,z);Be.setMaterial(L,Te);let Me=B.index,we=1;if(L.wireframe===!0){if(Me=le.getWireframeAttribute(B),Me===void 0)return;we=2}let nt=B.drawRange,_t=B.attributes.position,$e=nt.start*we,Mt=(nt.start+nt.count)*we;fe!==null&&($e=Math.max($e,fe.start*we),Mt=Math.min(Mt,(fe.start+fe.count)*we)),Me!==null?($e=Math.max($e,0),Mt=Math.min(Mt,Me.count)):_t!=null&&($e=Math.max($e,0),Mt=Math.min(Mt,_t.count));let Ut=Mt-$e;if(Ut<0||Ut===1/0)return;Xe.setup(z,L,he,B,Me);let Wt,Lt=ye;if(Me!==null&&(Wt=C.get(Me),Lt=Re,Lt.setIndex(Wt)),z.isMesh)L.wireframe===!0?(Be.setLineWidth(L.wireframeLinewidth*st()),Lt.setMode(j.LINES)):Lt.setMode(j.TRIANGLES);else if(z.isLine){let yn=L.linewidth;yn===void 0&&(yn=1),Be.setLineWidth(yn*st()),z.isLineSegments?Lt.setMode(j.LINES):z.isLineLoop?Lt.setMode(j.LINE_LOOP):Lt.setMode(j.LINE_STRIP)}else z.isPoints?Lt.setMode(j.POINTS):z.isSprite&&Lt.setMode(j.TRIANGLES);if(z.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let yn=z._multiDrawStarts,J=z._multiDrawCounts,me=z._multiDrawCount,pe=Me?C.get(Me).bytesPerElement:1,Je=Ke.get(L).currentProgram.getUniforms();for(let je=0;je<me;je++)Je.setValue(j,"_gl_DrawID",je),Lt.render(yn[je]/pe,J[je])}else if(z.isInstancedMesh)Lt.renderInstances($e,Ut,z.count);else if(B.isInstancedBufferGeometry){let yn=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,J=Math.min(B.instanceCount,yn);Lt.renderInstances($e,Ut,J)}else Lt.render($e,Ut)};function ai(v,A,B,L){I!==null&&v.isNodeMaterial&&I.setObject(L,v),X===!0&&Ee.setState(v,B,!1),v.transparent===!0&&v.side===Ht&&v.forceSinglePass===!1?(v.side=Pn,v.needsUpdate=!0,Is(v,A,L),v.side=zs,v.needsUpdate=!0,Is(v,A,L),v.side=Ht):Is(v,A,L)}this.compile=function(v,A,B=null){B===null&&(B=v),I!==null&&I.renderStart(v,A,B),E=ve.get(B),E.init(A),S.push(E),B.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),v!==B&&v.traverseVisible(function(z){z.isLight&&z.layers.test(A.layers)&&(E.pushLight(z),z.castShadow&&E.pushShadow(z))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),ie=this.localClippingEnabled,X=Ee.init(this.clippingPlanes,ie),X===!0&&Ee.setGlobalState(this.clippingPlanes,A),I!==null&&Ve.render(E.state.shadowsArray,B,A);let L=new Set;return v.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let fe=z.material;if(fe)if(Array.isArray(fe))for(let Te=0;Te<fe.length;Te++){let he=fe[Te];ai(he,B,A,z),L.add(he)}else ai(fe,B,A,z),L.add(fe)}),E=S.pop(),I!==null&&I.renderEnd(),L},this.compileAsync=function(v,A,B=null){let L=this.compile(v,A,B);return new Promise(z=>{function fe(){if(L.forEach(function(Te){let Me=Ke.get(Te).currentProgram;(Me===void 0||Me.isReady())&&L.delete(Te)}),L.size===0){z(v);return}setTimeout(fe,10)}Rt.get("KHR_parallel_shader_compile")!==null?fe():setTimeout(fe,10)})};let Ca=null;function Ph(v){Ca&&Ca(v)}function Ia(){jn.stop()}function Pa(){jn.start()}let jn=new Cp;jn.setAnimationLoop(Ph),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(v){Ca=v,Ce.setAnimationLoop(v),v===null?jn.stop():jn.start()},Ce.addEventListener("sessionstart",Ia),Ce.addEventListener("sessionend",Pa),this.render=function(v,A){if(A!==void 0&&A.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;I!==null&&I.renderStart(v,A);let B=Ce.enabled===!0&&Ce.isPresenting===!0,L=N!==null&&(se===null||B)&&N.begin(P,se);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(A),A=Ce.getCamera()),v.isScene===!0&&v.onBeforeRender(P,v,A,se),E=ve.get(v,S.length),E.init(A),E.state.textureUnits=Qe.getTextureUnits(),S.push(E),Z.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Q.setFromArrayCamera(A):te.setFromProjectionMatrix(Z,gi,A.reversedDepth),ie=this.localClippingEnabled,X=Ee.init(this.clippingPlanes,ie),b=We.get(v,m.length),b.init(),m.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Te=P.xr.getDepthSensingMesh();Te!==null&&Rr(Te,A,-1/0,P.sortObjects)}Rr(v,A,0,P.sortObjects),b.finish(),I!==null&&I.updateLights(E.state.lightsArray),P.sortObjects===!0&&b.sort(tt,Tt),Ue=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ue&&rt.addToRenderList(b,v),this.info.autoReset===!0&&this.info.reset(),X===!0&&Ee.beginShadows();let z=E.state.shadowsArray;if(Ve.render(z,v,A),X===!0&&Ee.endShadows(),(L&&N.hasRenderPass())===!1){let Te=b.opaque,he=b.transmissive;if(E.setupLights(),A.isArrayCamera){let Me=A.cameras;if(he.length>0)for(let we=0,nt=Me.length;we<nt;we++){let _t=Me[we];rl(Te,he,v,_t)}Ue&&rt.render(v);for(let we=0,nt=Me.length;we<nt;we++){let _t=Me[we];La(b,v,_t,_t.viewport)}}else he.length>0&&rl(Te,he,v,A),Ue&&rt.render(v),La(b,v,A)}se!==null&&k===0&&(Qe.updateMultisampleRenderTarget(se),Qe.updateRenderTargetMipmap(se)),L&&N.end(P),v.isScene===!0&&v.onAfterRender(P,v,A),Xe.resetDefaultState(),ee=-1,re=null,S.pop(),S.length>0?(E=S[S.length-1],Qe.setTextureUnits(E.state.textureUnits),X===!0&&Ee.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,I!==null&&I.renderEnd()};function Rr(v,A,B,L){if(v.visible===!1)return;if(v.layers.test(A.layers)){if(v.isGroup)B=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(A);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Te=A.isArrayCamera?Q:te;if(!v.frustumCulled||v.intersectsFrustum(Te)){L&&oe.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Z);let he=Le.update(v),Me=v.material;Me.visible&&b.push(v,he,Me,B,oe.z,null,A)}}else if(v.isMesh||v.isLine||v.isPoints){let Te=A.isArrayCamera?Q:te;if(!v.frustumCulled||v.intersectsFrustum(Te)){let he=Le.update(v),Me=v.material;if(L&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),oe.copy(v.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),oe.copy(he.boundingSphere.center)),oe.applyMatrix4(v.matrixWorld).applyMatrix4(Z)),Array.isArray(Me)){let we=he.groups;for(let nt=0,_t=we.length;nt<_t;nt++){let $e=we[nt],Mt=Me[$e.materialIndex];Mt&&Mt.visible&&b.push(v,he,Mt,B,oe.z,$e,A)}}else Me.visible&&b.push(v,he,Me,B,oe.z,null,A)}}}let fe=v.children;for(let Te=0,he=fe.length;Te<he;Te++)Rr(fe[Te],A,B,L)}function La(v,A,B,L){let{opaque:z,transmissive:fe,transparent:Te}=v;E.setupLightsView(B),X===!0&&Ee.setGlobalState(P.clippingPlanes,B),L&&Be.viewport(ce.copy(L)),z.length>0&&Cr(z,A,B),fe.length>0&&Cr(fe,A,B),Te.length>0&&Cr(Te,A,B),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function rl(v,A,B,L){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[L.id]===void 0){let $e=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[L.id]=new bn(1,1,{generateMipmaps:!0,type:$e?Cn:si,minFilter:xr,samples:Math.max(4,jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let fe=E.state.transmissionRenderTarget[L.id],Te=L.viewport||ce;fe.setSize(Te.z*P.transmissionResolutionScale,Te.w*P.transmissionResolutionScale);let he=P.getRenderTarget(),Me=P.getActiveCubeFace(),we=P.getActiveMipmapLevel();P.setRenderTarget(fe),P.getClearColor(de),Ae=P.getClearAlpha(),Ae<1&&P.setClearColor(16777215,.5),P.clear(),Ue&&rt.render(B);let nt=P.toneMapping;P.toneMapping=Ji;let _t=L.viewport;if(L.viewport!==void 0&&(L.viewport=void 0),E.setupLightsView(L),X===!0&&Ee.setGlobalState(P.clippingPlanes,L),Cr(v,B,L),Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Mt=0,Ut=A.length;Mt<Ut;Mt++){let Wt=A[Mt],{object:Lt,geometry:yn,material:J,group:me}=Wt;if(J.side===Ht&&Lt.layers.test(L.layers)){let pe=J.side;J.side=Pn,J.needsUpdate=!0,al(Lt,B,L,yn,J,me),J.side=pe,J.needsUpdate=!0,$e=!0}}$e===!0&&(Qe.updateMultisampleRenderTarget(fe),Qe.updateRenderTargetMipmap(fe))}P.setRenderTarget(he,Me,we),P.setClearColor(de,Ae),_t!==void 0&&(L.viewport=_t),P.toneMapping=nt}function Cr(v,A,B){let L=A.isScene===!0?A.overrideMaterial:null;for(let z=0,fe=v.length;z<fe;z++){let Te=v[z],{object:he,geometry:Me,group:we}=Te,nt=Te.material;nt.allowOverride===!0&&L!==null&&(nt=L),he.layers.test(B.layers)&&al(he,A,B,Me,nt,we)}}function al(v,A,B,L,z,fe){I!==null&&z.isNodeMaterial&&I.setObject(v,z),v.onBeforeRender(P,A,B,L,z,fe),v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),z.onBeforeRender(P,A,B,L,v,fe),z.transparent===!0&&z.side===Ht&&z.forceSinglePass===!1?(z.side=Pn,z.needsUpdate=!0,P.renderBufferDirect(B,A,L,z,v,fe),z.side=zs,z.needsUpdate=!0,P.renderBufferDirect(B,A,L,z,v,fe),z.side=Ht):P.renderBufferDirect(B,A,L,z,v,fe),v.onAfterRender(P,A,B,L,z,fe)}function Da(v){let A=0;for(let B of v)B.texture!==null&&A++;return A}function Is(v,A,B){A.isScene!==!0&&(A=_e);let L=Ke.get(v),z=E.state.lights,fe=E.state.shadowsArray,Te=z.state.version,he=ue.getParameters(v,z.state,fe,A,B,E.state.lightProbeGridArray),Me=ue.getProgramCacheKey(he),we=L.programs;L.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,L.fog=A.fog;let nt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;L.envMap=U.get(v.envMap||L.environment,nt),L.envMapRotation=L.environment!==null&&v.envMap===null?A.environmentRotation:v.envMapRotation,we===void 0&&(v.addEventListener("dispose",wt),we=new Map,L.programs=we,L.programVariants=new Map);let _t=we.get(Me);if(_t!==void 0){if(L.currentProgram===_t&&L.lightsStateVersion===Te)return w(v,he),_t}else he.uniforms=ue.getUniforms(v),I!==null&&v.isNodeMaterial&&I.build(v,B,he),v.onBeforeCompile(he,P),_t=ue.acquireProgram(he,Me),we.set(Me,_t),L.uniforms=he.uniforms;let $e=L.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&($e.clippingPlanes=Ee.uniform),w(v,he),L.needsLights=K(v),L.lightsStateVersion=Te,L.needsLights&&($e.ambientLightColor.value=z.state.ambient,$e.sunLights.value=z.state.sun,$e.sunLightShadows.value=z.state.sunShadow,$e.directionalLights.value=z.state.directional,$e.directionalLightShadows.value=z.state.directionalShadow,$e.spotLights.value=z.state.spot,$e.spotLightShadows.value=z.state.spotShadow,$e.rectAreaLights.value=z.state.rectArea,$e.ltc_1.value=z.state.rectAreaLTC1,$e.ltc_2.value=z.state.rectAreaLTC2,$e.pointLights.value=z.state.point,$e.pointLightShadows.value=z.state.pointShadow,$e.hemisphereLights.value=z.state.hemi,$e.sunShadowMatrix.value=z.state.sunShadowMatrix,$e.sunShadowCascade.value=z.state.sunShadowCascade,$e.directionalShadowMatrix.value=z.state.directionalShadowMatrix,$e.spotLightMatrix.value=z.state.spotLightMatrix,$e.spotLightMap.value=z.state.spotLightMap,$e.pointShadowMatrix.value=z.state.pointShadowMatrix),L.numLightProbeGrids=Da(E.state.lightProbeGridArray),L.currentProgram=_t,L.uniformsList=null,_t}function Lh(v,A,B,L,z){let fe=Ke.get(v),Te=fe.currentProgram.id+","+L+","+z,he=fe.programVariants.get(Te);return he===void 0?(he=Is(v,A,B),fe.programVariants.set(Te,he)):(fe.currentProgram=he,fe.uniformsList=null,fe.outputColorSpace=L,fe.toneMapping=z),he}function ol(v){if(v.uniformsList===null){let A=v.currentProgram.getUniforms();v.uniformsList=ga.seqWithValue(A.seq,v.uniforms)}return v.uniformsList}function w(v,A){let B=Ke.get(v);B.outputColorSpace=A.outputColorSpace,B.batching=A.batching,B.batchingColor=A.batchingColor,B.instancing=A.instancing,B.instancingColor=A.instancingColor,B.instancingMorph=A.instancingMorph,B.skinning=A.skinning,B.morphTargets=A.morphTargets,B.morphNormals=A.morphNormals,B.morphColors=A.morphColors,B.morphTargetsCount=A.morphTargetsCount,B.numClippingPlanes=A.numClippingPlanes,B.numIntersection=A.numClipIntersection,B.vertexAlphas=A.vertexAlphas,B.vertexTangents=A.vertexTangents,B.toneMapping=A.toneMapping}function O(v,A,B,L,z){A.isScene!==!0&&(A=_e),Qe.resetTextureUnits();let fe=A.fog,Te=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?A.environment:null,he=se===null?P.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Ot.workingColorSpace,Me=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap,we=U.get(L.envMap||Te,Me),nt=L.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,_t=!!B.attributes.tangent&&(!!L.normalMap||L.anisotropy>0),$e=!!B.morphAttributes.position,Mt=!!B.morphAttributes.normal,Ut=!!B.morphAttributes.color,Wt=Ji;L.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Wt=P.toneMapping);let Lt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,yn=Lt!==void 0?Lt.length:0,J=Ke.get(L),me=E.state.lights;if(X===!0&&(ie===!0||v!==re)){let Ct=v===re&&L.id===ee;Ee.setState(L,v,Ct)}let pe=!1,Je=!1;L.version===J.__version?J.needsLights&&J.lightsStateVersion!==me.state.version||z.isBatchedMesh&&J.batching===!1||!z.isBatchedMesh&&J.batching===!0||z.isBatchedMesh&&J.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&J.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&J.instancing===!1||!z.isInstancedMesh&&J.instancing===!0||z.isSkinnedMesh&&J.skinning===!1||!z.isSkinnedMesh&&J.skinning===!0||z.isInstancedMesh&&J.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&J.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&J.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&J.instancingMorph===!1&&z.morphTexture!==null||J.envMap!==we||L.fog===!0&&J.fog!==fe||J.numClippingPlanes!==void 0&&(J.numClippingPlanes!==Ee.numPlanes||J.numIntersection!==Ee.numIntersection)||J.vertexAlphas!==nt||J.vertexTangents!==_t||J.morphTargets!==$e||J.morphNormals!==Mt||J.morphColors!==Ut||J.morphTargetsCount!==yn||J.numLightProbeGrids!==Da(E.state.lightProbeGridArray)?pe=!0:(J.outputColorSpace!==he||J.toneMapping!==Wt)&&(Je=!0):(pe=!0,J.__version=L.version);let je=J.currentProgram;(pe===!0||Je===!0)&&(je=Je===!0?Lh(L,A,z,he,Wt):Is(L,A,z),I&&L.isNodeMaterial&&I.onUpdateProgram(L,je,J));let at=!1,dt=!1,xt=!1,it=je.getUniforms(),Ft=J.uniforms;if(Be.useProgram(je.program)&&(at=!0,dt=!0,xt=!0),L.id!==ee&&(ee=L.id,dt=!0),at||re!==v){Be.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),it.setValue(j,"projectionMatrix",v.projectionMatrix),it.setValue(j,"viewMatrix",v.matrixWorldInverse);let Zt=it.map.cameraPosition;Zt!==void 0&&Zt.setValue(j,ne.setFromMatrixPosition(v.matrixWorld)),jt.logarithmicDepthBuffer&&it.setValue(j,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(L.isMeshPhongMaterial||L.isMeshToonMaterial||L.isMeshLambertMaterial||L.isMeshBasicMaterial||L.isMeshStandardMaterial||L.isShaderMaterial)&&it.setValue(j,"isOrthographic",v.isOrthographicCamera===!0),re!==v&&(re=v,dt=!0,xt=!0)}if(J.needsLights&&(me.state.sunShadowMap.length>0&&it.setValue(j,"sunShadowMap",me.state.sunShadowMap,Qe),me.state.directionalShadowMap.length>0&&it.setValue(j,"directionalShadowMap",me.state.directionalShadowMap,Qe),me.state.spotShadowMap.length>0&&it.setValue(j,"spotShadowMap",me.state.spotShadowMap,Qe),me.state.pointShadowMap.length>0&&it.setValue(j,"pointShadowMap",me.state.pointShadowMap,Qe)),z.isSkinnedMesh){it.setOptional(j,z,"bindMatrix"),it.setOptional(j,z,"bindMatrixInverse");let Ct=z.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),it.setValue(j,"boneTexture",Ct.boneTexture,Qe))}z.isBatchedMesh&&(it.setOptional(j,z,"batchingTexture"),it.setValue(j,"batchingTexture",z._matricesTexture,Qe),it.setOptional(j,z,"batchingIdTexture"),it.setValue(j,"batchingIdTexture",z._indirectTexture,Qe),it.setOptional(j,z,"batchingColorTexture"),z._colorsTexture!==null&&it.setValue(j,"batchingColorTexture",z._colorsTexture,Qe));let Bt=B.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&$.update(z,B,je),(dt||J.receiveShadow!==z.receiveShadow)&&(J.receiveShadow=z.receiveShadow,it.setValue(j,"receiveShadow",z.receiveShadow)),(L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial)&&L.envMap===null&&A.environment!==null&&(Ft.envMapIntensity.value=A.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Bv()),dt){if(it.setValue(j,"toneMappingExposure",P.toneMappingExposure),J.needsLights&&W(Ft,xt),fe&&L.fog===!0&&ke.refreshFogUniforms(Ft,fe),ke.refreshMaterialUniforms(Ft,L,Ne,qe,E.state.transmissionRenderTarget[v.id]),J.needsLights&&J.numLightProbeGrids>0){let Ct=_,Zt=0;for(let vt of E.state.lightProbeGridArray)vt.texture!==null&&(Ct.textures[Zt]=vt.texture,Ct.min[Zt]=vt.boundingBox.min,Ct.max[Zt]=vt.boundingBox.max,Ct.resolution[Zt]=vt.resolution,Ct.intensity[Zt]=vt.intensity,Zt++);for(let vt in Ct)Ct[vt].length=Zt;Ft.probesSH.value=Ct.textures,Ft.probesMin.value=Ct.min,Ft.probesMax.value=Ct.max,Ft.probesResolution.value=Ct.resolution,Ft.probesIntensity.value=Ct.intensity}ga.upload(j,ol(J),Ft,Qe)}if(L.isShaderMaterial&&L.uniformsNeedUpdate===!0&&(ga.upload(j,ol(J),Ft,Qe),L.uniformsNeedUpdate=!1),L.isSpriteMaterial&&it.setValue(j,"center",z.center),it.setValue(j,"modelViewMatrix",z.modelViewMatrix),it.setValue(j,"normalMatrix",z.normalMatrix),it.setValue(j,"modelMatrix",z.matrixWorld),L.uniformsGroups!==void 0){let Ct=L.uniformsGroups;for(let Zt=0,vt=Ct.length;Zt<vt;Zt++){let Dt=Ct[Zt];Ye.update(Dt,je),Ye.bind(Dt,je)}}return je}function W(v,A){v.ambientLightColor.needsUpdate=A,v.sunLights.needsUpdate=A,v.sunLightShadows.needsUpdate=A,v.directionalLights.needsUpdate=A,v.directionalLightShadows.needsUpdate=A,v.pointLights.needsUpdate=A,v.pointLightShadows.needsUpdate=A,v.spotLights.needsUpdate=A,v.spotLightShadows.needsUpdate=A,v.rectAreaLights.needsUpdate=A,v.hemisphereLights.needsUpdate=A}function K(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(v,A,B){let L=Ke.get(v);L.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,L.__autoAllocateDepthBuffer===!1&&(L.__useRenderToTexture=!1),Ke.get(v.texture).__webglTexture=A,Ke.get(v.depthTexture).__webglTexture=L.__autoAllocateDepthBuffer?void 0:B,L.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,A){let B=Ke.get(v);B.__webglFramebuffer=A,B.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(v,A=0,B=0){se=v,G=A,k=B;let L=null,z=!1,fe=!1;if(v){let he=Ke.get(v);if(he.__useDefaultFramebuffer!==void 0){Be.bindFramebuffer(j.FRAMEBUFFER,he.__webglFramebuffer),ce.copy(v.viewport),be.copy(v.scissor),Oe=v.scissorTest,Be.viewport(ce),Be.scissor(be),Be.setScissorTest(Oe),ee=-1;return}else if(he.__webglFramebuffer===void 0)Qe.setupRenderTarget(v);else if(he.__hasExternalTextures)Qe.rebindTextures(v,Ke.get(v.texture).__webglTexture,Ke.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let nt=v.depthTexture;if(he.__boundDepthTexture!==nt){if(nt!==null&&Ke.has(nt)&&(v.width!==nt.image.width||v.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(v)}}let Me=v.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(fe=!0);let we=Ke.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(we[A])?L=we[A][B]:L=we[A],z=!0):v.samples>0&&Qe.useMultisampledRTT(v)===!1?L=Ke.get(v).__webglMultisampledFramebuffer:Array.isArray(we)?L=we[B]:L=we,ce.copy(v.viewport),be.copy(v.scissor),Oe=v.scissorTest}else ce.copy(V).multiplyScalar(Ne).round(),be.copy(Y).multiplyScalar(Ne).round(),Oe=xe;if(B!==0&&(L=R),Be.bindFramebuffer(j.FRAMEBUFFER,L)&&Be.drawBuffers(v,L),Be.viewport(ce),Be.scissor(be),Be.setScissorTest(Oe),z){let he=Ke.get(v.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+A,he.__webglTexture,B)}else if(fe){let he=A;for(let Me=0;Me<v.textures.length;Me++){let we=Ke.get(v.textures[Me]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Me,we.__webglTexture,B,he)}}else if(v!==null&&B!==0){let he=Ke.get(v.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,he.__webglTexture,B)}ee=-1};function ae(v){let A=Ke.get(v);return(A.__readFormat!==v.format||A.__readType!==v.type)&&(A.__readFormat=v.format,A.__readType=v.type,A.__formatReadable=jt.textureFormatReadable(v.format),A.__typeReadable=jt.textureTypeReadable(v.type)),A}this.readRenderTargetPixels=function(v,A,B,L,z,fe,Te,he=0){if(!(v&&v.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ke.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let we=Be.getBoundFramebuffer(j.READ_FRAMEBUFFER);Be.bindFramebuffer(j.READ_FRAMEBUFFER,Me);try{let nt=v.textures[he],_t=nt.format,$e=nt.type;v.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+he);let Mt=ae(nt);if(Mt.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=v.width-L&&B>=0&&B<=v.height-z&&j.readPixels(A,B,L,z,Fe.convert(_t),Fe.convert($e),fe)}finally{Be.bindFramebuffer(j.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(v,A,B,L,z,fe,Te,he=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ke.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(A>=0&&A<=v.width-L&&B>=0&&B<=v.height-z){let we=Be.getBoundFramebuffer(j.READ_FRAMEBUFFER);Be.bindFramebuffer(j.READ_FRAMEBUFFER,Me);let nt=v.textures[he],_t=nt.format,$e=nt.type;v.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+he);let Mt=ae(nt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Ut),j.bufferData(j.PIXEL_PACK_BUFFER,fe.byteLength,j.STREAM_READ),j.readPixels(A,B,L,z,Fe.convert(_t),Fe.convert($e),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Be.bindFramebuffer(j.READ_FRAMEBUFFER,we);let Wt=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Qd(j,Wt,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Ut),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,fe),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Ut),j.deleteSync(Wt),fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,A=null,B=0){let L=Math.pow(2,-B),z=Math.floor(v.image.width*L),fe=Math.floor(v.image.height*L),Te=A!==null?A.x:0,he=A!==null?A.y:0;Qe.setTexture2D(v,0),Be.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,B,0,0,Te,he,z,fe),Be.unbindTexture()},this.copyTextureToTexture=function(v,A,B=null,L=null,z=0,fe=0){let Te,he,Me,we,nt,_t,$e,Mt,Ut,Wt=v.isCompressedTexture?v.mipmaps[fe]:v.image;if(B!==null)Te=B.max.x-B.min.x,he=B.max.y-B.min.y,Me=B.isBox3?B.max.z-B.min.z:1,we=B.min.x,nt=B.min.y,_t=B.isBox3?B.min.z:0;else{let it=Math.pow(2,-z);Te=Math.floor(v.width*it),he=Math.floor(v.height*it),v.isDataArrayTexture?Me=Wt.depth:v.isData3DTexture?Me=Math.floor(Wt.depth*it):Me=1,we=0,nt=0,_t=0}L!==null?($e=L.x,Mt=L.y,Ut=L.z):($e=0,Mt=0,Ut=0);let Lt=Fe.convert(A.format),yn=Fe.convert(A.type),J;A.isData3DTexture?(Qe.setTexture3D(A,0),J=j.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(Qe.setTexture2DArray(A,0),J=j.TEXTURE_2D_ARRAY):(Qe.setTexture2D(A,0),J=j.TEXTURE_2D),Be.activeTexture(j.TEXTURE0),Be.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,A.flipY),Be.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Be.pixelStorei(j.UNPACK_ALIGNMENT,A.unpackAlignment);let me=Be.getParameter(j.UNPACK_ROW_LENGTH),pe=Be.getParameter(j.UNPACK_IMAGE_HEIGHT),Je=Be.getParameter(j.UNPACK_SKIP_PIXELS),je=Be.getParameter(j.UNPACK_SKIP_ROWS),at=Be.getParameter(j.UNPACK_SKIP_IMAGES);Be.pixelStorei(j.UNPACK_ROW_LENGTH,Wt.width),Be.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Wt.height),Be.pixelStorei(j.UNPACK_SKIP_PIXELS,we),Be.pixelStorei(j.UNPACK_SKIP_ROWS,nt),Be.pixelStorei(j.UNPACK_SKIP_IMAGES,_t);let dt=v.isDataArrayTexture||v.isData3DTexture,xt=A.isDataArrayTexture||A.isData3DTexture;if(v.isDepthTexture){let it=Ke.get(v),Ft=Ke.get(A),Bt=Ke.get(it.__renderTarget),Ct=Ke.get(Ft.__renderTarget);Be.bindFramebuffer(j.READ_FRAMEBUFFER,Bt.__webglFramebuffer),Be.bindFramebuffer(j.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Zt=0;Zt<Me;Zt++)dt&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ke.get(v).__webglTexture,z,_t+Zt),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ke.get(A).__webglTexture,fe,Ut+Zt)),j.blitFramebuffer(we,nt,we+Te,nt+he,$e,Mt,$e+Te,Mt+he,j.DEPTH_BUFFER_BIT,j.NEAREST);Be.bindFramebuffer(j.READ_FRAMEBUFFER,null),Be.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(z!==0||v.isRenderTargetTexture||Ke.has(v)){let it=Ke.get(v),Ft=Ke.get(A);Be.bindFramebuffer(j.READ_FRAMEBUFFER,D),Be.bindFramebuffer(j.DRAW_FRAMEBUFFER,H);for(let Bt=0;Bt<Me;Bt++)dt?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,it.__webglTexture,z,_t+Bt):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,it.__webglTexture,z),xt?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ft.__webglTexture,fe,Ut+Bt):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ft.__webglTexture,fe),z!==0?j.blitFramebuffer(we,nt,we+Te,nt+he,$e,Mt,$e+Te,Mt+he,j.COLOR_BUFFER_BIT,j.NEAREST):xt?j.copyTexSubImage3D(J,fe,$e,Mt,Ut+Bt,we,nt,Te,he):j.copyTexSubImage2D(J,fe,$e,Mt,we,nt,Te,he);Be.bindFramebuffer(j.READ_FRAMEBUFFER,null),Be.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else xt?v.isDataTexture||v.isData3DTexture?j.texSubImage3D(J,fe,$e,Mt,Ut,Te,he,Me,Lt,yn,Wt.data):A.isCompressedArrayTexture?j.compressedTexSubImage3D(J,fe,$e,Mt,Ut,Wt.width,Wt.height,Me,Lt,Wt.data):j.texSubImage3D(J,fe,$e,Mt,Ut,Te,he,Me,Lt,yn,Wt):v.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,fe,$e,Mt,Te,he,Lt,yn,Wt.data):v.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,fe,$e,Mt,Wt.width,Wt.height,Lt,Wt.data):j.texSubImage2D(j.TEXTURE_2D,fe,$e,Mt,Te,he,Lt,yn,Wt);Be.pixelStorei(j.UNPACK_ROW_LENGTH,me),Be.pixelStorei(j.UNPACK_IMAGE_HEIGHT,pe),Be.pixelStorei(j.UNPACK_SKIP_PIXELS,Je),Be.pixelStorei(j.UNPACK_SKIP_ROWS,je),Be.pixelStorei(j.UNPACK_SKIP_IMAGES,at),fe===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&j.generateMipmap(J),Be.unbindTexture()},this.initRenderTarget=function(v){Ke.get(v).__webglFramebuffer===void 0&&Qe.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Qe.setTextureCube(v,0):v.isData3DTexture?Qe.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Qe.setTexture2DArray(v,0):Qe.setTexture2D(v,0),Be.unbindTexture()},this.resetState=function(){G=0,k=0,se=null,Be.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var fi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ov=new dr(-1,1,1,-1,0,1),nf=class extends At{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},Hv=new nf,Vs=class{constructor(e){this._mesh=new He(Hv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ov)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ma=class extends fi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Es.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Vs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends fi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},vh=class extends fi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ma(ya),this.copyPass.material.blending=ys,this.timer=new bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(a instanceof Go?i=!0:a instanceof vh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yr=class extends fi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var zp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ws=class n extends fi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let p=new bn(r,a,{type:Cn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+f,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let u=new bn(r,a,{type:Cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=zp;this.highPassUniforms=Es.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Es.clone(ya.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:ya.vertexShader,fragmentShader:ya.fragmentShader,premultipliedAlpha:!0,blending:wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new ct,this._fsQuad=new Vs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,h=o+l;s.push((a*o+(a+1)*l)/h),r.push(h)}return new nn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ws.BlurDirectionX=new Se(1,0);Ws.BlurDirectionY=new Se(0,1);var Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var yh=class extends fi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Es.clone(Vo.uniforms),this.material=new ha({name:Vo.name,uniforms:this.uniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader}),this._fsQuad=new Vs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===To?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function bt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let h=0;for(let f=0;f<n.length;++f){let p=n[f],u=0,d=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(p.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in p.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,g,f),h+=g}}if(t){let f=0,p=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)p.push(d.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(p)}for(let f in r){let p=kp(r[f]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,p)}for(let f in a){let p=a[f][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<p;++u){let d=[];for(let y=0;y<a[f].length;++y)d.push(a[f][y][u]);let g=kp(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function kp(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let f=n[h];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=f.isInterleavedBufferAttribute?ni:f.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new sn(a,t,i),l=0;for(let h=0;h<n.length;++h){let f=n[h];if(f.isInterleavedBufferAttribute){let p=l/t;for(let u=0,d=f.count;u<d;u++)for(let g=0;g<t;g++){let y=f.getComponent(u,g);o.setComponent(u+p,g,y)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var Wp=new Float64Array(1),Gp=new Int32Array(Wp.buffer);function Mh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),h=o*l,f=new Float64Array(r*s),p=0;for(let E of i){let m=E.itemSize;for(let S=0;S<r;S++)for(let N=0;N<m;N++){let P=Math.trunc(E.getComponent(S,N)*l+h)+0;f[S*s+p+N]=P===P?P:.5}p+=m}let u=1;for(;u<r*2;)u<<=1;let d=u-1,g=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),c=new Uint32Array(a),M=0;for(let E=0;E<a;E++){let m=t?t.getX(E):E,S=y[m];if(S===4294967295){let N=m*s,P=-2128831035;for(let I=0;I<s;I++)Wp[0]=f[N+I],P^=Gp[0]^Gp[1],P=Math.imul(P,2654435761),P^=P>>>16;P=Math.imul(P,2246822507),P^=P>>>13,P=Math.imul(P,3266489909),P^=P>>>16;let F=P&d;for(;;){let I=g[F];if(I===4294967295){x[M]=m,S=M++,g[F]=m;break}let R=I*s,D=!0;for(let H=0;H<s;H++)if(f[R+H]!==f[N+H]){D=!1;break}if(D){S=y[I];break}F=F+1&d}y[m]=S}c[E]=S}let T=x.subarray(0,M),_=new Map,b=n.clone();for(let E in n.attributes)b.setAttribute(E,Vp(n.attributes[E],T,_));for(let E in n.morphAttributes)b.morphAttributes[E]=n.morphAttributes[E].map(m=>Vp(m,T,_));return b.setIndex(M>65535?new lr(c.buffer,1):new or(c,1)),b}function Vp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let f=0;f<r;f++)l[h*r+f]=s.array[e[h]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var fn="#05060a",ht=Math.PI*2,vi={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function ze(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=fn,n.lineJoin="round",n.stroke())}function _i(n,e,t,i,s,r,a,o,l=.38,h=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(h,a),f.addColorStop(h+.01,o),f.addColorStop(1,o),f}function ri(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),(Xs[0]||Xs[1]!==1)&&(n.translate(Xs[0],0),n.scale(1-Xs[0]*.006,Xs[1])),t(s),n.restore()}function Xo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=fn,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function di(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function zv(n,e,t){Xo(n,76,0,ht,25,"#2c3440",5.5),Xo(n,85.5,0,ht,6,"#a9b7c6",0),Xo(n,81.5,0,ht,2.5,"#5c697a",0),Xo(n,66,0,ht,5,"#141922",0),ri(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),ri(n,t,()=>{let i=ht/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ht),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=fn,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=fn,n.stroke()}),ri(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ht),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=fn,n.stroke()},ht/t/2)}var kv={vibrosword(n){let e=vi.melee;ri(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];di(n,e.c,14,()=>ze(n,t,"#e9f2fb",6)),n.save(),ze(n,t,null,0),n.clip(),ze(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),ze(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=vi.melee;ri(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}ze(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),ze(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),ze(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),ze(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};ri(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];di(n,"#c86bff",24,()=>ze(n,t,e.c,5.5)),n.save(),ze(n,t,null,0),n.clip(),ze(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),ze(n,t,null,5.5)})},hydrohammer(n){let e=vi.melee;ri(n,4,()=>{ze(n,[[84,-11],[104,-11],[104,11],[84,11]],_i(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),ze(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],_i(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),ze(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=vi.gun;ri(n,6,()=>{for(let t of[-9,0,9])ze(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],_i(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);ze(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ht),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};ri(n,6,()=>{ze(n,[[88,-14],[112,-14],[112,14],[88,14]],_i(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),ze(n,[[110,-16],[123,-16],[123,16],[110,16]],_i(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=vi.gun;n.save(),ze(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),ze(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),di(n,"#6ff",22,()=>ze(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),ze(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])ze(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};ri(n,2,()=>{ze(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],_i(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),ze(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),di(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ht),n.fill()})})},missilepod(n){let e=vi.blast;ri(n,4,()=>{for(let t of[-17,0,17])ze(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);ze(n,[[84,-30],[110,-30],[110,30],[84,30]],_i(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=fn;for(let t of[-20,0,20])ze(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],fn,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};ri(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ht),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ht),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ht),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=fn,n.beginPath(),n.arc(106,0,20,0,ht),n.stroke(),ze(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};ri(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];di(n,"#ff7a1a",20,()=>ze(n,t,"#ff4a1a",5.5)),ze(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),ze(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],_i(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};Xo(n,112,0,ht,9,"#1b2b66",5),di(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ht,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),ri(n,6,()=>{ze(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],_i(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),ze(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},Gv={vibrosword:[vi.melee,4],chainaxe:[vi.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[vi.melee,4],gatling:[vi.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[vi.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[vi.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},Vv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Xs=[0,1];function rf(n,e){Xs=[0,1],zv(n,...Gv[e]),Xs=Vv[e],kv[e](n),Xs=[0,1]}var $t=41,ut=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),t(s),n.restore()};function Xt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ht),n.arc(0,0,e,0,ht,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=fn,n.beginPath(),n.arc(0,0,t,0,ht),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ht),n.stroke())}function kt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ht),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=fn,n.stroke())}function yt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=fn,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function Sh(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let h=t-e;n.lineWidth=h*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let p=e+h*(.32+f*.1),u=.07*80/p;for(let d=-i-u;d<i+u;d+=u)n.beginPath(),n.arc(Math.cos(d+f%2*u/2)*p,Math.sin(d+f%2*u/2)*p,h*.055*(1-f*.2),0,ht),n.fill()}n.lineWidth=h*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=fn,n.lineJoin="round",n.stroke())}function Wv(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function ji(n,e,t){n.save(),n.beginPath(),Wv(n,e),n.clip(),t(),n.restore()}function Wo(n,e,t,i=5,s="#d5dfea"){kt(n,e,t,i,s,3),yt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,fn)}function on(n,e,t,i=56){Xt(n,$t,i,"#1b222d",5),n.beginPath(),n.arc(0,0,($t+i)/2+1,0,ht),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,($t+i)/2+2,0,ht),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var sf=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=fn,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},Xv={berserker(n){Xt(n,$t,96,"#4a0d1a"),ut(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];ze(n,e,"#ff3348",0),ji(n,e,()=>{ze(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),yt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),ze(n,e,null,5.5),yt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,fn)}),on(n,"#d5dee8","#fff"),ut(n,6,()=>ze(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Xt(n,$t,100,"#3c4756"),ut(n,6,()=>{Sh(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ht/12),ut(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];ze(n,e,"#8fa3b8",0),ji(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),yt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),ze(n,e,null,5.5),ze(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),on(n,"#4da3ff","#dff0ff")},assassin(n){Xt(n,$t,86,"#191327"),ut(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];ze(n,t,e%2?"#2b2440":"#b066ff",0),ji(n,t,()=>{ze(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),yt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),ze(n,t,null,5.5)}),on(n,"#b066ff","#f1e2ff")},mage(n){Xt(n,$t,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ht/6)*e,Math.sin(i*ht/6)*e]);di(n,"#29e0d0",10,()=>yt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ut(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];ze(n,t,"#1fbcae",0),ji(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),yt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),ze(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];yt(n,i,4.5,"#eafffc",2.5)}),on(n,"#29e0d0","#eafffc",60)},hunter(n){Xt(n,$t,88,"#16332c"),ut(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];ze(n,e,"#2f7d5c",0),ji(n,e,()=>{ze(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),yt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),ze(n,e,null,5.5),di(n,"#00f0ff",10,()=>yt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),on(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),ze(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),ze(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Xt(n,$t,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ht),n.arc(0,0,$t,0,ht,!0),n.clip(),ze(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ht),n.fill();for(let e of[-24,0,24])ze(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])yt(n,[[e*62,8+t*.6],[e*98,t]],4.5,fn);for(let e of[-1,1]){kt(n,e*74,78,27,"#ffb84d",5.5),kt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])kt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}on(n,"#00f0ff","#dffcff",54)},rat(n){ut(n,12,()=>ze(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Xt(n,$t,104,"#d95a3a"),Xt(n,60,82,"#5a2417",4),ut(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ht/6)*13,Math.sin(t*ht/6)*13]);ze(n,e,"#d5dee8",4),kt(n,93,0,5.5,"#5c697a",3)}),ut(n,9,()=>ze(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),on(n,"#ff6b6b","#ffe0dc")},rex(n){Xt(n,$t,92,"#3b1018"),ut(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];ze(n,e,"#e8364a",0),ji(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),ze(n,e,null,6);for(let t of[-17,0,17])yt(n,[[100,t],[125,t]],4.5,fn);for(let t of[-26,-9,8,25])kt(n,109,t,5.5,"#e8f0f8",3);ze(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ut(n,4,()=>Wo(n,78,0,9),ht/8),on(n,"#ffd23d","#fff7c9")},octo(n){ut(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";yt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),yt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])kt(n,r,a+5,3.2,"#ffd0ee",0)}),Xt(n,$t,78,"#6b46e0"),ut(n,8,()=>kt(n,66,0,6,"#29e0ff",3.5),ht/16),on(n,"#ff7ad9","#ffe3f7",54)},rider(n){ut(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];yt(n,t,14,"#93a2b3",5),yt(n,t,5,"#f3f8ff"),kt(n,121,e*40,8,"#ff7a1a",4.5)}}),ut(n,2,()=>{n.save(),n.translate(0,-82),Xt(n,16,40,"#171b23",5),n.save(),ut(n,14,()=>yt(n,[[34,0],[40,0]],4,"#5c697a")),ut(n,8,()=>yt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ht),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),kt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ht/2]){n.save(),n.rotate(e),Sh(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])ze(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Xt(n,$t,70,"#ffb000"),ut(n,6,()=>ze(n,[[58,-5],[70,-9],[70,9],[58,5]],fn,0)),on(n,"#d5dfea","#fff",57)},tesla(n){Xt(n,$t,108,"#24324a"),Xt(n,90,108,"#5b7492",4),di(n,"#7fdfff",16,()=>ut(n,9,()=>yt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ut(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])ze(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],_i(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);di(n,"#7fdfff",18,()=>kt(n,118,0,9,"#eafaff",4))}),on(n,"#7fdfff","#fff",58)},cactus(n){ut(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];ze(n,e,"#3fd67f",0),ji(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])yt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");yt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),ze(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])yt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ut(n,6,e=>{if(e%2)return kt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)kt(n,88+Math.cos(t*ht/5)*9,Math.sin(t*ht/5)*9,7,"#ff6fae",3);kt(n,88,0,5.5,"#fcee0a",3)},ht/12),on(n,"#59f2a1","#e4fff0",54)},erin(n){Xt(n,$t,96,"#37424f"),ut(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];ze(n,e,"#fcee0a",0),ji(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),ze(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),ze(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),yt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),ze(n,e,null,6);for(let t of[-34,34])Wo(n,72,t,5.5);yt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,fn)}),on(n,"#8fa3b8","#f0f6fb")},jack(n){Xt(n,$t,116,"#c96a14",6),ut(n,6,()=>{Sh(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),kt(n,88,0,.1,null,0)},ht/12),ut(n,6,()=>{kt(n,88,0,21,"#2a1a10",5.5),kt(n,88,0,14,_i(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),kt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ht/4+ht/24*2),ze(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();on(n,"#ff2a55","#ffd0da",57)},dj(n){Xt(n,$t,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ht),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ht/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ut(n,24,t=>{let i=e[t%12];ze(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Xt(n,$t,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ht),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ut(n,4,()=>kt(n,112,0,6.5,"#fcee0a",4))},spam(n){Xt(n,$t,104,"#e8a800"),ut(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;ze(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),ze(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),yt(n,[[-i,-t],[-6,-5]],3.5,fn),yt(n,[[-i,t],[-6,5]],3.5,fn),e%2?(kt(n,2,0,11,"#ff2a55",4.5),sf(n,"!",2,0,15,"#fff",Math.PI/2)):kt(n,2,0,8,"#00c8f0",4),n.restore()}),on(n,"#fcee0a","#fffce0")},nova(n){Xt(n,$t,118,"#0b2a55",6),Xt(n,104,118,"#1586c4",4),ut(n,8,e=>{di(n,"#00f0ff",6,()=>{yt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),yt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),kt(n,98,e%2?9:-9,6,"#eaffff",3.5),kt(n,82,19,4.5,"#ff7ad9",3)}),ut(n,4,()=>{ze(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),yt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),yt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])yt(n,[[106,e],[113,e]],4,"#d5dfea")},ht/16),on(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ut(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];ze(n,a,i,0),ji(n,a,()=>{ze(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),yt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),ze(n,a,null,5)},t*3);on(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Xt(n,$t,118,e?"#f2f7fb":"#1fb3aa",6),Xt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ht),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])yt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);yt(n,[[0,-118],[0,-$t]],7,"#fcee0a",4),yt(n,[[0,$t],[0,118]],7,"#fcee0a",4),sf(n,"0",-77,0,46,"#eafffc"),sf(n,"1",77,0,46,"#29e0d0"),on(n,"#fcee0a","#fff",53)},chrono(n){ut(n,16,()=>ze(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Xt(n,$t,112,"#f0b83c",5.5),Xt(n,56,98,"#dff6ff",5),ut(n,12,e=>yt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,fn)),n.save(),n.rotate(-.95),ze(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),ze(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ut(n,8,()=>Wo(n,105,0,4.5,"#fff3c4"),ht/16),on(n,"#f0b83c","#fff3c4",57)},david(n){Xt(n,$t,116,"#e3e9ef",6),Xt(n,98,116,"#b7c3cf",4),ut(n,8,()=>{ze(n,[[62,-13],[96,-13],[96,13],[62,13]],_i(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])yt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ut(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),ze(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),yt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),yt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),on(n,"#f6c343","#fff6d6",57)},sheep(n){ut(n,11,()=>kt(n,100,0,27,"#c9a7ff",6)),kt(n,0,0,104,"#c9a7ff",0),ut(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ut(n,9,()=>kt(n,78,0,19,"#dcc6ff",4.5),.2),ut(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ut(n,3,()=>di(n,"#fcee0a",8,()=>ze(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Xt(n,$t,64,"#e9dcff",5),on(n,"#7fdfff","#fff",54)},maiden(n){ut(n,12,e=>ze(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Xt(n,$t,100,"#2c2533",5.5),Xt(n,90,100,"#d8b46a",4),ut(n,12,e=>{ze(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),yt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ut(n,12,()=>kt(n,84,0,4.5,"#d8b46a",3),ht/24),on(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Xt(n,$t,96,"#20262f"),ut(n,7,i=>{Sh(n,55,t[i],.41,...e[i],5.5),Wo(n,t[i]-14,16,4.6),Wo(n,t[i]-14,-16,4.6)}),ut(n,7,()=>{for(let i of[70,82,94])yt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ht/14),on(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ut(n,7,()=>{ze(n,e,"#ff7ad9",6),ji(n,e,()=>{ze(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),yt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ut(n,7,t=>kt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),on(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Xt(n,$t,88,"#2b1145"),ut(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];yt(n,i,15,"#6a2bb8",5),yt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ut(n,4,()=>{ze(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),kt(n,91,0,10,"#ff2a8a",4),ze(n,[[91,-8],[94,0],[91,8],[88,0]],fn,0),kt(n,95,-4,2.4,"#fff",0)},ht/16),on(n,"#ff2a8a","#ffd0e6",56)},undead(n){Xt(n,$t,92,"#16382c"),di(n,"#59f2a1",12,()=>ut(n,5,()=>kt(n,76,0,6,"#8dffc4",0),ht/10)),ut(n,10,()=>{yt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),yt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ut(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),kt(n,0,-5,20,"#ecebd6",5.5),ze(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),kt(n,-8,-4,5.6,"#0f2a20",0),kt(n,8,-4,5.6,"#0f2a20",0),kt(n,-8,-4,2.4,"#8dffc4",0),kt(n,8,-4,2.4,"#8dffc4",0),yt(n,[[-3,14],[-3,21]],2.6,fn),yt(n,[[4,14],[4,21]],2.6,fn),n.restore()}),on(n,"#59f2a1","#e4fff0",55)}};function af(n,e){Xv[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,$t-2.5,0,ht),n.fill(),n.restore()}var qs=Math.PI*2,es=272,ba=80,lf=n=>n&&n.stops?lf(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function qv(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(p,u)=>{let d=t.M;return[d[0]*p+d[2]*u+d[4],d[1]*p+d[3]*u+d[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(p,u,d,g,y,x)=>{let[c,M,T,_,b,E]=t.M;t.M=[c*p+T*u,M*p+_*u,c*d+T*g,M*d+_*g,c*y+T*x+b,M*y+_*x+E]},l=(p,u)=>{for(let d=1;d<=p;d++)a().p.push(s(...u(d/p)))},h=()=>{let p={stops:[],addColorStop(u,d){p.stops.push(d)}};return p},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(p,u){o(1,0,0,1,p,u)},scale(p,u){o(p,0,0,u,0,0)},rotate(p){o(Math.cos(p),Math.sin(p),-Math.sin(p),Math.cos(p),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(p,u){i.push({p:[s(p,u)],l:[p,u]})},lineTo(p,u){if(!a())return f.moveTo(p,u);a().p.push(s(p,u)),a().l=[p,u]},quadraticCurveTo(p,u,d,g){let[y,x]=a().l;l(6,c=>{let M=1-c;return[M*M*y+2*M*c*p+c*c*d,M*M*x+2*M*c*u+c*c*g]}),a().l=[d,g]},bezierCurveTo(p,u,d,g,y,x){let[c,M]=a().l;l(8,T=>{let _=1-T;return[_*_*_*c+3*_*_*T*p+3*_*T*T*d+T*T*T*y,_*_*_*M+3*_*_*T*u+3*_*T*T*g+T*T*T*x]}),a().l=[y,x]},arc(p,u,d,g,y,x){let c=y-g;x&&c>0&&(c-=qs),!x&&c<0&&(c+=qs);let M=Math.abs(c)>qs-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(c)*Math.sqrt(d*r())*1.15)));if(M){i.push({p:Array.from({length:T},(_,b)=>s(p+Math.cos(b/T*qs)*d,u+Math.sin(b/T*qs)*d)),closed:!0,r:d*r(),c:s(p,u),l:[p+d,u]});return}(!a()||a().r)&&i.push({p:[]});for(let _=0;_<=T;_++){let b=g+c*_/T;a().p.push(s(p+Math.cos(b)*d,u+Math.sin(b)*d))}a().l=[p+Math.cos(y)*d,u+Math.sin(y)*d]},rect(p,u,d,g){f.moveTo(p,u),f.lineTo(p+d,u),f.lineTo(p+d,u+g),f.lineTo(p,u+g),f.closePath()},clip(){t.clip=!0},createLinearGradient:h,createRadialGradient:h,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let p=lf(t.fillStyle),u=i.length&&i[0].r>78;if(!p||t.erase||t.globalAlpha<.6||t.clip&&!u||p==="#05060a"||!i.length||i[0].p.length<3)return;let d=i[0],g=i.slice(1).filter(y=>y.r&&d.r&&y.r<d.r);d.r&&d.r<66&&Math.hypot(...d.c)<2||n.push({p:d.p,holes:g.map(y=>y.p),c:p,neon:t.shadowBlur>0})},stroke(){let p=lf(t.strokeStyle),u=t.lineWidth*r();if(!(!p||t.erase||t.globalAlpha<.6||t.clip||p==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let d of i)if(d.r){if(d.r<62)continue;let g=d.p.length,y=x=>Array.from({length:g},(c,M)=>[d.c[0]+Math.cos(M/g*qs)*x,d.c[1]+Math.sin(M/g*qs)*x]);n.push({p:y(d.r+u/2),holes:[y(d.r-u/2)],c:p,neon:t.shadowBlur>0})}else if(d.p.length>1){let g=d.closed?[...d.p,d.p[0]]:d.p,y=[],x=[];g.forEach((c,M)=>{let T=g[Math.max(0,M-1)],_=g[Math.min(g.length-1,M+1)],b=Math.hypot(_[0]-T[0],_[1]-T[1])||1,E=-(_[1]-T[1])/b*u/2,m=(_[0]-T[0])/b*u/2;y.push([c[0]+E,c[1]+m]),x.unshift([c[0]-E,c[1]-m])}),n.push({p:[...y,...x],holes:[],c:p,neon:t.shadowBlur>0})}}}};for(let p of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,p,{get:()=>t[p],set:u=>{t[p]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:p=>{t.erase=p==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var Yv=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},Xp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function of(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new At;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,h)=>{for(let f=0;f<a.itemSize;f++)o[h*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new sn(o,a.itemSize))}return s}function cf(n,e,t,i,s,r){let{g:a,out:o}=qv();(n==="crown"?af:rf)(a,e);let l=t/128,h=new Float32Array(ba*ba),f=es/ba,p=[],u=[],d=[],g=0,y=0;if(n==="crown"){let m=7;for(let N of e)m=(m*31+N.charCodeAt(0))%9973;let S=5+m%3;for(let N of o){let P=Math.max(...N.p.map(([I,R])=>Math.hypot(I,R))),F=Math.min(...N.p.map(([I,R])=>Math.hypot(I,R)));P>78&&F>P*.97&&(N.p=N.p.map(([I,R])=>{let D=(Math.atan2(R,I)/qs+1)%1*S,H=Math.floor(D),G=D-H,k=1-(.1+.14*(m*(H+3)*7%10)/10)*(G<.82?1-G/.82:(G-.82)/.18);return[I*k,R*k]}))}}for(let m of o){let S=Yv(m.p);if(S<55)continue;let N=1e9,P=-1e9,F=1e9,I=-1e9;for(let[V,Y]of m.p)N=Math.min(N,V),P=Math.max(P,V),F=Math.min(F,Y),I=Math.max(I,Y);let R=[],D=V=>Math.max(0,Math.min(ba-1,Math.floor((V+es/2)/f)));for(let V=D(F);V<=D(I);V++)for(let Y=D(N);Y<=D(P);Y++){let xe=(Y+.5)*f-es/2,te=(V+.5)*f-es/2;Xp(m.p,xe,te)&&!m.holes.some(Q=>Xp(Q,xe,te))&&R.push(V*ba+Y)}let H=R.length?R.map(V=>h[V]).sort((V,Y)=>V-Y):[h[D((F+I)/2)*ba+D((N+P)/2)]],G=n==="crown"&&m.holes.length&&S>9e3,k=G?.03*y++:Math.min(s*1.7,H[Math.floor(H.length*.62)]),se=s*(S>9e3?.8:S>1300?1:S>350?.62:.4),ee=Math.min(k+se,n==="crown"?s*2.1:9);for(let V of R)h[V]=Math.max(h[V],ee);let re=V=>V.map(Y=>new Se(Y[0]*l,Y[1]*l)),ce=new un(re(m.p));for(let V of m.holes)ce.holes.push(new hi(re(V)));let be=Math.min(.045,Math.sqrt(S)*l*.09),Oe=8e-4*(g++%40),de;try{de=new gn(ce,{depth:Math.max(.02,ee-be),bevelEnabled:!0,bevelThickness:be,bevelSize:be,bevelOffset:-be*.5,bevelSegments:1,curveSegments:1})}catch{continue}de=de.index?de.toNonIndexed():de,de.rotateX(Math.PI/2).translate(0,i+ee-be*1+Oe,0);let Ae=new Ie(m.c),De=de.attributes.position,qe=de.attributes.uv,Ne=new Float32Array(De.count*3);for(let V=0;V<De.count;V++){let Y=De.getX(V),xe=De.getZ(V);qe.setXY(V,.5+Y/l/es,.5-xe/l/es),r&&De.setY(V,De.getY(V)+r*Math.max(0,1-Math.hypot(Y,xe)/t)),Ne.set([Ae.r,Ae.g,Ae.b],V*3)}de.setAttribute("color",new sn(Ne,3));let tt=de.groups[0].count,Tt=(V,Y)=>{let xe=new At;for(let te of["position","normal","uv","color"]){let Q=de.attributes[te];xe.setAttribute(te,new sn(Q.array.slice(V*Q.itemSize,Y*Q.itemSize),Q.itemSize))}return xe};m.neon?d.push(of(Tt(0,De.count),i+.03)):(p.push(of(Tt(0,tt),i+.03)),u.push(of(Tt(tt,De.count),i+.03)))}let x=m=>(m=m.filter(S=>S.attributes.position.count)).length?bt(m):null,c={cap:x(p),side:x(u),neon:x(d)},M=x([...p,...u,...d]);for(let m of["normal","uv","color"])M.deleteAttribute(m);let T=Mh(M,.002);T.computeVertexNormals(),c.ink=T;let _=document.createElement("canvas");_.width=_.height=512;let b=_.getContext("2d");b.scale(512/es,512/es),b.translate(es/2,es/2),(n==="crown"?af:rf)(b,e);let E=new ms(_);return E.colorSpace=mn,E.anisotropy=4,c.map=E,c}var Zv=Math.PI*2,hf=.22,qp={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],V:[7,[[0,10],[2.5,10],[3.5,3.6],[4.5,10],[7,10],[4.9,0],[2.1,0]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],C:[6.2,[[1.1,10],[5.2,10],[6.2,9],[6.2,6.4],[3.9,6.4],[3.9,7.8],[2.4,7.8],[2.4,2.2],[3.9,2.2],[3.9,3.6],[6.2,3.6],[6.2,1],[5.2,0],[1.1,0],[0,1.1],[0,8.9]]],T:[6.2,[[0,10],[6.2,10],[6.2,7.8],[4.3,7.8],[4.3,0],[1.9,0],[1.9,7.8],[0,7.8]]],O:[6.6,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],R:[6.6,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,5.2],[5.5,4.3],[6.6,0],[4.2,0],[3.3,3.7],[2.3,3.7],[2.3,0]],[[2.3,5.7],[4.1,5.7],[4.1,7.9],[2.3,7.9]]],Y:[6.8,[[0,10],[2.5,10],[3.4,6.6],[4.3,10],[6.8,10],[4.6,4],[4.6,0],[2.2,0],[2.2,4]]],D:[6.5,[[0,0],[0,10],[5,10],[6.5,8.5],[6.5,1.5],[5,0]],[[2.4,2.2],[3.7,2.2],[4.1,2.6],[4.1,7.4],[3.7,7.8],[2.4,7.8]]],E:[5.8,[[0,0],[0,10],[5.8,10],[5.8,7.8],[2.4,7.8],[2.4,6.1],[5.1,6.1],[5.1,4],[2.4,4],[2.4,2.2],[5.8,2.2],[5.8,0]]],F:[5.7,[[0,0],[0,10],[5.7,10],[5.7,7.8],[2.4,7.8],[2.4,5.9],[5,5.9],[5,3.8],[2.4,3.8],[2.4,0]]],A:[7,[[0,0],[2,10],[5,10],[7,0],[4.6,0],[4.25,2],[2.75,2],[2.4,0]],[[3.05,4],[3.95,4],[3.5,7.2]]],L:[5.5,[[0,0],[0,10],[2.4,10],[2.4,2.2],[5.5,2.2],[5.5,0]]],G:[6.5,[[1.1,10],[5.4,10],[6.5,9],[6.5,7],[4.1,7],[4.1,7.8],[2.4,7.8],[2.4,2.2],[4.1,2.2],[4.1,3.6],[3.2,3.6],[3.2,5.5],[6.5,5.5],[6.5,1.1],[5.4,0],[1.1,0],[0,1.1],[0,8.9]]],M:[8,[[0,0],[0,10],[2.6,10],[4,5.6],[5.4,10],[8,10],[8,0],[5.7,0],[5.7,5],[4.6,1.8],[3.4,1.8],[2.3,5],[2.3,0]]],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]],".":[2.4,[[0,0],[0,2.3],[2.4,2.3],[2.4,0]]]},qo=(n,e,t,i,s)=>{let r=new un(n.map(l=>new Se(...l)));e&&r.holes.push(new hi(e.map(l=>new Se(...l))));let a=new gn(r,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:s??-i,bevelSegments:1}).translate(0,0,-t/2);return a.index?a.toNonIndexed():a},Jv={win:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]},lose:{a:"#5a6684",b:"#ff1f40",hi:"#8f9ab4",lo:"#5a0a1e",s0:"#4a0a1c",s1:"#0c0610"},vs:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]}};function Yp({cel:n,inkOf:e,inkMat:t}){let i={},s=new ct({color:329226}),r=()=>new ct({vertexColors:!0}),a=r(),o=(f,p)=>{let u=f.attributes.position,d=f.attributes.normal,g=[],y=new Ie;for(let x=0;x<u.count;x++)p(y,u.getX(x),u.getY(x),u.getZ(x),d.getX(x),d.getY(x),d.getZ(x)),g.push(y.r,y.g,y.b);return f.setAttribute("color",new ot(g,3)),f},l=(f,p)=>{p.add(new He(f,a),new He(e(f),t))};function h(f){let[p,u]=f.split("|"),d=Jv[u],g=new Ge,y=[],x=new Ie(d.a),c=new Ie(d.b),M=new Ie(d.s0),T=new Ie(d.s1),_=0,b=p.split("/");b.forEach((S,N)=>{let P=[...S].reduce((I,R)=>I+qp[R][0]+.8,-.8);_=Math.max(_,P);let F=-P/2;for(let I of S){let[R,D,H]=qp[I],G=new Ge,k=ee=>ee.map(([re,ce])=>[re-R/2,ce-5]),se=ee=>{o(ee,(ce,be,Oe,de,Ae,De,qe)=>{let Ne=Oe/10+.5;qe>.95?ce.lerpColors(c,x,Ui.smoothstep(Ne,.38,.62)):qe>.3?ce.set(De-Ae*.5>0?d.hi:d.lo):ce.lerpColors(T,M,Ui.clamp(de/2.8+.5,0,1))});let re=ee.attributes.position;for(let ce=0;ce<re.count;ce++)re.setX(ce,re.getX(ce)+re.getY(ce)*hf);return ee.computeVertexNormals(),ee};l(se(qo(k(D),H&&k(H),2.6,.3)),G),I==="!"&&l(se(qo(k([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,2.6,.3)),G),G.userData={x:F+R/2+(b.length>1?(.5-N)*2.6:0),y:(b.length-1)*5.8-N*11.6,i:y.length},F+=R+.8;{let ee=qo(k(D),null,1.6,.1,.75),re=ee.attributes.position;for(let ce=0;ce<re.count;ce++)re.setXYZ(ce,re.getX(ce)+re.getY(ce)*hf+.25,re.getY(ce)-.35,re.getZ(ce)-1.7);if(G.add(new He(ee,s)),I==="!"){let ce=qo(k([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,1.6,.1,.75),be=ce.attributes.position;for(let Oe=0;Oe<be.count;Oe++)be.setXYZ(Oe,be.getX(Oe)+be.getY(Oe)*hf+.25,be.getY(Oe)-.35,be.getZ(Oe)-1.7);G.add(new He(ce,s))}}y.push(G),g.add(G)}});let E=b.length*11.6,m=null;if(d.burst){m=new Ge;for(let[S,N,P]of[[1,d.burst[1],-4.2],[.84,d.burst[0],-3]]){let F=[];for(let H=0;H<28;H++){let G=H/28*Zv+.11,k=(H%2?.7:1+.16*Math.sin(H*2.7))*S;F.push([Math.cos(G)*(_*.62+5)*k,Math.sin(G)*(E*.72+5)*k])}let R=new Ie(N),D=R.clone().multiplyScalar(.45);l(o(qo(F,null,1.1,.3).translate(0,0,P),(H,G,k,se,ee,re,ce)=>H.copy(ce>.9?R:ce>.3?R.clone().lerp(new Ie("#ffffff"),.5):D)),m)}g.add(m)}return{root:g,L:y,star:m,w:_*(d.burst?1.24:1.08)+6,h:E*(d.burst?1.44:1.1)+7,look:u}}return{get(f){return i[f]||(i[f]=h(f))},step(f,p,u){let d=f.look==="lose",g=u?1:0;if(f.root.rotation.set(g?0:.05*Math.sin(p*.9),g?-.14:-.05+.24*Math.sin(p*.8),.06),f.star){let y=g?1:Ui.clamp(p/.3,.01,1);f.star.scale.setScalar(y*(1+(g?0:.025*Math.sin(p*5)))),f.star.rotation.z=g?0:.04*Math.sin(p*1.3)}for(let y of f.L){let x=y.userData,c=g?1:Ui.clamp((p-.1-x.i*.055)/.32,0,1),M=1-(1-c)**3,T=g?0:Math.max(0,Math.sin(p*2.4-x.i*.5)),_=c>=1?0:Math.sin(c*Math.PI);y.visible=c>0,d?(y.position.set(x.x,x.y+(1-M)*26-(x.i%3===1?.7:0),x.i%2?.5:-.3),y.rotation.set(0,0,Math.sin(x.i*5.1)*.07*M+(g?0:.012*Math.sin(p*2+x.i)))):(y.position.set(x.x,x.y+.45*T,(1-M)*40+.7*T),y.rotation.set(0,(1-M)*1.6,0),y.scale.setScalar(1+.2*_))}}}}var ff=Math.PI*2,Zp=5.05,df=.25,$v=(n,e,t)=>Array.from({length:8},(i,s)=>[n+Math.cos((s+.5)/8*ff)*t,e+Math.sin((s+.5)/8*ff)*t]),Kv={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]]},uf=(n,e,t,i)=>{let s=new un(n.map(r=>new Se(...r)));return e&&s.holes.push(new hi(e.map(r=>new Se(...r)))),new gn(s,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:-i,bevelSegments:1}).translate(0,0,-t/2)};function Qv(n,e){let t=n.attributes.position,i=[],s=.07,r=e?Zp+s:Zp-s,a=l=>e?l[1]-r:r-l[1];for(let l=0;l<t.count;l+=3){let h=[0,1,2].map(p=>[t.getX(l+p),t.getY(l+p),t.getZ(l+p)]),f=[];for(let p=0;p<3;p++){let u=h[p],d=h[(p+1)%3],g=a(u),y=a(d);if(g>=0&&f.push(u),g*y<0){let x=g/(g-y);f.push(u.map((c,M)=>c+(d[M]-c)*x))}}for(let p=1;p+1<f.length;p++)i.push(...f[0],...f[p],...f[p+1])}let o=new At;return o.setAttribute("position",new ot(i,3)),o.computeVertexNormals(),o}function Jp(n,e){let t=n.attributes.position,i=n.attributes.normal,s=[],r=new Ie,a=new Ie("#fff52a"),o=new Ie("#ffe600"),l=new Ie("#ff3d78"),h=new Ie("#5a0a4a");for(let f=0;f<t.count;f++){let p=t.getY(f)/10,u=i.getZ(f);u>.95?r.lerpColors(o,a,p):u>.3?r.set(i.getY(f)+i.getX(f)*-.5>0?"#fffbd0":"#d98a00"):r.lerpColors(h,l,Ui.clamp(t.getZ(f)/2.6+.5,0,1)),s.push(r.r,r.g,r.b)}n.setAttribute("color",new ot(s,3));for(let f=0;f<t.count;f++)t.setX(f,t.getX(f)+e+(t.getY(f)-5)*df);return n.computeVertexNormals(),n}function $p({cel:n,inkOf:e,inkMat:t,neon:i,glowTex:s,add:r}){let a=new Ge,o=n(new Kt({vertexColors:!0,flatShading:!0,metalness:0,roughness:.4,envMapIntensity:.7,emissive:5917184,emissiveIntensity:1})),l=n(new Kt({color:723478,metalness:.6,roughness:.35,flatShading:!0})),h=[],f=i(3528959,1.5),p=i(16735432,1.5),u=y=>{let x=new He(e(y),t);return x.scale.setScalar(1),x};for(let y of[0,1]){let x=new Ge,c=[];a.add(x);let M=0,T=6.4+6.4+2.4+6.8+2.8+4*.95;for(let I of"SPIN!"){let[R,D,H]=Kv[I],G=new Ge,k=uf(D.map(([re,ce])=>[re-R/2,ce]),H&&H.map(([re,ce])=>[re-R/2,ce]),2.2,.26),se=[!0,!1].map(re=>{let ce=Jp(Qv(k,re),0),be=new Ge;return be.add(new He(ce,o),u(ce)),G.add(be),be}),ee=null;if(I==="!"){let re=Jp(uf($v(0,0,1.4),null,2.2,.26),0);ee=new Ge;let ce=new Ge;re.translate(1.25,0,0),ce.add(new He(re,o),u(re)),ce.position.x=0,ee.add(ce),ee.position.set(-.2-5*df+.35,1.3,0),G.add(ee)}G.position.set(M+R/2-T/2,-5,0),G.userData={hs:se,dot:ee,x:G.position.x},M+=R+.95,x.add(G),c.push(G)}let _=T/2+2,b=I=>I*df,E=(I,R,D,H)=>{let G=H?[[-_+b(I),I],[_-2+b(I),I],[_+b(I+2),I+2],[_+b(R),R],[-_+b(R),R]]:[[-_+b(I),I],[_+b(I),I],[_+b(R),R],[-_+2+b(R),R],[-_+b(R-2),R-2]],k=uf(G.map(([ee,re])=>[ee+D,re]),null,.9,.2).translate(0,0,-2.2),se=new Ge;return se.add(new He(k,l),u(k)),[se,G.map(([ee,re])=>new q(ee+D,re,-1.68))]},[m,S]=E(.12,6.7,.5,!1),[N,P]=E(-6.7,-.12,-.5,!0),F=(I,R)=>new He(bt(I.slice(1).map((D,H)=>new Vn(new xi(I[H],D),1,.17,6))),R);m.add(F(S.slice(1),f)),N.add(F([P[4],P[0],P[1],P[2]],p)),x.add(m,N),x.position.set(y?3.9:-3.9,y?-7.1:7.1,y?1.2:-.6),h.push({L:x,letters:c,u:m,d:N})}let d=new He(new Yt(78,56),r(s(),6962431,.5));d.position.z=-7,a.add(d);let g=y=>y*y*(3-2*y);return{root:a,step(y,x,c,M){x&&(y=.01);let T=Math.pow(Math.max(0,Math.sin(y*Math.PI*2.2)),3);a.rotation.set(.04+.05*Math.sin(y*.83)+M*.12,-.05+.2*Math.sin(y*.62)+c*.28,.012*Math.sin(y*.9)),a.scale.setScalar(1+.014*T);let _=y%5.3,b=_<.32?(Math.floor(_*25)%2?1:-.6)*(1-_/.32):0;h.forEach((E,m)=>{E.L.rotation.y=.05*Math.sin(y*.8+m*1.7),E.L.position.z=(m?1.2:-.6)+.5*Math.sin(y*1.05+m*2.2),E.u.position.x=b*.8,E.d.position.x=-b*.8,E.letters.forEach((S,N)=>{let P=(y+1.2)%7.5-(m*5+N)*.16,F=P>0&&P<.95?P/.95:0,I=Math.max(0,Math.sin(y*2.6-N*.55-m*.9));S.rotation.y=g(F)*ff,S.position.z=Math.sin(F*Math.PI)*4.2+.35*I,S.position.y=-5+.22*I;let[R,D]=S.userData.hs;R.position.x=.22+b,D.position.x=-.22-b,S.userData.dot&&(S.userData.dot.rotation.y=x?0:y*4.5)})})}}}var jv=Math.PI*2,ey={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},pf={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};Object.assign(pf,{_iron:["#ff2a55",[["ram",0,.22,.9],["ram",.26,.15,.7],["ram",.45,.22,.84],["ram",.72,.2,.76]]],_wild:["#59f2a1",[["claw",0,.24,.95],["claw",.27,.18,.74],["claw",.48,.23,.9],["claw",.75,.2,.8]]],_hack:["#00f0ff",[["step",0,.3,.92],["bolt",.34,.14,.7],["step",.51,.28,.84],["bolt",.83,.13,.66]]],_philo:["#b066ff",[["moon",0,.42,.95],["moon",.5,.42,.82]]]});function mf(n,e=1.2,t=1.42,i=2.62,s){let[r,a]=pf[n]||pf.vibrosword,o=s||r,l=new Ie(o),h=new Ie("#2b3650"),f=new Ie("#46556f"),p=new Ie("#e8f1fa"),u=new Ie("#93a5bb"),d=new Ie("#141a26"),g=[],y=[],x=[],c=(_,b,E,m,S=g)=>{if(S.push(..._,...b,...E),m)for(let N=0;N<3;N++)y.push(m.r,m.g,m.b)},M=(_,b,E,m,S,N)=>{c(_,b,E,S,N),c(_,E,m,S,N)};a.forEach(([_,b,E,m])=>{let S=ey[_],N=S.map(([I,R])=>{let D=t+(i-t)*R*m,H=re=>-(b+I*E)*jv-.42*Math.max(0,re-t)/(i-t),G=1+.1*R*m,k=(re,ce)=>{let be=H(re);return[Math.cos(be)*re,ce,Math.sin(be)*re]},se=e+(D-e)*.5,ee=e+(D-e)*.8;return[k(e,G+.16),k(se,G+.2+.12*R),k(ee,G+.13),k(D,G-.03),k(ee,G-.15),k(e,G-.2)]});for(let I=0;I+1<N.length;I++){let R=N[I],D=N[I+1],H=I===N.length-2;M(R[0],R[1],D[1],D[0],H?h:l),M(R[1],R[2],D[2],D[1],H?h:I%2?f:h),M(R[2],R[3],D[3],D[2],H?u:p),M(R[3],R[4],D[4],D[3],d),M(R[4],R[5],D[5],D[4],d),M(R[5],R[0],D[0],D[5],d);let G=(k,se)=>[k[0],k[1]+se,k[2]];H||M(G(R[1],.012),G(R[1].map((k,se)=>k+(R[2][se]-k)*.16),.014),G(D[1].map((k,se)=>k+(D[2][se]-k)*.16),.014),G(D[1],.012),null,x)}let P=N[0],F=N[N.length-1];for(let I=1;I<5;I++)c(P[0],P[I+1],P[I],u),c(F[0],F[I],F[I+1],u)});let T=(_,b)=>{let E=0;for(let S=0;S<_.length;S+=9)E+=_[S]*(_[S+4]*_[S+8]-_[S+5]*_[S+7])-_[S+1]*(_[S+3]*_[S+8]-_[S+5]*_[S+6])+_[S+2]*(_[S+3]*_[S+7]-_[S+4]*_[S+6]);if(b&&E<0)for(let S=0;S<_.length;S+=9)for(let N=0;N<3;N++)[_[S+3+N],_[S+6+N]]=[_[S+6+N],_[S+3+N]];let m=new At;return m.setAttribute("position",new ot(_,3)),b&&m.setAttribute("color",new ot(b,3)),m.computeVertexNormals(),m};return{body:T(g,y),edge:T(x),col:o}}var Kp=Math.PI*2,gf=110;function Qp({scene:n,u:e,X:t,Z:i,dipAt:s,cel:r,inkOf:a,inkMat:o,once:l}){let h=I=>{I=I.index?I.toNonIndexed():I;for(let R of Object.keys(I.attributes))["position","normal"].includes(R)||I.deleteAttribute(R);return I.computeVertexNormals(),I},f=(I,R,D=.08)=>{let H=new un(I.map(G=>new Se(...G)));return h(new gn(H,{depth:R,bevelEnabled:!0,bevelSize:D,bevelThickness:D,bevelOffset:-D,bevelSegments:1}).translate(0,0,-R/2))},p={box:()=>h(new Tn(2,2,2)),hex:()=>h(new Vt(.9,1,.3,6).rotateX(Math.PI/2)),ball:()=>new xn(1,14,10).toNonIndexed(),rock:()=>h(new _s(1,0)),spike:()=>h(new Yi(.62,2,5).translate(0,1,0)),ring:()=>h(new _n(1,.055,6,48).rotateX(Math.PI/2)),fat:()=>h(new _n(1,.2,6,28).rotateX(Math.PI/2)),disc:()=>h(new Vt(1,1,.06,40)),tube:()=>h(new Vt(1,1,1,40,1,!0).translate(0,.5,0)),claw:()=>f([[-1.1,.95],[-.2,1.05],[.65,.55],[1.15,-.95],[.35,-.05],[-.35,.3],[-1.1,.4]],.3),crescent:()=>{let I=[];for(let R=0;R<=16;R++){let D=-1.15+R/16*2.3;I.push([Math.cos(D),Math.sin(D)])}for(let R=16;R>=0;R--){let D=-1.15+R/16*2.3;I.push([Math.cos(D)*1-.02-.34*Math.cos(D/1.15*Math.PI/2),Math.sin(D)])}return f(I,.1,.02)},gear:()=>{let I=[];for(let D=0;D<40;D++){let H=D/40*Kp,G=D%5<3?1:.76;I.push([Math.cos(H)*G,Math.sin(H)*G])}let R=new un(I.map(D=>new Se(...D)));return R.holes.push(new hi().absarc(0,0,.36,0,Kp,!0)),h(new gn(R,{depth:.22,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1}).translate(0,0,-.11))},egg:()=>{let I=new xn(1,28,20),R=I.attributes.position;for(let D=0;D<R.count;D++){let H=R.getY(D),G=1-.16*H;R.setXYZ(D,R.getX(D)*G,H*1.24,R.getZ(D)*G)}return I.computeVertexNormals(),I.toNonIndexed()},drop:()=>h(new Tn(2,2,2)),feather:()=>f([[0,-1],[.34,-.3],[.3,.5],[0,1.2],[-.16,.4],[-.2,-.4]],.08,.03),petal:()=>f([[0,-1],[.62,-.1],[.4,.8],[0,.55],[-.4,.8],[-.62,-.1]],.05,.02)},u=[()=>r(new Kt({color:16777215,metalness:.25,roughness:.36,emissive:16777215,emissiveIntensity:0})),()=>new ct({color:16777215}),()=>new ct({color:16777215,transparent:!0,depthWrite:!1,side:Ht,blending:wn})],d={},g=new Nt,y=new Hn,x=new Ri(0,0,0,"YXZ"),c=new q,M=new q,T=new Ie,_={},b=(I,R)=>d[I+R]||(d[I+R]=(()=>{let D=l("fxg"+I,p[I]),H=(se,ee,re)=>{let ce=new cr(se,ee,gf);return ce.instanceMatrix.setUsage(hh),ce.frustumCulled=!1,ce.count=0,ce.castShadow=re,n.add(ce),ce},G=H(D,l("fxm"+R,u[R]),R===0);G.setColorAt(0,T.set(16777215)),G.instanceColor.setUsage(hh);let k=R===0?H(l("fxi"+I,()=>a(D)),l("fxInk",()=>{let se=new ct({color:329226,side:Pn});return se.onBeforeCompile=ee=>{ee.vertexShader=ee.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position;").replace("#include <project_vertex>","vec4 mvPosition = vec4(transformed, 1.); mat4 im = instanceMatrix; vec3 nn = normalize(mat3(modelViewMatrix) * (mat3(im) * normal)); mvPosition = modelViewMatrix * (im * mvPosition); mvPosition.xyz += nn * .05; gl_Position = projectionMatrix * mvPosition;")},se}),!1):null;return{I:G,K:k,n:0}})()),E=90,m=Array.from({length:E},()=>[Math.random(),Math.random(),Math.random(),Math.random()]),S=0,N={rain:["drop",2,10476799,.016,.5,.016,-30,3],data:["drop",1,3528959,.05,.1,.02,-6,0],sand:["drop",2,14070904,.24,.02,.02,-1.2,13],ember:["rock",1,16742954,.055,.055,.055,3.4,.8],ash:["rock",1,16722517,.055,.055,.055,2.6,.8],gold:["drop",1,16576010,.06,.06,.012,1.5,.5],petal:["petal",0,16751334,.15,.17,.15,-1.7,1.4],spore:["ball",1,11560703,.06,.06,.06,1.2,.6]};function P(I,R,D,H){let G=N[I]||N.spore;S+=H;let k=b(G[0],G[1]),se=24,ee=13,re=30;for(let ce=0;ce<E&&k.n<gf;ce++){let be=m[ce],Oe=.6+.8*be[3],de=(V,Y)=>(V%Y+Y)%Y,Ae=R-se/2+de(be[0]*se+S*G[7]*Oe-R,se),De=de(be[1]*ee+S*G[6]*Oe,ee)-.4,qe=D-re/2+de(be[2]*re-D,re),Ne=G[1]===2?0:S*(1+3*be[3])+ce,tt=.7+.6*be[3],Tt=Math.min(1,Math.min(De+.4,ee-.4-De)*1.2);c.set(Ae+(G[1]===2?0:Math.sin(S*1.3+ce)*.4),De,qe),x.set(Ne*.7,Ne,I==="rain"?.1:Ne*.5),G[1]===2&&I!=="rain"&&x.set(0,0,0),y.setFromEuler(x),M.set(G[3]*tt,G[4]*tt,G[5]*tt).multiplyScalar(Math.max(.01,Tt)),g.compose(c,y,M),F(k,g,T.set(G[2]).multiplyScalar(G[1]===1?1.7:G[1]===2?.55:1))}}function F(I,R,D){I.I.setMatrixAt(I.n,R),I.I.setColorAt(I.n,D),I.K&&I.K.setMatrixAt(I.n,R),I.n++}return{draw(I,R,D,H,G){for(let k in d)d[k].n=0;for(let k of I){let se=b(k[0],k[1]);if(se.n>=gf)continue;c.set(t(k[3]),e(k[5])+s(k[3],k[4]),i(k[4])),x.set(k[10]||0,k[9]||0,k[11]||0),y.setFromEuler(x),M.set(Math.max(.001,e(k[6])),Math.max(.001,e(k[7])),Math.max(.001,e(k[8]))),g.compose(c,y,M),T.copy(_[k[2]]||(_[k[2]]=new Ie(k[2])));let ee=k[12]==null?1:k[12];T.multiplyScalar(k[1]===1?1.45:k[1]===2?.8*ee:1),F(se,g,T)}R&&P(R,D,H,G);for(let k in d){let{I:se,K:ee,n:re}=d[k];for(let ce of ee?[se,ee]:[se])ce.count=re,ce.visible=re>0,re&&(ce.instanceMatrix.needsUpdate=!0,ce.instanceColor&&(ce.instanceColor.needsUpdate=!0))}}}}var Ln=Math.PI*2,Pe=(n,e,t)=>new q(n,e,t);function jp({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=V=>{V=V.index?V.toNonIndexed():V;for(let Y of Object.keys(V.attributes))["position","normal","uv"].includes(Y)||V.deleteAttribute(Y);return V.computeVertexNormals(),V},l=V=>(V=V.index?V.toNonIndexed():V,V),h=(V,Y,xe,te=0,Q=0,X=0,ie=.07)=>{let Z=new un,ne=V/2-ie,oe=Y/2-ie,_e=Math.min(ne,oe)*.35;return[[-ne+_e,-oe],[ne-_e,-oe],[ne,-oe+_e],[ne,oe-_e],[ne-_e,oe],[-ne+_e,oe],[-ne,oe-_e],[-ne,-oe+_e]].forEach((Ue,st)=>Z[st?"lineTo":"moveTo"](...Ue)),Z.closePath(),o(new gn(Z,{depth:xe-2*ie,bevelEnabled:!0,bevelSize:ie,bevelThickness:ie,bevelSegments:1}).translate(te,Q,X-xe/2+ie))},f=(V,Y,xe,te,Q=16)=>l(new xn(V,Q,Q>>1).translate(Y,xe,te)),p=(V,Y)=>new ur(V.map(xe=>new Se(...xe)),Y),u=(V,Y,xe)=>V.applyQuaternion(new Hn().setFromUnitVectors(Pe(0,1,0),Y.clone().normalize())).translate(xe.x,xe.y,xe.z),d=(V,Y,xe,te=xe,Q=8)=>{let X=Y.clone().sub(V);return o(u(new Vt(te,xe,X.length(),Q),X,V.clone().add(Y).multiplyScalar(.5)))},g=(V,Y,xe,te,Q=14)=>o(u(new Vt(V*.86,V,Y,Q),xe,te));function y(V,Y,xe,te=10,Q=7,X=1){let ie=new Pi(V),Z=l(new Vn(ie,te,1,Q)),ne=Z.attributes.position,oe=Z.attributes.uv,_e=Pe(0,0,0);for(let Ue=0;Ue<ne.count;Ue++){let st=oe.getX(Ue),j=Y+(xe-Y)*st;ie.getPointAt(st,_e),ne.setXYZ(Ue,_e.x+(ne.getX(Ue)-_e.x)*j*X,_e.y+(ne.getY(Ue)-_e.y)*j,_e.z+(ne.getZ(Ue)-_e.z)*j)}return o(Z)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),c=()=>n(12899044,{metalness:.5,roughness:.26}),M=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),_=()=>r("mR",()=>e(16719685,1.35)),b=()=>r("mC",()=>e(3528959,1.7)),E=()=>r("mH",()=>new ct({color:new Ie(3,3,3)})),m=(V,Y)=>r("mb"+V,()=>{let xe=new Map,te=[];for(let[X,ie,Z]of Y())xe.has(ie)||xe.set(ie,[]),xe.get(ie).push(X),Z||te.push(X);let Q=[...xe].map(([X,ie])=>({g:bt(ie),m:X}));return Q.ink=te.length?i(bt(te)):null,Q});function S(V,Y,xe=0,te=0,Q=0){let X=new Ge;X.position.set(xe,te,Q);for(let ie of V){let Z=new He(ie.g,ie.m);Z.castShadow=!ie.m.isMeshBasicMaterial,Z.receiveShadow=Z.castShadow,Z.userData.m=ie.m,X.add(Z)}return V.ink&&X.add(new He(V.ink,t)),Y.add(X),X}let N={};N[0]=()=>{let V=new Ge,Y=new Ge;V.add(Y);let xe=(X,ie,Z,ne)=>{let oe=new xn(1,9,7,0,Ln,0,Math.PI*.5);return oe.scale(1.5*Z,.98*Z,1.3*Z).translate(0,ne,0),oe};S(m("crab",()=>{let X=[],ie=(Z,ne,oe,_e)=>{let Ue=o(xe(0,0,Z,ne)),st=Ue.attributes.position;for(let j=0;j<st.count;j++)st.setX(j,Math.max(oe,Math.min(_e,st.getX(j))));return o(Ue)};X.push([ie(.95,1.32,-9,9),M()],[ie(1.03,1.32,-.36,.36),x()],[ie(1,1.32,.46,9),x()],[ie(1,1.32,-9,-.46),x()]),X.push([o(p([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),M()]),X.push([h(.62,.16,.5,0,2.3,.1),c()],[h(.4,.06,.12,0,2.4,.2,.02),b(),1],[h(.4,.06,.12,0,2.4,-.02,.02),b(),1]);for(let Z of[-1,1])X.push([h(.66,.78,1.1,Z*1.5,1.62,.1,.12),x()],[h(.2,.5,.72,Z*1.86,1.62,.12,.06),c()],[f(.17,Z*1.5,1.66,.68),_(),1],[g(.25,.1,Pe(0,0,1),Pe(Z*1.5,1.66,.65)),M()],[h(.34,.07,.5,Z*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[Z,ne,oe]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])X.push([g(oe+.09,.2,Pe(Z*.35,.25,1),Pe(Z,ne,1.18-(ne-1.4)*.5)),M()],[f(oe,Z*1.03,ne+.02,1.25-(ne-1.4)*.5),_(),1]);for(let Z of[-1,1])X.push([y([Pe(Z*.26,1.06,1.12),Pe(Z*.36,.84,1.42),Pe(Z*.1,.6,1.5)],.13,.03,6,6),c()]);return X}),Y);let te=[];for(let X of[-1,1])for(let ie of[0,1,2]){let Z=[.55,-.15,-.8][ie],ne=S(m("leg"+X+ie,()=>{let oe=Pe(0,0,0),_e=Pe(X*.82,.42,[.32,0,-.35][ie]),Ue=Pe(X*1.24,-1.12,[.55,0,-.6][ie]),st=[[d(oe,_e,.2,.17),M()],[f(.25,_e.x,_e.y,_e.z,10),c()]];return st.push([y([_e,_e.clone().lerp(Ue,.42).add(Pe(X*.26,.1,0)),Ue],.3,.03,8,6,.8),x()],[h(.1,.42,.14,_e.x+X*.32,_e.y-.42,_e.z,.03),T()]),st}),V,X*1.18,1.14,Z);ne.userData.s=X,ne.userData.p=(ie+(X>0?1:0))%2,te.push(ne)}let Q=[-1,1].map(X=>{let ie=S(m("arm"+X,()=>[[d(Pe(0,0,0),Pe(X*.34,.05,.62),.19,.17),M()],[f(.24,X*.34,.05,.62,10),c()],[y([Pe(X*.34,.05,.6),Pe(X*.42,.02,1),Pe(X*.16,0,1.3)],.34,.24,6,7),x()],[y([Pe(X*.3,0,1.2),Pe(X*.38,0,1.62),Pe(X*-.1,0,2.02)],.26,.03,8,6),c()]]),V,X*.86,.98,.75),Z=S(m("jaw"+X,()=>[[y([Pe(0,0,0),Pe(X*-.34,0,.34),Pe(X*-.22,0,.82)],.2,.03,8,6),c()]]),ie,X*.12,0,1.18);return{A:ie,J:Z,s:X}});return{root:V,step(X,ie){let Z=Math.min(1,ie.v/60),ne=X*(6+Z*9);Y.position.y=.05*Math.sin(ne*2)*(.4+Z),Y.rotation.z=.05*Math.sin(ne)*Z,te.forEach(oe=>{let _e=Math.sin(ne+oe.userData.p*Math.PI);oe.rotation.z=oe.userData.s*Math.max(0,_e)*.3*(.18+Z),oe.rotation.y=Math.cos(ne+oe.userData.p*Math.PI)*.26*Z});for(let oe of Q){let _e=Math.pow(Math.max(0,Math.sin(X*3.2+oe.s)),6);oe.J.rotation.y=oe.s*(-.34+.42*_e),oe.A.rotation.y=oe.s*.12*Math.sin(X*1.6),oe.A.rotation.x=-.12-.1*Math.sin(X*2.1+oe.s)}}}},N[2]=()=>{let V=new Ge,Y=new Ge;V.add(Y);let xe=1.62,te=xe+.34,Q=Z=>Z.rotateZ(-Math.PI/2),X=S(m("wheel",()=>{let Z=[];Z.push([o(Q(p([[1.1,-.62],[1.42,-.62],[xe,-.42],[xe,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),M()]);for(let ne=0;ne<22;ne++)Z.push([h(1.02,.12,.26,0,xe+.02,0,.03).rotateX(ne/22*Ln),x()]);for(let ne of[-1,1]){let oe=[[0,ne*.5],[.55,ne*.62],[.98,ne*.5],[1.14,ne*.46],[1.14,ne*.3],[0,ne*.3]];Z.push([o(Q(p(ne>0?oe.reverse():oe,18))),x()]),Z.push([Q(new _n(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,ne*.58,0)).toNonIndexed(),c()]);for(let _e=0;_e<6;_e++)Z.push([h(.08,.34,.2,ne*.6,.8,0,.02).rotateX(_e/6*Ln),_e%2?_():T(),_e%2]),Z.push([g(.07,.1,Pe(ne,0,0),Pe(ne*.6,.86,0),6).rotateX((_e+.5)/6*Ln),c()])}for(let[ne,oe,_e]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let Ue=0;Ue<_e;Ue++)Z.push([o(new Yi(.17,.46,7).translate(ne,xe+.26,0).rotateX((Ue+oe)/_e*Ln)),c()]);return Z}),Y,0,te,0);S(m("pods",()=>{let Z=[[d(Pe(-1.05,0,0),Pe(1.05,0,0),.2,.2,10),M()]];for(let ne of[-1,1])Z.push([h(.5,.56,1.1,ne*1.18,0,.1,.1),x()],[h(.08,.26,.5,ne*1.45,.04,0,.02),_(),1],[h(.3,.08,.6,ne*1.18,.3,.1,.03),T()]),Z.push([d(Pe(ne*1.18,0,.6),Pe(ne*1.18,0,1.16),.2,.2,8),c()],[g(.13,.03,Pe(0,0,1),Pe(ne*1.18,0,1.18),8),_(),1]);return Z}),Y,0,te,0);let ie=0;return{root:V,step(Z,ne,oe){ie+=oe*(ne.v>25?ne.v/22.8/xe:2.2),X.rotation.x=ie;let _e=ne.v>60?0:1;Y.rotation.z=.07*Math.sin(Z*2.3)*_e,Y.position.y=Math.abs(Math.sin(Z*17))*.05}}};let P=()=>r("veins",()=>s(512,256,V=>{let Y=V.createLinearGradient(0,0,0,256);Y.addColorStop(0,"#2a6fd0"),Y.addColorStop(.3,"#2b2f8c"),Y.addColorStop(1,"#3a1f78"),V.fillStyle=Y,V.fillRect(0,0,512,256),V.lineCap=V.lineJoin="round";for(let[xe,te]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){V.lineWidth=xe,V.strokeStyle=te;for(let Q=0;Q<8;Q++){let X=Q*64+32;V.beginPath(),V.moveTo(X,70),V.bezierCurveTo(X+26,96,X-24,118,X+6,150),V.stroke(),V.beginPath(),V.moveTo(X+32,118),V.lineTo(X+32+(Q%2?9:-9),146),V.stroke()}V.beginPath();for(let Q=0;Q<=32;Q++)V[Q?"lineTo":"moveTo"](Q*16,200+(Q%2?10:-10));V.stroke()}})),F={value:0},I=V=>{let Y=V.clone(),xe=V.onBeforeCompile;return Y.onBeforeCompile=te=>{xe&&xe(te),te.uniforms.sw=F,te.vertexShader=`uniform float sw;
`+te.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* iw;/,Q=>Q+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},Y.customProgramCacheKey=()=>"sway"+(V===t),Y};N[5]=()=>{let V=new Ge,Y=new Ge;V.add(Y);let xe=S(r("mbbell",()=>{let X=p([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),ie=r("bellM",()=>a(new Kt({map:P(),emissive:16777215,emissiveMap:P(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),Z=[{g:X,m:ie}];return Z.ink=i(X),Z}),Y);S(m("jelly",()=>{let X=[[o(p([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),M()],[f(.42,0,1.44,0).scale(1,1,1),b(),1],[new _n(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),c()]];for(let ie=0;ie<6;ie++){let Z=ie/6*Ln+Math.PI/2,ne=Pe(Math.cos(Z),-.12,Math.sin(Z));X.push([g(.33,.36,ne,ne.clone().multiplyScalar(1.56),12),x()],[f(.22,ne.x*1.72,ne.y*1.7,ne.z*1.72),_(),1])}return X}),Y);let te=r("mbcables",()=>{let X=[[],[],[]],ie=[];for(let ne=0;ne<9;ne++){let oe=ne/9*Ln+.2,_e=ne%3?.95:.5,Ue=1.5+ne*7%4*.22,st=Math.cos(oe),j=Math.sin(oe),Qt=Pe(st*_e*1.55,-Ue,j*_e*1.55);X[ne%3].push(y([Pe(st*_e,-.25,j*_e),Pe(st*_e*1.05,-Ue*.5,j*_e*1.05),Qt],.12,.06,9,6)),ie.push(y([Qt,Qt.clone().add(Pe(st*.05,-.36,j*.05))],.15,.02,3,6))}let Z=[[X[0],I(c())],[X[1],I(T())],[X[2],I(x())],[ie,I(_())]].map(([ne,oe])=>({g:bt(ne),m:oe}));return Z.ink=i(bt([...X.flat(),...ie])),Z.inkM=I(t),Z}),Q=S(te,Y);return Q.children[Q.children.length-1].material=te.inkM,{root:V,step(X,ie){F.value=X;let Z=Math.sin(X*3.4);Y.position.y=2.45+.16*Math.sin(X*1.9),xe.scale.set(1-.05*Z,1+.07*Z,1-.05*Z),Y.rotation.x=Math.min(.35,ie.v/900),Y.rotation.z=.06*Math.sin(X*1.3)}}};let R=()=>n(8677082,{metalness:.45,roughness:.22}),D=()=>n(4404606,{metalness:.4,roughness:.3}),H=()=>n(15655622,{metalness:.05,roughness:.5}),G=()=>n(3124882,{metalness:.15,roughness:.32}),k=()=>n(1333327,{metalness:.2,roughness:.4}),se=()=>n(5857418,{metalness:.1,roughness:.7}),ee=()=>n(2961748,{metalness:.1,roughness:.75}),re=()=>r("mV",()=>e(12078591,1.7)),ce=()=>r("mT",()=>e(3014600,1.35)),be=()=>r("mP",()=>e(16734400,1.6)),Oe=(V,Y,xe,te,Q,X,ie,Z=14)=>l(new xn(V,Z,Z>>1).scale(Y,xe,te).translate(Q,X,ie)),de=(V,Y,xe,te,Q,X,ie)=>bt([o(new Vt(0,V,Y*.35,6).translate(0,Y*.82,0)),o(new Vt(V,V*.7,Y*.65,6).translate(0,Y*.325,0))]).rotateX(xe).rotateZ(te).translate(Q,X,ie),Ae=(V,Y,xe,te,Q,X)=>()=>m(V,()=>[[y(Y.slice(0,2).concat([Y[1].clone().lerp(Y[2],.1)]),xe,xe*.8,6,6),X()],[f(xe*1.15,Y[1].x,Y[1].y,Y[1].z,8),Q()],[y([Y[1],Y[1].clone().lerp(Y[2],.5).add(Pe(Math.sign(Y[1].x)*.12,.05,0)),Y[2]],xe*.95,te,7,6),Q()]]),De=(V,Y,xe,te)=>V.forEach(Q=>{let X=Math.sin(Y+Q.userData.p*Math.PI);Q.rotation.z=Q.userData.s*Math.max(0,X)*.34*xe,Q.rotation.y=Q.userData.s*Math.cos(Y+Q.userData.p*Math.PI)*.36*te}),qe=(V,Y,xe,te,Q,X,ie,Z)=>{let ne=new _s(V,1),oe=ne.attributes.position;for(let _e=0;_e<oe.count;_e++){let Ue=oe.getX(_e),st=oe.getY(_e),j=oe.getZ(_e),Qt=1+.13*Math.sin(Ue*5.1+Z)*Math.cos(st*4.3+j*3.7+Z);oe.setXYZ(_e,Ue*Qt,st*Qt,j*Qt)}return o(ne.scale(Q,X,ie).translate(Y,xe,te))},Ne=()=>r("iris",()=>s(512,256,V=>{V.fillStyle="#efe6ff",V.fillRect(0,0,512,256);let Y=128,xe=128;V.strokeStyle="rgba(190,80,255,.55)",V.lineWidth=3;for(let Q=0;Q<26;Q++){let X=Q/26*Ln;V.beginPath(),V.moveTo(Y+Math.cos(X)*62,xe+Math.sin(X)*62),V.quadraticCurveTo(Y+Math.cos(X+.2)*90,xe+Math.sin(X+.2)*90,Y+Math.cos(X-.1)*(105+Q%3*14),xe+Math.sin(X-.1)*(105+Q%3*14)),V.stroke()}let te=V.createRadialGradient(Y,xe,8,Y,xe,64);te.addColorStop(0,"#ffffff"),te.addColorStop(.3,"#ff8be0"),te.addColorStop(.62,"#a63dff"),te.addColorStop(1,"#2a1260"),V.fillStyle=te,V.beginPath(),V.arc(Y,xe,64,0,Ln),V.fill(),V.strokeStyle="#160a34",V.lineWidth=7,V.stroke(),V.lineWidth=2,V.strokeStyle="rgba(255,255,255,.5)";for(let Q=0;Q<30;Q++){let X=Q/30*Ln;V.beginPath(),V.moveTo(Y+Math.cos(X)*26,xe+Math.sin(X)*26),V.lineTo(Y+Math.cos(X)*56,xe+Math.sin(X)*56),V.stroke()}V.fillStyle="#0a0416",V.beginPath(),V.ellipse(Y,xe,11,38,0,0,Ln),V.fill(),V.fillStyle="#fff",V.beginPath(),V.arc(Y-20,xe-24,9,0,Ln),V.fill()})),tt=()=>r("mbeye",()=>{let V=new xn(1.16,28,18),Y=r("eyeM",()=>a(new Kt({map:Ne(),emissive:16777215,emissiveMap:Ne(),emissiveIntensity:.38,roughness:.08,metalness:0,envMapIntensity:1.4}))),xe=[{g:V,m:Y}];return xe.ink=i(V),xe});N[1]=()=>{let V=new Ge,Y=new Ge;V.add(Y);let xe=S(tt(),Y),te=ne=>S(m("lid"+ne,()=>{let oe=new xn(1.27,20,6,0,Ln,0,Math.PI*.42);ne<0&&oe.rotateX(Math.PI);let _e=[[o(oe),R()]];for(let Ue=0;Ue<5;Ue++){let st=(Ue-2)*.5,j=1.16;_e.push([y([Pe(Math.sin(st)*j*.7,ne*.86,Math.cos(st)*j*.55-.25),Pe(Math.sin(st)*j*1,ne*1.3,-.35),Pe(Math.sin(st)*j*1.25,ne*(1.7-Math.abs(st)*.35),-.95)],.17,.02,6,6),Ue%2?H():D()])}return _e}),Y),Q=te(1),X=te(-1);S(m("eyeback",()=>{let ne=[[Oe(1.22,1,1,.8,0,0,-.36),D()]];for(let oe of[-1,1])ne.push([y([Pe(oe*1,0,-.3),Pe(oe*1.6,.25,-.5),Pe(oe*2.05,.05,.1)],.24,.03,8,6),R()],[f(.13,oe*1.24,.1,.02,8),re(),1]);return ne}),Y);let ie=r("mbeyet",()=>{let ne=[[],[]];for(let _e=0;_e<6;_e++){let Ue=_e/6*Ln,st=Math.cos(Ue)*.5,j=Math.sin(Ue)*.4-.4;ne[_e%2].push(y([Pe(st,-.9,j),Pe(st*1.3,-1.5,j*1.2),Pe(st*1.6,-2.1-_e%3*.16,j*1.5)],.13,.02,8,6))}let oe=[[ne[0],I(R())],[ne[1],I(re())]].map(([_e,Ue])=>({g:bt(_e),m:Ue}));return oe.ink=i(bt(ne.flat())),oe.inkM=I(t),oe}),Z=S(ie,Y);return Z.children[Z.children.length-1].material=ie.inkM,{root:V,step(ne,oe){F.value=ne,Y.position.y=2.5+.18*Math.sin(ne*2);let _e=Math.pow(Math.max(0,Math.sin(ne*1.35)),40),Ue=Math.min(1,oe.v/260);Q.rotation.x=-.5+_e*.75+Ue*.3,X.rotation.x=.5-_e*.75-Ue*.3;let st=Math.floor(ne*.8);xe.rotation.y=.28*Math.sin(st*12.9)*(1-Ue),xe.rotation.x=-.24+.14*Math.sin(st*7.7),Y.rotation.z=.08*Math.sin(ne*1.4)}}},N[3]=()=>{let V=new Ge,Y=[],xe=Q=>m("lar"+Q,()=>{let X=[.98,1.08,1,.84,.62][Q],ie=[[Oe(X,1.08,.86,.74,0,0,0,18),Q%2?G():k()]];for(let Z of[-1,1])ie.push([f(.15*X+.04,Z*X*.98,.12,.12,8),ce(),1],[y([Pe(Z*X*.8,-.35,0),Pe(Z*X*1.2,-.5,.05),Pe(Z*X*1.3,-.82*X,.1)],.15,.04,5,5),k()]);return ie.push([y([Pe(0,X*.7,.1),Pe(0,X*1.15,-.12),Pe(0,X*1.42,-.5)],.24,.02,6,6),be(),0]),ie}),te=m("larf",()=>{let Q=[];for(let[X,ie]of[[-.62,.95],[-.22,1.25],[.22,1.25],[.62,.95]])Q.push([y([Pe(X*.7,.4,.5),Pe(X,ie*.8,.75),Pe(X*1.25,ie,1)],.1,.07,6,6),G()],[f(.21,X*1.28,ie+.08,1.05,10),ce(),1]);return Q.push([Oe(.34,1.5,.6,.6,0,-.1,.72),k()],[h(.5,.09,.1,0,-.1,.93,.03),be(),1]),Q});for(let Q=0;Q<5;Q++){let X=S(xe(Q),V,0,.95,1.1-Q*.78);Q||S(te,X),Y.push(X)}return{root:V,step(Q,X){let ie=.5+Math.min(1,X.v/80)*.9;Y.forEach((Z,ne)=>{let oe=Math.sin(Q*5.5+ne*1.15);Z.position.y=.9-ne*.05+.13*ie*oe,Z.position.x=.12*ie*Math.sin(Q*2.6+ne*.9),Z.scale.set(1-.05*oe*ie,1+.09*oe*ie,1+.12*ie*Math.cos(Q*5.5+ne*1.15))})}}},N[4]=()=>{let V=new Ge,Y=new Ge;V.add(Y),S(m("btl",()=>{let ie=[[Oe(1,1.18,.62,1.35,0,1,-.35,18),D()],[Oe(.82,1.15,.72,.7,0,1.12,.92,16),R()],[g(.5,.34,Pe(0,.12,1),Pe(0,1.18,1.46),9),H()]];for(let Z of[-1,1])ie.push([f(.2,Z*.66,1.32,1.3,10),be(),1],[y([Pe(Z*.5,.95,1.35),Pe(Z*1,.8,1.8),Pe(Z*.62,.72,2.3)],.2,.03,8,6),H()],[Oe(.5,1.2,.06,2,Z*.55,1.5,-.5,10),re(),1]);return ie}),Y);let xe=S(m("drl",()=>{let ie=[[o(new Yi(.42,1.7,9).rotateX(Math.PI/2).translate(0,0,.85)),H()]],Z=[];for(let ne=0;ne<=26;ne++){let oe=ne/26,_e=oe*Ln*2.6,Ue=.46*(1-oe)+.02;Z.push(Pe(Math.cos(_e)*Ue,Math.sin(_e)*Ue,.05+oe*1.6))}return ie.push([y(Z,.1,.03,48,5),be()]),ie}),Y,0,1.2,1.55);xe.rotation.order="YXZ",xe.rotation.x=-.12;let te=[-1,1].map(ie=>{let Z=S(m("ely"+ie,()=>{let ne=new xn(1,14,8,ie>0?Math.PI*.5:-Math.PI*.5,Math.PI,0,Math.PI*.55).scale(1.3,.86,1.55).translate(0,0,-.95),oe=[[o(ne),R()]];for(let _e of[-.25,-.95,-1.6])oe.push([Oe(.17,1,.45,1,ie*.66,.68-Math.abs(_e+.9)*.16,_e,8),ce(),1]);return oe}),Y,ie*.05,.98,.55);return Z.userData.x=ie,Z}),Q=[];for(let ie of[-1,1])for(let Z of[0,1,2]){let ne=S(Ae("btleg"+ie+Z,[Pe(0,0,0),Pe(ie*.75,.32,[.4,0,-.4][Z]),Pe(ie*1.2,-.92,[.7,.05,-.75][Z])],.17,.03,R,D)(),V,ie*.95,.92,[.75,-.1,-.9][Z]);ne.userData.s=ie,ne.userData.p=(Z+(ie>0?1:0))%2,Q.push(ne)}let X=0;return{root:V,step(ie,Z,ne){let oe=Math.min(1,Z.v/160);X+=ne*(4+oe*26),xe.rotation.z=X;let _e=ie*(7+oe*12);De(Q,_e,.25+oe,oe),Y.position.y=.05*Math.sin(_e*2)+oe*.12;for(let Ue of te)Ue.rotation.z=-Ue.userData.x*(.03+oe*.42+oe*.1*Math.sin(ie*46)),Ue.rotation.y=Ue.userData.x*oe*-.3}}},N[6]=()=>{let V=new Ge;S(m("podroot",()=>{let Q=[[o(p([[0,.98],[.62,.95],[.92,.62],[.72,.2],[0,.12]].reverse(),9)),k()]];for(let X=0;X<7;X++){let ie=X/7*Ln+.2,Z=1.75+X*5%3*.24,ne=Math.cos(ie),oe=Math.sin(ie);Q.push([y([Pe(ne*.5,.62,oe*.5),Pe(ne*1.15,.6,oe*1.15),Pe(Math.cos(ie+.24)*Z,.08,Math.sin(ie+.24)*Z)],.3,.04,8,6),X%2?G():k()]),X%2&&Q.push([f(.13,ne*1.12,.8,oe*1.12,8),be(),1])}return Q}),V);let Y=new Ge;Y.position.y=1.15,V.add(Y),S(m("podneck",()=>[[y([Pe(0,-.35,0),Pe(0,.2,-.12),Pe(0,.6,.1)],.55,.46,6,9),G()],[Oe(.78,1,.86,1,0,.82,.12,14),k()]]),Y);let xe=S(m("podseed",()=>[[Oe(.52,1,1,1,0,0,0,14),be(),1]]),Y,0,1.2,.5),te=[];for(let Q=0;Q<6;Q++){let X=new Ge;X.position.set(0,1,.32),X.rotation.set(.72,0,0),Y.add(X);let ie=new Ge;ie.rotation.y=Q/6*Ln,X.add(ie);let Z=S(m("petal"+Q%2,()=>{let ne=new un;ne.moveTo(-.3,0),ne.quadraticCurveTo(-.62,.75,0,1.62),ne.quadraticCurveTo(.62,.75,.3,0);let oe=new gn(ne,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6}),_e=oe.attributes.position;for(let Ue=0;Ue<_e.count;Ue++)_e.setZ(Ue,_e.getZ(Ue)+.42*Math.sin(Math.min(1,_e.getY(Ue)/1.62)*Math.PI)-Math.abs(_e.getX(Ue))*.4);return[[o(oe),Q%2?R():G()],[y([Pe(0,.15,-.04),Pe(0,.8,.36),Pe(0,1.4,.06)],.06,.03,6,5),ce(),1]]}),ie,0,0,.5);te.push(Z)}return{root:V,step(Q){let X=.5+.5*Math.sin(Q*2.2),ie=.12+.62*X*X;te.forEach((ne,oe)=>{ne.rotation.x=ie+.05*Math.sin(Q*5+oe)});let Z=.75+.35*X;xe.scale.setScalar(Z),Y.rotation.x=.1+.08*Math.sin(Q*2.2+1),Y.rotation.z=.1*Math.sin(Q*1.2)}}},N[7]=()=>{let V=new Ge,Y=new Ge;V.add(Y),S(m("hnd",()=>{let ie=[[y([Pe(0,1.35,1),Pe(0,1.62,.2),Pe(0,1.42,-.7),Pe(0,1.3,-1.45)],.74,.34,12,9,.9),D()],[Oe(.8,1.02,.9,.85,0,1.45,.62,14),R()]];for(let Z=0;Z<6;Z++){let ne=.95-Z*.45,oe=[.62,.95,1.05,.85,.62,.42][Z],_e=1.95-Math.abs(Z-1.5)*.09;ie.push([y([Pe(0,_e-.2,ne),Pe(0,_e+oe*.55,ne-.22),Pe(0,_e+oe,ne-.72)],.2,.02,6,5),Z%2?H():re(),Z%2?0:1])}for(let Z of[-1,1])for(let ne of[.55,.1,-.35])ie.push([h(.06,.34,.12,Z*.78-Z*Math.abs(ne-.4)*.16,1.5,ne,.02),ce(),1]);return ie}),Y);let xe=S(m("hhd",()=>{let ie=[[y([Pe(0,0,-.1),Pe(0,.16,.5),Pe(0,-.06,1.35)],.5,.2,9,8,1.1),R()],[y([Pe(0,.32,.05),Pe(0,.42,.55),Pe(0,.16,1.36)],.26,.1,8,6,1.5),H()]];for(let Z of[-1,1])ie.push([y([Pe(Z*.36,.3,.1),Pe(Z*.7,.62,-.3),Pe(Z*.62,.95,-.95)],.17,.02,8,6),H()],[Oe(.13,.7,.8,1.7,Z*.4,.2,.55,8),be(),1],[Oe(.09,.7,.8,1.6,Z*.34,.14,.95,8),be(),1]);return ie}),Y,0,1.5,1.05),te=S(m("hjw",()=>[[y([Pe(0,0,0),Pe(0,-.08,.5),Pe(0,.02,1.1)],.28,.08,7,6,1.3),D()]]),xe,0,-.26,.15),Q=S(m("htl",()=>[[y([Pe(0,0,0),Pe(0,.4,-.7),Pe(0,1,-1.1),Pe(0,1.5,-.95)],.24,.05,12,6),R()],[y([Pe(0,1.4,-1),Pe(0,1.8,-.75),Pe(0,1.86,-.3)],.2,.02,6,5),be(),1]]),Y,0,1.32,-1.4),X=[];for(let ie of[-1,1])for(let Z of[0,1,2]){let ne=S(Ae("hleg"+ie+Z,[Pe(0,0,0),Pe(ie*.62,.25,[.5,-.1,-.5][Z]),Pe(ie*.95,-1.38,[.55,.05,-.35][Z])],.22,.05,R,D)(),V,ie*.52,1.38,[.8,-.1,-1.05][Z]);ne.userData.s=ie,ne.userData.p=(Z+(ie>0?1:0))%2,X.push(ne)}return{root:V,step(ie,Z){let ne=Math.min(1,Z.v/150),oe=ie*(5+ne*13);De(X,oe,.2+ne,.15+ne*1.2),Y.position.y=.07*Math.sin(oe*2)*(.4+ne),Y.rotation.x=.05*Math.sin(oe)*ne,xe.rotation.x=.08*Math.sin(ie*2.3)+ne*.16,te.rotation.x=.1+.2*Math.max(0,Math.sin(ie*2.8))+ne*.18,Q.rotation.y=.45*Math.sin(ie*3.1)}}},N[8]=()=>{let V=new Ge,Y=new Ge;V.add(Y),S(m("rck",()=>{let Q=[[qe(1.25,0,1.28,-.15,1.28,.78,1.16,1),se()],[qe(.9,0,.92,-.1,1.5,.66,1.4,4),ee()]];for(let X of[-1,1])Q.push([qe(.62,X*1.38,1.42,.35,1,.9,1.1,X+3),se()],[y([Pe(X*1,.98,1.1),Pe(X*1.2,.9,1.6),Pe(X*.8,.7,2)],.27,.04,7,5),H()]);return[[0,1.5,0,-.12,0,-.1,.36],[.55,1.15,.45,.02,.5,.1,.27],[-.55,1.25,-.45,.02,-.5,.12,.29],[.3,.95,.2,-.65,.3,-.7,.24],[-.32,1,-.25,-.7,-.3,-.72,.25],[.05,.75,0,.6,0,.6,.2],[.98,.7,.85,.1,.95,-.2,.18],[-.98,.75,-.85,.1,-.95,-.2,.18]].forEach(([X,ie,Z,ne,,oe,_e],Ue)=>Q.push([de(_e,ie,ne*.9,-Z*.75,X,1.85-Math.abs(X)*.18,oe),Ue%3===1?ce():Ue%3?re():be()])),Q}),Y);let xe=S(m("rckh",()=>[[qe(.62,0,0,.1,1.15,.82,1,7),se()],[h(.86,.13,.14,0,.08,.7,.04),be(),1],[h(1.02,.3,.3,0,.3,.5,.08),ee()]]),Y,0,1,1.25),te=[];for(let Q of[-1,1])for(let X of[0,1]){let ie=S(m("rckl"+Q+X,()=>[[qe(.44,Q*.2,-.3,0,1,1.25,1,Q+X),ee()],[qe(.42,Q*.28,-.74,.08,1.2,.62,1.3,Q+X+2),se()]]),V,Q*1.05,1,X?-.95:.8);ie.userData.s=Q,ie.userData.p=(X+(Q>0?1:0))%2,te.push(ie)}return{root:V,step(Q,X){let ie=Math.min(1,X.v/60),Z=Q*(3+ie*5);te.forEach(ne=>{let oe=Math.sin(Z+ne.userData.p*Math.PI);ne.position.y=1+Math.max(0,oe)*.3*(.12+ie),ne.rotation.x=-.3*Math.cos(Z+ne.userData.p*Math.PI)*ie}),Y.position.y=.05*Math.sin(Z*2)*(.5+ie)+.02*Math.sin(Q*2),Y.rotation.z=.06*Math.sin(Z)*ie,xe.rotation.y=.25*Math.sin(Q*1.1)}}};let Tt={};return{kit:{horn:y,gem:de,rough:qe,ball:f,bake:m,put:S,eyeB:tt},has:V=>!!N[V],take(V){let Y=(Tt[V]||(Tt[V]=[])).pop()||N[V]();return Y.all||(Y.all=[],Y.root.traverse(xe=>{xe.isMesh&&xe.userData.m&&(xe.userData.m=xe.material,Y.all.push(xe))})),Y.yaw=null,Y},give(V,Y){Tt[V].push(Y)},step(V,Y,xe,te){V.yaw==null&&(V.yaw=te.dir||0);let Q=(te.dir==null?0:te.dir-V.yaw)%Ln;if(Q>Math.PI&&(Q-=Ln),Q<-Math.PI&&(Q+=Ln),V.yaw+=Q*(1-Math.exp(-xe*9)),V.root.rotation.y=V.yaw,V.step(Y+(V.ph||(V.ph=Math.random()*9)),te,xe),V.hot!==te.flash){V.hot=te.flash;for(let X of V.all)X.material=te.flash?E():X.userData.m}}}}var Ys=Math.PI*2,ws=(n,e,t)=>new q(n,e,t),Fi=(n,e,t)=>ws(Math.cos(e)*n,t,Math.sin(e)*n),bh=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,Eh=n=>{let e=7;for(let t of n)e=(e*31+t.charCodeAt(0))%999983;return e+1};function e0({paint:n,neon:e,once:t,kit:i}){let{horn:s,gem:r,rough:a,ball:o,bake:l,put:h,eyeB:f}=i,p=()=>n(15655622,{metalness:.05,roughness:.5}),u=()=>n(4864658,{metalness:.75,roughness:.16}),d=()=>n(4143724,{metalness:.15,roughness:.7}),g=()=>n(3877490,{metalness:.3,roughness:.3}),y=()=>n(2064240,{metalness:.2,roughness:.35}),x=(F,I=1.6)=>t("bg"+F+I,()=>e(F,I)),c={hunter:[6,.72,.42,.13,.55,0],guardian:[5,.5,.2,.3,.3,1],mechcat:[5,.7,.3,.17,.75,0],cactus:[12,.62,.5,.1,.05,0],erin:[4,.55,.22,.34,.25,1],jack:[7,.62,.3,.14,.7,0]};function M(F,I,R){return l("wild"+F+(R?"B":""),()=>{let[D,H,G,k,se,ee]=c[F]||[7,.6,.34,.15,.5,0],re=bh(Eh(F)),ce=[],be=n(new Ie(R?9049136:I).lerp(new Ie(R?2752528:1862226),.45).getHex(),{metalness:.25,roughness:.28}),Oe=x(R?16719685:6160296,1.35);for(let Ae=0;Ae<D;Ae++){let De=(Ae+re()*.35)/D*Ys,qe=.78+re()*.4,Ne=H*qe,tt=se*qe;ce.push([s([Fi(.86,De,1.52),Fi(1.12+Ne*.35,De-tt*.28,1.6+G*qe),Fi(1.12+Ne,De-tt,1.62+G*qe*.55)],k*(.85+re()*.3),.02,9,ee?5:7,1),Ae%3===1?p():be]);let Tt=De+Math.PI/D,V=.98+re()*.12;ce.push([o(.07+re()*.045,Math.cos(Tt)*V,1.66,Math.sin(Tt)*V,8),Oe,1])}let de=[];for(let Ae=0;Ae<=40;Ae++){let De=Ae/40*Ys;de.push(Fi(.8+.07*Math.sin(De*D),De,1.64+.05*Math.cos(De*D*1.5)))}return ce.push([s(de,.06,.06,60,5),n(3121012,{metalness:.1,roughness:.4})]),ce})}function T(F,I){return l("void"+F+(I?"B":""),()=>{let R=bh(Eh(F)+77),D=4+Math.floor(R()*3),H=[],G=x(I?16719685:[12999935,16734400,7321343][Eh(F)%3],1.7);for(let k=0;k<D;k++){let se=(k+R()*.4)/D*Ys,ee=1.36+R()*.22,re=.62+R()*.5,ce=1.78+R()*.25,be=.15+R()*.08,Oe=1.15+R()*.3,de=new Nt().makeRotationY(-se).multiply(new Nt().makeTranslation(ee,ce,0)).multiply(new Nt().makeRotationX(Oe)),Ae=(De,qe)=>H.push([De.applyMatrix4(de),qe,qe===G?1:0]);Ae(r(be,re,0,0,0,-re/2,0),u()),Ae(r(be*.55,re*.5,0,0,be*.55,-re*.35,0),n(9268202,{metalness:.5,roughness:.15})),Ae(new Vt(.035,.035,re*.9,4).toNonIndexed().translate(be*.9,0,0),G),Ae(o(.05,0,-re*.62,0,6),G)}return H})}function _(F,I){if(F.fac==="wild"){let R=h(M(F.c,F.color,F.boss),I.cg);R.children[0].onBeforeRender=()=>{let D=Math.sin(performance.now()/420),H=1+.035*D;R.scale.set(H,1,H),R.position.y=.02*D}}if(F.fac==="void"){let R=h(T(F.c,F.boss),I.pg),D=h(f(),I.pic,0,.02,.92),H=Eh(F.c),G=()=>{let se=performance.now()/1e3+H%9;R.rotation.y=-se*.8,R.position.y=.05*Math.sin(se*2.1);let ee=Math.floor(se*.9),re=Math.pow(Math.max(0,Math.sin(se*1.7)),60);D.rotation.set(-.8+.16*Math.sin(ee*7.3),.5*Math.sin(ee*12.9),0),D.scale.set(.3,.3*(1-.85*re),.3)};G(),R.children[0].onBeforeRender=G;let k=new He(t("eyerim",()=>new _n(.345,.06,7,20).rotateX(-.8)),n(F.boss?5900834:3877490,{metalness:.6,roughness:.2}));k.position.copy(D.position),I.pic.add(k)}}let b=(F,I,R,D,H)=>{let G=h(f(),F,I,R,D);G.scale.setScalar(H);let k=ws(),se=Math.abs(I*7+D);return G.children.forEach(ee=>{ee.castShadow=ee.receiveShadow=!1}),G.children[0].onBeforeRender=(ee,re,ce)=>{let be=performance.now()/1e3+se,Oe=Math.floor(be*.5);k.copy(ce.position),k.x+=6*Math.sin(Oe*5.1),k.y-=9,G.lookAt(k),G.scale.y=H*(1-.92*Math.pow(Math.max(0,Math.sin(be*.8)),90))},G},E=(F,I,R,D,H,G)=>{F.push([s([I,R,D],H,.03,10,6),G%3===2?y():g()]);let k=.13*H/.3+.06,se=I.clone().multiplyScalar(.25).add(R.clone().multiplyScalar(.5)).add(D.clone().multiplyScalar(.25));F.push([o(k+.07,se.x,se.y+H*.85,se.z,8),x(G%2?3014600:16734400,1.4),1])},m=(F,I)=>{let R=new Map;for(let[H,G,k]of F){let se=G.uuid+(k?1:0);R.has(se)||R.set(se,[G,[]]),R.get(se)[1].push(H)}let D=new Ge;for(let[H,G]of R.values()){let k=new He(bt(G),H);k.receiveShadow=!H.isMeshBasicMaterial,D.add(k)}return I.add(D),D},S=(F,I,R,D,H,G)=>{if(F.push([a(G,R,D,H,1.2,.8,1,I()*9),d()]),I()<.55)for(let k=0;k<2;k++)F.push([r(G*.22,G*(.9+I()*.6),(I()-.5)*.8,(I()-.5)*.9,R+(k-.5)*G*.6,D+G*.5,H),x([12999935,16734400,7321343][Math.floor(I()*3)],1.3),1])};function N(F,I,R){let D=R.R,H=bh(R.seed||5),G=[],k=se=>R.gates.some(ee=>Math.abs(((se-ee.a)%Ys+Ys*1.5)%Ys-Math.PI)<ee.half+.14);if(I.k===1){let se=Math.round(9+I.n*13);for(let ee=0;ee<se;ee++){let re=(ee+H()*.6)/se*Ys,ce=Math.sin(re)>.35;if(k(re)||R.road&&ce)continue;let be=ce?R.WH+.25:R.WH*1.5+.3+H()*.7;E(G,Fi(D+2.9,re+.1,-1.9),Fi(D+1.75,re,be),Fi(D+.3,re-.12-H()*.12,be*.5),.2+.16*I.n,ee)}m(G,F)}if(I.k===2){for(let se=0;se<10;se++){let ee=.3-se*.415,re=Math.sin(ee);re<-.72||k(ee)||R.road&&re>.35||G.push([s([Fi(D+1.7,ee,-.8),Fi(D+3.5,ee,2),Fi(D+2.9,ee,4.4),Fi(D+1.2,ee,5.8)],.42,.04,14,7),p()])}for(let se=0;se<26;se++){let ee=H()*Ys,re=Math.sin(ee)>.2,ce=15.5+H()*13;R.road&&re||S(G,H,Math.cos(ee)*ce,re?-5-H()*3:-5+H()*11,Math.sin(ee)*ce,.5+H()*1.5)}m(G,F),R.gates.some(se=>se.goal)?(b(F,-9.5,1.6,-19,2.7),b(F,9.5,.4,-18,1.8)):(b(F,-17,.5,-14,2.4),b(F,17.5,-.5,-13,2)),R.road||b(F,-7.5,-4.6,13,1.5)}}function P(F,I,R){let D=bh(R.seed||9),H=R.w+.5,G=R.z0-R.z1,k=I.k===2?5.5:11-5*I.n,se=[],ee=0,re=()=>{se.length&&m(se,F),se=[]};for(let ce=5,be=0;ce<G-4;ce+=k,be++){let Oe=R.z0-ce,de=be%2?1:-1;if(Math.floor(ce/90)!==ee&&(ee=Math.floor(ce/90),re()),I.k===1)for(let Ae of D()<I.n?[-1,1]:[de]){let De=Oe+(D()-.5)*3;E(se,ws(Ae*(H+1.9),-2.6,De+.8),ws(Ae*(H+.7),3+D()*.9,De),ws(Ae*(H-1.5),1.5,De-1.6),.26+.16*I.n,be)}else{if(S(se,D,de*(H+1.9+D()*3.4),-2+D()*5,Oe,.6+D()*1.4),be%3===0)for(let Ae of[-1,1])se.push([s([ws(Ae*(H+.5),-1.4,Oe),ws(Ae*(H+1.5),1.6,Oe),ws(Ae*(H+1),3.7,Oe-.3),ws(Ae*(H-.9),5,Oe-.7)],.36,.04,12,6),p()]);be%9===5&&b(F,de*(H+1.9),2.6,Oe-2.7,1.5)}}re()}return{dressTop:_,arena:N,road:P}}var ii=Math.PI*2,xf=(n,e,t)=>Math.max(e,Math.min(t,n)),Yo=40,an=26;function t0({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:h,add:f,glowTex:p,colOf:u,once:d,cel:g,CYAN:y,PINK:x}){let c=w=>w/i,M=270,T=470,_=w=>(w-M)/i,b=w=>(w-T)/i,E=w=>{w=w.index?w.toNonIndexed():w;for(let O of Object.keys(w.attributes))["position","normal","uv"].includes(O)||w.deleteAttribute(O);return w.morphAttributes={},w},m=(w,O,W,K=0,ae=0,v=0)=>new Tn(c(w),c(O),c(W)).translate(c(K),c(ae),c(v)),S=(w,O,W,K=20,ae=0)=>new Vt(c(w),c(O),c(W),K).translate(0,c(ae+W/2),0),N=(w,O,W=0,K=36)=>new _n(c(w),c(O),8,K).rotateX(Math.PI/2).translate(0,c(W),0),P=(w,O,W=.5)=>new Yt(c(w),c(O)).rotateX(-Math.PI/2).translate(0,c(W),0),F=(w,O=.5,W=40)=>new xs(c(w),W).rotateX(-Math.PI/2).translate(0,c(O),0);function I(w,O,W,K,ae=[0,0,1,0,1,1,0,1]){let v=new At,A=[w,O,W,w,W,K],B=[0,1,2,0,2,3];return v.setAttribute("position",new ot(A.flat(),3)),v.setAttribute("uv",new ot(B.flatMap(L=>[ae[L*2],ae[L*2+1]]),2)),v.computeVertexNormals(),v}function R(w,O,W){let K=new q(...w),ae=new q(...O),v=K.distanceTo(ae),A=new Vt(W,W,v,6);return A.applyQuaternion(new Hn().setFromUnitVectors(new q(0,1,0),ae.clone().sub(K).normalize())),A.translate((K.x+ae.x)/2,(K.y+ae.y)/2,(K.z+ae.z)/2)}let D=w=>(w.wrapS=w.wrapT=Gi,w.anisotropy=8,w),H=w=>D(Object.assign(new Rn(w),{colorSpace:mn,needsUpdate:!0})),G=(w,O)=>n(Math.hypot(_(w),b(O))),k=(w,O,W=24)=>Math.max(G(w,O),G(w-W,O),G(w+W,O),G(w,O-W),G(w,O+W)),se=()=>d("hazT",()=>D(h(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let O of[-64,0,64])w.beginPath(),w.moveTo(O,64),w.lineTo(O+32,64),w.lineTo(O+96,0),w.lineTo(O+64,0),w.fill()}))),ee=(w=16777215)=>d("hazM"+w,()=>g(new Kt({map:se(),color:w,metalness:.35,roughness:.42}))),re=d("ledT",()=>D(h(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),ce=d("chevT2",()=>D(h(64,64,w=>{let O=w.createLinearGradient(0,64,0,0);O.addColorStop(0,"#123a6a"),O.addColorStop(1,"#5a1f6e"),w.fillStyle=O,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),be=d("windT",()=>D(h(128,256,w=>{w.lineCap="round";for(let O=0;O<9;O++){let W=8+O*14,K=O*97%256,ae=50+O*31%60;for(let v of[0,256,-256]){let A=w.createLinearGradient(0,K+v+ae,0,K+v);A.addColorStop(0,"rgba(210,255,246,0)"),A.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=A,w.lineWidth=4,w.beginPath(),w.moveTo(W,K+v+ae),w.lineTo(W,K+v),w.moveTo(W-6,K+v+9),w.lineTo(W,K+v),w.lineTo(W+6,K+v+9),w.stroke()}}}))),Oe=d("swirlT",()=>h(256,256,w=>{w.translate(128,128);let O=w.createRadialGradient(0,0,8,0,0,126);O.addColorStop(0,"#fff"),O.addColorStop(.25,"rgba(255,255,255,.55)"),O.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=O,w.beginPath(),w.arc(0,0,126,0,ii),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let W=0;W<5;W++){w.beginPath();for(let K=0;K<=30;K++){let ae=W*ii/5+K*.12,v=14+K*3.6;w[K?"lineTo":"moveTo"](Math.cos(ae)*v,Math.sin(ae)*v)}w.lineWidth=9,w.stroke()}})),de=d("hexT",()=>D(h(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let O=(W,K)=>{w.beginPath();for(let ae=0;ae<6;ae++)w[ae?"lineTo":"moveTo"](W+Math.cos(ae*ii/6)*37,K+Math.sin(ae*ii/6)*37);w.closePath(),w.stroke()};for(let[W,K]of[[0,0],[128,0],[0,111],[128,111],[64,55]])O(W,K)}))),Ae=()=>d("flameT",()=>h(96,160,w=>{for(let[O,W,K]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let ae=w.createLinearGradient(0,160,0,160-W);ae.addColorStop(0,`rgba(${K},.95)`),ae.addColorStop(.6,`rgba(${K},.8)`),ae.addColorStop(1,`rgba(${K},0)`),w.fillStyle=ae,w.beginPath(),w.moveTo(48-O*.6,160),w.bezierCurveTo(48-O*1.3,160-W*.35,48-O*.2,160-W*.55,50,160-W),w.bezierCurveTo(48+O*.5,160-W*.6,48+O*1.25,160-W*.4,48+O*.6,160),w.fill()}})),De=()=>d("iceT",()=>h(512,384,w=>{let O=w.createLinearGradient(0,0,512,384);O.addColorStop(0,"#2f6f9c"),O.addColorStop(.5,"#4d9cc4"),O.addColorStop(1,"#2a5f8e"),w.fillStyle=O,w.fillRect(0,0,512,384);let W=5,K=()=>(W=W*16807%2147483647)/2147483647;for(let ae=0;ae<26;ae++){let v=K()*512,A=K()*384,B=K()*6.3;w.fillStyle=`rgba(${ae%2?"200,240,255":"20,60,110"},${.08+K()*.12})`,w.beginPath();for(let L=0;L<4;L++){let z=B+L*1.5+K()*.6,fe=30+K()*80;w.lineTo(v+Math.cos(z)*fe,A+Math.sin(z)*fe)}w.fill()}w.lineCap="round";for(let ae=0;ae<9;ae++){let v=K()*512,A=K()*384,B=K()*6.3;w.beginPath(),w.moveTo(v,A);for(let L=0;L<7;L++)B+=(K()-.5)*1.1,v+=Math.cos(B)*38,A+=Math.sin(B)*38,w.lineTo(v,A);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),qe={},Ne=(w,O,W=256,K=64,ae="#0a0d18")=>qe[w+O+W]||(qe[w+O+W]=h(W,K,v=>{v.fillStyle=ae,v.beginPath(),v.moveTo(14,2),v.lineTo(W-2,2),v.lineTo(W-14,K-2),v.lineTo(2,K-2),v.closePath(),v.fill(),v.lineWidth=5,v.strokeStyle=O,v.stroke();let A=K*.72;do v.font=`italic 900 ${A}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,A-=2;while(v.measureText(w).width>W-44&&A>10);v.textAlign="center",v.textBaseline="middle",v.fillStyle=O,v.fillText(w,W/2,K/2+3)})),tt=(w,O,W,K)=>new ct({map:Ne(w,O,W,K),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Ie(1.15,1.15,1.15)}),Tt=(w,O=.5)=>f(null,w,O),V=s,Y=(w,O,W,K=0)=>{let ae=new He(w,O);return ae.castShadow=!!(K&1),ae.receiveShadow=!!(K&2),W.add(ae),ae},xe=[],te=null,Q={},X=new Map,ie=0,Z=[],ne=null,oe=null,_e=null,Ue=null,st=null,j=null,Qt=[];function Rt(){te&&(t.remove(te),te.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),xe.forEach(w=>w.dispose()),xe=[],te=null,Z=[],ne=null,oe=null)}function jt(w){Rt(),_e=w,M=w.CX,T=w.CY,Q=w.img,te=new Ge,t.add(te);let O=w.HW,W=M-O,K=M+O,ae=w.y0,v=w.len-w.fun,A=w.top,B=ae-v,L=J=>ae-J,z=new Ie(w.floorCol).lerp(new Ie(16777215),.62).multiplyScalar(1.25),fe=(J,me,pe=.5)=>{let Je=H(J);return xe.push(Je),g(new Kt({map:Je,color:me,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:me,emissiveMap:Je,emissiveIntensity:pe,side:Ht}))},Te={road:e(fe(Q.floor,z),c(O*2)/8,c(O),.6,1),deck:e(fe(Q.floor,z.clone().lerp(new Ie(9425151),.6).multiplyScalar(1.45),.8),c(O*2)/8,c(O),.6,1.5),side:fe(Q.side,new Ie(11187408),.12),ramp:fe(Q.top,new Ie(14212848),.12),wall:V(4148592,{metalness:.6,roughness:.36}),dark:V(1514540,{metalness:.7,roughness:.5}),steel:V(6977164,{metalness:.8,roughness:.3}),yel:V(16576010,{roughness:.4}),haz:ee(),nc:a(y,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new ct({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new ct({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new ct({color:197642})},he={},Me=900,we=(J,me,pe,Je=!1)=>{let je=Math.floor(pe/Me),at=he[je]||(he[je]={m:{},ink:[]});me=E(me),(at.m[J]||(at.m[J]=[])).push(me),Je&&at.ink.push(me)},nt=(J,me,pe,Je)=>{let je=O*2;return[(J-W)/je,-Je/je,(me-W)/je,-Je/je,(me-W)/je,-pe/je,(J-W)/je,-pe/je]},_t=(J,me,pe,Je,je,at=0)=>{for(let dt=Je;dt<je-.01;){let xt=Math.min(je,(Math.floor(dt/Me)+1)*Me);we(J,I([_(me),c(at),b(xt)],[_(pe),c(at),b(xt)],[_(pe),c(at),b(dt)],[_(me),c(at),b(dt)],nt(me,pe,dt,xt)),(dt+xt)/2),dt=xt+1e-6}},$e=[[B,ae]],Mt=(J,me)=>{$e=$e.flatMap(([pe,Je])=>me<=pe||J>=Je?[[pe,Je]]:[[pe,J],[me,Je]].filter(je=>je[1]-je[0]>.5))};for(let J of w.chasms)Mt(L(J.y+J.l),L(J.y));let Ut={};for(let J of w.cells){let me=J.grp,pe=Ut[me]||(Ut[me]=[1e9,-1e9,1e9,-1e9]);pe[0]=Math.min(pe[0],J.x-J.sw/2),pe[1]=Math.max(pe[1],J.x+J.sw/2),pe[2]=Math.min(pe[2],J.y-J.sl/2),pe[3]=Math.max(pe[3],J.y+J.sl/2)}for(let J in Ut)Mt(Ut[J][2],Ut[J][3]);for(let[J,me]of $e){_t("road",W,K,J,me);for(let[pe,Je]of[[me,1],[J,-1]])pe>B+1&&pe<ae-1&&(we("side",I([_(W),c(-34),b(pe)],[_(K),c(-34),b(pe)],[_(K),0,b(pe)],[_(W),0,b(pe)],[0,0,5,0,5,1,0,1]),pe),we("haz",m(O*2,5,9,0,1,0).translate(0,0,b(pe-Je*5)),pe,!1),we("nr",m(O*2,3,3,0,-5,0).translate(0,0,b(pe+Je*2)),pe))}for(let J in Ut){let me=Ut[J];_t("road",W,me[0],me[2],me[3]),_t("road",me[1],K,me[2],me[3])}{let J=I([_(W),0,b(B)],[_(K),0,b(B)],[_(M+w.gw),0,b(A)],[_(M-w.gw),0,b(A)],[0,0,1,0,.66,.7,.34,.7]);we("road",J,B)}for(let[J,me]of $e){for(let pe of[-1,1])for(let Je=J;Je<me;Je+=Me){let je=Math.min(me,Je+Me);for(let at=Je+30;at<je;at+=60)we(pe<0?"nc":"np",new Vt(c(2.5),c(6),c(4),4).rotateY(Math.PI/4).scale(1,1,2.1).translate(_(M+pe*(O-20)),c(2),b(at)),at);we("white",P(4,je-Je,.9).translate(_(M+pe*(O-56)),0,b((Je+je)/2)),(Je+je)/2)}for(let pe=Math.ceil(J/60)*60;pe+28<me;pe+=60)we("ny",P(5,26,.9).translate(0,0,b(pe+14)),pe);for(let pe=Math.ceil(J/240)*240;pe<me;pe+=240)we("seam",P(O*2,3,.7).translate(0,0,b(pe)),pe)}for(let J=0;J<10;J++)for(let me=0;me<2;me++)we((J+me)%2?"black":"white",P(O/5,11,1.1).translate(_(W+(J+.5)*O/5),0,b(L(150)+5+me*11)),L(150));if(w.noBoss)for(let J=-4;J<4;J++)for(let me=0;me<2;me++)we(J+me&1?"black":"yel",P(w.gw/4,10,1.2).translate(_(M+(J+.5)*w.gw/4),0,b(A+14+me*10)),A);for(let J=B;J<ae+24;J+=Me){let me=Math.min(ae+24,J+Me),pe=(J+me)/2;for(let Je of[-1,1])we("dark",m(26,42,me-J,0,-22,0).translate(_(M+Je*(O+12)),0,b(pe)),pe)}for(let J=60;J<v;J+=320)for(let me of[-1,1])we("dark",m(30,340,30,0,-190,0).translate(_(M+me*(O+4)),0,b(L(J))),L(J)),we(me<0?"nc":"np",m(3,300,3,me*17,-190,14).translate(_(M+me*(O+4)),0,b(L(J))),L(J));let Wt=J=>{let me=new un;return[[0,0],[0,an-6],[5,an],[21,an],[25,an-5],[25,-12],[0,-12]].forEach(([pe,Je],je)=>me[je?"lineTo":"moveTo"](c(pe)*J,c(Je))),me},Lt=[];for(let J of[-1,1]){let me=[[0,v]];for(let at of w.gaps)at.side===J&&(me=me.flatMap(([dt,xt])=>at.to<=dt||at.from>=xt?[[dt,xt]]:[[dt,at.from],[at.to,xt]].filter(it=>it[1]-it[0]>1)));let pe=Wt(J),Je=J<0?"nc":"np",je=_(M+J*O);for(let[at,dt]of me){let xt=Math.max(1,Math.round((dt-at)/118)),it=(dt-at)/xt;for(let Ft=0;Ft<xt;Ft++){let Bt=L(at+(Ft+.5)*it);we(Ft%6===3?"yel":"wall",new gn(pe,{depth:c(it-3),bevelEnabled:!1}).translate(je,0,b(Bt)-c(it-3)/2),Bt,!0),we(Je,m(2.5,2.5,it).translate(je-J*c(1),c(16),b(Bt)),Bt);{let Ct=(vt,Dt,Dn)=>{let tn=new un;return vt.forEach(([zt,ei],Nn)=>tn[Nn?"lineTo":"moveTo"](c(zt)*J,c(ei))),new gn(tn,{depth:c(Dt),bevelEnabled:!1}).translate(je,0,b(Dn)-c(Dt)/2)},Zt=Ft%3===1;we("steel",Ct([[-7,0],[0,8],[0,0]],it*.8,Bt),Bt),Ft%2?we(Zt?"yel":"wall",Ct(Zt?[[18,-12],[18,an+9],[27,an+16],[35,an+2],[44,-12]]:[[20,-12],[20,an-4],[33,an-12],[38,-12]],13,Bt),Bt,!0):we("dark",Ct([[4,an-1],[7,an+5],[19,an+5],[23,an-2]],it*.42,Bt),Bt,!0)}we(Je,m(2,2,it).translate(je+J*c(24),c(an-2),b(Bt)),Bt),Lt.push(E(I([je-J*c(1.5),c(6),b(Bt+it/2)],[je-J*c(1.5),c(6),b(Bt-it/2)],[je-J*c(1.5),c(9),b(Bt-it/2)],[je-J*c(1.5),c(9),b(Bt+it/2)],[0,0,it/90,0,it/90,1,0,1])))}}{let at=[je,b(B)],dt=[_(M+J*w.gw),b(A)],xt=c(an),it=.8;for(let Ft=0;Ft<3;Ft++){let Bt=Nn=>[at[0]+(dt[0]-at[0])*Nn,at[1]+(dt[1]-at[1])*Nn],Ct=Bt(Ft/3+.01),Zt=Bt((Ft+1)/3-.01),vt=xt+(it-xt)*Ft/3,Dt=xt+(it-xt)*(Ft+1)/3,Dn=J*c(25),tn=[[Ct[0],0,Ct[1]],[Zt[0],0,Zt[1]],[Zt[0],Dt,Zt[1]],[Ct[0],vt,Ct[1]]],zt=tn.map(Nn=>[Nn[0]+Dn,Nn[1],Nn[2]]),ei=(Nn,er,ls,Ps)=>J<0?I(Nn,er,ls,Ps):I(er,Nn,Ps,ls);we("wall",bt([ei(tn[0],tn[1],tn[2],tn[3]),ei(zt[1],zt[0],zt[3],zt[2]),ei(tn[3],tn[2],zt[2],zt[3]),ei(zt[0],tn[0],tn[3],zt[3]),ei(tn[1],zt[1],zt[2],tn[2])]),B-1,!0),we(Je,R([Ct[0],vt,Ct[1]],[Zt[0],Dt,Zt[1]],.05),B-1)}}}we("dark",m(O*2+50,an+14,24,0,(an-14)/2,0).translate(0,0,b(ae+12)),ae,!0),we("haz",I([_(W),c(4),b(ae)],[_(K),c(4),b(ae)],[_(K),c(20),b(ae)],[_(W),c(20),b(ae)],[0,0,14,0,14,1,0,1]),ae);for(let J of w.gaps){let me=M+J.side*O,pe=L((J.from+J.to)/2),Je=J.to-J.from;we("nr",m(5,4,Je,0,1,0).translate(_(me),0,b(pe)),pe),we("haz",m(12,3,Je,0,.6,0).translate(_(me-J.side*8),0,b(pe)),pe);let je=Y(new Yt(c(Je),c(46)).rotateY(Math.PI/2).translate(_(me),c(20),b(pe)),new ct({map:Be(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Ht,blending:wn}),te);Z.push(dt=>{je.material.opacity=.3+.2*Math.sin(dt*5)});let at=Y(P(64,20,1.6).translate(_(me-J.side*50),0,b(L(J.to)-14)),tt("OUT","#ff2a55",192,60),te)}for(let J of w.signs)Y(P(170,40,1.4).translate(0,0,b(L(J.y))),tt(J.txt,J.col||"#fcee0a",256,60),te);for(let J=500;J<v;J+=500)if(!w.chasms.some(me=>J>me.y-60&&J<me.y+me.l+60)){let me=Y(P(150,56,1).translate(0,0,b(L(J)-60)),new ct({map:qe["n"+J]||(qe["n"+J]=h(192,72,pe=>{pe.font="italic 900 70px Rajdhani, sans-serif",pe.textAlign="center",pe.textBaseline="middle",pe.fillStyle="#fcee0a",pe.fillText(J,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),te)}for(let J of w.chasms)for(let me of J.planks){let pe=J.l+14,Je=(xt,it)=>{let Ft=[],Bt=Math.round(pe/27);for(let Ct=0;Ct<Bt;Ct++)Ft.push(m(me.w-8,7,23,0,-4,-pe/2+(Ct+.5)*pe/Bt));return Ft},je=L(J.y+J.l/2),at=new Ge;at.position.set(_(me.x),0,b(je)),te.add(at);let dt=bt(Je().map(E));Y(dt,me.sway?V(11041605,{metalness:.1,roughness:.7}):Te.steel,at,3),Y(l(dt),o,at);for(let xt of[-1,1])Y(m(5,9,pe,xt*(me.w/2-2),-1,0),Te.yel,at,1);me.sway&&Z.push(xt=>{at.position.x=_(me.x+Math.sin((xt+me.ph)*1.6)*me.sway),at.rotation.z=Math.cos((xt+me.ph)*1.6)*.06})}let yn=(J,me,pe,Je,je)=>{let at=J.cx-J.w/2,dt=J.cx+J.w/2,xt=L(J.y),it=L(J.y+J.l),Ft=(vt,Dt,Dn,tn)=>{let zt=J.w;return[0,-tn/zt,1,-tn/zt,1,-Dn/zt,0,-Dn/zt]},Bt=Je-pe,Ct=J.l;for(let vt=it;vt<xt-.01;){let Dt=Math.min(xt,(Math.floor(vt/Me)+1)*Me),Dn=(vt+Dt)/2;me("deck",I([_(at),c(Je),b(Dt)],[_(dt),c(Je),b(Dt)],[_(dt),c(Je),b(vt)],[_(at),c(Je),b(vt)],Ft(at,dt,vt,Dt)),Dn);for(let tn of[-1,1]){let zt=_(tn<0?at:dt),ei=[zt,c(pe),b(vt)],Nn=[zt,c(pe),b(Dt)],er=[zt,c(Je),b(Dt)],ls=[zt,c(Je),b(vt)],Ps=[0,0,(Dt-vt)/80,0,(Dt-vt)/80,1,0,1];me("side",tn<0?I(ei,Nn,er,ls,Ps):I(Nn,ei,ls,er,Ps),Dn),me("haz",m(6,5,Dt-vt,0,0,0).translate(zt-tn*c(3),c(Je-1),b(Dn)),Dn,!0),me(tn<0?"nc":"np",m(2.5,2.5,Dt-vt).translate(zt+tn*c(1),c(Je-9),b(Dn)),Dn)}vt=Dt+1e-6}for(let[vt,Dt]of[[xt,1],[it,-1]]){let Dn=[_(at),c(pe),b(vt)],tn=[_(dt),c(pe),b(vt)],zt=[_(dt),c(Je),b(vt)],ei=[_(at),c(Je),b(vt)],Nn=[0,0,J.w/80,0,J.w/80,1,0,1];me("side",Dt>0?I(Dn,tn,zt,ei,Nn):I(tn,Dn,ei,zt,Nn),vt),(Dt>0?!J.up:!J.down)&&me("haz",m(J.w,5,6).translate(_(J.cx),c(Je-1),b(vt-Dt*3)),vt,!0)}let Zt=(vt,Dt,Dn)=>{me(Dn,Dn==="ramp"?I([_(at),c(pe),b(vt)],[_(dt),c(pe),b(vt)],[_(dt),c(Je),b(Dt)],[_(at),c(Je),b(Dt)],[0,0,1,0,1,1,0,1]):I([_(dt),c(pe),b(vt)],[_(at),c(pe),b(vt)],[_(at),c(Je),b(Dt)],[_(dt),c(Je),b(Dt)],[0,0,1,0,1,1.3,0,1.3]),(vt+Dt)/2);for(let tn of[-1,1]){let zt=_(tn<0?at:dt),ei=I([zt,c(pe),b(vt)],[zt,c(pe),b(Dt)],[zt,c(Je),b(Dt)],[zt,c(Je),b(Dt)],[0,0,1.6,0,1.6,1,1.6,1]);me("side",ei,Dt);let Nn=[zt,c(pe+6),b(vt)],er=[zt,c(Je+12),b(Dt)];me("yel",R(Nn,er,c(2.6)),Dt,!0);for(let ls of[0,.5,1]){let Ps=vt+(Dt-vt)*ls,Af=pe+Bt*ls;me("steel",R([zt,c(Af),b(Ps)],[zt,c(Af+6+6*ls),b(Ps)],c(2)),Dt)}}};J.up&&Zt(xt+J.up,xt,"ramp"),J.down&&Zt(it-J.down,it,"deck")};for(let J of w.decks)if(J.lift){let me=new Ge,pe={};te.add(me),yn(J,(je,at,dt,xt)=>(pe[je]||(pe[je]=[])).push(E(at)),-14,0);for(let je in pe)Y(bt(pe[je]),Te[je],me,3);let Je=[-1,1].flatMap(je=>[-1,1].map(at=>Y(S(7,7,100,10,-100),Te.steel,me,1).position.set(_(J.cx+je*J.w*.36),0,b(L(J.y+J.l/2)+at*J.l*.38))));Y(P(80,26,1).translate(_(J.cx),0,b(L(J.y)-24)),tt("LIFT","#fcee0a",192,60),me),Z.push((je,at)=>{me.position.y=c(at.lv(J.i)*Yo)})}else yn(J,we,J.b*Yo,J.h*Yo),Y(P(56,22,1).translate(_(J.cx),c(J.h*Yo),b(L(J.y)-20)),tt(`${J.h+1}F`,"#fcee0a",160,60),te);for(let J=700;J<v-250;J+=900){let me=L(J),pe=134,Je=new Ge,je={},at=[],dt=(xt,it,Ft,Bt)=>{it=E(it),(je[xt]||(je[xt]=[])).push(it),Bt&&at.push(it)};te.add(Je);for(let xt of[-1,1]){let it=_(M+xt*(O+12));dt("dark",m(18,pe-an,18,0,(pe+an)/2,0).translate(it,0,b(me)),me,!0),dt("steel",m(28,7,26,0,an+3,0).translate(it,0,b(me)),me,!0),dt(xt<0?"nc":"np",m(3,pe-an-14,3,-xt*10,(pe+an)/2,0).translate(it,0,b(me)),me)}dt("dark",m(O*2+60,18,20,0,pe+8,0).translate(0,0,b(me)),me,!0),dt("haz",I([_(W-24),c(pe+2),b(me+11)],[_(K+24),c(pe+2),b(me+11)],[_(K+24),c(pe+9),b(me+11)],[_(W-24),c(pe+9),b(me+11)],[0,0,20,0,20,.6,0,.6]),me),dt("nc",m(O*2,2.5,2.5,0,pe+14,0).translate(0,0,b(me+11)),me),dt("dark",m(164,38,6,0,pe-25,0).translate(0,0,b(me)),me,!0),Y(new Yt(c(154),c(32)).translate(0,c(pe-25),b(me+4)),new ct({map:Ne(`GOAL ${Math.max(0,Math.round((v-J)/10))}M`,"#fcee0a",256,54),color:new Ie(1.3,1.3,1.3)}),Je);for(let xt in je)Y(bt(je[xt]),Te[xt],Je,1);Y(l(bt(at)),o,Je),Z.push((xt,it)=>{Je.visible=it.py>me+30})}for(let J of[-1,1])for(let me=200+(J>0?225:0);me<v-60;me+=450){let pe=L(me);if(w.gaps.some(je=>je.side===J&&me>je.from-20&&me<je.to+20))continue;let Je=_(M+J*(O+13));we("steel",S(2.6,4,84,8,an).translate(Je,0,b(pe)),pe,!0),we("steel",R([Je,c(an+82),b(pe)],[Je-J*c(40),c(an+92),b(pe)],c(2.4)),pe),we("dark",m(26,6,12,0,an+92,0).translate(Je-J*c(44),0,b(pe)),pe,!0),we("lamp",m(20,3,9,0,an+88,0).translate(Je-J*c(44),0,b(pe)),pe),we("poolL",P(120,120,1.2).translate(_(M+J*(O-40)),0,b(pe)),pe)}Te.lamp=a(16771520,2.2),Te.poolL=f(p(),16767392,.16);for(let J in he){let me=he[J];for(let pe in me.m)Y(bt(me.m[pe]),Te[pe],te,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(pe)?pe==="road"?2:3:0);me.ink.length&&Y(l(bt(me.ink)),o,te)}if(Lt.length){let J=Y(bt(Lt),new ct({map:re,blending:wn,transparent:!0,depthWrite:!1,side:Ht,color:new Ie(1.6,1.6,1.6)}),te)}for(let J of w.lowg)Y(new Tn(c(O*2),c(120),c(J.to-J.from)).translate(0,c(60),b(L((J.from+J.to)/2))),Tt(8015871,.07),te);if(w.cells.length){let J=w.cells.length,me=new Tn(1,1,1);ne=new cr(me,g(new Kt({color:16777215,metalness:.4,roughness:.5})),J),ne.receiveShadow=!0,ne.frustumCulled=!1,ne.userData.y=new Float32Array(J),te.add(ne)}if(w.chase){oe=new Ge,te.add(oe);let J=c(1400),me=c(170);Y(new Yt(J,me,60,1).translate(0,me/2,0),d("virus",()=>new nn({transparent:!0,side:Ht,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),oe),Y(P(1400,2600,3).translate(0,0,c(1300)),Tt(16715840,.5),oe);for(let pe=-1;pe<2;pe+=2)Y(new Yt(c(150),c(44)).translate(c(pe*100),c(92),.1),tt("VIRUS","#ffffff",256,64),oe)}w.theme&&Xe.road(te,w.theme,{w:c(O),z0:b(ae),z1:b(B),seed:Math.round(w.len)})}let Be=()=>d("beam2",()=>h(8,64,w=>{let O=w.createLinearGradient(0,64,0,0);O.addColorStop(0,"rgba(255,255,255,.95)"),O.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=O,w.fillRect(0,0,8,64)})),cn={},Ke=(w,O)=>cn[w]||(cn[w]=(()=>{let W=O().map(([v,A,B=1])=>({g:E(v),m:A,ink:B})),K=new Map;W.forEach(v=>K.set(v.m,(K.get(v.m)||[]).concat(v.g)));let ae=W.filter(v=>v.ink).map(v=>v.g);return{parts:[...K].map(([v,A])=>[bt(A),v]),ink:ae.length?l(bt(ae)):null}})()),Qe=(w,O)=>{let W=new Ge;for(let[K,ae]of w.parts)Y(K,ae,W,3);return w.ink&&Y(w.ink,o,W),O.add(W),W},U=()=>V(2304828,{metalness:.75,roughness:.35}),C=()=>r(11451596,.24),le=()=>V(16576010,{roughness:.36}),Le=()=>V(14688572,{roughness:.34}),ue=(w,O,W)=>{let K=Y(w,O,W);return K.userData.own=1,K},ke=(w,O=.8)=>w.r?F(w.r,O):P(w.w,w.l,O),We=(w,O,W,K=2)=>ue(w.r?N(w.r,K,1.5):bt([[w.w,K*2,0,w.l/2],[w.w,K*2,0,-w.l/2],[K*2,w.l,w.w/2,0],[K*2,w.l,-w.w/2,0]].map(([ae,v,A,B])=>E(m(ae,K*2,v,A,1,B)))),O,W),ve=w=>(w=w.clone(),w.userData={cp:1},w),Ee=w=>(w-3)/12*ii,Ve={boost(w,O){Qe(Ke(`boost${w.w}${w.l}`,()=>[[m(w.w+10,5,w.l+10,0,1.5,0),U()],[m(5,7,w.l+6,-w.w/2-3,3,0),le()],[m(5,7,w.l+6,w.w/2+3,3,0),le()]]),O);let W=ve(ce);return W.repeat.set(1,w.l/w.w*.9),W.needsUpdate=!0,ue(P(w.w,w.l,4.6),new ct({map:W,color:new Ie(1.7,1.7,1.7)}),O),O.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,(K,ae)=>{W.offset.y=-ae.time*1.8}},bumper(w,O){let W=w.r,K=Qe(Ke("bump"+W,()=>[[S(W+3,W+6,6,24),U()],[S(W*.78,W*.86,24,24,5),C()],[S(W,W,9,28,27),V(16732120,{roughness:.3})],[S(W*.55,W*.95,7,24,36),U()],[new xn(c(W*.4),16,10).translate(0,c(43),0),le()]]),O),ae=ue(N(W*.86,2.6,16),a(x,2.4),O);return(v,A)=>{let B=xf(1-(A.time-v.hitAt)/.22,0,1);O.scale.set(1+B*.28,1-B*.2,1+B*.28),ae.material.color.set(B?16777215:x).multiplyScalar(2+B*3)}},barrel(w,O){let W=w.r;Qe(Ke("barrel"+W,()=>[[S(W,W,38,22),Le()],[S(W+1.8,W+1.8,4,22,1),U()],[S(W+1.8,W+1.8,4,22,33),U()],[S(W+.8,W+.8,10,22,14),ee()],[S(W*.3,W*.3,4,12,38),C()]]),O);let K=ue(new xn(c(4),10,8).translate(0,c(44),0),a(16752688,2),O);return(ae,v)=>{K.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(v.time*7+ae.x)>0))}},spikes(w,O){let W=w.r,K=w.skin==="fire",ae=ue(F(W,1.2),f(p(),K?12601864:16722517,.7),O);if(K){ue(N(W,2,1.5),a(16742938,1.6),O);let z=Array.from({length:5},(fe,Te)=>{let he=Te*ii/4,Me=Te?W*.5:0,we=new He(d("flG",()=>bt([0,1,2].map(nt=>E(new Yt(c(46),c(74)).translate(0,c(37),0).rotateY(nt*Math.PI/3))))),d("flM",()=>new ct({map:Ae(),transparent:!0,depthWrite:!1,side:Ht,blending:wn,color:new Ie(.42,.42,.42)})));return O.add(we),we.position.set(c(Math.cos(he)*Me),0,c(Math.sin(he)*Me)),we});return(fe,Te)=>{let he=Te.spikesOn(fe);ae.material.opacity=he?.95:.3,z.forEach((Me,we)=>{Me.visible=he,Me.scale.set(.85+.2*Math.sin(Te.time*17+we),.75+.4*Math.abs(Math.sin(Te.time*11+we*2)),.85+.2*Math.sin(Te.time*17+we)),Me.rotation.y=Math.sin(Te.time*5+we)*.5})}}let v=Ke("spkb"+W,()=>[[S(W,W+4,4,32,-1),U()],[N(W-2,3,3),le()]]);Qe(v,O);let A=Qe(Ke("spk"+W,()=>{let z=[];for(let fe=-W;fe<=W;fe+=19)for(let Te=-W+(Math.round(fe/19)&1?9:0);Te<=W;Te+=19)Math.hypot(Te,fe)<W-9&&z.push([new Yi(c(6.4),c(30),6).translate(c(Te),c(15),c(fe)),r(14673904,.18)]);return z}),O),B=ue(N(W+1,2,4),a(16722517,2),O),L=0;return(z,fe)=>{let Te=fe.spikesOn(z),he=z.on+z.off,Me=!Te&&z.on&&((fe.time-(z.t0||0))%he+he)%he>he-.7;L+=((Te?1:.06)-L)*.35,A.scale.y=Math.max(.03,L),B.material.color.set(Me&&Math.sin(fe.time*30)>0?16576010:16722517).multiplyScalar(Te?2.6:1.3),ae.material.opacity=Te?.9:.25}},laser(w,O){let W=Ke("lpost",()=>[[S(9,12,6,8),U()],[S(6.5,6.5,30,8,5),C()],[S(9,7,8,8,33),U()],[S(3,3,5,8,41),Le()]]),K=Qe(W,O),ae=Qe(W,O),v=ue(new Vt(c(2.6),c(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),O),A=ue(new Vt(c(9),c(9),1,10).rotateZ(Math.PI/2),f(null,16722517,.3),O);return v.position.y=A.position.y=c(24),(B,L)=>{let z=L.seg(B,0),fe=c(Math.hypot(z.x2-z.x1,z.y2-z.y1)),Te=L.laserOn(B,L.time),he=!Te&&L.laserOn(B,L.time+.5);O.rotation.y=-Math.atan2(z.y2-z.y1,z.x2-z.x1),O.position.x=_((z.x1+z.x2)/2),O.position.z=b((z.y1+z.y2)/2),K.position.x=-fe/2,ae.position.x=fe/2,v.scale.x=A.scale.x=fe;let Me=Te?1:.16;v.scale.y=v.scale.z=Me,A.visible=Te,A.scale.y=A.scale.z=1+.15*Math.sin(L.time*40),v.material.color.set(he&&Math.sin(L.time*40)>0?16576010:16722517).multiplyScalar(Te?4:1.6)}},magnet(w,O){let W=w.power>0,K=W?16732120:61695,ae=()=>new _n(c(17),c(7),10,20,Math.PI),v=Ke("mag"+W,()=>[[S(28,32,6,24),U()],[ae().translate(0,c(26),0),V(W?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(c(17),0,0),V(W?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(c(-17),0,0),V(W?14688572:2064352,{roughness:.3})],[S(7.6,7.6,7,12,6).translate(c(17),0,0),C()],[S(7.6,7.6,7,12,6).translate(c(-17),0,0),C()]]),A=Qe(v,O);ue(F(w.r,1),f(p(),K,.35),O),ue(N(w.r,1.4,1.5,64),a(K,1.2),O);let B=[0,1,2].map(()=>ue(new Li(.93,1,56).rotateX(-Math.PI/2).translate(0,c(2),0),f(null,K,.6),O));return(L,z)=>{A.rotation.y=z.time*.9,B.forEach((fe,Te)=>{let he=(((W?-z.time:z.time)*.7+Te/3)%1+1)%1,Me=Math.max(.02,c(L.r)*he);fe.scale.set(Me,1,Me),fe.material.opacity=.8*Math.sin(he*Math.PI)})}},mover(w,O){let W=w.len,K=w.skin==="door"||w.lock;if(w.skin==="popup"){let v=d("ad",()=>h(256,160,A=>{A.fillStyle="#f2f6fb",A.fillRect(0,0,256,160),A.fillStyle="#2b6cff",A.fillRect(0,0,256,40),A.fillStyle="#ff2a55",A.fillRect(214,5,34,30),A.fillStyle="#fff",A.font="900 30px sans-serif",A.textAlign="center",A.fillText("\xD7",231,31),A.fillStyle="#05060a",A.font="900 60px sans-serif",A.fillText("\u5EE3\u544A\uFF01",128,122)}));Qe(Ke("pop"+W,()=>[[m(W,44,8,0,24,0),V(9413563)]]),O);for(let A of[1,-1]){let B=ue(new Yt(c(W-4),c(40)).translate(0,c(24),c(4.6)),new ct({map:v}),O);B.rotation.y=A>0?0:Math.PI}}else if(w.hp!=null){Qe(Ke("fwf"+W,()=>{let L=Math.max(1,Math.round(W/95)),z=[[m(W+8,8,16,0,3,0),U()],[m(W+4,5,10,0,55,0),U()]];for(let fe=0;fe<=L;fe++)z.push([m(9,58,14,-W/2+W*fe/L,52/2+3,0),C()]);return z}),O);let A=ve(de);A.repeat.set(W/46,1.3),A.needsUpdate=!0;let B=ue(new Yt(c(W),c(52)).translate(0,c(52/2+4),0),new ct({map:A,transparent:!0,opacity:.85,side:Ht,depthWrite:!1}),O);O.userData.fw=B}else if(K)Qe(Ke("door"+W,()=>{let v=Math.max(1,Math.round(W/110)),A=[[m(W+14,9,20,0,58,0),U()],[m(W,8,22,0,2,0),U()]];for(let B=0;B<v;B++){let L=W/v,z=-W/2+L*(B+.5),fe=new Tn(c(L-5),c(50),c(12)).translate(c(z),c(30),0),Te=fe.attributes.uv;for(let he=0;he<Te.count;he++)Te.setXY(he,Te.getX(he)*L/44,Te.getY(he));A.push([fe,ee()],[m(L*.5,13,15,z,30,0),U()])}for(let B of[-1,1])A.push([m(13,66,22,B*(W/2+3),33,0),C()]);return A}),O);else{let v=w.skin==="sweep",A=v?34:18,B=v?30:17,L=!w.speed&&w.move==="spin";if(Qe(Ke("mv"+W+v+L,()=>{let z=new Tn(c(W),c(B),c(A)).translate(0,c(B/2+(L?3:8)),0),fe=z.attributes.uv;for(let he=0;he<fe.count;he++)fe.setXY(he,fe.getX(he)*W/40,fe.getY(he));let Te=[[z,v?ee(16728160):ee()]];for(let he of[-1,1])Te.push([m(13,B+5,A+5,he*(W/2-5),B/2+(L?3:8),0),C()]);return L?Te.push([m(W+6,7,A+10,0,2,0),U()]):w.move==="spin"&&Te.push([S(v?24:17,v?30:21,B+13,20),U()],[S(v?13:9,v?17:12,7,16,B+13),le()]),Te}),O),!L){let z=[-1,1].map(fe=>ue(new xn(c(4.5),10,8).translate(c(fe*(W/2-5)),c(B+13),0),a(16722517,2),O));O.userData.l=z}}let ae=new Ie;return(v,A)=>{let B=A.seg(v,A.time),L=xf(1-(A.time-v.hitAt)/.2,0,1);O.position.x=_((B.x1+B.x2)/2),O.position.z=b((B.y1+B.y2)/2),O.rotation.y=-Math.atan2(B.y2-B.y1,B.x2-B.x1),O.position.y+=L*.12,O.userData.l&&O.userData.l.forEach(fe=>fe.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(A.time*9))));let z=O.userData.fw;if(z){let fe=xf(v.hp/v.hp0,0,1),Te=v.flash>0;Te&&(v.flash-=1/60),ae.set(Te?16777215:fe>.5?4182271:16726634),z.material.color.copy(ae).multiplyScalar(Te?3:1.5+.25*Math.sin(A.time*5)),z.material.opacity=fe<.5&&Math.sin(A.time*31)>.6?.3:.85,z.material.map.offset.y=A.time*.12}}},ice(w,O){ue(ke(w,1.4),d("iceM"+!!w.r,()=>{let ae=De();return new Kt({map:ae,color:10476799,emissive:7325951,emissiveMap:ae,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),O).receiveShadow=!0,We(w,a(11074559,1.3),O,1.6);let W=w.r?w.r*1.5:w.w,K=w.r?w.r*1.5:w.l;return Qe(Ke(`icec${W}${K}`,()=>{let ae=[],v=Math.round(W*K/9e3)+3;for(let A=0;A<v;A++){let B=5+A*7%8,L=(A*.618%1-.5)*W*.96,z=((A*.377+.2)%1-.5)*K*.96;Math.abs(L)<W*.42&&Math.abs(z)<K*.42||ae.push([new fr(c(B)).scale(.7,1.3,.7).translate(c(L),c(B*.4),c(z)),V(13169407,{metalness:.1,roughness:.08})])}return ae.push([new fr(c(6)).translate(c(-W*.48),c(3),c(-K*.48)),V(13169407,{metalness:.1,roughness:.08})]),ae}),O),()=>{}},wind(w,O){let W=Ee(w.dir),K=ve(be),ae=w.r?w.r*2:w.w,v=w.r?w.r*2:w.l,A=ue(ke(w,6),new ct({map:K,transparent:!0,depthWrite:!1,opacity:.9}),O);K.center.set(.5,.5);let B=Math.abs(Math.cos(W))>.7;K.repeat.set(B?v/150:ae/150,B?ae/260:v/260),w.r&&K.repeat.set(1.4,1.1);let L=A.geometry.attributes.uv;for(let he=0;he<L.count;he++){let Me=L.getX(he)-.5,we=L.getY(he)-.5,nt=-W-Math.PI/2;L.setXY(he,.5+Me*Math.cos(nt)-we*Math.sin(nt),.5+Me*Math.sin(nt)+we*Math.cos(nt))}K.needsUpdate=!0,ue(ke(w,1),Tt(8388576,.08),O),We(w,a(14221302,.8),O,1);let z=Ke("fan",()=>[[S(22,26,9,20),U()],[N(20,3,10),C()]]),fe=Ke("fanb",()=>[0,1,2,3].map(he=>[m(30,3,9).rotateX(.5).translate(c(0),c(11),0).rotateY(he*Math.PI/4),le()])),Te=[-1,1].map(he=>{let Me=new Ge;return O.add(Me),Me.position.set(-Math.cos(W)*c(B?ae/2-26:0)+(B?0:he*c(ae/2-34)),0,-Math.sin(W)*c(B?0:v/2-26)+(B?he*c(v/2-34):0)),Qe(z,Me),Qe(fe,Me)});return(he,Me)=>{K.offset.y=-Me.time*1.3*he.power,Te.forEach(we=>{we.rotation.y=Me.time*14})}},portal(w,O){let W=!!w.dst,K=W?3520767:16735432,ae=w.r;Qe(Ke("port"+ae+W,()=>[[N(ae+5,6,4),U()],...[0,1,2,3].map(L=>[m(15,14,11,ae+6,7,0).rotateY(L*ii/4+.4),V(W?2064352:13645978)])]),O);let v=ue(new Yt(c(ae*2),c(ae*2)).rotateX(-Math.PI/2).translate(0,c(5),0),new ct({map:Oe,color:K,transparent:!0,depthWrite:!1}),O),A=ue(new Vt(c(ae*1.05),c(ae*.9),c(70),28,1,!0).translate(0,c(38),0),f(Be(),K,.5),O),B=ue(N(ae,2.4,9),a(K,2.4),O);return(L,z)=>{let fe=z.time-L.hitAt<.3;v.rotation.y=z.time*(W?4:-4),v.material.color.set(K).multiplyScalar(fe?4:1.5),A.material.opacity=.4+.2*Math.sin(z.time*5)+(fe?.5:0),B.position.y=c(4+4*Math.sin(z.time*3))}},rail(w,O){let W=w.x2-w.x,K=w.y2-w.y,ae=Math.hypot(W,K);Qe(Ke("rail"+Math.round(ae),()=>{let A=[],B=Math.max(2,Math.round(ae/40));for(let L of[-10,10])A.push([R([0,c(16),c(L)],[c(ae),c(16),c(L)],c(3.8)),le()]);for(let L=0;L<=B;L++){A.push([m(7,5,34,ae*L/B,10,0),U()]);for(let z of[-13,13])A.push([m(5,10,5,ae*L/B,5,z),C()])}for(let L of[0,ae])A.push([S(18,21,15,20).translate(c(L),0,0),U()]);return A}),O);for(let A of[0,ae])ue(N(11,2.6,16).translate(c(A),0,0),a(y,2.4),O);let v=[0,1,2,3].map(()=>ue(new xn(c(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),O));return O.rotation.y=-Math.atan2(K,W),(A,B)=>v.forEach((L,z)=>L.position.set(c(ae)*((B.time*.55+z/4)%1),c(20),c(z%2?10:-10)))},ramp(w,O){let W=w.w,K=w.l,ae=34,v=c(W/2),A=c(K/2),B=c(ae);Qe(Ke(`ramp${W}${K}`,()=>[[bt([I([v,0,A],[v,0,-A],[v,B,-A],[v,B,-A]),I([-v,0,-A],[-v,0,A],[-v,B,-A],[-v,B,-A]),I([v,0,-A],[-v,0,-A],[-v,B,-A],[v,B,-A])]),U()],[R([-v-.1,c(7),A],[-v-.1,B+c(12),-A],c(3)),le()],[R([v+.1,c(7),A],[v+.1,B+c(12),-A],c(3)),le()],...[-1,1].flatMap(z=>[0,.5,1].map(fe=>[R([z*(v+.1),B*fe,A-2*A*fe],[z*(v+.1),B*fe+c(7+5*fe),A-2*A*fe],c(2.2)),C()]))]),O),ue(I([-v,.03,A],[v,.03,A],[v,B+.03,-A],[-v,B+.03,-A]),_e&&_e.rampM||rt(),O);let L=ue(R([-v,B,-A],[v,B,-A],c(2.6)),a(x,2.6),O);return(z,fe)=>L.material.color.set(x).multiplyScalar(1.8+Math.sin(fe.time*6))},belt(w,O){let W=Ee(w.dir),K=Math.abs(Math.cos(W))>.7,ae=K?w.l:w.w,v=K?w.w:w.l,A=H(Q.belt);A.userData.cp=1,A.repeat.set(1,v/(ae*Q.belt.height/Q.belt.width)),ue(P(ae-10,v,5),g(new Kt({map:A,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:A,emissiveIntensity:.25})),O).receiveShadow=!0,Qe(Ke(`belt${ae}|${v}`,()=>[[m(9,11,v+6,-ae/2,4,0),U()],[m(9,11,v+6,ae/2,4,0),U()],[new Vt(c(7),c(7),c(ae),12).rotateZ(Math.PI/2).translate(0,c(1),c(v/2)),C()],[new Vt(c(7),c(7),c(ae),12).rotateZ(Math.PI/2).translate(0,c(1),c(-v/2)),C()]]),O);for(let B of[-1,1])ue(m(2.5,2.5,v,B*ae/2,10.5,0),a(16576010,1.5),O);return O.rotation.y=-W-Math.PI/2,(B,L)=>{A.offset.y=-L.time*120*(B.power||1)/(ae*Q.belt.height/Q.belt.width)}},turn(w,O){let W=w.r;Qe(Ke("turnb"+W,()=>[[S(W+7,W+10,5,48),U()],[N(W+5,3,5,56),le()]]),O);let K=new Ge;return O.add(K),Qe(Ke("turn"+W,()=>[[S(W,W,8,48,1),V(3819112)],[S(15,19,9,16,8),C()],...[0,1,2,3,4,5].map(ae=>[m(W*.62,4,13,W*.6,10,0).rotateY(ae*ii/6),ae%2?V(3520767,{roughness:.3}):V(16735432,{roughness:.3})])]),K),ue(N(W-3,2,9.5,56),a(y,1.8),K),(ae,v)=>{K.rotation.y=-v.time*(ae.speed||.5)*ii}},switch(w,O){let W=w.r;Qe(Ke("swb"+W,()=>[[S(W+7,W+11,6,28),U()],[N(W+4,3,6),C()]]),O);let K=Qe(Ke("swc"+W,()=>[[S(W-2,W,12,28),le()],[S(W*.5,W*.62,3,20,12),U()]]),O),ae=ue(N(W+13,2,2,48),a(16576010,2),O);return(v,A)=>{K.position.y=c(v.on?-4:5),ae.visible=!v.on;let B=1+.14*Math.sin(A.time*6);ae.scale.set(B,1,B)}},oneway(w,O){let W=w.w||380,K=ve(ce);K.repeat.set(Math.round(W/40),1),K.needsUpdate=!0,ue(P(W,40,1.6),new ct({map:K,blending:wn,transparent:!0,depthWrite:!1}),O);let ae=ue(new Yt(c(W),c(30)).translate(0,c(15),0),new ct({map:Be(),color:y,transparent:!0,opacity:.4,side:Ht,depthWrite:!1,blending:wn}),O);return ue(m(W,4,5,0,2,0),a(y,2.2),O),Qe(Ke("ow"+W,()=>[-1,1].map(v=>[m(12,34,14,v*(W/2-6),17,0),U()])),O),(v,A)=>{K.offset.y=-A.time*1.2}},chip(w,O){let W=new Ge;O.add(W);let K=ue(new fr(c(17)).scale(1,1.25,.6),w.had?V(4879492,{transparent:!0,opacity:.5}):g(new Kt({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),W);Y(l(K.geometry),o,W).userData.own=1;let ae=ue(N(24,1.8,0),a(w.had?3828346:y,w.had?.8:2.2),W);return ue(F(30,1),f(p(),y,w.had?.15:.6),O),w.had||ue(new Vt(c(9),c(14),c(110),16,1,!0).translate(0,c(56),0),f(Be(),y,.35),O),(v,A)=>{W.position.y=c(30+Math.sin(A.time*4+(v.idx||0))*5),W.rotation.y=A.time*2,ae.rotation.x=Math.sin(A.time*2)*.5}},pit(w,O){return ue(F(w.r,1.2),new ct({color:131848}),O),ue(N(w.r,4,1.5),a(16722517,1.8),O),Qe(Ke("pit"+w.r,()=>[[N(w.r+8,5,2),ee()]]),O),()=>{}},tube(w,O){let K=Array.from({length:41},(Ut,Wt)=>{let Lt=_e.tubePt(w,Wt/40);return new q(c(Lt.x-w.x),c(Lt.z),c(Lt.y-w.y))}),ae=new q(0,c(4),0),v=new q(c(w.ex-w.x),c(4),c(w.ey-w.y)),A=new Pi([ae,...K,v]),B=c(26);ue(new Vn(A,90,B,16),d("tubeGl",()=>new Kt({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Ht})),O);let L=[],z=new q,fe=new q,Te=new q(0,0,1),he=Math.max(6,Math.round(A.getLength()/2.6));for(let Ut=0;Ut<=he;Ut++)A.getPointAt(Ut/he,z),A.getTangentAt(Ut/he,fe),L.push(E(new _n(B*1.05,c(3.4),6,24).applyQuaternion(new Hn().setFromUnitVectors(Te,fe)).translate(z.x,z.y,z.z)));let Me=bt(L),we=ue(Me,C(),O);we.castShadow=!0,ue(l(Me),o,O);let nt=[0,1,2,3].map(()=>ue(new _n(B*.8,c(3),6,24),a(x,2.6),O)),_t=Ke("tbm"+w.r,()=>[[S(w.r+10,w.r+15,7,32),U()],[N(w.r+6,5,8),V(16732120,{roughness:.3})]]);Qe(_t,O);let $e=new Ge;$e.position.set(v.x,0,v.z),O.add($e),Qe(_t,$e);let Mt=ue(new Yt(c(w.r*2),c(w.r*2)).rotateX(-Math.PI/2).translate(0,c(9),0),new ct({map:Oe,color:x,transparent:!0,depthWrite:!1}),O);return(Ut,Wt)=>{let Lt=Wt.tubeOpen(Ut);Mt.rotation.y=Wt.time*4,Mt.material.color.set(Lt?x:3752014).multiplyScalar(Lt?1.6:1),nt.forEach((yn,J)=>{let me=(Wt.time*.5+J/4)%1;A.getPointAt(me,yn.position),A.getTangentAt(me,fe),yn.quaternion.setFromUnitVectors(Te,fe),yn.visible=Lt})}}},rt=()=>d("rampM",()=>{let w=H(Q.top);return g(new Kt({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Ht}))});function $(w,O){t.remove(O.G),O.G.traverse(W=>{if(W.userData.own){W.geometry.dispose();let K=W.material.map;K&&K.userData.cp&&K.dispose()}}),X.delete(w)}function ye(w){ie++;let O=b(w.camy),W=w.tr;W.time=w.time;for(let K of W.props){if(K.dead||!Ve[K.type])continue;let ae=K.type==="rail"?Math.max(K.y,K.y2):K.type==="tube"?Math.max(K.y,K.ey):K.y,v=K.type==="rail"?Math.min(K.y,K.y2):K.type==="tube"?Math.min(K.y,K.ey):K.y,A=X.get(K);if(!(b(ae)>O-78&&b(v)<O+26)){A&&(A.G.visible=!1,A.s=ie);continue}if(!A){if(K.type==="belt"&&!Q.belt||K.type==="ramp"&&!Q.top)continue;let L=new Ge;t.add(L),A={G:L,up:Ve[K.type](K,L)},X.set(K,A)}A.s=ie,A.G.visible=!0,A.G.position.set(_(K.x),K.deck?c(W.lv(K.deck.i)*Yo):k(K.x,K.y),b(K.y)),A.up(K,W)}for(let[K,ae]of X)ae.s!==ie&&$(K,ae)}let Re=jp({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:h,once:d,cel:g}),Fe=new Map,Xe=e0({paint:s,neon:a,once:d,kit:Re.kit}),Ye=0;function mt(w,O,W,K,ae){Ye++;for(let v of w){let A=Fe.get(v.id);if(!A){let z=new Ge;A={G:z,sk:v.sk,M:Re.take(v.sk)},z.add(A.M.root),Y(F(34,1.5),d("mobSh",()=>new ct({map:p(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),z),Y(N(40,2,2,40),d("mobRg",()=>a(16722517,1.6)),z),t.add(z),Fe.set(v.id,A)}A.n=Ye,A.G.position.set(_(v.x),c(v.z)+G(v.x,v.y),b(v.y)),A.G.scale.setScalar((v.k||1)*.76);let B=Math.hypot(v.vx,v.vy),L=v.sk===2;Re.step(A.M,O,W,{v:B,flash:v.flash,dir:L&&B>40?Math.atan2(v.vx,v.vy):Math.atan2(ae-v.x,K-v.y)})}for(let[v,A]of Fe)A.n!==Ye&&(t.remove(A.G),A.G.remove(A.M.root),A.G.traverse(B=>{B.geometry&&B.geometry.dispose()}),Re.give(A.sk,A.M),Fe.delete(v))}let Ce=[];function Et(w,O,W){w.forEach((K,ae)=>{let v=Ce[ae];if(!v){let L=new Ge;v=Ce[ae]={G:L,c:Y(new Yt(1,1).translate(0,.5,0),new ct({transparent:!0,alphaTest:.35,side:Ht}),L),b:Array.from({length:6},(z,fe)=>Y(new Yt(1,1).translate(0,.5,0),new ct({transparent:!1,alphaTest:.35,side:Ht,color:fe>4?329226:4016760}),L)),s:Y(F(34,1.5),new ct({map:p(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),L),r:Y(N(31,2,2,40),a(16722517,1.6),L)},t.add(L)}v.G.visible=!0;let A=d("mobT"+K.img.src,()=>{let L=new Rn(K.img);return L.colorSpace=mn,L.needsUpdate=!0,L});v.c.material.map!==A&&(v.c.material.map=A,v.c.material.needsUpdate=!0);let B=c(80)*(K.k||1);v.c.scale.set(B*K.face,B*K.img.height/K.img.width,1),v.c.position.y=c(4+Math.sin(W*7+K.x*.05)*3),v.G.position.set(_(K.x),c(K.z)+G(K.x,K.y),b(K.y)),v.G.rotation.y=O,v.c.rotation.x=-.5,v.c.material.color.setScalar(K.flash?2.6:1.35),v.c.rotation.y=Math.sin(W*1.7+ae*2)*.32,v.b.forEach((L,z)=>{L.material.map!==A&&(L.material.map=A,L.material.onBeforeCompile=Te=>{Te.fragmentShader=Te.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},L.material.needsUpdate=!0),L.scale.copy(v.c.scale),L.rotation.copy(v.c.rotation),L.position.copy(v.c.position);let fe=-(z+1)*c(2.1);L.translateZ(fe)})});for(let K=w.length;K<Ce.length;K++)Ce[K].G.visible=!1}let lt=()=>d("rock",()=>new _s(c(16),0)),Ze=[],wt=(w,O)=>Ze[w]||(Ze[w]=O()),pn=[],Qn=[],ai=null;function Ca(w,O){let W=w?w.shots:[];for(let A=0;A<Math.max(W.length,Ze.length);A++){let B=wt(A,()=>{let L=new Ge;return Y(lt(),V(9081244,{metalness:.1,roughness:.8}),L,1),Y(d("rockI",()=>l(lt())),o,L),t.add(L),L});B.visible=A<W.length,B.visible&&(B.position.set(_(W[A].x),c(22),b(W[A].y)),B.rotation.set(O*9,O*7,0))}let K=w?w.rings:[];for(let A=0;A<Math.max(K.length,pn.length);A++){let B=pn[A]||(pn[A]=Y(new Vt(1,1,c(26),64,1,!0).translate(0,c(13),0),f(Be(),x,.95),t));if(B.visible=A<K.length,B.visible){B.position.set(_(K[A].x),0,b(K[A].y));let L=Math.max(.01,c(K[A].r));B.scale.set(L,1,L),B.material.color.copy(u(K[A].col||"#ff4fd8")).multiplyScalar(2)}}let ae=w?w.bolts.filter(A=>A.t<=0):[];for(let A=0;A<Math.max(ae.length,Qn.length);A++){let B=Qn[A]||(Qn[A]=(()=>{let L=new Ge;for(let z=0;z<3;z++){let fe=[0,0,0],Te=[];for(let he=1;he<10;he++){let Me=[(Math.random()-.5)*1.5,he*2,(Math.random()-.5)*1.5];Te.push(E(R(fe,Me,.13-z*.03))),fe=Me}Y(bt(Te),a(z?8380415:16777215,4),L)}return t.add(L),L})());B.visible=A<ae.length&&ae[A].fx>0,B.visible&&(B.position.set(_(ae[A].x),0,b(ae[A].y)),B.rotation.y=Math.floor(O*30)*1.7,B.children.forEach((L,z)=>{L.visible=(Math.floor(O*30)+z)%2===0}))}let v=w&&w.shield;if(v&&!ai){ai=new Ge;let A=new Vt(1,1,c(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,c(27),0);Y(A,new ct({map:de,color:16576010,transparent:!0,opacity:.85,side:Ht,depthWrite:!1}),ai),t.add(ai)}if(ai&&(ai.visible=!!v,v)){let A=c(v.r);ai.position.set(_(v.x),0,b(v.y)),ai.scale.set(A,1,A),ai.rotation.y=-v.a;let B=ai.children[0].material;B.opacity=v.off?.2:.85,B.color.set(v.hit?16777215:16576010).multiplyScalar(v.hit?3:1.5)}}let Ph=()=>d("zoneT",()=>h(256,256,w=>{let O=w.createRadialGradient(128,128,20,128,128,127);O.addColorStop(0,"rgba(255,255,255,.10)"),O.addColorStop(.7,"rgba(255,255,255,.22)"),O.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=O,w.beginPath(),w.arc(128,128,127,0,ii),w.fill(),w.globalCompositeOperation="destination-out";for(let W=0;W<256;W+=14)for(let K=(W/14&1)*7;K<256;K+=14)w.beginPath(),w.arc(K,W,2.6,0,ii),w.fill()})),Ia=()=>d("ringG",()=>new Li(.962,1,72).rotateX(-Math.PI/2)),Pa=()=>d("dashG",()=>bt(Array.from({length:16},(w,O)=>new Li(.95,1,4,1,O*ii/16,ii/16*.62).rotateX(-Math.PI/2)))),jn=w=>new ct({transparent:!0,depthWrite:!1,side:Ht,...w}),Rr={zone(){let w=new Ge,O=new Vt(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:Y(new xs(1,56).rotateX(-Math.PI/2).translate(0,.07,0),jn({map:Ph()}),w),d:Y(Pa(),jn({}),w),p:Y(Ia(),jn({}),w),c:Y(O,f(Be(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new Ge;return w.userData={f:Y(new Yt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),jn({map:de}),w),c:Y(new Vt(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),f(Be(),16777215,.8),w),n:Y(bt([[2,0,1],[2,0,-1]].flatMap(([O,,W])=>[new Tn(O,.06,.05).translate(0,.09,W),new Tn(.05,.06,O).translate(W,.09,0)])),a(16777215,2),w)},w},dome(){let w=new Ge,O=ve(de);return O.repeat.set(9,4),O.needsUpdate=!0,w.userData={s:Y(new xn(1,36,14,0,ii,0,Math.PI/2),jn({map:O,blending:wn}),w),r:Y(Ia(),jn({}),w),t:O},w.userData.r.position.y=.14,w},beam(){let w=new Ge,O=new Vt(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:Y(O,a(16777215,3),w),b:Y(O,f(null,16777215,.28),w)},w},cloud(){let w=new Ge;for(let O=0;O<12;O++){let W=new so(new ia({map:p(),transparent:!0,depthWrite:!1}));w.add(W)}return w.userData={},w},arm(){let w=new Ge,O=d("armG",()=>new xn(1,12,9)),W=d("armI",()=>l(O));for(let K=0;K<16;K++){let ae=new Ge;Y(O,V(12079103,{roughness:.25}),ae,1),Y(W,o,ae),w.add(ae)}return w},cross(){let w=new Ge;return w.userData={m:Y(bt([Pa().clone(),...[0,1,2,3].map(O=>new Yt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(O*ii/4))]),jn({color:16722517}),w)},w}},La={};function rl(w,O,W){for(let K in Rr){let ae=La[K]||(La[K]=[]),v=w.filter(A=>A.k===K);for(let A=0;A<Math.max(v.length,ae.length);A++){let B=ae[A],L=v[A];if(!L){B.visible=!1;continue}B||(B=ae[A]=Rr[K](),t.add(B)),B.visible=!0;let z=B.userData,fe=u(L.col||"#fff"),Te=L.a==null?1:L.a;if(B.position.set(_(L.x),c(L.z||0)+G(L.x,L.y),b(L.y)),K==="zone"){let he=Math.max(.01,c(L.r));for(let Me of[z.f,z.d,z.p,z.c])Me.material.color.copy(fe);if(z.f.scale.set(he,1,he),z.d.scale.set(he,1,he),z.d.rotation.y=-O*.7,z.c.scale.set(he,c(L.h||40),he),z.f.material.opacity=(L.fill==null?.5:L.fill)*Te*.55,z.f.visible=L.fill!==0,z.c.material.opacity=(L.r<14?.5:.14+.2*(L.pr||0))*Te,z.d.material.color.multiplyScalar(1.7),z.p.visible=L.pr!=null,z.p.visible){let Me=Math.max(.01,he*(L.inn?1-L.pr:L.pr));z.p.scale.set(Me,1,Me),z.p.material.color.multiplyScalar(2.2)}}else if(K==="box"){let he=c(L.r);B.scale.set(he,1,he),z.c.scale.y=c(L.on?60:16),z.f.material.color.copy(fe),z.c.material.color.copy(fe),z.n.material.color.copy(fe).multiplyScalar(L.on?2.4:1),z.f.material.opacity=L.on?.5:.18,z.c.material.opacity=L.on?.6+.3*Math.sin(O*18):.3}else if(K==="dome"){let he=c(L.r);z.s.scale.set(he,he*.92,he),z.r.scale.set(he,1,he),z.s.material.color.copy(fe),z.s.material.opacity=Te*(.32+.12*Math.sin(O*10)),z.r.material.color.copy(fe).multiplyScalar(2),z.t.offset.x=O*.06}else if(K==="beam"){let he=c(L.x2-L.x),Me=c(L.y2-L.y),we=Math.max(.01,Math.hypot(he,Me)),nt=c(L.w||3);B.position.y=c((L.z||0)+(L.h||24)),B.rotation.y=-Math.atan2(Me,he),z.a.scale.set(we,nt,nt),z.b.scale.set(we,nt*3.2,nt*3.2),z.a.material.color.copy(fe).multiplyScalar(2.6),z.b.material.color.copy(fe),z.a.visible=!L.dash||Math.sin(O*30)>-.3}else if(K==="cloud"){let he=c(L.r);B.children.forEach((Me,we)=>{let nt=we*2.4+O*(.25+we%3*.1),_t=he*(we%4?.72:.3),$e=.5+we%3*.5+.2*Math.sin(O*2+we);Me.position.set(Math.cos(nt)*_t,$e,Math.sin(nt)*_t),Me.scale.setScalar(he*1.15),Me.material.color.set(we%2?16751334:13127640),Me.material.opacity=.42*Te})}else if(K==="arm"){let he=c(L.x2-L.x),Me=c(L.y2-L.y),we=Math.hypot(he,Me)||1;B.children.forEach((nt,_t)=>{let $e=_t/15,Mt=Math.sin(O*12-$e*7)*.5*Math.sin($e*Math.PI);nt.position.set(he*$e-Me/we*Mt,.8+Math.sin($e*Math.PI)*1.7,Me*$e+he/we*Mt),nt.scale.setScalar(.42-$e*.17)})}else{let he=c(L.r);B.position.y+=.35,B.rotation.y=-O,B.scale.set(he,1,he),z.m.material.color.copy(fe).multiplyScalar(2)}}}}let Cr=Qp({scene:t,u:c,X:_,Z:b,dipAt:G,cel:g,inkOf:l,inkMat:o,once:d}),al=new Nt,Da=new q,Is=new q,Lh=new Hn,ol=new Ie;return{mobs:Re,dress:Xe,set(w){w?jt(w):Rt();for(let[O,W]of X)$(O,W)},frame(w){let O=w.tr,W=!!(te&&O&&O.road);te&&(te.visible=W),ye({...w,tr:O||{props:[]}});{let K=O?O.mobs:[];mt(K.filter(ae=>Re.has(ae.sk)),w.time,w.dt||.016,O?O.py:0,O?O.px:0),Et(K.filter(ae=>!Re.has(ae.sk)),w.yaw||0,w.time)}if(Ca(O&&O.boss,w.time),rl(O&&O.fx||[],w.time),Cr.draw(O&&O.show||[],O&&O.wx,_(w.camx),b(w.camy)-3,w.dt||.016),!!W){re.offset.x=-w.time*3.4;for(let K of Z)K(w.time,O);if(ne){let K=ne.userData.y;_e.cells.forEach((ae,v)=>{K[v]=ae.st===2?K[v]-.5*Math.min(1,w.dt*60):0;let A=ae.st===1?Math.sin(w.time*70+v)*.05:0;Da.set(_(ae.x)+A,c(-7)+Math.max(-26,K[v]),b(ae.y)),Is.set(c(ae.sw-4),c(14),c(ae.sl-4)),ne.setMatrixAt(v,al.compose(Da,Lh,Is)),ne.setColorAt(v,ol.set(ae.st===1?14696540:5924756))}),ne.instanceMatrix.needsUpdate=!0,ne.instanceColor&&(ne.instanceColor.needsUpdate=!0)}oe&&(oe.visible=!!O.chase,O.chase&&(oe.position.z=b(O.chase.y),d("virus").uniforms.t.value=w.time))}}}}var As=Math.PI*2,Qs=(n,e,t)=>Math.max(e,Math.min(t,n)),h0=(n,e)=>n+Math.random()*(e-n),el=(n,e,t)=>n+(e-n)*t,en=22.8,ft=10,Sr=6.2,Ch=.82,ty=329226,On=3520767,Kn=16735432,ny=.68,br=-8,is=Sr-1.25,ss=n=>n<is?-Ch+.1*(n/is)**2:n<Sr?el(-Ch+.1,0,Ui.smoothstep(n,is,Sr)*.55+(n-is)/(Sr-is)*.45):0,qt,dn,Wn,pi,_f,$s,Si=0,Zo=0,rs=270,as=470,Rs=1,wa=!1,Ks,$n,Jo,js,Xn,$o,Ko,Ea,n0;var Mf,Sf,Er,tl,En,Rh,yi,Tr,iy,ns,u0=[],Zs=[On,Kn],Ih=[],f0={value:2},sy={value:.054};function Cs(n){return n.onBeforeCompile=e=>{e.uniforms.toon=f0,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float toon;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  vec3 tnI = reflectedLight.directDiffuse / max(material.diffuseColor, vec3(1e-3));
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`).replace("#include <opaque_fragment>",`
  if (toon > .5) { vec3 V = normalize(vViewPosition), N = normal, alb = max(vec3(0.), mix(vec3(dot(diffuseColor.rgb, vec3(.3,.59,.11))), diffuseColor.rgb, 1.25)); float il = dot(tnI, vec3(.34)), nv = clamp(dot(N, V), 0., 1.);
    vec3 hue = tnI / max(max(max(tnI.r, tnI.g), tnI.b), 1e-3); float t = smoothstep(.285, .325, il), t2 = smoothstep(.62, .66, il), sp = 0.;
    #if NUM_DIR_LIGHTS > 0
      sp = smoothstep(.955, .965, dot(N, normalize(directionalLights[0].direction + V))) * t;
    #endif
    vec3 rr = reflect(-V, N); float fl = smoothstep(.0, .04, .10 - abs(rr.y - .58)) * metalness; // one hard flash on metal
    float rim = smoothstep(.74, .80, 1. - nv) * (1. - .75 * t); vec3 rc = mix(vec3(.25,.72,1.), vec3(1.,.36,.78), smoothstep(-.3, .3, N.x));
    vec2 hp = mat2(.7071, .7071, -.7071, .7071) * gl_FragCoord.xy / 5.; float dt = smoothstep(.40, .30, length(fract(hp) - .5));
    if (toon < 1.5) { vec3 c = outgoingLight - totalEmissiveRadiance; outgoingLight = mix(c * vec3(.62,.58,.95), c * 1.05, smoothstep(.18, .30, il)) + totalEmissiveRadiance; }
    else { float hv = step(2.5, toon); vec3 lift = alb + .05, sd = lift * mix(vec3(.46,.34,.80), vec3(.30,.22,.62), hv), li = lift * mix(vec3(1.), .30 + .70 * hue, .8);
      vec3 c = mix(sd, li, t); c = mix(c, min(li * 1.22 + .03, vec3(1.4)), t2 * (1. - hv)); c += sd * dt * (1. - t) * mix(.12, .75, hv); c = mix(c, vec3(1.15), clamp(sp + fl * mix(.45, .0, hv) * t, 0., 1.) * mix(.9, .8, hv)); c += rc * rim * mix(.75, .35, hv); outgoingLight = c + totalEmissiveRadiance; } }
  #include <opaque_fragment>`)},n}function i0(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=h=>h.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=h=>{o&&a(h),h.uniforms.gT=En.t,h.uniforms.gK=En.k,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l(is-.15)}, ${l(is+.1)}, q) * (1. - smoothstep(${l(Sr-.12)}, ${l(Sr)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l(is-2.2)}, ${l(is+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var s0={},Bn=(n,e)=>s0[n]||(s0[n]=e()),zn=(n,e={})=>Bn("p"+n+JSON.stringify(e),()=>Cs(new Kt(Object.assign({color:n,metalness:.45,roughness:.34},e)))),bf=(n=12175060,e=.2)=>zn(n,{metalness:.95,roughness:e}),Mi=(n,e=2.4)=>new ct({color:new Ie(n).multiplyScalar(e)}),wr=Bn("ink",()=>{let n=new ct({color:ty,side:Pn});return n.onBeforeCompile=e=>{e.uniforms.iw=sy,e.vertexShader=`uniform float iw;
`+e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * iw;")},n}),Aa=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=Mh(e,.001),e.computeVertexNormals(),e};function ln(n,e,t,i=!0){let s=new He(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new He(Aa(n),wr)),s}var Mr=(n,e=48)=>new ur(n.map(t=>new Se(t[0],t[1])),e);function os(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new ms(i);return s.colorSpace=mn,s}var Ra=()=>Bn("gt",()=>os(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),ry=()=>Bn("bt",()=>os(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*As;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Bi=(n,e,t=1)=>new ct({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Ht,blending:wn}),vf={},Ar=n=>{if(vf[n])return vf[n];let e=new Ie(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,mn):e.set(n)}catch{}return vf[n]=e},r0={};function Qo(n,e){return r0[n+e]||(r0[n+e]=(()=>{let t=n==="crown"?cf("crown",e,1.24,1.36,.2,.2):cf("ring",e,1.66,1.12,.2,0);return t.capM=Cs(new Kt({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=Cs(new Kt({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new ct({vertexColors:!0,color:new Ie(1.2,1.2,1.2)}),t})())}var a0=(n,e,t)=>Bn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Ie(1,.36,.4),i.emissive=new Ie(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function o0(n,e,t){for(let[i,s,r]of[[n.cap,t?a0(t,n.capM,0):n.capM,!0],[n.side,t?a0(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new He(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new He(n.ink,wr))}var Ef=n=>(n=n.toNonIndexed(),n.computeVertexNormals(),n),ay=()=>Bn("base",()=>({tip:Mr([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Ef(Mr([[.42,.5],[.72,.56],[1.14,.84],[1,.96],[.4,.98]],7)),core:new _n(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:Ef(Mr([[.3,.96],[1.06,.96],[.92,1.36],[.3,1.38]],9)),collar:Mr([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new xs(.44,40).rotateX(-Math.PI/2),glass:new xn(.47,28,10,0,As,0,Math.PI/2).scale(1,.42,1),pool:new Yt(6.8,6.8).rotateX(-Math.PI/2),blur:new Li(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new xn(2.55,32,20)})),ts={},Th=0;function nl(n,e=dn){let t=ay(),i=new Ge,s=new Ge,r=new Ge,a=new Ge,o=new Ge,l=new Ge,h=new Ge;i.add(s),s.add(r,h),r.add(l,o,a);let f=n.side?16722517:61695;ln(t.tip,bf(14674160,.14),l),ln(t.hull,zn(2304568,{metalness:.8,roughness:.3}),l),l.add(new He(t.core,Mi(n.glow,2.4))),ln(t.neck,bf(5858679,.28),l),ln(t.collar,zn(new Ie(n.color).getHex(),{metalness:.75,roughness:.2}),a),o0(Qo("ring",n.w),o);{let P=Bn("bl"+n.w,()=>{let I=mf(n.w);return I.ink=Aa(I.body),I.edgeM=new ct({color:new Ie(I.col).multiplyScalar(1.5),side:Ht}),I}),F=new He(P.body,Bn("bladeM",()=>Cs(new Kt({vertexColors:!0,flatShading:!0,metalness:.45,roughness:.28}))));F.castShadow=F.receiveShadow=!0,o.add(F,new He(P.ink,wr),new He(P.edge,P.edgeM))}o0(Qo("crown",n.c),a,n.boss&&n.c);let p=new Rn(n.img);p.colorSpace=mn,p.needsUpdate=!0,p.anisotropy=4;let[u,d,g]=n.face;p.repeat.set(2*g/256,2*g/256),p.offset.set((u-g)/256,1-(d+g)/256);let y=new He(t.pic,new ct({map:p,toneMapped:!1}));y.position.y=1.9,h.add(y);let x=new He(t.glass,Bn("glass",()=>new Kt({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,h.add(x);let c=Bn("plainb"+n.kin+n.color+!!n.boss,()=>{let P=mf("_"+(n.kin||"iron"),1.2,1.42,2.62,n.boss?"#8a1430":n.color);return P.ink=Aa(P.body),P.edgeM=new ct({color:new Ie(P.col).multiplyScalar(1.5),side:Ht}),P}),M=new Ge;M.visible=!1,M.add(new He(c.body,Bn("bladeM")),new He(c.ink,wr),new He(c.edge,c.edgeM)),ln(Bn("plainh",()=>Ef(Mr([[.3,1.08],[1.3,1.08],[1.42,1.2],[1.2,1.36],[.3,1.38]],12))),zn(3819112,{metalness:.6,roughness:.3}),M),r.add(M),Tr&&n.fac&&Tr.dress.dressTop(n,{cg:a,pg:h,pic:y});let T=new He(t.pool,Bi(Ra(),f,.42)),_=new He(t.blur,Bi(ry(),f,.3));i.add(T),_.position.y=1.32,s.add(_);let b=new He(t.shield,new nn({transparent:!0,depthWrite:!1,side:Ht,blending:wn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));b.position.y=1,b.visible=!1,i.add(b);let E=16,m=new At;m.setAttribute("position",new sn(new Float32Array(E*6),3)),m.setAttribute("color",new sn(new Float32Array(E*6),3));let S=[];for(let P=0;P<E-1;P++)S.push(P*2,P*2+1,P*2+2,P*2+1,P*2+3,P*2+2);m.setIndex(S);let N=new He(m,Bn("tr",()=>new ct({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ht,blending:wn})));return N.frustumCulled=!1,e.add(N),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:h,plain:M,pic:y,pool:T,blur:_,shield:b,trail:N,lx:0,lz:0,img:n.img,f:p}}function oy(n){let e=ts[n];dn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete ts[n]}function ly(n){Th++;let e=n.time;for(let t of n.tops){let i=ts[t.key];if(i||(i=ts[t.key]=nl(t)),i.stamp=Th,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-rs)/en,r=(t.y-as)/en,a=Math.hypot(s,r),o=a>ft?0:ss(a),l=o+t.h,h=t.vx/en,f=t.vy/en;i.root.position.set(s,l,r);let p=Qs(t.spin,0,1),u=t.stop?0:.02+(1-p)*.2+t.wob,d=e*(9-4*p)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=el(i.lx,Qs(f*.018,-.3,.3)+Math.sin(d)*u,g),i.lz=el(i.lz,Qs(-h*.018,-.3,.3)+Math.cos(d)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*p;let y=t.h-(t.fz||0);i.pool.position.y=.06-y,i.pool.material.opacity=.42*Qs(1-y/5,0,1),i.pool.visible=a<ft+1||!!t.road,i.root.scale.setScalar((t.s||1)*ny);{let b=t.burst||0,E=(m,S,N,P,F,I)=>{if(!b){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(S*b,Math.max(-1.1,N*b-7*b*b),P*b),m.rotation.set(F*b,0,I*b)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),b?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,c=i.trail.geometry.attributes.color,M=t.trail,T=M.length,_=Ar(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let b=0;b<16;b++){let E=Math.min(b,T-1),m=M[Math.max(0,E-1)],S=M[Math.min(T-1,E+1)],N=Math.hypot(S.x-m.x,S.y-m.y)||1,P=E/T,F=(3+17*P*P)/en,I=-(S.y-m.y)/N*F,R=(S.x-m.x)/N*F,D=(M[E].x-rs)/en,H=(M[E].y-as)/en,G=ss(Math.min(ft,Math.hypot(D,H)))+.12+(t.fz||0);x.setXYZ(b*2,D+I,G,H+R),x.setXYZ(b*2+1,D-I,G,H-R);let k=.75*P;c.setXYZ(b*2,_.r*k,_.g*k,_.b*k),c.setXYZ(b*2+1,_.r*k,_.g*k,_.b*k)}x.needsUpdate=c.needsUpdate=!0}}for(let t in ts)ts[t].stamp!==Th&&(ts[t].root.visible=ts[t].trail.visible=!1,Th-ts[t].stamp>1200&&oy(t))}var l0=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},wh=(n,e,t,i,s,r,a=.05)=>{let o=new un,l=Math.max(2,Math.ceil((i-t)/.09));for(let h=0;h<=l;h++){let f=t+(i-t)*h/l;o[h?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let h=l;h>=0;h--){let f=t+(i-t)*h/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new gn(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function cy(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new q(Math.cos(l)*n,e,Math.sin(l)*n))}return new Vn(new Pi(r),a,s,6)}function hy(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,h)=>{let f=n[Math.max(0,h-1)],p=n[Math.min(n.length-1,h+1)],u=Math.hypot(p.x-f.x,p.z-f.z)||1,d=-(p.z-f.z)/u*e,g=(p.x-f.x)/u*e;h&&(a+=Math.hypot(l.x-n[h-1].x,l.z-n[h-1].z));let y=ss(Math.hypot(l.x,l.z))+t;i.push(l.x+d,y,l.z+g,l.x-d,y,l.z-g),s.push(a,0,a,1),h&&r.push(h*2-2,h*2,h*2-1,h*2-1,h*2,h*2+1)});let o=new At;return o.setAttribute("position",new ot(i,3)),o.setAttribute("uv",new ot(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var il=(n,e,t,i)=>new gn(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new un),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),sl=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function uy(n,e,t,i){let s=(e-n)/2,r=ft/Math.cos(s)+.05,a=(e-n)*.2;return sl(il([[r,n],[r,e],[ft+.85,e],[ft+1.3,e-a],[ft+1.3,n+a],[ft+.85,n]],t,i,.05),(o,l,h)=>{let f=Math.hypot(o,h),p=Math.max(0,l-i)*.2+f,u=p/f;return[o*u,l-Math.max(0,f-ft-.45)*.42*(l>i+t*.5?1:0),h*u]})}function c0(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=h=>new q(Math.cos(h)*a*o,i,Math.sin(h)*a*o);return new Vn(new xi(l(e),l(t)),1,r,5)}function fy(n,e,t){let i=e-n,s=ft+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,d)=>d-Math.max(0,u-s)*.3-(d<-.1?-.25*Math.max(0,u-s)/t:0),o=sl(il(r,.42,-.36,.05),(u,d,g)=>[u,a(Math.hypot(u,g),d),g]),l=r.slice(2).map(([u,d])=>new q(Math.cos(d)*(u+.03),a(u,.06)+.03,Math.sin(d)*(u+.03))),h=[],f=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],p=sl(il(f,.1,.06,.03),(u,d,g)=>[u,a(Math.hypot(u,g),d),g]);for(let u=0;u+1<l.length;u++)h.push(new Vn(new xi(l[u],l[u+1]),1,.06,5));return{body:o,inlay:p,edge:bt(h)}}function dy(n,e,t){let i=(e-n)*.22;return sl(il([[ft+.22,n],[ft+.22,e],[ft+.62,e],[ft+.9,e-i],[ft+.9,n+i],[ft+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-ft-.45+0)*.42,a*l]})}function py(n,e,t){return sl(il([[ft+1.24,n],[ft+1.24,e],[ft+1.42,e-.02],[ft+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function my(n,e){let t=new un;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new gn(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(ft+1.35),-.1,Math.sin(n)*(ft+1.35))}function gy(n){let e=new un;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new gn(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var Js;function xy(n){let e=Qs((n.wallH||24)/24,.45,2.2)*.8;ns=null,Zs=n.lit||[On,Kn],u0.forEach(m=>{m.visible=!n.road}),$o.color.set(Zs[0]),Ko.color.set(Zs[1]),l0($n),l0(Jo),Ks.map&&Ks.map.dispose();let t=new ms(n.floor);t.colorSpace=mn,t.anisotropy=8,Ks.map=Ks.emissiveMap=t,Ks.needsUpdate=!0;let i=n.gates.slice().sort((m,S)=>m.a-S.a),s=[],r=[],a=i.length?i.map((m,S)=>[m.a+m.half,S+1<i.length?i[S+1].a-i[S+1].half:i[0].a-i[0].half+As]):[[0,As]],o=[],l=[],h=[],f=[],p=[],u=[],d=[],g=[],y=[],x=[],c=[1,1.28,.92,1.12,1.42,.98,1.2],M=m=>Math.sin(m)>.35,T=m=>Math.sin(m)<-.72,_=0;for(let[m,S]of a){let N=Math.max(1,Math.round((S-m)/.3)),P=(S-m)/N,F=.012;for(let I=0;I<N;I++,_++){let R=m+P*I,D=R+P,H=R+P/2,G=e*(M(H)?.86+.14*(_%2):c[_%7]);(_%5===2?r:s).push(uy(R+F,D-F,G,.12)),(Math.cos(H)<0?o:l).push(c0(ft-.07,R+.04,D-.04,.12+G*.86,G,.05),c0(ft+1.4,R+.09,D-.09,.12+G*.36,G,.05)),g.push(dy(R+.045,D-.045,G)),_%2&&y.push(py(R+.1,D-.1,G))}$n.add(new He(wh(ft+.06,ft+1.1,m,S,.4,-.2,0),zn(1053727,{})));for(let I=m+.02,R=_;I<S-.1;R++){let D=Math.min([.42,.26,.52,.32,.38][R%5],S-.02-I),H=I+D/2;if(!(n.road&&M(H))&&D>.12){let G=T(H)?1.1:[2.9,1.5,3.6,1.9,2.4][R%5]*Math.min(1,D/.3),k=fy(I,I+D-.03,G);(R%2?h:f).push(k.body),(Math.cos(H)<0?p:u).push(k.edge),x.push(k.inlay),!M(H)&&!T(H)&&R%2&&d.push(my(H,1.5+e*.7))}I+=D}}let b=n.theme,E=b&&b.k===2?[3418206,13220072,2366536,4010098,9271496,5916569,1183016,6968752]:[4872830,16576010,3819112,5662092,10466002,8886717,2305095,8228790];b&&Tr.dress.arena($n,b,{R:ft,WH:e,road:!!n.road,gates:i,seed:b.s}),ln(bt(s),zn(E[0],{metalness:.6,roughness:.36}),$n),r.length&&ln(bt(r),zn(E[1],{roughness:.4}),$n);for(let[m,S,N]of[[o,Zs[0],2.4],[l,Zs[1],2.4],[p,Zs[0],1.7],[u,Zs[1],1.7]])m.length&&$n.add(new He(bt(m),Mi(S,N)));for(let[m,S]of[[h,E[2]],[f,E[3]],[d,E[4]],[g,E[5]],[y,E[6]],[x,E[7]]])m.length&&ln(bt(m),zn(S,{metalness:.55,roughness:.34,flatShading:!0}),$n);for(let m of i){let S=Ar(m.col);for(let I of[-1,1]){let R=m.a+I*(m.half+.035),D=m.goal?2.6:1.9,H=gy(D),G=new Ge;G.position.set(Math.cos(R)*(ft+.62),0,Math.sin(R)*(ft+.62)),G.rotation.y=-R,ln(H,zn(2831698,{metalness:.6,flatShading:!0}),G);let k=new He(new Tn(.1,D*.62,.16).rotateZ(-.16).translate(-.36+D*.03,D*.5,0),new ct({color:S.clone().multiplyScalar(2.6)}));G.add(k);let se=k.clone();se.position.set(.98+D*.06,0,0),G.add(se),$n.add(G)}if(m.goal){ns=new Ge;let I=3;for(let R=0;R<I;R++){let D=2*m.half/I,H=wh(ft+.15,ft+.75,m.a-m.half+D*R+.004,m.a-m.half+D*(R+1)-.004,2,0,.05),G=H.attributes.uv,k=H.attributes.position;for(let se=0;se<k.count;se++)G.setXY(se,(k.getX(se)+k.getY(se))*.8,0);ln(H,Cs(new Kt({map:Bn("hzG",()=>{let se=os(64,4,ee=>{ee.fillStyle="#fcee0a",ee.fillRect(0,0,64,4),ee.fillStyle="#0b0b0f",ee.fillRect(0,0,30,4)});return se.wrapS=Gi,se}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),ns)}$n.add(ns)}if((m.door||m.goal)&&($n.add(new He(wh(ft-.1,ft+1.3,m.a-m.half,m.a+m.half,.04,-.02,0),zn(2765648))),m.door))continue;let N=new He(wh(ft,ft+1.5,m.a-m.half,m.a+m.half,.05,-.7,0),new ct({color:S.clone().multiplyScalar(.9)}));$n.add(N);let P=new He(cy(ft-.02,.05,m.a-m.half,m.a+m.half,.08),new ct({color:S.clone().multiplyScalar(2.6)}));$n.add(P);let F=new He(new Yt(m.half*ft*2.6,3.2).translate(0,1.2,0),Bi(Bn("beam",()=>os(8,64,I=>{let R=I.createLinearGradient(0,64,0,0);R.addColorStop(0,"rgba(255,255,255,.9)"),R.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=R,I.fillRect(0,0,8,64)})),S.clone(),.4));F.position.set(Math.cos(m.a)*(ft+.9),-.5,Math.sin(m.a)*(ft+.9)),F.rotation.y=Math.PI/2-m.a,F.userData.beam=1,$n.add(F)}n.rails.length&&!Js&&(Js=os(64,64,m=>{m.fillStyle="#0f3d47",m.fillRect(0,0,64,64),m.strokeStyle="#00f0ff",m.lineWidth=9,m.beginPath(),m.moveTo(16,8),m.lineTo(44,32),m.lineTo(16,56),m.stroke()}),Js.wrapS=Gi,Js.repeat.x=1);for(let m of n.rails){let S=m.filter((P,F)=>F%4===0||F===m.length-1).map(P=>({x:(P.x-rs)/en,z:(P.y-as)/en})),N=hy(S,.5,.1);Jo.add(new He(N,Bn("chev",()=>new Kt({map:Js,emissive:16777215,emissiveMap:Js,emissiveIntensity:.85,roughness:.4,side:Ht}))));for(let P of[-1,1]){let F=S.map((I,R)=>{let D=S[Math.max(0,R-1)],H=S[Math.min(S.length-1,R+1)],G=Math.hypot(H.x-D.x,H.z-D.z)||1,k=I.x-(H.z-D.z)/G*.5*P,se=I.z+(H.x-D.x)/G*.5*P;return new q(k,ss(Math.hypot(k,se))+.17,se)});ln(new Vn(new Pi(F),F.length*2,.085,6),zn(16576010,{roughness:.3}),Jo)}}n.goalOnly&&(js.visible=!1),js.visible=n.core>0,js.scale.set((n.core||.3)*ft,1,(n.core||.3)*ft)}var Tf=420,Ta,d0=[],p0=[],E2=new q;function _y(n){let e=0,t=Ta.geometry.attributes.position,i=Ta.geometry.attributes.color;for(let s of n.particles){if(e>=Tf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/en:0,s.z3=.9,s.vz3=h0(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-rs)/en,o=(s.y-as)/en,l=ss(Math.min(ft,Math.hypot(a,o)))+s.f3,h=Math.min(1,s.t*2.5)*1.9,f=Ar(s.color),p=s.streak?.055:.03,u=(s.vx||0)/en,d=(s.vy||0)/en,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*p-g,l+s.z3-s.vz3*p*.6-g,o-d*p),i.setXYZ(e*2,f.r*h,f.g*h,f.b*h),i.setXYZ(e*2+1,f.r*h*.2,f.g*h*.2,f.b*h*.2),e++}Ta.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,d0.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/en,h=(a.x-rs)/en,f=(a.y-as)/en;s.position.set(h,ss(Math.min(ft,Math.hypot(h,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/en:0),f),s.scale.set(l,1,l),s.material.color.copy(Ar(a.col)),s.material.opacity=o*.9}),p0.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-rs)/en,l=(a.y-as)/en;s.position.set(o,ss(Math.min(ft,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/en*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function vy(n){qt=new gh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),qt.toneMapping=gr,qt.toneMappingExposure=.98,qt.shadowMap.enabled=!0,qt.shadowMap.type=pr,dn=new Ci,Wn=new An(46,1,1,400),Wn.matrixAutoUpdate=!0,yi=new Ge,dn.add(yi),dn.fog=new no(2888816,60,170);{let s=new Ci,r=(o,l,h,f,p,u,d,g)=>{let y=new He(new Tn(o,l,h),new ct({color:new Ie(d).multiplyScalar(g)}));y.position.set(f,p,u),s.add(y)};s.background=new Ie(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,On,5),r(1,10,14,14,5,0,Kn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new xa(qt);dn.environment=a.fromScene(s,.03).texture,dn.environmentIntensity=.55,a.dispose()}{let s=[];for(let h=0;h<=60;h++){let f=h/60*ft;s.push([Math.max(f,1e-4),ss(f)])}let r=Mr(s,96),a=r.attributes.position,o=r.attributes.uv;for(let h=0;h<a.count;h++)o.setXY(h,.5+a.getX(h)/ft*.5,.5-a.getZ(h)/ft*.5);r.computeVertexNormals(),Ks=new Kt({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Ht,emissive:16777215,emissiveIntensity:.42}),i0(Ks,ft/6,ft,1,.8,1);let l=new He(r,Ks);l.receiveShadow=!0,yi.add(l),yi.add(iy=new He(new _n(Sr+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),Mi(Kn,2.2))),yi.add(new He(new _n(is,.026,6,96).rotateX(Math.PI/2).translate(0,-Ch+.13,0),Mi(On,1.5)))}$n=new Ge,Jo=new Ge,yi.add($n,Jo);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[ft+.35,-.12,0],[ft+1.2,-.62,.35],[ft-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,d)=>{let[g,y,x]=a[u],c=(d%14+u%2*.5)*As/14,M=g+x*r[(d+u*5)%14];return[Math.cos(c)*M,y-x*.25*r[(d*3+u)%14],Math.sin(c)*M]};for(let u=0;u<4;u++)for(let d=0;d<14;d++){let g=l(u,d),y=l(u,d+1),x=l(u+1,d),c=l(u+1,d+1);u%2?o.push(...g,...c,...x,...g,...y,...c):o.push(...g,...y,...x,...y,...c,...x)}let h=new At;h.setAttribute("position",new ot(o,3)),h.computeVertexNormals(),yi.add(new He(h,zn(2765398,{side:Ht,metalness:.5,roughness:.4,flatShading:!0})));let f=[],p=(u,d)=>new q(...l(u,d));for(let u=0;u<14;u+=2)f.push(new Vn(new xi(p(1,u),p(2,u+1)),1,.04,5));yi.add(new He(bt(f),Mi(Kn,1.5)))}js=new He(new Li(.955,1,72).rotateX(-Math.PI/2),Mi(16576010,1.6)),js.material.transparent=!0,js.position.y=-Ch+.06,yi.add(js);{Mf=Mi(On,1.2),Sf=Mi(Kn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[h,f,p]of s)for(let u=0;u<8;u++){let d=(u+.5)*As/8,g=Math.abs(d-Math.PI/2)<.8?1:0,y=Math.cos(d)<0?1:0;if(!(g!==r||y!==a)){let x=.1+.05*((u*3+(h|0))%3),c=f+.5*((u*5+(h|0))%3-1),M=(T,_)=>new q(Math.cos(T)*(h+_),c,Math.sin(T)*(h+_));o.push(new Vn(new xi(M(d-x,.9),M(d+x*.6,0)),1,p,5),new Vn(new xi(M(d+x*.6,0),M(d+x,1.1)),1,p,5))}}let l=new He(bt(o),a?Mf:Sf);yi.add(l),r&&u0.push(l)}}En={t:{value:0},k:{value:1},c:{value:new Se},tint:{value:new Ie(Kn)},far:{value:72},hz:{value:0},off:{value:new Se}},Er=new He(new xn(190,32,20),new nn({side:Pn,fog:!1,depthWrite:!1,uniforms:En,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    float soft(vec2 q, float n){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i + 9.); vec2 o = vec2(h1(i + 1.3), h1(i + 5.1)) * .4 - .2; float d = length(f - o); return step(.8, a) * smoothstep(.15, .02, d) * .055; } // far lights out of focus
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7) + soft(q + 2.1, 7.)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),Er.renderOrder=-2,dn.add(Er),tl=new He(new xs(72,64).rotateX(-Math.PI/2).translate(0,br,0),new nn({fog:!1,uniforms:En,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c, off; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = (w.xz + off) / vec2(6., 6.); float r = length(w.xz - c); vec2 f = fwidth(p) * (1.2 + 2.6 * smoothstep(18., 60., r)); float fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),dn.add(tl);{let r=new At,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new sn(a,3)),r.setAttribute("s",new sn(o,1)),Rh=new oa(r,new nn({transparent:!0,depthWrite:!1,blending:wn,uniforms:{...En,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${br.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),Rh.frustumCulled=!1,dn.add(Rh)}Ih=[0,1].map(s=>{let r=new Ge,a=os(512,288,()=>{}),o=new He(new Yt(7.6,4.28),new ct({map:a}));return ln(new Tn(8.2,4.9,.5).translate(0,0,-.32),zn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),yi.add(r),a.userData={G0:r},a}),Xn=new Zi(16773856,2.5),Xn.position.set(-7,17,7),Xn.castShadow=!0,Object.assign(Xn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Xn.shadow.bias=-6e-4,Xn.shadow.normalBias=.03,dn.add(Xn,Xn.target),$o=new Zn(On,95,30),Ko=new Zn(Kn,95,30),$o.position.set(-11,6,-3),Ko.position.set(11,6,-3),n0=new vs(11122431,3810656,.9),Ea=new Zn(16769162,0,16),dn.add($o,Ko,n0,Ea);{let s=new At;s.setAttribute("position",new sn(new Float32Array(Tf*6),3)),s.setAttribute("color",new sn(new Float32Array(Tf*6),3)),Ta=new ao(s,new aa({vertexColors:!0,transparent:!0,blending:wn,depthWrite:!1})),Ta.frustumCulled=!1,dn.add(Ta)}let e=new Li(.88,1,56).rotateX(-Math.PI/2);d0=Array.from({length:8},()=>{let s=new He(e,Bi(null,16777215));return s.visible=!1,dn.add(s),s});let t=os(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*As,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=h0(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Yt(2,2).rotateX(-Math.PI/2);p0=Array.from({length:24},()=>{let s=new He(i,new ct({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,dn.add(s),s}),Tr=t0({bowl:ss,gridFloor:i0,scene:dn,U:en,paint:zn,steel:bf,neon:Mi,inkMat:wr,inkOf:Aa,cvTex:os,add:Bi,glowTex:Ra,colOf:Ar,once:Bn,cel:Cs,CYAN:On,PINK:Kn}),pi=null}function yy(n,e,t){Si=n,Zo=e;let i=Math.min(t,[1,1.5,2][Rs]);qt.setPixelRatio(i),qt.setSize(n,e,!1),Wn.aspect=n/e,pi&&(pi.renderTarget1.dispose(),pi.renderTarget2.dispose(),pi.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][Rs];Xn.shadow.mapSize.x!==s&&(Xn.shadow.mapSize.set(s,s),Xn.shadow.map&&(Xn.shadow.map.dispose(),Xn.shadow.map=null)),pi=new Sa(qt,new bn(4,4,{type:Cn,samples:[0,2,4][Rs]})),pi.addPass(new yr(dn,Wn)),_f=new Ws(new Se(n,e),.3,.35,1.05),pi.addPass(_f),pi.addPass(wf()),$s=new Ma({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new Se(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),pi.addPass($s),pi.setPixelRatio(i),pi.setSize(n,e),_f.setSize(n*i/2,e*i/2),$s.uniforms.asp.value=e/n}var m0=n=>[Math.sin(n*.71)*.5+Math.sin(n*1.37+1.3)*.3+Math.sin(n*2.9+.4)*.09,Math.sin(n*.83+2.1)*.5+Math.sin(n*1.61+.2)*.28+Math.sin(n*3.3)*.08,Math.sin(n*.47+.7)*.6+Math.sin(n*1.1)*.25],jo=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function g0(){let n=new Ge,e=[[66,5.5,0,2823284],[58,3.4,1.9,1575500]],t=5,i=()=>(t=t*16807%2147483647)/2147483647;n.userData.rid=e.map(([p,u,d,g],y)=>{let c=[],M=[],T=[];for(let E=0;E<=180;E++){let m=E/180*As,S=u*(.35+.65*Math.abs(Math.sin(m*9+d)*.55+Math.sin(m*23+d*3)*.3+Math.sin(m*47+d)*.15));c.push(Math.cos(m)*p,0,Math.sin(m)*p,Math.cos(m)*p,S,Math.sin(m)*p),M.push(0,1),E<180&&T.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2)}let _=new At;_.setAttribute("position",new ot(c,3)),_.setAttribute("e",new ot(M,1)),_.setIndex(T);let b=new He(_,new nn({transparent:!0,depthWrite:!1,side:Ht,uniforms:{c:{value:new Ie(g)}},vertexShader:"attribute float e; varying float v; void main(){ v = e; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 c; varying float v; void main(){ gl_FragColor = vec4(mix(vec3(.62,.2,.72), c, smoothstep(0., .5, v)) + vec3(.55,.2,.6) * smoothstep(.7, 1., v) * .35, smoothstep(1., ${y?".86":".7"}, v) * ${y?".95":".8"}); }`}));return b.position.y=br,b.renderOrder=-1,n.add(b),b});let s=[],r=[];for(let p=0;p<26;p++){let u=p/26*As+i()*.2,d=27+i()*25,g=1.4+i()*4.2,y=.6+i()*.9,x=Math.round(Math.cos(u)*d/6)*6+3,c=Math.round(Math.sin(u)*d/6)*6+3;if(Math.hypot(x,c)<24)continue;let M=new Vt(y*.55,y,g,6).translate(x,br+g/2,c),T=new _n(y*.62,.05+d*.0012,4,6).rotateX(Math.PI/2).translate(x,br+g,c);s.push(M),r.push(T)}n.add(new He(bt(s.map(p=>p.toNonIndexed())),new ct({color:1707090})),new He(bt(r),Mi(16743128,.95)));let a=16,o=new At,l=new Float32Array(a*3),h=new Float32Array(a);for(let p=0;p<a;p++)l[p*3]=i(),l[p*3+1]=i(),l[p*3+2]=i(),h[p]=i();o.setAttribute("position",new sn(l,3)),o.setAttribute("s",new sn(h,1));let f=n.userData.bk=new oa(o,new nn({transparent:!0,depthWrite:!1,depthTest:!1,blending:wn,uniforms:{t:En.t,sh:{value:new Se},px:{value:60}},vertexShader:"attribute float s; uniform float t, px; uniform vec2 sh; varying float o; varying vec3 c; void main(){ vec2 q = fract(position.xy + vec2(.004, .011) * t * (.5 + s) + sh * (.4 + s)) * 2.4 - 1.2; gl_Position = vec4(q, 0., 1.); gl_PointSize = px * (.45 + .9 * s); float e = max(abs(q.x), abs(q.y)); o = (.028 + .04 * position.z) * smoothstep(.15, .8, e) * (.7 + .3 * sin(t * .7 + s * 40.)); c = mix(vec3(.35,.7,1.), vec3(1.,.4,.8), step(.5, position.z)); }",fragmentShader:"varying float o; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * o * (smoothstep(1., .82, d) + .6 * smoothstep(1., .9, d) * smoothstep(.74, .9, d)), 1.); }"}));return f.frustumCulled=!1,f.renderOrder=9,n.add(f),n}function x0(n,e,t,i,s,r){n.position.set(e+i[0]*s*.5,i[1]*s*.16,t),n.userData.rid.forEach((a,o)=>{a.position.x=-i[0]*s*(.5+.5*o)}),n.userData.bk.material.uniforms.sh.value.set(i[0]*.02*s,i[1]*.02*s),n.userData.bk.material.uniforms.px.value=r}var Ah=null,yf="";function My(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==yf&&(yf=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){yf="";return}let s=Ih[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),Ih[i].needsUpdate=!0}))}function Sy(n){if(wa)return;rs=n.CX,as=n.CY,(n.vw!==Si||n.vh!==Zo)&&yy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/en,s=n.zs*en*i,r=(n.camx-rs)/en,a=(n.camy-as)/en,o=n.yaw||0;Wn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Wn.up.set(0,1,0),Wn.lookAt(r,0,a),Wn.fov=2*Math.atan(Zo/2/s)*180/Math.PI,Wn.near=Math.max(i*.25,i-33),Wn.far=i+260,Wn.updateProjectionMatrix();{let u=Wn.projectionMatrix.elements;u[8]=-(n.cx-Si/2)/(Si/2),u[9]=(n.cy-Zo/2)/(Zo/2),Wn.projectionMatrixInverse.copy(Wn.projectionMatrix).invert()}ly(n),_y(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Mf.color.set(On).multiplyScalar(u),Sf.color.set(Kn).multiplyScalar(u)}let l=n.tr&&n.tr.road,h=l&&a>62;yi.visible=!h,h||My(n.board),Ih.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,d=l?Math.round((a-4)*4)/4:0,g=l?17:12;Er.position.copy(Wn.position),En.hz.value=-Math.sin(Math.atan2(Wn.position.y-br,72+t*i)),tl.position.set(r,0,a);{Ah||(Ah=g0(),dn.add(Ah));let x=jo?[0,0,0]:m0(n.time),c=l?.6:1;x0(Ah,r,a,x,c,Si*.17*Math.min(n.dpr,[1,1.5,2][Rs])),En.off.value.set(x[0]*.55*c,x[1]*.45*c),Er.rotation.set(x[1]*.004,x[0]*.007,0)}Xn.position.set(u-7,17,d+7),Xn.target.position.set(u,0,d),Xn.target.updateMatrixWorld();let y=Xn.shadow.camera;y.right!==g&&(y.left=y.bottom=-g,y.right=y.top=g,y.updateProjectionMatrix()),En.c.value.set(r,a),En.t.value=n.time%1e3,En.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),En.tint.value.set(Zs[1]),Rh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][Rs]),$o.position.set(-11,6,d-3),Ko.position.set(11,6,d-3)}if(Tr.frame(n),ns&&n.gate){let u=n.gate;ns.userData.y=el(ns.userData.y||0,u.open?-2.3:0,.18),ns.position.y=ns.userData.y,ns.children.forEach((d,g)=>{d.material.emissive&&(d.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),d.position.y=Math.sin(g*7+1)*(1-u.f)*.18,d.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}dn.fog.near=i+8,dn.fog.far=i+120,Js&&(Js.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of $n.children)u.userData.beam&&(u.material.opacity=.28+.25*f);js.material.color.copy(Ar(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(Ea.position.set((n.hit.x-rs)/en,2.6,(n.hit.y-as)/en),Ea.intensity=Math.max(Ea.intensity,75*n.hit.k)):Ea.intensity*=Math.exp(-14*n.dt);let p=$s.uniforms.dim;p.value=el(p.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&$s.uniforms.foc.value.set(n.focus.x,1-n.focus.y),$s.uniforms.inv.value=n.inv?1:0,$s.uniforms.sh.value=n.rgb*.012,$s.enabled=n.inv||n.rgb>0||p.value>.01,pi.render(n.dt)}function wf(){let n=new yh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function _0(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w",n.plain.visible=e==="c";let t=e==="a"?1.7:1.08;n.root.scale.setScalar(t)}var vn=null;function by(n,e){if(wa||!n.length)return!1;let t=n.length;if(!vn){let s=new Ci;s.environment=dn.environment,s.environmentIntensity=.7;let r=new Zi(16773856,2.4),a=new Zn(On,30,20),o=new Zn(Kn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new vs(12635391,4862064,1));let l=new An(24,1,1,60);vn={sc:s,cam:l,m:new Map,w:0,h:0}}(Si!==-3||vn.w!==t*e||vn.h!==e)&&(Si=-3,vn.w=t*e,vn.h=e,qt.setPixelRatio(1),qt.setSize(vn.w,vn.h,!1));for(let s of vn.m.values())s.root.visible=!1;qt.setRenderTarget(null),qt.setClearColor(0,0),qt.setScissorTest(!1),qt.setViewport(0,0,vn.w,vn.h),qt.clear(),qt.setScissorTest(!0);let i=qt.autoClear;return qt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=vn.m.get(a);if(!o){if(vn.m.size>9){let[l,h]=vn.m.entries().next().value;vn.sc.remove(h.root,h.trail),h.f.dispose(),h.trail.geometry.dispose(),vn.m.delete(l)}o=nl(s.top,vn.sc),vn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,_0(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,vn.cam.position.set(0,10.6,9.4),vn.cam.lookAt(0,.85,0),qt.setViewport(r*e,0,e,e),qt.setScissor(r*e,0,e,e),qt.clearDepth(),qt.render(vn.sc,vn.cam),o.root.visible=!1}),qt.autoClear=i,qt.setScissorTest(!1),qt.setClearColor(0,1),qt.setViewport(0,0,vn.w,vn.h),!0}function v0(n){let e=Mr([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);ln(e,zn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,On],[2.9,-.27,Kn],[3.18,-.66,On]])n.add(new He(new _n(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),Mi(s,2.2)))}var Gt=null;function Ey(n){if(wa)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Gt){let p=new Ci;p.environment=dn.environment,p.environmentIntensity=.6,p.background=new Ie(263694),Gt={sc:p,cam:new An(30,1,.5,60),key:"",w:0,h:0};let u=new Zi(16773856,2.1),d=new Zn(On,38,20),g=new Zn(Kn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,d.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),p.add(u,d,g,new vs(11122431,3810656,.8)),v0(p);let y=new He(new Yt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Bi(Ra(),4865279,.5));p.add(y)}let s=n.top,r=s.key+(n.mode||"");if(Gt.key!==r){Gt.t&&(Gt.sc.remove(Gt.t.root,Gt.t.trail),Gt.t.f.dispose(),Gt.t.trail.geometry.dispose());let p=Gt.t=nl(s,Gt.sc);Gt.key=r,p.pool.visible=p.blur.visible=p.trail.visible=p.shield.visible=!1,_0(p,n.mode)}let a=Gt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Gt.w!==t||Gt.h!==i||Gt.pr!==e||Si!==-1){Gt.w=t,Gt.h=i,Gt.pr=e,Si=-1,qt.setPixelRatio(e),qt.setSize(t,i,!1),Gt.comp&&(Gt.comp.renderTarget1.dispose(),Gt.comp.renderTarget2.dispose(),Gt.comp.passes.forEach(u=>u.dispose&&u.dispose())),Gt.comp=new Sa(qt,new bn(4,4,{type:Cn,samples:4})),Gt.comp.addPass(new yr(Gt.sc,Gt.cam));let p=new Ws(new Se(t,i),.3,.35,1.05);Gt.comp.addPass(p),Gt.comp.addPass(wf()),Gt.comp.setPixelRatio(e),Gt.comp.setSize(t,i),p.setSize(t*e/2,i*e/2),Gt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Qs(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,h=l*(t<i?Math.max(1,i/t*.82):1),f=.55;return Gt.cam.position.set(0,f+o*h,Math.sqrt(1-o*o)*h),Gt.cam.lookAt(0,f,0),Gt.cam.updateProjectionMatrix(),Gt.comp.render(.016),!0}function Ty(){let n=new Ge,e=4.5,t=3.1,i=(M,T,_)=>{let b=new un;return[[-M+_,-T],[M-_,-T],[M,-T+_],[M,T-_],[M-_,T],[-M+_,T],[-M,T-_],[-M,-T+_]].forEach(([E,m],S)=>b[S?"lineTo":"moveTo"](E,m)),b.closePath(),b},s=(M,T,_,b,E,m)=>new gn(i(M/2-m,T/2-m,_),{depth:b-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,E+m,0),r=(M,T,_,b,E,m)=>new Tn(M,T,_).translate(b,E,m),a=zn(8884902,{metalness:.35,roughness:.5}),o=zn(2304828,{metalness:.7,roughness:.4}),l=zn(9675965,{metalness:.75,roughness:.3}),h=Bn("hzC",()=>{let M=os(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let _=-1;_<3;_++)T.beginPath(),T.moveTo(_*32,64),T.lineTo(_*32+16,64),T.lineTo(_*32+80,0),T.lineTo(_*32+64,0),T.fill()});return M.wrapS=M.wrapT=Gi,Cs(new Kt({map:M,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:M,emissiveIntensity:.12}))}),f=new ct({color:On}),p=1.95;ln(s(e,t,.42,p,0,.09),a,n),n.add(new He(s(e+.02,t+.02,.42,.13,p-.03,.02),f));for(let M of[-1,1])ln(r(.62,1.35,.1,M*1.62,.95,t/2),h,n),ln(r(.1,1.3,1.5,M*e/2,.95,0),o,n),ln(new _n(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(M*(e/2+.1),1.15,0),l,n);ln(r(2.2,.5,.1,0,.42,t/2),o,n),ln(new Vt(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new He(new Yt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,p+.11,0),f);n.add(u);let d=new Ge;d.position.set(0,p+.1,-t/2+.1),n.add(d);let g=new Ge;g.position.z=t/2-.1,d.add(g),ln(s(e,t,.42,.86,0,.2),a,g),ln(r(e-.9,.1,t-1,0,.87,0),o,g);for(let M of[-1,1])ln(r(.5,.1,t-1.1,M*1.72,.94,0),h,g);g.add(new He(bt([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let y=[-.95,0,.95].map(M=>{ln(r(.4,.42,.2,M,p-.35,t/2+.05),l,n);let T=new Ge;T.position.set(M,p-.25,t/2+.2),ln(r(.32,.92,.14,0,.4,0),l,T),ln(new Vt(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),ln(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let _=new He(new Yt(1.7,1.7),Bi(Ra(),On,0));return _.position.set(M,p+.05,t/2+.36),n.add(_),{g:T,f:_,k:0}}),x=new He(new Vt(4.6,1.5,9,24,1,!0).translate(0,p+4.5,0),Bi(Bn("beam",()=>os(8,64,M=>{let T=M.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=T,M.fillRect(0,0,8,64)})),On,0));n.add(x);let c=new Zn(On,0,14);return c.position.set(0,p+1.2,.3),n.add(c),{C:n,lid:d,cl:y,seam:f,beam:x,lp:c,col:new Ie(On),a:0}}var ge=null;function wy(n){if(wa)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][Rs]);if(!ge){let u=new Ci;u.environment=dn.environment,u.environmentIntensity=.6,ge={sc:u,cam:new An(30,1,1,400),key:"",w:0,h:0},ge.sky=new He(Er.geometry,Er.material),ge.sky.renderOrder=-2,ge.gr=new He(tl.geometry,tl.material),u.add(ge.sky,ge.gr);let d=new Zi(16773856,2.2),g=new Zn(On,45,22),y=new Zn(Kn,45,22);d.position.set(-4,8,7),d.castShadow=!0,d.shadow.mapSize.set(1024,1024),Object.assign(d.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),d.shadow.bias=-6e-4,d.shadow.normalBias=.02,g.position.set(-5,2.6,1),y.position.set(5,2.6,1),ge.la=g,ge.lb=y,u.add(d,g,y,new vs(11122431,3810656,.8)),ge.pod=new Ge,u.add(ge.pod),v0(ge.pod),ge.cr=Ty(),ge.pod.add(ge.cr.C),ge.ring=new He(new _n(1,.03,6,72).rotateX(Math.PI/2),Bi(null,16777215,0)),ge.ring.position.y=.06,u.add(ge.ring);let x=new Yt(5.7,5.7,24,1),c=x.attributes.position;for(let _=0;_<c.count;_++)c.setZ(_,c.getX(_)**2*.075);ge.hm=new nn({transparent:!0,depthWrite:!1,side:Ht,uniforms:{map:{value:null},t:En.t,red:{value:0},card:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red, card; varying vec2 u;
      void main(){ if (card > .5) { vec4 k = texture2D(map, u); if (k.a < .01) discard; vec3 c = pow(k.rgb, vec3(2.2)); gl_FragColor = vec4(c * (1. + .5 * smoothstep(.55, 1., max(c.r, max(c.g, c.b)))), k.a); return; } vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),ge.holo=new He(x,ge.hm),ge.holo.position.set(0,3.95,-1.9),u.add(ge.holo);let M=ge.gw=new He(new Yt(11,11),Bi(Ra(),8011007,.5));M.position.set(0,3.9,-2.6),M.renderOrder=-1,u.add(M);let T=new At;T.setAttribute("position",new ot([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new ot([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),ge.beam=new He(T,new ct({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Ht,blending:wn})),u.add(ge.beam)}{let u=n.duel,d=u?u.a.key+"|"+u.b.key:"";if(ge.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&ge.dk!==d){for(let g of ge.d||[])ge.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();ge.d=[u.a,u.b].map(g=>{let y=nl(g,ge.sc);return y.trail.visible=y.shield.visible=!1,y}),ge.dk=d}ge.d&&ge.d.forEach((g,y)=>{if(g.root.visible=!!u,!u)return;let x=y?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let c=u.t%1.6/1.6,M=E=>1-(1-E)**3,T=c<.55?(1-M(c/.55))*3.1:c<.7?0:M((c-.7)/.3)*1.5,_=y?1:-1,b=c>.53&&c<.8?1-(c-.53)/.27:0;g.root.position.set(_*(2.05+T),.12+(b?Math.sin((1-b)*Math.PI)*.35:0),y?-.25:.25),g.root.rotation.y=-_*u.t*14,g.tilt.rotation.z=-_*.1-_*b*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,y&&(ge.hitK=b)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(ge.cr.C.visible=!!r,s&&ge.key!==s.key){ge.t&&(ge.sc.remove(ge.t.root,ge.t.trail),ge.t.f.dispose(),ge.t.trail.geometry.dispose());let u=ge.t=nl(s,ge.sc);ge.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=ge.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),ge.hm.uniforms.card.value=n.card?1:0,ge.holo.scale.setScalar(n.card?1.16:1),n.card)ge.ct||(ge.ct=new ms(n.card),ge.ct.generateMipmaps=!1,ge.ct.minFilter=kn),ge.ct.needsUpdate=!0,ge.hm.uniforms.map.value!==ge.ct&&(ge.hm.uniforms.map.value&&ge.hm.uniforms.map.value.dispose(),ge.hm.uniforms.map.value=ge.ct),ge.src=n.card;else if(n.face&&ge.src!==n.face&&n.face.complete&&n.face.naturalWidth){ge.src=n.face,ge.hm.uniforms.map.value&&ge.hm.uniforms.map.value!==ge.ct&&ge.hm.uniforms.map.value.dispose();let u=new Rn(n.face);u.colorSpace=mn,u.anisotropy=4,u.needsUpdate=!0,ge.hm.uniforms.map.value=u}ge.holo.visible=ge.gw.visible=ge.beam.visible=!!n.face&&!!ge.src;{let u=n.red?1:0;ge.hm.uniforms.red.value=u,ge.la.color.set(u?16722517:On),ge.lb.color.set(u?16722517:Kn),ge.la.intensity=ge.lb.intensity=r?16:45}if(ge.w!==e||ge.h!==t||ge.pr!==i||Si!==-2){if(ge.w=e,ge.h=t,ge.pr=i,Si=-2,qt.setPixelRatio(i),qt.setSize(e,t,!1),ge.comp&&(ge.comp.renderTarget1.dispose(),ge.comp.renderTarget2.dispose(),ge.comp.passes.forEach(d=>d.dispose&&d.dispose())),ge.comp=new Sa(qt,new bn(4,4,{type:Cn,samples:[0,2,4][Rs]})),ge.comp.addPass(new yr(ge.sc,ge.cam)),!ge.lg){let d=new Ci,g=$p({cel:Cs,inkOf:Aa,inkMat:wr,neon:Mi,glowTex:Ra,add:Bi}),y=new Zi(16774884,2.3),x=new Zn(10479871,900,90),c=new Zn(16735432,500,90);d.environment=dn.environment,d.environmentIntensity=.55,y.position.set(-14,26,40),x.position.set(-30,8,16),c.position.set(30,-12,14),d.add(g.root,y,x,c,new vs(16777215,6961792,.9)),ge.lg={sc:d,L:g,a:x,W:Yp({cel:Cs,inkOf:Aa,inkMat:wr}),cam:new An(26,1,1,400)}}ge.lp=new yr(ge.lg.sc,ge.lg.cam),ge.lp.clear=!1,ge.lp.clearDepth=!0,ge.comp.addPass(ge.lp);let u=new Ws(new Se(e,t),.3,.35,1.05);ge.comp.addPass(u),ge.comp.addPass(wf()),ge.comp.setPixelRatio(i),ge.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),ge.cam.aspect=e/t}let l=17,h=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),p=ge.cam;H1=jo?[0,0,0]:m0(n.time),p.position.set(n.px*2.6+H1[0]*.55,h+l*.22+n.py*1.4+H1[1]*.34,l*.975+H1[2]*.25),p.up.set(H1[2]*.006,1,0),p.lookAt(H1[1]*.03,h+H1[0]*.03,0),p.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,p.updateProjectionMatrix();{let u=p.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),p.projectionMatrixInverse.copy(p.projectionMatrix).invert()}if(ge.sky.position.copy(p.position),ge.gr.position.set(0,0,0),ge.sky.rotation.set(0,0,0),En.off.value.set(0,0),ge.deep||(ge.deep=g0(),ge.sc.add(ge.deep)),x0(ge.deep,0,0,H1,.7,e*.17*i),En.c.value.set(0,0),En.t.value=n.time%1e3,En.k.value=1+.8*(1-n.in),En.tint.value.set(n.red?16722517:Kn),En.hz.value=-Math.sin(Math.atan2(p.position.y-br,72+l)),ge.pod.position.y=0,ge.ring.material.opacity=0,ge.ring.position.y=.06,n.duel&&ge.hitK>0&&(ge.ring.position.y=1.2,ge.ring.scale.setScalar(.4+(1-ge.hitK)*6),ge.ring.material.color.set(16774048),ge.ring.material.opacity=ge.hitK,En.k.value+=ge.hitK*.9),s){let u=n.fall?1:0,d=n.drop==null?1:Qs(n.drop/.42,0,1),g=(1-d*d)*9,y=n.drop==null?1:Qs((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,y>0&&y<1&&(ge.ring.scale.setScalar(1.5+y*5),ge.ring.material.color.set(n.red?16722517:16761072),ge.ring.material.opacity=(1-y)*.9)}if(r){let u=ge.cr,d=1-Math.exp(-14*n.dt),g=Ar("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,c)=>{let M=c<r.open?1:0;x.k=M?x.k+(M-x.k)*d:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+c))*(1-u.a)});let y=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+y),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),ge.pod.position.y=-r.sink,ge.pod.visible=r.sink<13,En.tint.value.copy(u.col),En.k.value=1+u.a*.7+r.open*.08}else ge.pod.visible=!0;ge.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),ge.beam.material.opacity=.5+.1*Math.sin(n.time*7);{let u=n.logo||n.word;if(ge.lp.enabled=!!u,u){let{L:d,W:g,cam:y,a:x}=ge.lg,c=96,M=n.word?g.get(n.word.key):null;d.root.visible=!M,ge.wd!==M&&(ge.wd&&ge.lg.sc.remove(ge.wd.root),M&&ge.lg.sc.add(M.root),ge.wd=M);let T=M?Math.min(u.w/M.w,u.h/M.h):Math.min(u.w/46,u.h/31);M?g.step(M,u.t,jo):d.step(u.t,jo,n.px,n.py),x.position.x=Math.sin(n.time*.9)*34,y.position.set(0,M?3:5,c),y.lookAt(0,0,0),y.aspect=e/t,y.fov=2*Math.atan(t/2/(T*c))*180/Math.PI,y.updateProjectionMatrix();let _=y.projectionMatrix.elements;_[8]=-(u.x+u.w/2-e/2)/(e/2),_[9]=(u.y+u.h/2-t/2)/(t/2),y.projectionMatrixInverse.copy(y.projectionMatrix).invert()}}return ge.comp.render(.016),!0}window.SPIN3D={init(n,e){try{vy(n)}catch(t){return console.warn("3D off:",t.message),wa=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),wa=!0,e()}),!0},arena(n){rs=n.CX,as=n.CY,xy(n)},view:Ey,stage:wy,minis:by,toon(n){f0.value=n},calm(n){jo=n},track(n){Tr.set(n)},frame:Sy,quality(n){n!==Rs&&(Rs=n,Si=0)},warm(n){for(let e of n)Qo("ring",e.w),Qo("crown",e.c)},part:Qo,dbg:()=>({trk:Tr,THREE:{Scene:Ci,PerspectiveCamera:An,DirectionalLight:Zi},scene:dn,cam:Wn,renderer:qt,tops:ts,bowl:ss,U:en})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
