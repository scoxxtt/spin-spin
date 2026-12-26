(()=>{var Ld=0,Pu=1,Dd=2;var Tr=1,Nd=2,wa=3,Zs=0,Dn=1,Wt=2,Is=0,Aa=1,Sn=2,Iu=3,Lu=4,Ud=5;var wr=100,Fd=101,Bd=102,Od=103,Hd=104,zd=200,kd=201,Gd=202,Vd=203,Du=204,Nu=205,Wd=206,Xd=207,qd=208,Yd=209,Zd=210,Jd=211,$d=212,Kd=213,Qd=214,tc=0,nc=1,ic=2,ca=3,sc=4,rc=5,ac=6,oc=7,Uu=0,jd=1,ep=2,rs=0,No=1,Uo=2,Fo=3,Bo=4,Oo=5,Ho=6,Ar=7;var Fu=300,Ls=301,Js=302,zo=303,ko=304,ji=1e3,Ki=1001,lc=1002,wn=1003,Uc=1004;var Bu=1005;var qn=1006,tp=1007;var Rr=1008;var ui=1009,Ou=1010,Hu=1011,Ra=1012,Fc=1013,Wi=1014,li=1015,Cn=1016,Bc=1017,Oc=1018,Cr=1020,zu=35902,ku=35899,Gu=1021,Vu=1022,Xi=1023,es=1026,as=1027,Hc=1028,zc=1029,$s=1030,kc=1031;var Gc=1033,Go=33776,Vo=33777,Wo=33778,Xo=33779,Vc=35840,Wc=35841,Xc=35842,qc=35843,Yc=36196,Zc=37492,Jc=37496,$c=37488,Kc=37489,qo=37490,Qc=37491,jc=37808,eh=37809,th=37810,nh=37811,ih=37812,sh=37813,rh=37814,ah=37815,oh=37816,lh=37817,ch=37818,hh=37819,uh=37820,fh=37821,dh=36492,ph=36494,mh=36495,gh=36283,xh=36284,Yo=36285,_h=36286;var oo=2300,cc=2301,jl=2302,_u=2303,vu=2400,yu=2401,Mu=2402;var np=3200;var vh=0,ip=1,Ds="",vn="srgb",lo="srgb-linear",co="linear",jt="srgb";var ec=7680;var sp=519,rp=512,ap=513,op=514,Wu=515,lp=516,cp=517,Xu=518,qu=519,Yu=35044,yh=35048;var Zu="300 es",bi=2e3,ha=2001;function N0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var U0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(U0.Float16Array=Float16Array);function F0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ho(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hp(){let n=ho("canvas");return n.style.display="block",n}var Gf={},ua=null;function uo(...n){let e="THREE."+n.shift();ua?ua("log",e,...n):console.log(e,...n)}function up(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function gt(...n){n=up(n);let e="THREE."+n.shift();if(ua)ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=up(n);let e="THREE."+n.shift();if(ua)ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Qi(...n){let e=n.join(" ");e in Gf||(Gf[e]=!0,gt(...n))}function fp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var dp={[tc]:tc,[ic]:ac,[sc]:sc,[ca]:rc,[nc]:nc,[ac]:ic,[oc]:oc,[rc]:ca},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vf=1234567,io=Math.PI/180,fa=180/Math.PI;function Ns(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Nt(n,e,t){return Math.max(e,Math.min(t,n))}function Ju(n,e){return(n%e+e)%e}function B0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function O0(n,e,t){return n!==e?(t-n)/(e-n):0}function so(n,e,t){return(1-t)*n+t*e}function H0(n,e,t,i){return so(n,e,1-Math.exp(-t*i))}function z0(n,e=1){return e-Math.abs(Ju(n,e*2)-e)}function k0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function G0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function V0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function W0(n,e){return n+Math.random()*(e-n)}function X0(n){return n*(.5-Math.random())}function q0(n){n!==void 0&&(Vf=n);let e=Vf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Y0(n){return n*io}function Z0(n){return n*fa}function J0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Zo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function K0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),h=r((e+i)/2),d=a((e+i)/2),f=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*d,l*f,l*u,o*h);break;case"YZY":n.set(l*u,o*d,l*f,o*h);break;case"ZXZ":n.set(l*f,l*u,o*d,o*h);break;case"XZX":n.set(o*d,l*g,l*p,o*h);break;case"YXY":n.set(l*p,o*d,l*g,o*h);break;case"ZYZ":n.set(l*g,l*p,o*d,o*h);break;default:gt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $u(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ku(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Mh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var qi={DEG2RAD:io,RAD2DEG:fa,generateUUID:Ns,clamp:Nt,euclideanModulo:Ju,mapLinear:B0,inverseLerp:O0,lerp:so,damp:H0,pingpong:z0,smoothstep:k0,smootherstep:G0,randInt:V0,randFloat:W0,randFloatSpread:X0,seededRandom:q0,degToRad:Y0,radToDeg:Z0,isPowerOfTwo:J0,ceilPowerOfTwo:$0,floorPowerOfTwo:Zo,setQuaternionFromProperEuler:K0,normalize:Ku,denormalize:$u},we=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],h=i[s+1],d=i[s+2],f=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(f!==_||l!==u||h!==p||d!==g){let x=l*u+h*p+d*g+f*_;x<0&&(u=-u,p=-p,g=-g,_=-_,x=-x);let c=1-o;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);c=Math.sin(c*M)/T,o=Math.sin(o*M)/T,l=l*c+u*o,h=h*c+p*o,d=d*c+g*o,f=f*c+_*o}else{l=l*c+u*o,h=h*c+p*o,d=d*c+g*o,f=f*c+_*o;let M=1/Math.sqrt(l*l+h*h+d*d+f*f);l*=M,h*=M,d*=M,f*=M}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],d=i[s+3],f=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+d*f+l*p-h*u,e[t+1]=l*g+d*u+h*f-o*p,e[t+2]=h*g+d*p+o*u-l*f,e[t+3]=d*g-o*f-l*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),d=o(s/2),f=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*d*f+h*p*g,this._y=h*p*f-u*d*g,this._z=h*d*g+u*p*f,this._w=h*d*f-u*p*g;break;case"YXZ":this._x=u*d*f+h*p*g,this._y=h*p*f-u*d*g,this._z=h*d*g-u*p*f,this._w=h*d*f+u*p*g;break;case"ZXY":this._x=u*d*f-h*p*g,this._y=h*p*f+u*d*g,this._z=h*d*g+u*p*f,this._w=h*d*f-u*p*g;break;case"ZYX":this._x=u*d*f-h*p*g,this._y=h*p*f+u*d*g,this._z=h*d*g-u*p*f,this._w=h*d*f+u*p*g;break;case"YZX":this._x=u*d*f+h*p*g,this._y=h*p*f+u*d*g,this._z=h*d*g-u*p*f,this._w=h*d*f-u*p*g;break;case"XZY":this._x=u*d*f-h*p*g,this._y=h*p*f-u*d*g,this._z=h*d*g+u*p*f,this._w=h*d*f+u*p*g;break;default:gt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],h=t[2],d=t[6],f=t[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(d-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,h=t._z,d=t._w;return this._x=i*d+a*o+s*h-r*l,this._y=s*d+a*l+r*o-i*h,this._z=r*d+a*h+i*l-s*o,this._w=a*d-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let h=Math.acos(o),d=Math.sin(h);l=Math.sin(l*h)/d,t=Math.sin(t*h)/d,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Wf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Wf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*s-o*i),d=2*(o*t-r*s),f=2*(r*i-a*t);return this.x=t+l*h+a*f-o*d,this.y=i+l*d+o*h-r*f,this.z=s+l*f+r*d-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Xh.copy(this).projectOnVector(e),this.sub(Xh)}reflect(e){return this.sub(Xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xh=new J,Wf=new Wn,Tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h)}set(e,t,i,s,r,a,o,l,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=i,d[7]=a,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],d=i[4],f=i[7],u=i[2],p=i[5],g=i[8],_=s[0],x=s[3],c=s[6],M=s[1],T=s[4],v=s[7],S=s[2],E=s[5],m=s[8];return r[0]=a*_+o*M+l*S,r[3]=a*x+o*T+l*E,r[6]=a*c+o*v+l*m,r[1]=h*_+d*M+f*S,r[4]=h*x+d*T+f*E,r[7]=h*c+d*v+f*m,r[2]=u*_+p*M+g*S,r[5]=u*x+p*T+g*E,r[8]=u*c+p*v+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8];return t*a*d-t*o*h-i*r*d+i*o*l+s*r*h-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8],f=d*a-o*h,u=o*l-d*r,p=h*r-a*l,g=t*f+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=f*_,e[1]=(s*h-d*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(d*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-h*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-s*h,s*l,-s*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qh.makeScale(e,t)),this}rotate(e){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qh.makeRotation(-e)),this}translate(e,t){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},qh=new Tt,Xf=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qf=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Q0(){let n={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===jt&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===jt&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ds?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[lo]:{primaries:e,whitePoint:i,transfer:co,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vn},outputColorSpaceConfig:{drawingBufferColorSpace:vn}},[vn]:{primaries:e,whitePoint:i,transfer:jt,toXYZ:Xf,fromXYZ:qf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vn}}}),n}var Gt=Q0();function ws(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function la(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wr,hc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=ho("canvas")),Wr.width=e.width,Wr.height=e.height;let s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ws(t[i]/255)*255):t[i]=ws(t[i]);return{data:t,width:e.width,height:e.height}}else return gt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},j0=0,da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ns(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yh(s[a].image)):r.push(Yh(s[a]))}else r=Yh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Yh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(gt("Texture: Unable to serialize Texture."),{})}var em=0,Zh=new J,Pn=class n extends ts{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ki,s=Ki,r=qn,a=Rr,o=Xi,l=ui,h=n.DEFAULT_ANISOTROPY,d=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Ns(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){gt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case Ki:e.x=e.x<0?0:1;break;case lc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case Ki:e.y=e.y<0?0:1;break;case lc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Fu;Pn.DEFAULT_ANISOTROPY=1;var cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Nt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,h=l[0],d=l[4],f=l[8],u=l[1],p=l[5],g=l[9],_=l[2],x=l[6],c=l[10];if(Math.abs(d-u)<.01&&Math.abs(f-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(d+u)<.1&&Math.abs(f+_)<.1&&Math.abs(g+x)<.1&&Math.abs(h+p+c-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(h+1)/2,v=(p+1)/2,S=(c+1)/2,E=(d+u)/4,m=(f+_)/4,b=(g+x)/4;return T>v&&T>S?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=m/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=b/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=m/r,s=b/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(f-_)*(f-_)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(f-_)/M,this.z=(u-d)/M,this.w=Math.acos((h+p+c-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Nt(this.x,e.x,t.x),this.y=Nt(this.y,e.y,t.y),this.z=Nt(this.z,e.z,t.z),this.w=Nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Nt(this.x,e,t),this.y=Nt(this.y,e,t),this.z=Nt(this.z,e,t),this.w=Nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uc=class extends ts{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Pn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:qn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new da(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends uc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},fo=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var fc=class extends Pn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ot=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,h,d,f,u,p,g,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,h,d,f,u,p,g,_,x)}set(e,t,i,s,r,a,o,l,h,d,f,u,p,g,_,x){let c=this.elements;return c[0]=e,c[4]=t,c[8]=i,c[12]=s,c[1]=r,c[5]=a,c[9]=o,c[13]=l,c[2]=h,c[6]=d,c[10]=f,c[14]=u,c[3]=p,c[7]=g,c[11]=_,c[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Xr.setFromMatrixColumn(e,0).length(),r=1/Xr.setFromMatrixColumn(e,1).length(),a=1/Xr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*d,p=a*f,g=o*d,_=o*f;t[0]=l*d,t[4]=-l*f,t[8]=h,t[1]=p+g*h,t[5]=u-_*h,t[9]=-o*l,t[2]=_-u*h,t[6]=g+p*h,t[10]=a*l}else if(e.order==="YXZ"){let u=l*d,p=l*f,g=h*d,_=h*f;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*h,t[1]=a*f,t[5]=a*d,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*d,p=l*f,g=h*d,_=h*f;t[0]=u-_*o,t[4]=-a*f,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*d,t[9]=_-u*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*d,p=a*f,g=o*d,_=o*f;t[0]=l*d,t[4]=g*h-p,t[8]=u*h+_,t[1]=l*f,t[5]=_*h+u,t[9]=p*h-g,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*h,g=o*l,_=o*h;t[0]=l*d,t[4]=_-u*f,t[8]=g*f+p,t[1]=f,t[5]=a*d,t[9]=-o*d,t[2]=-h*d,t[6]=p*f+g,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*l,p=a*h,g=o*l,_=o*h;t[0]=l*d,t[4]=-f,t[8]=h*d,t[1]=u*f+_,t[5]=a*d,t[9]=p*f-g,t[2]=g*f-p,t[6]=o*d,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),zs.crossVectors(i,gi),zs.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),zs.crossVectors(i,gi)),zs.normalize(),_l.crossVectors(gi,zs),s[0]=zs.x,s[4]=_l.x,s[8]=gi.x,s[1]=zs.y,s[5]=_l.y,s[9]=gi.y,s[2]=zs.z,s[6]=_l.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],d=i[1],f=i[5],u=i[9],p=i[13],g=i[2],_=i[6],x=i[10],c=i[14],M=i[3],T=i[7],v=i[11],S=i[15],E=s[0],m=s[4],b=s[8],L=s[12],R=s[1],D=s[5],N=s[9],I=s[13],k=s[2],W=s[6],P=s[10],F=s[14],$=s[3],Z=s[7],ne=s[11],oe=s[15];return r[0]=a*E+o*R+l*k+h*$,r[4]=a*m+o*D+l*W+h*Z,r[8]=a*b+o*N+l*P+h*ne,r[12]=a*L+o*I+l*F+h*oe,r[1]=d*E+f*R+u*k+p*$,r[5]=d*m+f*D+u*W+p*Z,r[9]=d*b+f*N+u*P+p*ne,r[13]=d*L+f*I+u*F+p*oe,r[2]=g*E+_*R+x*k+c*$,r[6]=g*m+_*D+x*W+c*Z,r[10]=g*b+_*N+x*P+c*ne,r[14]=g*L+_*I+x*F+c*oe,r[3]=M*E+T*R+v*k+S*$,r[7]=M*m+T*D+v*W+S*Z,r[11]=M*b+T*N+v*P+S*ne,r[15]=M*L+T*I+v*F+S*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],h=e[13],d=e[2],f=e[6],u=e[10],p=e[14],g=e[3],_=e[7],x=e[11],c=e[15],M=l*p-h*u,T=o*p-h*f,v=o*u-l*f,S=a*p-h*d,E=a*u-l*d,m=a*f-o*d;return t*(_*M-x*T+c*v)-i*(g*M-x*S+c*E)+s*(g*T-_*S+c*m)-r*(g*v-_*E+x*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],h=e[6],d=e[10];return t*(a*d-o*h)-i*(r*d-o*l)+s*(r*h-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],h=e[7],d=e[8],f=e[9],u=e[10],p=e[11],g=e[12],_=e[13],x=e[14],c=e[15],M=t*o-i*a,T=t*l-s*a,v=t*h-r*a,S=i*l-s*o,E=i*h-r*o,m=s*h-r*l,b=d*_-f*g,L=d*x-u*g,R=d*c-p*g,D=f*x-u*_,N=f*c-p*_,I=u*c-p*x,k=M*I-T*N+v*D+S*R-E*L+m*b;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/k;return e[0]=(o*I-l*N+h*D)*W,e[1]=(s*N-i*I-r*D)*W,e[2]=(_*m-x*E+c*S)*W,e[3]=(u*E-f*m-p*S)*W,e[4]=(l*R-a*I-h*L)*W,e[5]=(t*I-s*R+r*L)*W,e[6]=(x*v-g*m-c*T)*W,e[7]=(d*m-u*v+p*T)*W,e[8]=(a*N-o*R+h*b)*W,e[9]=(i*R-t*N-r*b)*W,e[10]=(g*E-_*v+c*M)*W,e[11]=(f*v-d*E-p*M)*W,e[12]=(o*L-a*D-l*b)*W,e[13]=(t*D-i*L+s*b)*W,e[14]=(_*T-g*S-x*M)*W,e[15]=(d*S-f*T+u*M)*W,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,h=r*a,d=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,d*o+i,d*l-s*a,0,h*l-s*o,d*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,h=r+r,d=a+a,f=o+o,u=r*h,p=r*d,g=r*f,_=a*d,x=a*f,c=o*f,M=l*h,T=l*d,v=l*f,S=i.x,E=i.y,m=i.z;return s[0]=(1-(_+c))*S,s[1]=(p+v)*S,s[2]=(g-T)*S,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+c))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(g+T)*m,s[9]=(x-M)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Xr.set(s[0],s[1],s[2]).length(),o=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let h=1/a,d=1/o,f=1/l;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,t.setFromRotationMatrix(Ni),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=bi,l=!1){let h=this.elements,d=2*r/(t-e),f=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===bi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ha)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=bi,l=!1){let h=this.elements,d=2/(t-e),f=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===bi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ha)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=d,h[4]=0,h[8]=0,h[12]=u,h[1]=0,h[5]=f,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Xr=new J,Ni=new Ot,tm=new J(0,0,0),nm=new J(1,1,1),zs=new J,_l=new J,gi=new J,Yf=new Ot,Zf=new Wn,Hi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],d=s[9],f=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:gt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zf.setFromEuler(this),this.setFromQuaternion(Zf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},im=0,Jf=new J,qr=new Wn,Ms=new Ot,vl=new J,qa=new J,sm=new J,rm=new Wn,$f=new J(1,0,0),Kf=new J(0,1,0),Qf=new J(0,0,1),jf={type:"added"},am={type:"removed"},Yr={type:"childadded",child:null},Jh={type:"childremoved",child:null},$h=!0,Kh=!0,Yn=class n extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Hi,i=new Wn,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new Tt}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=$h,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis($f,e)}rotateY(e){return this.rotateOnAxis(Kf,e)}rotateZ(e){return this.rotateOnAxis(Qf,e)}translateOnAxis(e,t){return Jf.copy(e).applyQuaternion(this.quaternion),this.position.add(Jf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($f,e)}translateY(e){return this.translateOnAxis(Kf,e)}translateZ(e){return this.translateOnAxis(Qf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vl.copy(e):vl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(qa,vl,this.up):Ms.lookAt(vl,qa,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(Ms),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),Jh.child=e,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qa,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let f=l[h];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),h=a(e.textures),d=a(e.images),f=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),d.length>0&&(i.images=d),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=e}};Yn.DEFAULT_UP=new J(0,1,0);var Ve=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},pa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),c=this._getHandJoint(h,_);x!==null&&(c.matrix.fromArray(x.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=x.radius),c.visible=x!==null}let d=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=d.position.distanceTo(f.position),p=.02,g=.005;h.inputState.pinching&&u>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},pp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Qh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Gt.workingColorSpace){if(e=Ju(e,1),t=Nt(t,0,1),i=Nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Qh(a,r,e+1/3),this.g=Qh(a,r,e),this.b=Qh(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=vn){function i(r){r!==void 0&&parseFloat(r)<1&&gt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:gt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);gt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vn){let i=pp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):gt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vn){return Gt.workingToColorSpace(Qn.copy(this),e),Math.round(Nt(Qn.r*255,0,255))*65536+Math.round(Nt(Qn.g*255,0,255))*256+Math.round(Nt(Qn.b*255,0,255))}getHexString(e=vn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,d=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=d<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=vn){Gt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,s=Qn.b;return e!==vn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(hr),Ui.s===0&&(Ui.h=hr.h),hr.s===0&&(hr.h=Ui.h);let i=so(Ui.h,hr.h,t),s=so(Ui.s,hr.s,t),r=so(Ui.l,hr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Ue;Ue.NAMES=pp;var mo=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ue(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},oi=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fi=new J,Ss=new J,jh=new J,bs=new J,Zr=new J,Jr=new J,ed=new J,eu=new J,tu=new J,nu=new J,iu=new cn,su=new cn,ru=new cn,ma=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fi.subVectors(e,t),s.cross(Fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fi.subVectors(s,t),Ss.subVectors(i,t),jh.subVectors(e,t);let a=Fi.dot(Fi),o=Fi.dot(Ss),l=Fi.dot(jh),h=Ss.dot(Ss),d=Ss.dot(jh),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(h*l-o*d)*u,g=(a*d-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bs.x),l.addScaledVector(a,bs.y),l.addScaledVector(o,bs.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(e,t),su.fromBufferAttribute(e,i),ru.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(e,t,i,s){return Fi.subVectors(i,t),Ss.subVectors(e,t),Fi.cross(Ss).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Fi.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Zr.subVectors(s,i),Jr.subVectors(r,i),eu.subVectors(e,i);let l=Zr.dot(eu),h=Jr.dot(eu);if(l<=0&&h<=0)return t.copy(i);tu.subVectors(e,s);let d=Zr.dot(tu),f=Jr.dot(tu);if(d>=0&&f<=d)return t.copy(s);let u=l*f-d*h;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(i).addScaledVector(Zr,a);nu.subVectors(e,r);let p=Zr.dot(nu),g=Jr.dot(nu);if(g>=0&&p<=g)return t.copy(r);let _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),t.copy(i).addScaledVector(Jr,o);let x=d*g-p*f;if(x<=0&&f-d>=0&&p-g>=0)return ed.subVectors(r,s),o=(f-d)/(f-d+(p-g)),t.copy(s).addScaledVector(ed,o);let c=1/(x+_+u);return a=_*c,o=u*c,t.copy(i).addScaledVector(Zr,a).addScaledVector(Jr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ns=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bi):Bi.fromBufferAttribute(r,a),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ya),Ml.subVectors(this.max,Ya),$r.subVectors(e.a,Ya),Kr.subVectors(e.b,Ya),Qr.subVectors(e.c,Ya),!au(lm,$r,Kr,Qr,Ml)))return!1;ks.subVectors(Kr,$r),Gs.subVectors(Qr,Kr),ur.subVectors($r,Qr);let t=[0,-ks.z,ks.y,0,-Gs.z,Gs.y,0,-ur.z,ur.y,ks.z,0,-ks.x,Gs.z,0,-Gs.x,ur.z,0,-ur.x,-ks.y,ks.x,0,-Gs.y,Gs.x,0,-ur.y,ur.x,0];return au(t,$r,Kr,Qr,Ml)?(Sl.crossVectors(ks,Gs),t=[Sl.x,Sl.y,Sl.z],au(t,$r,Kr,Qr,Ml)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Es=[new J,new J,new J,new J,new J,new J,new J,new J],Bi=new J,yl=new ns,$r=new J,Kr=new J,Qr=new J,ks=new J,Gs=new J,ur=new J,Ya=new J,Ml=new J,Sl=new J,fr=new J,lm=[1,0,0,0,1,0,0,0,1];function au(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let o=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),l=e.dot(fr),h=t.dot(fr),d=i.dot(fr);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>o)return!1}return!0}var Ln=new J,bl=new we,cm=0,en=class extends ts{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Yu,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=e!==void 0?Mh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bl.fromBufferAttribute(this,t),bl.applyMatrix3(e),this.setXY(t,bl.x,bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix3(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ku(e,this.array)}};var gr=class extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var xr=class extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var st=class extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}},hm=new ns,Za=new J,ou=new J,is=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Za.subVectors(e,this.center);let t=Za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ou.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Za.copy(e.center).add(ou)),this.expandByPoint(Za.copy(e.center).sub(ou))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},um=0,Si=new Ot,lu=new Yn,jr=new J,xi=new ns,Ja=new ns,Ji=new J,El=new J,Tl=new J,vt=class n extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(N0(e)?xr:gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Tt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,i){return Si.makeTranslation(e,t,i),this.applyMatrix4(Si),this}scale(e,t,i){return Si.makeScale(e,t,i),this.applyMatrix4(Si),this}lookAt(e){return lu.lookAt(e),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&gt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(El.addVectors(this.boundingBox.min,xi.min),Tl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(El),this.boundingBox.expandByPoint(Tl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ja.setFromBufferAttribute(o),this.morphTargetsRelative?(El.addVectors(xi.min,Ja.min),Tl.addVectors(xi.max,Ja.max),xi.expandByPoint(El),xi.expandByPoint(Tl)):(xi.expandByPoint(Ja.min),xi.expandByPoint(Ja.max))}xi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ji.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ji));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let h=0,d=o.count;h<d;h++)Ji.fromBufferAttribute(o,h),l&&(jr.fromBufferAttribute(e,h),Ji.add(jr)),s=Math.max(s,i.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new J,l[L]=new J;let d=new J,f=new J,u=new J,p=new we,g=new we,_=new we,x=new J,c=new J;function M(L,R,D){h[L]=h[R]=h[D]=1,d.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),u.fromBufferAttribute(i,D),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(d),u.sub(d),g.sub(p),_.sub(p);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(x.copy(f).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(N),c.copy(u).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(N),o[L].add(x),o[R].add(x),o[D].add(x),l[L].add(c),l[R].add(c),l[D].add(c))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,R=T.length;L<R;++L){let D=T[L],N=D.start,I=D.count;for(let k=N,W=Math.min(e.count,N+I);k<W;k+=3)M(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let v=new J,S=new J,E=new J,m=new J;function b(L){E.fromBufferAttribute(s,L),m.copy(E);let R=o[L];v.copy(R),v.sub(E.multiplyScalar(E.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),S.crossVectors(m,R);let N=S.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,N)}for(let L=0,R=i.count;L<R;++L)h[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new J,r=new J,a=new J,o=new J,l=new J,h=new J,d=new J,f=new J;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,x),o.add(d),l.add(d),h.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),f.subVectors(s,r),d.cross(f),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ji.fromBufferAttribute(e,t),Ji.normalize(),e.setXYZ(t,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function e(o,l){let h=o.array,d=o.itemSize,f=o.normalized,u=new h.constructor(l.length*d),p=0,g=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let c=0;c<d;c++)u[g++]=h[p++]}return new en(u,d,f)}if(this.index===null)return gt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=e(l,i);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let d=0,f=h.length;d<f;d++){let u=h[d],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let h=i[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let f=0,u=h.length;f<u;f++){let p=h[f];d.push(p.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],f=r[h];for(let u=0,p=f.length;u<p;u++)d.push(f[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,d=a.length;h<d;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},go=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yu,this.updateRanges=[],this.version=0,this.uuid=Ns()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=td(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function td(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ai=new J,ga=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?Mh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyMatrix4(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.applyNormalMatrix(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ai.fromBufferAttribute(this,t),ai.transformDirection(e),this.setXYZ(t,ai.x,ai.y,ai.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$u(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ku(e,this.data.array)}},cu=new J,fm=new J,dm=new Tt,Oi=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=cu.subVectors(i,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dm.getNormalMatrix(e),s=this.coplanarPoint(cu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pm=0,zi=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ns(),this.name="",this.type="Material",this.blending=Aa,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Nu,this.blendEquation=wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){gt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){gt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ue().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Oi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new we().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new we().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ss=class extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ea,$a=new J,ta=new J,na=new J,ia=new we,Ka=new we,mp=new Ot,wl=new J,Qa=new J,Al=new J,nd=new we,hu=new we,id=new we,As=class extends Yn{constructor(e=new ss){if(super(),this.isSprite=!0,this.type="Sprite",ea===void 0){ea=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new go(t,5);ea.setIndex([0,1,2,0,2,3]),ea.setAttribute("position",new ga(i,3,0,!1)),ea.setAttribute("uv",new ga(i,2,3,!1))}this.geometry=ea,this.material=e,this.center=new we(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ta.setFromMatrixScale(this.matrixWorld),mp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ta.multiplyScalar(-na.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Rl(wl.set(-.5,-.5,0),na,a,ta,s,r),Rl(Qa.set(.5,-.5,0),na,a,ta,s,r),Rl(Al.set(.5,.5,0),na,a,ta,s,r),nd.set(0,0),hu.set(1,0),id.set(1,1);let o=e.ray.intersectTriangle(wl,Qa,Al,!1,$a);if(o===null&&(Rl(Qa.set(-.5,.5,0),na,a,ta,s,r),hu.set(0,1),o=e.ray.intersectTriangle(wl,Al,Qa,!1,$a),o===null))return;let l=e.ray.origin.distanceTo($a);l<e.near||l>e.far||t.push({distance:l,point:$a.clone(),uv:ma.getInterpolation($a,wl,Qa,Al,nd,hu,id,new we),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Rl(n,e,t,i,s,r){ia.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Ka.x=r*ia.x-s*ia.y,Ka.y=s*ia.x+r*ia.y):Ka.copy(ia),n.copy(e),n.x+=Ka.x,n.y+=Ka.y,n.applyMatrix4(mp)}var Ts=new J,uu=new J,Cl=new J,Pl=new J,xa=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ts.copy(this.origin).addScaledVector(this.direction,t),Ts.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){uu.copy(e).add(t).multiplyScalar(.5),Cl.copy(t).sub(e).normalize(),Pl.copy(this.origin).sub(uu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cl),o=Pl.dot(this.direction),l=-Pl.dot(Cl),h=Pl.lengthSq(),d=Math.abs(1-a*a),f,u,p,g;if(d>0)if(f=a*l-o,u=a*o-l,g=r*d,f>=0)if(u>=-g)if(u<=g){let _=1/d;f*=_,u*=_,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+h}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+h;else u<=-g?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+h):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+h):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+h);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uu).addScaledVector(Cl,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ts.subVectors(e.center,this.origin);let i=Ts.dot(this.direction),s=Ts.dot(Ts)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,h=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(i=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ts)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,d=o.z,f=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,x=t.z-a.z,c=i.x-a.x,M=i.y-a.y,T=i.z-a.z,v=Math.abs(l),S=Math.abs(h),E=Math.abs(d),m,b,L,R,D,N,I,k,W,P,F,$;if(v>=S&&v>=E?(L=l,N=f,W=g,$=c,l>=0?(m=h,b=d,R=u,D=p,I=_,k=x,P=M,F=T):(m=d,b=h,R=p,D=u,I=x,k=_,P=T,F=M)):S>=E?(L=h,N=u,W=_,$=M,h>=0?(m=d,b=l,R=p,D=f,I=x,k=g,P=T,F=c):(m=l,b=d,R=f,D=p,I=g,k=x,P=c,F=T)):(L=d,N=p,W=x,$=T,d>=0?(m=l,b=h,R=f,D=u,I=g,k=_,P=c,F=M):(m=h,b=l,R=u,D=f,I=_,k=g,P=M,F=c)),L===0)return null;let Z=m/L,ne=b/L,oe=1/L,ue=R-Z*N,Q=D-ne*N,z=I-Z*W,te=k-ne*W,fe=P-Z*$,me=F-ne*$,de=fe*te-me*z,Ee=ue*me-Q*fe,Xe=z*Q-te*ue;if(s){if(de<0||Ee<0||Xe<0)return null}else if((de<0||Ee<0||Xe<0)&&(de>0||Ee>0||Xe>0))return null;let Y=de+Ee+Xe;if(Y===0)return null;let q=oe*(de*N+Ee*W+Xe*$);return(Y>0?q<0:q>0)?null:this.at(q/Y,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},dt=class extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sd=new Ot,dr=new xa,Il=new is,rd=new J,Ll=new J,Dl=new J,Nl=new J,ad=new J,od=new J,ld=new J,Ul=new we,Fl=new we,Bl=new we,fu=new cn,Ol=new cn,cd=new J,Hl=new J,He=class extends Yn{constructor(e=new vt,t=new dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ol.setScalar(0);for(let h=0,d=a.length;h<d;h++){let f=l[h];f!==0&&(fu.fromBufferAttribute(a[h],t),o?Ol.addScaledVector(fu,f):Ol.addScaledVector(fu.sub(i),f))}i.add(Ol)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Il.copy(i.boundingSphere),Il.applyMatrix4(r),dr.copy(e.ray).recast(e.near),!(Il.containsPoint(dr.origin)===!1&&(dr.intersectSphere(Il,rd)===null||dr.origin.distanceToSquared(rd)>(e.far-e.near)**2))&&(sd.copy(r).invert(),dr.copy(e.ray).applyMatrix4(sd),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,dr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let x=u[g],c=a[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let v=M,S=T;v<S;v+=3){let E=o.getX(v),m=o.getX(v+1),b=o.getX(v+2);s=zl(this,c,e,i,h,d,f,E,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let x=g,c=_;x<c;x+=3){let M=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=zl(this,a,e,i,h,d,f,M,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let x=u[g],c=a[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=M,S=T;v<S;v+=3){let E=v,m=v+1,b=v+2;s=zl(this,c,e,i,h,d,f,E,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=g,c=_;x<c;x+=3){let M=x,T=x+1,v=x+2;s=zl(this,a,e,i,h,d,f,M,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function mm(n,e,t,i,s,r,a,o){let l;if(e.side===Dn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Zs,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(n.matrixWorld);let h=t.ray.origin.distanceTo(Hl);return h<t.near||h>t.far?null:{distance:h,point:Hl.clone(),object:n}}function zl(n,e,t,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Ll),n.getVertexAttribute("position",l,Dl),n.getVertexAttribute("position",h,Nl);let d=mm(n,e,t,i,Ll,Dl,Nl,cd);if(d){let f=new J;ma.getBarycoord(cd,Ll,Dl,Nl,f),s&&(n.getVertexAttribute("uv",o,Ul),n.getVertexAttribute("uv",l,Fl),n.getVertexAttribute("uv",h,Bl),d.uv=new we().addScaledVector(Ul,f.x).addScaledVector(Fl,f.y).addScaledVector(Bl,f.z)),r&&(n.getVertexAttribute("uv1",o,Ul),n.getVertexAttribute("uv1",l,Fl),n.getVertexAttribute("uv1",h,Bl),d.uv1=new we().addScaledVector(Ul,f.x).addScaledVector(Fl,f.y).addScaledVector(Bl,f.z)),a&&(n.getVertexAttribute("normal",o,ad),n.getVertexAttribute("normal",l,od),n.getVertexAttribute("normal",h,ld),d.normal=new J().addScaledVector(ad,f.x).addScaledVector(od,f.y).addScaledVector(ld,f.z),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c:h,normal:new J,materialIndex:0};ma.getNormal(Ll,Dl,Nl,u.normal),d.face=u,d.barycoord=f}return d}var xo=class extends Pn{constructor(e=null,t=1,i=1,s,r,a,o,l,h=wn,d=wn,f,u){super(null,a,o,l,h,d,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _a=class extends en{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sa=new Ot,hd=new Ot,kl=[],ud=new ns,gm=new Ot,ja=new He,eo=new is,_r=class extends He{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),ud.copy(e.boundingBox).applyMatrix4(sa),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,sa),eo.copy(e.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(ja.geometry=this.geometry,ja.material=this.material,ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(i),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),hd.multiplyMatrices(i,sa),ja.matrixWorld=hd,ja.raycast(e,kl);for(let a=0,o=kl.length;a<o;a++){let l=kl[a];l.instanceId=r,l.object=this,t.push(l)}kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new xo(new Float32Array(s*this.count),s,this.count,Hc,li));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new is,xm=new we(.5,.5),Gl=new J,Ws=class{constructor(e=new Oi,t=new Oi,i=new Oi,s=new Oi,r=new Oi,a=new Oi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],h=r[3],d=r[4],f=r[5],u=r[6],p=r[7],g=r[8],_=r[9],x=r[10],c=r[11],M=r[12],T=r[13],v=r[14],S=r[15];if(s[0].setComponents(h-a,p-d,c-g,S-M).normalize(),s[1].setComponents(h+a,p+d,c+g,S+M).normalize(),s[2].setComponents(h+o,p+f,c+_,S+T).normalize(),s[3].setComponents(h-o,p-f,c-_,S-T).normalize(),i)s[4].setComponents(l,u,x,v).normalize(),s[5].setComponents(h-l,p-u,c-x,S-v).normalize();else if(s[4].setComponents(h-l,p-u,c-x,S-v).normalize(),t===bi)s[5].setComponents(h+l,p+u,c+x,S+v).normalize();else if(t===ha)s[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=xm.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Gl.x=s.normal.x>0?e.max.x:e.min.x,Gl.y=s.normal.y>0?e.max.y:e.min.y,Gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Ot,dc=class n{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ws),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var va=class extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pc=new J,mc=new J,dd=new Ot,to=new xa,Vl=new is,du=new J,pd=new J,gc=class extends Yn{constructor(e=new vt,t=new va){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)pc.fromBufferAttribute(t,s-1),mc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=pc.distanceTo(mc);e.setAttribute("lineDistance",new st(i,1))}else gt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,e.ray.intersectsSphere(Vl)===!1)return;dd.copy(s).invert(),to.copy(e.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=h){let c=d.getX(_),M=d.getX(_+1),T=Wl(this,e,to,l,c,M,_);T&&t.push(T)}if(this.isLineLoop){let _=d.getX(g-1),x=d.getX(p),c=Wl(this,e,to,l,_,x,g-1);c&&t.push(c)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=h){let c=Wl(this,e,to,l,_,_+1,_);c&&t.push(c)}if(this.isLineLoop){let _=Wl(this,e,to,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(pc.fromBufferAttribute(o,s),mc.fromBufferAttribute(o,r),t.distanceSqToSegment(pc,mc,du,pd)>i)return;du.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(du);if(!(h<e.near||h>e.far))return{distance:h,point:pd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var md=new J,gd=new J,_o=class extends gc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)md.fromBufferAttribute(t,s),gd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+md.distanceTo(gd);e.setAttribute("lineDistance",new st(i,1))}else gt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xc=class extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xd=new Ot,Su=new xa,Xl=new is,ql=new J,ya=class extends Yn{constructor(e=new vt,t=new xc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;xd.copy(s).invert(),Su.copy(e.ray).applyMatrix4(xd);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let x=h.getX(g);ql.fromBufferAttribute(f,x),_d(ql,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=u,_=p;g<_;g++)ql.fromBufferAttribute(f,g),_d(ql,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _d(n,e,t,i,s,r,a){let o=Su.distanceSqToPoint(n);if(o<t){let l=new J;Su.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var vo=class extends Pn{constructor(e=[],t=Ls,i,s,r,a,o,l,h,d){super(e,t,i,s,r,a,o,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Rs=class extends Pn{constructor(e,t,i,s,r,a,o,l,h){super(e,t,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cs=class extends Pn{constructor(e,t,i=Wi,s,r,a,o=wn,l=wn,h,d=es,f=1){if(d!==es&&d!==as)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,d,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yo=class extends Cs{constructor(e,t=Wi,i=Ls,s,r,a=wn,o=wn,l,h=es){let d={width:e,height:e,depth:1},f=[d,d,d,d,d,d];super(e,e,t,i,s,r,a,o,l,h),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mo=class extends Pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},In=class n extends vt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],d=[],f=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function g(_,x,c,M,T,v,S,E,m,b,L){let R=v/m,D=S/b,N=v/2,I=S/2,k=E/2,W=m+1,P=b+1,F=0,$=0,Z=new J;for(let ne=0;ne<P;ne++){let oe=ne*D-I;for(let ue=0;ue<W;ue++){let Q=ue*R-N;Z[_]=Q*M,Z[x]=oe*T,Z[c]=k,h.push(Z.x,Z.y,Z.z),Z[_]=0,Z[x]=0,Z[c]=E>0?1:-1,d.push(Z.x,Z.y,Z.z),f.push(ue/m),f.push(1-ne/b),F+=1}}for(let ne=0;ne<b;ne++)for(let oe=0;oe<m;oe++){let ue=u+oe+W*ne,Q=u+oe+W*(ne+1),z=u+(oe+1)+W*(ne+1),te=u+(oe+1)+W*ne;l.push(ue,Q,te),l.push(Q,z,te),$+=6}o.addGroup(p,$,L),p+=$,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ps=class n extends vt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],h=new J,d=new we;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let p=i+f/t*s;h.x=e*Math.cos(p),h.y=e*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vt=class n extends vt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],f=[],u=[],p=[],g=0,_=[],x=i/2,c=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(d),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function M(){let v=new J,S=new J,E=0,m=(t-e)/i;for(let b=0;b<=r;b++){let L=[],R=b/r,D=R*(t-e)+e;for(let N=0;N<=s;N++){let I=N/s,k=I*l+o,W=Math.sin(k),P=Math.cos(k);S.x=D*W,S.y=-R*i+x,S.z=D*P,f.push(S.x,S.y,S.z),v.set(W,m,P).normalize(),u.push(v.x,v.y,v.z),p.push(I,1-R),L.push(g++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=_[L][b],D=_[L+1][b],N=_[L+1][b+1],I=_[L][b+1];(e>0||L!==0)&&(d.push(R,D,I),E+=3),(t>0||L!==r-1)&&(d.push(D,N,I),E+=3)}h.addGroup(c,E,0),c+=E}function T(v){let S=g,E=new we,m=new J,b=0,L=v===!0?e:t,R=v===!0?1:-1;for(let N=1;N<=s;N++)f.push(0,x*R,0),u.push(0,R,0),p.push(.5,.5),g++;let D=g;for(let N=0;N<=s;N++){let k=N/s*l+o,W=Math.cos(k),P=Math.sin(k);m.x=L*P,m.y=x*R,m.z=L*W,f.push(m.x,m.y,m.z),u.push(0,R,0),E.x=W*.5+.5,E.y=P*.5*R+.5,p.push(E.x,E.y),g++}for(let N=0;N<s;N++){let I=S+N,k=D+N;v===!0?d.push(k,k+1,I):d.push(k+1,k,I),b+=3}h.addGroup(c,b,v===!0?1:2),c+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},So=class n extends vt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),h(i),d(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new J,v=new J,S=new J;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],v),p(t[E+2],S),l(T,v,S,M)}function l(M,T,v,S){let E=S+1,m=[];for(let b=0;b<=E;b++){m[b]=[];let L=M.clone().lerp(v,b/E),R=T.clone().lerp(v,b/E),D=E-b;for(let N=0;N<=D;N++)N===0&&b===E?m[b][N]=L:m[b][N]=L.clone().lerp(R,N/D)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){let R=Math.floor(L/2);L%2===0?(u(m[b][R+1]),u(m[b+1][R]),u(m[b][R])):(u(m[b][R+1]),u(m[b+1][R+1]),u(m[b+1][R]))}}function h(M){let T=new J;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(M),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function d(){let M=new J;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let v=x(M)/2/Math.PI+.5,S=c(M)/Math.PI+.5;a.push(v,1-S)}g(),f()}function f(){for(let M=0;M<a.length;M+=6){let T=a[M+0],v=a[M+2],S=a[M+4],E=Math.max(T,v,S),m=Math.min(T,v,S);E>.9&&m<.1&&(T<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),S<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,T){let v=M*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let M=new J,T=new J,v=new J,S=new J,E=new we,m=new we,b=new we;for(let L=0,R=0;L<r.length;L+=9,R+=6){M.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),E.set(a[R+0],a[R+1]),m.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),S.copy(M).add(T).add(v).divideScalar(3);let D=x(S);_(E,R+0,M,D),_(m,R+2,T,D),_(b,R+4,v,D)}}function _(M,T,v,S){S<0&&M.x===1&&(a[T]=M.x-1),v.x===0&&v.z===0&&(a[T]=S/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function c(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){gt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=i[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let d=i[s],u=i[s+1]-d,p=(a-d)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new we:new J);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new J,s=[],r=[],a=[],o=new J,l=new Ot;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new J)}r[0]=new J,a[0]=new J;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=h&&(h=d,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ma=class extends _i{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new we){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,p=h-this.aY;l=u*d-p*f+this.aX,h=u*f+p*d+this.aY}return i.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_c=class extends Ma{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,d,f){let u=(a-r)/h-(o-r)/(h+d)+(o-a)/d,p=(o-a)/d-(l-a)/(d+f)+(l-o)/f;u*=d,p*=d,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var vd=new J,yd=new J,pu=new Qu,mu=new Qu,gu=new Qu,ki=class extends _i{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new J){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,d;this.closed||o>0?h=s[(o-1)%r]:(yd.subVectors(s[0],s[1]).add(s[0]),h=yd);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(vd.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=vd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(h.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),pu.initNonuniformCatmullRom(h.x,f.x,u.x,d.x,g,_,x),mu.initNonuniformCatmullRom(h.y,f.y,u.y,d.y,g,_,x),gu.initNonuniformCatmullRom(h.z,f.z,u.z,d.z,g,_,x)}else this.curveType==="catmullrom"&&(pu.initCatmullRom(h.x,f.x,u.x,d.x,this.tension),mu.initCatmullRom(h.y,f.y,u.y,d.y,this.tension),gu.initCatmullRom(h.z,f.z,u.z,d.z,this.tension));return i.set(pu.calc(l),mu.calc(l),gu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Md(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function _m(n,e){let t=1-n;return t*t*e}function vm(n,e){return 2*(1-n)*n*e}function ym(n,e){return n*n*e}function ro(n,e,t,i){return _m(n,e)+vm(n,t)+ym(n,i)}function Mm(n,e){let t=1-n;return t*t*t*e}function Sm(n,e){let t=1-n;return 3*t*t*n*e}function bm(n,e){return 3*(1-n)*n*n*e}function Em(n,e){return n*n*n*e}function ao(n,e,t,i,s){return Mm(n,e)+Sm(n,t)+bm(n,i)+Em(n,s)}var bo=class extends _i{constructor(e=new we,t=new we,i=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ao(e,s.x,r.x,a.x,o.x),ao(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},vc=class extends _i{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ao(e,s.x,r.x,a.x,o.x),ao(e,s.y,r.y,a.y,o.y),ao(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eo=class extends _i{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ti=class extends _i{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends _i{constructor(e=new we,t=new we,i=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new we){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ro(e,s.x,r.x,a.x),ro(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vr=class extends _i{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ro(e,s.x,r.x,a.x),ro(e,s.y,r.y,a.y),ro(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends _i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],d=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Md(o,l.x,h.x,d.x,f.x),Md(o,l.y,h.y,d.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},yc=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:ki,CubicBezierCurve:bo,CubicBezierCurve3:vc,EllipseCurve:Ma,LineCurve:Eo,LineCurve3:Ti,QuadraticBezierCurve:To,QuadraticBezierCurve3:vr,SplineCurve:wo}),Mc=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let h=0;h<l.length;h++){let d=l[h];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new yc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},wi=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Eo(this.currentPoint.clone(),new we(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new To(this.currentPoint.clone(),new we(e,t),new we(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new bo(this.currentPoint.clone(),new we(e,t),new we(i,s),new we(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new wo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let h=new Ma(e,t,i,s,r,a,o,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class extends wi{constructor(e){super(e),this.uuid=Ns(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new wi().fromJSON(s))}return this}};function Tm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=gp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=Pm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let d=o,f=l;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>d&&(d=p),g>f&&(f=g)}h=Math.max(d-o,f-l),h=h!==0?32767/h:0}return Ao(r,a,t,o,l,h,0),a}function gp(n,e,t,i,s){let r;if(s===km(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Sd(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Sd(a/i|0,n[a],n[a+1],r);return r&&Sa(r,r.next)&&(Co(r),r=r.next),r}function yr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Sa(t,t.next)||Tn(t.prev,t,t.next)===0)){if(Co(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ao(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Um(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,h=n.next;if(r?Am(n,i,s,r):wm(n)){e.push(l.i,n.i,h.i),Co(n),n=h.next,o=h.next;continue}if(n=h,n===o){a?a===1?(n=Rm(yr(n),e),Ao(n,e,t,i,s,r,2)):a===2&&Cm(n,e,t,i,s,r):Ao(yr(n),e,t,i,s,r,1);break}}}function wm(n){let e=n.prev,t=n,i=n.next;if(Tn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,h=i.y,d=Math.min(s,r,a),f=Math.min(o,l,h),u=Math.max(s,r,a),p=Math.max(o,l,h),g=i.next;for(;g!==e;){if(g.x>=d&&g.x<=u&&g.y>=f&&g.y<=p&&no(s,o,r,l,a,h,g.x,g.y)&&Tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Am(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,h=a.x,d=s.y,f=r.y,u=a.y,p=Math.min(o,l,h),g=Math.min(d,f,u),_=Math.max(o,l,h),x=Math.max(d,f,u),c=bu(p,g,e,t,i),M=bu(_,x,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=c&&v&&v.z<=M;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&no(o,d,l,f,h,u,T.x,T.y)&&Tn(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&no(o,d,l,f,h,u,v.x,v.y)&&Tn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=c;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&no(o,d,l,f,h,u,T.x,T.y)&&Tn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=M;){if(v.x>=p&&v.x<=_&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&no(o,d,l,f,h,u,v.x,v.y)&&Tn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!Sa(i,s)&&_p(i,t,t.next,s)&&Ro(i,s)&&Ro(s,i)&&(e.push(i.i,t.i,s.i),Co(t),Co(t.next),t=n=s),t=t.next}while(t!==n);return yr(t)}function Cm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Om(a,o)){let l=vp(a,o);a=yr(a,a.next),l=yr(l,l.next),Ao(a,e,t,i,s,r,0),Ao(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Pm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,h=gp(n,o,l,i,!1);h===h.next&&(h.steiner=!0),s.push(Bm(h))}s.sort(Im);for(let r=0;r<s.length;r++)t=Lm(s[r],t);return t}function Im(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Lm(n,e){let t=Dm(n,e);if(!t)return e;let i=vp(t,n);return yr(i,i.next),yr(t,t.next)}function Dm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(Sa(n,t))return t;do{if(Sa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>r&&(r=f,a=t.x<t.next.x?t:t.next,f===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,h=a.y,d=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&xp(s<h?i:r,s,l,h,s<h?r:i,s,t.x,t.y)){let f=Math.abs(s-t.y)/(i-t.x);Ro(t,n)&&(f<d||f===d&&(t.x>a.x||t.x===a.x&&Nm(a,t)))&&(a=t,d=f)}t=t.next}while(t!==o);return a}function Nm(n,e){return Tn(n.prev,n,e.prev)<0&&Tn(e.next,n,n.next)<0}function Um(n,e,t,i){let s=n;do s.z===0&&(s.z=bu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Fm(s)}function Fm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function bu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Bm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function xp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function no(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&xp(n,e,t,i,s,r,a,o)}function Om(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Hm(n,e)&&(Ro(n,e)&&Ro(e,n)&&zm(n,e)&&(Tn(n.prev,n,e.prev)||Tn(n,e.prev,e))||Sa(n,e)&&Tn(n.prev,n,n.next)>0&&Tn(e.prev,e,e.next)>0)}function Tn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Sa(n,e){return n.x===e.x&&n.y===e.y}function _p(n,e,t,i){let s=Zl(Tn(n,e,t)),r=Zl(Tn(n,e,i)),a=Zl(Tn(t,i,n)),o=Zl(Tn(t,i,e));return!!(s!==r&&a!==o||s===0&&Yl(n,t,e)||r===0&&Yl(n,i,e)||a===0&&Yl(t,n,i)||o===0&&Yl(t,e,i))}function Yl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Zl(n){return n>0?1:n<0?-1:0}function Hm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&_p(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ro(n,e){return Tn(n.prev,n,n.next)<0?Tn(n,e,n.next)>=0&&Tn(n,n.prev,e)>=0:Tn(n,e,n.prev)<0||Tn(n,n.next,e)<0}function zm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vp(n,e){let t=Eu(n.i,n.x,n.y),i=Eu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Sd(n,e,t,i){let s=Eu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Co(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Eu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Tu=class{static triangulate(e,t,i=2){return Tm(e,t,i)}},mr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];bd(e),Ed(i,e);let a=e.length;t.forEach(bd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Ed(i,t[l]);let o=Tu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function bd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ed(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var An=class n extends vt{constructor(e=new Mn([new we(.5,.5),new we(-.5,.5),new we(-.5,-.5),new we(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let h=e[o];a(h)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,c=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Gm,T,v=!1,S,E,m,b;if(c){T=c.getSpacedPoints(d),v=!0,u=!1;let j=c.isCatmullRomCurve3?c.closed:!1;S=c.computeFrenetFrames(d,j),E=new J,m=new J,b=new J}u||(x=0,p=0,g=0,_=0);let L=o.extractPoints(h),R=L.shape,D=L.holes;!mr.isClockWise(R)&&(R=R.reverse());for(let j=0,B=D.length;j<B;j++){let H=D[j];mr.isClockWise(H)&&(D[j]=H.reverse())}function I(j){let H=10000000000000001e-36,ie=j[0];for(let ee=1;ee<=j.length;ee++){let le=ee%j.length,pe=j[le],Te=pe.x-ie.x,ze=pe.y-ie.y,ot=Te*Te+ze*ze,ce=Math.max(Math.abs(pe.x),Math.abs(pe.y),Math.abs(ie.x),Math.abs(ie.y)),nn=H*ce*ce;if(ot<=nn){j.splice(le,1),ee--;continue}ie=pe}}I(R),D.forEach(I);let k=D.length,W=R;for(let j=0;j<k;j++){let B=D[j];R=R.concat(B)}function P(j,B,H){return B||_t("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(B,H)}let F=R.length;function $(j,B,H){let ie,ee,le,pe=j.x-B.x,Te=j.y-B.y,ze=H.x-j.x,ot=H.y-j.y,ce=pe*pe+Te*Te,nn=pe*ot-Te*ze;if(Math.abs(nn)>Number.EPSILON){let It=Math.sqrt(ce),sn=Math.sqrt(ze*ze+ot*ot),Ge=B.x-Te/It,pn=B.y+pe/It,et=H.x-ot/sn,tt=H.y+ze/sn,O=((et-Ge)*ot-(tt-pn)*ze)/(pe*ot-Te*ze);ie=Ge+pe*O-j.x,ee=pn+Te*O-j.y;let C=ie*ie+ee*ee;if(C<=2)return new we(ie,ee);le=Math.sqrt(C/2)}else{let It=!1;pe>Number.EPSILON?ze>Number.EPSILON&&(It=!0):pe<-Number.EPSILON?ze<-Number.EPSILON&&(It=!0):Math.sign(Te)===Math.sign(ot)&&(It=!0),It?(ie=-Te,ee=pe,le=Math.sqrt(ce)):(ie=pe,ee=Te,le=Math.sqrt(ce/2))}return new we(ie/le,ee/le)}let Z=[];for(let j=0,B=W.length,H=B-1,ie=j+1;j<B;j++,H++,ie++)H===B&&(H=0),ie===B&&(ie=0),Z[j]=$(W[j],W[H],W[ie]);let ne=[],oe,ue=Z.concat();for(let j=0,B=k;j<B;j++){let H=D[j];oe=[];for(let ie=0,ee=H.length,le=ee-1,pe=ie+1;ie<ee;ie++,le++,pe++)le===ee&&(le=0),pe===ee&&(pe=0),oe[ie]=$(H[ie],H[le],H[pe]);ne.push(oe),ue=ue.concat(oe)}let Q;if(x===0)Q=mr.triangulateShape(W,D);else{let j=[],B=[];for(let H=0;H<x;H++){let ie=H/x,ee=p*Math.cos(ie*Math.PI/2),le=g*Math.sin(ie*Math.PI/2)+_;for(let pe=0,Te=W.length;pe<Te;pe++){let ze=P(W[pe],Z[pe],le);Ee(ze.x,ze.y,-ee),ie===0&&j.push(ze)}for(let pe=0,Te=k;pe<Te;pe++){let ze=D[pe];oe=ne[pe];let ot=[];for(let ce=0,nn=ze.length;ce<nn;ce++){let It=P(ze[ce],oe[ce],le);Ee(It.x,It.y,-ee),ie===0&&ot.push(It)}ie===0&&B.push(ot)}}Q=mr.triangulateShape(j,B)}let z=Q.length,te=g+_;for(let j=0;j<F;j++){let B=u?P(R[j],ue[j],te):R[j];v?(m.copy(S.normals[0]).multiplyScalar(B.x),E.copy(S.binormals[0]).multiplyScalar(B.y),b.copy(T[0]).add(m).add(E),Ee(b.x,b.y,b.z)):Ee(B.x,B.y,0)}for(let j=1;j<=d;j++)for(let B=0;B<F;B++){let H=u?P(R[B],ue[B],te):R[B];v?(m.copy(S.normals[j]).multiplyScalar(H.x),E.copy(S.binormals[j]).multiplyScalar(H.y),b.copy(T[j]).add(m).add(E),Ee(b.x,b.y,b.z)):Ee(H.x,H.y,f/d*j)}for(let j=x-1;j>=0;j--){let B=j/x,H=p*Math.cos(B*Math.PI/2),ie=g*Math.sin(B*Math.PI/2)+_;for(let ee=0,le=W.length;ee<le;ee++){let pe=P(W[ee],Z[ee],ie);Ee(pe.x,pe.y,f+H)}for(let ee=0,le=D.length;ee<le;ee++){let pe=D[ee];oe=ne[ee];for(let Te=0,ze=pe.length;Te<ze;Te++){let ot=P(pe[Te],oe[Te],ie);v?Ee(ot.x,ot.y+T[d-1].y,T[d-1].x+H):Ee(ot.x,ot.y,f+H)}}}fe(),me();function fe(){let j=s.length/3;if(u){let B=0,H=F*B;for(let ie=0;ie<z;ie++){let ee=Q[ie];Xe(ee[2]+H,ee[1]+H,ee[0]+H)}B=d+x*2,H=F*B;for(let ie=0;ie<z;ie++){let ee=Q[ie];Xe(ee[0]+H,ee[1]+H,ee[2]+H)}}else{for(let B=0;B<z;B++){let H=Q[B];Xe(H[2],H[1],H[0])}for(let B=0;B<z;B++){let H=Q[B];Xe(H[0]+F*d,H[1]+F*d,H[2]+F*d)}}i.addGroup(j,s.length/3-j,0)}function me(){let j=s.length/3,B=0;de(W,B),B+=W.length;for(let H=0,ie=D.length;H<ie;H++){let ee=D[H];de(ee,B),B+=ee.length}i.addGroup(j,s.length/3-j,1)}function de(j,B){let H=j.length;for(;--H>=0;){let ie=H,ee=H-1;ee<0&&(ee=j.length-1);for(let le=0,pe=d+x*2;le<pe;le++){let Te=F*le,ze=F*(le+1),ot=B+ie+Te,ce=B+ee+Te,nn=B+ee+ze,It=B+ie+ze;Y(ot,ce,nn,It)}}}function Ee(j,B,H){l.push(j),l.push(B),l.push(H)}function Xe(j,B,H){q(j),q(B),q(H);let ie=s.length/3,ee=M.generateTopUV(i,s,ie-3,ie-2,ie-1);he(ee[0]),he(ee[1]),he(ee[2])}function Y(j,B,H,ie){q(j),q(B),q(ie),q(B),q(H),q(ie);let ee=s.length/3,le=M.generateSideWallUV(i,s,ee-6,ee-3,ee-2,ee-1);he(le[0]),he(le[1]),he(le[3]),he(le[1]),he(le[2]),he(le[3])}function q(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function he(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Vm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new yc[s.type]().fromJSON(s)),new n(i,e.options)}},Gm={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],h=e[s*3],d=e[s*3+1];return[new we(r,a),new we(o,l),new we(h,d)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],h=e[i*3],d=e[i*3+1],f=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],c=e[r*3+2];return Math.abs(o-d)<Math.abs(a-h)?[new we(a,1-l),new we(h,1-f),new we(u,1-g),new we(_,1-c)]:[new we(o,1-l),new we(d,1-f),new we(p,1-g),new we(x,1-c)]}};function Vm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Mr=class n extends So{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Sr=class n extends vt{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Nt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],d=1/t,f=new J,u=new we,p=new J,g=new J,_=new J,x=0,c=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,c=e[M+1].y-e[M].y,p.x=c*1,p.y=-x,p.z=c*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:x=e[M+1].x-e[M].x,c=e[M+1].y-e[M].y,p.x=c*1,p.y=-x,p.z=c*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=t;M++){let T=i+M*d*s,v=Math.sin(T),S=Math.cos(T);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*S,a.push(f.x,f.y,f.z),u.x=M/t,u.y=E/(e.length-1),o.push(u.x,u.y);let m=l[3*E+0]*v,b=l[3*E+1],L=l[3*E+0]*S;h.push(m,b,L)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let v=T+M*e.length,S=v,E=v+e.length,m=v+e.length+1,b=v+1;r.push(S,E,b),r.push(m,b,E)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},br=class n extends So{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},$t=class n extends vt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),h=o+1,d=l+1,f=e/o,u=t/l,p=[],g=[],_=[],x=[];for(let c=0;c<d;c++){let M=c*u-a;for(let T=0;T<h;T++){let v=T*f-r;g.push(v,-M,0),_.push(0,0,1),x.push(T/o),x.push(1-c/l)}}for(let c=0;c<l;c++)for(let M=0;M<o;M++){let T=M+h*c,v=M+h*(c+1),S=M+1+h*(c+1),E=M+1+h*c;p.push(T,v,E),p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Gi=class n extends vt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],d=[],f=e,u=(t-e)/s,p=new J,g=new we;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){let c=r+x/i*a;p.x=f*Math.cos(c),p.y=f*Math.sin(c),l.push(p.x,p.y,p.z),h.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,d.push(g.x,g.y)}f+=u}for(let _=0;_<s;_++){let x=_*(i+1);for(let c=0;c<i;c++){let M=c+x,T=M,v=M+i+1,S=M+i+2,E=M+1;o.push(T,v,E),o.push(v,S,E)}}this.setIndex(o),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Kt=class n extends vt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,d=[],f=new J,u=new J,p=[],g=[],_=[],x=[];for(let c=0;c<=i;c++){let M=[],T=c/i,v=a+T*o,S=e*Math.cos(v),E=Math.sqrt(e*e-S*S),m=0;c===0&&a===0?m=.5/t:c===i&&l===Math.PI&&(m=-.5/t);for(let b=0;b<=t;b++){let L=b/t,R=s+L*r;f.x=-E*Math.cos(R),f.y=S,f.z=E*Math.sin(R),g.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),x.push(L+m,1-T),M.push(h++)}d.push(M)}for(let c=0;c<i;c++)for(let M=0;M<t;M++){let T=d[c][M+1],v=d[c][M],S=d[c+1][M],E=d[c+1][M+1];(c!==0||a>0)&&p.push(T,v,E),(c!==i-1||l<Math.PI)&&p.push(v,S,E)}this.setIndex(p),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(_,3)),this.setAttribute("uv",new st(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var rn=class n extends vt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],h=[],d=[],f=[],u=new J,p=new J,g=new J;for(let _=0;_<=i;_++){let x=a+_/i*o;for(let c=0;c<=s;c++){let M=c/s*r;p.x=(e+t*Math.cos(x))*Math.cos(M),p.y=(e+t*Math.cos(x))*Math.sin(M),p.z=t*Math.sin(x),h.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(p,u).normalize(),d.push(g.x,g.y,g.z),f.push(c/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){let c=(s+1)*_+x-1,M=(s+1)*(_-1)+x-1,T=(s+1)*(_-1)+x,v=(s+1)*_+x;l.push(c,M,v),l.push(M,T,v)}this.setIndex(l),this.setAttribute("position",new st(h,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Bn=class n extends vt{constructor(e=new vr(new J(-1,-1,0),new J(-1,1,0),new J(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new J,l=new J,h=new we,d=new J,f=[],u=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(p,2));function _(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),M(),c()}function x(T){d=e.getPointAt(T/t,d);let v=a.normals[T],S=a.binormals[T];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,b=Math.sin(m),L=-Math.cos(m);l.x=L*v.x+b*S.x,l.y=L*v.y+b*S.y,l.z=L*v.z+b*S.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,f.push(o.x,o.y,o.z)}}function c(){for(let T=1;T<=t;T++)for(let v=1;v<=s;v++){let S=(s+1)*(T-1)+(v-1),E=(s+1)*T+(v-1),m=(s+1)*T+v,b=(s+1)*(T-1)+v;g.push(S,E,b),g.push(E,m,b)}}function M(){for(let T=0;T<=t;T++)for(let v=0;v<=s;v++)h.x=T/t,h.y=v/s,p.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new yc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Pr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Td(s))s.isRenderTargetTexture?(gt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Td(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function jn(n){let e={};for(let t=0;t<n.length;t++){let i=Pr(n[t]);for(let s in i)e[s]=i[s]}return e}function Td(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Wm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function ju(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var Us={clone:Pr,merge:jn},Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,tn=class extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Pr(e.uniforms),this.uniformsGroups=Wm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Ue().setHex(s.value);break;case"v2":this.uniforms[i].value=new we().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Tt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ot().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ba=class extends tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vh,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Sc=class extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bc=class extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ra(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Xs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ec=class extends Xs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vu,endingEnd:vu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yu:r=e,o=2*t-i;break;case Mu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case yu:a=e,l=2*i-t;break;case Mu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let h=(i-t)*.5,d=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(l-i),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,d=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,x=_*g,c=-u*x+2*u*_-u*g,M=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-p)*x+(1.5+p)*_+.5*g,v=p*x-p*_;for(let S=0;S!==o;++S)r[S]=c*a[d+S]+M*a[h+S]+T*a[l+S]+v*a[f+S];return r}},Tc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,d=(i-t)/(s-t),f=1-d;for(let u=0;u!==o;++u)r[u]=a[h+u]*f+a[l+u]*d;return r}},wc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ac=class extends Xs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,h=l-o,d=this.inTangents,f=this.outTangents;if(!d||!f){let g=(i-t)/(s-t),_=1-g;for(let x=0;x!==o;++x)r[x]=a[h+x]*_+a[l+x]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[h+g],x=a[l+g],c=p*u+g*2,M=f[c],T=f[c+1],v=e*u+g*2,S=d[v],E=d[v+1],m=Zm(i,t,M,S,s);r[g]=yp(m,_,T,E,x)}return r}};function yp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ym(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Zm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=yp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ym(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ra(t,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ra(e.times,Array),values:ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Jl(e.settings)&&(i.settings={inTangents:ra(e.settings.inTangents,Array),outTangents:ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ac(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case cc:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break;case _u:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return gt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return cc;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return _u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Jl(this.settings)&&(wd(this.settings.inTangents,e),wd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Jl(this.settings)&&(Ad(this.settings.inTangents,e),Ad(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&F0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){_t("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=e[o],d=e[o+1];if(h!==d&&(o!==1||h!==e[0]))if(s)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let g=0;g!==i;++g){let _=t[f+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)t[l+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Ad(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=cc;var qs=class extends vi{constructor(e,t,i){super(e,t,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=oo;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Rc.prototype.ValueTypeName="color";var Cc=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Cc.prototype.ValueTypeName="number";var Pc=class extends Xs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),h=e*o;for(let d=h+o;h!==d;h+=4)Wn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Po=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends vi{constructor(e,t,i){super(e,t,i)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=oo;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends vi{constructor(e,t,i,s){super(e,t,i,s)}};Ic.prototype.ValueTypeName="vector";var Lc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,f){return h.push(d,f),this},this.removeHandler=function(d){let f=h.indexOf(d);return f!==-1&&h.splice(f,2),this},this.getHandler=function(d){for(let f=0,u=h.length;f<u;f+=2){let p=h[f],g=h[f+1];if(p.global&&(p.lastIndex=0),p.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mp=new Lc,Dc=class{constructor(e){this.manager=e!==void 0?e:Mp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ea=class extends Yn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Vi=class extends Ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xu=new Ot,Rd=new J,Cd=new J,Io=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rd),Cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===ha||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},$l=new J,Kl=new Wn,$i=new J,Lo=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose($l,Kl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose($l,Kl,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($l,Kl,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new J,Pd=new we,Id=new we,gn=class extends Lo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-e/Vs.z)}getViewSize(e,t){return this.getViewBounds(e,Pd,Id),t.subVectors(Id,Pd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wu=class extends Io{constructor(){super(new gn(90,1,.5,500)),this.isPointLightShadow=!0}},On=class extends Ea{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new wu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Er=class extends Lo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Au=class extends Io{constructor(){super(new Er(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ai=class extends Ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new Au}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var aa=-90,oa=1,Ta=class extends Yn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new gn(aa,oa,e,t);s.layers=this.layers,this.add(s);let r=new gn(aa,oa,e,t);r.layers=this.layers,this.add(r);let a=new gn(aa,oa,e,t);a.layers=this.layers,this.add(a);let o=new gn(aa,oa,e,t);o.layers=this.layers,this.add(o);let l=new gn(aa,oa,e,t);l.layers=this.layers,this.add(l);let h=new gn(aa,oa,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let h of t)this.remove(h);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,d]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(f,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Nc=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Do=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Jm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Jm(){this._document.hidden===!1&&this.reset()}var ef="\\[\\]\\.:\\/",$m=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",Km="[^"+ef.replace("\\.","")+"]",Qm=/((?:WC+[\/:])*)/.source.replace("WC",tf),jm=/(WCOD+)?/.source.replace("WCOD",Km),eg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),tg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),ng=new RegExp("^"+Qm+jm+eg+tg+"$"),ig=["material","materials","bones","map"],Ql=["__proto__","constructor","prototype"],Ru=class{constructor(e,t,i){let s=i||mn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},mn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($m,"")}static parseTrackName(e){let t=ng.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ig.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){gt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ql.includes(i)||Ql.includes(t.objectIndex)||Ql.includes(s)||Ql.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=t.objectIndex;switch(i){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(h!==void 0){if(e[h]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Ru;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qy=new Float32Array(1);var Cu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function nf(n,e,t,i){let s=sg(i);switch(t){case Gu:return n*e;case Hc:return n*e/s.components*s.byteLength;case zc:return n*e/s.components*s.byteLength;case $s:return n*e*2/s.components*s.byteLength;case kc:return n*e*2/s.components*s.byteLength;case Vu:return n*e*3/s.components*s.byteLength;case Xi:return n*e*4/s.components*s.byteLength;case Gc:return n*e*4/s.components*s.byteLength;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wc:case qc:return Math.max(n,16)*Math.max(e,8)/4;case Vc:case Xc:return Math.max(n,8)*Math.max(e,8)/2;case Yc:case Zc:case $c:case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:case qo:case Qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case th:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case nh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ih:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case sh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case rh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ah:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case oh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ch:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case uh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case fh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case dh:case ph:case mh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gh:case xh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Yo:case _h:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function sg(n){switch(n){case ui:case Ou:return{byteLength:1,components:1};case Ra:case Hu:case Cn:return{byteLength:2,components:1};case Bc:case Oc:return{byteLength:2,components:4};case Wi:case Fc:case li:return{byteLength:4,components:1};case zu:case ku:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?gt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Vp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function cg(n){let e=new WeakMap;function t(l,h){let d=l.array,f=l.usage,u=d.byteLength,p=n.createBuffer();n.bindBuffer(h,p),n.bufferData(h,d,f),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)g=n.HALF_FLOAT;else if(d instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:p,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,h,d){let f=h.array,u=h.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,f);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let _=u[p],x=u[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let x=u[g];n.bufferSubData(d,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(n.deleteBuffer(h.buffer),e.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,h),d.version=l.version}}return{get:r,remove:a,update:o}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$g=`#ifdef USE_GRADIENTMAP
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
}`,Kg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t1=`#ifdef USE_ANISOTROPY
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
#endif`,n1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,o1=`uniform sampler2D dfgLUT;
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
}`,l1=`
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
#endif`,c1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v1=`#if defined( USE_POINTS_UV )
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
#endif`,y1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b1=`#if defined( USE_MORPHCOLORS )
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
#endif`,E1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T1=`#ifdef USE_MORPHTARGETS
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
#endif`,w1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,C1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L1=`#ifdef USE_NORMALMAP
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
#endif`,D1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J1=`float getShadowMask() {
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
}`,$1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,K1=`#ifdef USE_SKINNING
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
#endif`,Q1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ix=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#ifdef USE_TRANSMISSION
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ux=`uniform sampler2D t2D;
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
}`,fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dx=`uniform float backgroundBlurriness;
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`#include <common>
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
}`,xx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,vx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sx=`uniform float scale;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#include <common>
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
}`,Tx=`uniform vec3 diffuse;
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
}`,wx=`#define LAMBERT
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
}`,Ax=`#define LAMBERT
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
}`,Rx=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Px=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Lx=`#define PHONG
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
}`,Dx=`#define PHONG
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
}`,Nx=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Fx=`#define TOON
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
}`,Bx=`#define TOON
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
}`,Ox=`uniform float size;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,zx=`#include <common>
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
}`,kx=`uniform vec3 color;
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
}`,Gx=`uniform float rotation;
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
}`,Vx=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:fg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:_g,batching_vertex:vg,begin_vertex:yg,beginnormal_vertex:Mg,bsdfs:Sg,iridescence_fragment:bg,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:wg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Pg,color_pars_vertex:Ig,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Bg,emissivemap_pars_fragment:Og,colorspace_fragment:Hg,colorspace_pars_fragment:zg,envmap_fragment:kg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Vg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:t1,envmap_vertex:Xg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:Jg,gradientmap_pars_fragment:$g,lightmap_pars_fragment:Kg,lights_lambert_fragment:Qg,lights_lambert_pars_fragment:jg,lights_pars_begin:e1,lights_toon_fragment:n1,lights_toon_pars_fragment:i1,lights_phong_fragment:s1,lights_phong_pars_fragment:r1,lights_physical_fragment:a1,lights_physical_pars_fragment:o1,lights_fragment_begin:l1,lights_fragment_maps:c1,lights_fragment_end:h1,lightprobes_pars_fragment:u1,logdepthbuf_fragment:f1,logdepthbuf_pars_fragment:d1,logdepthbuf_pars_vertex:p1,logdepthbuf_vertex:m1,map_fragment:g1,map_pars_fragment:x1,map_particle_fragment:_1,map_particle_pars_fragment:v1,metalnessmap_fragment:y1,metalnessmap_pars_fragment:M1,morphinstance_vertex:S1,morphcolor_vertex:b1,morphnormal_vertex:E1,morphtarget_pars_vertex:T1,morphtarget_vertex:w1,normal_fragment_begin:A1,normal_fragment_maps:R1,normal_pars_fragment:C1,normal_pars_vertex:P1,normal_vertex:I1,normalmap_pars_fragment:L1,clearcoat_normal_fragment_begin:D1,clearcoat_normal_fragment_maps:N1,clearcoat_pars_fragment:U1,iridescence_pars_fragment:F1,opaque_fragment:B1,packing:O1,premultiplied_alpha_fragment:z1,project_vertex:k1,dithering_fragment:G1,dithering_pars_fragment:V1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:J1,skinbase_vertex:$1,skinning_pars_vertex:K1,skinning_vertex:Q1,skinnormal_vertex:j1,specularmap_fragment:ex,specularmap_pars_fragment:tx,tonemapping_fragment:nx,tonemapping_pars_fragment:ix,transmission_fragment:sx,transmission_pars_fragment:rx,uv_pars_fragment:ax,uv_pars_vertex:ox,uv_vertex:lx,worldpos_vertex:cx,background_vert:hx,background_frag:ux,backgroundCube_vert:fx,backgroundCube_frag:dx,cube_vert:px,cube_frag:mx,depth_vert:gx,depth_frag:xx,distance_vert:_x,distance_frag:vx,equirect_vert:yx,equirect_frag:Mx,linedashed_vert:Sx,linedashed_frag:bx,meshbasic_vert:Ex,meshbasic_frag:Tx,meshlambert_vert:wx,meshlambert_frag:Ax,meshmatcap_vert:Rx,meshmatcap_frag:Cx,meshnormal_vert:Px,meshnormal_frag:Ix,meshphong_vert:Lx,meshphong_frag:Dx,meshphysical_vert:Nx,meshphysical_frag:Ux,meshtoon_vert:Fx,meshtoon_frag:Bx,points_vert:Ox,points_frag:Hx,shadow_vert:zx,shadow_frag:kx,sprite_vert:Gx,sprite_frag:Vx},Ko=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new tn({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dn,blending:Is});r.uniforms.tEquirect.value=t;let a=new He(s,r),o=t.minFilter;return t.minFilter===Rr&&(t.minFilter=qn),new Ta(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Eh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new He(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ls||e.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Th(n,e,t){return new Ko(n,{minFilter:Rr,generateMipmaps:e,type:Cn,colorSpace:lo,depthBuffer:t})}function Ia(n,e,t){return new tn({name:n,uniforms:e,vertexShader:Ut.cube_vert,fragmentShader:t,side:Dn,blending:Is,depthTest:!1,depthWrite:!1})}function Sp(n){return Ia(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bp(n){return Ia(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wx=256,Ep=256,Xx=512,af=class{constructor(e){this._cubeMapGenerator=new Eh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Zo(6/r),16),Wx),o=Math.min(2*a,Ep),l=2/o,h=2/a,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Th(a,!1,!1),i.texture.minFilter=qn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qx());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(d*d),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ls||e.mapping===Js?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Zo(s),Ep),Xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Th(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qx(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var it={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},ls={basic:{uniforms:jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ue(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:jn([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:jn([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:jn([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Ue(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:jn([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:jn([it.points,it.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:jn([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:jn([it.common,it.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:jn([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:jn([it.sprite,it.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:jn([it.common,it.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:jn([it.lights,it.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};ls.physical={uniforms:jn([ls.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Sh={r:0,b:0,g:0},Yx=new Ot,Wp=new Tt;Wp.set(-1,0,0,0,1,0,0,0,1);function Zx(n,e,t,i,s,r){let a=new Ue(0),o=s===!0?0:1,l,h,d=null,f=0,u=null,p=new WeakMap,g=null;function _(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let m=E.mapping;(m===Ls||m===Js||m===zo||m===ko)&&S.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(S):E=e.get(E)}return E}function x(S){let E=S.background,m=p.get(S);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(S,m));let b=S.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==b){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new af(n)),m.renderTarget=g.fromTexture(E,b,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function c(S){let E=!1,m=_(S);m===null?T(a,o):m&&m.isColor&&(T(m,1),E=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(S,E){let m=_(E);m&&m.isCubeTexture?(h===void 0&&(h=new He(new In(1,1,1),new tn({name:"BackgroundCubeMaterial",uniforms:Pr(ls.backgroundCube.uniforms),vertexShader:ls.backgroundCube.vertexShader,fragmentShader:ls.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wp),h.material.toneMapped=Gt.getTransfer(m.colorSpace)!==jt,(d!==m||f!==m.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,d=m,f=m.version,u=n.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new He(new $t(2,2),new tn({name:"BackgroundMaterial",uniforms:Pr(ls.background.uniforms),vertexShader:ls.background.vertexShader,fragmentShader:ls.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(m.colorSpace)!==jt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(d!==m||f!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,d=m,f=m.version,u=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,E){S.getRGB(Sh,ju(n)),t.buffers.color.setClear(Sh.r,Sh.g,Sh.b,E,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,T(a,o)},render:c,addToRenderList:M,dispose:v}}function Jx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(D,N,I,k,W){let P=!1,F=f(D,k,I,N);r!==F&&(r=F,h(r.object)),P=p(D,k,I,W),P&&g(D,k,I,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,v(D,N,I,k),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return n.createVertexArray()}function h(D){return n.bindVertexArray(D)}function d(D){return n.deleteVertexArray(D)}function f(D,N,I,k){let W=k.wireframe===!0,P=i[N.id];P===void 0&&(P={},i[N.id]=P);let F=D.isInstancedMesh===!0?D.id:0,$=P[F];$===void 0&&($={},P[F]=$);let Z=$[I.id];Z===void 0&&(Z={},$[I.id]=Z);let ne=Z[W];return ne===void 0&&(ne=u(l()),Z[W]=ne),ne}function u(D){let N=[],I=[],k=[];for(let W=0;W<t;W++)N[W]=0,I[W]=0,k[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:I,attributeDivisors:k,object:D,attributes:{},index:null}}function p(D,N,I,k){let W=r.attributes,P=N.attributes,F=0,$=I.getAttributes();for(let Z in $)if($[Z].location>=0){let oe=W[Z],ue=P[Z];if(ue===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(ue=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(ue=D.instanceColor)),oe===void 0||oe.attribute!==ue||ue&&oe.data!==ue.data)return!0;F++}return r.attributesNum!==F||r.index!==k}function g(D,N,I,k){let W={},P=N.attributes,F=0,$=I.getAttributes();for(let Z in $)if($[Z].location>=0){let oe=P[Z];oe===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor));let ue={};ue.attribute=oe,oe&&oe.data&&(ue.data=oe.data),W[Z]=ue,F++}r.attributes=W,r.attributesNum=F,r.index=k}function _(){let D=r.newAttributes;for(let N=0,I=D.length;N<I;N++)D[N]=0}function x(D){c(D,0)}function c(D,N){let I=r.newAttributes,k=r.enabledAttributes,W=r.attributeDivisors;I[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),W[D]!==N&&(n.vertexAttribDivisor(D,N),W[D]=N)}function M(){let D=r.newAttributes,N=r.enabledAttributes;for(let I=0,k=N.length;I<k;I++)N[I]!==D[I]&&(n.disableVertexAttribArray(I),N[I]=0)}function T(D,N,I,k,W,P,F){F===!0?n.vertexAttribIPointer(D,N,I,W,P):n.vertexAttribPointer(D,N,I,k,W,P)}function v(D,N,I,k){_();let W=k.attributes,P=I.getAttributes(),F=N.defaultAttributeValues;for(let $ in P){let Z=P[$];if(Z.location>=0){let ne=W[$];if(ne===void 0&&($==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),$==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let oe=ne.normalized,ue=ne.itemSize,Q=e.get(ne);if(Q===void 0)continue;let z=Q.buffer,te=Q.type,fe=Q.bytesPerElement,me=te===n.INT||te===n.UNSIGNED_INT||ne.gpuType===Fc;if(ne.isInterleavedBufferAttribute){let de=ne.data,Ee=de.isInterleavedBuffer===!0?de.stride:de.itemSize,Xe=ne.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Y=0;Y<Z.locationSize;Y++)c(Z.location+Y,de.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Y=0;Y<Z.locationSize;Y++)x(Z.location+Y);n.bindBuffer(n.ARRAY_BUFFER,z);for(let Y=0;Y<Z.locationSize;Y++)T(Z.location+Y,ue/Z.locationSize,te,oe,Ee*fe,(Xe+ue/Z.locationSize*Y)*fe,me)}else{if(ne.isInstancedBufferAttribute){for(let de=0;de<Z.locationSize;de++)c(Z.location+de,ne.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let de=0;de<Z.locationSize;de++)x(Z.location+de);n.bindBuffer(n.ARRAY_BUFFER,z);for(let de=0;de<Z.locationSize;de++)T(Z.location+de,ue/Z.locationSize,te,oe,ue*fe,ue/Z.locationSize*de*fe,me)}}else if(F!==void 0){let oe=F[$];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(Z.location,oe);break;case 3:n.vertexAttrib3fv(Z.location,oe);break;case 4:n.vertexAttrib4fv(Z.location,oe);break;default:n.vertexAttrib1fv(Z.location,oe)}}}}M()}function S(){L();for(let D in i){let N=i[D];for(let I in N){let k=N[I];for(let W in k){let P=k[W];for(let F in P)d(P[F].object),delete P[F];delete k[W]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let N=i[D.id];for(let I in N){let k=N[I];for(let W in k){let P=k[W];for(let F in P)d(P[F].object),delete P[F];delete k[W]}}delete i[D.id]}function m(D){for(let N in i){let I=i[N];for(let k in I){let W=I[k];if(W[D.id]===void 0)continue;let P=W[D.id];for(let F in P)d(P[F].object),delete P[F];delete W[D.id]}}}function b(D){for(let N in i){let I=i[N],k=D.isInstancedMesh===!0?D.id:0,W=I[k];if(W!==void 0){for(let P in W){let F=W[P];for(let $ in F)d(F[$].object),delete F[$];delete W[P]}delete I[k],Object.keys(I).length===0&&delete i[N]}}}function L(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function $x(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),t.update(h,i,d))}function o(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let u=0;for(let p=0;p<d;p++)u+=h[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Kx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Xi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ui&&m!==li&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=l(h);d!==h&&(gt("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&gt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&gt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),c=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:c,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:v,maxSamples:S,samples:E}}function Qx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Oi,o=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||s;return s=u,i=f.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=d(f,u,0)},this.setState=function(f,u,p){let g=f.clippingPlanes,_=f.clipIntersection,x=f.clipShadows,c=n.get(f);if(!s||g===null||g.length===0||r&&!x)r?d(null):h();else{let M=r?0:i,T=M*4,v=c.clippingState||null;l.value=v,v=d(g,u,T,p);for(let S=0;S!==T;++S)v[S]=t[S];c.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(f,u,p,g){let _=f!==null?f.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let c=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<c)&&(x=new Float32Array(c));for(let T=0,v=p;T!==_;++T,v+=4)a.copy(f[T]).applyMatrix4(M,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Tp=256,jx=3,e_=20,Xp=256,qp=16,t_=3,n_=new J,i_=new Ue,Pa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Eh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=n_}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(i_));let x=new Ta(i,s,d);return x.position.copy(o),x.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tp,Zo(e))}_fromTexture(e,t){e.mapping===Ls||e.mapping===Js?this._setSize(e.image.length===0?Tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Th(e,!1,!1),i=Math.log2(e)-jx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Th(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=s_(),this._integrationMaterial=r_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/qp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-t_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Xp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=a_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function s_(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Xp}u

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
	`)}function r_(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:qp}},`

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
	`)}function a_(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e_}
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
	`)}function o_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===zo||p===ko)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ko(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",h),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===zo||p===ko,_=p===Ls||p===Js;if(g||_){let x=t.get(u),c=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==c)return i===null&&(i=new Pa(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Pa(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",d),x.texture):null}}}return u}function o(u,p){return p===zo?u.mapping=Ls:p===ko&&(u.mapping=Js),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function h(u){let p=u.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(u){let p=u.target;p.removeEventListener("dispose",d);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function l_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Qi("WebGLRenderer: "+i+" extension not supported."),s}}}function c_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function h(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function d(g){let _=g.attributes;for(let x in _)e.update(_[x],n.ARRAY_BUFFER)}function f(g){let _=g.index,x=g.attributes.position,c=0;if(x===void 0)return;let M=_!==null?_.count:x.count-1,T=x.count>=65535?xr:gr,v=new T(Math.ceil(M/3)*6,1),S=v.array;if(_!==null){let m=_.array;c=_.version;for(let b=0,L=0;b<M;b+=3){let R=m[b+0],D=m[b+1],N=m[b+2];S[L++]=R,S[L++]=D,S[L++]=D,S[L++]=N,S[L++]=N,S[L++]=R}}else{c=x.version;for(let m=0,b=0;m<M;m+=3){let L=m+0,R=m+1,D=m+2;S[b++]=L,S[b++]=R,S[b++]=R,S[b++]=D,S[b++]=D,S[b++]=L}}v.version=c;let E=r.get(g);E&&e.remove(E),r.set(g,v)}function u(g){let _=r.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:h,update:d,getWireframeAttribute:u,dispose:p}}function h_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*a),t.update(u,i,1)}function h(f,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,f*a,p),t.update(u,i,p))}function d(f,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function u_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function f_(n,e,t){let i=new WeakMap,s=new cn;function r(a,o,l){let h=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=d!==void 0?d.length:0,u=i.get(o);if(u===void 0||u.count!==f){let L=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>e.maxTextureSize&&(S=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*S*4*f),m=new fo(E,v,S,f);m.type=li,m.needsUpdate=!0;let b=T*4;for(let R=0;R<f;R++){let D=x[R],N=c[R],I=M[R],k=v*S*4*R;for(let W=0;W<D.count;W++){let P=W*b;p===!0&&(s.fromBufferAttribute(D,W),E[k+P+0]=s.x,E[k+P+1]=s.y,E[k+P+2]=s.z,E[k+P+3]=0),g===!0&&(s.fromBufferAttribute(N,W),E[k+P+4]=s.x,E[k+P+5]=s.y,E[k+P+6]=s.z,E[k+P+7]=0),_===!0&&(s.fromBufferAttribute(I,W),E[k+P+8]=s.x,E[k+P+9]=s.y,E[k+P+10]=s.z,E[k+P+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new we(v,S)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<h.length;_++)p+=h[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function d_(n,e,t,i,s){let r=new WeakMap;function a(h){let d=s.render.frame,f=h.geometry,u=e.get(h,f);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let p=h.skeleton;r.get(p)!==d&&(p.update(),r.set(p,d))}return u}function o(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}var p_={[No]:"LINEAR_TONE_MAPPING",[Uo]:"REINHARD_TONE_MAPPING",[Fo]:"CINEON_TONE_MAPPING",[Bo]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Ar]:"NEUTRAL_TONE_MAPPING",[Oo]:"CUSTOM_TONE_MAPPING"};function m_(n,e,t,i,s,r){let a=new yn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,d=new vt;d.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new st([0,2,0,0,2,0],2));let f=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(d,f),p=new Er(-1,1,1,-1,0,1),g=null,_=null,x=!1,c,M=null,T=[],v=!1,S=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let b=0;b<T.length;b++){let L=T[b];L.setSize&&L.setSize(E,m)}},this.setEffects=function(E){T=E,v=T.length>0&&T[0].isRenderPass===!0;let m=a.width,b=a.height;T.length>0&&o===null&&(o=new yn(m,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new yn(m,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Cs(m,b),r===!0&&(h.format=as,h.type=Cr)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<T.length;R++){let D=T[R];D.setSize&&D.setSize(m,b),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(E,m){if(x||E.toneMapping===rs&&T.length===0)return!1;if(M=m,m!==null){let b=m.width,L=m.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return v===!1&&E.setRenderTarget(a),c=E.toneMapping,E.toneMapping=rs,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=c,x=!0;let m=performance.now(),b=(m-S)/1e3;S=m;let L=a,R=o;for(let D=0;D<T.length;D++){let N=T[D];N.enabled!==!1&&(N.render(E,R,L,b),N.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,f.defines={},Gt.getTransfer(g)===jt&&(f.defines.SRGB_TRANSFER="");let D=p_[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(M),E.render(u,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),f.dispose()}}var Yp=new Pn,Zp=new Cs(1,1),Jp=new yo(1),$p=new fo,Kp=new fc,Qp=new vo,wp=[],Ap=[],Rp=new Float32Array(16),Cp=new Float32Array(9),Pp=new Float32Array(4);function La(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=wp[s];if(r===void 0&&(r=new Float32Array(s),wp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Hn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ah(n,e){let t=Ap[e];t===void 0&&(t=new Int32Array(e),Ap[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function g_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;n.uniform2fv(this.addr,e),zn(t,e)}}function __(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;n.uniform3fv(this.addr,e),zn(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;n.uniform4fv(this.addr,e),zn(t,e)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Hn(t,i))return;Pp.set(i),n.uniformMatrix2fv(this.addr,!1,Pp),zn(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Hn(t,i))return;Cp.set(i),n.uniformMatrix3fv(this.addr,!1,Cp),zn(t,i)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Hn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Hn(t,i))return;Rp.set(i),n.uniformMatrix4fv(this.addr,!1,Rp),zn(t,i)}}function b_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;n.uniform2iv(this.addr,e),zn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;n.uniform3iv(this.addr,e),zn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;n.uniform4iv(this.addr,e),zn(t,e)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;n.uniform2uiv(this.addr,e),zn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;n.uniform3uiv(this.addr,e),zn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;n.uniform4uiv(this.addr,e),zn(t,e)}}function Rh(n){return n.version===0&&(n.compareFunction=qu,n.needsUpdate=!0),n}function I_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rh(Zp):r=Yp,t.setTexture2D(e||r,s)}function L_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Kp,s)}function D_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rh(Jp):r=Qp,t.setTextureCube(e||r,s)}function N_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$p,s)}function U_(n){switch(n){case 5126:return g_;case 35664:return x_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return E_;case 35668:case 35672:return T_;case 35669:case 35673:return w_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}function F_(n,e){n.uniform1fv(this.addr,e)}function B_(n,e){let t=La(e,this.size,2);n.uniform2fv(this.addr,t)}function O_(n,e){let t=La(e,this.size,3);n.uniform3fv(this.addr,t)}function H_(n,e){let t=La(e,this.size,4);n.uniform4fv(this.addr,t)}function z_(n,e){let t=La(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function k_(n,e){let t=La(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function G_(n,e){let t=La(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function V_(n,e){n.uniform1iv(this.addr,e)}function W_(n,e){n.uniform2iv(this.addr,e)}function X_(n,e){n.uniform3iv(this.addr,e)}function q_(n,e){n.uniform4iv(this.addr,e)}function Y_(n,e){n.uniform1uiv(this.addr,e)}function Z_(n,e){n.uniform2uiv(this.addr,e)}function J_(n,e){n.uniform3uiv(this.addr,e)}function $_(n,e){n.uniform4uiv(this.addr,e)}function K_(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Hn(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rh(Zp):a=Yp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Q_(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Hn(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Kp,r[a])}function j_(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Hn(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rh(Jp):a=Qp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ev(n,e,t){let i=this.cache,s=e.length,r=Ah(t,s);Hn(i,r)||(n.uniform1iv(this.addr,r),zn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$p,r[a])}function tv(n){switch(n){case 5126:return F_;case 35664:return B_;case 35665:return O_;case 35666:return H_;case 35674:return z_;case 35675:return k_;case 35676:return G_;case 5124:case 35670:return V_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return J_;case 36296:return $_;case 35678:case 36198:case 36298:case 36306:case 35682:return K_;case 35679:case 36299:case 36307:return Q_;case 35680:case 36300:case 36308:case 36293:return j_;case 36289:case 36303:case 36311:case 36292:return ev}}var of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}},lf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tv(t.type)}},cf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},sf=/(\w+)(\])?(\[|\.)?/g;function Ip(n,e){n.seq.push(e),n.map[e.id]=e}function nv(n,e,t){let i=n.name,s=i.length;for(sf.lastIndex=0;;){let r=sf.exec(i),a=sf.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Ip(t,h===void 0?new of(o,n,e):new lf(o,n,e));break}else{let f=t.map[o];f===void 0&&(f=new cf(o),Ip(t,f)),t=f}}}var Ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);nv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Lp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var iv=37297,sv=0;function rv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Dp=new Tt;function av(n){Gt._getMatrix(Dp,Gt.workingColorSpace,n);let e=`mat3( ${Dp.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(n)){case co:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return gt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Np(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+rv(n.getShaderSource(e),o)}else return r}function ov(n,e){let t=av(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lv={[No]:"Linear",[Uo]:"Reinhard",[Fo]:"Cineon",[Bo]:"ACESFilmic",[Ho]:"AgX",[Ar]:"Neutral",[Oo]:"Custom"};function cv(n,e){let t=lv[e];return t===void 0?(gt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var bh=new J;function hv(){Gt.getLuminanceCoefficients(bh);let n=bh.x.toFixed(4),e=bh.y.toFixed(4),t=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function fv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function dv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function $o(n){return n!==""}function Up(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var pv=/^[ \t]*#include +<([\w\d./]+)>/gm;function hf(n){return n.replace(pv,mv)}function mv(n,e){let t=Ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hf(t)}var gv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bp(n){return n.replace(gv,xv)}function xv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Op(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var _v={[Tr]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function vv(n){return _v[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yv={[Js]:"ENVMAP_MODE_REFRACTION"};function Mv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sv={[Uu]:"ENVMAP_BLENDING_MULTIPLY",[jd]:"ENVMAP_BLENDING_MIX",[ep]:"ENVMAP_BLENDING_ADD"};function bv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[n.combine]||"ENVMAP_BLENDING_NONE"}function Ev(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=vv(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=Mv(t),f=bv(t),u=uv(t),p=fv(r),g=s.createProgram(),_,x,c=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($o).join(`
`),x.length>0&&(x+=`
`)):(_=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),x=[Op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rs?"#define TONE_MAPPING":"",t.toneMapping!==rs?Ut.tonemapping_pars_fragment:"",t.toneMapping!==rs?cv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,ov("linearToOutputTexel",t.outputColorSpace),hv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),a=hf(a),a=Up(a,t),a=Fp(a,t),o=hf(o),o=Up(o,t),o=Fp(o,t),a=Bp(a),o=Bp(o),t.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===Zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=c+_+a,T=c+x+o,v=Lp(s,s.VERTEX_SHADER,M),S=Lp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,v),s.attachShader(g,S),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(v)||"",I=s.getShaderInfoLog(S)||"",k=D.trim(),W=N.trim(),P=I.trim(),F=!0,$=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,S);else{let Z=Np(s,v,"vertex"),ne=Np(s,S,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Z+`
`+ne)}else k!==""?gt("WebGLProgram: Program Info Log:",k):(W===""||P==="")&&($=!1);$&&(R.diagnostics={runnable:F,programLog:k,vertexShader:{log:W,prefix:_},fragmentShader:{log:P,prefix:x}})}s.deleteShader(v),s.deleteShader(S),m=new Ca(s,g),b=dv(s,g)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,iv)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var Tv=0,uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ff(e),t.set(e,i)),i}},ff=class{constructor(e){this.id=Tv++,this.code=e,this.usedTimes=0}};function wv(n){return n===$s||n===qo||n===Yo}function Av(n,e,t,i,s,r){let a=new po,o=new uf,l=new Set,h=[],d=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,b,L,R,D,N){let I=R.fog,k=D.geometry,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||W,P),$=u[m.type],Z=i.precision;m.precision!==null&&(Z=i.getMaxPrecision(m.precision),Z!==m.precision&&gt("WebGLProgram.getParameters:",m.precision,"not supported, using",Z,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,oe=ne!==void 0?ne.length:0,ue=0;k.morphAttributes.position!==void 0&&(ue=1),k.morphAttributes.normal!==void 0&&(ue=2),k.morphAttributes.color!==void 0&&(ue=3);let Q,z,te,fe;if($){let $e=ls[$];Q=$e.vertexShader,z=$e.fragmentShader}else{Q=m.vertexShader,z=m.fragmentShader;let $e=o.getVertexShaderStage(m),Pt=o.getFragmentShaderStage(m);o.update(m,$e,Pt),te=$e.id,fe=Pt.id}let me=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),Ee=D.isInstancedMesh===!0,Xe=D.isBatchedMesh===!0,Y=!!m.map,q=!!m.matcap,he=!!F,j=he&&F.isPMREMTexture===!0,B=!!m.aoMap,H=!!m.lightMap,ie=!!m.bumpMap&&m.wireframe===!1,ee=!!m.normalMap,le=!!m.displacementMap,pe=!!m.emissiveMap,Te=!!m.metalnessMap,ze=!!m.roughnessMap,ot=m.anisotropy>0,ce=m.clearcoat>0,nn=m.diffuseRoughness>0,It=m.dispersion>0,sn=m.retroreflectivity>0,Ge=m.iridescence>0,pn=m.sheen>0,et=m.transmission>0,tt=ot&&!!m.anisotropyMap,O=ce&&!!m.clearcoatMap,C=ce&&!!m.clearcoatNormalMap,xe=ce&&!!m.clearcoatRoughnessMap,Oe=nn&&!!m.diffuseRoughnessMap,ye=Ge&&!!m.iridescenceMap,We=Ge&&!!m.iridescenceThicknessMap,Ye=pn&&!!m.sheenColorMap,Ae=pn&&!!m.sheenRoughnessMap,Ie=!!m.specularMap,qe=!!m.specularColorMap,ct=!!m.specularIntensityMap,re=et&&!!m.transmissionMap,Re=et&&!!m.thicknessMap,Ne=!!m.gradientMap,ke=!!m.alphaMap,Ze=m.alphaTest>0,Je=!!m.alphaHash,xt=!!m.extensions,Fe=rs;m.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let Rt=j?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ft={shaderID:$,shaderType:m.type,shaderName:m.name,vertexShader:Q,fragmentShader:z,defines:m.defines,customVertexShaderID:te,customFragmentShaderID:fe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Z,batching:Xe,batchingColor:Xe&&D._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&D.instanceColor!==null,instancingMorph:Ee&&D.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Y,matcap:q,envMap:he,envMapMode:he&&F.mapping,envMapPMREM:j,envMapMaxLod:j?Rt.length-1:null,envMapSize:j?Rt[0].width:null,aoMap:B,lightMap:H,bumpMap:ie,normalMap:ee,displacementMap:le,emissiveMap:pe,normalMapObjectSpace:ee&&m.normalMapType===ip,normalMapTangentSpace:ee&&m.normalMapType===vh,packedNormalMap:ee&&m.normalMapType===vh&&wv(m.normalMap.format),metalnessMap:Te,roughnessMap:ze,anisotropy:ot,anisotropyMap:tt,clearcoat:ce,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:xe,diffuseRoughness:nn,diffuseRoughnessMap:Oe,dispersion:It,retroreflection:sn,iridescence:Ge,iridescenceMap:ye,iridescenceThicknessMap:We,sheen:pn,sheenColorMap:Ye,sheenRoughnessMap:Ae,specularMap:Ie,specularColorMap:qe,specularIntensityMap:ct,transmission:et,transmissionMap:re,thicknessMap:Re,gradientMap:Ne,opaque:m.transparent===!1&&m.blending===Aa&&m.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ze,alphaHash:Je,combine:m.combine,mapUv:Y&&p(m.map.channel),aoMapUv:B&&p(m.aoMap.channel),lightMapUv:H&&p(m.lightMap.channel),bumpMapUv:ie&&p(m.bumpMap.channel),normalMapUv:ee&&p(m.normalMap.channel),displacementMapUv:le&&p(m.displacementMap.channel),emissiveMapUv:pe&&p(m.emissiveMap.channel),metalnessMapUv:Te&&p(m.metalnessMap.channel),roughnessMapUv:ze&&p(m.roughnessMap.channel),anisotropyMapUv:tt&&p(m.anisotropyMap.channel),clearcoatMapUv:O&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Oe&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:We&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ye&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&p(m.sheenRoughnessMap.channel),specularMapUv:Ie&&p(m.specularMap.channel),specularColorMapUv:qe&&p(m.specularColorMap.channel),specularIntensityMapUv:ct&&p(m.specularIntensityMap.channel),transmissionMapUv:re&&p(m.transmissionMap.channel),thicknessMapUv:Re&&p(m.thicknessMap.channel),alphaMapUv:ke&&p(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(ee||ot),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(Y||ke),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&ee===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ue,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter($e=>$e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Y&&m.map.isVideoTexture===!0&&Gt.getTransfer(m.map.colorSpace)===jt,decodeVideoTextureEmissive:pe&&m.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(m.emissiveMap.colorSpace)===jt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Wt,flipSided:m.side===Dn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:xt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&m.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ft.vertexUv1s=l.has(1),ft.vertexUv2s=l.has(2),ft.vertexUv3s=l.has(3),l.clear(),ft}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(x(b,m),c(b,m)),b.push(m.customProgramCacheKey),b.join()}function x(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function c(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let b=u[m.type],L;if(b){let R=ls[b];L=Us.clone(R.uniforms)}else L=m.uniforms;return L}function T(m,b){let L=d.get(b);return L!==void 0?++L.usedTimes:(L=new Ev(n,b,m,s),h.push(L),d.set(b,L)),L}function v(m){if(--m.usedTimes===0){let b=h.indexOf(m);h[b]=h[h.length-1],h.pop(),d.delete(m.cacheKey),m.destroy()}}function S(m){o.remove(m)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:v,releaseShaderCache:S,programs:h,dispose:E}}function Rv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Cv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Hp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,x,c){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:c},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=x,M.group=c),e++,M}function l(u,p,g,_,x,c,M){M.reversedDepth===!0&&(x=-x);let T=o(u,p,g,_,x,c);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function h(u,p,g,_,x,c){let M=o(u,p,g,_,x,c);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function d(u,p){t.length>1&&t.sort(u||Cv),i.length>1&&i.sort(p||Hp),s.length>1&&s.sort(p||Hp)}function f(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:f,sort:d}}function Pv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new zp,n.set(i,[a])):s>=r.length?(a=new zp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Iv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Ue};break;case"SpotLight":t={position:new J,direction:new J,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Lv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Dv=0;function Nv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Uv(n){let e=new Iv,t=Lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,r=new Ot,a=new Ot;function o(h){let d=0,f=0,u=0,p=0,g=0,_=0,x=0,c=0,M=0,T=0,v=0,S=0,E=0,m=0,b=0,L=0;h.sort(Nv);for(let D=0,N=h.length;D<N;D++){let I=h[D],k=I.color,W=I.intensity,P=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===$s?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)d+=k.r*W,f+=k.g*W,u+=k.b*W;else if(I.isSunLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,ne=t.get(I);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),i.sunShadow[g]=ne,i.sunShadowMap[g]=F;let oe=Z.getViewportCount();for(let ue=0;ue<oe;ue++)i.sunShadowMatrix[_+ue]=Z.getMatrix(ue),i.sunShadowCascade[_+ue]=Z._cascadeData[ue];_+=oe,g++}i.sun[p]=$,p++}else if(I.isDirectionalLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Z=I.shadow,ne=t.get(I);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,i.directionalShadow[x]=ne,i.directionalShadowMap[x]=F,i.directionalShadowMatrix[x]=I.shadow.matrix,S++}i.directional[x]=$,x++}else if(I.isSpotLight){let $=e.get(I);$.position.setFromMatrixPosition(I.matrixWorld),$.color.copy(k).multiplyScalar(W),$.distance=P,$.coneCos=Math.cos(I.angle),$.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),$.decay=I.decay,i.spot[M]=$;let Z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=Z.matrix,I.castShadow){let ne=t.get(I);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,i.spotShadow[M]=ne,i.spotShadowMap[M]=F,m++}M++}else if(I.isRectAreaLight){let $=e.get(I);$.color.copy(k).multiplyScalar(W),$.halfWidth.set(I.width*.5,0,0),$.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=$,T++}else if(I.isPointLight){let $=e.get(I);if($.color.copy(I.color).multiplyScalar(I.intensity),$.distance=I.distance,$.decay=I.decay,I.castShadow){let Z=I.shadow,ne=t.get(I);ne.shadowIntensity=Z.intensity,ne.shadowBias=Z.bias,ne.shadowNormalBias=Z.normalBias,ne.shadowRadius=Z.radius,ne.shadowMapSize=Z.mapSize,ne.shadowCameraNear=Z.camera.near,ne.shadowCameraFar=Z.camera.far,i.pointShadow[c]=ne,i.pointShadowMap[c]=F,i.pointShadowMatrix[c]=I.shadow.matrix,E++}i.point[c]=$,c++}else if(I.isHemisphereLight){let $=e.get(I);$.skyColor.copy(I.color).multiplyScalar(W),$.groundColor.copy(I.groundColor).multiplyScalar(W),i.hemi[v]=$,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=u;let R=i.hash;(R.sunLength!==p||R.directionalLength!==x||R.pointLength!==c||R.spotLength!==M||R.rectAreaLength!==T||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==S||R.numPointShadows!==E||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=x,i.spot.length=M,i.rectArea.length=T,i.point.length=c,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,R.sunLength=p,R.directionalLength=x,R.pointLength=c,R.spotLength=M,R.rectAreaLength=T,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=S,R.numPointShadows=E,R.numSpotShadows=m,R.numSpotMaps=b,i.version=Dv++)}function l(h,d){let f=0,u=0,p=0,g=0,_=0,x=0,c=d.matrixWorldInverse;for(let M=0,T=h.length;M<T;M++){let v=h[M];if(v.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(c),f++}else if(v.isDirectionalLight){let S=i.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(c),u++}else if(v.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(c),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(c),g++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(c),a.identity(),r.copy(v.matrixWorld),r.premultiply(c),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=i.point[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(c),p++}else if(v.isHemisphereLight){let S=i.hemi[x];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(c),x++}}}return{setup:o,setupView:l,state:i}}function kp(n){let e=new Uv(n),t=[],i=[],s=[];function r(f){d.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){i.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function h(f){e.setupView(t,f)}let d={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Fv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new kp(n),e.set(s,[o])):r>=a.length?(o=new kp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Bv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ov=`uniform sampler2D shadow_pass;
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
}`,Hv=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],zv=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Gp=new Ot,Jo=new J,rf=new J;function kv(n,e,t){let i=new Ws,s=new we,r=new we,a=new cn,o=new Sc,l=new bc,h={},d=t.maxTextureSize,f={[Zs]:Dn,[Dn]:Zs,[Wt]:Wt},u=new tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:Bv,fragmentShader:Ov}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new vt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let c=this.type;this.render=function(E,m,b){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Nd&&(gt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Is),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let I=c!==this.type;I&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(W=>W.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,W=E.length;k<W;k++){let P=E[k],F=P.shadow;if(F===void 0){gt("WebGLShadowMap:",P,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let $=F.getFrameExtents();s.multiply($),r.copy(F.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,F.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,F.mapSize.y=r.y));let Z=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=Z,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===wa){if(P.isPointLight){gt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new yn(s.x,s.y,{format:$s,type:Cn,minFilter:qn,magFilter:qn,generateMipmaps:!1}),F.map.texture.name=P.name+".shadowMap",F.map.depthTexture=new Cs(s.x,s.y,li),F.map.depthTexture.name=P.name+".shadowMapDepth",F.map.depthTexture.format=es,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=wn,F.map.depthTexture.magFilter=wn}else P.isPointLight?(F.map=new Ko(s.x),F.map.depthTexture=new yo(s.x,Wi)):(F.map=new yn(s.x,s.y),F.map.depthTexture=new Cs(s.x,s.y,Wi)),F.map.depthTexture.name=P.name+".shadowMap",F.map.depthTexture.format=es,this.type===Tr?(F.map.depthTexture.compareFunction=Z?Xu:Wu,F.map.depthTexture.minFilter=qn,F.map.depthTexture.magFilter=qn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=wn,F.map.depthTexture.magFilter=wn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let ne=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();P.isPointLight!==!0&&F.updateMatrices(P,b);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let ue=0;ue<ne;ue++){let Q=F.getCamera(ue);if(P.isPointLight){let z=F.camera,te=F.matrix,fe=P.distance||z.far;fe!==z.far&&(z.far=fe,z.updateProjectionMatrix()),Jo.setFromMatrixPosition(P.matrixWorld),z.position.copy(Jo),rf.copy(z.position),rf.add(Hv[ue]),z.up.copy(zv[ue]),z.lookAt(rf),z.updateMatrixWorld(),te.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Gp.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Gp,z.coordinateSystem,z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(F.map),n.clear());let z=F.getViewport(ue);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),N.viewport(a)}i=F.getFrustum(ue),v(m,b,Q,P,oe,this.type)}F.isPointLightShadow!==!0&&this.type===wa&&M(F,b),F.needsUpdate=!1}c=this.type,x.needsUpdate=!1,n.setRenderTarget(L,R,D)};function M(E,m){let b=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new yn(s.x,s.y,{format:$s,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(m,null,b,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(m,null,b,p,_,null)}function T(E,m,b,L){let R=null,D=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let N=R.uuid,I=m.uuid,k=h[N];k===void 0&&(k={},h[N]=k);let W=k[I];W===void 0&&(W=R.clone(),k[I]=W,m.addEventListener("dispose",S)),R=W}if(R.visible=m.visible,R.wireframe=m.wireframe,L===wa?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=b}return R}function v(E,m,b,L,R,D){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===wa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let k=e.update(E),W=E.material;if(Array.isArray(W)){let P=k.groups;for(let F=0,$=P.length;F<$;F++){let Z=P[F],ne=W[Z.materialIndex];if(ne&&ne.visible){let oe=T(E,ne,L,D);E.onBeforeShadow(n,E,m,b,k,oe,Z),n.renderBufferDirect(b,null,k,oe,E,Z),E.onAfterShadow(n,E,m,b,k,oe,Z)}}}else if(W.visible){let P=T(E,W,L,D);E.onBeforeShadow(n,E,m,b,k,P,null),n.renderBufferDirect(b,null,k,P,E,null),E.onAfterShadow(n,E,m,b,k,P,null)}}let I=E.children;for(let k=0,W=I.length;k<W;k++)v(I[k],m,b,L,R,D)}function S(E){E.target.removeEventListener("dispose",S);for(let b in h){let L=h[b],R=E.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function Gv(n,e){function t(){let re=!1,Re=new cn,Ne=null,ke=new cn(0,0,0,0);return{setMask:function(Ze){Ne!==Ze&&!re&&(n.colorMask(Ze,Ze,Ze,Ze),Ne=Ze)},setLocked:function(Ze){re=Ze},setClear:function(Ze,Je,xt,Fe,Rt){Rt===!0&&(Ze*=Fe,Je*=Fe,xt*=Fe),Re.set(Ze,Je,xt,Fe),ke.equals(Re)===!1&&(n.clearColor(Ze,Je,xt,Fe),ke.copy(Re))},reset:function(){re=!1,Ne=null,ke.set(-1,0,0,0)}}}function i(){let re=!1,Re=!1,Ne=null,ke=null,Ze=null;return{setReversed:function(Je){if(Re!==Je){let xt=e.get("EXT_clip_control");Je?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),Re=Je;let Fe=Ze;Ze=null,this.setClear(Fe)}},getReversed:function(){return Re},setTest:function(Je){Je?de(n.DEPTH_TEST):Ee(n.DEPTH_TEST)},setMask:function(Je){Ne!==Je&&!re&&(n.depthMask(Je),Ne=Je)},setFunc:function(Je){if(Re&&(Je=dp[Je]),ke!==Je){switch(Je){case tc:n.depthFunc(n.NEVER);break;case nc:n.depthFunc(n.ALWAYS);break;case ic:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case sc:n.depthFunc(n.EQUAL);break;case rc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case oc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ke=Je}},setLocked:function(Je){re=Je},setClear:function(Je){Ze!==Je&&(Ze=Je,Re&&(Je=1-Je),n.clearDepth(Je))},reset:function(){re=!1,Ne=null,ke=null,Ze=null,Re=!1}}}function s(){let re=!1,Re=null,Ne=null,ke=null,Ze=null,Je=null,xt=null,Fe=null,Rt=null;return{setTest:function(ft){re||(ft?de(n.STENCIL_TEST):Ee(n.STENCIL_TEST))},setMask:function(ft){Re!==ft&&!re&&(n.stencilMask(ft),Re=ft)},setFunc:function(ft,$e,Pt){(Ne!==ft||ke!==$e||Ze!==Pt)&&(n.stencilFunc(ft,$e,Pt),Ne=ft,ke=$e,Ze=Pt)},setOp:function(ft,$e,Pt){(Je!==ft||xt!==$e||Fe!==Pt)&&(n.stencilOp(ft,$e,Pt),Je=ft,xt=$e,Fe=Pt)},setLocked:function(ft){re=ft},setClear:function(ft){Rt!==ft&&(n.clearStencil(ft),Rt=ft)},reset:function(){re=!1,Re=null,Ne=null,ke=null,Ze=null,Je=null,xt=null,Fe=null,Rt=null}}}let r=new t,a=new i,o=new s,l={},h=new WeakMap,d={},f={},u={},p=new WeakMap,g=[],_=null,x=!1,c=null,M=null,T=null,v=null,S=null,E=null,m=null,b=new Ue(0,0,0),L=0,R=!1,D=null,N=null,I=null,k=null,W=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,$=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Z)[1]),F=$>=1):Z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),F=$>=2);let ne=null,oe={},ue=n.getParameter(n.SCISSOR_BOX),Q=n.getParameter(n.VIEWPORT),z=new cn().fromArray(ue),te=new cn().fromArray(Q);function fe(re,Re,Ne,ke){let Ze=new Uint8Array(4),Je=n.createTexture();n.bindTexture(re,Je),n.texParameteri(re,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(re,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<Ne;xt++)re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?n.texImage3D(Re,0,n.RGBA,1,1,ke,0,n.RGBA,n.UNSIGNED_BYTE,Ze):n.texImage2D(Re+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ze);return Je}let me={};me[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(ca),ee(!1),le(Pu),de(n.CULL_FACE),H(Is);function de(re){d[re]!==!0&&(n.enable(re),d[re]=!0)}function Ee(re){d[re]!==!1&&(n.disable(re),d[re]=!1)}function Xe(re,Re){return re===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Re&&u[n.READ_FRAMEBUFFER]===Re?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Re),u[n.DRAW_FRAMEBUFFER]=Re,u[n.READ_FRAMEBUFFER]=Re,!0):u[re]===Re?!1:(n.bindFramebuffer(re,Re),u[re]=Re,!0)}function Y(re){return re===n.FRAMEBUFFER&&(re=n.DRAW_FRAMEBUFFER),u[re]||null}function q(re,Re){let Ne=g,ke=!1;if(re){Ne=p.get(Re),Ne===void 0&&(Ne=[],p.set(Re,Ne));let Ze=re.textures;if(Ne.length!==Ze.length||Ne[0]!==n.COLOR_ATTACHMENT0){for(let Je=0,xt=Ze.length;Je<xt;Je++)Ne[Je]=n.COLOR_ATTACHMENT0+Je;Ne.length=Ze.length,ke=!0}}else Ne[0]!==n.BACK&&(Ne[0]=n.BACK,ke=!0);ke&&n.drawBuffers(Ne)}function he(re){return _!==re?(n.useProgram(re),_=re,!0):!1}let j={[wr]:n.FUNC_ADD,[Fd]:n.FUNC_SUBTRACT,[Bd]:n.FUNC_REVERSE_SUBTRACT};j[Od]=n.MIN,j[Hd]=n.MAX;let B={[zd]:n.ZERO,[kd]:n.ONE,[Gd]:n.SRC_COLOR,[Du]:n.SRC_ALPHA,[Zd]:n.SRC_ALPHA_SATURATE,[qd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[Nu]:n.ONE_MINUS_SRC_ALPHA,[Yd]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[Jd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[Qd]:n.ONE_MINUS_CONSTANT_ALPHA};function H(re,Re,Ne,ke,Ze,Je,xt,Fe,Rt,ft){if(re===Is){x===!0&&(Ee(n.BLEND),x=!1);return}if(x===!1&&(de(n.BLEND),x=!0),re!==Ud){if(re!==c||ft!==R){if((M!==wr||S!==wr)&&(n.blendEquation(n.FUNC_ADD),M=wr,S=wr),ft)switch(re){case Aa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sn:n.blendFunc(n.ONE,n.ONE);break;case Iu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",re);break}else switch(re){case Aa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Iu:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",re);break}T=null,v=null,E=null,m=null,b.set(0,0,0),L=0,c=re,R=ft}return}Ze=Ze||Re,Je=Je||Ne,xt=xt||ke,(Re!==M||Ze!==S)&&(n.blendEquationSeparate(j[Re],j[Ze]),M=Re,S=Ze),(Ne!==T||ke!==v||Je!==E||xt!==m)&&(n.blendFuncSeparate(B[Ne],B[ke],B[Je],B[xt]),T=Ne,v=ke,E=Je,m=xt),(Fe.equals(b)===!1||Rt!==L)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Rt),b.copy(Fe),L=Rt),c=re,R=!1}function ie(re,Re){re.side===Wt?Ee(n.CULL_FACE):de(n.CULL_FACE);let Ne=re.side===Dn;Re&&(Ne=!Ne),ee(Ne),re.blending===Aa&&re.transparent===!1?H(Is):H(re.blending,re.blendEquation,re.blendSrc,re.blendDst,re.blendEquationAlpha,re.blendSrcAlpha,re.blendDstAlpha,re.blendColor,re.blendAlpha,re.premultipliedAlpha),a.setFunc(re.depthFunc),a.setTest(re.depthTest),a.setMask(re.depthWrite),r.setMask(re.colorWrite);let ke=re.stencilWrite;o.setTest(ke),ke&&(o.setMask(re.stencilWriteMask),o.setFunc(re.stencilFunc,re.stencilRef,re.stencilFuncMask),o.setOp(re.stencilFail,re.stencilZFail,re.stencilZPass)),Te(re.polygonOffset,re.polygonOffsetFactor,re.polygonOffsetUnits),re.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):Ee(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(re){D!==re&&(re?n.frontFace(n.CW):n.frontFace(n.CCW),D=re)}function le(re){re!==Ld?(de(n.CULL_FACE),re!==N&&(re===Pu?n.cullFace(n.BACK):re===Dd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ee(n.CULL_FACE),N=re}function pe(re){re!==I&&(F&&n.lineWidth(re),I=re)}function Te(re,Re,Ne){re?(de(n.POLYGON_OFFSET_FILL),(k!==Re||W!==Ne)&&(k=Re,W=Ne,a.getReversed()&&(Re=-Re,Ne=-Ne),n.polygonOffset(Re,Ne))):Ee(n.POLYGON_OFFSET_FILL)}function ze(re){re?de(n.SCISSOR_TEST):Ee(n.SCISSOR_TEST)}function ot(re){re===void 0&&(re=n.TEXTURE0+P-1),ne!==re&&(n.activeTexture(re),ne=re)}function ce(re,Re,Ne){Ne===void 0&&(ne===null?Ne=n.TEXTURE0+P-1:Ne=ne);let ke=oe[Ne];ke===void 0&&(ke={type:void 0,texture:void 0},oe[Ne]=ke),(ke.type!==re||ke.texture!==Re)&&(ne!==Ne&&(n.activeTexture(Ne),ne=Ne),n.bindTexture(re,Re||me[re]),ke.type=re,ke.texture=Re)}function nn(){let re=oe[ne];re!==void 0&&re.type!==void 0&&(n.bindTexture(re.type,null),re.type=void 0,re.texture=void 0)}function It(){try{n.compressedTexImage2D(...arguments)}catch(re){_t("WebGLState:",re)}}function sn(){try{n.compressedTexImage3D(...arguments)}catch(re){_t("WebGLState:",re)}}function Ge(){try{n.texSubImage2D(...arguments)}catch(re){_t("WebGLState:",re)}}function pn(){try{n.texSubImage3D(...arguments)}catch(re){_t("WebGLState:",re)}}function et(){try{n.compressedTexSubImage2D(...arguments)}catch(re){_t("WebGLState:",re)}}function tt(){try{n.compressedTexSubImage3D(...arguments)}catch(re){_t("WebGLState:",re)}}function O(){try{n.texStorage2D(...arguments)}catch(re){_t("WebGLState:",re)}}function C(){try{n.texStorage3D(...arguments)}catch(re){_t("WebGLState:",re)}}function xe(){try{n.texImage2D(...arguments)}catch(re){_t("WebGLState:",re)}}function Oe(){try{n.texImage3D(...arguments)}catch(re){_t("WebGLState:",re)}}function ye(re){return f[re]!==void 0?f[re]:n.getParameter(re)}function We(re,Re){f[re]!==Re&&(n.pixelStorei(re,Re),f[re]=Re)}function Ye(re){z.equals(re)===!1&&(n.scissor(re.x,re.y,re.z,re.w),z.copy(re))}function Ae(re){te.equals(re)===!1&&(n.viewport(re.x,re.y,re.z,re.w),te.copy(re))}function Ie(re,Re){let Ne=h.get(Re);Ne===void 0&&(Ne=new WeakMap,h.set(Re,Ne));let ke=Ne.get(re);ke===void 0&&(ke=n.getUniformBlockIndex(Re,re.name),n.uniformBlockBinding(Re,ke,ke),Ne.set(re,ke))}function qe(re,Re,Ne){let Ze=h.get(Re).get(re);l[Ze]!==Ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ze,Ne),l[Ze]=Ne)}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),d={},f={},ne=null,oe={},u={},l={},p=new WeakMap,g=[],_=null,x=!1,c=null,M=null,T=null,v=null,S=null,E=null,m=null,b=new Ue(0,0,0),L=0,R=!1,D=null,N=null,I=null,k=null,W=null,z.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:Ee,bindFramebuffer:Xe,getBoundFramebuffer:Y,drawBuffers:q,useProgram:he,setBlending:H,setMaterial:ie,setFlipSided:ee,setCullFace:le,setLineWidth:pe,setPolygonOffset:Te,setScissorTest:ze,activeTexture:ot,bindTexture:ce,unbindTexture:nn,compressedTexImage2D:It,compressedTexImage3D:sn,texImage2D:xe,texImage3D:Oe,pixelStorei:We,getParameter:ye,updateUBOMapping:Ie,uniformBlockBinding:qe,texStorage2D:O,texStorage3D:C,texSubImage2D:Ge,texSubImage3D:pn,compressedTexSubImage2D:et,compressedTexSubImage3D:tt,scissor:Ye,viewport:Ae,reset:ct}}function Vv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new we,d=new WeakMap,f=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(O=>g.delete(O)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(O,C){return x?new OffscreenCanvas(O,C):ho("canvas")}function M(O,C,xe){let Oe=1,ye=tt(O);if((ye.width>xe||ye.height>xe)&&(Oe=xe/Math.max(ye.width,ye.height)),Oe<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let We=Math.floor(Oe*ye.width),Ye=Math.floor(Oe*ye.height);u===void 0&&(u=c(We,Ye));let Ae=C?c(We,Ye):u;return Ae.width=We,Ae.height=Ye,Ae.getContext("2d").drawImage(O,0,0,We,Ye),gt("WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+We+"x"+Ye+")."),Ae}else return"data"in O&&gt("WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),O;return O}function T(O){return O.type===li&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function v(O){n.generateMipmap(O)}function S(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(O,C,xe,Oe,ye,We=!1){if(O!==null){if(n[O]!==void 0)return n[O];gt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ye;Oe&&(Ye=e.get("EXT_texture_norm16"),Ye||gt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ae=C;if(C===n.RED&&(xe===n.FLOAT&&(Ae=n.R32F),xe===n.HALF_FLOAT&&(Ae=n.R16F),xe===n.UNSIGNED_BYTE&&(Ae=n.R8),xe===n.UNSIGNED_SHORT&&Ye&&(Ae=Ye.R16_EXT),xe===n.SHORT&&Ye&&(Ae=Ye.R16_SNORM_EXT)),C===n.RED_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Ae=n.R8UI),xe===n.UNSIGNED_SHORT&&(Ae=n.R16UI),xe===n.UNSIGNED_INT&&(Ae=n.R32UI),xe===n.BYTE&&(Ae=n.R8I),xe===n.SHORT&&(Ae=n.R16I),xe===n.INT&&(Ae=n.R32I)),C===n.RG&&(xe===n.FLOAT&&(Ae=n.RG32F),xe===n.HALF_FLOAT&&(Ae=n.RG16F),xe===n.UNSIGNED_BYTE&&(Ae=n.RG8),xe===n.UNSIGNED_SHORT&&Ye&&(Ae=Ye.RG16_EXT),xe===n.SHORT&&Ye&&(Ae=Ye.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Ae=n.RG8UI),xe===n.UNSIGNED_SHORT&&(Ae=n.RG16UI),xe===n.UNSIGNED_INT&&(Ae=n.RG32UI),xe===n.BYTE&&(Ae=n.RG8I),xe===n.SHORT&&(Ae=n.RG16I),xe===n.INT&&(Ae=n.RG32I)),C===n.RGB_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Ae=n.RGB8UI),xe===n.UNSIGNED_SHORT&&(Ae=n.RGB16UI),xe===n.UNSIGNED_INT&&(Ae=n.RGB32UI),xe===n.BYTE&&(Ae=n.RGB8I),xe===n.SHORT&&(Ae=n.RGB16I),xe===n.INT&&(Ae=n.RGB32I)),C===n.RGBA_INTEGER&&(xe===n.UNSIGNED_BYTE&&(Ae=n.RGBA8UI),xe===n.UNSIGNED_SHORT&&(Ae=n.RGBA16UI),xe===n.UNSIGNED_INT&&(Ae=n.RGBA32UI),xe===n.BYTE&&(Ae=n.RGBA8I),xe===n.SHORT&&(Ae=n.RGBA16I),xe===n.INT&&(Ae=n.RGBA32I)),C===n.RGB&&(xe===n.UNSIGNED_SHORT&&Ye&&(Ae=Ye.RGB16_EXT),xe===n.SHORT&&Ye&&(Ae=Ye.RGB16_SNORM_EXT),xe===n.UNSIGNED_INT_5_9_9_9_REV&&(Ae=n.RGB9_E5),xe===n.UNSIGNED_INT_10F_11F_11F_REV&&(Ae=n.R11F_G11F_B10F)),C===n.RGBA){let Ie=We?co:Gt.getTransfer(ye);xe===n.FLOAT&&(Ae=n.RGBA32F),xe===n.HALF_FLOAT&&(Ae=n.RGBA16F),xe===n.UNSIGNED_BYTE&&(Ae=Ie===jt?n.SRGB8_ALPHA8:n.RGBA8),xe===n.UNSIGNED_SHORT&&Ye&&(Ae=Ye.RGBA16_EXT),xe===n.SHORT&&Ye&&(Ae=Ye.RGBA16_SNORM_EXT),xe===n.UNSIGNED_SHORT_4_4_4_4&&(Ae=n.RGBA4),xe===n.UNSIGNED_SHORT_5_5_5_1&&(Ae=n.RGB5_A1)}return(Ae===n.R16F||Ae===n.R32F||Ae===n.RG16F||Ae===n.RG32F||Ae===n.RGBA16F||Ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Ae}function m(O,C){let xe;return O?C===null||C===Wi||C===Cr?xe=n.DEPTH24_STENCIL8:C===li?xe=n.DEPTH32F_STENCIL8:C===Ra&&(xe=n.DEPTH24_STENCIL8,gt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Wi||C===Cr?xe=n.DEPTH_COMPONENT24:C===li?xe=n.DEPTH_COMPONENT32F:C===Ra&&(xe=n.DEPTH_COMPONENT16),xe}function b(O,C){return T(O)===!0||O.isFramebufferTexture&&O.minFilter!==wn&&O.minFilter!==qn?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function L(O){let C=new WeakRef(O);i.get(O).__ref=C,g.add(C),_.register(O,C,C)}function R(O){let C=i.get(O).__ref;C!==void 0&&(g.delete(C),_.unregister(C))}function D(O){I(O.target)}function N(O){k(O.target)}function I(O){O.removeEventListener("dispose",D),R(O),P(O),O.isVideoTexture&&d.delete(O),O.isHTMLTexture&&f.delete(O)}function k(O){O.removeEventListener("dispose",N),R(O),$(O)}function W(){for(let O of g){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?k(C):I(C))}g.clear(),f.clear()}function P(O){let C=i.get(O);if(C.__webglInit===void 0)return;let xe=O.source,Oe=p.get(xe);if(Oe){let ye=Oe[C.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&F(O),Object.keys(Oe).length===0&&p.delete(xe)}i.remove(O)}function F(O){let C=i.get(O);n.deleteTexture(C.__webglTexture);let xe=O.source,Oe=p.get(xe);delete Oe[C.__cacheKey],a.memory.textures--}function $(O){let C=i.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let xe=O.depthTexture;if(xe&&xe.renderTarget===O&&I(xe),O.isWebGLCubeRenderTarget)for(let ye=0;ye<6;ye++){if(Array.isArray(C.__webglFramebuffer[ye]))for(let We=0;We<C.__webglFramebuffer[ye].length;We++)n.deleteFramebuffer(C.__webglFramebuffer[ye][We]);else n.deleteFramebuffer(C.__webglFramebuffer[ye]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[ye])}else{if(Array.isArray(C.__webglFramebuffer))for(let ye=0;ye<C.__webglFramebuffer.length;ye++)n.deleteFramebuffer(C.__webglFramebuffer[ye]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ye=0;ye<C.__webglColorRenderbuffer.length;ye++)C.__webglColorRenderbuffer[ye]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[ye]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Oe=O.textures;for(let ye=0,We=Oe.length;ye<We;ye++){let Ye=i.get(Oe[ye]);Ye.__webglTexture&&(n.deleteTexture(Ye.__webglTexture),a.memory.textures--),i.remove(Oe[ye])}i.remove(O)}let Z=0;function ne(){Z=0}function oe(){return Z}function ue(O){Z=O}function Q(){let O=Z;return O>=s.maxTextures&&gt("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,O}function z(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function te(O,C){let xe=i.get(O);if(O.isVideoTexture&&pn(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&xe.__version!==O.version){let Oe=O.image;if(Oe===null)gt("WebGLRenderer: Texture marked for update but no image data found.");else if(Oe.complete===!1)gt("WebGLRenderer: Texture marked for update but image is incomplete");else{H(xe,O,C);return}}else O.isExternalTexture&&(xe.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,xe.__webglTexture,n.TEXTURE0+C)}function fe(O,C){let xe=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&xe.__version!==O.version){H(xe,O,C);return}else O.isExternalTexture&&(xe.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,xe.__webglTexture,n.TEXTURE0+C)}function me(O,C){let xe=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&xe.__version!==O.version){H(xe,O,C);return}t.bindTexture(n.TEXTURE_3D,xe.__webglTexture,n.TEXTURE0+C)}function de(O,C){let xe=i.get(O);if(O.version>0&&xe.__version!==O.version){ie(xe,O,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,xe.__webglTexture,n.TEXTURE0+C)}let Ee={[ji]:n.REPEAT,[Ki]:n.CLAMP_TO_EDGE,[lc]:n.MIRRORED_REPEAT},Xe={[wn]:n.NEAREST,[Uc]:n.NEAREST_MIPMAP_NEAREST,[Bu]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[tp]:n.LINEAR_MIPMAP_NEAREST,[Rr]:n.LINEAR_MIPMAP_LINEAR},Y={[rp]:n.NEVER,[qu]:n.ALWAYS,[ap]:n.LESS,[Wu]:n.LEQUAL,[op]:n.EQUAL,[Xu]:n.GEQUAL,[lp]:n.GREATER,[cp]:n.NOTEQUAL};function q(O,C){let xe=C.magFilter,Oe=C.minFilter;if(C.type===li&&C.format!==es&&C.format!==as&&e.has("OES_texture_float_linear")===!1&&((xe!==wn||Oe!==wn&&Oe!==Uc)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),xe=wn,Oe=Oe!==wn&&Oe!==qn&&C.mipmaps.length>0?Uc:wn),n.texParameteri(O,n.TEXTURE_WRAP_S,Ee[C.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,Ee[C.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,Ee[C.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,Xe[xe]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,Xe[Oe]),C.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Y[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===wn||C.minFilter!==Bu&&C.minFilter!==Rr||C.type===li&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let ye=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,ye.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function he(O,C){let xe=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",D),L(C));let Oe=C.source,ye=p.get(Oe);ye===void 0&&(ye={},p.set(Oe,ye));let We=z(C);if(We!==O.__cacheKey){ye[We]===void 0&&(ye[We]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,xe=!0),ye[We].usedTimes++;let Ye=ye[O.__cacheKey];Ye!==void 0&&(ye[O.__cacheKey].usedTimes--,Ye.usedTimes===0&&F(C)),O.__cacheKey=We,O.__webglTexture=ye[We].texture}return xe}function j(O,C,xe){return Math.floor(Math.floor(O/xe)/C)}function B(O,C,xe,Oe){let We=O.updateRanges;if(We.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,xe,Oe,C.data);else{We.sort((ct,re)=>ct.start-re.start);let Ye=0;for(let ct=1;ct<We.length;ct++){let re=We[Ye],Re=We[ct],Ne=re.start+re.count,ke=j(Re.start,C.width,4),Ze=j(re.start,C.width,4);Re.start<=Ne+1&&ke===Ze&&j(Re.start+Re.count-1,C.width,4)===ke?re.count=Math.max(re.count,Re.start+Re.count-re.start):(++Ye,We[Ye]=Re)}We.length=Ye+1;let Ae=t.getParameter(n.UNPACK_ROW_LENGTH),Ie=t.getParameter(n.UNPACK_SKIP_PIXELS),qe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let ct=0,re=We.length;ct<re;ct++){let Re=We[ct],Ne=Math.floor(Re.start/4),ke=Math.ceil(Re.count/4),Ze=Ne%C.width,Je=Math.floor(Ne/C.width),xt=ke,Fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,Je),t.texSubImage2D(n.TEXTURE_2D,0,Ze,Je,xt,Fe,xe,Oe,C.data)}O.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Ae),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(n.UNPACK_SKIP_ROWS,qe)}}function H(O,C,xe){let Oe=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Oe=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Oe=n.TEXTURE_3D);let ye=he(O,C),We=C.source;t.bindTexture(Oe,O.__webglTexture,n.TEXTURE0+xe);let Ye=i.get(We);if(We.version!==Ye.__version||ye===!0){if(t.activeTexture(n.TEXTURE0+xe),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let Fe=Gt.getPrimaries(Gt.workingColorSpace),Rt=C.colorSpace===Ds?null:Gt.getPrimaries(C.colorSpace),ft=C.colorSpace===Ds||Fe===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let Ie=M(C.image,!1,s.maxTextureSize);Ie=et(C,Ie);let qe=r.convert(C.format,C.colorSpace),ct=r.convert(C.type),re=E(C.internalFormat,qe,ct,C.normalized,C.colorSpace,C.isVideoTexture);q(Oe,C);let Re,Ne=C.mipmaps,ke=C.isVideoTexture!==!0,Ze=Ye.__version===void 0||ye===!0,Je=We.dataReady,xt=b(C,Ie);if(C.isDepthTexture)re=m(C.format===as,C.type),Ze&&(ke?t.texStorage2D(n.TEXTURE_2D,1,re,Ie.width,Ie.height):t.texImage2D(n.TEXTURE_2D,0,re,Ie.width,Ie.height,0,qe,ct,null));else if(C.isDataTexture)if(Ne.length>0){ke&&Ze&&t.texStorage2D(n.TEXTURE_2D,xt,re,Ne[0].width,Ne[0].height);for(let Fe=0,Rt=Ne.length;Fe<Rt;Fe++)Re=Ne[Fe],ke?Je&&t.texSubImage2D(n.TEXTURE_2D,Fe,0,0,Re.width,Re.height,qe,ct,Re.data):t.texImage2D(n.TEXTURE_2D,Fe,re,Re.width,Re.height,0,qe,ct,Re.data);C.generateMipmaps=!1}else ke?(Ze&&t.texStorage2D(n.TEXTURE_2D,xt,re,Ie.width,Ie.height),Je&&B(C,Ie,qe,ct)):t.texImage2D(n.TEXTURE_2D,0,re,Ie.width,Ie.height,0,qe,ct,Ie.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ke&&Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,re,Ne[0].width,Ne[0].height,Ie.depth);for(let Fe=0,Rt=Ne.length;Fe<Rt;Fe++)if(Re=Ne[Fe],C.format!==Xi)if(qe!==null)if(ke){if(Je)if(C.layerUpdates.size>0){let ft=nf(Re.width,Re.height,C.format,C.type);for(let $e of C.layerUpdates){let Pt=Re.data.subarray($e*ft/Re.data.BYTES_PER_ELEMENT,($e+1)*ft/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Fe,0,0,$e,Re.width,Re.height,1,qe,Pt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Fe,0,0,0,Re.width,Re.height,Ie.depth,qe,Re.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Fe,re,Re.width,Re.height,Ie.depth,0,Re.data,0,0);else gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?Je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Fe,0,0,0,Re.width,Re.height,Ie.depth,qe,ct,Re.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Fe,re,Re.width,Re.height,Ie.depth,0,qe,ct,Re.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ke&&Ze&&t.texStorage2D(n.TEXTURE_2D,xt,re,Ne[0].width,Ne[0].height);for(let Fe=0,Rt=Ne.length;Fe<Rt;Fe++)Re=Ne[Fe],C.format!==Xi?qe!==null?ke?Je&&t.compressedTexSubImage2D(n.TEXTURE_2D,Fe,0,0,Re.width,Re.height,qe,Re.data):t.compressedTexImage2D(n.TEXTURE_2D,Fe,re,Re.width,Re.height,0,Re.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?Je&&t.texSubImage2D(n.TEXTURE_2D,Fe,0,0,Re.width,Re.height,qe,ct,Re.data):t.texImage2D(n.TEXTURE_2D,Fe,re,Re.width,Re.height,0,qe,ct,Re.data)}else if(C.isDataArrayTexture)if(ke){if(Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,re,Ie.width,Ie.height,Ie.depth),Je)if(C.layerUpdates.size>0){let Fe=nf(Ie.width,Ie.height,C.format,C.type);for(let Rt of C.layerUpdates){let ft=Ie.data.subarray(Rt*Fe/Ie.data.BYTES_PER_ELEMENT,(Rt+1)*Fe/Ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Rt,Ie.width,Ie.height,1,qe,ct,ft)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ie.width,Ie.height,Ie.depth,qe,ct,Ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,re,Ie.width,Ie.height,Ie.depth,0,qe,ct,Ie.data);else if(C.isData3DTexture)ke?(Ze&&t.texStorage3D(n.TEXTURE_3D,xt,re,Ie.width,Ie.height,Ie.depth),Je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ie.width,Ie.height,Ie.depth,qe,ct,Ie.data)):t.texImage3D(n.TEXTURE_3D,0,re,Ie.width,Ie.height,Ie.depth,0,qe,ct,Ie.data);else if(C.isFramebufferTexture){if(Ze)if(ke)t.texStorage2D(n.TEXTURE_2D,xt,re,Ie.width,Ie.height);else{let Fe=Ie.width,Rt=Ie.height;for(let ft=0;ft<xt;ft++)t.texImage2D(n.TEXTURE_2D,ft,re,Fe,Rt,0,qe,ct,null),Fe>>=1,Rt>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Fe=n.canvas;if(Fe.getAttribute("content")!=="drawable"&&Fe.setAttribute("content","drawable"),Ie.hasAttribute("drawable")||Ie.setAttribute("drawable",""),Ie.parentNode!==Fe){Fe.appendChild(Ie),f.add(C),Fe.onpaint=Pt=>{let _n=Pt.changedElements;for(let ii of f)_n.includes(ii.image)&&(ii.needsUpdate=!0)},Fe.requestPaint();return}let Rt;try{Rt=Fe.getElementImageDefaultSize(Ie)}catch(Pt){if(Pt.name!=="InvalidStateError")throw Pt;Fe.requestPaint();return}let ft=Math.ceil(Rt.width),$e=Math.ceil(Rt.height);if(ft===0||$e===0)return;(Ze||O.__width!==ft||O.__height!==$e)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ft,$e,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=ft,O.__height=$e),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ie,{width:ft,height:$e}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ne.length>0){if(ke&&Ze){let Fe=tt(Ne[0]);t.texStorage2D(n.TEXTURE_2D,xt,re,Fe.width,Fe.height)}for(let Fe=0,Rt=Ne.length;Fe<Rt;Fe++)Re=Ne[Fe],ke?Je&&t.texSubImage2D(n.TEXTURE_2D,Fe,0,0,qe,ct,Re):t.texImage2D(n.TEXTURE_2D,Fe,re,qe,ct,Re);C.generateMipmaps=!1}else if(ke){if(Ze){let Fe=tt(Ie);t.texStorage2D(n.TEXTURE_2D,xt,re,Fe.width,Fe.height)}Je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,qe,ct,Ie)}else t.texImage2D(n.TEXTURE_2D,0,re,qe,ct,Ie);T(C)&&C.mipmapsAutoUpdate===!0&&v(Oe),Ye.__version=We.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ie(O,C,xe){if(C.image.length!==6)return;let Oe=he(O,C),ye=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+xe);let We=i.get(ye);if(ye.version!==We.__version||Oe===!0){t.activeTexture(n.TEXTURE0+xe);let Ye=Gt.getPrimaries(Gt.workingColorSpace),Ae=C.colorSpace===Ds?null:Gt.getPrimaries(C.colorSpace),Ie=C.colorSpace===Ds||Ye===Ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let qe=C.isCompressedTexture||C.image[0].isCompressedTexture,ct=C.image[0]&&C.image[0].isDataTexture,re=[];for(let $e=0;$e<6;$e++)!qe&&!ct?re[$e]=M(C.image[$e],!0,s.maxCubemapSize):re[$e]=ct?C.image[$e].image:C.image[$e],re[$e]=et(C,re[$e]);let Re=re[0],Ne=r.convert(C.format,C.colorSpace),ke=r.convert(C.type),Ze=E(C.internalFormat,Ne,ke,C.normalized,C.colorSpace),Je=C.isVideoTexture!==!0,xt=We.__version===void 0||Oe===!0,Fe=ye.dataReady,Rt=b(C,Re);q(n.TEXTURE_CUBE_MAP,C);let ft;if(C.isDepthTexture){if(Ze=m(C.format===as,C.type),xt)if(Je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ze,Re.width,Re.height);else for(let $e=0;$e<6;$e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ze,Re.width,Re.height,0,Ne,ke,null)}else if(qe){Je&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Ze,Re.width,Re.height);for(let $e=0;$e<6;$e++){ft=re[$e].mipmaps;for(let Pt=0;Pt<ft.length;Pt++){let _n=ft[Pt];C.format!==Xi?Ne!==null?Je?Fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt,0,0,_n.width,_n.height,Ne,_n.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt,Ze,_n.width,_n.height,0,_n.data):gt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt,0,0,_n.width,_n.height,Ne,ke,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt,Ze,_n.width,_n.height,0,Ne,ke,_n.data)}}}else{if(ft=C.mipmaps,Je&&xt){ft.length>0&&Rt++;let $e=tt(re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Rt,Ze,$e.width,$e.height)}for(let $e=0;$e<6;$e++)if(ct){Je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,re[$e].width,re[$e].height,Ne,ke,re[$e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ze,re[$e].width,re[$e].height,0,Ne,ke,re[$e].data);for(let Pt=0;Pt<ft.length;Pt++){let ii=ft[Pt].image[$e].image;Je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt+1,0,0,ii.width,ii.height,Ne,ke,ii.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt+1,Ze,ii.width,ii.height,0,Ne,ke,ii.data)}}else{Je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,0,0,Ne,ke,re[$e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,0,Ze,Ne,ke,re[$e]);for(let Pt=0;Pt<ft.length;Pt++){let _n=ft[Pt];Je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt+1,0,0,Ne,ke,_n.image[$e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$e,Pt+1,Ze,Ne,ke,_n.image[$e])}}}T(C)&&C.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),We.__version=ye.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function ee(O,C,xe,Oe,ye,We){let Ye=r.convert(xe.format,xe.colorSpace),Ae=r.convert(xe.type),Ie=E(xe.internalFormat,Ye,Ae,xe.normalized,xe.colorSpace),qe=i.get(C),ct=i.get(xe);if(ct.__renderTarget=C,!qe.__hasExternalTextures){let re=Math.max(1,C.width>>We),Re=Math.max(1,C.height>>We);ye===n.TEXTURE_3D||ye===n.TEXTURE_2D_ARRAY?t.texImage3D(ye,We,Ie,re,Re,C.depth,0,Ye,Ae,null):t.texImage2D(ye,We,Ie,re,Re,0,Ye,Ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),Ge(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Oe,ye,ct.__webglTexture,0,sn(C)):(ye===n.TEXTURE_2D||ye>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Oe,ye,ct.__webglTexture,We),t.bindFramebuffer(n.FRAMEBUFFER,null)}function le(O,C,xe){if(n.bindRenderbuffer(n.RENDERBUFFER,O),C.depthBuffer){let Oe=C.depthTexture,ye=Oe&&Oe.isDepthTexture?Oe.type:null,We=m(C.stencilBuffer,ye),Ye=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ge(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,sn(C),We,C.width,C.height):xe?n.renderbufferStorageMultisample(n.RENDERBUFFER,sn(C),We,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,We,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ye,n.RENDERBUFFER,O)}else{let Oe=C.textures;for(let ye=0;ye<Oe.length;ye++){let We=Oe[ye],Ye=r.convert(We.format,We.colorSpace),Ae=r.convert(We.type),Ie=E(We.internalFormat,Ye,Ae,We.normalized,We.colorSpace);Ge(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,sn(C),Ie,C.width,C.height):xe?n.renderbufferStorageMultisample(n.RENDERBUFFER,sn(C),Ie,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(O,C,xe){let Oe=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ye=i.get(C.depthTexture);ye.__renderTarget=C;let We=Oe?C.depthTexture.image[0]:C.depthTexture.image;(!ye.__webglTexture||We.width!==C.width||We.height!==C.height)&&(We.width=C.width,We.height=C.height,C.depthTexture.needsUpdate=!0),Oe?de(C.depthTexture,0):te(C.depthTexture,0);let Ye=ye.__webglTexture,Ae=sn(C),Ie=Oe?n.TEXTURE_CUBE_MAP_POSITIVE_X+xe:n.TEXTURE_2D,qe=C.depthTexture.format===as?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===es)Ge(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,qe,Ie,Ye,0,Ae):n.framebufferTexture2D(n.FRAMEBUFFER,qe,Ie,Ye,0);else if(C.depthTexture.format===as)Ge(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,qe,Ie,Ye,0,Ae):n.framebufferTexture2D(n.FRAMEBUFFER,qe,Ie,Ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(O){let C=i.get(O),xe=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let Oe=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Oe){let ye=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Oe.removeEventListener("dispose",ye)};Oe.addEventListener("dispose",ye),C.__depthDisposeCallback=ye}C.__boundDepthTexture=Oe}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(xe)for(let Oe=0;Oe<6;Oe++)pe(C.__webglFramebuffer[Oe],O,Oe);else O.texture.mipmaps.length>0?pe(C.__webglFramebuffer[0],O,0):pe(C.__webglFramebuffer,O,0);else if(xe){C.__webglDepthbuffer=[];for(let Oe=0;Oe<6;Oe++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Oe]),C.__webglDepthbuffer[Oe]===void 0)C.__webglDepthbuffer[Oe]=n.createRenderbuffer(),le(C.__webglDepthbuffer[Oe],O,!1);else{let ye=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=C.__webglDepthbuffer[Oe];n.bindRenderbuffer(n.RENDERBUFFER,We),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,We)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),le(C.__webglDepthbuffer,O,!1);else{let ye=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,We),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,We)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(O,C,xe){let Oe=i.get(O);C!==void 0&&ee(Oe.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),xe!==void 0&&Te(O)}function ot(O){let C=O.texture,xe=i.get(O),Oe=i.get(C);O.addEventListener("dispose",N),L(O);let ye=O.textures,We=O.isWebGLCubeRenderTarget===!0,Ye=ye.length>1;if(Ye||(Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture()),Oe.__version=C.version,a.memory.textures++),We){xe.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(C.mipmaps.length>0){xe.__webglFramebuffer[Ae]=[];for(let Ie=0;Ie<C.mipmaps.length;Ie++)xe.__webglFramebuffer[Ae][Ie]=n.createFramebuffer()}else xe.__webglFramebuffer[Ae]=n.createFramebuffer()}else{if(C.mipmaps.length>0){xe.__webglFramebuffer=[];for(let Ae=0;Ae<C.mipmaps.length;Ae++)xe.__webglFramebuffer[Ae]=n.createFramebuffer()}else xe.__webglFramebuffer=n.createFramebuffer();if(Ye)for(let Ae=0,Ie=ye.length;Ae<Ie;Ae++){let qe=i.get(ye[Ae]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&Ge(O)===!1){xe.__webglMultisampledFramebuffer=n.createFramebuffer(),xe.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,xe.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ye.length;Ae++){let Ie=ye[Ae];xe.__webglColorRenderbuffer[Ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,xe.__webglColorRenderbuffer[Ae]);let qe=r.convert(Ie.format,Ie.colorSpace),ct=r.convert(Ie.type),re=E(Ie.internalFormat,qe,ct,Ie.normalized,Ie.colorSpace,O.isXRRenderTarget===!0),Re=sn(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,Re,re,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,xe.__webglColorRenderbuffer[Ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(xe.__webglDepthRenderbuffer=n.createRenderbuffer(),le(xe.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(We){t.bindTexture(n.TEXTURE_CUBE_MAP,Oe.__webglTexture),q(n.TEXTURE_CUBE_MAP,C);for(let Ae=0;Ae<6;Ae++)if(C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)ee(xe.__webglFramebuffer[Ae][Ie],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Ie);else ee(xe.__webglFramebuffer[Ae],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);T(C)?v(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(Ye){for(let Ae=0,Ie=ye.length;Ae<Ie;Ae++){let qe=ye[Ae],ct=i.get(qe),re=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(re=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(re,ct.__webglTexture),q(re,qe),ee(xe.__webglFramebuffer,O,qe,n.COLOR_ATTACHMENT0+Ae,re,0),T(qe)&&v(re)}t.unbindTexture()}else{let Ae=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ae=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ae,Oe.__webglTexture),q(Ae,C),C.mipmaps.length>0)for(let Ie=0;Ie<C.mipmaps.length;Ie++)ee(xe.__webglFramebuffer[Ie],O,C,n.COLOR_ATTACHMENT0,Ae,Ie);else ee(xe.__webglFramebuffer,O,C,n.COLOR_ATTACHMENT0,Ae,0);T(C)?v(Ae):C.mipmaps.length>0&&n.texParameteri(Ae,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Te(O)}function ce(O){let C=O.textures;for(let xe=0,Oe=C.length;xe<Oe;xe++){let ye=C[xe];if(T(ye)&&ye.mipmapsAutoUpdate===!0){let We=S(O),Ye=i.get(ye).__webglTexture;t.bindTexture(We,Ye),v(We),t.unbindTexture()}}}let nn=[];function It(O){if(O.samples>0){if(Ge(O)===!1){let C=O.textures,xe=O.width,Oe=O.height,ye=n.COLOR_BUFFER_BIT,We=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ye=i.get(O),Ae=C.length>1;if(Ae)for(let qe=0;qe<C.length;qe++)t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let qe=0;qe<C.length;qe++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ye|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ye|=n.STENCIL_BUFFER_BIT)),Ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[qe]);let ct=i.get(C[qe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ct,0)}n.blitFramebuffer(0,0,xe,Oe,0,0,xe,Oe,ye,n.NEAREST),l===!0&&(nn.length=0,nn.push(n.COLOR_ATTACHMENT0+qe),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&nn.push(We),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ae)for(let qe=0;qe<C.length;qe++){t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.RENDERBUFFER,Ye.__webglColorRenderbuffer[qe]);let ct=i.get(C[qe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+qe,n.TEXTURE_2D,ct,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let C=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function sn(O){return Math.min(s.maxSamples,O.samples)}function Ge(O){let C=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function pn(O){let C=a.render.frame;d.get(O)!==C&&(d.set(O,C),O.update())}function et(O,C){let xe=O.colorSpace,Oe=O.format,ye=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||xe!==lo&&xe!==Ds&&(Gt.getTransfer(xe)===jt?(Oe!==Xi||ye!==ui)&&gt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",xe)),C}function tt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=Q,this.resetTextureUnits=ne,this.getTextureUnits=oe,this.setTextureUnits=ue,this.setTexture2D=te,this.setTexture2DArray=fe,this.setTexture3D=me,this.setTextureCube=de,this.rebindTextures=ze,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ge,this.dispose=W}function Wv(n,e){function t(i,s=Ds){let r,a=Gt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===Bc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ku)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ou)return n.BYTE;if(i===Hu)return n.SHORT;if(i===Ra)return n.UNSIGNED_SHORT;if(i===Fc)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Vu)return n.RGB;if(i===Xi)return n.RGBA;if(i===es)return n.DEPTH_COMPONENT;if(i===as)return n.DEPTH_STENCIL;if(i===Hc)return n.RED;if(i===zc)return n.RED_INTEGER;if(i===$s)return n.RG;if(i===kc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===Go||i===Vo||i===Wo||i===Xo)if(a===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vc||i===Wc||i===Xc||i===qc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===qo||i===Qc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Yc||i===Zc)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Jc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$c)return r.COMPRESSED_R11_EAC;if(i===Kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qo)return r.COMPRESSED_RG11_EAC;if(i===Qc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===jc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh||i===ch||i===hh||i===uh||i===fh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===jc)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===th)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ih)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===sh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===rh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ah)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ch)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===uh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fh)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===dh||i===ph||i===mh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===dh)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gh||i===xh||i===Yo||i===_h)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===gh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===xh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_h)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Xv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qv=`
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

}`,df=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new tn({vertexShader:Xv,fragmentShader:qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new $t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pf=class extends ts{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,d=null,f=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",x=new df,c={},M=t.getContextAttributes(),T=null,v=null,S=[],E=[],m=new we,b=null,L=null,R=new gn;R.viewport=new cn;let D=new gn;D.viewport=new cn;let N=[R,D],I=new Nc,k=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let te=S[z];return te===void 0&&(te=new pa,S[z]=te),te.getTargetRaySpace()},this.getControllerGrip=function(z){let te=S[z];return te===void 0&&(te=new pa,S[z]=te),te.getGripSpace()},this.getHand=function(z){let te=S[z];return te===void 0&&(te=new pa,S[z]=te),te.getHandSpace()};function P(z){let te=E.indexOf(z.inputSource);if(te===-1)return;let fe=S[te];fe!==void 0&&(fe.update(z.inputSource,z.frame,h||a),fe.dispatchEvent({type:z.type,data:z.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",$);for(let z=0;z<S.length;z++){let te=E[z];te!==null&&(E[z]=null,S[z].disconnect(te))}k=null,W=null,x.reset();for(let z in c)delete c[z];if(e.setRenderTarget(T),p=null,u=null,f=null,s=null,v=null,Q.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(m.width,m.height,!1),L!==null){let z=L.camera;z.fov=L.fov,z.zoom=L.zoom,z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,i.isPresenting===!0&&gt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&gt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(z){h=z},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",$),M.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,me=null,de=null;M.depth&&(de=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=M.stencil?as:es,me=M.stencil?Cr:Wi);let Ee={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Ee),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new yn(u.textureWidth,u.textureHeight,{format:Xi,type:ui,depthTexture:new Cs(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let fe={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,fe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new yn(p.framebufferWidth,p.framebufferHeight,{format:Xi,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Q.setContext(s),Q.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(z){for(let te=0;te<z.removed.length;te++){let fe=z.removed[te],me=E.indexOf(fe);me>=0&&(E[me]=null,S[me].disconnect(fe))}for(let te=0;te<z.added.length;te++){let fe=z.added[te],me=E.indexOf(fe);if(me===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=E.length){E.push(fe),me=Ee;break}else if(E[Ee]===null){E[Ee]=fe,me=Ee;break}if(me===-1)break}let de=S[me];de&&de.connect(fe)}}function Z(z,te){te===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(te.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let te=z.near,fe=z.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(fe=x.depthFar)),I.near=D.near=R.near=te,I.far=D.far=R.far=fe,(k!==I.near||W!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),k=I.near,W=I.far),I.layers.mask=z.layers.mask|6,R.layers.mask=I.layers.mask&-5,D.layers.mask=I.layers.mask&-3;let me=z.parent,de=I.cameras;Z(I,me);for(let Ee=0;Ee<de.length;Ee++)Z(de[Ee],me);I.projectionMatrix.copy(R.projectionMatrix),I.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&z.isPerspectiveCamera&&(L={camera:z,fov:z.fov,zoom:z.zoom}),ne(z,I,me)};function ne(z,te,fe){fe===null?z.matrix.copy(te.matrixWorld):(z.matrix.copy(fe.matrixWorld),z.matrix.invert(),z.matrix.multiply(te.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(te.projectionMatrix),z.projectionMatrixInverse.copy(te.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=fa*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(z){l=z,u!==null&&(u.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(z){return c[z]};let oe=null;function ue(z,te){if(d=te.getViewerPose(h||a),g=te,d!==null){let fe=d.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let me=!1;fe.length!==I.cameras.length&&(I.cameras.length=0,me=!0);for(let Y=0;Y<fe.length;Y++){let q=fe[Y],he=null;if(p!==null)he=p.getViewport(q);else{let B=f.getViewSubImage(u,q);he=B.viewport,Y===0&&(e.setRenderTargetTextures(v,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(v))}let j=N[Y];j===void 0&&(j=new gn,j.layers.enable(Y),j.viewport=new cn,N[Y]=j),j.matrix.fromArray(q.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(q.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(he.x,he.y,he.width,he.height),Y===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),me===!0&&I.cameras.push(j)}let de=s.enabledFeatures;if(de&&de.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Y=f.getDepthInformation(fe[0]);Y&&Y.isValid&&Y.texture&&x.init(Y,s.renderState)}if(de&&de.includes("camera-access")&&_){e.state.unbindTexture(),f=i.getBinding();for(let Y=0;Y<fe.length;Y++){let q=fe[Y].camera;if(q){let he=c[q];he||(he=new Mo,c[q]=he);let j=f.getCameraImage(q);he.sourceTexture=j}}}}for(let fe=0;fe<S.length;fe++){let me=E[fe],de=S[fe];me!==null&&de!==void 0&&de.update(me,te,h||a)}oe&&oe(z,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let Q=new Vp;Q.setAnimationLoop(ue),this.setAnimationLoop=function(z){oe=z},this.dispose=function(){}}},Yv=new Ot,jp=new Tt;jp.set(-1,0,0,0,1,0,0,0,1);function Zv(n,e){function t(x,c){x.matrixAutoUpdate===!0&&x.updateMatrix(),c.value.copy(x.matrix)}function i(x,c){c.color.getRGB(x.fogColor.value,ju(n)),c.isFog?(x.fogNear.value=c.near,x.fogFar.value=c.far):c.isFogExp2&&(x.fogDensity.value=c.density)}function s(x,c,M,T,v){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(x,c):c.isMeshLambertMaterial?(r(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(x,c),f(x,c)):c.isMeshPhongMaterial?(r(x,c),d(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(x,c),u(x,c),c.isMeshPhysicalMaterial&&p(x,c,v)):c.isMeshMatcapMaterial?(r(x,c),g(x,c)):c.isMeshDepthMaterial?r(x,c):c.isMeshDistanceMaterial?(r(x,c),_(x,c)):c.isMeshNormalMaterial?r(x,c):c.isLineBasicMaterial?(a(x,c),c.isLineDashedMaterial&&o(x,c)):c.isPointsMaterial?l(x,c,M,T):c.isSpriteMaterial?h(x,c):c.isShadowMaterial?(x.color.value.copy(c.color),x.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(x,c){x.opacity.value=c.opacity,c.color&&x.diffuse.value.copy(c.color),c.emissive&&x.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(x.map.value=c.map,t(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.bumpMap&&(x.bumpMap.value=c.bumpMap,t(c.bumpMap,x.bumpMapTransform),x.bumpScale.value=c.bumpScale,c.side===Dn&&(x.bumpScale.value*=-1)),c.normalMap&&(x.normalMap.value=c.normalMap,t(c.normalMap,x.normalMapTransform),x.normalScale.value.copy(c.normalScale),c.side===Dn&&x.normalScale.value.negate()),c.displacementMap&&(x.displacementMap.value=c.displacementMap,t(c.displacementMap,x.displacementMapTransform),x.displacementScale.value=c.displacementScale,x.displacementBias.value=c.displacementBias),c.emissiveMap&&(x.emissiveMap.value=c.emissiveMap,t(c.emissiveMap,x.emissiveMapTransform)),c.specularMap&&(x.specularMap.value=c.specularMap,t(c.specularMap,x.specularMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest);let M=e.get(c),T=M.envMap,v=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(jp),x.reflectivity.value=c.reflectivity,x.ior.value=c.ior,x.refractionRatio.value=c.refractionRatio),c.lightMap&&(x.lightMap.value=c.lightMap,x.lightMapIntensity.value=c.lightMapIntensity,t(c.lightMap,x.lightMapTransform)),c.aoMap&&(x.aoMap.value=c.aoMap,x.aoMapIntensity.value=c.aoMapIntensity,t(c.aoMap,x.aoMapTransform))}function a(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,c.map&&(x.map.value=c.map,t(c.map,x.mapTransform))}function o(x,c){x.dashSize.value=c.dashSize,x.totalSize.value=c.dashSize+c.gapSize,x.scale.value=c.scale}function l(x,c,M,T){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.size.value=c.size*M,x.scale.value=T*.5,c.map&&(x.map.value=c.map,t(c.map,x.uvTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function h(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.rotation.value=c.rotation,c.map&&(x.map.value=c.map,t(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,t(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function d(x,c){x.specular.value.copy(c.specular),x.shininess.value=Math.max(c.shininess,1e-4)}function f(x,c){c.gradientMap&&(x.gradientMap.value=c.gradientMap)}function u(x,c){x.metalness.value=c.metalness,c.metalnessMap&&(x.metalnessMap.value=c.metalnessMap,t(c.metalnessMap,x.metalnessMapTransform)),x.roughness.value=c.roughness,c.roughnessMap&&(x.roughnessMap.value=c.roughnessMap,t(c.roughnessMap,x.roughnessMapTransform)),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)}function p(x,c,M){x.ior.value=c.ior,c.diffuseRoughness>0&&(x.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=c.diffuseRoughnessMap,t(c.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),c.sheen>0&&(x.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),x.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(x.sheenColorMap.value=c.sheenColorMap,t(c.sheenColorMap,x.sheenColorMapTransform)),c.sheenRoughnessMap&&(x.sheenRoughnessMap.value=c.sheenRoughnessMap,t(c.sheenRoughnessMap,x.sheenRoughnessMapTransform))),c.clearcoat>0&&(x.clearcoat.value=c.clearcoat,x.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(x.clearcoatMap.value=c.clearcoatMap,t(c.clearcoatMap,x.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,t(c.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(x.clearcoatNormalMap.value=c.clearcoatNormalMap,t(c.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Dn&&x.clearcoatNormalScale.value.negate())),c.dispersion>0&&(x.dispersion.value=c.dispersion),c.retroreflectivity>0&&(x.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(x.iridescence.value=c.iridescence,x.iridescenceIOR.value=c.iridescenceIOR,x.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(x.iridescenceMap.value=c.iridescenceMap,t(c.iridescenceMap,x.iridescenceMapTransform)),c.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=c.iridescenceThicknessMap,t(c.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),c.transmission>0&&(x.transmission.value=c.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),c.transmissionMap&&(x.transmissionMap.value=c.transmissionMap,t(c.transmissionMap,x.transmissionMapTransform)),x.thickness.value=c.thickness,c.thicknessMap&&(x.thicknessMap.value=c.thicknessMap,t(c.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=c.attenuationDistance,x.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(x.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(x.anisotropyMap.value=c.anisotropyMap,t(c.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=c.specularIntensity,x.specularColor.value.copy(c.specularColor),c.specularColorMap&&(x.specularColorMap.value=c.specularColorMap,t(c.specularColorMap,x.specularColorMapTransform)),c.specularIntensityMap&&(x.specularIntensityMap.value=c.specularIntensityMap,t(c.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,c){c.matcap&&(x.matcap.value=c.matcap)}function _(x,c){let M=e.get(c).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Jv(n,e,t,i){let s={},r={};function a(M,T){let v=T.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,T){let v=s[M.id];v===void 0&&(g(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",x));let S=T.program;i.updateUBOMapping(M,S);let E=e.render.frame;r[M.id]!==E&&(h(M),r[M.id]=E)}function l(M){let T=n.createBuffer(),v=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function h(M){let T=s[M.id],v=M.uniforms,S=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,m=v.length;E<m;E++){let b=v[E];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)d(b[L],E,L,S);else d(b,E,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,T,v,S){if(u(M,T,v,S)===!0){let E=M.__offset,m=M.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let R=m[L],D=_(R,!0);f(R,M.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function f(M,T,v){typeof M=="number"||typeof M=="boolean"?T[v]=M:M.isMatrix3?(T[v]=M.elements[0],T[v+1]=M.elements[1],T[v+2]=M.elements[2],T[v+3]=0,T[v+4]=M.elements[3],T[v+5]=M.elements[4],T[v+6]=M.elements[5],T[v+7]=0,T[v+8]=M.elements[6],T[v+9]=M.elements[7],T[v+10]=M.elements[8],T[v+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-v),v):M.toArray(T,v)}function u(M,T,v,S){let E=M.value,m=T+"_"+v;if(Array.isArray(E)){S[m]===void 0&&(S[m]=[]);let b=S[m],L=!1;for(let R=0;R<E.length;R++)p(E[R],b,R)===!0&&(L=!0);return L}return p(E,S,m)}function p(M,T,v){if(T[v]===void 0)return typeof M=="number"||typeof M=="boolean"?T[v]=M:ArrayBuffer.isView(M)?T[v]=M.slice():T[v]=M.clone(),!0;{let S=T[v];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(S.equals(M)===!1)return S.copy(M),!0}}return!1}function g(M){let T=M.uniforms,v=0,S=16;for(let m=0,b=T.length;m<b;m++){let L=Array.isArray(T[m])?T[m]:[T[m]];for(let R=0,D=L.length;R<D;R++){let N=L[R],I=Array.isArray(N.value)?N.value:[N.value],k=Array.isArray(T[m])||Array.isArray(N.value),W=v;for(let F=0,$=I.length;F<$;F++){let Z=I[F],ne=_(Z,k),oe=v%S,ue=oe%ne.boundary,Q=oe+ue;v+=ue,Q!==0&&S-Q<ne.storage&&(v+=S-Q),F===0&&(W=v),v+=ne.storage}let P=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new P((v-W)/Float32Array.BYTES_PER_ELEMENT),N.__offset=W}}let E=v%S;return E>0&&(v+=S-E),M.__size=v,M.__cache={},this}function _(M,T){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?gt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):gt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(M){let T=M.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function c(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:c}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),os=null;function Kv(){return os===null&&(os=new xo($v,16,16,$s,Cn),os.name="DFG_LUT",os.minFilter=qn,os.magFilter=qn,os.wrapS=Ki,os.wrapT=Ki,os.generateMipmaps=!1,os.needsUpdate=!0),os}var wh=class{constructor(e={}){let{canvas:t=hp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ui}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=p,x=new Set([Gc,kc,zc]),c=new Set([ui,Wi,Ra,Cr,Bc,Oc]),M=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,E=null,m=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,N=null,I=null,k=null,W=null;this._outputColorSpace=vn;let P=0,F=0,$=null,Z=-1,ne=null,oe=new cn,ue=new cn,Q=null,z=new Ue(0),te=0,fe=t.width,me=t.height,de=1,Ee=null,Xe=null,Y=new cn(0,0,fe,me),q=new cn(0,0,fe,me),he=!1,j=new Ws,B=new dc,H=!1,ie=!1,ee=new Ot,le=new J,pe=new cn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function ot(){return $===null?de:1}let ce=i;function nn(y,A){return t.getContext(y,A)}let It,sn,Ge,pn,et,tt,O,C,xe,Oe,ye,We,Ye,Ae,Ie,qe,ct,re,Re,Ne,ke,Ze,Je;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Rt,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",$e,!1),ce===null){let A="webgl2";if(ce=nn(A,y),ce===null)throw nn(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(y){throw t.removeEventListener("webglcontextlost",Rt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),_t("WebGLRenderer: "+y.message),y}function xt(){It=new l_(ce),It.init(),ke=new Wv(ce,It),sn=new Kx(ce,It,e,ke),Ge=new Gv(ce,It),sn.reversedDepthBuffer&&u&&Ge.buffers.depth.setReversed(!0),I=ce.createFramebuffer(),k=ce.createFramebuffer(),W=ce.createFramebuffer(),pn=new u_(ce),et=new Rv,tt=new Vv(ce,It,Ge,et,sn,ke,pn),O=new o_(R),C=new cg(ce),Ze=new Jx(ce,C),xe=new c_(ce,C,pn,Ze),Oe=new d_(ce,xe,C,Ze,pn),re=new f_(ce,sn,tt),Ie=new Qx(et),ye=new Av(R,O,It,sn,Ze,Ie),We=new Zv(R,et),Ye=new Pv,Ae=new Fv(It),ct=new Zx(R,O,Ge,Oe,g,l),qe=new kv(R,Oe,sn),Je=new Jv(ce,pn,sn,Ge),Re=new $x(ce,It,pn),Ne=new h_(ce,It,pn),pn.programs=ye.programs,R.capabilities=sn,R.extensions=It,R.properties=et,R.renderLists=Ye,R.shadowMap=qe,R.state=Ge,R.info=pn}_!==ui&&(L=new m_(_,t.width,t.height,o,s,r));let Fe=new pf(R,ce);this.xr=Fe,this.getContext=function(){return ce},this.getContextAttributes=function(){return ce.getContextAttributes()},this.forceContextLoss=function(){let y=It.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=It.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(y){y===void 0||y===de||(de=y,this.setSize(fe,me,!1))},this.getSize=function(y){return y.set(fe,me)},this.setSize=function(y,A,G=!0){if(Fe.isPresenting){gt("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=y,me=A,t.width=Math.floor(y*de),t.height=Math.floor(A*de),G===!0&&(t.style.width=y+"px",t.style.height=A+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.getDrawingBufferSize=function(y){return y.set(fe*de,me*de).floor()},this.setDrawingBufferSize=function(y,A,G){fe=y,me=A,de=G,t.width=Math.floor(y*G),t.height=Math.floor(A*G),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,y,A)},this.setEffects=function(y){if(_===ui){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let A=0;A<y.length;A++)if(y[A].isOutputPass===!0){gt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(oe)},this.getViewport=function(y){return y.copy(Y)},this.setViewport=function(y,A,G,U){y.isVector4?Y.set(y.x,y.y,y.z,y.w):Y.set(y,A,G,U),Ge.viewport(oe.copy(Y).multiplyScalar(ot()).round())},this.getScissor=function(y){return y.copy(q)},this.setScissor=function(y,A,G,U){y.isVector4?q.set(y.x,y.y,y.z,y.w):q.set(y,A,G,U),Ge.scissor(ue.copy(q).multiplyScalar(ot()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(y){Ge.setScissorTest(he=y)},this.setOpaqueSort=function(y){Ee=y},this.setTransparentSort=function(y){Xe=y},this.getClearColor=function(y){return y.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(y=!0,A=!0,G=!0){let U=0;if(y){let X=!1;if($!==null){let Me=$.texture.format;X=x.has(Me)}if(X){let Me=$.texture.type,Le=c.has(Me),_e=ct.getClearColor(),Pe=ct.getClearAlpha(),De=_e.r,rt=_e.g,St=_e.b;Le?(M[0]=De,M[1]=rt,M[2]=St,M[3]=Pe,ce.clearBufferuiv(ce.COLOR,0,M)):(T[0]=De,T[1]=rt,T[2]=St,T[3]=Pe,ce.clearBufferiv(ce.COLOR,0,T))}else U|=ce.COLOR_BUFFER_BIT}A&&(U|=ce.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(U|=ce.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&ce.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),N=y},this.dispose=function(){t.removeEventListener("webglcontextlost",Rt,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),L!==null&&L.dispose(),ct.dispose(),Ye.dispose(),Ae.dispose(),tt.dispose(),et.dispose(),O.dispose(),Oe.dispose(),xe.dispose(),Ze.dispose(),Je.dispose(),ye.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",Ga),Fe.removeEventListener("sessionend",Va),si.stop()};function Rt(y){y.preventDefault(),uo("WebGLRenderer: Context Lost."),D=!0}function ft(){uo("WebGLRenderer: Context Restored."),D=!1;let y=pn.autoReset,A=qe.enabled,G=qe.autoUpdate,U=qe.needsUpdate,X=qe.type;xt(),pn.autoReset=y,qe.enabled=A,qe.autoUpdate=G,qe.needsUpdate=U,qe.type=X}function $e(y){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Pt(y){let A=y.target;A.removeEventListener("dispose",Pt),_n(A)}function _n(y){ii(y),et.remove(y)}function ii(y){let A=et.get(y).programs;A!==void 0&&(A.forEach(function(G){ye.releaseProgram(G)}),(y.isShaderMaterial||y.isNodeMaterial)&&ye.releaseShaderCache(y))}this.renderBufferDirect=function(y,A,G,U,X,Me){A===null&&(A=Te);let Le=X.isMesh&&X.matrixWorld.determinantAffine()<0,_e=V(y,A,G,U,X);Ge.setMaterial(U,Le);let Pe=G.index,De=1;if(U.wireframe===!0){if(Pe=xe.getWireframeAttribute(G),Pe===void 0)return;De=2}let rt=G.drawRange,St=G.attributes.position,Qe=rt.start*De,Et=(rt.start+rt.count)*De;Me!==null&&(Qe=Math.max(Qe,Me.start*De),Et=Math.min(Et,(Me.start+Me.count)*De)),Pe!==null?(Qe=Math.max(Qe,0),Et=Math.min(Et,Pe.count)):St!=null&&(Qe=Math.max(Qe,0),Et=Math.min(Et,St.count));let Ht=Et-Qe;if(Ht<0||Ht===1/0)return;Ze.setup(X,U,_e,G,Pe);let Zt,Ft=Re;if(Pe!==null&&(Zt=C.get(Pe),Ft=Ne,Ft.setIndex(Zt)),X.isMesh)U.wireframe===!0?(Ge.setLineWidth(U.wireframeLinewidth*ot()),Ft.setMode(ce.LINES)):Ft.setMode(ce.TRIANGLES);else if(X.isLine){let En=U.linewidth;En===void 0&&(En=1),Ge.setLineWidth(En*ot()),X.isLineSegments?Ft.setMode(ce.LINES):X.isLineLoop?Ft.setMode(ce.LINE_LOOP):Ft.setMode(ce.LINE_STRIP)}else X.isPoints?Ft.setMode(ce.POINTS):X.isSprite&&Ft.setMode(ce.TRIANGLES);if(X.isBatchedMesh)if(It.get("WEBGL_multi_draw"))Ft.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let En=X._multiDrawStarts,se=X._multiDrawCounts,be=X._multiDrawCount,Se=Pe?C.get(Pe).bytesPerElement:1,Ke=et.get(U).currentProgram.getUniforms();for(let nt=0;nt<be;nt++)Ke.setValue(ce,"_gl_DrawID",nt),Ft.render(En[nt]/Se,se[nt])}else if(X.isInstancedMesh)Ft.renderInstances(Qe,Ht,X.count);else if(G.isInstancedBufferGeometry){let En=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,se=Math.min(G.instanceCount,En);Ft.renderInstances(Qe,Ht,se)}else Ft.render(Qe,Ht)};function mi(y,A,G,U){N!==null&&y.isNodeMaterial&&N.setObject(U,y),H===!0&&Ie.setState(y,G,!1),y.transparent===!0&&y.side===Wt&&y.forceSinglePass===!1?(y.side=Dn,y.needsUpdate=!0,Os(y,A,U),y.side=Zs,y.needsUpdate=!0,Os(y,A,U),y.side=Wt):Os(y,A,U)}this.compile=function(y,A,G=null){G===null&&(G=y),N!==null&&N.renderStart(y,A,G),E=Ae.get(G),E.init(A),b.push(E),G.traverseVisible(function(X){X.isLight&&X.layers.test(A.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),y!==G&&y.traverseVisible(function(X){X.isLight&&X.layers.test(A.layers)&&(E.pushLight(X),X.castShadow&&E.pushShadow(X))}),E.setupLights(),N!==null&&N.updateLights(E.state.lightsArray),ie=this.localClippingEnabled,H=Ie.init(this.clippingPlanes,ie),H===!0&&Ie.setGlobalState(this.clippingPlanes,A),N!==null&&qe.render(E.state.shadowsArray,G,A);let U=new Set;return y.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let Me=X.material;if(Me)if(Array.isArray(Me))for(let Le=0;Le<Me.length;Le++){let _e=Me[Le];mi(_e,G,A,X),U.add(_e)}else mi(Me,G,A,X),U.add(Me)}),E=b.pop(),N!==null&&N.renderEnd(),U},this.compileAsync=function(y,A,G=null){let U=this.compile(y,A,G);return new Promise(X=>{function Me(){if(U.forEach(function(Le){let Pe=et.get(Le).currentProgram;(Pe===void 0||Pe.isReady())&&U.delete(Le)}),U.size===0){X(y);return}setTimeout(Me,10)}It.get("KHR_parallel_shader_compile")!==null?Me():setTimeout(Me,10)})};let ka=null;function Vh(y){ka&&ka(y)}function Ga(){si.stop()}function Va(){si.start()}let si=new Vp;si.setAnimationLoop(Vh),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(y){ka=y,Fe.setAnimationLoop(y),y===null?si.stop():si.start()},Fe.addEventListener("sessionstart",Ga),Fe.addEventListener("sessionend",Va),this.render=function(y,A){if(A!==void 0&&A.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;N!==null&&N.renderStart(y,A);let G=Fe.enabled===!0&&Fe.isPresenting===!0,U=L!==null&&($===null||G)&&L.begin(R,$);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(A),A=Fe.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,A,$),E=Ae.get(y,b.length),E.init(A),E.state.textureUnits=tt.getTextureUnits(),b.push(E),ee.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?B.setFromArrayCamera(A):j.setFromProjectionMatrix(ee,bi,A.reversedDepth),ie=this.localClippingEnabled,H=Ie.init(this.clippingPlanes,ie),S=Ye.get(y,m.length),S.init(),m.push(S),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Gr(Le,A,-1/0,R.sortObjects)}Gr(y,A,0,R.sortObjects),S.finish(),N!==null&&N.updateLights(E.state.lightsArray),R.sortObjects===!0&&S.sort(Ee,Xe),ze=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,ze&&ct.addToRenderList(S,y),this.info.autoReset===!0&&this.info.reset(),H===!0&&Ie.beginShadows();let X=E.state.shadowsArray;if(qe.render(X,y,A),H===!0&&Ie.endShadows(),(U&&L.hasRenderPass())===!1){let Le=S.opaque,_e=S.transmissive;if(E.setupLights(),A.isArrayCamera){let Pe=A.cameras;if(_e.length>0)for(let De=0,rt=Pe.length;De<rt;De++){let St=Pe[De];ml(Le,_e,y,St)}ze&&ct.render(y);for(let De=0,rt=Pe.length;De<rt;De++){let St=Pe[De];Wa(S,y,St,St.viewport)}}else _e.length>0&&ml(Le,_e,y,A),ze&&ct.render(y),Wa(S,y,A)}$!==null&&F===0&&(tt.updateMultisampleRenderTarget($),tt.updateRenderTargetMipmap($)),U&&L.end(R),y.isScene===!0&&y.onAfterRender(R,y,A),Ze.resetDefaultState(),Z=-1,ne=null,b.pop(),b.length>0?(E=b[b.length-1],tt.setTextureUnits(E.state.textureUnits),H===!0&&Ie.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?S=m[m.length-1]:S=null,N!==null&&N.renderEnd()};function Gr(y,A,G,U){if(y.visible===!1)return;if(y.layers.test(A.layers)){if(y.isGroup)G=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(A);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let Le=A.isArrayCamera?B:j;if(!y.frustumCulled||y.intersectsFrustum(Le)){U&&pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ee);let _e=Oe.update(y),Pe=y.material;Pe.visible&&S.push(y,_e,Pe,G,pe.z,null,A)}}else if(y.isMesh||y.isLine||y.isPoints){let Le=A.isArrayCamera?B:j;if(!y.frustumCulled||y.intersectsFrustum(Le)){let _e=Oe.update(y),Pe=y.material;if(U&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),pe.copy(y.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),pe.copy(_e.boundingSphere.center)),pe.applyMatrix4(y.matrixWorld).applyMatrix4(ee)),Array.isArray(Pe)){let De=_e.groups;for(let rt=0,St=De.length;rt<St;rt++){let Qe=De[rt],Et=Pe[Qe.materialIndex];Et&&Et.visible&&S.push(y,_e,Et,G,pe.z,Qe,A)}}else Pe.visible&&S.push(y,_e,Pe,G,pe.z,null,A)}}}let Me=y.children;for(let Le=0,_e=Me.length;Le<_e;Le++)Gr(Me[Le],A,G,U)}function Wa(y,A,G,U){let{opaque:X,transmissive:Me,transparent:Le}=y;E.setupLightsView(G),H===!0&&Ie.setGlobalState(R.clippingPlanes,G),U&&Ge.viewport(oe.copy(U)),X.length>0&&Vr(X,A,G),Me.length>0&&Vr(Me,A,G),Le.length>0&&Vr(Le,A,G),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function ml(y,A,G,U){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[U.id]===void 0){let Qe=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[U.id]=new yn(1,1,{generateMipmaps:!0,type:Qe?Cn:ui,minFilter:Rr,samples:Math.max(4,sn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let Me=E.state.transmissionRenderTarget[U.id],Le=U.viewport||oe;Me.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let _e=R.getRenderTarget(),Pe=R.getActiveCubeFace(),De=R.getActiveMipmapLevel();R.setRenderTarget(Me),R.getClearColor(z),te=R.getClearAlpha(),te<1&&R.setClearColor(16777215,.5),R.clear(),ze&&ct.render(G);let rt=R.toneMapping;R.toneMapping=rs;let St=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),E.setupLightsView(U),H===!0&&Ie.setGlobalState(R.clippingPlanes,U),Vr(y,G,U),tt.updateMultisampleRenderTarget(Me),tt.updateRenderTargetMipmap(Me),It.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Et=0,Ht=A.length;Et<Ht;Et++){let Zt=A[Et],{object:Ft,geometry:En,material:se,group:be}=Zt;if(se.side===Wt&&Ft.layers.test(U.layers)){let Se=se.side;se.side=Dn,se.needsUpdate=!0,gl(Ft,G,U,En,se,be),se.side=Se,se.needsUpdate=!0,Qe=!0}}Qe===!0&&(tt.updateMultisampleRenderTarget(Me),tt.updateRenderTargetMipmap(Me))}R.setRenderTarget(_e,Pe,De),R.setClearColor(z,te),St!==void 0&&(U.viewport=St),R.toneMapping=rt}function Vr(y,A,G){let U=A.isScene===!0?A.overrideMaterial:null;for(let X=0,Me=y.length;X<Me;X++){let Le=y[X],{object:_e,geometry:Pe,group:De}=Le,rt=Le.material;rt.allowOverride===!0&&U!==null&&(rt=U),_e.layers.test(G.layers)&&gl(_e,A,G,Pe,rt,De)}}function gl(y,A,G,U,X,Me){N!==null&&X.isNodeMaterial&&N.setObject(y,X),y.onBeforeRender(R,A,G,U,X,Me),y.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),X.onBeforeRender(R,A,G,U,y,Me),X.transparent===!0&&X.side===Wt&&X.forceSinglePass===!1?(X.side=Dn,X.needsUpdate=!0,R.renderBufferDirect(G,A,U,X,y,Me),X.side=Zs,X.needsUpdate=!0,R.renderBufferDirect(G,A,U,X,y,Me),X.side=Wt):R.renderBufferDirect(G,A,U,X,y,Me),y.onAfterRender(R,A,G,U,X,Me)}function Xa(y){let A=0;for(let G of y)G.texture!==null&&A++;return A}function Os(y,A,G){A.isScene!==!0&&(A=Te);let U=et.get(y),X=E.state.lights,Me=E.state.shadowsArray,Le=X.state.version,_e=ye.getParameters(y,X.state,Me,A,G,E.state.lightProbeGridArray),Pe=ye.getProgramCacheKey(_e),De=U.programs;U.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,U.fog=A.fog;let rt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;U.envMap=O.get(y.envMap||U.environment,rt),U.envMapRotation=U.environment!==null&&y.envMap===null?A.environmentRotation:y.envMapRotation,De===void 0&&(y.addEventListener("dispose",Pt),De=new Map,U.programs=De,U.programVariants=new Map);let St=De.get(Pe);if(St!==void 0){if(U.currentProgram===St&&U.lightsStateVersion===Le)return w(y,_e),St}else _e.uniforms=ye.getUniforms(y),N!==null&&y.isNodeMaterial&&N.build(y,G,_e),y.onBeforeCompile(_e,R),St=ye.acquireProgram(_e,Pe),De.set(Pe,St),U.uniforms=_e.uniforms;let Qe=U.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Qe.clippingPlanes=Ie.uniform),w(y,_e),U.needsLights=ae(y),U.lightsStateVersion=Le,U.needsLights&&(Qe.ambientLightColor.value=X.state.ambient,Qe.sunLights.value=X.state.sun,Qe.sunLightShadows.value=X.state.sunShadow,Qe.directionalLights.value=X.state.directional,Qe.directionalLightShadows.value=X.state.directionalShadow,Qe.spotLights.value=X.state.spot,Qe.spotLightShadows.value=X.state.spotShadow,Qe.rectAreaLights.value=X.state.rectArea,Qe.ltc_1.value=X.state.rectAreaLTC1,Qe.ltc_2.value=X.state.rectAreaLTC2,Qe.pointLights.value=X.state.point,Qe.pointLightShadows.value=X.state.pointShadow,Qe.hemisphereLights.value=X.state.hemi,Qe.sunShadowMatrix.value=X.state.sunShadowMatrix,Qe.sunShadowCascade.value=X.state.sunShadowCascade,Qe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Qe.spotLightMatrix.value=X.state.spotLightMatrix,Qe.spotLightMap.value=X.state.spotLightMap,Qe.pointShadowMatrix.value=X.state.pointShadowMatrix),U.numLightProbeGrids=Xa(E.state.lightProbeGridArray),U.currentProgram=St,U.uniformsList=null,St}function Wh(y,A,G,U,X){let Me=et.get(y),Le=Me.currentProgram.id+","+U+","+X,_e=Me.programVariants.get(Le);return _e===void 0?(_e=Os(y,A,G),Me.programVariants.set(Le,_e)):(Me.currentProgram=_e,Me.uniformsList=null,Me.outputColorSpace=U,Me.toneMapping=X),_e}function xl(y){if(y.uniformsList===null){let A=y.currentProgram.getUniforms();y.uniformsList=Ca.seqWithValue(A.seq,y.uniforms)}return y.uniformsList}function w(y,A){let G=et.get(y);G.outputColorSpace=A.outputColorSpace,G.batching=A.batching,G.batchingColor=A.batchingColor,G.instancing=A.instancing,G.instancingColor=A.instancingColor,G.instancingMorph=A.instancingMorph,G.skinning=A.skinning,G.morphTargets=A.morphTargets,G.morphNormals=A.morphNormals,G.morphColors=A.morphColors,G.morphTargetsCount=A.morphTargetsCount,G.numClippingPlanes=A.numClippingPlanes,G.numIntersection=A.numClipIntersection,G.vertexAlphas=A.vertexAlphas,G.vertexTangents=A.vertexTangents,G.toneMapping=A.toneMapping}function V(y,A,G,U,X){A.isScene!==!0&&(A=Te),tt.resetTextureUnits();let Me=A.fog,Le=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?A.environment:null,_e=$===null?R.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Gt.workingColorSpace,Pe=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,De=O.get(U.envMap||Le,Pe),rt=U.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,St=!!G.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Qe=!!G.morphAttributes.position,Et=!!G.morphAttributes.normal,Ht=!!G.morphAttributes.color,Zt=rs;U.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Zt=R.toneMapping);let Ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,En=Ft!==void 0?Ft.length:0,se=et.get(U),be=E.state.lights;if(H===!0&&(ie===!0||y!==ne)){let Lt=y===ne&&U.id===Z;Ie.setState(U,y,Lt)}let Se=!1,Ke=!1;U.version===se.__version?se.needsLights&&se.lightsStateVersion!==be.state.version||X.isBatchedMesh&&se.batching===!1||!X.isBatchedMesh&&se.batching===!0||X.isBatchedMesh&&se.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&se.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&se.instancing===!1||!X.isInstancedMesh&&se.instancing===!0||X.isSkinnedMesh&&se.skinning===!1||!X.isSkinnedMesh&&se.skinning===!0||X.isInstancedMesh&&se.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&se.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&se.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&se.instancingMorph===!1&&X.morphTexture!==null||se.envMap!==De||U.fog===!0&&se.fog!==Me||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Ie.numPlanes||se.numIntersection!==Ie.numIntersection)||se.vertexAlphas!==rt||se.vertexTangents!==St||se.morphTargets!==Qe||se.morphNormals!==Et||se.morphColors!==Ht||se.morphTargetsCount!==En||se.numLightProbeGrids!==Xa(E.state.lightProbeGridArray)?Se=!0:(se.outputColorSpace!==_e||se.toneMapping!==Zt)&&(Ke=!0):(Se=!0,se.__version=U.version);let nt=se.currentProgram;(Se===!0||Ke===!0)&&(nt=Ke===!0?Wh(U,A,X,_e,Zt):Os(U,A,X),N&&U.isNodeMaterial&&N.onUpdateProgram(U,nt,se));let ut=!1,mt=!1,Mt=!1,at=nt.getUniforms(),zt=se.uniforms;if(Ge.useProgram(nt.program)&&(ut=!0,mt=!0,Mt=!0),U.id!==Z&&(Z=U.id,mt=!0),ut||ne!==y){Ge.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),at.setValue(ce,"projectionMatrix",y.projectionMatrix),at.setValue(ce,"viewMatrix",y.matrixWorldInverse);let Qt=at.map.cameraPosition;Qt!==void 0&&Qt.setValue(ce,le.setFromMatrixPosition(y.matrixWorld)),sn.logarithmicDepthBuffer&&at.setValue(ce,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&at.setValue(ce,"isOrthographic",y.isOrthographicCamera===!0),ne!==y&&(ne=y,mt=!0,Mt=!0)}if(se.needsLights&&(be.state.sunShadowMap.length>0&&at.setValue(ce,"sunShadowMap",be.state.sunShadowMap,tt),be.state.directionalShadowMap.length>0&&at.setValue(ce,"directionalShadowMap",be.state.directionalShadowMap,tt),be.state.spotShadowMap.length>0&&at.setValue(ce,"spotShadowMap",be.state.spotShadowMap,tt),be.state.pointShadowMap.length>0&&at.setValue(ce,"pointShadowMap",be.state.pointShadowMap,tt)),X.isSkinnedMesh){at.setOptional(ce,X,"bindMatrix"),at.setOptional(ce,X,"bindMatrixInverse");let Lt=X.skeleton;Lt&&(Lt.boneTexture===null&&Lt.computeBoneTexture(),at.setValue(ce,"boneTexture",Lt.boneTexture,tt))}X.isBatchedMesh&&(at.setOptional(ce,X,"batchingTexture"),at.setValue(ce,"batchingTexture",X._matricesTexture,tt),at.setOptional(ce,X,"batchingIdTexture"),at.setValue(ce,"batchingIdTexture",X._indirectTexture,tt),at.setOptional(ce,X,"batchingColorTexture"),X._colorsTexture!==null&&at.setValue(ce,"batchingColorTexture",X._colorsTexture,tt));let kt=G.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&re.update(X,G,nt),(mt||se.receiveShadow!==X.receiveShadow)&&(se.receiveShadow=X.receiveShadow,at.setValue(ce,"receiveShadow",X.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&A.environment!==null&&(zt.envMapIntensity.value=A.environmentIntensity),zt.dfgLUT!==void 0&&(zt.dfgLUT.value=Kv()),mt){if(at.setValue(ce,"toneMappingExposure",R.toneMappingExposure),se.needsLights&&K(zt,Mt),Me&&U.fog===!0&&We.refreshFogUniforms(zt,Me),We.refreshMaterialUniforms(zt,U,de,me,E.state.transmissionRenderTarget[y.id]),se.needsLights&&se.numLightProbeGrids>0){let Lt=v,Qt=0;for(let bt of E.state.lightProbeGridArray)bt.texture!==null&&(Lt.textures[Qt]=bt.texture,Lt.min[Qt]=bt.boundingBox.min,Lt.max[Qt]=bt.boundingBox.max,Lt.resolution[Qt]=bt.resolution,Lt.intensity[Qt]=bt.intensity,Qt++);for(let bt in Lt)Lt[bt].length=Qt;zt.probesSH.value=Lt.textures,zt.probesMin.value=Lt.min,zt.probesMax.value=Lt.max,zt.probesResolution.value=Lt.resolution,zt.probesIntensity.value=Lt.intensity}Ca.upload(ce,xl(se),zt,tt)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(Ca.upload(ce,xl(se),zt,tt),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&at.setValue(ce,"center",X.center),at.setValue(ce,"modelViewMatrix",X.modelViewMatrix),at.setValue(ce,"normalMatrix",X.normalMatrix),at.setValue(ce,"modelMatrix",X.matrixWorld),U.uniformsGroups!==void 0){let Lt=U.uniformsGroups;for(let Qt=0,bt=Lt.length;Qt<bt;Qt++){let Bt=Lt[Qt];Je.update(Bt,nt),Je.bind(Bt,nt)}}return nt}function K(y,A){y.ambientLightColor.needsUpdate=A,y.sunLights.needsUpdate=A,y.sunLightShadows.needsUpdate=A,y.directionalLights.needsUpdate=A,y.directionalLightShadows.needsUpdate=A,y.pointLights.needsUpdate=A,y.pointLightShadows.needsUpdate=A,y.spotLights.needsUpdate=A,y.spotLightShadows.needsUpdate=A,y.rectAreaLights.needsUpdate=A,y.hemisphereLights.needsUpdate=A}function ae(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(y,A,G){let U=et.get(y);U.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),et.get(y.texture).__webglTexture=A,et.get(y.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:G,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,A){let G=et.get(y);G.__webglFramebuffer=A,G.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(y,A=0,G=0){$=y,P=A,F=G;let U=null,X=!1,Me=!1;if(y){let _e=et.get(y);if(_e.__useDefaultFramebuffer!==void 0){Ge.bindFramebuffer(ce.FRAMEBUFFER,_e.__webglFramebuffer),oe.copy(y.viewport),ue.copy(y.scissor),Q=y.scissorTest,Ge.viewport(oe),Ge.scissor(ue),Ge.setScissorTest(Q),Z=-1;return}else if(_e.__webglFramebuffer===void 0)tt.setupRenderTarget(y);else if(_e.__hasExternalTextures)tt.rebindTextures(y,et.get(y.texture).__webglTexture,et.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let rt=y.depthTexture;if(_e.__boundDepthTexture!==rt){if(rt!==null&&et.has(rt)&&(y.width!==rt.image.width||y.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(y)}}let Pe=y.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(Me=!0);let De=et.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(De[A])?U=De[A][G]:U=De[A],X=!0):y.samples>0&&tt.useMultisampledRTT(y)===!1?U=et.get(y).__webglMultisampledFramebuffer:Array.isArray(De)?U=De[G]:U=De,oe.copy(y.viewport),ue.copy(y.scissor),Q=y.scissorTest}else oe.copy(Y).multiplyScalar(de).round(),ue.copy(q).multiplyScalar(de).round(),Q=he;if(G!==0&&(U=I),Ge.bindFramebuffer(ce.FRAMEBUFFER,U)&&Ge.drawBuffers(y,U),Ge.viewport(oe),Ge.scissor(ue),Ge.setScissorTest(Q),X){let _e=et.get(y.texture);ce.framebufferTexture2D(ce.FRAMEBUFFER,ce.COLOR_ATTACHMENT0,ce.TEXTURE_CUBE_MAP_POSITIVE_X+A,_e.__webglTexture,G)}else if(Me){let _e=A;for(let Pe=0;Pe<y.textures.length;Pe++){let De=et.get(y.textures[Pe]);ce.framebufferTextureLayer(ce.FRAMEBUFFER,ce.COLOR_ATTACHMENT0+Pe,De.__webglTexture,G,_e)}}else if(y!==null&&G!==0){let _e=et.get(y.texture);ce.framebufferTexture2D(ce.FRAMEBUFFER,ce.COLOR_ATTACHMENT0,ce.TEXTURE_2D,_e.__webglTexture,G)}Z=-1};function ge(y){let A=et.get(y);return(A.__readFormat!==y.format||A.__readType!==y.type)&&(A.__readFormat=y.format,A.__readType=y.type,A.__formatReadable=sn.textureFormatReadable(y.format),A.__typeReadable=sn.textureTypeReadable(y.type)),A}this.readRenderTargetPixels=function(y,A,G,U,X,Me,Le,_e=0){if(!(y&&y.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe){let De=Ge.getBoundFramebuffer(ce.READ_FRAMEBUFFER);Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,Pe);try{let rt=y.textures[_e],St=rt.format,Qe=rt.type;y.textures.length>1&&ce.readBuffer(ce.COLOR_ATTACHMENT0+_e);let Et=ge(rt);if(Et.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=y.width-U&&G>=0&&G<=y.height-X&&ce.readPixels(A,G,U,X,ke.convert(St),ke.convert(Qe),Me)}finally{Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(y,A,G,U,X,Me,Le,_e=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&Le!==void 0&&(Pe=Pe[Le]),Array.isArray(Pe)&&(Pe=Pe[0]),Pe)if(A>=0&&A<=y.width-U&&G>=0&&G<=y.height-X){let De=Ge.getBoundFramebuffer(ce.READ_FRAMEBUFFER);Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,Pe);let rt=y.textures[_e],St=rt.format,Qe=rt.type;y.textures.length>1&&ce.readBuffer(ce.COLOR_ATTACHMENT0+_e);let Et=ge(rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=ce.createBuffer();ce.bindBuffer(ce.PIXEL_PACK_BUFFER,Ht),ce.bufferData(ce.PIXEL_PACK_BUFFER,Me.byteLength,ce.STREAM_READ),ce.readPixels(A,G,U,X,ke.convert(St),ke.convert(Qe),0),ce.bindBuffer(ce.PIXEL_PACK_BUFFER,null),Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,De);let Zt=ce.fenceSync(ce.SYNC_GPU_COMMANDS_COMPLETE,0);return ce.flush(),await fp(ce,Zt,4),ce.bindBuffer(ce.PIXEL_PACK_BUFFER,Ht),ce.getBufferSubData(ce.PIXEL_PACK_BUFFER,0,Me),ce.bindBuffer(ce.PIXEL_PACK_BUFFER,null),ce.deleteBuffer(Ht),ce.deleteSync(Zt),Me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,A=null,G=0){let U=Math.pow(2,-G),X=Math.floor(y.image.width*U),Me=Math.floor(y.image.height*U),Le=A!==null?A.x:0,_e=A!==null?A.y:0;tt.setTexture2D(y,0),Ge.activeTexture(ce.TEXTURE0),ce.copyTexSubImage2D(ce.TEXTURE_2D,G,0,0,Le,_e,X,Me),Ge.unbindTexture()},this.copyTextureToTexture=function(y,A,G=null,U=null,X=0,Me=0){let Le,_e,Pe,De,rt,St,Qe,Et,Ht,Zt=y.isCompressedTexture?y.mipmaps[Me]:y.image;if(G!==null)Le=G.max.x-G.min.x,_e=G.max.y-G.min.y,Pe=G.isBox3?G.max.z-G.min.z:1,De=G.min.x,rt=G.min.y,St=G.isBox3?G.min.z:0;else{let at=Math.pow(2,-X);Le=Math.floor(y.width*at),_e=Math.floor(y.height*at),y.isDataArrayTexture?Pe=Zt.depth:y.isData3DTexture?Pe=Math.floor(Zt.depth*at):Pe=1,De=0,rt=0,St=0}U!==null?(Qe=U.x,Et=U.y,Ht=U.z):(Qe=0,Et=0,Ht=0);let Ft=ke.convert(A.format),En=ke.convert(A.type),se;A.isData3DTexture?(tt.setTexture3D(A,0),se=ce.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(tt.setTexture2DArray(A,0),se=ce.TEXTURE_2D_ARRAY):(tt.setTexture2D(A,0),se=ce.TEXTURE_2D),Ge.activeTexture(ce.TEXTURE0),Ge.pixelStorei(ce.UNPACK_FLIP_Y_WEBGL,A.flipY),Ge.pixelStorei(ce.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),Ge.pixelStorei(ce.UNPACK_ALIGNMENT,A.unpackAlignment);let be=Ge.getParameter(ce.UNPACK_ROW_LENGTH),Se=Ge.getParameter(ce.UNPACK_IMAGE_HEIGHT),Ke=Ge.getParameter(ce.UNPACK_SKIP_PIXELS),nt=Ge.getParameter(ce.UNPACK_SKIP_ROWS),ut=Ge.getParameter(ce.UNPACK_SKIP_IMAGES);Ge.pixelStorei(ce.UNPACK_ROW_LENGTH,Zt.width),Ge.pixelStorei(ce.UNPACK_IMAGE_HEIGHT,Zt.height),Ge.pixelStorei(ce.UNPACK_SKIP_PIXELS,De),Ge.pixelStorei(ce.UNPACK_SKIP_ROWS,rt),Ge.pixelStorei(ce.UNPACK_SKIP_IMAGES,St);let mt=y.isDataArrayTexture||y.isData3DTexture,Mt=A.isDataArrayTexture||A.isData3DTexture;if(y.isDepthTexture){let at=et.get(y),zt=et.get(A),kt=et.get(at.__renderTarget),Lt=et.get(zt.__renderTarget);Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,kt.__webglFramebuffer),Ge.bindFramebuffer(ce.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Qt=0;Qt<Pe;Qt++)mt&&(ce.framebufferTextureLayer(ce.READ_FRAMEBUFFER,ce.COLOR_ATTACHMENT0,et.get(y).__webglTexture,X,St+Qt),ce.framebufferTextureLayer(ce.DRAW_FRAMEBUFFER,ce.COLOR_ATTACHMENT0,et.get(A).__webglTexture,Me,Ht+Qt)),ce.blitFramebuffer(De,rt,De+Le,rt+_e,Qe,Et,Qe+Le,Et+_e,ce.DEPTH_BUFFER_BIT,ce.NEAREST);Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(ce.DRAW_FRAMEBUFFER,null)}else if(X!==0||y.isRenderTargetTexture||et.has(y)){let at=et.get(y),zt=et.get(A);Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,k),Ge.bindFramebuffer(ce.DRAW_FRAMEBUFFER,W);for(let kt=0;kt<Pe;kt++)mt?ce.framebufferTextureLayer(ce.READ_FRAMEBUFFER,ce.COLOR_ATTACHMENT0,at.__webglTexture,X,St+kt):ce.framebufferTexture2D(ce.READ_FRAMEBUFFER,ce.COLOR_ATTACHMENT0,ce.TEXTURE_2D,at.__webglTexture,X),Mt?ce.framebufferTextureLayer(ce.DRAW_FRAMEBUFFER,ce.COLOR_ATTACHMENT0,zt.__webglTexture,Me,Ht+kt):ce.framebufferTexture2D(ce.DRAW_FRAMEBUFFER,ce.COLOR_ATTACHMENT0,ce.TEXTURE_2D,zt.__webglTexture,Me),X!==0?ce.blitFramebuffer(De,rt,De+Le,rt+_e,Qe,Et,Qe+Le,Et+_e,ce.COLOR_BUFFER_BIT,ce.NEAREST):Mt?ce.copyTexSubImage3D(se,Me,Qe,Et,Ht+kt,De,rt,Le,_e):ce.copyTexSubImage2D(se,Me,Qe,Et,De,rt,Le,_e);Ge.bindFramebuffer(ce.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(ce.DRAW_FRAMEBUFFER,null)}else Mt?y.isDataTexture||y.isData3DTexture?ce.texSubImage3D(se,Me,Qe,Et,Ht,Le,_e,Pe,Ft,En,Zt.data):A.isCompressedArrayTexture?ce.compressedTexSubImage3D(se,Me,Qe,Et,Ht,Zt.width,Zt.height,Pe,Ft,Zt.data):ce.texSubImage3D(se,Me,Qe,Et,Ht,Le,_e,Pe,Ft,En,Zt):y.isDataTexture?ce.texSubImage2D(ce.TEXTURE_2D,Me,Qe,Et,Le,_e,Ft,En,Zt.data):y.isCompressedTexture?ce.compressedTexSubImage2D(ce.TEXTURE_2D,Me,Qe,Et,Zt.width,Zt.height,Ft,Zt.data):ce.texSubImage2D(ce.TEXTURE_2D,Me,Qe,Et,Le,_e,Ft,En,Zt);Ge.pixelStorei(ce.UNPACK_ROW_LENGTH,be),Ge.pixelStorei(ce.UNPACK_IMAGE_HEIGHT,Se),Ge.pixelStorei(ce.UNPACK_SKIP_PIXELS,Ke),Ge.pixelStorei(ce.UNPACK_SKIP_ROWS,nt),Ge.pixelStorei(ce.UNPACK_SKIP_IMAGES,ut),Me===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&ce.generateMipmap(se),Ge.unbindTexture()},this.initRenderTarget=function(y){et.get(y).__webglFramebuffer===void 0&&tt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?tt.setTextureCube(y,0):y.isData3DTexture?tt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?tt.setTexture2DArray(y,0):tt.setTexture2D(y,0),Ge.unbindTexture()},this.resetState=function(){P=0,F=0,$=null,Ge.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var Da={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var yi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Qv=new Er(-1,1,1,-1,0,1),mf=class extends vt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},jv=new mf,Ks=class{constructor(e){this._mesh=new He(jv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Qv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Na=class extends yi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Us.clone(e.uniforms),this.material=new tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ks(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Qo=class extends yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ch=class extends yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ir=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new we);this._width=i.width,this._height=i.height,t=new yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Na(Da),this.copyPass.material.blending=Is,this.timer=new Do}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Qo!==void 0&&(a instanceof Qo?i=!0:a instanceof Ch&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new we);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var hs=class extends yi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ue}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var e0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fs=class n extends yi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new we(e.x,e.y):new we(256,256),this.clearColor=new Ue(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new yn(r,a,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let f=new yn(r,a,{type:Cn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+d,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new yn(r,a,{type:Cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=e0;this.highPassUniforms=Us.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new we(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Us.clone(Da.uniforms),this.blendMaterial=new tn({uniforms:this.copyUniforms,vertexShader:Da.vertexShader,fragmentShader:Da.fragmentShader,premultipliedAlpha:!0,blending:Sn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ue,this._oldClearAlpha=1,this._basic=new dt,this._fsQuad=new Ks(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new we(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,h=o+l;s.push((a*o+(a+1)*l)/h),r.push(h)}return new tn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new we(.5,.5)},direction:{value:new we(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fs.BlurDirectionX=new we(1,0);Fs.BlurDirectionY=new we(0,1);var jo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ph=class extends yi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Us.clone(jo.uniforms),this.material=new ba({name:jo.name,uniforms:this.uniforms,vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader}),this._fsQuad=new Ks(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Gt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===No?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Uo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ar?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function wt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new vt;l.morphTargetsRelative=o;let h=0;for(let d=0;d<n.length;++d){let f=n[d],u=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,g,d),h+=g}}if(t){let d=0,f=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+d);d+=n[u].attributes.position.count}l.setIndex(f)}for(let d in r){let f=t0(r[d]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,f)}for(let d in a){let f=a[d][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<f;++u){let p=[];for(let _=0;_<a[d].length;++_)p.push(a[d][_][u]);let g=t0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(g)}}}return l}function t0(n){let e,t,i,s=-1,r=0;for(let h=0;h<n.length;++h){let d=n[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=d.isInterleavedBufferAttribute?li:d.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let a=new e(r),o=new en(a,t,i),l=0;for(let h=0;h<n.length;++h){let d=n[h];if(d.isInterleavedBufferAttribute){let f=l/t;for(let u=0,p=d.count;u<p;u++)for(let g=0;g<t;g++){let _=d.getComponent(u,g);o.setComponent(u+f,g,_)}}else a.set(d.array,l);l+=d.count*t}return s!==void 0&&(o.gpuType=s),o}var s0=new Float64Array(1),n0=new Int32Array(s0.buffer);function Ih(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),h=o*l,d=new Float64Array(r*s),f=0;for(let E of i){let m=E.itemSize;for(let b=0;b<r;b++)for(let L=0;L<m;L++){let R=Math.trunc(E.getComponent(b,L)*l+h)+0;d[b*s+f+L]=R===R?R:.5}f+=m}let u=1;for(;u<r*2;)u<<=1;let p=u-1,g=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),c=new Uint32Array(a),M=0;for(let E=0;E<a;E++){let m=t?t.getX(E):E,b=_[m];if(b===4294967295){let L=m*s,R=-2128831035;for(let N=0;N<s;N++)s0[0]=d[L+N],R^=n0[0]^n0[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let D=R&p;for(;;){let N=g[D];if(N===4294967295){x[M]=m,b=M++,g[D]=m;break}let I=N*s,k=!0;for(let W=0;W<s;W++)if(d[I+W]!==d[L+W]){k=!1;break}if(k){b=_[N];break}D=D+1&p}_[m]=b}c[E]=b}let T=x.subarray(0,M),v=new Map,S=n.clone();for(let E in n.attributes)S.setAttribute(E,i0(n.attributes[E],T,v));for(let E in n.morphAttributes)S.morphAttributes[E]=n.morphAttributes[E].map(m=>i0(m,T,v));return S.setIndex(M>65535?new xr(c.buffer,1):new gr(c,1)),S}function i0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let h=0;h<e.length;h++)for(let d=0;d<r;d++)l[h*r+d]=s.array[e[h]*r+d];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var Lh=class{constructor(e=.1,t=6){this.maxEdgeLength=e,this.maxIterations=t}modify(e){e.index!==null&&(e=e.toNonIndexed());let t=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new J,r=new J,a=new J,o=new J,l=[s,r,a,o],h=new J,d=new J,f=new J,u=new J,p=[h,d,f,u],g=new Ue,_=new Ue,x=new Ue,c=new Ue,M=[g,_,x,c],T=new we,v=new we,S=new we,E=new we,m=[T,v,S,E],b=new we,L=new we,R=new we,D=new we,N=[b,L,R,D],I=e.attributes,k=I.normal!==void 0,W=I.color!==void 0,P=I.uv!==void 0,F=I.uv1!==void 0,$=I.position.array,Z=k?I.normal.array:null,ne=W?I.color.array:null,oe=P?I.uv.array:null,ue=F?I.uv1.array:null,Q=$,z=Z,te=ne,fe=oe,me=ue,de=0,Ee=!0;function Xe(q,he,j){let B=l[q],H=l[he],ie=l[j];if(Q.push(B.x,B.y,B.z),Q.push(H.x,H.y,H.z),Q.push(ie.x,ie.y,ie.z),k){let ee=p[q],le=p[he],pe=p[j];z.push(ee.x,ee.y,ee.z),z.push(le.x,le.y,le.z),z.push(pe.x,pe.y,pe.z)}if(W){let ee=M[q],le=M[he],pe=M[j];te.push(ee.r,ee.g,ee.b),te.push(le.r,le.g,le.b),te.push(pe.r,pe.g,pe.b)}if(P){let ee=m[q],le=m[he],pe=m[j];fe.push(ee.x,ee.y),fe.push(le.x,le.y),fe.push(pe.x,pe.y)}if(F){let ee=N[q],le=N[he],pe=N[j];me.push(ee.x,ee.y),me.push(le.x,le.y),me.push(pe.x,pe.y)}}for(;Ee&&de<t;){de++,Ee=!1,$=Q,Q=[],k&&(Z=z,z=[]),W&&(ne=te,te=[]),P&&(oe=fe,fe=[]),F&&(ue=me,me=[]);for(let q=0,he=0,j=$.length;q<j;q+=9,he+=6){s.fromArray($,q+0),r.fromArray($,q+3),a.fromArray($,q+6),k&&(h.fromArray(Z,q+0),d.fromArray(Z,q+3),f.fromArray(Z,q+6)),W&&(g.fromArray(ne,q+0),_.fromArray(ne,q+3),x.fromArray(ne,q+6)),P&&(T.fromArray(oe,he+0),v.fromArray(oe,he+2),S.fromArray(oe,he+4)),F&&(b.fromArray(ue,he+0),L.fromArray(ue,he+2),R.fromArray(ue,he+4));let B=s.distanceToSquared(r),H=r.distanceToSquared(a),ie=s.distanceToSquared(a);B>i||H>i||ie>i?(Ee=!0,B>=H&&B>=ie?(o.lerpVectors(s,r,.5),k&&u.lerpVectors(h,d,.5),W&&c.lerpColors(g,_,.5),P&&E.lerpVectors(T,v,.5),F&&D.lerpVectors(b,L,.5),Xe(0,3,2),Xe(3,1,2)):H>=B&&H>=ie?(o.lerpVectors(r,a,.5),k&&u.lerpVectors(d,f,.5),W&&c.lerpColors(_,x,.5),P&&E.lerpVectors(v,S,.5),F&&D.lerpVectors(L,R,.5),Xe(0,1,3),Xe(3,2,0)):(o.lerpVectors(s,a,.5),k&&u.lerpVectors(h,f,.5),W&&c.lerpColors(g,x,.5),P&&E.lerpVectors(T,S,.5),F&&D.lerpVectors(b,R,.5),Xe(0,1,3),Xe(3,1,2))):Xe(0,1,2)}}let Y=new vt;return Y.setAttribute("position",new st(Q,3)),k&&Y.setAttribute("normal",new st(z,3)),W&&Y.setAttribute("color",new st(te,3)),P&&Y.setAttribute("uv",new st(fe,2)),F&&Y.setAttribute("uv1",new st(me,2)),Y}};var ln="#05060a",ht=Math.PI*2,Ri={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ce(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function di(n,e,t,i,s,r,a,o,l=.38,h=.72){let d=n.createLinearGradient(e,t,i,s);return d.addColorStop(0,r),d.addColorStop(l,r),d.addColorStop(l+.01,a),d.addColorStop(h,a),d.addColorStop(h+.01,o),d.addColorStop(1,o),d}function fi(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),(Qs[0]||Qs[1]!==1)&&(n.translate(Qs[0],0),n.scale(1-Qs[0]*.006,Qs[1])),t(s),n.restore()}function el(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=ln,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function Xn(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function ey(n,e,t){el(n,76,0,ht,25,"#2c3440",5.5),el(n,85.5,0,ht,6,"#a9b7c6",0),el(n,81.5,0,ht,2.5,"#5c697a",0),el(n,66,0,ht,5,"#141922",0),fi(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),fi(n,t,()=>{let i=ht/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ht),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=ln,n.stroke()}),fi(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ht),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=ln,n.stroke()},ht/t/2)}var ty={vibrosword(n){let e=Ri.melee;fi(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];Xn(n,e.c,14,()=>Ce(n,t,"#e9f2fb",6)),n.save(),Ce(n,t,null,0),n.clip(),Ce(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ce(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=Ri.melee;fi(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ce(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ce(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ce(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ce(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};fi(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];Xn(n,"#c86bff",24,()=>Ce(n,t,e.c,5.5)),n.save(),Ce(n,t,null,0),n.clip(),Ce(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ce(n,t,null,5.5)})},hydrohammer(n){let e=Ri.melee;fi(n,4,()=>{Ce(n,[[84,-11],[104,-11],[104,11],[84,11]],di(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ce(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],di(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ce(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=Ri.gun;fi(n,6,()=>{for(let t of[-9,0,9])Ce(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],di(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ce(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ht),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};fi(n,6,()=>{Ce(n,[[88,-14],[112,-14],[112,14],[88,14]],di(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ce(n,[[110,-16],[123,-16],[123,16],[110,16]],di(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=Ri.gun;n.save(),Ce(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ce(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),Xn(n,"#6ff",22,()=>Ce(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ce(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ce(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};fi(n,2,()=>{Ce(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],di(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ce(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),Xn(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ht),n.fill()})})},missilepod(n){let e=Ri.blast;fi(n,4,()=>{for(let t of[-17,0,17])Ce(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ce(n,[[84,-30],[110,-30],[110,30],[84,30]],di(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=ln;for(let t of[-20,0,20])Ce(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],ln,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};fi(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ht),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ht),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ht),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=ln,n.beginPath(),n.arc(106,0,20,0,ht),n.stroke(),Ce(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};fi(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];Xn(n,"#ff7a1a",20,()=>Ce(n,t,"#ff4a1a",5.5)),Ce(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ce(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],di(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};el(n,112,0,ht,9,"#1b2b66",5),Xn(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ht,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),fi(n,6,()=>{Ce(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],di(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ce(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},ny={vibrosword:[Ri.melee,4],chainaxe:[Ri.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[Ri.melee,4],gatling:[Ri.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[Ri.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[Ri.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},iy={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Qs=[0,1];function xf(n,e){Qs=[0,1],ey(n,...ny[e]),Qs=iy[e],ty[e](n),Qs=[0,1]}var Dt=41,je=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),t(s),n.restore()};function Ct(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ht),n.arc(0,0,e,0,ht,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=ln,n.beginPath(),n.arc(0,0,t,0,ht),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ht),n.stroke())}function At(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ht),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=ln,n.stroke())}function lt(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=ln,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function Ua(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let h=t-e;n.lineWidth=h*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let d=0;d<4;d++){let f=e+h*(.32+d*.1),u=.07*80/f;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+d%2*u/2)*f,Math.sin(p+d%2*u/2)*f,h*.055*(1-d*.2),0,ht),n.fill()}n.lineWidth=h*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=ln,n.lineJoin="round",n.stroke())}function sy(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Rn(n,e,t){n.save(),n.beginPath(),sy(n,e),n.clip(),t(),n.restore()}function Lr(n,e,t,i=5,s="#d5dfea"){At(n,e,t,i,s,3),lt(n,[[e-i*.5,t],[e+i*.5,t]],1.8,ln)}function qt(n,e,t,i=56){Ct(n,Dt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Dt+i)/2+1,0,ht),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Dt+i)/2+2,0,ht),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var gf=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=ln,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},ry={berserker(n){Ct(n,Dt,96,"#4a0d1a"),je(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ce(n,e,"#ff3348",0),Rn(n,e,()=>{Ce(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),lt(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ce(n,e,null,5.5),lt(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,ln)}),qt(n,"#d5dee8","#fff"),je(n,6,()=>Ce(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Ct(n,Dt,100,"#3c4756"),je(n,6,()=>{Ua(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ht/12),je(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ce(n,e,"#8fa3b8",0),Rn(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),lt(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ce(n,e,null,5.5),Ce(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),qt(n,"#4da3ff","#dff0ff")},assassin(n){Ct(n,Dt,86,"#191327"),je(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ce(n,t,e%2?"#2b2440":"#b066ff",0),Rn(n,t,()=>{Ce(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),lt(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ce(n,t,null,5.5)}),qt(n,"#b066ff","#f1e2ff")},mage(n){Ct(n,Dt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ht/6)*e,Math.sin(i*ht/6)*e]);Xn(n,"#29e0d0",10,()=>lt(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),je(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ce(n,t,"#1fbcae",0),Rn(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),lt(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ce(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];lt(n,i,4.5,"#eafffc",2.5)}),qt(n,"#29e0d0","#eafffc",60)},hunter(n){Ct(n,Dt,88,"#16332c"),je(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ce(n,e,"#2f7d5c",0),Rn(n,e,()=>{Ce(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),lt(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ce(n,e,null,5.5),Xn(n,"#00f0ff",10,()=>lt(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),qt(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ce(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ce(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Ct(n,Dt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ht),n.arc(0,0,Dt,0,ht,!0),n.clip(),Ce(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ht),n.fill();for(let e of[-24,0,24])Ce(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])lt(n,[[e*62,8+t*.6],[e*98,t]],4.5,ln);for(let e of[-1,1]){At(n,e*74,78,27,"#ffb84d",5.5),At(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])At(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}qt(n,"#00f0ff","#dffcff",54)},rat(n){je(n,12,()=>Ce(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Ct(n,Dt,104,"#d95a3a"),Ct(n,60,82,"#5a2417",4),je(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ht/6)*13,Math.sin(t*ht/6)*13]);Ce(n,e,"#d5dee8",4),At(n,93,0,5.5,"#5c697a",3)}),je(n,9,()=>Ce(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),qt(n,"#ff6b6b","#ffe0dc")},rex(n){Ct(n,Dt,92,"#3b1018"),je(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ce(n,e,"#e8364a",0),Rn(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ce(n,e,null,6);for(let t of[-17,0,17])lt(n,[[100,t],[125,t]],4.5,ln);for(let t of[-26,-9,8,25])At(n,109,t,5.5,"#e8f0f8",3);Ce(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),je(n,4,()=>Lr(n,78,0,9),ht/8),qt(n,"#ffd23d","#fff7c9")},octo(n){je(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";lt(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),lt(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])At(n,r,a+5,3.2,"#ffd0ee",0)}),Ct(n,Dt,78,"#6b46e0"),je(n,8,()=>At(n,66,0,6,"#29e0ff",3.5),ht/16),qt(n,"#ff7ad9","#ffe3f7",54)},rider(n){je(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];lt(n,t,14,"#93a2b3",5),lt(n,t,5,"#f3f8ff"),At(n,121,e*40,8,"#ff7a1a",4.5)}}),je(n,2,()=>{n.save(),n.translate(0,-82),Ct(n,16,40,"#171b23",5),n.save(),je(n,14,()=>lt(n,[[34,0],[40,0]],4,"#5c697a")),je(n,8,()=>lt(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ht),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),At(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ht/2]){n.save(),n.rotate(e),Ua(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ce(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Ct(n,Dt,70,"#ffb000"),je(n,6,()=>Ce(n,[[58,-5],[70,-9],[70,9],[58,5]],ln,0)),qt(n,"#d5dfea","#fff",57)},tesla(n){Ct(n,Dt,108,"#24324a"),Ct(n,90,108,"#5b7492",4),Xn(n,"#7fdfff",16,()=>je(n,9,()=>lt(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),je(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ce(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],di(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);Xn(n,"#7fdfff",18,()=>At(n,118,0,9,"#eafaff",4))}),qt(n,"#7fdfff","#fff",58)},cactus(n){je(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ce(n,e,"#3fd67f",0),Rn(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])lt(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");lt(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ce(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])lt(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),je(n,6,e=>{if(e%2)return At(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)At(n,88+Math.cos(t*ht/5)*9,Math.sin(t*ht/5)*9,7,"#ff6fae",3);At(n,88,0,5.5,"#fcee0a",3)},ht/12),qt(n,"#59f2a1","#e4fff0",54)},erin(n){Ct(n,Dt,96,"#37424f"),je(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ce(n,e,"#fcee0a",0),Rn(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ce(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ce(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),lt(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ce(n,e,null,6);for(let t of[-34,34])Lr(n,72,t,5.5);lt(n,[[104,26],[112,34],[106,40],[114,48]],3.5,ln)}),qt(n,"#8fa3b8","#f0f6fb")},jack(n){Ct(n,Dt,116,"#c96a14",6),je(n,6,()=>{Ua(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),At(n,88,0,.1,null,0)},ht/12),je(n,6,()=>{At(n,88,0,21,"#2a1a10",5.5),At(n,88,0,14,di(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),At(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ht/4+ht/24*2),Ce(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();qt(n,"#ff2a55","#ffd0da",57)},dj(n){Ct(n,Dt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ht),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ht/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];je(n,24,t=>{let i=e[t%12];Ce(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Ct(n,Dt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ht),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),je(n,4,()=>At(n,112,0,6.5,"#fcee0a",4))},spam(n){Ct(n,Dt,104,"#e8a800"),je(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ce(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ce(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),lt(n,[[-i,-t],[-6,-5]],3.5,ln),lt(n,[[-i,t],[-6,5]],3.5,ln),e%2?(At(n,2,0,11,"#ff2a55",4.5),gf(n,"!",2,0,15,"#fff",Math.PI/2)):At(n,2,0,8,"#00c8f0",4),n.restore()}),qt(n,"#fcee0a","#fffce0")},nova(n){Ct(n,Dt,118,"#0b2a55",6),Ct(n,104,118,"#1586c4",4),je(n,8,e=>{Xn(n,"#00f0ff",6,()=>{lt(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),lt(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),At(n,98,e%2?9:-9,6,"#eaffff",3.5),At(n,82,19,4.5,"#ff7ad9",3)}),je(n,4,()=>{Ce(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),lt(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),lt(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])lt(n,[[106,e],[113,e]],4,"#d5dfea")},ht/16),qt(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])je(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ce(n,a,i,0),Rn(n,a,()=>{Ce(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),lt(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ce(n,a,null,5)},t*3);qt(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Ct(n,Dt,118,e?"#f2f7fb":"#1fb3aa",6),Ct(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ht),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])lt(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);lt(n,[[0,-118],[0,-Dt]],7,"#fcee0a",4),lt(n,[[0,Dt],[0,118]],7,"#fcee0a",4),gf(n,"0",-77,0,46,"#eafffc"),gf(n,"1",77,0,46,"#29e0d0"),qt(n,"#fcee0a","#fff",53)},chrono(n){je(n,16,()=>Ce(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Ct(n,Dt,112,"#f0b83c",5.5),Ct(n,56,98,"#dff6ff",5),je(n,12,e=>lt(n,[[e%3?88:80,0],[95,0]],e%3?4:7,ln)),n.save(),n.rotate(-.95),Ce(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ce(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),je(n,8,()=>Lr(n,105,0,4.5,"#fff3c4"),ht/16),qt(n,"#f0b83c","#fff3c4",57)},david(n){Ct(n,Dt,116,"#e3e9ef",6),Ct(n,98,116,"#b7c3cf",4),je(n,8,()=>{Ce(n,[[62,-13],[96,-13],[96,13],[62,13]],di(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])lt(n,[[68,e],[90,e]],2.4,"#7d8b99")}),je(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ce(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),lt(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),lt(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),qt(n,"#f6c343","#fff6d6",57)},sheep(n){je(n,11,()=>At(n,100,0,27,"#c9a7ff",6)),At(n,0,0,104,"#c9a7ff",0),je(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),je(n,9,()=>At(n,78,0,19,"#dcc6ff",4.5),.2),je(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),je(n,3,()=>Xn(n,"#fcee0a",8,()=>Ce(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Ct(n,Dt,64,"#e9dcff",5),qt(n,"#7fdfff","#fff",54)},maiden(n){je(n,12,e=>Ce(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Ct(n,Dt,100,"#2c2533",5.5),Ct(n,90,100,"#d8b46a",4),je(n,12,e=>{Ce(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),lt(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),je(n,12,()=>At(n,84,0,4.5,"#d8b46a",3),ht/24),qt(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Ct(n,Dt,96,"#20262f"),je(n,7,i=>{Ua(n,55,t[i],.41,...e[i],5.5),Lr(n,t[i]-14,16,4.6),Lr(n,t[i]-14,-16,4.6)}),je(n,7,()=>{for(let i of[70,82,94])lt(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ht/14),qt(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];je(n,7,()=>{Ce(n,e,"#ff7ad9",6),Rn(n,e,()=>{Ce(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),lt(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),je(n,7,t=>At(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),qt(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Ct(n,Dt,88,"#2b1145"),je(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];lt(n,i,15,"#6a2bb8",5),lt(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),je(n,4,()=>{Ce(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),At(n,91,0,10,"#ff2a8a",4),Ce(n,[[91,-8],[94,0],[91,8],[88,0]],ln,0),At(n,95,-4,2.4,"#fff",0)},ht/16),qt(n,"#ff2a8a","#ffd0e6",56)},gomaru(n){n.scale(.96,.96),Ct(n,Dt,90,"#3a0a14"),je(n,5,()=>{let e=[[54,-36],[84,-46,108,-34],[116,0],[108,34],[84,46,54,36]];Ce(n,e,"#e8263f",0),Rn(n,e,()=>{Ce(n,[[50,4],[86,14,124,6],[124,60],[50,60]],"#8d1024",0);for(let t of[76,92])n.beginPath(),n.arc(0,0,t,-.5,.5),n.lineWidth=3,n.strokeStyle="#3a0a14",n.stroke();lt(n,[[60,-32],[84,-40,104,-30]],5,"#ff97a6")}),Ce(n,e,null,5.5),Lr(n,66,0,5,"#ffd75a")}),je(n,5,()=>{let e=[[70,15],[98,20,108,-4],[112,-20,128,-32],[130,4,108,26],[92,40,72,32]];Ce(n,e,"#efe6d2",5.5),Rn(n,e,()=>{Ce(n,[[70,26],[100,28,116,0],[130,-10],[120,40],[80,50]],"#a79370",0)}),lt(n,[[80,15],[79,32]],3.5,"#6b5636"),lt(n,[[90,13],[92,30]],3,"#6b5636")},ht/10),qt(n,"#ffd75a","#fff3b8")},tsubame(n){Ct(n,Dt,84,"#20242f"),je(n,8,e=>{n.save(),n.rotate(.12);let t=[[78,-13],[88,-17],[128,0],[88,17],[78,13]];e%2?(Xn(n,"#ff2a55",6,()=>Ce(n,t,"#ff3b5c",0)),Rn(n,t,()=>{n.fillStyle="#a80f2e",n.fillRect(70,0,70,30),lt(n,[[84,-3],[122,-1]],4,"#ffc2cc")}),Ce(n,t,null,5)):(Ce(n,t,"#aab6c6",0),Rn(n,t,()=>{n.fillStyle="#5d697a",n.fillRect(70,0,70,30),lt(n,[[84,-3],[122,-1]],4,"#f3f8ff")}),Ce(n,t,null,5)),lt(n,[[62,0],[80,0]],8,e%2?"#2b303d":"#7a1528",4),n.restore()}),je(n,4,()=>{Ua(n,56,78,.3,"#8593a6","#47525f","#e4edf6",4.5),Lr(n,67,0,5.5,"#ff5c7e")},ht/16),qt(n,"#ff2a55","#ffb3c4",57)},himaru(n){Ct(n,Dt,98,"#5a3417"),je(n,6,()=>{Ce(n,[[56,-15],[104,-15],[104,15],[56,15]],di(n,0,-15,0,15,"#f0f5fa","#96a4b4","#4b5664",.3,.68),5),Ce(n,[[102,-20],[124,-20],[124,20],[102,20]],di(n,0,-20,0,20,"#ffe59a","#dca032","#865a10",.3,.68),5),Ce(n,[[68,-18],[78,-18],[78,18],[68,18]],"#dca032",4),Xn(n,"#ff6a1f",8,()=>At(n,122,0,7,"#ffd45a",3))}),je(n,6,()=>{let e=[[60,-14],[86,-20,98,0],[86,20,60,14]];Ce(n,e,"#b5743a",0),Rn(n,e,()=>{n.fillStyle="#6e3f18",n.fillRect(50,4,60,30),lt(n,[[64,-9],[84,-12]],4,"#f0c08a")}),Ce(n,e,null,5),At(n,80,0,5,"#ff3b4f",3)},ht/12),qt(n,"#dca032","#fff0b8")},chihaya(n){je(n,8,()=>{lt(n,[[62,0],[106,0]],6,"#d9b27a",4),Ce(n,[[102,-11],[128,0],[102,11],[108,0]],"#eef4fa",4.5),Ce(n,[[64,-4],[70,-15],[90,-15],[84,-4]],"#ff3b4f",4),Ce(n,[[64,4],[70,15],[90,15],[84,4]],"#ffffff",4)}),Ct(n,Dt,74,"#7a5b10"),je(n,18,e=>{let t=[[56,-11],[68,-16,80,-5],[84,7],[72,13,58,7]];Ce(n,t,e%2?"#fcee0a":"#f3cf3a",0),Rn(n,t,()=>Ce(n,[[54,4],[70,8,86,0],[86,22],[54,22]],"#b08a08",0)),Ce(n,t,null,3.6)}),je(n,4,()=>{Ce(n,[[78,-9],[95,-9],[91,0],[108,0],[102,12],[80,12],[85,3],[74,3]],"#ffffff",4)},ht/16),qt(n,"#ff3b4f","#ffd0d6",55)},arashi(n){Ct(n,Dt,82,"#2a2118"),je(n,9,e=>{let t=[[56,16],[70,-22,108,-32],[126,-30,128,-18],[120,14,92,26],[72,32,56,16]],i=e%3===0;Ce(n,t,i?"#2e3850":"#f4efe0",0),Rn(n,t,()=>{Ce(n,[[54,22],[90,6,130,-20],[124,40],[60,44]],i?"#121828":"#b7aa8c",0),lt(n,[[62,12],[92,-4,122,-23]],3.4,i?"#8aa0d0":"#6e6248"),lt(n,[[84,0],[82,-16]],2.6,ln),lt(n,[[100,-9],[99,-24]],2.6,ln)}),Ce(n,t,null,5)}),je(n,3,()=>{Ua(n,56,80,.36,"#e8263f","#8d1024","#ff97a6",5),Ce(n,[[76,-8],[101,-3],[102,4],[76,9]],"#ff4d5e",4.5)},.2),qt(n,"#fcee0a","#fffbb0",57)},arin(n){n.scale(.94,.94),Ct(n,Dt,86,"#6b2a08"),je(n,9,e=>{let t=[[52,20],[60,-18,90,-22],[104,-26,128,-42],[122,-14,118,2],[110,28,80,34],[62,36,52,20]];Ce(n,t,e%2?"#ff7a1a":"#fff3e2",0),Rn(n,t,()=>{Ce(n,[[58,26],[70,0,98,-8],[112,-14,122,-24],[116,40],[70,44]],e%2?"#ffd23f":"#ffb27a",0),Ce(n,[[66,24],[82,8,102,0],[104,22,80,30]],e%2?"#fff7c8":"#ff8a3d",0)}),Ce(n,t,null,5)}),je(n,3,()=>{At(n,68,0,11,"#f0b83c",4.5),lt(n,[[62,2],[75,2]],3,ln),At(n,66,-4,2.6,"#fff6cf",0)},.4),qt(n,"#e8263f","#ff97a6")},bokusen(n){Ct(n,Dt,88,"#0a1d33"),je(n,3,()=>{for(let e=0;e<7;e++){n.save(),n.rotate((e-3)*.225);let t=[[60,-7],[e%2?118:126,-14],[e%2?122:126,13],[60,7]];Ce(n,t,e%2?"#0fb4d6":"#7ff3ff",0),Rn(n,t,()=>{n.fillStyle=e%2?"#0a6d92":"#23c4e6",n.fillRect(50,2,90,20)}),Ce(n,t,null,4.5),lt(n,[[60,0],[116,0]],2.6,"#06263d"),n.restore()}n.beginPath(),n.arc(0,0,104,-.76,.76),n.lineWidth=6,n.strokeStyle="#eaffff",n.stroke()}),je(n,3,()=>{Ce(n,[[72,-20],[96,-20],[96,-9],[106,-9],[106,9],[96,9],[96,20],[72,20]],"#16324f",5),Xn(n,"#00f0ff",6,()=>{lt(n,[[80,-11],[80,11]],3.6,"#4ff5ff"),lt(n,[[90,-11],[90,11]],3.6,"#4ff5ff")})},ht/6),qt(n,"#00f0ff","#d8ffff",60)},miyabi(n){let e=(t,i,s,r)=>{n.save(),n.scale(t,t);let a=[[46,0],[58,-44,98,-42],[122,-36,126,-14],[112,0],[126,14],[122,36,98,42],[58,44,46,0]];Ce(n,a,i,0),Rn(n,a,()=>{Ce(n,[[44,6],[84,22,130,8],[130,60],[50,60]],s,0),lt(n,[[64,-22],[78,-34,100,-33]],6,r),lt(n,[[62,0],[104,0]],3.4,s)}),Ce(n,a,null,5.5/t),n.restore()};je(n,5,()=>e(1,"#ff7ad9","#c22f9b","#ffe3f7")),je(n,5,()=>e(.78,"#29e0ff","#0f7fb0","#dcfbff"),ht/10),je(n,10,t=>{lt(n,[[58,0],[76,0]],3,"#fff3b8",2),At(n,78,0,5,t%2?"#fcee0a":"#ffffff",3)}),qt(n,"#ff7ad9","#ffe3f7",57)},teitei(n){je(n,12,e=>{let t=[[70,-26],[100,-30,122,-16],[128,0,122,16],[100,30,70,26]];Ce(n,t,e%2?"#8ff6ff":"#35d3ee",0),Rn(n,t,()=>{n.fillStyle=e%2?"#2fb6d4":"#0e86a8",n.fillRect(60,6,80,40)}),Ce(n,t,null,4.6)}),Ct(n,Dt,100,"#1a2a3c",5);for(let e of[68,82,94])Xn(n,"#00f0ff",5,()=>{n.beginPath(),n.arc(0,0,e,0,ht),n.lineWidth=6,n.strokeStyle=e===82?"#eaffff":"#4ff5ff",n.stroke()});je(n,4,e=>{Ce(n,[[60,-10],[104,-10],[104,10],[60,10]],"#2a3546",5),At(n,90,0,6,"#ff7ad9",3)}),je(n,2,()=>{Ce(n,[[96,-9],[116,-14,126,2],[130,20,114,24],[104,22,106,14],[116,10,110,4],[104,4,96,9]],"#ff7a9c",5),lt(n,[[102,-3],[114,-4,119,6]],3,"#ffd0dc")},ht/8),qt(n,"#4ff5ff","#ffffff",57)},muga(n){Ct(n,Dt,92,"#140a26"),je(n,9,e=>At(n,72+e*7%16,0,2.6,e%2?"#ffffff":"#c9a7ff",0)),je(n,4,()=>{let e=[[56,-30],[86,-38],[108,-22],[112,0],[108,22],[86,38],[56,30]];Ce(n,e,"#2c2640",0),Rn(n,e,()=>{n.fillStyle="#15101f",n.fillRect(50,6,80,40);for(let t of[72,86,100])n.beginPath(),n.arc(0,0,t,-.6,.6),n.lineWidth=3.4,n.strokeStyle=t===86?"#b066ff":"#d8a83c",n.stroke()}),Ce(n,e,null,5.5),At(n,79,0,6.5,"#ffd75a",3.5)}),je(n,4,()=>{for(let e of[-1,1]){n.save(),n.scale(1,e);let t=[[62,0],[74,14,96,14],[116,14,128,34],[104,36,88,30],[66,26,58,6]];Ce(n,t,"#f0b83c",5.5),Rn(n,t,()=>{Ce(n,[[60,10],[84,28,128,30],[120,50],[60,40]],"#9a6a10",0),lt(n,[[70,8],[84,17,104,17]],3.6,"#fff0b0")}),n.restore()}Xn(n,"#b066ff",8,()=>At(n,70,0,9,"#d9b3ff",4.5))},ht/8),qt(n,"#b066ff","#ead6ff")},undead(n){Ct(n,Dt,92,"#16382c"),Xn(n,"#59f2a1",12,()=>je(n,5,()=>At(n,76,0,6,"#8dffc4",0),ht/10)),je(n,10,()=>{lt(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),lt(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),je(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),At(n,0,-5,20,"#ecebd6",5.5),Ce(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),At(n,-8,-4,5.6,"#0f2a20",0),At(n,8,-4,5.6,"#0f2a20",0),At(n,-8,-4,2.4,"#8dffc4",0),At(n,8,-4,2.4,"#8dffc4",0),lt(n,[[-3,14],[-3,21]],2.6,ln),lt(n,[[4,14],[4,21]],2.6,ln),n.restore()}),qt(n,"#59f2a1","#e4fff0",55)}};function _f(n,e){ry[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Dt-2.5,0,ht),n.fill(),n.restore()}var js=Math.PI*2,Ci=272,us=80,Mf=n=>n&&n.stops?Mf(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function ay(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(f,u)=>{let p=t.M;return[p[0]*f+p[2]*u+p[4],p[1]*f+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(f,u,p,g,_,x)=>{let[c,M,T,v,S,E]=t.M;t.M=[c*f+T*u,M*f+v*u,c*p+T*g,M*p+v*g,c*_+T*x+S,M*_+v*x+E]},l=(f,u)=>{for(let p=1;p<=f;p++)a().p.push(s(...u(p/f)))},h=()=>{let f={stops:[],addColorStop(u,p){f.stops.push(p)}};return f},d={save(){e.push({...t})},restore(){t=e.pop()||t},translate(f,u){o(1,0,0,1,f,u)},scale(f,u){o(f,0,0,u,0,0)},rotate(f){o(Math.cos(f),Math.sin(f),-Math.sin(f),Math.cos(f),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(f,u){i.push({p:[s(f,u)],l:[f,u]})},lineTo(f,u){if(!a())return d.moveTo(f,u);a().p.push(s(f,u)),a().l=[f,u]},quadraticCurveTo(f,u,p,g){let[_,x]=a().l;l(6,c=>{let M=1-c;return[M*M*_+2*M*c*f+c*c*p,M*M*x+2*M*c*u+c*c*g]}),a().l=[p,g]},bezierCurveTo(f,u,p,g,_,x){let[c,M]=a().l;l(8,T=>{let v=1-T;return[v*v*v*c+3*v*v*T*f+3*v*T*T*p+T*T*T*_,v*v*v*M+3*v*v*T*u+3*v*T*T*g+T*T*T*x]}),a().l=[_,x]},arc(f,u,p,g,_,x){let c=_-g;x&&c>0&&(c-=js),!x&&c<0&&(c+=js);let M=Math.abs(c)>js-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(c)*Math.sqrt(p*r())*1.15)));if(M){i.push({p:Array.from({length:T},(v,S)=>s(f+Math.cos(S/T*js)*p,u+Math.sin(S/T*js)*p)),closed:!0,r:p*r(),c:s(f,u),l:[f+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let v=0;v<=T;v++){let S=g+c*v/T;a().p.push(s(f+Math.cos(S)*p,u+Math.sin(S)*p))}a().l=[f+Math.cos(_)*p,u+Math.sin(_)*p]},rect(f,u,p,g){d.moveTo(f,u),d.lineTo(f+p,u),d.lineTo(f+p,u+g),d.lineTo(f,u+g),d.closePath()},clip(){t.clip=!0},createLinearGradient:h,createRadialGradient:h,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let f=Mf(t.fillStyle),u=i.length&&i[0].r>78;if(!f||t.erase||t.globalAlpha<.6||t.clip&&!u||f==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],g=i.slice(1).filter(_=>_.r&&p.r&&_.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:g.map(_=>_.p),c:f,neon:t.shadowBlur>0})},stroke(){let f=Mf(t.strokeStyle),u=t.lineWidth*r();if(!(!f||t.erase||t.globalAlpha<.6||t.clip||f==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let g=p.p.length,_=x=>Array.from({length:g},(c,M)=>[p.c[0]+Math.cos(M/g*js)*x,p.c[1]+Math.sin(M/g*js)*x]);n.push({p:_(p.r+u/2),holes:[_(p.r-u/2)],c:f,neon:t.shadowBlur>0})}else if(p.p.length>1){let g=p.closed?[...p.p,p.p[0]]:p.p,_=[],x=[];g.forEach((c,M)=>{let T=g[Math.max(0,M-1)],v=g[Math.min(g.length-1,M+1)],S=Math.hypot(v[0]-T[0],v[1]-T[1])||1,E=-(v[1]-T[1])/S*u/2,m=(v[0]-T[0])/S*u/2;_.push([c[0]+E,c[1]+m]),x.unshift([c[0]-E,c[1]-m])}),n.push({p:[..._,...x],holes:[],c:f,neon:t.shadowBlur>0})}}}};for(let f of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(d,f,{get:()=>t[f],set:u=>{t[f]=u}});return Object.defineProperty(d,"globalCompositeOperation",{set:f=>{t.erase=f==="destination-out"},get:()=>"source-over"}),{g:d,out:n}}function vf(n,e,t,i){if(!e)return;let s=n.attributes.position,r=n.attributes.normal,a=(o,l)=>cy(e,o,l);for(let o=0;o<s.count;o++){let l=s.getX(o)/t,h=s.getZ(o)/t;if(s.setY(o,s.getY(o)+a(l,h)),i){let f=(a(l+1.2,h)-a(l-1.2,h))/(2.4*t),u=(a(l,h+1.2)-a(l,h-1.2))/(2*1.2*t),p=Math.hypot(f,1,u);r.setXYZ(o,-f/p,1/p,-u/p)}}}var oy=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},Sf=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function yf(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new vt;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,h)=>{for(let d=0;d<a.itemSize;d++)o[h*a.itemSize+d]=a.array[l*a.itemSize+d]}),s.setAttribute(r,new en(o,a.itemSize))}return s}var r0=(n,e,t)=>{let i=1e9;for(let s of[n.p,...n.holes])for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[a],h=s[r][0]-o,d=s[r][1]-l,f=Math.max(0,Math.min(1,((e-o)*h+(t-l)*d)/(h*h+d*d||1))),u=e-o-h*f,p=t-l-d*f;i=Math.min(i,u*u+p*p)}return Math.sqrt(i)},ly=(n,e,t)=>{if(!n.amp||!Sf(n.p,e,t))return 0;let i=Math.min(1,r0(n,e,t)/n.deep),s=Math.max(0,Math.min(1,(Math.hypot(e,t)-60)/22));return n.amp*Math.sqrt(1-(1-i)**2)*(n.free?1:s)},cy=(n,e,t)=>{let i=0;for(;n;n=n.on)i+=ly(n,e,t);return Math.min(.2,i)};function bf(n,e,t,i,s,r){let a=new Array(us*us).fill(null),o=new Lh(.13,5),{g:l,out:h}=ay();(n==="crown"?_f:xf)(l,e);let d=t/128,f=new Float32Array(us*us),u=Ci/us,p=[],g=[],_=[],x=0,c=0;if(n==="crown"){let L=7;for(let D of e)L=(L*31+D.charCodeAt(0))%9973;let R=5+L%3;for(let D of h){let N=Math.max(...D.p.map(([k,W])=>Math.hypot(k,W))),I=Math.min(...D.p.map(([k,W])=>Math.hypot(k,W)));N>78&&I>N*.97&&(D.p=D.p.map(([k,W])=>{let P=(Math.atan2(W,k)/js+1)%1*R,F=Math.floor(P),$=P-F,Z=1-(.1+.14*(L*(F+3)*7%10)/10)*($<.82?1-$/.82:($-.82)/.18);return[k*Z,W*Z]}))}}for(let L of h){let R=oy(L.p);if(R<55)continue;let D=1e9,N=-1e9,I=1e9,k=-1e9;for(let[he,j]of L.p)D=Math.min(D,he),N=Math.max(N,he),I=Math.min(I,j),k=Math.max(k,j);let W=[],P=he=>Math.max(0,Math.min(us-1,Math.floor((he+Ci/2)/u)));for(let he=P(I);he<=P(k);he++)for(let j=P(D);j<=P(N);j++){let B=(j+.5)*u-Ci/2,H=(he+.5)*u-Ci/2;Sf(L.p,B,H)&&!L.holes.some(ie=>Sf(ie,B,H))&&W.push(he*us+j)}let F=W.length?W.map(he=>f[he]).sort((he,j)=>he-j):[f[P((I+k)/2)*us+P((D+N)/2)]],$=n==="crown"&&L.holes.length&&R>9e3,Z=$?.03*c++:Math.min(s*1.7,F[Math.floor(F.length*.62)]),ne=s*(R>9e3?.8:R>1300?1:R>350?.62:.4),oe=Math.min(Z+ne,n==="crown"?s*2.1:9);{let he=new Map;for(let B of W)a[B]&&he.set(a[B],(he.get(a[B])||0)+1);{let B=[...he].sort((H,ie)=>ie[1]-H[1])[0];L.on=!$&&B&&B[1]>W.length*.97?B[0]:null}let j=0;for(let B of W)j=Math.max(j,r0(L,(B%us+.5)*u-Ci/2,(Math.floor(B/us)+.5)*u-Ci/2));L.deep=Math.max(3,j),L.amp=L.neon||R<120?0:Math.min(n==="crown"?.12:.1,L.deep*d*($?.3:.6))}for(let he of W)oe>=f[he]&&(a[he]=L),f[he]=Math.max(f[he],oe);let ue=he=>he.map(j=>new we(j[0]*d,j[1]*d)),Q=new Mn(ue(L.p));for(let he of L.holes)Q.holes.push(new wi(ue(he)));let z=Math.min(.045,Math.sqrt(R)*d*.09),te=8e-4*(x++%40),fe;try{fe=new An(Q,{depth:Math.max(.02,oe-z),bevelEnabled:!0,bevelThickness:z,bevelSize:z,bevelOffset:-z*.5,bevelSegments:2,curveSegments:1})}catch{continue}fe=fe.index?fe.toNonIndexed():fe,fe.rotateX(Math.PI/2).translate(0,i+oe-z*1+te,0);let me=new Ue(L.c),de=fe.attributes.position,Ee=fe.attributes.uv,Xe=new Float32Array(de.count*3);for(let he=0;he<de.count;he++){let j=de.getX(he),B=de.getZ(he);Ee.setXY(he,.5+j/d/Ci,.5-B/d/Ci),r&&de.setY(he,de.getY(he)+r*Math.max(0,1-Math.hypot(j,B)/t)),Xe.set([me.r,me.g,me.b],he*3)}fe.setAttribute("color",new en(Xe,3));let Y=fe.groups[0].count,q=(he,j)=>{let B=new vt;for(let H of["position","normal","uv","color"]){let ie=fe.attributes[H];B.setAttribute(H,new en(ie.array.slice(he*ie.itemSize,j*ie.itemSize),ie.itemSize))}return B};if(L.neon){let he=yf(q(0,de.count),i+.03);vf(he,L.on,d,!1),_.push(he)}else{let he=yf(q(0,Y),i+.03);L.amp&&he.attributes.position.count&&(he=o.modify(he),he=he.index?he.toNonIndexed():he),vf(he,L,d,!0),p.push(he),he=yf(q(Y,de.count),i+.03),vf(he,L.on,d,!1),g.push(he)}}let M=L=>(L=L.filter(R=>R.attributes.position.count)).length?wt(L):null,T={cap:M(p),side:M(g),neon:M(_)},v=M([...p,...g,..._]);for(let L of["normal","uv","color"])v.deleteAttribute(L);let S=Ih(v,.002);S.computeVertexNormals(),T.ink=S;let E=document.createElement("canvas");E.width=E.height=512;let m=E.getContext("2d");m.scale(512/Ci,512/Ci),m.translate(Ci/2,Ci/2),(n==="crown"?_f:xf)(m,e);let b=new Rs(E);return b.colorSpace=vn,b.anisotropy=4,T.map=b,T}var a0=Math.PI*2,Dh=.22,tl={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],V:[7,[[0,10],[2.5,10],[3.5,3.6],[4.5,10],[7,10],[4.9,0],[2.1,0]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],C:[6.2,[[1.1,10],[5.2,10],[6.2,9],[6.2,6.4],[3.9,6.4],[3.9,7.8],[2.4,7.8],[2.4,2.2],[3.9,2.2],[3.9,3.6],[6.2,3.6],[6.2,1],[5.2,0],[1.1,0],[0,1.1],[0,8.9]]],T:[6.2,[[0,10],[6.2,10],[6.2,7.8],[4.3,7.8],[4.3,0],[1.9,0],[1.9,7.8],[0,7.8]]],O:[6.6,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],R:[6.6,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,5.2],[5.5,4.3],[6.6,0],[4.2,0],[3.3,3.7],[2.3,3.7],[2.3,0]],[[2.3,5.7],[4.1,5.7],[4.1,7.9],[2.3,7.9]]],Y:[6.8,[[0,10],[2.5,10],[3.4,6.6],[4.3,10],[6.8,10],[4.6,4],[4.6,0],[2.2,0],[2.2,4]]],D:[6.5,[[0,0],[0,10],[5,10],[6.5,8.5],[6.5,1.5],[5,0]],[[2.4,2.2],[3.7,2.2],[4.1,2.6],[4.1,7.4],[3.7,7.8],[2.4,7.8]]],E:[5.8,[[0,0],[0,10],[5.8,10],[5.8,7.8],[2.4,7.8],[2.4,6.1],[5.1,6.1],[5.1,4],[2.4,4],[2.4,2.2],[5.8,2.2],[5.8,0]]],F:[5.7,[[0,0],[0,10],[5.7,10],[5.7,7.8],[2.4,7.8],[2.4,5.9],[5,5.9],[5,3.8],[2.4,3.8],[2.4,0]]],A:[7,[[0,0],[2,10],[5,10],[7,0],[4.6,0],[4.25,2],[2.75,2],[2.4,0]],[[3.05,4],[3.95,4],[3.5,7.2]]],L:[5.5,[[0,0],[0,10],[2.4,10],[2.4,2.2],[5.5,2.2],[5.5,0]]],G:[6.5,[[1.1,10],[5.4,10],[6.5,9],[6.5,7],[4.1,7],[4.1,7.8],[2.4,7.8],[2.4,2.2],[4.1,2.2],[4.1,3.6],[3.2,3.6],[3.2,5.5],[6.5,5.5],[6.5,1.1],[5.4,0],[1.1,0],[0,1.1],[0,8.9]]],M:[8,[[0,0],[0,10],[2.6,10],[4,5.6],[5.4,10],[8,10],[8,0],[5.7,0],[5.7,5],[4.6,1.8],[3.4,1.8],[2.3,5],[2.3,0]]],B:[6.5,[[0,0],[0,10],[5.2,10],[6.2,9],[6.2,6.1],[5.4,5.2],[6.5,4.2],[6.5,1.1],[5.4,0]],[[2.3,2.1],[4.2,2.1],[4.2,4.2],[2.3,4.2]],[[2.3,6.1],[3.9,6.1],[3.9,7.9],[2.3,7.9]]],H:[6.7,[[0,0],[0,10],[2.4,10],[2.4,6.2],[4.3,6.2],[4.3,10],[6.7,10],[6.7,0],[4.3,0],[4.3,4],[2.4,4],[2.4,0]]],J:[5.8,[[3.4,10],[5.8,10],[5.8,1.1],[4.7,0],[1.1,0],[0,1.1],[0,3.6],[2.3,3.6],[2.3,2.2],[3.4,2.2]]],K:[6.9,[[0,0],[0,10],[2.4,10],[2.4,6.4],[4.1,10],[6.8,10],[4.4,5.3],[6.9,0],[4.2,0],[2.4,3.9],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],Q:[6.9,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.9],[7.2,.4],[5.6,-.9],[4.7,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],U:[6.6,[[0,10],[2.4,10],[2.4,2.2],[4.2,2.2],[4.2,10],[6.6,10],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1]]],W:[9,[[0,10],[2.3,10],[3,4.2],[3.9,8.6],[5.1,8.6],[6,4.2],[6.7,10],[9,10],[7.2,0],[5.3,0],[4.5,4],[3.7,0],[1.8,0]]],X:[7,[[0,10],[2.6,10],[3.5,7.3],[4.4,10],[7,10],[4.9,5],[7,0],[4.4,0],[3.5,2.7],[2.6,0],[0,0],[2.1,5]]],Z:[6.2,[[0,10],[6.2,10],[6.2,7.9],[2.9,2.2],[6.2,2.2],[6.2,0],[0,0],[0,2.1],[3.3,7.8],[0,7.8]]],1:[4,[[0,8.2],[2,10],[4,10],[4,0],[1.6,0],[1.6,6.9],[0,6]]],2:[6.4,[[1,10],[5.4,10],[6.4,9],[6.4,5.8],[2.6,2.2],[6.4,2.2],[6.4,0],[0,0],[0,2.7],[4,6.6],[4,7.8],[2.3,7.8],[2.3,6.7],[0,6.7],[0,9]]],3:[6.4,[[1,10],[5.4,10],[6.4,9],[6.4,6.1],[5.5,5],[6.4,3.9],[6.4,1],[5.4,0],[1,0],[0,1],[0,3.2],[2.3,3.2],[2.3,2.2],[4,2.2],[4,4],[2.2,4],[2.2,6],[4,6],[4,7.8],[2.3,7.8],[2.3,6.8],[0,6.8],[0,9]]],"-":[3.6,[[0,4],[0,6.2],[3.6,6.2],[3.6,4]]],"~":[5,[[0,4.2],[0,6],[1.4,6.8],[3.6,5.6],[5,6.3],[5,4.5],[3.6,3.8],[1.4,5]]]," ":[2.6,null],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]],".":[2.4,[[0,0],[0,2.3],[2.4,2.3],[2.4,0]]]},er=(n,e,t,i,s,r)=>{let a=new Mn(n.map(h=>new we(...h)));e&&a.holes.push(new wi(e.map(h=>new we(...h)))),r&&a.holes.push(new wi(r.map(h=>new we(...h))));let o=new An(a,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:s??-i,bevelSegments:1}).translate(0,0,-t/2);return o.index?o.toNonIndexed():o},hy={win:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]},lose:{a:"#5a6684",b:"#ff1f40",hi:"#8f9ab4",lo:"#5a0a1e",s0:"#4a0a1c",s1:"#0c0610"},vs:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]}};function o0({cel:n,inkOf:e,inkMat:t}){let i={},s=new dt({color:329226}),r=()=>new dt({vertexColors:!0}),a=r(),o=(d,f)=>{let u=d.attributes.position,p=d.attributes.normal,g=[],_=new Ue;for(let x=0;x<u.count;x++)f(_,u.getX(x),u.getY(x),u.getZ(x),p.getX(x),p.getY(x),p.getZ(x)),g.push(_.r,_.g,_.b);return d.setAttribute("color",new st(g,3)),d},l=(d,f)=>{f.add(new He(d,a),new He(e(d),t))};function h(d){let[f,u]=d.split("|"),p=hy[u],g=new Ve,_=[],x=new Ue(p.a),c=new Ue(p.b),M=new Ue(p.s0),T=new Ue(p.s1),v=0,S=f.split("/");S.forEach((b,L)=>{let R=[...b].reduce((N,I)=>N+tl[I][0]+.8,-.8);v=Math.max(v,R);let D=-R/2;for(let N of b){let[I,k,W]=tl[N],P=new Ve,F=Z=>Z.map(([ne,oe])=>[ne-I/2,oe-5]),$=Z=>{o(Z,(oe,ue,Q,z,te,fe,me)=>{let de=Q/10+.5;me>.95?oe.lerpColors(c,x,qi.smoothstep(de,.38,.62)):me>.3?oe.set(fe-te*.5>0?p.hi:p.lo):oe.lerpColors(T,M,qi.clamp(z/2.8+.5,0,1))});let ne=Z.attributes.position;for(let oe=0;oe<ne.count;oe++)ne.setX(oe,ne.getX(oe)+ne.getY(oe)*Dh);return Z.computeVertexNormals(),Z};l($(er(F(k),W&&F(W),2.6,.3)),P),N==="!"&&l($(er(F([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,2.6,.3)),P),P.userData={x:D+I/2+(S.length>1?(.5-L)*2.6:0),y:(S.length-1)*5.8-L*11.6,i:_.length},D+=I+.8;{let Z=er(F(k),null,1.6,.1,.75),ne=Z.attributes.position;for(let oe=0;oe<ne.count;oe++)ne.setXYZ(oe,ne.getX(oe)+ne.getY(oe)*Dh+.25,ne.getY(oe)-.35,ne.getZ(oe)-1.7);if(P.add(new He(Z,s)),N==="!"){let oe=er(F([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,1.6,.1,.75),ue=oe.attributes.position;for(let Q=0;Q<ue.count;Q++)ue.setXYZ(Q,ue.getX(Q)+ue.getY(Q)*Dh+.25,ue.getY(Q)-.35,ue.getZ(Q)-1.7);P.add(new He(oe,s))}}_.push(P),g.add(P)}});let E=S.length*11.6,m=null;if(p.burst){m=new Ve;for(let[b,L,R]of[[1,p.burst[1],-4.2],[.84,p.burst[0],-3]]){let D=[];for(let W=0;W<28;W++){let P=W/28*a0+.11,F=(W%2?.7:1+.16*Math.sin(W*2.7))*b;D.push([Math.cos(P)*(v*.62+5)*F,Math.sin(P)*(E*.72+5)*F])}let I=new Ue(L),k=I.clone().multiplyScalar(.45);l(o(er(D,null,1.1,.3).translate(0,0,R),(W,P,F,$,Z,ne,oe)=>W.copy(oe>.9?I:oe>.3?I.clone().lerp(new Ue("#ffffff"),.5):k)),m)}g.add(m)}return{root:g,L:_,star:m,w:v*(p.burst?1.24:1.08)+6,h:E*(p.burst?1.44:1.1)+7,look:u}}return{get(d){return i[d]||(i[d]=h(d))},step(d,f,u){let p=d.look==="lose",g=u?1:0;if(d.root.rotation.set(g?0:.05*Math.sin(f*.9),g?-.14:-.05+.24*Math.sin(f*.8),.06),d.star){let _=g?1:qi.clamp(f/.3,.01,1);d.star.scale.setScalar(_*(1+(g?0:.025*Math.sin(f*5)))),d.star.rotation.z=g?0:.04*Math.sin(f*1.3)}for(let _ of d.L){let x=_.userData,c=g?1:qi.clamp((f-.1-x.i*.055)/.32,0,1),M=1-(1-c)**3,T=g?0:Math.max(0,Math.sin(f*2.4-x.i*.5)),v=c>=1?0:Math.sin(c*Math.PI);_.visible=c>0,p?(_.position.set(x.x,x.y+(1-M)*26-(x.i%3===1?.7:0),x.i%2?.5:-.3),_.rotation.set(0,0,Math.sin(x.i*5.1)*.07*M+(g?0:.012*Math.sin(f*2+x.i)))):(_.position.set(x.x,x.y+.45*T,(1-M)*40+.7*T),_.rotation.set(0,(1-M)*1.6,0),_.scale.setScalar(1+.2*v))}}}}function Ef(){let n=new oi,e=new gn(30,1,100,9e3),t={},i={},s=[],r=()=>new tn({uniforms:{a:{value:new Ue},d:{value:0}},vertexShader:"attribute float k; varying float v; varying float y; void main(){ v = k; y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 a; uniform float d; varying float v, y; void main(){ vec3 c = v > 2.5 ? mix(a, vec3(1.), .72) : v > 1.5 ? a * .5 : v > .5 ? mix(a * vec3(.82,.74,.86), a, smoothstep(-3., 1.5, y)) : a * vec3(.24,.13,.30); gl_FragColor = vec4(c * (1. + d), 1.); }"}),a=(f,u)=>{let p=f.attributes.normal,g=new Float32Array(p.count);for(let _=0;_<p.count;_++){let x=p.getZ(_),c=p.getY(_)-p.getX(_)*.5;g[_]=x>.9?1:x>.3?c>0?3:2:0}return f.setAttribute("k",new en(g,1)),f.deleteAttribute("uv"),f},o=(f,u,p,g)=>{let _=f.attributes.position;for(let x=0;x<_.count;x++)_.setXYZ(x,_.getX(x)+_.getY(x)*Dh+u,_.getY(x)+p,_.getZ(x)+g);return f};function l(f){if(t[f])return t[f];let u=[],p=[],g=[...f].reduce((c,M)=>c+tl[M][0]+.9,-.9),_=-g/2;for(let c of f){let[M,T,v,S]=tl[c];if(T){let E=b=>b&&b.map(([L,R])=>[L,R-5]),m=[[E(T),E(v),E(S)]];c==="!"&&m.push([E([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]])]);for(let[b,L,R]of m)u.push(o(a(er(b,L,3,.32,null,R)),_,0,0)),p.push(o(a(er(b,null,2.4,.1,.95)),_+.35,-.5,-1.6))}_+=M+.9}let x=c=>{let M=new vt;for(let[T,v]of[["position",3],["k",1]]){let S=c.reduce((b,L)=>b+L.attributes[T].count,0),E=new Float32Array(S*v),m=0;for(let b of c)E.set(b.attributes[T].array,m),m+=b.attributes[T].array.length;M.setAttribute(T,new en(E,v))}return M};return t[f]={f:x(u),b:x(p),w:g}}function h(f){return i[f]||(i[f]=[1,.86].map((u,p)=>{let g=[],_=13+f;for(let x=0;x<_*2;x++){let c=x/(_*2)*a0,M=(x%2?.62:1+.17*Math.sin(x*(2.3+f)))*u;g.push([Math.cos(c)*M*10,Math.sin(c)*M*10])}return a(er(g,null,1.6,.25).translate(0,0,p?-3.4:-5))}))}let d=f=>s[f]||(s[f]=(()=>{let u=new Ve,p=[0,1,2,3].map(()=>new He(void 0,r()));return u.add(...p),n.add(u),{G:u,m:p}})());return{sc:n,cam:e,ok:f=>[...f].every(u=>tl[u]),draw(f,u,p){e.aspect=u/p;let g=p/2/Math.tan(15*Math.PI/180);e.position.set(0,0,g),e.updateProjectionMatrix(),f.forEach((_,x)=>{let{G:c,m:M}=d(x),T=l(_.word),v=h(_.seed%4),S=_.size/10.5,E=Math.min(1,_.age/.22),m=1-(1-E)**3;c.visible=!0,M[0].geometry=T.f,M[1].geometry=T.b,M[2].geometry=v[1],M[3].geometry=v[0],M[0].material.uniforms.a.value.set(_.fill),M[1].material.uniforms.a.value.set(329226),M[2].material.uniforms.a.value.set(_.back),M[3].material.uniforms.a.value.set(789012);let b=Math.max(T.w*.078,1.15),L=1.02;M[2].scale.set(b,L,1),M[3].scale.set(b*1.14,L*1.2,1),c.position.set(_.x-u/2,p/2-_.y,60+x*4),c.scale.setScalar(S*_.pop),c.rotation.set(.1*Math.sin(_.age*5+_.seed),(1-m)*(_.seed%2?1.5:-1.5)+.32*Math.sin(_.age*4.2+_.seed),-_.rot,"ZYX"),M[0].position.z=(1-m)*14+1.2*Math.sin(_.age*9)});for(let _=f.length;_<s.length;_++)s[_].G.visible=!1}}}var wf=Math.PI*2,l0=5.05,Af=.25,uy=(n,e,t)=>Array.from({length:8},(i,s)=>[n+Math.cos((s+.5)/8*wf)*t,e+Math.sin((s+.5)/8*wf)*t]),fy={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]]},Tf=(n,e,t,i)=>{let s=new Mn(n.map(r=>new we(...r)));return e&&s.holes.push(new wi(e.map(r=>new we(...r)))),new An(s,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:-i,bevelSegments:1}).translate(0,0,-t/2)};function dy(n,e){let t=n.attributes.position,i=[],s=.07,r=e?l0+s:l0-s,a=l=>e?l[1]-r:r-l[1];for(let l=0;l<t.count;l+=3){let h=[0,1,2].map(f=>[t.getX(l+f),t.getY(l+f),t.getZ(l+f)]),d=[];for(let f=0;f<3;f++){let u=h[f],p=h[(f+1)%3],g=a(u),_=a(p);if(g>=0&&d.push(u),g*_<0){let x=g/(g-_);d.push(u.map((c,M)=>c+(p[M]-c)*x))}}for(let f=1;f+1<d.length;f++)i.push(...d[0],...d[f],...d[f+1])}let o=new vt;return o.setAttribute("position",new st(i,3)),o.computeVertexNormals(),o}function c0(n,e){let t=n.attributes.position,i=n.attributes.normal,s=[],r=new Ue,a=new Ue("#fff52a"),o=new Ue("#ffe600"),l=new Ue("#ff3d78"),h=new Ue("#5a0a4a");for(let d=0;d<t.count;d++){let f=t.getY(d)/10,u=i.getZ(d);u>.95?r.lerpColors(o,a,f):u>.3?r.set(i.getY(d)+i.getX(d)*-.5>0?"#fffbd0":"#d98a00"):r.lerpColors(h,l,qi.clamp(t.getZ(d)/2.6+.5,0,1)),s.push(r.r,r.g,r.b)}n.setAttribute("color",new st(s,3));for(let d=0;d<t.count;d++)t.setX(d,t.getX(d)+e+(t.getY(d)-5)*Af);return n.computeVertexNormals(),n}function h0({cel:n,inkOf:e,inkMat:t,neon:i,glowTex:s,add:r}){let a=new Ve,o=n(new Jt({vertexColors:!0,flatShading:!0,metalness:0,roughness:.4,envMapIntensity:.7,emissive:5917184,emissiveIntensity:1})),l=n(new Jt({color:723478,metalness:.6,roughness:.35,flatShading:!0})),h=[],d=i(3528959,1.5),f=i(16735432,1.5),u=_=>{let x=new He(e(_),t);return x.scale.setScalar(1),x};for(let _ of[0,1]){let x=new Ve,c=[];a.add(x);let M=0,T=6.4+6.4+2.4+6.8+2.8+4*.95;for(let N of"SPIN!"){let[I,k,W]=fy[N],P=new Ve,F=Tf(k.map(([ne,oe])=>[ne-I/2,oe]),W&&W.map(([ne,oe])=>[ne-I/2,oe]),2.2,.26),$=[!0,!1].map(ne=>{let oe=c0(dy(F,ne),0),ue=new Ve;return ue.add(new He(oe,o),u(oe)),P.add(ue),ue}),Z=null;if(N==="!"){let ne=c0(Tf(uy(0,0,1.4),null,2.2,.26),0);Z=new Ve;let oe=new Ve;ne.translate(1.25,0,0),oe.add(new He(ne,o),u(ne)),oe.position.x=0,Z.add(oe),Z.position.set(-.2-5*Af+.35,1.3,0),P.add(Z)}P.position.set(M+I/2-T/2,-5,0),P.userData={hs:$,dot:Z,x:P.position.x},M+=I+.95,x.add(P),c.push(P)}let v=T/2+2,S=N=>N*Af,E=(N,I,k,W)=>{let P=W?[[-v+S(N),N],[v-2+S(N),N],[v+S(N+2),N+2],[v+S(I),I],[-v+S(I),I]]:[[-v+S(N),N],[v+S(N),N],[v+S(I),I],[-v+2+S(I),I],[-v+S(I-2),I-2]],F=Tf(P.map(([Z,ne])=>[Z+k,ne]),null,.9,.2).translate(0,0,-2.2),$=new Ve;return $.add(new He(F,l),u(F)),[$,P.map(([Z,ne])=>new J(Z+k,ne,-1.68))]},[m,b]=E(.12,6.7,.5,!1),[L,R]=E(-6.7,-.12,-.5,!0),D=(N,I)=>new He(wt(N.slice(1).map((k,W)=>new Bn(new Ti(N[W],k),1,.17,6))),I);m.add(D(b.slice(1),d)),L.add(D([R[4],R[0],R[1],R[2]],f)),x.add(m,L),x.position.set(_?3.9:-3.9,_?-7.1:7.1,_?1.2:-.6),h.push({L:x,letters:c,u:m,d:L})}let p=new He(new $t(78,56),r(s(),6962431,.5));p.position.z=-7,a.add(p);let g=_=>_*_*(3-2*_);return{root:a,step(_,x,c,M){x&&(_=.01);let T=Math.pow(Math.max(0,Math.sin(_*Math.PI*2.2)),3);a.rotation.set(.04+.05*Math.sin(_*.83)+M*.12,-.05+.2*Math.sin(_*.62)+c*.28,.012*Math.sin(_*.9)),a.scale.setScalar(1+.014*T);let v=_%5.3,S=v<.32?(Math.floor(v*25)%2?1:-.6)*(1-v/.32):0;h.forEach((E,m)=>{E.L.rotation.y=.05*Math.sin(_*.8+m*1.7),E.L.position.z=(m?1.2:-.6)+.5*Math.sin(_*1.05+m*2.2),E.u.position.x=S*.8,E.d.position.x=-S*.8,E.letters.forEach((b,L)=>{let R=(_+1.2)%7.5-(m*5+L)*.16,D=R>0&&R<.95?R/.95:0,N=Math.max(0,Math.sin(_*2.6-L*.55-m*.9));b.rotation.y=g(D)*wf,b.position.z=Math.sin(D*Math.PI)*4.2+.35*N,b.position.y=-5+.22*N;let[I,k]=b.userData.hs;I.position.x=.22+S,k.position.x=-.22-S,b.userData.dot&&(b.userData.dot.rotation.y=x?0:_*4.5)})})}}}var py=Math.PI*2,my={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},Rf={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};Object.assign(Rf,{_iron:["#ff2a55",[["ram",0,.22,.9],["ram",.26,.15,.7],["ram",.45,.22,.84],["ram",.72,.2,.76]]],_wild:["#59f2a1",[["claw",0,.24,.95],["claw",.27,.18,.74],["claw",.48,.23,.9],["claw",.75,.2,.8]]],_hack:["#00f0ff",[["step",0,.3,.92],["bolt",.34,.14,.7],["step",.51,.28,.84],["bolt",.83,.13,.66]]],_philo:["#b066ff",[["moon",0,.42,.95],["moon",.5,.42,.82]]]});var gy=n=>{let t=[],i=(s,r)=>n[Math.max(0,Math.min(n.length-1,s))][r];for(let s=0;s+1<n.length;s++)for(let r=0;r<5;r++){let a=r/5,o=s===n.length-2||s===0,l=h=>{let d=i(s-1,h),f=i(s,h),u=i(s+1,h),p=i(s+2,h),g=(u-d)*.42,_=(p-f)*.42,x=a*a,c=x*a;return o?f+(u-f)*a:(2*c-3*x+1)*f+(c-2*x+a)*g+(3*x-2*c)*u+(c-x)*_};t.push([l(0),Math.max(0,l(1))])}return t.push(n[n.length-1]),t},xy=[[0,.13],[.1,.2],[.22,.27],[.34,.3],[.45,.28],[.5,.235],[.57,.225],[.62,.25],[.7,.215],[.8,.135],[.9,.05],[1,-.03]];function Cf(n,e=1.2,t=1.42,i=2.62,s){let[r,a]=Rf[n]||Rf.vibrosword,o=s||r,l=E=>new Ue(E),h=l(o),d=l(o).multiplyScalar(.62),f=l("#1f2940"),u=l("#c9d6e6"),p=l("#ffffff"),g=l("#141a26"),_=[],x=[],c=[],M=[],T=[],v=(E,m)=>{let b=_.length/3,L=E[0].length;E.forEach(R=>R.forEach((D,N)=>{_.push(...D);let I=m(N/(L-1),N);x.push(I.r,I.g,I.b)}));for(let R=0;R+1<E.length;R++)for(let D=0;D+1<L;D++){let N=b+R*L+D;c.push(N,N+1,N+L+1,N,N+L+1,N+L)}};a.forEach(([E,m,b,L])=>{let R=gy(my[E]),D=[],N=[],I=[];for(let[P,F]of R){let $=t+(i-t)*F*L,Z=te=>-(m+P*b)*py-.42*Math.max(0,te-t)/(i-t),ne=1+.1*F*L,oe=.35+.65*Math.min(1,F*1.6),ue=Math.min(1,P*7,(1-P)*9),Q=(te,fe)=>{let me=e+($-e)*te,de=Z(me);return[Math.cos(de)*me,ne+fe,Math.sin(de)*me]},z=te=>-.06+(te+.06)*(.35+.65*ue)*(.6+.5*oe);D.push(xy.map(([te,fe])=>Q(te,fe<=-.03?fe:z(fe)))),N.push([1,.8,.45,0].map((te,fe)=>Q(te,[-.03,-.12,-.19,-.2][fe]))),I.push([Q(.515,z(.232)+.012),Q(.555,z(.226)+.012)])}let k=(P,F,$)=>v(D.map(Z=>Z.slice(P,F+1)),$);k(0,5,P=>P<.5?d.clone().lerp(h,P*2):h),k(5,7,()=>f),k(7,11,P=>u.clone().lerp(p,P)),v(N,()=>g);let W=M.length/3;I.forEach(([P,F])=>M.push(...P,...F));for(let P=1;P+2<I.length;P++){let F=W+P*2;T.push(F,F+1,F+3,F,F+3,F+2)}for(let P of[0,R.length-1]){let F=D[P],$=N[P],Z=_.length/3;F.forEach(ue=>{_.push(...ue),x.push(f.r,f.g,f.b)}),$.forEach(ue=>{_.push(...ue),x.push(f.r,f.g,f.b)});let ne=F.length+$.length,oe=[0,1,2].map(ue=>[...F,...$].reduce((Q,z)=>Q+z[ue],0)/ne);_.push(...oe),x.push(f.r,f.g,f.b);for(let ue=0;ue<ne;ue++){let Q=Z+ue,z=Z+(ue+1)%ne;P?c.push(Z+ne,Q,z):c.push(Z+ne,z,Q)}}});let S=(E,m,b)=>{let L=new vt;L.setAttribute("position",new st(E,3)),b&&L.setAttribute("color",new st(b,3));let R=0;for(let D=0;D<m.length;D+=3){let[N,I,k]=[m[D]*3,m[D+1]*3,m[D+2]*3];R+=E[N]*(E[I+1]*E[k+2]-E[I+2]*E[k+1])-E[N+1]*(E[I]*E[k+2]-E[I+2]*E[k])+E[N+2]*(E[I]*E[k+1]-E[I+1]*E[k])}return L.setIndex(b&&R<0?m.map((D,N)=>m[N%3===1?N+1:N%3===2?N-1:N]):m),L.computeVertexNormals(),L};return{body:S(_,c,x),edge:S(M,T),col:o}}var nl=new J;function Pi(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;nl.copy(e),nl[i]=0,nl.normalize();let h=.5*a/(a+o),d=1-nl.angleTo(n)/l;return Math.sign(nl[t])===1?d*h:o/(a+o)+h+h*(1-d)}var fs=class n extends In{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new J,h=new J,d=new J(e,t,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=f.length/6,_=new J,x=.5/a;for(let c=0,M=0;c<f.length;c+=3,M+=2)switch(l.fromArray(f,c),h.copy(l),h.x-=Math.sign(h.x)*x,h.y-=Math.sign(h.y)*x,h.z-=Math.sign(h.z)*x,h.normalize(),f[c+0]=d.x*Math.sign(l.x)+h.x*r,f[c+1]=d.y*Math.sign(l.y)+h.y*r,f[c+2]=d.z*Math.sign(l.z)+h.z*r,u[c+0]=h.x,u[c+1]=h.y,u[c+2]=h.z,Math.floor(c/g)){case 0:_.set(1,0,0),p[M+0]=Pi(_,h,"z","y",r,i),p[M+1]=1-Pi(_,h,"y","z",r,t);break;case 1:_.set(-1,0,0),p[M+0]=1-Pi(_,h,"z","y",r,i),p[M+1]=1-Pi(_,h,"y","z",r,t);break;case 2:_.set(0,1,0),p[M+0]=1-Pi(_,h,"x","z",r,e),p[M+1]=Pi(_,h,"z","x",r,i);break;case 3:_.set(0,-1,0),p[M+0]=1-Pi(_,h,"x","z",r,e),p[M+1]=1-Pi(_,h,"z","x",r,i);break;case 4:_.set(0,0,1),p[M+0]=1-Pi(_,h,"x","y",r,e),p[M+1]=1-Pi(_,h,"y","x",r,t);break;case 5:_.set(0,0,-1),p[M+0]=Pi(_,h,"x","y",r,e),p[M+1]=1-Pi(_,h,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var u0=Math.PI*2,Pf=240;function f0({scene:n,u:e,X:t,Z:i,dipAt:s,cel:r,inkOf:a,inkMat:o,once:l}){let h=P=>{P=P.index?P.toNonIndexed():P;for(let F of Object.keys(P.attributes))["position","normal"].includes(F)||P.deleteAttribute(F);return P.computeVertexNormals(),P},d=(P,F,$=.08)=>{let Z=new Mn(P.map(ne=>new we(...ne)));return h(new An(Z,{depth:F,bevelEnabled:!0,bevelSize:$,bevelThickness:$,bevelOffset:-$,bevelSegments:1}).translate(0,0,-F/2))},f=P=>{P.computeVertexNormals(),P=P.index?P.toNonIndexed():P;for(let F of Object.keys(P.attributes))["position","normal"].includes(F)||P.deleteAttribute(F);return P},u=(P,F)=>{let $=P.attributes.position;for(let Z=0;Z<$.count;Z++)$.setXYZ(Z,...F($.getX(Z),$.getY(Z),$.getZ(Z)));return f(P)},p=(P,F,$,Z=22,ne=14)=>{let oe=[],ue=[],Q=fe=>P(fe);for(let fe=0;fe<=Z;fe++){let me=fe/Z,[de,Ee]=Q(me),[Xe,Y]=Q(Math.min(1,me+.01)),[q,he]=Q(Math.max(0,me-.01)),j=Math.hypot(Xe-q,Y-he)||1,B=-(Y-he)/j,H=(Xe-q)/j,ie=F(me),ee=$(me);for(let le=0;le<ne;le++){let pe=le/ne*u0,Te=Math.cos(pe),ze=Math.sin(pe),ot=Math.sign(Te)*Math.pow(Math.abs(Te),.9);oe.push(de+B*ot*ie,Ee+H*ot*ie,ze*Math.abs(ze)**.35*ee)}}for(let fe=0;fe<Z;fe++)for(let me=0;me<ne;me++){let de=fe*ne+me,Ee=fe*ne+(me+1)%ne;ue.push(de,Ee,Ee+ne,de,Ee+ne,de+ne)}let z=new vt;z.setAttribute("position",new st(oe,3)),z.setIndex(ue);let te=0;for(let fe=0;fe<ue.length;fe+=3){let[me,de,Ee]=[ue[fe]*3,ue[fe+1]*3,ue[fe+2]*3];te+=oe[me]*(oe[de+1]*oe[Ee+2]-oe[de+2]*oe[Ee+1])-oe[me+1]*(oe[de]*oe[Ee+2]-oe[de+2]*oe[Ee])+oe[me+2]*(oe[de]*oe[Ee+1]-oe[de+1]*oe[Ee])}return te<0&&z.setIndex(ue.map((fe,me)=>ue[me%3===1?me+1:me%3===2?me-1:me])),f(z)},_={box:()=>f(new fs(2,2,2,4,.42)),hex:()=>{let F=[],$=[],Z=z=>z>.55?.9-(z-.55)*.35:.9*Math.pow(Math.max(0,(z+1.15)/1.7),.62),ne=(z,te,fe)=>{let me=1-2.15*z/20,de=2*te/20-1,Ee=Z(me),Xe=.1*(1-Math.abs(de)**1.5)*Math.max(0,1-z/3),Y=de*Ee,q=me+Xe,he=Math.min(1-Math.abs(de),z/20,1-z/20)*20,j=he<1.2?.07:he<2.4?0:.05*Math.min(1,(he-2.4)/2.5),B=.12*Math.max(0,1-Math.abs(de)*5)*Math.min(1,z/4)*Math.min(1,(20-z)/4),H=.38*(1-Y*Y)+.1*(1-q*q);return[Y,q,fe?H-.3:H+j+B-.12]};for(let z of[0,1])for(let te=0;te<=20;te++)for(let fe=0;fe<=20;fe++)F.push(...ne(te,fe,z));let oe=21**2,ue=(z,te,fe)=>fe*oe+z*21+te;for(let z=0;z<20;z++)for(let te=0;te<20;te++)$.push(ue(z,te,0),ue(z+1,te,0),ue(z+1,te+1,0),ue(z,te,0),ue(z+1,te+1,0),ue(z,te+1,0),ue(z,te,1),ue(z+1,te+1,1),ue(z+1,te,1),ue(z,te,1),ue(z,te+1,1),ue(z+1,te+1,1));for(let z=0;z<20;z++){let te=(fe,me,de,Ee)=>$.push(fe,me,de,fe,de,Ee);te(ue(0,z,1),ue(0,z,0),ue(0,z+1,0),ue(0,z+1,1)),te(ue(20,z,0),ue(20,z,1),ue(20,z+1,1),ue(20,z+1,0)),te(ue(z,0,0),ue(z,0,1),ue(z+1,0,1),ue(z+1,0,0)),te(ue(z,20,1),ue(z,20,0),ue(z+1,20,0),ue(z+1,20,1))}let Q=new vt;return Q.setAttribute("position",new st(F,3)),Q.setIndex($),f(Q)},slab:()=>f(new fs(2,2,2,3,.2)),ball:()=>new Kt(1,20,14).toNonIndexed(),rock:()=>u(new Kt(1,16,12),(P,F,$)=>{let Z=1+.16*Math.sin(P*4.1+F*2.3)+.13*Math.sin(F*5.2-$*3.1)+.1*Math.sin($*6.3+P*2);return[P*Z,F*Z*.92,$*Z]}),spike:()=>u(new Vt(.015,.62,2,16,14,!1).translate(0,1,0),(P,F,$)=>{let Z=F/2,ne=Math.pow(1-Z,.72)/Math.max(.03,1-Z*.976),oe=Math.hypot(P,$),ue=Math.atan2($,P),Q=1+.1*Math.cos(ue*5)*(1-Z);return[Math.cos(ue)*oe*ne*Q+.34*Z*Z,F,Math.sin(ue)*oe*ne*Q]}),ring:()=>f(new rn(1,.055,8,56).rotateX(Math.PI/2)),fat:()=>f(new rn(1,.2,12,36).rotateX(Math.PI/2)),disc:()=>h(new Vt(1,1,.06,40)),tube:()=>f(new Vt(1,1,1,48,1,!0).translate(0,.5,0)),claw:()=>p(P=>[-1.1+2.1*Math.sin(P*1.5)+.1*P,.75+.35*Math.sin(P*2.2)-2*P*P*P],P=>.34*Math.pow(Math.max(0,1-P),.75)+.01,P=>.22*Math.pow(Math.max(0,1-P),.6)+.01),crescent:()=>p(P=>{let F=-1.3+2.6*P;return[Math.cos(F)*.88,Math.sin(F)]},P=>.2*Math.pow(Math.sin(Math.PI*Math.min(.999,Math.max(.001,P))),.8)+.006,P=>.07*Math.sin(Math.PI*P)+.006,34),shell:()=>u(new Kt(1,36,24),(P,F,$)=>{let Z=.05*Math.cos($*9)*Math.max(0,F),ne=.26*Math.exp(-(P*5.5)*(P*5.5))*Math.max(0,F),oe=$>0?1+.16*$*$:1-.1*$*$;return[P*oe,(F>0?F*.78:F*.3)+Z+ne-.18*P*P,$*(1-.12*Math.abs(P))+(P*P>.4?.16*(P*P-.4):0)]}),skull:()=>u(new Kt(1,36,26),(P,F,$)=>{let Z=(1-$)/2,ne=.62+.42*Math.sin(Z*2.6),oe=.24*Math.exp(-((($+.25)*5)**2))*Math.max(0,F)*(.6+Math.abs(P)),ue=-.03*Math.exp(-(P*4)*(P*4))*Math.max(0,F)*($<0?1:.2);return[P*ne*1.12,(F>0?F*(.62+.3*($+1)/2):F*.42)+oe+ue,$]}),gear:()=>{let F=[[.36,-.12],[.36,.12],[.5,.2],[.68,.14],[.82,.16],[.97,.1],[1,0],[.97,-.1],[.82,-.16],[.68,-.14],[.5,-.2],[.36,-.12]],$=[],Z=[],ne=F.length;for(let ue=0;ue<=96;ue++){let Q=ue/96*u0,z=.5+.5*Math.tanh(4*Math.cos(Q*8));for(let[te,fe]of F){let me=te>.7?.7+(te-.7)*(.2+.95*z):te;$.push(Math.cos(Q)*me,Math.sin(Q)*me,fe)}}for(let ue=0;ue<96;ue++)for(let Q=0;Q+1<ne;Q++){let z=ue*ne+Q;Z.push(z,z+ne+1,z+ne,z,z+1,z+ne+1)}let oe=new vt;return oe.setAttribute("position",new st($,3)),oe.setIndex(Z),f(oe)},egg:()=>{let P=new Kt(1,28,20),F=P.attributes.position;for(let $=0;$<F.count;$++){let Z=F.getY($),ne=1-.16*Z;F.setXYZ($,F.getX($)*ne,Z*1.24,F.getZ($)*ne)}return P.computeVertexNormals(),P.toNonIndexed()},drop:()=>f(new Kt(1,10,8)),feather:()=>p(P=>[.28*Math.sin(P*2.4),-1.05+2.2*P],P=>.3*Math.pow(Math.sin(Math.PI*Math.min(.999,.06+P*.94)),.7)+.01,P=>.07*(1-P)+.012,18,10),petal:()=>u(new Kt(1,12,8),(P,F,$)=>[P*.6*(.8+.3*F),F,$*.08+.3*P*P+.18*F*F])},x=[()=>r(new Jt({color:16777215,metalness:.25,roughness:.36,emissive:16777215,emissiveIntensity:0})),()=>new dt({color:16777215}),()=>new dt({color:16777215,transparent:!0,depthWrite:!1,side:Wt,blending:Sn}),()=>r(new Jt({color:16777215,metalness:0,roughness:.95}))],c={},M=new Ot,T=new Wn,v=new Hi(0,0,0,"YXZ"),S=new J,E=new J,m=new Ue,b={},L=(P,F)=>c[P+F]||(c[P+F]=(()=>{let $=l("fxg"+P,_[P]),Z=(ue,Q,z)=>{let te=new _r(ue,Q,Pf);return te.instanceMatrix.setUsage(yh),te.frustumCulled=!1,te.count=0,te.castShadow=z,n.add(te),te},ne=Z($,l("fxm"+F,x[F]),F%3===0);ne.setColorAt(0,m.set(16777215)),ne.instanceColor.setUsage(yh);let oe=F%3===0?Z(l("fxi"+P,()=>a($)),l("fxInk",()=>{let ue=new dt({color:329226,side:Dn});return ue.onBeforeCompile=Q=>{Q.vertexShader=Q.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position;").replace("#include <project_vertex>","vec4 mvPosition = vec4(transformed, 1.); mat4 im = instanceMatrix; vec3 nn = normalize(mat3(modelViewMatrix) * (mat3(im) * normal)); mvPosition = modelViewMatrix * (im * mvPosition); mvPosition.xyz += nn * .05; gl_Position = projectionMatrix * mvPosition;")},ue}),!1):null;return{I:ne,K:oe,n:0}})()),R=90,D=Array.from({length:R},()=>[Math.random(),Math.random(),Math.random(),Math.random()]),N=0,I={rain:["drop",2,10476799,.016,.5,.016,-30,3],data:["drop",1,3528959,.05,.1,.02,-6,0],sand:["drop",2,14070904,.24,.02,.02,-1.2,13],ember:["rock",1,16742954,.055,.055,.055,3.4,.8],ash:["rock",1,16722517,.055,.055,.055,2.6,.8],gold:["drop",1,16576010,.06,.06,.012,1.5,.5],petal:["petal",0,16751334,.15,.17,.15,-1.7,1.4],spore:["ball",1,11560703,.06,.06,.06,1.2,.6]};function k(P,F,$,Z){let ne=I[P]||I.spore;N+=Z;let oe=L(ne[0],ne[1]),ue=24,Q=13,z=30;for(let te=0;te<R&&oe.n<Pf;te++){let fe=D[te],me=.6+.8*fe[3],de=(B,H)=>(B%H+H)%H,Ee=F-ue/2+de(fe[0]*ue+N*ne[7]*me-F,ue),Xe=de(fe[1]*Q+N*ne[6]*me,Q)-.4,Y=$-z/2+de(fe[2]*z-$,z),q=ne[1]===2?0:N*(1+3*fe[3])+te,he=.7+.6*fe[3],j=Math.min(1,Math.min(Xe+.4,Q-.4-Xe)*1.2);S.set(Ee+(ne[1]===2?0:Math.sin(N*1.3+te)*.4),Xe,Y),v.set(q*.7,q,P==="rain"?.1:q*.5),ne[1]===2&&P!=="rain"&&v.set(0,0,0),T.setFromEuler(v),E.set(ne[3]*he,ne[4]*he,ne[5]*he).multiplyScalar(Math.max(.01,j)),M.compose(S,T,E),W(oe,M,m.set(ne[2]).multiplyScalar(ne[1]===1?1.7:ne[1]===2?.55:1))}}function W(P,F,$){P.I.setMatrixAt(P.n,F),P.I.setColorAt(P.n,$),P.K&&P.K.setMatrixAt(P.n,F),P.n++}return{draw(P,F,$,Z,ne){for(let oe in c)c[oe].n=0;for(let oe of P){let ue=L(oe[0],oe[1]);if(ue.n>=Pf)continue;S.set(t(oe[3]),e(oe[5])+s(oe[3],oe[4]),i(oe[4])),v.set(oe[10]||0,oe[9]||0,oe[11]||0),T.setFromEuler(v),E.set(Math.max(.001,e(oe[6])),Math.max(.001,e(oe[7])),Math.max(.001,e(oe[8]))),M.compose(S,T,E),m.copy(b[oe[2]]||(b[oe[2]]=new Ue(oe[2])));let Q=oe[12]==null?1:oe[12];m.multiplyScalar(oe[1]===1?1.45:oe[1]===2?.8*Q:1),W(ue,M,m)}F&&k(F,$,Z,ne);for(let oe in c){let{I:ue,K:Q,n:z}=c[oe];for(let te of Q?[ue,Q]:[ue])te.count=z,te.visible=z>0,z&&(te.instanceMatrix.needsUpdate=!0,te.instanceColor&&(te.instanceColor.needsUpdate=!0))}}}}var Nn=Math.PI*2,Be=(n,e,t)=>new J(n,e,t);function d0({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=Y=>{Y=Y.index?Y.toNonIndexed():Y;for(let q of Object.keys(Y.attributes))["position","normal","uv"].includes(q)||Y.deleteAttribute(q);return Y.computeVertexNormals(),Y},l=Y=>(Y=Y.index?Y.toNonIndexed():Y,Y),h=(Y,q,he,j=0,B=0,H=0,ie=.07)=>{let ee=new Mn,le=Y/2-ie,pe=q/2-ie,Te=Math.min(le,pe)*.35;return[[-le+Te,-pe],[le-Te,-pe],[le,-pe+Te],[le,pe-Te],[le-Te,pe],[-le+Te,pe],[-le,pe-Te],[-le,-pe+Te]].forEach((ze,ot)=>ee[ot?"lineTo":"moveTo"](...ze)),ee.closePath(),o(new An(ee,{depth:he-2*ie,bevelEnabled:!0,bevelSize:ie,bevelThickness:ie,bevelSegments:1}).translate(j,B,H-he/2+ie))},d=(Y,q,he,j,B=18)=>l(new Kt(Y,B,B>>1).translate(q,he,j)),f=(Y,q)=>new Sr(Y.map(he=>new we(...he)),q),u=(Y,q,he)=>Y.applyQuaternion(new Wn().setFromUnitVectors(Be(0,1,0),q.clone().normalize())).translate(he.x,he.y,he.z),p=(Y,q,he,j=he,B=8)=>{let H=q.clone().sub(Y);return o(u(new Vt(j,he,H.length(),B),H,Y.clone().add(q).multiplyScalar(.5)))},g=(Y,q,he,j,B=14)=>o(u(new Vt(Y*.86,Y,q,B),he,j));function _(Y,q,he,j=10,B=7,H=1){let ie=new ki(Y),ee=new Bn(ie,j,1,Math.max(B,10)),le=ee.attributes.position,pe=ee.attributes.uv,Te=Be(0,0,0);for(let ze=0;ze<le.count;ze++){let ot=pe.getX(ze),ce=q+(he-q)*Math.pow(ot,.9);ie.getPointAt(Math.min(1,ot),Te),le.setXYZ(ze,Te.x+(le.getX(ze)-Te.x)*ce*H,Te.y+(le.getY(ze)-Te.y)*ce,Te.z+(le.getZ(ze)-Te.z)*ce)}return ee.computeVertexNormals(),l(ee)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),c=()=>n(12899044,{metalness:.5,roughness:.26}),M=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),v=()=>r("mR",()=>e(16719685,1.35)),S=()=>r("mC",()=>e(3528959,1.7)),E=()=>r("mH",()=>new dt({color:new Ue(3,3,3)})),m=(Y,q)=>r("mb"+Y,()=>{let he=new Map,j=[];for(let[H,ie,ee]of q())he.has(ie)||he.set(ie,[]),he.get(ie).push(H),ee||j.push(H);let B=[...he].map(([H,ie])=>({g:wt(ie),m:H}));return B.ink=j.length?i(wt(j)):null,B});function b(Y,q,he=0,j=0,B=0){let H=new Ve;H.position.set(he,j,B);for(let ie of Y){let ee=new He(ie.g,ie.m);ee.castShadow=!ie.m.isMeshBasicMaterial,ee.receiveShadow=ee.castShadow,ee.userData.m=ie.m,H.add(ee)}return Y.ink&&H.add(new He(Y.ink,t)),q.add(H),H}let L={};L[0]=()=>{let Y=new Ve,q=new Ve;Y.add(q);let he=(H,ie,ee,le)=>{let pe=new Kt(1,9,7,0,Nn,0,Math.PI*.5);return pe.scale(1.5*ee,.98*ee,1.3*ee).translate(0,le,0),pe};b(m("crab",()=>{let H=[],ie=(ee,le,pe,Te)=>{let ze=o(he(0,0,ee,le)),ot=ze.attributes.position;for(let ce=0;ce<ot.count;ce++)ot.setX(ce,Math.max(pe,Math.min(Te,ot.getX(ce))));return o(ze)};H.push([ie(.95,1.32,-9,9),M()],[ie(1.03,1.32,-.36,.36),x()],[ie(1,1.32,.46,9),x()],[ie(1,1.32,-9,-.46),x()]),H.push([o(f([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),M()]),H.push([h(.62,.16,.5,0,2.3,.1),c()],[h(.4,.06,.12,0,2.4,.2,.02),S(),1],[h(.4,.06,.12,0,2.4,-.02,.02),S(),1]);for(let ee of[-1,1])H.push([h(.66,.78,1.1,ee*1.5,1.62,.1,.12),x()],[h(.2,.5,.72,ee*1.86,1.62,.12,.06),c()],[d(.17,ee*1.5,1.66,.68),v(),1],[g(.25,.1,Be(0,0,1),Be(ee*1.5,1.66,.65)),M()],[h(.34,.07,.5,ee*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[ee,le,pe]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])H.push([g(pe+.09,.2,Be(ee*.35,.25,1),Be(ee,le,1.18-(le-1.4)*.5)),M()],[d(pe,ee*1.03,le+.02,1.25-(le-1.4)*.5),v(),1]);for(let ee of[-1,1])H.push([_([Be(ee*.26,1.06,1.12),Be(ee*.36,.84,1.42),Be(ee*.1,.6,1.5)],.13,.03,6,6),c()]);return H}),q);let j=[];for(let H of[-1,1])for(let ie of[0,1,2]){let ee=[.55,-.15,-.8][ie],le=b(m("leg"+H+ie,()=>{let pe=Be(0,0,0),Te=Be(H*.82,.42,[.32,0,-.35][ie]),ze=Be(H*1.24,-1.12,[.55,0,-.6][ie]),ot=[[p(pe,Te,.2,.17),M()],[d(.25,Te.x,Te.y,Te.z,10),c()]];return ot.push([_([Te,Te.clone().lerp(ze,.42).add(Be(H*.26,.1,0)),ze],.3,.03,8,6,.8),x()],[h(.1,.42,.14,Te.x+H*.32,Te.y-.42,Te.z,.03),T()]),ot}),Y,H*1.18,1.14,ee);le.userData.s=H,le.userData.p=(ie+(H>0?1:0))%2,j.push(le)}let B=[-1,1].map(H=>{let ie=b(m("arm"+H,()=>[[p(Be(0,0,0),Be(H*.34,.05,.62),.19,.17),M()],[d(.24,H*.34,.05,.62,10),c()],[_([Be(H*.34,.05,.6),Be(H*.42,.02,1),Be(H*.16,0,1.3)],.34,.24,6,7),x()],[_([Be(H*.3,0,1.2),Be(H*.38,0,1.62),Be(H*-.1,0,2.02)],.26,.03,8,6),c()]]),Y,H*.86,.98,.75),ee=b(m("jaw"+H,()=>[[_([Be(0,0,0),Be(H*-.34,0,.34),Be(H*-.22,0,.82)],.2,.03,8,6),c()]]),ie,H*.12,0,1.18);return{A:ie,J:ee,s:H}});return{root:Y,step(H,ie){let ee=Math.min(1,ie.v/60),le=H*(6+ee*9);q.position.y=.05*Math.sin(le*2)*(.4+ee),q.rotation.z=.05*Math.sin(le)*ee,j.forEach(pe=>{let Te=Math.sin(le+pe.userData.p*Math.PI);pe.rotation.z=pe.userData.s*Math.max(0,Te)*.3*(.18+ee),pe.rotation.y=Math.cos(le+pe.userData.p*Math.PI)*.26*ee});for(let pe of B){let Te=Math.pow(Math.max(0,Math.sin(H*3.2+pe.s)),6);pe.J.rotation.y=pe.s*(-.34+.42*Te),pe.A.rotation.y=pe.s*.12*Math.sin(H*1.6),pe.A.rotation.x=-.12-.1*Math.sin(H*2.1+pe.s)}}}},L[2]=()=>{let Y=new Ve,q=new Ve;Y.add(q);let he=1.62,j=he+.34,B=ee=>ee.rotateZ(-Math.PI/2),H=b(m("wheel",()=>{let ee=[];ee.push([o(B(f([[1.1,-.62],[1.42,-.62],[he,-.42],[he,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),M()]);for(let le=0;le<22;le++)ee.push([h(1.02,.12,.26,0,he+.02,0,.03).rotateX(le/22*Nn),x()]);for(let le of[-1,1]){let pe=[[0,le*.5],[.55,le*.62],[.98,le*.5],[1.14,le*.46],[1.14,le*.3],[0,le*.3]];ee.push([o(B(f(le>0?pe.reverse():pe,18))),x()]),ee.push([B(new rn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,le*.58,0)).toNonIndexed(),c()]);for(let Te=0;Te<6;Te++)ee.push([h(.08,.34,.2,le*.6,.8,0,.02).rotateX(Te/6*Nn),Te%2?v():T(),Te%2]),ee.push([g(.07,.1,Be(le,0,0),Be(le*.6,.86,0),6).rotateX((Te+.5)/6*Nn),c()])}for(let[le,pe,Te]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let ze=0;ze<Te;ze++)ee.push([o(new Ei(.17,.46,7).translate(le,he+.26,0).rotateX((ze+pe)/Te*Nn)),c()]);return ee}),q,0,j,0);b(m("pods",()=>{let ee=[[p(Be(-1.05,0,0),Be(1.05,0,0),.2,.2,10),M()]];for(let le of[-1,1])ee.push([h(.5,.56,1.1,le*1.18,0,.1,.1),x()],[h(.08,.26,.5,le*1.45,.04,0,.02),v(),1],[h(.3,.08,.6,le*1.18,.3,.1,.03),T()]),ee.push([p(Be(le*1.18,0,.6),Be(le*1.18,0,1.16),.2,.2,8),c()],[g(.13,.03,Be(0,0,1),Be(le*1.18,0,1.18),8),v(),1]);return ee}),q,0,j,0);let ie=0;return{root:Y,step(ee,le,pe){ie+=pe*(le.v>25?le.v/22.8/he:2.2),H.rotation.x=ie;let Te=le.v>60?0:1;q.rotation.z=.07*Math.sin(ee*2.3)*Te,q.position.y=Math.abs(Math.sin(ee*17))*.05}}};let R=()=>r("veins",()=>s(512,256,Y=>{let q=Y.createLinearGradient(0,0,0,256);q.addColorStop(0,"#2a6fd0"),q.addColorStop(.3,"#2b2f8c"),q.addColorStop(1,"#3a1f78"),Y.fillStyle=q,Y.fillRect(0,0,512,256),Y.lineCap=Y.lineJoin="round";for(let[he,j]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){Y.lineWidth=he,Y.strokeStyle=j;for(let B=0;B<8;B++){let H=B*64+32;Y.beginPath(),Y.moveTo(H,70),Y.bezierCurveTo(H+26,96,H-24,118,H+6,150),Y.stroke(),Y.beginPath(),Y.moveTo(H+32,118),Y.lineTo(H+32+(B%2?9:-9),146),Y.stroke()}Y.beginPath();for(let B=0;B<=32;B++)Y[B?"lineTo":"moveTo"](B*16,200+(B%2?10:-10));Y.stroke()}})),D={value:0},N=Y=>{let q=Y.clone(),he=Y.onBeforeCompile;return q.onBeforeCompile=j=>{he&&he(j),j.uniforms.sw=D,j.vertexShader=`uniform float sw;
`+j.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* iw;/,B=>B+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},q.customProgramCacheKey=()=>"sway"+(Y===t),q};L[5]=()=>{let Y=new Ve,q=new Ve;Y.add(q);let he=b(r("mbbell",()=>{let H=f([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),ie=r("bellM",()=>a(new Jt({map:R(),emissive:16777215,emissiveMap:R(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),ee=[{g:H,m:ie}];return ee.ink=i(H),ee}),q);b(m("jelly",()=>{let H=[[o(f([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),M()],[d(.42,0,1.44,0).scale(1,1,1),S(),1],[new rn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),c()]];for(let ie=0;ie<6;ie++){let ee=ie/6*Nn+Math.PI/2,le=Be(Math.cos(ee),-.12,Math.sin(ee));H.push([g(.33,.36,le,le.clone().multiplyScalar(1.56),12),x()],[d(.22,le.x*1.72,le.y*1.7,le.z*1.72),v(),1])}return H}),q);let j=r("mbcables",()=>{let H=[[],[],[]],ie=[];for(let le=0;le<9;le++){let pe=le/9*Nn+.2,Te=le%3?.95:.5,ze=1.5+le*7%4*.22,ot=Math.cos(pe),ce=Math.sin(pe),nn=Be(ot*Te*1.55,-ze,ce*Te*1.55);H[le%3].push(_([Be(ot*Te,-.25,ce*Te),Be(ot*Te*1.05,-ze*.5,ce*Te*1.05),nn],.12,.06,9,6)),ie.push(_([nn,nn.clone().add(Be(ot*.05,-.36,ce*.05))],.15,.02,3,6))}let ee=[[H[0],N(c())],[H[1],N(T())],[H[2],N(x())],[ie,N(v())]].map(([le,pe])=>({g:wt(le),m:pe}));return ee.ink=i(wt([...H.flat(),...ie])),ee.inkM=N(t),ee}),B=b(j,q);return B.children[B.children.length-1].material=j.inkM,{root:Y,step(H,ie){D.value=H;let ee=Math.sin(H*3.4);q.position.y=2.45+.16*Math.sin(H*1.9),he.scale.set(1-.05*ee,1+.07*ee,1-.05*ee),q.rotation.x=Math.min(.35,ie.v/900),q.rotation.z=.06*Math.sin(H*1.3)}}};let I=()=>n(8677082,{metalness:.45,roughness:.22}),k=()=>n(4404606,{metalness:.4,roughness:.3}),W=()=>n(15655622,{metalness:.05,roughness:.5}),P=()=>n(3124882,{metalness:.15,roughness:.32}),F=()=>n(1333327,{metalness:.2,roughness:.4}),$=()=>n(5857418,{metalness:.1,roughness:.7}),Z=()=>n(2961748,{metalness:.1,roughness:.75}),ne=()=>r("mV",()=>e(12078591,1.7)),oe=()=>r("mT",()=>e(3014600,1.35)),ue=()=>r("mP",()=>e(16734400,1.6)),Q=(Y,q,he,j,B,H,ie,ee=14)=>l(new Kt(Y,ee,ee>>1).scale(q,he,j).translate(B,H,ie)),z=(Y,q,he,j,B,H,ie)=>wt([o(new Vt(0,Y,q*.35,6).translate(0,q*.82,0)),o(new Vt(Y,Y*.7,q*.65,6).translate(0,q*.325,0))]).rotateX(he).rotateZ(j).translate(B,H,ie),te=(Y,q,he,j,B,H)=>()=>m(Y,()=>[[_(q.slice(0,2).concat([q[1].clone().lerp(q[2],.1)]),he,he*.8,6,6),H()],[d(he*1.15,q[1].x,q[1].y,q[1].z,8),B()],[_([q[1],q[1].clone().lerp(q[2],.5).add(Be(Math.sign(q[1].x)*.12,.05,0)),q[2]],he*.95,j,7,6),B()]]),fe=(Y,q,he,j)=>Y.forEach(B=>{let H=Math.sin(q+B.userData.p*Math.PI);B.rotation.z=B.userData.s*Math.max(0,H)*.34*he,B.rotation.y=B.userData.s*Math.cos(q+B.userData.p*Math.PI)*.36*j}),me=(Y,q,he,j,B,H,ie,ee)=>{let le=new Mr(Y,1),pe=le.attributes.position;for(let Te=0;Te<pe.count;Te++){let ze=pe.getX(Te),ot=pe.getY(Te),ce=pe.getZ(Te),nn=1+.13*Math.sin(ze*5.1+ee)*Math.cos(ot*4.3+ce*3.7+ee);pe.setXYZ(Te,ze*nn,ot*nn,ce*nn)}return o(le.scale(B,H,ie).translate(q,he,j))},de=()=>r("iris",()=>s(512,256,Y=>{Y.fillStyle="#efe6ff",Y.fillRect(0,0,512,256);let q=128,he=128;Y.strokeStyle="rgba(190,80,255,.55)",Y.lineWidth=3;for(let B=0;B<26;B++){let H=B/26*Nn;Y.beginPath(),Y.moveTo(q+Math.cos(H)*62,he+Math.sin(H)*62),Y.quadraticCurveTo(q+Math.cos(H+.2)*90,he+Math.sin(H+.2)*90,q+Math.cos(H-.1)*(105+B%3*14),he+Math.sin(H-.1)*(105+B%3*14)),Y.stroke()}let j=Y.createRadialGradient(q,he,8,q,he,64);j.addColorStop(0,"#ffffff"),j.addColorStop(.3,"#ff8be0"),j.addColorStop(.62,"#a63dff"),j.addColorStop(1,"#2a1260"),Y.fillStyle=j,Y.beginPath(),Y.arc(q,he,64,0,Nn),Y.fill(),Y.strokeStyle="#160a34",Y.lineWidth=7,Y.stroke(),Y.lineWidth=2,Y.strokeStyle="rgba(255,255,255,.5)";for(let B=0;B<30;B++){let H=B/30*Nn;Y.beginPath(),Y.moveTo(q+Math.cos(H)*26,he+Math.sin(H)*26),Y.lineTo(q+Math.cos(H)*56,he+Math.sin(H)*56),Y.stroke()}Y.fillStyle="#0a0416",Y.beginPath(),Y.ellipse(q,he,11,38,0,0,Nn),Y.fill(),Y.fillStyle="#fff",Y.beginPath(),Y.arc(q-20,he-24,9,0,Nn),Y.fill()})),Ee=()=>r("mbeye",()=>{let Y=new Kt(1.16,28,18),q=r("eyeM",()=>a(new Jt({map:de(),emissive:16777215,emissiveMap:de(),emissiveIntensity:.38,roughness:.08,metalness:0,envMapIntensity:1.4}))),he=[{g:Y,m:q}];return he.ink=i(Y),he});L[1]=()=>{let Y=new Ve,q=new Ve;Y.add(q);let he=b(Ee(),q),j=le=>b(m("lid"+le,()=>{let pe=new Kt(1.27,20,6,0,Nn,0,Math.PI*.42);le<0&&pe.rotateX(Math.PI);let Te=[[o(pe),I()]];for(let ze=0;ze<5;ze++){let ot=(ze-2)*.5,ce=1.16;Te.push([_([Be(Math.sin(ot)*ce*.7,le*.86,Math.cos(ot)*ce*.55-.25),Be(Math.sin(ot)*ce*1,le*1.3,-.35),Be(Math.sin(ot)*ce*1.25,le*(1.7-Math.abs(ot)*.35),-.95)],.17,.02,6,6),ze%2?W():k()])}return Te}),q),B=j(1),H=j(-1);b(m("eyeback",()=>{let le=[[Q(1.22,1,1,.8,0,0,-.36),k()]];for(let pe of[-1,1])le.push([_([Be(pe*1,0,-.3),Be(pe*1.6,.25,-.5),Be(pe*2.05,.05,.1)],.24,.03,8,6),I()],[d(.13,pe*1.24,.1,.02,8),ne(),1]);return le}),q);let ie=r("mbeyet",()=>{let le=[[],[]];for(let Te=0;Te<6;Te++){let ze=Te/6*Nn,ot=Math.cos(ze)*.5,ce=Math.sin(ze)*.4-.4;le[Te%2].push(_([Be(ot,-.9,ce),Be(ot*1.3,-1.5,ce*1.2),Be(ot*1.6,-2.1-Te%3*.16,ce*1.5)],.13,.02,8,6))}let pe=[[le[0],N(I())],[le[1],N(ne())]].map(([Te,ze])=>({g:wt(Te),m:ze}));return pe.ink=i(wt(le.flat())),pe.inkM=N(t),pe}),ee=b(ie,q);return ee.children[ee.children.length-1].material=ie.inkM,{root:Y,step(le,pe){D.value=le,q.position.y=2.5+.18*Math.sin(le*2);let Te=Math.pow(Math.max(0,Math.sin(le*1.35)),40),ze=Math.min(1,pe.v/260);B.rotation.x=-.5+Te*.75+ze*.3,H.rotation.x=.5-Te*.75-ze*.3;let ot=Math.floor(le*.8);he.rotation.y=.28*Math.sin(ot*12.9)*(1-ze),he.rotation.x=-.24+.14*Math.sin(ot*7.7),q.rotation.z=.08*Math.sin(le*1.4)}}},L[3]=()=>{let Y=new Ve,q=[],he=B=>m("lar"+B,()=>{let H=[.98,1.08,1,.84,.62][B],ie=[[Q(H,1.08,.86,.74,0,0,0,18),B%2?P():F()]];for(let ee of[-1,1])ie.push([d(.15*H+.04,ee*H*.98,.12,.12,8),oe(),1],[_([Be(ee*H*.8,-.35,0),Be(ee*H*1.2,-.5,.05),Be(ee*H*1.3,-.82*H,.1)],.15,.04,5,5),F()]);return ie.push([_([Be(0,H*.7,.1),Be(0,H*1.15,-.12),Be(0,H*1.42,-.5)],.24,.02,6,6),ue(),0]),ie}),j=m("larf",()=>{let B=[];for(let[H,ie]of[[-.62,.95],[-.22,1.25],[.22,1.25],[.62,.95]])B.push([_([Be(H*.7,.4,.5),Be(H,ie*.8,.75),Be(H*1.25,ie,1)],.1,.07,6,6),P()],[d(.21,H*1.28,ie+.08,1.05,10),oe(),1]);return B.push([Q(.34,1.5,.6,.6,0,-.1,.72),F()],[h(.5,.09,.1,0,-.1,.93,.03),ue(),1]),B});for(let B=0;B<5;B++){let H=b(he(B),Y,0,.95,1.1-B*.78);B||b(j,H),q.push(H)}return{root:Y,step(B,H){let ie=.5+Math.min(1,H.v/80)*.9;q.forEach((ee,le)=>{let pe=Math.sin(B*5.5+le*1.15);ee.position.y=.9-le*.05+.13*ie*pe,ee.position.x=.12*ie*Math.sin(B*2.6+le*.9),ee.scale.set(1-.05*pe*ie,1+.09*pe*ie,1+.12*ie*Math.cos(B*5.5+le*1.15))})}}},L[4]=()=>{let Y=new Ve,q=new Ve;Y.add(q),b(m("btl",()=>{let ie=[[Q(1,1.18,.62,1.35,0,1,-.35,18),k()],[Q(.82,1.15,.72,.7,0,1.12,.92,16),I()],[g(.5,.34,Be(0,.12,1),Be(0,1.18,1.46),9),W()]];for(let ee of[-1,1])ie.push([d(.2,ee*.66,1.32,1.3,10),ue(),1],[_([Be(ee*.5,.95,1.35),Be(ee*1,.8,1.8),Be(ee*.62,.72,2.3)],.2,.03,8,6),W()],[Q(.5,1.2,.06,2,ee*.55,1.5,-.5,10),ne(),1]);return ie}),q);let he=b(m("drl",()=>{let ie=[[o(new Ei(.42,1.7,9).rotateX(Math.PI/2).translate(0,0,.85)),W()]],ee=[];for(let le=0;le<=26;le++){let pe=le/26,Te=pe*Nn*2.6,ze=.46*(1-pe)+.02;ee.push(Be(Math.cos(Te)*ze,Math.sin(Te)*ze,.05+pe*1.6))}return ie.push([_(ee,.1,.03,48,5),ue()]),ie}),q,0,1.2,1.55);he.rotation.order="YXZ",he.rotation.x=-.12;let j=[-1,1].map(ie=>{let ee=b(m("ely"+ie,()=>{let le=new Kt(1,14,8,ie>0?Math.PI*.5:-Math.PI*.5,Math.PI,0,Math.PI*.55).scale(1.3,.86,1.55).translate(0,0,-.95),pe=[[o(le),I()]];for(let Te of[-.25,-.95,-1.6])pe.push([Q(.17,1,.45,1,ie*.66,.68-Math.abs(Te+.9)*.16,Te,8),oe(),1]);return pe}),q,ie*.05,.98,.55);return ee.userData.x=ie,ee}),B=[];for(let ie of[-1,1])for(let ee of[0,1,2]){let le=b(te("btleg"+ie+ee,[Be(0,0,0),Be(ie*.75,.32,[.4,0,-.4][ee]),Be(ie*1.2,-.92,[.7,.05,-.75][ee])],.17,.03,I,k)(),Y,ie*.95,.92,[.75,-.1,-.9][ee]);le.userData.s=ie,le.userData.p=(ee+(ie>0?1:0))%2,B.push(le)}let H=0;return{root:Y,step(ie,ee,le){let pe=Math.min(1,ee.v/160);H+=le*(4+pe*26),he.rotation.z=H;let Te=ie*(7+pe*12);fe(B,Te,.25+pe,pe),q.position.y=.05*Math.sin(Te*2)+pe*.12;for(let ze of j)ze.rotation.z=-ze.userData.x*(.03+pe*.42+pe*.1*Math.sin(ie*46)),ze.rotation.y=ze.userData.x*pe*-.3}}},L[6]=()=>{let Y=new Ve;b(m("podroot",()=>{let B=[[o(f([[0,.98],[.62,.95],[.92,.62],[.72,.2],[0,.12]].reverse(),9)),F()]];for(let H=0;H<7;H++){let ie=H/7*Nn+.2,ee=1.75+H*5%3*.24,le=Math.cos(ie),pe=Math.sin(ie);B.push([_([Be(le*.5,.62,pe*.5),Be(le*1.15,.6,pe*1.15),Be(Math.cos(ie+.24)*ee,.08,Math.sin(ie+.24)*ee)],.3,.04,8,6),H%2?P():F()]),H%2&&B.push([d(.13,le*1.12,.8,pe*1.12,8),ue(),1])}return B}),Y);let q=new Ve;q.position.y=1.15,Y.add(q),b(m("podneck",()=>[[_([Be(0,-.35,0),Be(0,.2,-.12),Be(0,.6,.1)],.55,.46,6,9),P()],[Q(.78,1,.86,1,0,.82,.12,14),F()]]),q);let he=b(m("podseed",()=>[[Q(.52,1,1,1,0,0,0,14),ue(),1]]),q,0,1.2,.5),j=[];for(let B=0;B<6;B++){let H=new Ve;H.position.set(0,1,.32),H.rotation.set(.72,0,0),q.add(H);let ie=new Ve;ie.rotation.y=B/6*Nn,H.add(ie);let ee=b(m("petal"+B%2,()=>{let le=new Mn;le.moveTo(-.3,0),le.quadraticCurveTo(-.62,.75,0,1.62),le.quadraticCurveTo(.62,.75,.3,0);let pe=new An(le,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6}),Te=pe.attributes.position;for(let ze=0;ze<Te.count;ze++)Te.setZ(ze,Te.getZ(ze)+.42*Math.sin(Math.min(1,Te.getY(ze)/1.62)*Math.PI)-Math.abs(Te.getX(ze))*.4);return[[o(pe),B%2?I():P()],[_([Be(0,.15,-.04),Be(0,.8,.36),Be(0,1.4,.06)],.06,.03,6,5),oe(),1]]}),ie,0,0,.5);j.push(ee)}return{root:Y,step(B){let H=.5+.5*Math.sin(B*2.2),ie=.12+.62*H*H;j.forEach((le,pe)=>{le.rotation.x=ie+.05*Math.sin(B*5+pe)});let ee=.75+.35*H;he.scale.setScalar(ee),q.rotation.x=.1+.08*Math.sin(B*2.2+1),q.rotation.z=.1*Math.sin(B*1.2)}}},L[7]=()=>{let Y=new Ve,q=new Ve;Y.add(q),b(m("hnd",()=>{let ie=[[_([Be(0,1.35,1),Be(0,1.62,.2),Be(0,1.42,-.7),Be(0,1.3,-1.45)],.74,.34,12,9,.9),k()],[Q(.8,1.02,.9,.85,0,1.45,.62,14),I()]];for(let ee=0;ee<6;ee++){let le=.95-ee*.45,pe=[.62,.95,1.05,.85,.62,.42][ee],Te=1.95-Math.abs(ee-1.5)*.09;ie.push([_([Be(0,Te-.2,le),Be(0,Te+pe*.55,le-.22),Be(0,Te+pe,le-.72)],.2,.02,6,5),ee%2?W():ne(),ee%2?0:1])}for(let ee of[-1,1])for(let le of[.55,.1,-.35])ie.push([h(.06,.34,.12,ee*.78-ee*Math.abs(le-.4)*.16,1.5,le,.02),oe(),1]);return ie}),q);let he=b(m("hhd",()=>{let ie=[[_([Be(0,0,-.1),Be(0,.16,.5),Be(0,-.06,1.35)],.5,.2,9,8,1.1),I()],[_([Be(0,.32,.05),Be(0,.42,.55),Be(0,.16,1.36)],.26,.1,8,6,1.5),W()]];for(let ee of[-1,1])ie.push([_([Be(ee*.36,.3,.1),Be(ee*.7,.62,-.3),Be(ee*.62,.95,-.95)],.17,.02,8,6),W()],[Q(.13,.7,.8,1.7,ee*.4,.2,.55,8),ue(),1],[Q(.09,.7,.8,1.6,ee*.34,.14,.95,8),ue(),1]);return ie}),q,0,1.5,1.05),j=b(m("hjw",()=>[[_([Be(0,0,0),Be(0,-.08,.5),Be(0,.02,1.1)],.28,.08,7,6,1.3),k()]]),he,0,-.26,.15),B=b(m("htl",()=>[[_([Be(0,0,0),Be(0,.4,-.7),Be(0,1,-1.1),Be(0,1.5,-.95)],.24,.05,12,6),I()],[_([Be(0,1.4,-1),Be(0,1.8,-.75),Be(0,1.86,-.3)],.2,.02,6,5),ue(),1]]),q,0,1.32,-1.4),H=[];for(let ie of[-1,1])for(let ee of[0,1,2]){let le=b(te("hleg"+ie+ee,[Be(0,0,0),Be(ie*.62,.25,[.5,-.1,-.5][ee]),Be(ie*.95,-1.38,[.55,.05,-.35][ee])],.22,.05,I,k)(),Y,ie*.52,1.38,[.8,-.1,-1.05][ee]);le.userData.s=ie,le.userData.p=(ee+(ie>0?1:0))%2,H.push(le)}return{root:Y,step(ie,ee){let le=Math.min(1,ee.v/150),pe=ie*(5+le*13);fe(H,pe,.2+le,.15+le*1.2),q.position.y=.07*Math.sin(pe*2)*(.4+le),q.rotation.x=.05*Math.sin(pe)*le,he.rotation.x=.08*Math.sin(ie*2.3)+le*.16,j.rotation.x=.1+.2*Math.max(0,Math.sin(ie*2.8))+le*.18,B.rotation.y=.45*Math.sin(ie*3.1)}}},L[8]=()=>{let Y=new Ve,q=new Ve;Y.add(q),b(m("rck",()=>{let B=[[me(1.25,0,1.28,-.15,1.28,.78,1.16,1),$()],[me(.9,0,.92,-.1,1.5,.66,1.4,4),Z()]];for(let H of[-1,1])B.push([me(.62,H*1.38,1.42,.35,1,.9,1.1,H+3),$()],[_([Be(H*1,.98,1.1),Be(H*1.2,.9,1.6),Be(H*.8,.7,2)],.27,.04,7,5),W()]);return[[0,1.5,0,-.12,0,-.1,.36],[.55,1.15,.45,.02,.5,.1,.27],[-.55,1.25,-.45,.02,-.5,.12,.29],[.3,.95,.2,-.65,.3,-.7,.24],[-.32,1,-.25,-.7,-.3,-.72,.25],[.05,.75,0,.6,0,.6,.2],[.98,.7,.85,.1,.95,-.2,.18],[-.98,.75,-.85,.1,-.95,-.2,.18]].forEach(([H,ie,ee,le,,pe,Te],ze)=>B.push([z(Te,ie,le*.9,-ee*.75,H,1.85-Math.abs(H)*.18,pe),ze%3===1?oe():ze%3?ne():ue()])),B}),q);let he=b(m("rckh",()=>[[me(.62,0,0,.1,1.15,.82,1,7),$()],[h(.86,.13,.14,0,.08,.7,.04),ue(),1],[h(1.02,.3,.3,0,.3,.5,.08),Z()]]),q,0,1,1.25),j=[];for(let B of[-1,1])for(let H of[0,1]){let ie=b(m("rckl"+B+H,()=>[[me(.44,B*.2,-.3,0,1,1.25,1,B+H),Z()],[me(.42,B*.28,-.74,.08,1.2,.62,1.3,B+H+2),$()]]),Y,B*1.05,1,H?-.95:.8);ie.userData.s=B,ie.userData.p=(H+(B>0?1:0))%2,j.push(ie)}return{root:Y,step(B,H){let ie=Math.min(1,H.v/60),ee=B*(3+ie*5);j.forEach(le=>{let pe=Math.sin(ee+le.userData.p*Math.PI);le.position.y=1+Math.max(0,pe)*.3*(.12+ie),le.rotation.x=-.3*Math.cos(ee+le.userData.p*Math.PI)*ie}),q.position.y=.05*Math.sin(ee*2)*(.5+ie)+.02*Math.sin(B*2),q.rotation.z=.06*Math.sin(ee)*ie,he.rotation.y=.25*Math.sin(B*1.1)}}};let Xe={};return{kit:{horn:_,gem:z,rough:me,ball:d,bake:m,put:b,eyeB:Ee},has:Y=>!!L[Y],take(Y){let q=(Xe[Y]||(Xe[Y]=[])).pop()||L[Y]();return q.all||(q.all=[],q.root.traverse(he=>{he.isMesh&&he.userData.m&&(he.userData.m=he.material,q.all.push(he))})),q.yaw=null,q},give(Y,q){Xe[Y].push(q)},step(Y,q,he,j){Y.yaw==null&&(Y.yaw=j.dir||0);let B=(j.dir==null?0:j.dir-Y.yaw)%Nn;if(B>Math.PI&&(B-=Nn),B<-Math.PI&&(B+=Nn),Y.yaw+=B*(1-Math.exp(-he*9)),Y.root.rotation.y=Y.yaw,Y.step(q+(Y.ph||(Y.ph=Math.random()*9)),j,he),Y.hot!==j.flash){Y.hot=j.flash;for(let H of Y.all)H.material=j.flash?E():H.userData.m}}}}var tr=Math.PI*2,ei=(n,e,t)=>new J(n,e,t),Yi=(n,e,t)=>ei(Math.cos(e)*n,t,Math.sin(e)*n),Nh=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,Uh=n=>{let e=7;for(let t of n)e=(e*31+t.charCodeAt(0))%999983;return e+1};function p0({paint:n,neon:e,once:t,kit:i}){let{horn:s,gem:r,rough:a,ball:o,bake:l,put:h,eyeB:d}=i,f=()=>n(15655622,{metalness:.05,roughness:.5}),u=()=>n(4864658,{metalness:.75,roughness:.16}),p=()=>n(4143724,{metalness:.15,roughness:.7}),g=()=>n(3877490,{metalness:.3,roughness:.3}),_=()=>n(2064240,{metalness:.2,roughness:.35}),x=(D,N=1.6)=>t("bg"+D+N,()=>e(D,N)),c={hunter:[6,.72,.42,.13,.55,0],guardian:[5,.5,.2,.3,.3,1],mechcat:[5,.7,.3,.17,.75,0],cactus:[12,.62,.5,.1,.05,0],erin:[4,.55,.22,.34,.25,1],jack:[7,.62,.3,.14,.7,0],chihaya:[6,.6,.36,.12,.2,0],arashi:[6,.74,.46,.14,.8,0],arin:[5,.6,.55,.15,.65,0]};function M(D,N,I){return l("wild"+D+(I?"B":""),()=>{let[k,W,P,F,$,Z]=c[D]||[7,.6,.34,.15,.5,0],ne=Nh(Uh(D)),oe=[],ue=n(new Ue(I?9049136:N).lerp(new Ue(I?2752528:1862226),.45).getHex(),{metalness:.25,roughness:.28}),Q=x(I?16719685:6160296,1.35);for(let te=0;te<k;te++){let fe=(te+ne()*.35)/k*tr,me=.78+ne()*.4,de=W*me,Ee=$*me;oe.push([s([Yi(.86,fe,1.52),Yi(1.12+de*.35,fe-Ee*.28,1.6+P*me),Yi(1.12+de,fe-Ee,1.62+P*me*.55)],F*(.85+ne()*.3),.02,9,Z?5:7,1),te%3===1?f():ue]);let Xe=fe+Math.PI/k,Y=.98+ne()*.12;oe.push([o(.07+ne()*.045,Math.cos(Xe)*Y,1.66,Math.sin(Xe)*Y,8),Q,1])}let z=[];for(let te=0;te<=40;te++){let fe=te/40*tr;z.push(Yi(.8+.07*Math.sin(fe*k),fe,1.64+.05*Math.cos(fe*k*1.5)))}return oe.push([s(z,.06,.06,60,5),n(3121012,{metalness:.1,roughness:.4})]),oe})}function T(D,N){return l("void"+D+(N?"B":""),()=>{let I=Nh(Uh(D)+77),k=4+Math.floor(I()*3),W=[],P=x(N?16719685:[12999935,16734400,7321343][Uh(D)%3],1.7);for(let F=0;F<k;F++){let $=(F+I()*.4)/k*tr,Z=1.36+I()*.22,ne=.62+I()*.5,oe=1.78+I()*.25,ue=.15+I()*.08,Q=1.15+I()*.3,z=new Ot().makeRotationY(-$).multiply(new Ot().makeTranslation(Z,oe,0)).multiply(new Ot().makeRotationX(Q)),te=(fe,me)=>W.push([fe.applyMatrix4(z),me,me===P?1:0]);te(s([ei(0,ne*.42,0),ei(ue*.55,ne*.02,ue*.3),ei(ue*.3,-ne*.5,ue*.2),ei(-ue*.5,-ne*.95,0)],ue*1.05,.012,14,12),u()),te(o(ue*1.03,0,ne*.42,0),u()),te(s([ei(ue*.5,ne*.36,ue*.5),ei(ue*1.1,-ne*.05,ue*.5),ei(ue*.6,-ne*.5,ue*.3)],ue*.5,.01,10,10),n(9268202,{metalness:.5,roughness:.15})),te(new Vt(.02,.035,ne*.5,8).toNonIndexed().translate(ue*.9,0,0),P),te(o(.05,0,-ne*.62,0,6),P)}return W})}function v(D,N){if(D.fac==="wild"){let I=h(M(D.c,D.color,D.boss),N.cg);I.children[0].onBeforeRender=()=>{let k=Math.sin(performance.now()/420),W=1+.035*k;I.scale.set(W,1,W),I.position.y=.02*k}}if(D.fac==="void"){let I=h(T(D.c,D.boss),N.pg),k=h(d(),N.pic,0,.02,.92),W=Uh(D.c),P=()=>{let $=performance.now()/1e3+W%9;I.rotation.y=-$*.8,I.position.y=.05*Math.sin($*2.1);let Z=Math.floor($*.9),ne=Math.pow(Math.max(0,Math.sin($*1.7)),60);k.rotation.set(-.8+.16*Math.sin(Z*7.3),.5*Math.sin(Z*12.9),0),k.scale.set(.3,.3*(1-.85*ne),.3)};P(),I.children[0].onBeforeRender=P;let F=new He(t("eyerim",()=>new rn(.345,.06,7,20).rotateX(-.8)),n(D.boss?5900834:3877490,{metalness:.6,roughness:.2}));F.position.copy(k.position),N.pic.add(F)}}let S=(D,N,I,k,W)=>{let P=h(d(),D,N,I,k);P.scale.setScalar(W);let F=ei(),$=Math.abs(N*7+k);return P.children.forEach(Z=>{Z.castShadow=Z.receiveShadow=!1}),P.children[0].onBeforeRender=(Z,ne,oe)=>{let ue=performance.now()/1e3+$,Q=Math.floor(ue*.5);F.copy(oe.position),F.x+=6*Math.sin(Q*5.1),F.y-=9,P.lookAt(F),P.scale.y=W*(1-.92*Math.pow(Math.max(0,Math.sin(ue*.8)),90))},P},E=(D,N,I,k,W,P)=>{D.push([s([N,I,k],W,.03,10,6),P%3===2?_():g()]);let F=.13*W/.3+.06,$=N.clone().multiplyScalar(.25).add(I.clone().multiplyScalar(.5)).add(k.clone().multiplyScalar(.25));D.push([o(F+.07,$.x,$.y+W*.85,$.z,8),x(P%2?3014600:16734400,1.4),1])},m=(D,N)=>{let I=new Map;for(let[W,P,F]of D){let $=P.uuid+(F?1:0);I.has($)||I.set($,[P,[]]),I.get($)[1].push(W)}let k=new Ve;for(let[W,P]of I.values()){let F=new He(wt(P),W);F.receiveShadow=!W.isMeshBasicMaterial,k.add(F)}return N.add(k),k},b=(D,N,I,k,W,P)=>{if(D.push([a(P,I,k,W,1.2,.8,1,N()*9),p()]),N()<.55)for(let F=0;F<2;F++)D.push([r(P*.22,P*(.9+N()*.6),(N()-.5)*.8,(N()-.5)*.9,I+(F-.5)*P*.6,k+P*.5,W),x([12999935,16734400,7321343][Math.floor(N()*3)],1.3),1])};function L(D,N,I){let k=I.R,W=Nh(I.seed||5),P=[],F=$=>I.gates.some(Z=>Math.abs((($-Z.a)%tr+tr*1.5)%tr-Math.PI)<Z.half+.14);if(N.k===1){let $=Math.round(9+N.n*13);for(let Z=0;Z<$;Z++){let ne=(Z+W()*.6)/$*tr,oe=Math.sin(ne)>.35;if(F(ne)||I.road&&oe)continue;let ue=oe?I.WH+.25:I.WH*1.5+.3+W()*.7;E(P,Yi(k+2.9,ne+.1,-1.9),Yi(k+1.75,ne,ue),Yi(k+.3,ne-.12-W()*.12,ue*.5),.2+.16*N.n,Z)}m(P,D)}if(N.k===2){for(let $=0;$<10;$++){let Z=.3-$*.415,ne=Math.sin(Z);ne<-.72||F(Z)||I.road&&ne>.35||P.push([s([Yi(k+1.7,Z,-.8),Yi(k+3.5,Z,2),Yi(k+2.9,Z,4.4),Yi(k+1.2,Z,5.8)],.42,.04,14,7),f()])}for(let $=0;$<26;$++){let Z=W()*tr,ne=Math.sin(Z)>.2,oe=15.5+W()*13;I.road&&ne||b(P,W,Math.cos(Z)*oe,ne?-5-W()*3:-5+W()*11,Math.sin(Z)*oe,.5+W()*1.5)}m(P,D),I.gates.some($=>$.goal)?(S(D,-9.5,1.6,-19,2.7),S(D,9.5,.4,-18,1.8)):(S(D,-17,.5,-14,2.4),S(D,17.5,-.5,-13,2)),I.road||S(D,-7.5,-4.6,13,1.5)}}function R(D,N,I){let k=Nh(I.seed||9),W=I.w+.5,P=I.z0-I.z1,F=N.k===2?5.5:11-5*N.n,$=[],Z=0,ne=()=>{$.length&&m($,D),$=[]};for(let oe=5,ue=0;oe<P-4;oe+=F,ue++){let Q=I.z0-oe,z=ue%2?1:-1;if(Math.floor(oe/90)!==Z&&(Z=Math.floor(oe/90),ne()),N.k===1)for(let te of k()<N.n?[-1,1]:[z]){let fe=Q+(k()-.5)*3;E($,ei(te*(W+1.9),-2.6,fe+.8),ei(te*(W+.7),3+k()*.9,fe),ei(te*(W-1.5),1.5,fe-1.6),.26+.16*N.n,ue)}else{if(b($,k,z*(W+1.9+k()*3.4),-2+k()*5,Q,.6+k()*1.4),ue%3===0)for(let te of[-1,1])$.push([s([ei(te*(W+.5),-1.4,Q),ei(te*(W+1.5),1.6,Q),ei(te*(W+1),3.7,Q-.3),ei(te*(W-.9),5,Q-.7)],.36,.04,12,6),f()]);ue%9===5&&S(D,z*(W+1.9),2.6,Q-2.7,1.5)}}ne()}return{dressTop:v,arena:L,road:R}}var ci=Math.PI*2,If=(n,e,t)=>Math.max(e,Math.min(t,n)),il=40,hn=26;function m0({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:h,add:d,glowTex:f,colOf:u,once:p,cel:g,CYAN:_,PINK:x}){let c=w=>w/i,M=270,T=470,v=w=>(w-M)/i,S=w=>(w-T)/i,E=w=>{w=w.index?w.toNonIndexed():w;for(let V of Object.keys(w.attributes))["position","normal","uv"].includes(V)||w.deleteAttribute(V);return w.morphAttributes={},w},m=(w,V,K,ae=0,ge=0,y=0)=>new In(c(w),c(V),c(K)).translate(c(ae),c(ge),c(y)),b=(w,V,K,ae=20,ge=0)=>new Vt(c(w),c(V),c(K),ae).translate(0,c(ge+K/2),0),L=(w,V,K=0,ae=36)=>new rn(c(w),c(V),8,ae).rotateX(Math.PI/2).translate(0,c(K),0),R=(w,V,K=.5)=>new $t(c(w),c(V)).rotateX(-Math.PI/2).translate(0,c(K),0),D=(w,V=.5,K=40)=>new Ps(c(w),K).rotateX(-Math.PI/2).translate(0,c(V),0);function N(w,V,K,ae,ge=[0,0,1,0,1,1,0,1]){let y=new vt,A=[w,V,K,w,K,ae],G=[0,1,2,0,2,3];return y.setAttribute("position",new st(A.flat(),3)),y.setAttribute("uv",new st(G.flatMap(U=>[ge[U*2],ge[U*2+1]]),2)),y.computeVertexNormals(),y}function I(w,V,K){let ae=new J(...w),ge=new J(...V),y=ae.distanceTo(ge),A=new Vt(K,K,y,6);return A.applyQuaternion(new Wn().setFromUnitVectors(new J(0,1,0),ge.clone().sub(ae).normalize())),A.translate((ae.x+ge.x)/2,(ae.y+ge.y)/2,(ae.z+ge.z)/2)}let k=w=>(w.wrapS=w.wrapT=ji,w.anisotropy=8,w),W=w=>k(Object.assign(new Pn(w),{colorSpace:vn,needsUpdate:!0})),P=(w,V)=>n(Math.hypot(v(w),S(V))),F=(w,V,K=24)=>Math.max(P(w,V),P(w-K,V),P(w+K,V),P(w,V-K),P(w,V+K)),$=()=>p("hazT",()=>k(h(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let V of[-64,0,64])w.beginPath(),w.moveTo(V,64),w.lineTo(V+32,64),w.lineTo(V+96,0),w.lineTo(V+64,0),w.fill()}))),Z=(w=16777215)=>p("hazM"+w,()=>g(new Jt({map:$(),color:w,metalness:.35,roughness:.42}))),ne=p("ledT",()=>k(h(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),oe=p("chevT2",()=>k(h(64,64,w=>{let V=w.createLinearGradient(0,64,0,0);V.addColorStop(0,"#123a6a"),V.addColorStop(1,"#5a1f6e"),w.fillStyle=V,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),ue=p("windT",()=>k(h(128,256,w=>{w.lineCap="round";for(let V=0;V<9;V++){let K=8+V*14,ae=V*97%256,ge=50+V*31%60;for(let y of[0,256,-256]){let A=w.createLinearGradient(0,ae+y+ge,0,ae+y);A.addColorStop(0,"rgba(210,255,246,0)"),A.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=A,w.lineWidth=4,w.beginPath(),w.moveTo(K,ae+y+ge),w.lineTo(K,ae+y),w.moveTo(K-6,ae+y+9),w.lineTo(K,ae+y),w.lineTo(K+6,ae+y+9),w.stroke()}}}))),Q=p("swirlT",()=>h(256,256,w=>{w.translate(128,128);let V=w.createRadialGradient(0,0,8,0,0,126);V.addColorStop(0,"#fff"),V.addColorStop(.25,"rgba(255,255,255,.55)"),V.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=V,w.beginPath(),w.arc(0,0,126,0,ci),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let K=0;K<5;K++){w.beginPath();for(let ae=0;ae<=30;ae++){let ge=K*ci/5+ae*.12,y=14+ae*3.6;w[ae?"lineTo":"moveTo"](Math.cos(ge)*y,Math.sin(ge)*y)}w.lineWidth=9,w.stroke()}})),z=p("hexT",()=>k(h(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let V=(K,ae)=>{w.beginPath();for(let ge=0;ge<6;ge++)w[ge?"lineTo":"moveTo"](K+Math.cos(ge*ci/6)*37,ae+Math.sin(ge*ci/6)*37);w.closePath(),w.stroke()};for(let[K,ae]of[[0,0],[128,0],[0,111],[128,111],[64,55]])V(K,ae)}))),te=()=>p("flameT",()=>h(96,160,w=>{for(let[V,K,ae]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let ge=w.createLinearGradient(0,160,0,160-K);ge.addColorStop(0,`rgba(${ae},.95)`),ge.addColorStop(.6,`rgba(${ae},.8)`),ge.addColorStop(1,`rgba(${ae},0)`),w.fillStyle=ge,w.beginPath(),w.moveTo(48-V*.6,160),w.bezierCurveTo(48-V*1.3,160-K*.35,48-V*.2,160-K*.55,50,160-K),w.bezierCurveTo(48+V*.5,160-K*.6,48+V*1.25,160-K*.4,48+V*.6,160),w.fill()}})),fe=()=>p("iceT",()=>h(512,384,w=>{let V=w.createLinearGradient(0,0,512,384);V.addColorStop(0,"#2f6f9c"),V.addColorStop(.5,"#4d9cc4"),V.addColorStop(1,"#2a5f8e"),w.fillStyle=V,w.fillRect(0,0,512,384);let K=5,ae=()=>(K=K*16807%2147483647)/2147483647;for(let ge=0;ge<26;ge++){let y=ae()*512,A=ae()*384,G=ae()*6.3;w.fillStyle=`rgba(${ge%2?"200,240,255":"20,60,110"},${.08+ae()*.12})`,w.beginPath();for(let U=0;U<4;U++){let X=G+U*1.5+ae()*.6,Me=30+ae()*80;w.lineTo(y+Math.cos(X)*Me,A+Math.sin(X)*Me)}w.fill()}w.lineCap="round";for(let ge=0;ge<9;ge++){let y=ae()*512,A=ae()*384,G=ae()*6.3;w.beginPath(),w.moveTo(y,A);for(let U=0;U<7;U++)G+=(ae()-.5)*1.1,y+=Math.cos(G)*38,A+=Math.sin(G)*38,w.lineTo(y,A);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),me={},de=(w,V,K=256,ae=64,ge="#0a0d18")=>me[w+V+K]||(me[w+V+K]=h(K,ae,y=>{y.fillStyle=ge,y.beginPath(),y.moveTo(14,2),y.lineTo(K-2,2),y.lineTo(K-14,ae-2),y.lineTo(2,ae-2),y.closePath(),y.fill(),y.lineWidth=5,y.strokeStyle=V,y.stroke();let A=ae*.72;do y.font=`italic 900 ${A}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,A-=2;while(y.measureText(w).width>K-44&&A>10);y.textAlign="center",y.textBaseline="middle",y.fillStyle=V,y.fillText(w,K/2,ae/2+3)})),Ee=(w,V,K,ae)=>new dt({map:de(w,V,K,ae),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new Ue(1.15,1.15,1.15)}),Xe=(w,V=.5)=>d(null,w,V),Y=s,q=(w,V,K,ae=0)=>{let ge=new He(w,V);return ge.castShadow=!!(ae&1),ge.receiveShadow=!!(ae&2),K.add(ge),ge},he=[],j=null,B={},H=new Map,ie=0,ee=[],le=null,pe=null,Te=null,ze=null,ot=null,ce=null,nn=[];function It(){j&&(t.remove(j),j.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),he.forEach(w=>w.dispose()),he=[],j=null,ee=[],le=null,pe=null)}function sn(w){It(),Te=w,M=w.CX,T=w.CY,B=w.img,j=new Ve,t.add(j);let V=w.HW,K=M-V,ae=M+V,ge=w.y0,y=w.len-w.fun,A=w.top,G=ge-y,U=se=>ge-se,X=new Ue(w.floorCol).lerp(new Ue(16777215),.62).multiplyScalar(1.25),Me=(se,be,Se=.5)=>{let Ke=W(se);return he.push(Ke),g(new Jt({map:Ke,color:be,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:be,emissiveMap:Ke,emissiveIntensity:Se,side:Wt}))},Le={road:e(Me(B.floor,X),c(V*2)/8,c(V),.6,1),deck:e(Me(B.floor,X.clone().lerp(new Ue(9425151),.6).multiplyScalar(1.45),.8),c(V*2)/8,c(V),.6,1.5),side:Me(B.side,new Ue(11187408),.12),ramp:Me(B.top,new Ue(14212848),.12),wall:Y(4148592,{metalness:.6,roughness:.36}),dark:Y(1514540,{metalness:.7,roughness:.5}),steel:Y(6977164,{metalness:.8,roughness:.3}),yel:Y(16576010,{roughness:.4}),haz:Z(),nc:a(_,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new dt({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new dt({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new dt({color:197642})},_e={},Pe=900,De=(se,be,Se,Ke=!1)=>{let nt=Math.floor(Se/Pe),ut=_e[nt]||(_e[nt]={m:{},ink:[]});be=E(be),(ut.m[se]||(ut.m[se]=[])).push(be),Ke&&ut.ink.push(be)},rt=(se,be,Se,Ke)=>{let nt=V*2;return[(se-K)/nt,-Ke/nt,(be-K)/nt,-Ke/nt,(be-K)/nt,-Se/nt,(se-K)/nt,-Se/nt]},St=(se,be,Se,Ke,nt,ut=0)=>{for(let mt=Ke;mt<nt-.01;){let Mt=Math.min(nt,(Math.floor(mt/Pe)+1)*Pe);De(se,N([v(be),c(ut),S(Mt)],[v(Se),c(ut),S(Mt)],[v(Se),c(ut),S(mt)],[v(be),c(ut),S(mt)],rt(be,Se,mt,Mt)),(mt+Mt)/2),mt=Mt+1e-6}},Qe=[[G,ge]],Et=(se,be)=>{Qe=Qe.flatMap(([Se,Ke])=>be<=Se||se>=Ke?[[Se,Ke]]:[[Se,se],[be,Ke]].filter(nt=>nt[1]-nt[0]>.5))};for(let se of w.chasms)Et(U(se.y+se.l),U(se.y));let Ht={};for(let se of w.cells){let be=se.grp,Se=Ht[be]||(Ht[be]=[1e9,-1e9,1e9,-1e9]);Se[0]=Math.min(Se[0],se.x-se.sw/2),Se[1]=Math.max(Se[1],se.x+se.sw/2),Se[2]=Math.min(Se[2],se.y-se.sl/2),Se[3]=Math.max(Se[3],se.y+se.sl/2)}for(let se in Ht)Et(Ht[se][2],Ht[se][3]);for(let[se,be]of Qe){St("road",K,ae,se,be);for(let[Se,Ke]of[[be,1],[se,-1]])Se>G+1&&Se<ge-1&&(De("side",N([v(K),c(-34),S(Se)],[v(ae),c(-34),S(Se)],[v(ae),0,S(Se)],[v(K),0,S(Se)],[0,0,5,0,5,1,0,1]),Se),De("haz",m(V*2,5,9,0,1,0).translate(0,0,S(Se-Ke*5)),Se,!1),De("nr",m(V*2,3,3,0,-5,0).translate(0,0,S(Se+Ke*2)),Se))}for(let se in Ht){let be=Ht[se];St("road",K,be[0],be[2],be[3]),St("road",be[1],ae,be[2],be[3])}{let se=N([v(K),0,S(G)],[v(ae),0,S(G)],[v(M+w.gw),0,S(A)],[v(M-w.gw),0,S(A)],[0,0,1,0,.66,.7,.34,.7]);De("road",se,G)}for(let[se,be]of Qe){for(let Se of[-1,1])for(let Ke=se;Ke<be;Ke+=Pe){let nt=Math.min(be,Ke+Pe);for(let ut=Ke+30;ut<nt;ut+=60)De(Se<0?"nc":"np",new Vt(c(2.5),c(6),c(4),4).rotateY(Math.PI/4).scale(1,1,2.1).translate(v(M+Se*(V-20)),c(2),S(ut)),ut);De("white",R(4,nt-Ke,.9).translate(v(M+Se*(V-56)),0,S((Ke+nt)/2)),(Ke+nt)/2)}for(let Se=Math.ceil(se/60)*60;Se+28<be;Se+=60)De("ny",R(5,26,.9).translate(0,0,S(Se+14)),Se);for(let Se=Math.ceil(se/240)*240;Se<be;Se+=240)De("seam",R(V*2,3,.7).translate(0,0,S(Se)),Se)}for(let se=0;se<10;se++)for(let be=0;be<2;be++)De((se+be)%2?"black":"white",R(V/5,11,1.1).translate(v(K+(se+.5)*V/5),0,S(U(150)+5+be*11)),U(150));if(w.noBoss)for(let se=-4;se<4;se++)for(let be=0;be<2;be++)De(se+be&1?"black":"yel",R(w.gw/4,10,1.2).translate(v(M+(se+.5)*w.gw/4),0,S(A+14+be*10)),A);for(let se=G;se<ge+24;se+=Pe){let be=Math.min(ge+24,se+Pe),Se=(se+be)/2;for(let Ke of[-1,1])De("dark",m(26,42,be-se,0,-22,0).translate(v(M+Ke*(V+12)),0,S(Se)),Se)}for(let se=60;se<y;se+=320)for(let be of[-1,1])De("dark",m(30,340,30,0,-190,0).translate(v(M+be*(V+4)),0,S(U(se))),U(se)),De(be<0?"nc":"np",m(3,300,3,be*17,-190,14).translate(v(M+be*(V+4)),0,S(U(se))),U(se));let Zt=se=>{let be=new Mn;return[[0,0],[0,hn-6],[5,hn],[21,hn],[25,hn-5],[25,-12],[0,-12]].forEach(([Se,Ke],nt)=>be[nt?"lineTo":"moveTo"](c(Se)*se,c(Ke))),be},Ft=[];for(let se of[-1,1]){let be=[[0,y]];for(let ut of w.gaps)ut.side===se&&(be=be.flatMap(([mt,Mt])=>ut.to<=mt||ut.from>=Mt?[[mt,Mt]]:[[mt,ut.from],[ut.to,Mt]].filter(at=>at[1]-at[0]>1)));let Se=Zt(se),Ke=se<0?"nc":"np",nt=v(M+se*V);for(let[ut,mt]of be){let Mt=Math.max(1,Math.round((mt-ut)/118)),at=(mt-ut)/Mt;for(let zt=0;zt<Mt;zt++){let kt=U(ut+(zt+.5)*at);De(zt%6===3?"yel":"wall",new An(Se,{depth:c(at-3),bevelEnabled:!1}).translate(nt,0,S(kt)-c(at-3)/2),kt,!0),De(Ke,m(2.5,2.5,at).translate(nt-se*c(1),c(16),S(kt)),kt);{let Lt=(bt,Bt,Un)=>{let on=new Mn;return bt.forEach(([Xt,ri],Fn)=>on[Fn?"lineTo":"moveTo"](c(Xt)*se,c(ri))),new An(on,{depth:c(Bt),bevelEnabled:!1}).translate(nt,0,S(Un)-c(Bt)/2)},Qt=zt%3===1;De("steel",Lt([[-7,0],[0,8],[0,0]],at*.8,kt),kt),zt%2?De(Qt?"yel":"wall",Lt(Qt?[[18,-12],[18,hn+9],[27,hn+16],[35,hn+2],[44,-12]]:[[20,-12],[20,hn-4],[33,hn-12],[38,-12]],13,kt),kt,!0):De("dark",Lt([[4,hn-1],[7,hn+5],[19,hn+5],[23,hn-2]],at*.42,kt),kt,!0)}De(Ke,m(2,2,at).translate(nt+se*c(24),c(hn-2),S(kt)),kt),Ft.push(E(N([nt-se*c(1.5),c(6),S(kt+at/2)],[nt-se*c(1.5),c(6),S(kt-at/2)],[nt-se*c(1.5),c(9),S(kt-at/2)],[nt-se*c(1.5),c(9),S(kt+at/2)],[0,0,at/90,0,at/90,1,0,1])))}}{let ut=[nt,S(G)],mt=[v(M+se*w.gw),S(A)],Mt=c(hn),at=.8;for(let zt=0;zt<3;zt++){let kt=Fn=>[ut[0]+(mt[0]-ut[0])*Fn,ut[1]+(mt[1]-ut[1])*Fn],Lt=kt(zt/3+.01),Qt=kt((zt+1)/3-.01),bt=Mt+(at-Mt)*zt/3,Bt=Mt+(at-Mt)*(zt+1)/3,Un=se*c(25),on=[[Lt[0],0,Lt[1]],[Qt[0],0,Qt[1]],[Qt[0],Bt,Qt[1]],[Lt[0],bt,Lt[1]]],Xt=on.map(Fn=>[Fn[0]+Un,Fn[1],Fn[2]]),ri=(Fn,cr,ys,Hs)=>se<0?N(Fn,cr,ys,Hs):N(cr,Fn,Hs,ys);De("wall",wt([ri(on[0],on[1],on[2],on[3]),ri(Xt[1],Xt[0],Xt[3],Xt[2]),ri(on[3],on[2],Xt[2],Xt[3]),ri(Xt[0],on[0],on[3],Xt[3]),ri(on[1],Xt[1],Xt[2],on[2])]),G-1,!0),De(Ke,I([Lt[0],bt,Lt[1]],[Qt[0],Bt,Qt[1]],.05),G-1)}}}De("dark",m(V*2+50,hn+14,24,0,(hn-14)/2,0).translate(0,0,S(ge+12)),ge,!0),De("haz",N([v(K),c(4),S(ge)],[v(ae),c(4),S(ge)],[v(ae),c(20),S(ge)],[v(K),c(20),S(ge)],[0,0,14,0,14,1,0,1]),ge);for(let se of w.gaps){let be=M+se.side*V,Se=U((se.from+se.to)/2),Ke=se.to-se.from;De("nr",m(5,4,Ke,0,1,0).translate(v(be),0,S(Se)),Se),De("haz",m(12,3,Ke,0,.6,0).translate(v(be-se.side*8),0,S(Se)),Se);let nt=q(new $t(c(Ke),c(46)).rotateY(Math.PI/2).translate(v(be),c(20),S(Se)),new dt({map:Ge(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Wt,blending:Sn}),j);ee.push(mt=>{nt.material.opacity=.3+.2*Math.sin(mt*5)});let ut=q(R(64,20,1.6).translate(v(be-se.side*50),0,S(U(se.to)-14)),Ee("OUT","#ff2a55",192,60),j)}for(let se of w.signs)q(R(170,40,1.4).translate(0,0,S(U(se.y))),Ee(se.txt,se.col||"#fcee0a",256,60),j);for(let se=500;se<y;se+=500)if(!w.chasms.some(be=>se>be.y-60&&se<be.y+be.l+60)){let be=q(R(150,56,1).translate(0,0,S(U(se)-60)),new dt({map:me["n"+se]||(me["n"+se]=h(192,72,Se=>{Se.font="italic 900 70px Rajdhani, sans-serif",Se.textAlign="center",Se.textBaseline="middle",Se.fillStyle="#fcee0a",Se.fillText(se,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),j)}for(let se of w.chasms)for(let be of se.planks){if(be.tower)continue;let Se=se.l+14,Ke=(Mt,at)=>{let zt=[],kt=Math.round(Se/27);for(let Lt=0;Lt<kt;Lt++)zt.push(m(be.w-8,7,23,0,-4,-Se/2+(Lt+.5)*Se/kt));return zt},nt=U(se.y+se.l/2),ut=new Ve;ut.position.set(v(be.x),0,S(nt)),j.add(ut);let mt=wt(Ke().map(E));q(mt,be.sway?Y(11041605,{metalness:.1,roughness:.7}):Le.steel,ut,3),q(l(mt),o,ut);for(let Mt of[-1,1])q(m(5,9,Se,Mt*(be.w/2-2),-1,0),Le.yel,ut,1);be.sway&&ee.push(Mt=>{ut.position.x=v(be.x+Math.sin((Mt+be.ph)*1.6)*be.sway),ut.rotation.z=Math.cos((Mt+be.ph)*1.6)*.06})}let En=(se,be,Se,Ke,nt)=>{let ut=se.cx-se.w/2,mt=se.cx+se.w/2,Mt=U(se.y),at=U(se.y+se.l),zt=(bt,Bt,Un,on)=>{let Xt=se.w;return[0,-on/Xt,1,-on/Xt,1,-Un/Xt,0,-Un/Xt]},kt=Ke-Se,Lt=se.l;for(let bt=at;bt<Mt-.01;){let Bt=Math.min(Mt,(Math.floor(bt/Pe)+1)*Pe),Un=(bt+Bt)/2;be("deck",N([v(ut),c(Ke),S(Bt)],[v(mt),c(Ke),S(Bt)],[v(mt),c(Ke),S(bt)],[v(ut),c(Ke),S(bt)],zt(ut,mt,bt,Bt)),Un);for(let on of[-1,1]){let Xt=v(on<0?ut:mt),ri=[Xt,c(Se),S(bt)],Fn=[Xt,c(Se),S(Bt)],cr=[Xt,c(Ke),S(Bt)],ys=[Xt,c(Ke),S(bt)],Hs=[0,0,(Bt-bt)/80,0,(Bt-bt)/80,1,0,1];be("side",on<0?N(ri,Fn,cr,ys,Hs):N(Fn,ri,ys,cr,Hs),Un),be("haz",m(6,5,Bt-bt,0,0,0).translate(Xt-on*c(3),c(Ke-1),S(Un)),Un,!0),be(on<0?"nc":"np",m(2.5,2.5,Bt-bt).translate(Xt+on*c(1),c(Ke-9),S(Un)),Un)}bt=Bt+1e-6}for(let[bt,Bt]of[[Mt,1],[at,-1]]){let Un=[v(ut),c(Se),S(bt)],on=[v(mt),c(Se),S(bt)],Xt=[v(mt),c(Ke),S(bt)],ri=[v(ut),c(Ke),S(bt)],Fn=[0,0,se.w/80,0,se.w/80,1,0,1];be("side",Bt>0?N(Un,on,Xt,ri,Fn):N(on,Un,ri,Xt,Fn),bt),(Bt>0?!se.up:!se.down)&&be("haz",m(se.w,5,6).translate(v(se.cx),c(Ke-1),S(bt-Bt*3)),bt,!0)}let Qt=(bt,Bt,Un)=>{be(Un,Un==="ramp"?N([v(ut),c(Se),S(bt)],[v(mt),c(Se),S(bt)],[v(mt),c(Ke),S(Bt)],[v(ut),c(Ke),S(Bt)],[0,0,1,0,1,1,0,1]):N([v(mt),c(Se),S(bt)],[v(ut),c(Se),S(bt)],[v(ut),c(Ke),S(Bt)],[v(mt),c(Ke),S(Bt)],[0,0,1,0,1,1.3,0,1.3]),(bt+Bt)/2);for(let on of[-1,1]){let Xt=v(on<0?ut:mt),ri=N([Xt,c(Se),S(bt)],[Xt,c(Se),S(Bt)],[Xt,c(Ke),S(Bt)],[Xt,c(Ke),S(Bt)],[0,0,1.6,0,1.6,1,1.6,1]);be("side",ri,Bt);let Fn=[Xt,c(Se+6),S(bt)],cr=[Xt,c(Ke+12),S(Bt)];be("yel",I(Fn,cr,c(2.6)),Bt,!0);for(let ys of[0,.5,1]){let Hs=bt+(Bt-bt)*ys,kf=Se+kt*ys;be("steel",I([Xt,c(kf),S(Hs)],[Xt,c(kf+6+6*ys),S(Hs)],c(2)),Bt)}}};se.up&&Qt(Mt+se.up,Mt,"ramp"),se.down&&Qt(at-se.down,at,"deck")};for(let se of w.decks)if(se.lift){let be=new Ve,Se={};j.add(be),En(se,(nt,ut,mt,Mt)=>(Se[nt]||(Se[nt]=[])).push(E(ut)),-14,0);for(let nt in Se)q(wt(Se[nt]),Le[nt],be,3);let Ke=[-1,1].flatMap(nt=>[-1,1].map(ut=>q(b(7,7,100,10,-100),Le.steel,be,1).position.set(v(se.cx+nt*se.w*.36),0,S(U(se.y+se.l/2)+ut*se.l*.38))));q(R(80,26,1).translate(v(se.cx),0,S(U(se.y)-24)),Ee("LIFT","#fcee0a",192,60),be),ee.push((nt,ut)=>{be.position.y=c(ut.lv(se.i)*il)})}else En(se,De,se.b*il,se.h*il),q(R(56,22,1).translate(v(se.cx),c(se.h*il),S(U(se.y)-20)),Ee(`${se.h+1}F`,"#fcee0a",160,60),j);for(let se=700;se<y-250;se+=900){let be=U(se),Se=134,Ke=new Ve,nt={},ut=[],mt=(Mt,at,zt,kt)=>{at=E(at),(nt[Mt]||(nt[Mt]=[])).push(at),kt&&ut.push(at)};j.add(Ke);for(let Mt of[-1,1]){let at=v(M+Mt*(V+12));mt("dark",m(18,Se-hn,18,0,(Se+hn)/2,0).translate(at,0,S(be)),be,!0),mt("steel",m(28,7,26,0,hn+3,0).translate(at,0,S(be)),be,!0),mt(Mt<0?"nc":"np",m(3,Se-hn-14,3,-Mt*10,(Se+hn)/2,0).translate(at,0,S(be)),be)}mt("dark",m(V*2+60,18,20,0,Se+8,0).translate(0,0,S(be)),be,!0),mt("haz",N([v(K-24),c(Se+2),S(be+11)],[v(ae+24),c(Se+2),S(be+11)],[v(ae+24),c(Se+9),S(be+11)],[v(K-24),c(Se+9),S(be+11)],[0,0,20,0,20,.6,0,.6]),be),mt("nc",m(V*2,2.5,2.5,0,Se+14,0).translate(0,0,S(be+11)),be),mt("dark",m(164,38,6,0,Se-25,0).translate(0,0,S(be)),be,!0),q(new $t(c(154),c(32)).translate(0,c(Se-25),S(be+4)),new dt({map:de(`GOAL ${Math.max(0,Math.round((y-se)/10))}M`,"#fcee0a",256,54),color:new Ue(1.3,1.3,1.3)}),Ke);for(let Mt in nt)q(wt(nt[Mt]),Le[Mt],Ke,1);q(l(wt(ut)),o,Ke),ee.push((Mt,at)=>{Ke.visible=at.py>be+30})}for(let se of[-1,1])for(let be=200+(se>0?225:0);be<y-60;be+=450){let Se=U(be);if(w.gaps.some(nt=>nt.side===se&&be>nt.from-20&&be<nt.to+20))continue;let Ke=v(M+se*(V+13));De("steel",b(2.6,4,84,8,hn).translate(Ke,0,S(Se)),Se,!0),De("steel",I([Ke,c(hn+82),S(Se)],[Ke-se*c(40),c(hn+92),S(Se)],c(2.4)),Se),De("dark",m(26,6,12,0,hn+92,0).translate(Ke-se*c(44),0,S(Se)),Se,!0),De("lamp",m(20,3,9,0,hn+88,0).translate(Ke-se*c(44),0,S(Se)),Se),De("poolL",R(120,120,1.2).translate(v(M+se*(V-40)),0,S(Se)),Se)}Le.lamp=a(16771520,2.2),Le.poolL=d(f(),16767392,.16);for(let se in _e){let be=_e[se];for(let Se in be.m)q(wt(be.m[Se]),Le[Se],j,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(Se)?Se==="road"?2:3:0);be.ink.length&&q(l(wt(be.ink)),o,j)}if(Ft.length){let se=q(wt(Ft),new dt({map:ne,blending:Sn,transparent:!0,depthWrite:!1,side:Wt,color:new Ue(1.6,1.6,1.6)}),j)}for(let se of w.lowg)q(new In(c(V*2),c(120),c(se.to-se.from)).translate(0,c(60),S(U((se.from+se.to)/2))),Xe(8015871,.07),j);if(w.cells.length){let se=w.cells.length,be=new In(1,1,1);le=new _r(be,g(new Jt({color:16777215,metalness:.4,roughness:.5})),se),le.receiveShadow=!0,le.frustumCulled=!1,le.userData.y=new Float32Array(se),j.add(le)}if(w.chase&&w.chase.beast)pe=new Ve,j.add(pe),q(R(1400,2600,4).translate(0,0,c(1330)),p("eaten",()=>new dt({color:459791})),pe);else if(w.chase){pe=new Ve,j.add(pe);let se=c(1400),be=c(170);q(new $t(se,be,60,1).translate(0,be/2,0),p("virus",()=>new tn({transparent:!0,side:Wt,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),pe),q(R(1400,2600,3).translate(0,0,c(1300)),Xe(16715840,.5),pe);for(let Se=-1;Se<2;Se+=2)q(new $t(c(150),c(44)).translate(c(Se*100),c(92),.1),Ee("VIRUS","#ffffff",256,64),pe)}w.theme&&Ze.road(j,w.theme,{w:c(V),z0:S(ge),z1:S(G),seed:Math.round(w.len)})}let Ge=()=>p("beam2",()=>h(8,64,w=>{let V=w.createLinearGradient(0,64,0,0);V.addColorStop(0,"rgba(255,255,255,.95)"),V.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=V,w.fillRect(0,0,8,64)})),pn={},et=(w,V)=>pn[w]||(pn[w]=(()=>{let K=V().map(([y,A,G=1])=>({g:E(y),m:A,ink:G})),ae=new Map;K.forEach(y=>ae.set(y.m,(ae.get(y.m)||[]).concat(y.g)));let ge=K.filter(y=>y.ink).map(y=>y.g);return{parts:[...ae].map(([y,A])=>[wt(A),y]),ink:ge.length?l(wt(ge)):null}})()),tt=(w,V)=>{let K=new Ve;for(let[ae,ge]of w.parts)q(ae,ge,K,3);return w.ink&&q(w.ink,o,K),V.add(K),K},O=()=>Y(2304828,{metalness:.75,roughness:.35}),C=()=>r(11451596,.24),xe=()=>Y(16576010,{roughness:.36}),Oe=()=>Y(14688572,{roughness:.34}),ye=(w,V,K)=>{let ae=q(w,V,K);return ae.userData.own=1,ae},We=(w,V=.8)=>w.r?D(w.r,V):R(w.w,w.l,V),Ye=(w,V,K,ae=2)=>ye(w.r?L(w.r,ae,1.5):wt([[w.w,ae*2,0,w.l/2],[w.w,ae*2,0,-w.l/2],[ae*2,w.l,w.w/2,0],[ae*2,w.l,-w.w/2,0]].map(([ge,y,A,G])=>E(m(ge,ae*2,y,A,1,G)))),V,K),Ae=w=>(w=w.clone(),w.userData={cp:1},w),Ie=w=>(w-3)/12*ci,qe={boost(w,V){tt(et(`boost${w.w}${w.l}`,()=>[[m(w.w+10,5,w.l+10,0,1.5,0),O()],[m(5,7,w.l+6,-w.w/2-3,3,0),xe()],[m(5,7,w.l+6,w.w/2+3,3,0),xe()]]),V);let K=Ae(oe);return K.repeat.set(1,w.l/w.w*.9),K.needsUpdate=!0,ye(R(w.w,w.l,4.6),new dt({map:K,color:new Ue(1.7,1.7,1.7)}),V),V.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,(ae,ge)=>{K.offset.y=-ge.time*1.8}},bumper(w,V){let K=w.r,ae=tt(et("bump"+K,()=>[[b(K+3,K+6,6,24),O()],[b(K*.78,K*.86,24,24,5),C()],[b(K,K,9,28,27),Y(16732120,{roughness:.3})],[b(K*.55,K*.95,7,24,36),O()],[new Kt(c(K*.4),16,10).translate(0,c(43),0),xe()]]),V),ge=ye(L(K*.86,2.6,16),a(x,2.4),V);return(y,A)=>{let G=If(1-(A.time-y.hitAt)/.22,0,1);V.scale.set(1+G*.28,1-G*.2,1+G*.28),ge.material.color.set(G?16777215:x).multiplyScalar(2+G*3)}},barrel(w,V){let K=w.r;tt(et("barrel"+K,()=>[[b(K,K,38,22),Oe()],[b(K+1.8,K+1.8,4,22,1),O()],[b(K+1.8,K+1.8,4,22,33),O()],[b(K+.8,K+.8,10,22,14),Z()],[b(K*.3,K*.3,4,12,38),C()]]),V);let ae=ye(new Kt(c(4),10,8).translate(0,c(44),0),a(16752688,2),V);return(ge,y)=>{ae.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(y.time*7+ge.x)>0))}},spikes(w,V){let K=w.r,ae=w.skin==="fire",ge=ye(D(K,1.2),d(f(),ae?12601864:16722517,.7),V);if(ae){ye(L(K,2,1.5),a(16742938,1.6),V);let X=Array.from({length:5},(Me,Le)=>{let _e=Le*ci/4,Pe=Le?K*.5:0,De=new He(p("flG",()=>wt([0,1,2].map(rt=>E(new $t(c(46),c(74)).translate(0,c(37),0).rotateY(rt*Math.PI/3))))),p("flM",()=>new dt({map:te(),transparent:!0,depthWrite:!1,side:Wt,blending:Sn,color:new Ue(.42,.42,.42)})));return V.add(De),De.position.set(c(Math.cos(_e)*Pe),0,c(Math.sin(_e)*Pe)),De});return(Me,Le)=>{let _e=Le.spikesOn(Me);ge.material.opacity=_e?.95:.3,X.forEach((Pe,De)=>{Pe.visible=_e,Pe.scale.set(.85+.2*Math.sin(Le.time*17+De),.75+.4*Math.abs(Math.sin(Le.time*11+De*2)),.85+.2*Math.sin(Le.time*17+De)),Pe.rotation.y=Math.sin(Le.time*5+De)*.5})}}let y=et("spkb"+K,()=>[[b(K,K+4,4,32,-1),O()],[L(K-2,3,3),xe()]]);tt(y,V);let A=tt(et("spk"+K,()=>{let X=[];for(let Me=-K;Me<=K;Me+=19)for(let Le=-K+(Math.round(Me/19)&1?9:0);Le<=K;Le+=19)Math.hypot(Le,Me)<K-9&&X.push([new Ei(c(6.4),c(30),6).translate(c(Le),c(15),c(Me)),r(14673904,.18)]);return X}),V),G=ye(L(K+1,2,4),a(16722517,2),V),U=0;return(X,Me)=>{let Le=Me.spikesOn(X),_e=X.on+X.off,Pe=!Le&&X.on&&((Me.time-(X.t0||0))%_e+_e)%_e>_e-.7;U+=((Le?1:.06)-U)*.35,A.scale.y=Math.max(.03,U),G.material.color.set(Pe&&Math.sin(Me.time*30)>0?16576010:16722517).multiplyScalar(Le?2.6:1.3),ge.material.opacity=Le?.9:.25}},laser(w,V){let K=et("lpost",()=>[[b(9,12,6,8),O()],[b(6.5,6.5,30,8,5),C()],[b(9,7,8,8,33),O()],[b(3,3,5,8,41),Oe()]]),ae=tt(K,V),ge=tt(K,V),y=ye(new Vt(c(2.6),c(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),V),A=ye(new Vt(c(9),c(9),1,10).rotateZ(Math.PI/2),d(null,16722517,.3),V);return y.position.y=A.position.y=c(24),(G,U)=>{let X=U.seg(G,0),Me=c(Math.hypot(X.x2-X.x1,X.y2-X.y1)),Le=U.laserOn(G,U.time),_e=!Le&&U.laserOn(G,U.time+.5);V.rotation.y=-Math.atan2(X.y2-X.y1,X.x2-X.x1),V.position.x=v((X.x1+X.x2)/2),V.position.z=S((X.y1+X.y2)/2),ae.position.x=-Me/2,ge.position.x=Me/2,y.scale.x=A.scale.x=Me;let Pe=Le?1:.16;y.scale.y=y.scale.z=Pe,A.visible=Le,A.scale.y=A.scale.z=1+.15*Math.sin(U.time*40),y.material.color.set(_e&&Math.sin(U.time*40)>0?16576010:16722517).multiplyScalar(Le?4:1.6)}},magnet(w,V){let K=w.power>0,ae=K?16732120:61695,ge=()=>new rn(c(17),c(7),10,20,Math.PI),y=et("mag"+K,()=>[[b(28,32,6,24),O()],[ge().translate(0,c(26),0),Y(K?14688572:2064352,{roughness:.3})],[b(7,7,14,12,12).translate(c(17),0,0),Y(K?14688572:2064352,{roughness:.3})],[b(7,7,14,12,12).translate(c(-17),0,0),Y(K?14688572:2064352,{roughness:.3})],[b(7.6,7.6,7,12,6).translate(c(17),0,0),C()],[b(7.6,7.6,7,12,6).translate(c(-17),0,0),C()]]),A=tt(y,V);ye(D(w.r,1),d(f(),ae,.35),V),ye(L(w.r,1.4,1.5,64),a(ae,1.2),V);let G=[0,1,2].map(()=>ye(new Gi(.93,1,56).rotateX(-Math.PI/2).translate(0,c(2),0),d(null,ae,.6),V));return(U,X)=>{A.rotation.y=X.time*.9,G.forEach((Me,Le)=>{let _e=(((K?-X.time:X.time)*.7+Le/3)%1+1)%1,Pe=Math.max(.02,c(U.r)*_e);Me.scale.set(Pe,1,Pe),Me.material.opacity=.8*Math.sin(_e*Math.PI)})}},mover(w,V){let K=w.len,ae=w.skin==="door"||w.lock;if(w.skin==="popup"){let y=p("ad",()=>h(256,160,A=>{A.fillStyle="#f2f6fb",A.fillRect(0,0,256,160),A.fillStyle="#2b6cff",A.fillRect(0,0,256,40),A.fillStyle="#ff2a55",A.fillRect(214,5,34,30),A.fillStyle="#fff",A.font="900 30px sans-serif",A.textAlign="center",A.fillText("\xD7",231,31),A.fillStyle="#05060a",A.font="900 60px sans-serif",A.fillText("\u5EE3\u544A\uFF01",128,122)}));tt(et("pop"+K,()=>[[m(K,44,8,0,24,0),Y(9413563)]]),V);for(let A of[1,-1]){let G=ye(new $t(c(K-4),c(40)).translate(0,c(24),c(4.6)),new dt({map:y}),V);G.rotation.y=A>0?0:Math.PI}}else if(w.hp!=null){tt(et("fwf"+K,()=>{let U=Math.max(1,Math.round(K/95)),X=[[m(K+8,8,16,0,3,0),O()],[m(K+4,5,10,0,55,0),O()]];for(let Me=0;Me<=U;Me++)X.push([m(9,58,14,-K/2+K*Me/U,52/2+3,0),C()]);return X}),V);let A=Ae(z);A.repeat.set(K/46,1.3),A.needsUpdate=!0;let G=ye(new $t(c(K),c(52)).translate(0,c(52/2+4),0),new dt({map:A,transparent:!0,opacity:.85,side:Wt,depthWrite:!1}),V);V.userData.fw=G}else if(ae)tt(et("door"+K,()=>{let y=Math.max(1,Math.round(K/110)),A=[[m(K+14,9,20,0,58,0),O()],[m(K,8,22,0,2,0),O()]];for(let G=0;G<y;G++){let U=K/y,X=-K/2+U*(G+.5),Me=new In(c(U-5),c(50),c(12)).translate(c(X),c(30),0),Le=Me.attributes.uv;for(let _e=0;_e<Le.count;_e++)Le.setXY(_e,Le.getX(_e)*U/44,Le.getY(_e));A.push([Me,Z()],[m(U*.5,13,15,X,30,0),O()])}for(let G of[-1,1])A.push([m(13,66,22,G*(K/2+3),33,0),C()]);return A}),V);else{let y=w.skin==="sweep",A=y?34:18,G=y?30:17,U=!w.speed&&w.move==="spin";if(tt(et("mv"+K+y+U,()=>{let X=new In(c(K),c(G),c(A)).translate(0,c(G/2+(U?3:8)),0),Me=X.attributes.uv;for(let _e=0;_e<Me.count;_e++)Me.setXY(_e,Me.getX(_e)*K/40,Me.getY(_e));let Le=[[X,y?Z(16728160):Z()]];for(let _e of[-1,1])Le.push([m(13,G+5,A+5,_e*(K/2-5),G/2+(U?3:8),0),C()]);return U?Le.push([m(K+6,7,A+10,0,2,0),O()]):w.move==="spin"&&Le.push([b(y?24:17,y?30:21,G+13,20),O()],[b(y?13:9,y?17:12,7,16,G+13),xe()]),Le}),V),!U){let X=[-1,1].map(Me=>ye(new Kt(c(4.5),10,8).translate(c(Me*(K/2-5)),c(G+13),0),a(16722517,2),V));V.userData.l=X}}let ge=new Ue;return(y,A)=>{let G=A.seg(y,A.time),U=If(1-(A.time-y.hitAt)/.2,0,1);V.position.x=v((G.x1+G.x2)/2),V.position.z=S((G.y1+G.y2)/2),V.rotation.y=-Math.atan2(G.y2-G.y1,G.x2-G.x1),V.position.y+=U*.12,V.userData.l&&V.userData.l.forEach(Me=>Me.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(A.time*9))));let X=V.userData.fw;if(X){let Me=If(y.hp/y.hp0,0,1),Le=y.flash>0;Le&&(y.flash-=1/60),ge.set(Le?16777215:Me>.5?4182271:16726634),X.material.color.copy(ge).multiplyScalar(Le?3:1.5+.25*Math.sin(A.time*5)),X.material.opacity=Me<.5&&Math.sin(A.time*31)>.6?.3:.85,X.material.map.offset.y=A.time*.12}}},ice(w,V){ye(We(w,1.4),p("iceM"+!!w.r,()=>{let ge=fe();return new Jt({map:ge,color:10476799,emissive:7325951,emissiveMap:ge,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),V).receiveShadow=!0,Ye(w,a(11074559,1.3),V,1.6);let K=w.r?w.r*1.5:w.w,ae=w.r?w.r*1.5:w.l;return tt(et(`icec${K}${ae}`,()=>{let ge=[],y=Math.round(K*ae/9e3)+3;for(let A=0;A<y;A++){let G=5+A*7%8,U=(A*.618%1-.5)*K*.96,X=((A*.377+.2)%1-.5)*ae*.96;Math.abs(U)<K*.42&&Math.abs(X)<ae*.42||ge.push([new br(c(G)).scale(.7,1.3,.7).translate(c(U),c(G*.4),c(X)),Y(13169407,{metalness:.1,roughness:.08})])}return ge.push([new br(c(6)).translate(c(-K*.48),c(3),c(-ae*.48)),Y(13169407,{metalness:.1,roughness:.08})]),ge}),V),()=>{}},wind(w,V){let K=Ie(w.dir),ae=Ae(ue),ge=w.r?w.r*2:w.w,y=w.r?w.r*2:w.l,A=ye(We(w,6),new dt({map:ae,transparent:!0,depthWrite:!1,opacity:.9}),V);ae.center.set(.5,.5);let G=Math.abs(Math.cos(K))>.7;ae.repeat.set(G?y/150:ge/150,G?ge/260:y/260),w.r&&ae.repeat.set(1.4,1.1);let U=A.geometry.attributes.uv;for(let _e=0;_e<U.count;_e++){let Pe=U.getX(_e)-.5,De=U.getY(_e)-.5,rt=-K-Math.PI/2;U.setXY(_e,.5+Pe*Math.cos(rt)-De*Math.sin(rt),.5+Pe*Math.sin(rt)+De*Math.cos(rt))}ae.needsUpdate=!0,ye(We(w,1),Xe(8388576,.08),V),Ye(w,a(14221302,.8),V,1);let X=et("fan",()=>[[b(22,26,9,20),O()],[L(20,3,10),C()]]),Me=et("fanb",()=>[0,1,2,3].map(_e=>[m(30,3,9).rotateX(.5).translate(c(0),c(11),0).rotateY(_e*Math.PI/4),xe()])),Le=[-1,1].map(_e=>{let Pe=new Ve;return V.add(Pe),Pe.position.set(-Math.cos(K)*c(G?ge/2-26:0)+(G?0:_e*c(ge/2-34)),0,-Math.sin(K)*c(G?0:y/2-26)+(G?_e*c(y/2-34):0)),tt(X,Pe),tt(Me,Pe)});return(_e,Pe)=>{ae.offset.y=-Pe.time*1.3*_e.power,Le.forEach(De=>{De.rotation.y=Pe.time*14})}},portal(w,V){let K=!!w.dst,ae=K?3520767:16735432,ge=w.r;tt(et("port"+ge+K,()=>[[L(ge+5,6,4),O()],...[0,1,2,3].map(U=>[m(15,14,11,ge+6,7,0).rotateY(U*ci/4+.4),Y(K?2064352:13645978)])]),V);let y=ye(new $t(c(ge*2),c(ge*2)).rotateX(-Math.PI/2).translate(0,c(5),0),new dt({map:Q,color:ae,transparent:!0,depthWrite:!1}),V),A=ye(new Vt(c(ge*1.05),c(ge*.9),c(70),28,1,!0).translate(0,c(38),0),d(Ge(),ae,.5),V),G=ye(L(ge,2.4,9),a(ae,2.4),V);return(U,X)=>{let Me=X.time-U.hitAt<.3;y.rotation.y=X.time*(K?4:-4),y.material.color.set(ae).multiplyScalar(Me?4:1.5),A.material.opacity=.4+.2*Math.sin(X.time*5)+(Me?.5:0),G.position.y=c(4+4*Math.sin(X.time*3))}},rail(w,V){let K=w.x2-w.x,ae=w.y2-w.y,ge=Math.hypot(K,ae);tt(et("rail"+Math.round(ge),()=>{let A=[],G=Math.max(2,Math.round(ge/40));for(let U of[-10,10])A.push([I([0,c(16),c(U)],[c(ge),c(16),c(U)],c(3.8)),xe()]);for(let U=0;U<=G;U++){A.push([m(7,5,34,ge*U/G,10,0),O()]);for(let X of[-13,13])A.push([m(5,10,5,ge*U/G,5,X),C()])}for(let U of[0,ge])A.push([b(18,21,15,20).translate(c(U),0,0),O()]);return A}),V);for(let A of[0,ge])ye(L(11,2.6,16).translate(c(A),0,0),a(_,2.4),V);let y=[0,1,2,3].map(()=>ye(new Kt(c(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),V));return V.rotation.y=-Math.atan2(ae,K),(A,G)=>y.forEach((U,X)=>U.position.set(c(ge)*((G.time*.55+X/4)%1),c(20),c(X%2?10:-10)))},ramp(w,V){let K=w.w,ae=w.l,ge=34,y=c(K/2),A=c(ae/2),G=c(ge);tt(et(`ramp${K}${ae}`,()=>[[wt([N([y,0,A],[y,0,-A],[y,G,-A],[y,G,-A]),N([-y,0,-A],[-y,0,A],[-y,G,-A],[-y,G,-A]),N([y,0,-A],[-y,0,-A],[-y,G,-A],[y,G,-A])]),O()],[I([-y-.1,c(7),A],[-y-.1,G+c(12),-A],c(3)),xe()],[I([y+.1,c(7),A],[y+.1,G+c(12),-A],c(3)),xe()],...[-1,1].flatMap(X=>[0,.5,1].map(Me=>[I([X*(y+.1),G*Me,A-2*A*Me],[X*(y+.1),G*Me+c(7+5*Me),A-2*A*Me],c(2.2)),C()]))]),V),ye(N([-y,.03,A],[y,.03,A],[y,G+.03,-A],[-y,G+.03,-A]),Te&&Te.rampM||ct(),V);let U=ye(I([-y,G,-A],[y,G,-A],c(2.6)),a(x,2.6),V);return(X,Me)=>U.material.color.set(x).multiplyScalar(1.8+Math.sin(Me.time*6))},belt(w,V){let K=Ie(w.dir),ae=Math.abs(Math.cos(K))>.7,ge=ae?w.l:w.w,y=ae?w.w:w.l,A=W(B.belt);A.userData.cp=1,A.repeat.set(1,y/(ge*B.belt.height/B.belt.width)),ye(R(ge-10,y,5),g(new Jt({map:A,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:A,emissiveIntensity:.25})),V).receiveShadow=!0,tt(et(`belt${ge}|${y}`,()=>[[m(9,11,y+6,-ge/2,4,0),O()],[m(9,11,y+6,ge/2,4,0),O()],[new Vt(c(7),c(7),c(ge),12).rotateZ(Math.PI/2).translate(0,c(1),c(y/2)),C()],[new Vt(c(7),c(7),c(ge),12).rotateZ(Math.PI/2).translate(0,c(1),c(-y/2)),C()]]),V);for(let G of[-1,1])ye(m(2.5,2.5,y,G*ge/2,10.5,0),a(16576010,1.5),V);return V.rotation.y=-K-Math.PI/2,(G,U)=>{A.offset.y=-U.time*120*(G.power||1)/(ge*B.belt.height/B.belt.width)}},turn(w,V){let K=w.r;tt(et("turnb"+K,()=>[[b(K+7,K+10,5,48),O()],[L(K+5,3,5,56),xe()]]),V);let ae=new Ve;return V.add(ae),tt(et("turn"+K,()=>[[b(K,K,8,48,1),Y(3819112)],[b(15,19,9,16,8),C()],...[0,1,2,3,4,5].map(ge=>[m(K*.62,4,13,K*.6,10,0).rotateY(ge*ci/6),ge%2?Y(3520767,{roughness:.3}):Y(16735432,{roughness:.3})])]),ae),ye(L(K-3,2,9.5,56),a(_,1.8),ae),(ge,y)=>{ae.rotation.y=-y.time*(ge.speed||.5)*ci}},switch(w,V){let K=w.r;tt(et("swb"+K,()=>[[b(K+7,K+11,6,28),O()],[L(K+4,3,6),C()]]),V);let ae=tt(et("swc"+K,()=>[[b(K-2,K,12,28),xe()],[b(K*.5,K*.62,3,20,12),O()]]),V),ge=ye(L(K+13,2,2,48),a(16576010,2),V);return(y,A)=>{ae.position.y=c(y.on?-4:5),ge.visible=!y.on;let G=1+.14*Math.sin(A.time*6);ge.scale.set(G,1,G)}},oneway(w,V){let K=w.w||380,ae=Ae(oe);ae.repeat.set(Math.round(K/40),1),ae.needsUpdate=!0,ye(R(K,40,1.6),new dt({map:ae,blending:Sn,transparent:!0,depthWrite:!1}),V);let ge=ye(new $t(c(K),c(30)).translate(0,c(15),0),new dt({map:Ge(),color:_,transparent:!0,opacity:.4,side:Wt,depthWrite:!1,blending:Sn}),V);return ye(m(K,4,5,0,2,0),a(_,2.2),V),tt(et("ow"+K,()=>[-1,1].map(y=>[m(12,34,14,y*(K/2-6),17,0),O()])),V),(y,A)=>{ae.offset.y=-A.time*1.2}},chip(w,V){let K=new Ve;V.add(K);let ae=ye(new br(c(17)).scale(1,1.25,.6),w.had?Y(4879492,{transparent:!0,opacity:.5}):g(new Jt({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),K);q(l(ae.geometry),o,K).userData.own=1;let ge=ye(L(24,1.8,0),a(w.had?3828346:_,w.had?.8:2.2),K);return ye(D(30,1),d(f(),_,w.had?.15:.6),V),w.had||ye(new Vt(c(9),c(14),c(110),16,1,!0).translate(0,c(56),0),d(Ge(),_,.35),V),(y,A)=>{K.position.y=c(30+Math.sin(A.time*4+(y.idx||0))*5),K.rotation.y=A.time*2,ge.rotation.x=Math.sin(A.time*2)*.5}},pit(w,V){return ye(D(w.r,1.2),new dt({color:131848}),V),ye(L(w.r,4,1.5),a(16722517,1.8),V),tt(et("pit"+w.r,()=>[[L(w.r+8,5,2),Z()]]),V),()=>{}},tube(w,V){let ae=Array.from({length:41},(Ht,Zt)=>{let Ft=Te.tubePt(w,Zt/40);return new J(c(Ft.x-w.x),c(Ft.z),c(Ft.y-w.y))}),ge=new J(0,c(4),0),y=new J(c(w.ex-w.x),c(4),c(w.ey-w.y)),A=new ki([ge,...ae,y]),G=c(26);ye(new Bn(A,90,G,16),p("tubeGl",()=>new Jt({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Wt})),V);let U=[],X=new J,Me=new J,Le=new J(0,0,1),_e=Math.max(6,Math.round(A.getLength()/2.6));for(let Ht=0;Ht<=_e;Ht++)A.getPointAt(Ht/_e,X),A.getTangentAt(Ht/_e,Me),U.push(E(new rn(G*1.05,c(3.4),6,24).applyQuaternion(new Wn().setFromUnitVectors(Le,Me)).translate(X.x,X.y,X.z)));let Pe=wt(U),De=ye(Pe,C(),V);De.castShadow=!0,ye(l(Pe),o,V);let rt=[0,1,2,3].map(()=>ye(new rn(G*.8,c(3),6,24),a(x,2.6),V)),St=et("tbm"+w.r,()=>[[b(w.r+10,w.r+15,7,32),O()],[L(w.r+6,5,8),Y(16732120,{roughness:.3})]]);tt(St,V);let Qe=new Ve;Qe.position.set(y.x,0,y.z),V.add(Qe),tt(St,Qe);let Et=ye(new $t(c(w.r*2),c(w.r*2)).rotateX(-Math.PI/2).translate(0,c(9),0),new dt({map:Q,color:x,transparent:!0,depthWrite:!1}),V);return(Ht,Zt)=>{let Ft=Zt.tubeOpen(Ht);Et.rotation.y=Zt.time*4,Et.material.color.set(Ft?x:3752014).multiplyScalar(Ft?1.6:1),rt.forEach((En,se)=>{let be=(Zt.time*.5+se/4)%1;A.getPointAt(be,En.position),A.getTangentAt(be,Me),En.quaternion.setFromUnitVectors(Le,Me),En.visible=Ft})}}},ct=()=>p("rampM",()=>{let w=W(B.top);return g(new Jt({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Wt}))});function re(w,V){t.remove(V.G),V.G.traverse(K=>{if(K.userData.own){K.geometry.dispose();let ae=K.material.map;ae&&ae.userData.cp&&ae.dispose()}}),H.delete(w)}function Re(w){ie++;let V=S(w.camy),K=w.tr;K.time=w.time;for(let ae of K.props){if(ae.dead||!qe[ae.type]||ae.type==="tube"&&!Te)continue;let ge=ae.type==="rail"?Math.max(ae.y,ae.y2):ae.type==="tube"?Math.max(ae.y,ae.ey):ae.y,y=ae.type==="rail"?Math.min(ae.y,ae.y2):ae.type==="tube"?Math.min(ae.y,ae.ey):ae.y,A=H.get(ae);if(!(S(ge)>V-78&&S(y)<V+26)){A&&(A.G.visible=!1,A.s=ie);continue}if(!A){if(ae.type==="belt"&&!B.belt||ae.type==="ramp"&&!B.top)continue;let U=new Ve;t.add(U),A={G:U,up:qe[ae.type](ae,U)},H.set(ae,A)}A.s=ie,A.G.visible=!0,A.G.position.set(v(ae.x),ae.deck?c(K.lv(ae.deck.i)*il):F(ae.x,ae.y),S(ae.y)),A.up(ae,K)}for(let[ae,ge]of H)ge.s!==ie&&re(ae,ge)}let Ne=d0({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:h,once:p,cel:g}),ke=new Map,Ze=p0({paint:s,neon:a,once:p,kit:Ne.kit}),Je=0;function xt(w,V,K,ae,ge){Je++;for(let y of w){let A=ke.get(y.id);if(!A){let X=new Ve;A={G:X,sk:y.sk,M:Ne.take(y.sk)},X.add(A.M.root),q(D(34,1.5),p("mobSh",()=>new dt({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),X),q(L(40,2,2,40),p("mobRg",()=>a(16722517,1.6)),X),t.add(X),ke.set(y.id,A)}A.n=Je,A.G.position.set(v(y.x),c(y.z)+P(y.x,y.y),S(y.y)),A.G.scale.setScalar((y.k||1)*.76);let G=Math.hypot(y.vx,y.vy),U=y.sk===2;Ne.step(A.M,V,K,{v:G,flash:y.flash,dir:U&&G>40?Math.atan2(y.vx,y.vy):Math.atan2(ge-y.x,ae-y.y)})}for(let[y,A]of ke)A.n!==Je&&(t.remove(A.G),A.G.remove(A.M.root),A.G.traverse(G=>{G.geometry&&G.geometry.dispose()}),Ne.give(A.sk,A.M),ke.delete(y))}let Fe=[];function Rt(w,V,K){w.forEach((ae,ge)=>{let y=Fe[ge];if(!y){let U=new Ve;y=Fe[ge]={G:U,c:q(new $t(1,1).translate(0,.5,0),new dt({transparent:!0,alphaTest:.35,side:Wt}),U),b:Array.from({length:6},(X,Me)=>q(new $t(1,1).translate(0,.5,0),new dt({transparent:!1,alphaTest:.35,side:Wt,color:Me>4?329226:4016760}),U)),s:q(D(34,1.5),new dt({map:f(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),U),r:q(L(31,2,2,40),a(16722517,1.6),U)},t.add(U)}y.G.visible=!0;let A=p("mobT"+ae.img.src,()=>{let U=new Pn(ae.img);return U.colorSpace=vn,U.needsUpdate=!0,U});y.c.material.map!==A&&(y.c.material.map=A,y.c.material.needsUpdate=!0);let G=c(80)*(ae.k||1);y.c.scale.set(G*ae.face,G*ae.img.height/ae.img.width,1),y.c.position.y=c(4+Math.sin(K*7+ae.x*.05)*3),y.G.position.set(v(ae.x),c(ae.z)+P(ae.x,ae.y),S(ae.y)),y.G.rotation.y=V,y.c.rotation.x=-.5,y.c.material.color.setScalar(ae.flash?2.6:1.35),y.c.rotation.y=Math.sin(K*1.7+ge*2)*.32,y.b.forEach((U,X)=>{U.material.map!==A&&(U.material.map=A,U.material.onBeforeCompile=Le=>{Le.fragmentShader=Le.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},U.material.needsUpdate=!0),U.scale.copy(y.c.scale),U.rotation.copy(y.c.rotation),U.position.copy(y.c.position);let Me=-(X+1)*c(2.1);U.translateZ(Me)})});for(let ae=w.length;ae<Fe.length;ae++)Fe[ae].G.visible=!1}let ft=()=>p("rock",()=>new Mr(c(16),0)),$e=[],Pt=(w,V)=>$e[w]||($e[w]=V()),_n=[],ii=[],mi=null;function ka(w,V){let K=w?w.shots:[];for(let A=0;A<Math.max(K.length,$e.length);A++){let G=Pt(A,()=>{let U=new Ve;return q(ft(),Y(9081244,{metalness:.1,roughness:.8}),U,1),q(p("rockI",()=>l(ft())),o,U),t.add(U),U});G.visible=A<K.length,G.visible&&(G.position.set(v(K[A].x),c(22),S(K[A].y)),G.rotation.set(V*9,V*7,0))}let ae=w?w.rings:[];for(let A=0;A<Math.max(ae.length,_n.length);A++){let G=_n[A]||(_n[A]=q(new Vt(1,1,c(26),64,1,!0).translate(0,c(13),0),d(Ge(),x,.95),t));if(G.visible=A<ae.length,G.visible){G.position.set(v(ae[A].x),0,S(ae[A].y));let U=Math.max(.01,c(ae[A].r));G.scale.set(U,1,U),G.material.color.copy(u(ae[A].col||"#ff4fd8")).multiplyScalar(2)}}let ge=w?w.bolts.filter(A=>A.t<=0):[];for(let A=0;A<Math.max(ge.length,ii.length);A++){let G=ii[A]||(ii[A]=(()=>{let U=new Ve;for(let X=0;X<3;X++){let Me=[0,0,0],Le=[];for(let _e=1;_e<10;_e++){let Pe=[(Math.random()-.5)*1.5,_e*2,(Math.random()-.5)*1.5];Le.push(E(I(Me,Pe,.13-X*.03))),Me=Pe}q(wt(Le),a(X?8380415:16777215,4),U)}return t.add(U),U})());G.visible=A<ge.length&&ge[A].fx>0,G.visible&&(G.position.set(v(ge[A].x),0,S(ge[A].y)),G.rotation.y=Math.floor(V*30)*1.7,G.children.forEach((U,X)=>{U.visible=(Math.floor(V*30)+X)%2===0}))}let y=w&&w.shield;if(y&&!mi){mi=new Ve;let A=new Vt(1,1,c(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,c(27),0);q(A,new dt({map:z,color:16576010,transparent:!0,opacity:.85,side:Wt,depthWrite:!1}),mi),t.add(mi)}if(mi&&(mi.visible=!!y,y)){let A=c(y.r);mi.position.set(v(y.x),0,S(y.y)),mi.scale.set(A,1,A),mi.rotation.y=-y.a;let G=mi.children[0].material;G.opacity=y.off?.2:.85,G.color.set(y.hit?16777215:16576010).multiplyScalar(y.hit?3:1.5)}}let Vh=()=>p("zoneT",()=>h(256,256,w=>{let V=w.createRadialGradient(128,128,20,128,128,127);V.addColorStop(0,"rgba(255,255,255,.10)"),V.addColorStop(.7,"rgba(255,255,255,.22)"),V.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=V,w.beginPath(),w.arc(128,128,127,0,ci),w.fill(),w.globalCompositeOperation="destination-out";for(let K=0;K<256;K+=14)for(let ae=(K/14&1)*7;ae<256;ae+=14)w.beginPath(),w.arc(ae,K,2.6,0,ci),w.fill()})),Ga=()=>p("ringG",()=>new Gi(.962,1,72).rotateX(-Math.PI/2)),Va=()=>p("dashG",()=>wt(Array.from({length:16},(w,V)=>new Gi(.95,1,4,1,V*ci/16,ci/16*.62).rotateX(-Math.PI/2)))),si=w=>new dt({transparent:!0,depthWrite:!1,side:Wt,...w}),Gr={zone(){let w=new Ve,V=new Vt(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:q(new Ps(1,56).rotateX(-Math.PI/2).translate(0,.07,0),si({map:Vh()}),w),d:q(Va(),si({}),w),p:q(Ga(),si({}),w),c:q(V,d(Ge(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new Ve;return w.userData={f:q(new $t(2,2).rotateX(-Math.PI/2).translate(0,.08,0),si({map:z}),w),c:q(new Vt(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),d(Ge(),16777215,.8),w),n:q(wt([[2,0,1],[2,0,-1]].flatMap(([V,,K])=>[new In(V,.06,.05).translate(0,.09,K),new In(.05,.06,V).translate(K,.09,0)])),a(16777215,2),w)},w},dome(){let w=new Ve,V=Ae(z);return V.repeat.set(9,4),V.needsUpdate=!0,w.userData={s:q(new Kt(1,36,14,0,ci,0,Math.PI/2),si({map:V,blending:Sn}),w),r:q(Ga(),si({}),w),t:V},w.userData.r.position.y=.14,w},beam(){let w=new Ve,V=new Vt(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:q(V,a(16777215,3),w),b:q(V,d(null,16777215,.28),w)},w},cloud(){let w=new Ve;for(let V=0;V<12;V++){let K=new As(new ss({map:f(),transparent:!0,depthWrite:!1}));w.add(K)}return w.userData={},w},arm(){let w=new Ve,V=p("armG",()=>new Kt(1,12,9)),K=p("armI",()=>l(V));for(let ae=0;ae<16;ae++){let ge=new Ve;q(V,Y(12079103,{roughness:.25}),ge,1),q(K,o,ge),w.add(ge)}return w},cross(){let w=new Ve;return w.userData={m:q(wt([Va().clone(),...[0,1,2,3].map(V=>new $t(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(V*ci/4))]),si({color:16722517}),w)},w}},Wa={};function ml(w,V,K){for(let ae in Gr){let ge=Wa[ae]||(Wa[ae]=[]),y=w.filter(A=>A.k===ae);for(let A=0;A<Math.max(y.length,ge.length);A++){let G=ge[A],U=y[A];if(!U){G.visible=!1;continue}G||(G=ge[A]=Gr[ae](),t.add(G)),G.visible=!0;let X=G.userData,Me=u(U.col||"#fff"),Le=U.a==null?1:U.a;if(G.position.set(v(U.x),c(U.z||0)+P(U.x,U.y),S(U.y)),ae==="zone"){let _e=Math.max(.01,c(U.r));for(let Pe of[X.f,X.d,X.p,X.c])Pe.material.color.copy(Me);if(X.f.scale.set(_e,1,_e),X.d.scale.set(_e,1,_e),X.d.rotation.y=-V*.7,X.c.scale.set(_e,c(U.h||40),_e),X.f.material.opacity=(U.fill==null?.5:U.fill)*Le*.55,X.f.visible=U.fill!==0,X.c.material.opacity=(U.r<14?.5:.14+.2*(U.pr||0))*Le,X.d.material.color.multiplyScalar(1.7),X.p.visible=U.pr!=null,X.p.visible){let Pe=Math.max(.01,_e*(U.inn?1-U.pr:U.pr));X.p.scale.set(Pe,1,Pe),X.p.material.color.multiplyScalar(2.2)}}else if(ae==="box"){let _e=c(U.r);G.scale.set(_e,1,_e),X.c.scale.y=c(U.on?60:16),X.f.material.color.copy(Me),X.c.material.color.copy(Me),X.n.material.color.copy(Me).multiplyScalar(U.on?2.4:1),X.f.material.opacity=U.on?.5:.18,X.c.material.opacity=U.on?.6+.3*Math.sin(V*18):.3}else if(ae==="dome"){let _e=c(U.r);X.s.scale.set(_e,_e*.92,_e),X.r.scale.set(_e,1,_e),X.s.material.color.copy(Me),X.s.material.opacity=Le*(.32+.12*Math.sin(V*10)),X.r.material.color.copy(Me).multiplyScalar(2),X.t.offset.x=V*.06}else if(ae==="beam"){let _e=c(U.x2-U.x),Pe=c(U.y2-U.y),De=Math.max(.01,Math.hypot(_e,Pe)),rt=c(U.w||3);G.position.y=c((U.z||0)+(U.h||24)),G.rotation.y=-Math.atan2(Pe,_e),X.a.scale.set(De,rt,rt),X.b.scale.set(De,rt*3.2,rt*3.2),X.a.material.color.copy(Me).multiplyScalar(2.6),X.b.material.color.copy(Me),X.a.visible=!U.dash||Math.sin(V*30)>-.3}else if(ae==="cloud"){let _e=c(U.r);G.children.forEach((Pe,De)=>{let rt=De*2.4+V*(.25+De%3*.1),St=_e*(De%4?.72:.3),Qe=.5+De%3*.5+.2*Math.sin(V*2+De);Pe.position.set(Math.cos(rt)*St,Qe,Math.sin(rt)*St),Pe.scale.setScalar(_e*1.15),Pe.material.color.set(De%2?16751334:13127640),Pe.material.opacity=.42*Le})}else if(ae==="arm"){let _e=c(U.x2-U.x),Pe=c(U.y2-U.y),De=Math.hypot(_e,Pe)||1;G.children.forEach((rt,St)=>{let Qe=St/15,Et=Math.sin(V*12-Qe*7)*.5*Math.sin(Qe*Math.PI);rt.position.set(_e*Qe-Pe/De*Et,.8+Math.sin(Qe*Math.PI)*1.7,Pe*Qe+_e/De*Et),rt.scale.setScalar(.42-Qe*.17)})}else{let _e=c(U.r);G.position.y+=.35,G.rotation.y=-V,G.scale.set(_e,1,_e),X.m.material.color.copy(Me).multiplyScalar(2)}}}}let Vr=f0({scene:t,u:c,X:v,Z:S,dipAt:P,cel:g,inkOf:l,inkMat:o,once:p}),gl=new Ot,Xa=new J,Os=new J,Wh=new Wn,xl=new Ue;return{mobs:Ne,dress:Ze,set(w){w?sn(w):It();for(let[V,K]of H)re(V,K)},frame(w){let V=w.tr,K=!!(j&&V&&V.road);j&&(j.visible=K),Re({...w,tr:V||{props:[]}});{let ae=V?V.mobs:[];xt(ae.filter(ge=>Ne.has(ge.sk)),w.time,w.dt||.016,V?V.py:0,V?V.px:0),Rt(ae.filter(ge=>!Ne.has(ge.sk)),w.yaw||0,w.time)}if(ka(V&&V.boss,w.time),ml(V&&V.fx||[],w.time),Vr.draw(V&&V.show||[],V&&V.wx,v(w.camx),S(w.camy)-3,w.dt||.016),!!K){ne.offset.x=-w.time*3.4;for(let ae of ee)ae(w.time,V);if(le){let ae=le.userData.y;Te.cells.forEach((ge,y)=>{ae[y]=ge.st===2?ae[y]-.5*Math.min(1,w.dt*60):0;let A=ge.st===1?Math.sin(w.time*70+y)*.05:0;Xa.set(v(ge.x)+A,c(-7)+Math.max(-26,ae[y]),S(ge.y)),Os.set(c(ge.sw-4),c(14),c(ge.sl-4)),le.setMatrixAt(y,gl.compose(Xa,Wh,Os)),le.setColorAt(y,xl.set(ge.st===1?14696540:5924756))}),le.instanceMatrix.needsUpdate=!0,le.instanceColor&&(le.instanceColor.needsUpdate=!0)}pe&&(pe.visible=!!V.chase,V.chase&&(pe.position.z=S(V.chase.y),V.chase.beast||(p("virus").uniforms.t.value=w.time)))}}}}var Fa=Math.PI*2,sl={bay:[0,0,6.6],rust:[3.9,.5,2.2],grid:[-3.9,.7,1.9],well:[4,1.2,-3],spire:[-4,1.7,-3.2],crown:[0,3,-7.4]},_y=[["bay","rust"],["bay","grid"],["rust","well"],["grid","spire"],["well","crown"],["spire","crown"],["rust","grid"]];function g0({cel:n,neon:e,inkOf:t,inkMat:i,glowTex:s,add:r,cvTex:a}){let o=new oi,l=new gn(30,1,1,400),h={sc:o,cam:l,w:0,h:0},d=7,f=(Q=0,z=1)=>Q+(z-Q)*((d=d*16807%2147483647)/2147483647);o.background=a(16,512,Q=>{let z=Q.createLinearGradient(0,0,0,512);z.addColorStop(0,"#070322"),z.addColorStop(.35,"#1a0c52"),z.addColorStop(.7,"#3a1674"),z.addColorStop(1,"#0e0636"),Q.fillStyle=z,Q.fillRect(0,0,16,512)});let u=new Ai(16771574,3.4);u.position.set(-6,14,9),o.add(u,new Vi(11839743,5913242,2.1));let p=new On(3528959,220,26),g=new On(16735432,220,26);p.position.set(-7,6,5),g.position.set(7,6,-3),o.add(p,g);let _=a(128,256,Q=>{Q.fillStyle="#000",Q.fillRect(0,0,128,256);for(let z=6;z<250;z+=12)for(let te=8;te<120;te+=14){let fe=f();fe<.5||(Q.fillStyle=fe>.93?"#ff7ad0":fe>.84?"#fcee0a":fe>.66?"#7fdfff":"#ffe2b0",Q.globalAlpha=.45+.55*f(),Q.fillRect(te,z,fe>.8?10:7,6))}Q.globalAlpha=1}),x=(Q,z=1.1)=>n(new Jt({color:Q,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:_,emissiveIntensity:z})),c=(Q,z)=>n(new Jt({color:Q,metalness:.3,roughness:.5,...z})),M=Q=>{Q=Q.index?Q.toNonIndexed():Q;for(let z of Object.keys(Q.attributes))["position","normal","uv"].includes(z)||Q.deleteAttribute(z);return Q},T=(Q,z,te,fe,me,de,Ee=0)=>M(new fs(Q,z,te,2,Math.min(Q,z,te)*.12)).rotateY(Ee).translate(fe,me+z/2,de),v=(Q,z,te,fe,me,de,Ee=20)=>M(new Vt(Q,z,te,Ee)).translate(fe,me+te/2,de),S=(Q,z,te,fe,me,de=Fa)=>M(new rn(Q,z,8,48,de)).rotateX(Math.PI/2).translate(te,fe,me),E=(Q,z,te,fe,me=1)=>M(new Kt(Q,18,12)).scale(1,me,1).translate(z,te,fe),m={},b=[],L=[],R=[],D=(Q,z,te,fe=1)=>{if(!z.length)return null;let me=wt(z),de=new He(me,te);return Q.add(de),fe&&Q.add(new He(t(me),i)),de};function N(Q,z,te){let fe=new Ve,me=sl[Q];fe.position.set(...me),o.add(fe),m[Q]={G:fe,col:z,R:te},D(fe,[v(te,te*.93,.34,0,-.34,0,48),v(te*.82,te*.5,.7,0,-1,0,32),v(te*.42,.04,1.5,0,-2.45,0,20)],c(2962790)),D(fe,[v(te*.93,te*.93,.05,0,0,0,48)],c(1712200),0),D(fe,[S(te*1,.045,0,-.08,0),S(te*.8,.03,0,-.72,0)],e(z,2.4),0);let de=new As(new ss({map:s(),color:z,transparent:!0,opacity:.42,depthWrite:!1,blending:Sn}));return de.scale.set(te*4.6,te*2.6,1),de.position.y=-1.2,fe.add(de),fe}function I(Q,z,te,fe,me){let de=[],Ee=[];for(let Xe=0;Xe<te;Xe++){let Y=Xe*2.4+f(-.2,.2),q=z+(Q*.86-z)*Math.sqrt((Xe+.5)/te),he=f(.2,.36),j=f(fe,me)*(1.15-.4*q/Q),B=Math.cos(Y)*q,H=Math.sin(Y)*q,ie=Math.floor(f(0,3))*.35;de.push(T(he,j,he*f(.8,1.2),B,0,H,ie)),j>me*.55&&(de.push(T(he*.62,j*.28,he*.62,B,j,H,ie)),Ee.push(v(.012,.02,j*.3,B,j*1.27,H,6))),Xe%3===0&&Ee.push(T(he*1.06,.035,he*1.06,B,j*.7,H,ie))}return[de,Ee]}{let Q=N("bay",3528959,1.95),[z,te]=I(1.95,1,24,.5,1.7);D(Q,z,x(5927120,1.5)),D(Q,te,e(5230847,2.6),0),D(Q,[v(.72,.8,.22,0,0,0,40)],c(4872860)),D(Q,[v(.6,.6,.04,0,.2,0,40)],e(1869512,.9),0),D(Q,[S(.66,.04,0,.25,0)],e(16743120,2.6),0);let fe=D(Q,[v(.05,.05,.3,0,.35,0,10),M(new Ei(.3,.26,24)).rotateX(Math.PI).translate(0,.42,0),v(.33,.33,.09,0,.54,0,8),E(.13,0,.66,0)],c(16576010));b.push([Q.children[Q.children.length-2],7],[Q.children[Q.children.length-1],7])}{let Q=N("rust",16747066,1.85),[z]=I(1.85,1.05,13,.3,.8);D(Q,z,x(11036234,1.1));let te=[],fe=[];for(let[Xe,Y,q]of[[-.9,-.6,1.9],[-.55,-.95,2.2],[.95,-.7,1.7]])te.push(v(.11,.17,q,Xe,0,Y,16)),fe.push(S(.125,.025,Xe,q,Y),S(.15,.02,Xe,q*.6,Y)),L.push([Xe,q,Y,Q]);D(Q,te,c(10115642)),D(Q,fe,e(16738858,2.8),0);let me=[];for(let Xe=0;Xe<14;Xe++){let Y=Xe*Fa/14;me.push(M(new fs(.24,.2,.22,2,.04)).translate(.86,0,0).rotateZ(Y))}me.push(M(new rn(.72,.13,10,48)));let de=D(Q,me,c(13138490,{metalness:.6})),Ee=Q.children.length-2;for(let Xe of[Q.children[Ee],Q.children[Ee+1]])Xe.position.set(.12,1,.1),Xe.rotation.x=-.25,b.push([Xe,.5,"z"]);D(Q,[T(.3,.9,.3,.12,0,.1)],c(9069136))}{let Q=N("grid",6287498,1.85),[z,te]=I(1.85,1.1,9,.25,.75);D(Q,z,x(4155992,.8)),D(Q,te,e(6287498,2.2),0);let fe=[],me=[];for(let Ee=0;Ee<17;Ee++){let Xe=Ee*2.4+1,Y=Ee<2?.25*Ee:.45+1.15*Math.sqrt(Ee/17),q=Ee<2?1.5-Ee*.4:f(.3,.75),he=Math.cos(Xe)*Y,j=Math.sin(Xe)*Y,B=Ee<2?.62:f(.22,.34);fe.push(v(.04+B*.08,.07+B*.12,q,he,0,j,8)),me.push(E(B,he,q+B*.3,j,.8),E(B*.7,he+B*.6,q,j+B*.3,.8),E(B*.65,he-B*.5,q+B*.1,j-B*.4,.8))}D(Q,fe,c(6965812)),D(Q,me,c(3585130));let de=[];for(let Ee=0;Ee<16;Ee++)de.push(E(.05,f(-1.4,1.4),f(.5,1.7),f(-1.2,1.2)));D(Q,de,e(13238138,2.4),0)}{let Q=N("well",9075711,1.85);D(Q,[v(.86,.86,.06,0,0,0,40)],new dt({color:328463}),0),D(Q,[M(new rn(.95,.12,10,48)).rotateX(Math.PI/2).translate(0,.06,0)],c(4868742));let z=[],te=[];for(let me=0;me<16;me++){let de=me*Fa/16,Ee=.6+.75*Math.abs(Math.sin(me*2.1)),Xe=1.4+.12*(me%2);z.push(T(.3,Ee,.24,0,0,0).rotateY(-de+Math.PI/2).translate(Math.cos(de)*Xe,0,Math.sin(de)*Xe)),te.push(T(.05,Ee*.9,.26,0,.03,0).rotateY(-de+Math.PI/2).translate(Math.cos(de)*Xe,0,Math.sin(de)*Xe))}D(Q,z,c(4868256,{metalness:.5})),D(Q,te,e(9075711,2.4),0);let fe=new He(new Vt(.5,.8,4.4,32,1,!0).translate(0,2.2,0),r(null,6970623,.26));Q.add(fe),R.push(fe);for(let me=0;me<3;me++){let de=new He(S(.72-me*.1,.03,0,0,0),e(12101887,2.4));Q.add(de),L.push([de,me])}}{let Q=N("spire",16743120,1.85),[z,te]=I(1.85,1.15,11,.3,.9);D(Q,z,x(10115784,1.4)),D(Q,te,e(16743120,2.4),0);let fe=[],me=[];for(let de=0;de<17;de++){let Ee=.72*(1-de/19);fe.push(M(new fs(Ee,.15,Ee,2,.03)).rotateY(de*.24).translate(0,.1+de*.165,0)),de%2&&me.push(M(new fs(Ee*1.06,.03,Ee*1.06,1,.01)).rotateY(de*.24).translate(0,.18+de*.165,0))}fe.push(M(new Ei(.07,.6,12)).translate(0,3.15,0)),D(Q,fe,c(10513112)),D(Q,me,e(16751334,2.6),0);for(let de=0;de<2;de++){let Ee=new He(M(new rn(.8-de*.22,.03,8,48)),e(de?8380415:16751334,2.6));Ee.position.y=1.5+de*.75,Q.add(Ee),b.push([Ee,de?-.9:.7,"tilt"])}}{let Q=N("crown",16576010,2.2),[z,te]=I(2.2,1.45,16,.5,1.2);D(Q,z,x(8024256,1.4)),D(Q,te,e(16576010,2.2),0);let fe=[],me=[];for(let de=0;de<3;de++)fe.push(v(1.2-de*.24,1.3-de*.24,.3,0,de*.3,0,40));for(let de=0;de<14;de++){let Ee=de*Fa/14;fe.push(v(.05,.06,.45,Math.cos(Ee)*1.08,.3,Math.sin(Ee)*1.08,10))}fe.push(v(.3,.46,2,0,.9,0,12),v(.44,.3,.22,0,2.9,0,12)),D(Q,fe,c(9076936));for(let de=0;de<8;de++){let Ee=de*Fa/8;me.push(M(new Ei(.1,.62,8)).translate(0,.31,0).rotateZ(-.22).translate(.42,3.1,0).rotateY(Ee))}me.push(S(.46,.07,0,3.12,0)),D(Q,me,c(16762938,{emissive:13142528,emissiveIntensity:.5,metalness:.7})),D(Q,[E(.2,0,3.45,0)],e(16734912,2.8),0),D(Q,[S(1.24,.03,0,.32,0),S(1,.03,0,.62,0)],e(16576010,2.4),0)}let k=[];for(let[Q,z]of _y){let te=new J(...sl[Q]),fe=new J(...sl[z]),me=fe.clone().sub(te),de=new J(me.x,0,me.z).normalize();te.addScaledVector(de,m[Q].R),fe.addScaledVector(de,-m[z].R);let Ee=te.clone().lerp(fe,.5);Ee.y+=.35;let Xe=new vr(te,Ee,fe),Y=M(new Bn(Xe,20,.075,8));Y.scale(1,1,1),o.add(new He(Y,c(3819142)),new He(t(Y),i));for(let q=0;q<4;q++){let he=new He(new Kt(.06,8,6),e(q%2?16743120:5230847,3));o.add(he),k.push([he,Xe,q/4])}}let W=Array.from({length:14},(Q,z)=>{let te=new He(new Kt(.05,6,5).scale(2.4,.7,.8),e(z%3?16771488:16734842,2.6));o.add(te);let fe=Object.values(m)[z%6];return{m:te,z:fe,r:fe.R*f(.75,1.25),y:f(.9,2.2),v:f(.25,.6)*(z%2?1:-1),p:f(0,Fa)}}),P=a(256,160,Q=>{for(let z=0;z<26;z++){let te=128+Math.cos(z*2.4)*84*Math.sqrt(z/26),fe=92+Math.sin(z*2.4)*32*Math.sqrt(z/26)-12*Math.cos((te-128)/60),me=34-z*.5,de=Q.createRadialGradient(te,fe-5,2,te,fe,me);de.addColorStop(0,"rgba(255,255,255,.55)"),de.addColorStop(.55,"rgba(255,255,255,.22)"),de.addColorStop(1,"rgba(255,255,255,0)"),Q.fillStyle=de,Q.fillRect(0,0,256,160)}}),F=Array.from({length:46},(Q,z)=>{let te=new As(new ss({map:P,color:new Ue(["#6a4fd0","#9a5ad8","#e07ac8","#5a6ae0"][z%4]),transparent:!0,opacity:.62,depthWrite:!1})),fe=-26+40*(z/46),me=f(7,12);return te.scale.set(me,me*.55,1),te.position.set(f(-13,13),-3.9+f(-.6,.5),fe),te.renderOrder=-1,o.add(te),{q:te,v:f(.12,.35),x:te.position.x}}),$=Array.from({length:9},()=>{let Q=new As(new ss({map:P,color:16756864,transparent:!0,depthWrite:!1}));return o.add(Q),Q}),Z=new J,ne=new J,oe=new J,ue=Object.keys(sl);return h.step=(Q,z)=>{let te=Q.time;for(let[B,H,ie]of b)ie==="z"?B.rotation.z=te*H:ie==="tilt"?B.rotation.set(Math.PI/2+.35*Math.sin(te*H),.35*Math.cos(te*H),0):B.rotation.y=te*H;let fe=0;for(let B of L)if(B.length===2){let H=(te*.22+B[1]/3)%1;B[0].position.y=.2+H*3.4,B[0].scale.setScalar(1-.35*H),B[0].visible=H<.96}else for(let H=0;H<3;H++){let ie=(te*.3+H/3+fe*.13)%1,ee=$[fe++];B[3].localToWorld(ne.set(B[0]+ie*.4,B[1]+ie*1,B[2])),ee.position.copy(ne),ee.scale.set(.5+ie*1.1,.35+ie*.7,1),ee.material.opacity=.6*(1-ie)}for(let B of R)B.material.opacity=.22+.07*Math.sin(te*2.2);for(let[B,H,ie]of k)H.getPoint((te*.16+ie)%1,B.position);for(let B of W){let H=B.p+te*B.v,ie=B.z.G.position;B.m.position.set(ie.x+Math.cos(H)*B.r,ie.y+B.y,ie.z+Math.sin(H)*B.r),B.m.rotation.y=-H+Math.PI/2}for(let B of F)B.q.position.x=((B.x+te*B.v+14)%28+28)%28-14;ue.forEach((B,H)=>{let ie=m[B].G;ie.position.y=sl[B][1]+.09*Math.sin(te*.9+H*1.3)});let me=Q.zoom*Q.zoom*(3-2*Q.zoom),de=.86,Ee=Q.box,Xe=Ee.w/Ee.h>1.15,Y=13.2,q=14.6,he=46,j=Math.min(Ee.w/Y,Ee.h/q)*(.88+.12*Q.in)*(1+1.5*me);oe.set(0,.6,-.5),Q.sel!=null&&oe.lerp(ne.copy(m[Q.zones[Q.sel].id].G.position).add({x:0,y:.8,z:0}),me),l.position.set(oe.x+Q.px*2.2+z[0]*.5,oe.y+Math.sin(de)*he+Q.py*1.6+z[1]*.4,oe.z+Math.cos(de)*he),l.up.set(0,1,0),l.lookAt(oe),l.fov=2*Math.atan(Q.h/2/(j*he))*180/Math.PI,l.aspect=Q.w/Q.h,l.updateProjectionMatrix();{let B=l.projectionMatrix.elements;B[8]=-(Ee.x+Ee.w/2-Q.w/2)/(Q.w/2),B[9]=(Ee.y+Ee.h/2-Q.h/2)/(Q.h/2),l.projectionMatrixInverse.copy(l.projectionMatrix).invert()}return l.updateMatrixWorld(),Q.zones.map(B=>(Z.copy(m[B.id].G.position),Z.z+=m[B.id].R*1.12,Z.y-=.7,Z.project(l),[(Z.x+1)/2*Q.w,(1-Z.y)/2*Q.h]))},h}var Bs=Math.PI*2,ar=(n,e,t)=>Math.max(e,Math.min(t,n)),T0=(n,e)=>n+Math.random()*(e-n),hl=(n,e,t)=>n+(e-n)*t,an=22.8,pt=10,Nr=6.2,zh=.82,vy=329226,Vn=3520767,ni=16735432,yy=.68,Ur=-8,ms=Nr-1.25,gs=n=>n<ms?-zh+.1*(n/ms)**2:n<Nr?hl(-zh+.1,0,qi.smoothstep(n,ms,Nr)*.55+(n-ms)/(Nr-ms)*.45):0,yt,fn,Zn,pi,Lf,sr,$n=0,Ba=0,xs=270,_s=470,hi=1,Br=!1,rr,ti,al,or,Jn,ol,ll,Oa,x0;var Uf,Ff,Fr,ul,xn,Hh,Ii,Or,My,ps,w0=[],nr=[Vn,ni],kh=[],A0={value:2},Sy={value:.054};function vs(n){return n.onBeforeCompile=e=>{e.uniforms.toon=A0,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float toon;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  vec3 tnI = reflectedLight.directDiffuse / max(material.diffuseColor, vec3(1e-3));
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`).replace("#include <opaque_fragment>",`
  if (toon > .5) { vec3 V = normalize(vViewPosition), N = normal, alb = max(vec3(0.), mix(vec3(dot(diffuseColor.rgb, vec3(.3,.59,.11))), diffuseColor.rgb, 1.25)); float il = dot(tnI, vec3(.34)), nv = clamp(dot(N, V), 0., 1.);
    vec3 hue = tnI / max(max(max(tnI.r, tnI.g), tnI.b), 1e-3); float t = smoothstep(.285, .325, il), t2 = smoothstep(.62, .66, il), sp = 0.;
    #if NUM_DIR_LIGHTS > 0
      sp = smoothstep(.955, .965, dot(N, normalize(directionalLights[0].direction + V))) * t * step(roughness, .9);
    #endif
    vec3 rr = reflect(-V, N); float fl = smoothstep(.0, .04, .10 - abs(rr.y - .58)) * metalness; // one hard flash on metal
    float rim = smoothstep(.74, .80, 1. - nv) * (1. - .75 * t); vec3 rc = mix(vec3(.25,.72,1.), vec3(1.,.36,.78), smoothstep(-.3, .3, N.x));
    vec2 hp = mat2(.7071, .7071, -.7071, .7071) * gl_FragCoord.xy / 5.; float dt = smoothstep(.40, .30, length(fract(hp) - .5));
    if (toon < 1.5) { vec3 c = outgoingLight - totalEmissiveRadiance; outgoingLight = mix(c * vec3(.62,.58,.95), c * 1.05, smoothstep(.18, .30, il)) + totalEmissiveRadiance; }
    else { float hv = step(2.5, toon); vec3 lift = alb + .05, sd = lift * mix(vec3(.46,.34,.80), vec3(.30,.22,.62), hv), li = lift * mix(vec3(1.), .30 + .70 * hue, .8);
      vec3 c = mix(sd, li, t); c = mix(c, min(li * 1.22 + .03, vec3(1.4)), t2 * (1. - hv)); c += sd * dt * (1. - t) * mix(.12, .75, hv); c = mix(c, vec3(1.15), clamp(sp + fl * mix(.45, .0, hv) * t, 0., 1.) * mix(.9, .8, hv)); c += rc * rim * mix(.75, .35, hv); outgoingLight = c + totalEmissiveRadiance; } }
  #include <opaque_fragment>`)},n}function _0(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=h=>h.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=h=>{o&&a(h),h.uniforms.gT=xn.t,h.uniforms.gK=xn.k,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l(ms-.15)}, ${l(ms+.1)}, q) * (1. - smoothstep(${l(Nr-.12)}, ${l(Nr)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l(ms-2.2)}, ${l(ms+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var v0={},kn=(n,e)=>v0[n]||(v0[n]=e()),Gn=(n,e={})=>kn("p"+n+JSON.stringify(e),()=>vs(new Jt(Object.assign({color:n,metalness:.45,roughness:.34},e)))),Bf=(n=12175060,e=.2)=>Gn(n,{metalness:.95,roughness:e}),Mi=(n,e=2.4)=>new dt({color:new Ue(n).multiplyScalar(e)}),lr=kn("ink",()=>{let n=new dt({color:vy,side:Dn});return n.onBeforeCompile=e=>{e.uniforms.iw=Sy,e.vertexShader=`uniform float iw;
`+e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * iw;")},n}),Hr=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=Ih(e,.001),e.computeVertexNormals(),e};function dn(n,e,t,i=!0){let s=new He(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new He(Hr(n),lr)),s}var Dr=(n,e=48)=>new Sr(n.map(t=>new we(t[0],t[1])),e);function Zi(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Rs(i);return s.colorSpace=vn,s}var zr=()=>kn("gt",()=>Zi(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),by=()=>kn("bt",()=>Zi(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Bs;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Di=(n,e,t=1)=>new dt({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Wt,blending:Sn}),Df={},kr=n=>{if(Df[n])return Df[n];let e=new Ue(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,vn):e.set(n)}catch{}return Df[n]=e},y0={};function cl(n,e){return y0[n+e]||(y0[n+e]=(()=>{let t=n==="crown"?bf("crown",e,1.24,1.36,.2,.2):bf("ring",e,1.66,1.12,.2,0);return t.capM=vs(new Jt({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=vs(new Jt({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new dt({vertexColors:!0,color:new Ue(1.2,1.2,1.2)}),t})())}var M0=(n,e,t)=>kn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new Ue(1,.36,.4),i.emissive=new Ue(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function S0(n,e,t){for(let[i,s,r]of[[n.cap,t?M0(t,n.capM,0):n.capM,!0],[n.side,t?M0(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new He(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new He(n.ink,lr))}var Of=(n,e,t,i)=>{let s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),l=s.getZ(r),h=Math.hypot(a,l),d=Math.atan2(l,a),f=Math.cos(d*e+i*(o-.5)),u=1+t*(f>0?f:f*.55)*Math.min(1,Math.max(0,(h-.44)*3));s.setX(r,a*u),s.setZ(r,l*u)}return n.computeVertexNormals(),n},Ey=()=>kn("base",()=>({tip:Dr([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Of(Dr([[.42,.5],[.56,.51],[.74,.56],[.92,.64],[1.06,.74],[1.13,.84],[1.1,.92],[.98,.97],[.4,.98]],84),7,.13,5),core:new rn(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:Of(Dr([[.3,.96],[1.04,.96],[1.07,1.04],[1.02,1.16],[.96,1.26],[.94,1.34],[.86,1.38],[.3,1.39]],84),9,.07,4),collar:Dr([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new Ps(.44,40).rotateX(-Math.PI/2),glass:new Kt(.47,28,10,0,Bs,0,Math.PI/2).scale(1,.42,1),pool:new $t(6.8,6.8).rotateX(-Math.PI/2),blur:new Gi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Kt(2.55,32,20)})),ds={},Fh=0;function fl(n,e=fn){let t=Ey(),i=new Ve,s=new Ve,r=new Ve,a=new Ve,o=new Ve,l=new Ve,h=new Ve;i.add(s),s.add(r,h),r.add(l,o,a);let d=n.side?16722517:61695;dn(t.tip,Bf(14674160,.14),l),dn(t.hull,Gn(2304568,{metalness:.8,roughness:.3}),l),l.add(new He(t.core,Mi(n.glow,2.4))),dn(t.neck,Bf(5858679,.28),l),dn(t.collar,Gn(new Ue(n.color).getHex(),{metalness:.75,roughness:.2}),a),S0(cl("ring",n.w),o);{let R=kn("bl"+n.w,()=>{let N=Cf(n.w);return N.ink=Hr(N.body),N.edgeM=new dt({color:new Ue(N.col).multiplyScalar(1.5),side:Wt}),N}),D=new He(R.body,kn("bladeM",()=>vs(new Jt({vertexColors:!0,metalness:.45,roughness:.28}))));D.castShadow=D.receiveShadow=!0,o.add(D,new He(R.ink,lr),new He(R.edge,R.edgeM))}S0(cl("crown",n.c),a,n.boss&&n.c);let f=new Pn(n.img);f.colorSpace=vn,f.needsUpdate=!0,f.anisotropy=4;let[u,p,g]=n.face;f.repeat.set(2*g/256,2*g/256),f.offset.set((u-g)/256,1-(p+g)/256);let _=new He(t.pic,new dt({map:f,toneMapped:!1}));_.position.y=1.9,h.add(_);let x=new He(t.glass,kn("glass",()=>new Jt({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,h.add(x);let c=kn("plainb"+n.kin+n.color+!!n.boss,()=>{let R=Cf("_"+(n.kin||"iron"),1.2,1.42,2.62,n.boss?"#8a1430":n.color);return R.ink=Hr(R.body),R.edgeM=new dt({color:new Ue(R.col).multiplyScalar(1.5),side:Wt}),R}),M=new Ve;M.visible=!1,M.add(new He(c.body,kn("bladeM")),new He(c.ink,lr),new He(c.edge,c.edgeM)),dn(kn("plainh",()=>Of(Dr([[.3,1.08],[1.26,1.08],[1.38,1.13],[1.42,1.2],[1.36,1.29],[1.2,1.36],[.3,1.38]],96),8,.05,6)),Gn(3819112,{metalness:.6,roughness:.3}),M),r.add(M),Or&&n.fac&&Or.dress.dressTop(n,{cg:a,pg:h,pic:_});let T=new He(t.pool,Di(zr(),d,.42)),v=new He(t.blur,Di(by(),d,.3));i.add(T),v.position.y=1.32,s.add(v);let S=new He(t.shield,new tn({transparent:!0,depthWrite:!1,side:Wt,blending:Sn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));S.position.y=1,S.visible=!1,i.add(S);let E=16,m=new vt;m.setAttribute("position",new en(new Float32Array(E*6),3)),m.setAttribute("color",new en(new Float32Array(E*6),3));let b=[];for(let R=0;R<E-1;R++)b.push(R*2,R*2+1,R*2+2,R*2+1,R*2+3,R*2+2);m.setIndex(b);let L=new He(m,kn("tr",()=>new dt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Wt,blending:Sn})));return L.frustumCulled=!1,e.add(L),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:h,plain:M,pic:_,pool:T,blur:v,shield:S,trail:L,lx:0,lz:0,img:n.img,f}}function Ty(n){let e=ds[n];fn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete ds[n]}function wy(n){Fh++;let e=n.time;for(let t of n.tops){let i=ds[t.key];if(i||(i=ds[t.key]=fl(t)),i.stamp=Fh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-xs)/an,r=(t.y-_s)/an,a=Math.hypot(s,r),o=a>pt?0:gs(a),l=o+t.h,h=t.vx/an,d=t.vy/an;i.root.position.set(s,l,r);let f=ar(t.spin,0,1),u=t.stop?0:.02+(1-f)*.2+t.wob,p=e*(9-4*f)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=hl(i.lx,ar(d*.018,-.3,.3)+Math.sin(p)*u,g),i.lz=hl(i.lz,ar(-h*.018,-.3,.3)+Math.cos(p)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+(t.pitch||0)+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*f;let _=t.h-(t.fz||0);i.pool.position.y=.06-_,i.pool.material.opacity=.42*ar(1-_/5,0,1),i.pool.visible=a<pt+1||!!t.road,i.root.scale.setScalar((t.s||1)*yy);{let S=t.burst||0,E=(m,b,L,R,D,N)=>{if(!S){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(b*S,Math.max(-1.1,L*S-7*S*S),R*S),m.rotation.set(D*S,0,N*S)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),S?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,c=i.trail.geometry.attributes.color,M=t.trail,T=M.length,v=kr(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let S=0;S<16;S++){let E=Math.min(S,T-1),m=M[Math.max(0,E-1)],b=M[Math.min(T-1,E+1)],L=Math.hypot(b.x-m.x,b.y-m.y)||1,R=E/T,D=(3+17*R*R)/an,N=-(b.y-m.y)/L*D,I=(b.x-m.x)/L*D,k=(M[E].x-xs)/an,W=(M[E].y-_s)/an,P=gs(Math.min(pt,Math.hypot(k,W)))+.12+(t.fz||0);x.setXYZ(S*2,k+N,P,W+I),x.setXYZ(S*2+1,k-N,P,W-I);let F=.75*R;c.setXYZ(S*2,v.r*F,v.g*F,v.b*F),c.setXYZ(S*2+1,v.r*F,v.g*F,v.b*F)}x.needsUpdate=c.needsUpdate=!0}}for(let t in ds)ds[t].stamp!==Fh&&(ds[t].root.visible=ds[t].trail.visible=!1,Fh-ds[t].stamp>1200&&Ty(t))}var b0=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},Bh=(n,e,t,i,s,r,a=.05)=>{let o=new Mn,l=Math.max(2,Math.ceil((i-t)/.09));for(let h=0;h<=l;h++){let d=t+(i-t)*h/l;o[h?"lineTo":"moveTo"](Math.cos(d)*e,Math.sin(d)*e)}for(let h=l;h>=0;h--){let d=t+(i-t)*h/l;o.lineTo(Math.cos(d)*n,Math.sin(d)*n)}return new An(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Ay(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new J(Math.cos(l)*n,e,Math.sin(l)*n))}return new Bn(new ki(r),a,s,6)}function Ry(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,h)=>{let d=n[Math.max(0,h-1)],f=n[Math.min(n.length-1,h+1)],u=Math.hypot(f.x-d.x,f.z-d.z)||1,p=-(f.z-d.z)/u*e,g=(f.x-d.x)/u*e;h&&(a+=Math.hypot(l.x-n[h-1].x,l.z-n[h-1].z));let _=gs(Math.hypot(l.x,l.z))+t;i.push(l.x+p,_,l.z+g,l.x-p,_,l.z-g),s.push(a,0,a,1),h&&r.push(h*2-2,h*2,h*2-1,h*2-1,h*2,h*2+1)});let o=new vt;return o.setAttribute("position",new st(i,3)),o.setAttribute("uv",new st(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var dl=(n,e,t,i)=>new An(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new Mn),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),pl=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function Cy(n,e,t,i){let s=(e-n)/2,r=pt/Math.cos(s)+.05,a=(e-n)*.2;return pl(dl([[r,n],[r,e],[pt+.85,e],[pt+1.3,e-a],[pt+1.3,n+a],[pt+.85,n]],t,i,.05),(o,l,h)=>{let d=Math.hypot(o,h),f=Math.max(0,l-i)*.2+d,u=f/d;return[o*u,l-Math.max(0,d-pt-.45)*.42*(l>i+t*.5?1:0),h*u]})}function E0(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=h=>new J(Math.cos(h)*a*o,i,Math.sin(h)*a*o);return new Bn(new Ti(l(e),l(t)),1,r,5)}function Py(n,e,t){let i=e-n,s=pt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,p)=>p-Math.max(0,u-s)*.3-(p<-.1?-.25*Math.max(0,u-s)/t:0),o=pl(dl(r,.42,-.36,.05),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]),l=r.slice(2).map(([u,p])=>new J(Math.cos(p)*(u+.03),a(u,.06)+.03,Math.sin(p)*(u+.03))),h=[],d=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],f=pl(dl(d,.1,.06,.03),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]);for(let u=0;u+1<l.length;u++)h.push(new Bn(new Ti(l[u],l[u+1]),1,.06,5));return{body:o,inlay:f,edge:wt(h)}}function Iy(n,e,t){let i=(e-n)*.22;return pl(dl([[pt+.22,n],[pt+.22,e],[pt+.62,e],[pt+.9,e-i],[pt+.9,n+i],[pt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-pt-.45+0)*.42,a*l]})}function Ly(n,e,t){return pl(dl([[pt+1.24,n],[pt+1.24,e],[pt+1.42,e-.02],[pt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function Dy(n,e){let t=new Mn;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new An(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(pt+1.35),-.1,Math.sin(n)*(pt+1.35))}function Ny(n){let e=new Mn;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new An(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var ir;function Uy(n){let e=ar((n.wallH||24)/24,.45,2.2)*.8;ps=null,nr=n.lit||[Vn,ni],w0.forEach(m=>{m.visible=!n.road}),ol.color.set(nr[0]),ll.color.set(nr[1]),b0(ti),b0(al),rr.map&&rr.map.dispose();let t=new Rs(n.floor);t.colorSpace=vn,t.anisotropy=8,rr.map=rr.emissiveMap=t,rr.needsUpdate=!0;let i=n.gates.slice().sort((m,b)=>m.a-b.a),s=[],r=[],a=i.length?i.map((m,b)=>[m.a+m.half,b+1<i.length?i[b+1].a-i[b+1].half:i[0].a-i[0].half+Bs]):[[0,Bs]],o=[],l=[],h=[],d=[],f=[],u=[],p=[],g=[],_=[],x=[],c=[1,1.28,.92,1.12,1.42,.98,1.2],M=m=>Math.sin(m)>.35,T=m=>Math.sin(m)<-.72,v=0;for(let[m,b]of a){let L=Math.max(1,Math.round((b-m)/.3)),R=(b-m)/L,D=.012;for(let N=0;N<L;N++,v++){let I=m+R*N,k=I+R,W=I+R/2,P=e*(M(W)?.86+.14*(v%2):c[v%7]);(v%5===2?r:s).push(Cy(I+D,k-D,P,.12)),(Math.cos(W)<0?o:l).push(E0(pt-.07,I+.04,k-.04,.12+P*.86,P,.05),E0(pt+1.4,I+.09,k-.09,.12+P*.36,P,.05)),g.push(Iy(I+.045,k-.045,P)),v%2&&_.push(Ly(I+.1,k-.1,P))}ti.add(new He(Bh(pt+.06,pt+1.1,m,b,.4,-.2,0),Gn(1053727,{})));for(let N=m+.02,I=v;N<b-.1;I++){let k=Math.min([.42,.26,.52,.32,.38][I%5],b-.02-N),W=N+k/2;if(!(n.road&&M(W))&&k>.12){let P=T(W)?1.1:[2.9,1.5,3.6,1.9,2.4][I%5]*Math.min(1,k/.3),F=Py(N,N+k-.03,P);(I%2?h:d).push(F.body),(Math.cos(W)<0?f:u).push(F.edge),x.push(F.inlay),!M(W)&&!T(W)&&I%2&&p.push(Dy(W,1.5+e*.7))}N+=k}}let S=n.theme,E=S&&S.k===2?[3418206,13220072,2366536,4010098,9271496,5916569,1183016,6968752]:[4872830,16576010,3819112,5662092,10466002,8886717,2305095,8228790];S&&Or.dress.arena(ti,S,{R:pt,WH:e,road:!!n.road,gates:i,seed:S.s}),dn(wt(s),Gn(E[0],{metalness:.6,roughness:.36}),ti),r.length&&dn(wt(r),Gn(E[1],{roughness:.4}),ti);for(let[m,b,L]of[[o,nr[0],2.4],[l,nr[1],2.4],[f,nr[0],1.7],[u,nr[1],1.7]])m.length&&ti.add(new He(wt(m),Mi(b,L)));for(let[m,b]of[[h,E[2]],[d,E[3]],[p,E[4]],[g,E[5]],[_,E[6]],[x,E[7]]])m.length&&dn(wt(m),Gn(b,{metalness:.55,roughness:.34,flatShading:!0}),ti);for(let m of i){let b=kr(m.col);for(let N of[-1,1]){let I=m.a+N*(m.half+.035),k=m.goal?2.6:1.9,W=Ny(k),P=new Ve;P.position.set(Math.cos(I)*(pt+.62),0,Math.sin(I)*(pt+.62)),P.rotation.y=-I,dn(W,Gn(2831698,{metalness:.6,flatShading:!0}),P);let F=new He(new In(.1,k*.62,.16).rotateZ(-.16).translate(-.36+k*.03,k*.5,0),new dt({color:b.clone().multiplyScalar(2.6)}));P.add(F);let $=F.clone();$.position.set(.98+k*.06,0,0),P.add($),ti.add(P)}if(m.goal){ps=new Ve;let N=3;for(let I=0;I<N;I++){let k=2*m.half/N,W=Bh(pt+.15,pt+.75,m.a-m.half+k*I+.004,m.a-m.half+k*(I+1)-.004,2,0,.05),P=W.attributes.uv,F=W.attributes.position;for(let $=0;$<F.count;$++)P.setXY($,(F.getX($)+F.getY($))*.8,0);dn(W,vs(new Jt({map:kn("hzG",()=>{let $=Zi(64,4,Z=>{Z.fillStyle="#fcee0a",Z.fillRect(0,0,64,4),Z.fillStyle="#0b0b0f",Z.fillRect(0,0,30,4)});return $.wrapS=ji,$}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),ps)}ti.add(ps)}if((m.door||m.goal)&&(ti.add(new He(Bh(pt-.1,pt+1.3,m.a-m.half,m.a+m.half,.04,-.02,0),Gn(2765648))),m.door))continue;let L=new He(Bh(pt,pt+1.5,m.a-m.half,m.a+m.half,.05,-.7,0),new dt({color:b.clone().multiplyScalar(.9)}));ti.add(L);let R=new He(Ay(pt-.02,.05,m.a-m.half,m.a+m.half,.08),new dt({color:b.clone().multiplyScalar(2.6)}));ti.add(R);let D=new He(new $t(m.half*pt*2.6,3.2).translate(0,1.2,0),Di(kn("beam",()=>Zi(8,64,N=>{let I=N.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.9)"),I.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=I,N.fillRect(0,0,8,64)})),b.clone(),.4));D.position.set(Math.cos(m.a)*(pt+.9),-.5,Math.sin(m.a)*(pt+.9)),D.rotation.y=Math.PI/2-m.a,D.userData.beam=1,ti.add(D)}n.rails.length&&!ir&&(ir=Zi(64,64,m=>{m.fillStyle="#0f3d47",m.fillRect(0,0,64,64),m.strokeStyle="#00f0ff",m.lineWidth=9,m.beginPath(),m.moveTo(16,8),m.lineTo(44,32),m.lineTo(16,56),m.stroke()}),ir.wrapS=ji,ir.repeat.x=1);for(let m of n.rails){let b=m.filter((R,D)=>D%4===0||D===m.length-1).map(R=>({x:(R.x-xs)/an,z:(R.y-_s)/an})),L=Ry(b,.5,.1);al.add(new He(L,kn("chev",()=>new Jt({map:ir,emissive:16777215,emissiveMap:ir,emissiveIntensity:.85,roughness:.4,side:Wt}))));for(let R of[-1,1]){let D=b.map((N,I)=>{let k=b[Math.max(0,I-1)],W=b[Math.min(b.length-1,I+1)],P=Math.hypot(W.x-k.x,W.z-k.z)||1,F=N.x-(W.z-k.z)/P*.5*R,$=N.z+(W.x-k.x)/P*.5*R;return new J(F,gs(Math.hypot(F,$))+.17,$)});dn(new Bn(new ki(D),D.length*2,.085,6),Gn(16576010,{roughness:.3}),al)}}n.goalOnly&&(or.visible=!1),or.visible=n.core>0,or.scale.set((n.core||.3)*pt,1,(n.core||.3)*pt)}var Hf=420,Ha,R0=[],C0=[],jb=new J;function Fy(n){let e=0,t=Ha.geometry.attributes.position,i=Ha.geometry.attributes.color;for(let s of n.particles){if(e>=Hf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/an:0,s.z3=.9,s.vz3=T0(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-xs)/an,o=(s.y-_s)/an,l=gs(Math.min(pt,Math.hypot(a,o)))+s.f3,h=Math.min(1,s.t*2.5)*1.9,d=kr(s.color),f=s.streak?.055:.03,u=(s.vx||0)/an,p=(s.vy||0)/an,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*f-g,l+s.z3-s.vz3*f*.6-g,o-p*f),i.setXYZ(e*2,d.r*h,d.g*h,d.b*h),i.setXYZ(e*2+1,d.r*h*.2,d.g*h*.2,d.b*h*.2),e++}Ha.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,R0.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/an,h=(a.x-xs)/an,d=(a.y-_s)/an;s.position.set(h,gs(Math.min(pt,Math.hypot(h,d)))+.3+(n.zAt?n.zAt(a.x,a.y)/an:0),d),s.scale.set(l,1,l),s.material.color.copy(kr(a.col)),s.material.opacity=o*.9}),C0.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-xs)/an,l=(a.y-_s)/an;s.position.set(o,gs(Math.min(pt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/an*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function By(n){yt=new wh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),yt.debug.checkShaderErrors=/^(localhost|127)/.test(location.hostname),yt.toneMapping=Ar,yt.toneMappingExposure=.98,yt.shadowMap.enabled=!0,yt.shadowMap.type=Tr,fn=new oi,Zn=new gn(46,1,1,400),Zn.matrixAutoUpdate=!0,Ii=new Ve,fn.add(Ii),fn.fog=new mo(2888816,60,170);{let s=new oi,r=(o,l,h,d,f,u,p,g)=>{let _=new He(new In(o,l,h),new dt({color:new Ue(p).multiplyScalar(g)}));_.position.set(d,f,u),s.add(_)};s.background=new Ue(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Vn,5),r(1,10,14,14,5,0,ni,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new Pa(yt);fn.environment=a.fromScene(s,.03).texture,fn.environmentIntensity=.55,a.dispose()}{let s=[];for(let h=0;h<=60;h++){let d=h/60*pt;s.push([Math.max(d,1e-4),gs(d)])}let r=Dr(s,96),a=r.attributes.position,o=r.attributes.uv;for(let h=0;h<a.count;h++)o.setXY(h,.5+a.getX(h)/pt*.5,.5-a.getZ(h)/pt*.5);r.computeVertexNormals(),rr=new Jt({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Wt,emissive:16777215,emissiveIntensity:.42}),_0(rr,pt/6,pt,1,.8,1);let l=new He(r,rr);l.receiveShadow=!0,Ii.add(l),Ii.add(My=new He(new rn(Nr+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),Mi(ni,2.2))),Ii.add(new He(new rn(ms,.026,6,96).rotateX(Math.PI/2).translate(0,-zh+.13,0),Mi(Vn,1.5)))}ti=new Ve,al=new Ve,Ii.add(ti,al);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[pt+.35,-.12,0],[pt+1.2,-.62,.35],[pt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,p)=>{let[g,_,x]=a[u],c=(p%14+u%2*.5)*Bs/14,M=g+x*r[(p+u*5)%14];return[Math.cos(c)*M,_-x*.25*r[(p*3+u)%14],Math.sin(c)*M]};for(let u=0;u<4;u++)for(let p=0;p<14;p++){let g=l(u,p),_=l(u,p+1),x=l(u+1,p),c=l(u+1,p+1);u%2?o.push(...g,...c,...x,...g,..._,...c):o.push(...g,..._,...x,..._,...c,...x)}let h=new vt;h.setAttribute("position",new st(o,3)),h.computeVertexNormals(),Ii.add(new He(h,Gn(2765398,{side:Wt,metalness:.5,roughness:.4,flatShading:!0})));let d=[],f=(u,p)=>new J(...l(u,p));for(let u=0;u<14;u+=2)d.push(new Bn(new Ti(f(1,u),f(2,u+1)),1,.04,5));Ii.add(new He(wt(d),Mi(ni,1.5)))}or=new He(new Gi(.955,1,72).rotateX(-Math.PI/2),Mi(16576010,1.6)),or.material.transparent=!0,or.position.y=-zh+.06,Ii.add(or);{Uf=Mi(Vn,1.2),Ff=Mi(ni,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[h,d,f]of s)for(let u=0;u<8;u++){let p=(u+.5)*Bs/8,g=Math.abs(p-Math.PI/2)<.8?1:0,_=Math.cos(p)<0?1:0;if(!(g!==r||_!==a)){let x=.1+.05*((u*3+(h|0))%3),c=d+.5*((u*5+(h|0))%3-1),M=(T,v)=>new J(Math.cos(T)*(h+v),c,Math.sin(T)*(h+v));o.push(new Bn(new Ti(M(p-x,.9),M(p+x*.6,0)),1,f,5),new Bn(new Ti(M(p+x*.6,0),M(p+x,1.1)),1,f,5))}}let l=new He(wt(o),a?Uf:Ff);Ii.add(l),r&&w0.push(l)}}xn={t:{value:0},k:{value:1},c:{value:new we},tint:{value:new Ue(ni)},far:{value:72},hz:{value:0},off:{value:new we}},Fr=new He(new Kt(190,32,20),new tn({side:Dn,fog:!1,depthWrite:!1,uniforms:xn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    float soft(vec2 q, float n){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i + 9.); vec2 o = vec2(h1(i + 1.3), h1(i + 5.1)) * .4 - .2; float d = length(f - o); return step(.8, a) * smoothstep(.15, .02, d) * .055; } // far lights out of focus
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7) + soft(q + 2.1, 7.)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),Fr.renderOrder=-2,fn.add(Fr),ul=new He(new Ps(72,64).rotateX(-Math.PI/2).translate(0,Ur,0),new tn({fog:!1,uniforms:xn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c, off; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = (w.xz + off) / vec2(6., 6.); float r = length(w.xz - c); vec2 f = fwidth(p) * (1.2 + 2.6 * smoothstep(18., 60., r)); float fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),fn.add(ul);{let r=new vt,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new en(a,3)),r.setAttribute("s",new en(o,1)),Hh=new ya(r,new tn({transparent:!0,depthWrite:!1,blending:Sn,uniforms:{...xn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${Ur.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),Hh.frustumCulled=!1,fn.add(Hh)}kh=[0,1].map(s=>{let r=new Ve,a=Zi(512,288,()=>{}),o=new He(new $t(7.6,4.28),new dt({map:a}));return dn(new In(8.2,4.9,.5).translate(0,0,-.32),Gn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),Ii.add(r),a.userData={G0:r},a}),Jn=new Ai(16773856,2.5),Jn.position.set(-7,17,7),Jn.castShadow=!0,Object.assign(Jn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Jn.shadow.bias=-6e-4,Jn.shadow.normalBias=.03,fn.add(Jn,Jn.target),ol=new On(Vn,95,30),ll=new On(ni,95,30),ol.position.set(-11,6,-3),ll.position.set(11,6,-3),x0=new Vi(11122431,3810656,.9),Oa=new On(16769162,0,16),fn.add(ol,ll,x0,Oa);{let s=new vt;s.setAttribute("position",new en(new Float32Array(Hf*6),3)),s.setAttribute("color",new en(new Float32Array(Hf*6),3)),Ha=new _o(s,new va({vertexColors:!0,transparent:!0,blending:Sn,depthWrite:!1})),Ha.frustumCulled=!1,fn.add(Ha)}let e=new Gi(.88,1,56).rotateX(-Math.PI/2);R0=Array.from({length:8},()=>{let s=new He(e,Di(null,16777215));return s.visible=!1,fn.add(s),s});let t=Zi(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Bs,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=T0(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new $t(2,2).rotateX(-Math.PI/2);C0=Array.from({length:24},()=>{let s=new He(i,new dt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,fn.add(s),s}),Or=m0({bowl:gs,gridFloor:_0,scene:fn,U:an,paint:Gn,steel:Bf,neon:Mi,inkMat:lr,inkOf:Hr,cvTex:Zi,add:Di,glowTex:zr,colOf:kr,once:kn,cel:vs,CYAN:Vn,PINK:ni}),pi=null}function Oy(n,e,t){$n=n,Ba=e;let i=Math.min(t,[1,1.5,2][hi]);yt.setPixelRatio(i),yt.setSize(n,e,!1),Zn.aspect=n/e,pi&&(pi.renderTarget1.dispose(),pi.renderTarget2.dispose(),pi.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][hi];Jn.shadow.mapSize.x!==s&&(Jn.shadow.mapSize.set(s,s),Jn.shadow.map&&(Jn.shadow.map.dispose(),Jn.shadow.map=null)),pi=new Ir(yt,new yn(4,4,{type:Cn,samples:[0,2,4][hi]})),pi.addPass(new hs(fn,Zn)),Lf=new Fs(new we(n,e),.3,.35,1.05),pi.addPass(Lf),Li=Li||Ef(),rl=new hs(Li.sc,Li.cam),rl.clear=!1,rl.clearDepth=!0,pi.addPass(rl),pi.addPass(Gh()),sr=new Na({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new we(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),pi.addPass(sr),pi.setPixelRatio(i),pi.setSize(n,e),Lf.setSize(n*i/2,e*i/2),sr.uniforms.asp.value=e/n}var zf=n=>[Math.sin(n*.71)*.5+Math.sin(n*1.37+1.3)*.3+Math.sin(n*2.9+.4)*.09,Math.sin(n*.83+2.1)*.5+Math.sin(n*1.61+.2)*.28+Math.sin(n*3.3)*.08,Math.sin(n*.47+.7)*.6+Math.sin(n*1.1)*.25],za=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function P0(){let n=new Ve,e=[[66,5.5,0,2823284],[58,3.4,1.9,1575500]],t=5,i=()=>(t=t*16807%2147483647)/2147483647;n.userData.rid=e.map(([f,u,p,g],_)=>{let c=[],M=[],T=[];for(let E=0;E<=180;E++){let m=E/180*Bs,b=u*(.35+.65*Math.abs(Math.sin(m*9+p)*.55+Math.sin(m*23+p*3)*.3+Math.sin(m*47+p)*.15));c.push(Math.cos(m)*f,0,Math.sin(m)*f,Math.cos(m)*f,b,Math.sin(m)*f),M.push(0,1),E<180&&T.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2)}let v=new vt;v.setAttribute("position",new st(c,3)),v.setAttribute("e",new st(M,1)),v.setIndex(T);let S=new He(v,new tn({transparent:!0,depthWrite:!1,side:Wt,uniforms:{c:{value:new Ue(g)}},vertexShader:"attribute float e; varying float v; void main(){ v = e; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 c; varying float v; void main(){ gl_FragColor = vec4(mix(vec3(.62,.2,.72), c, smoothstep(0., .5, v)) + vec3(.55,.2,.6) * smoothstep(.7, 1., v) * .35, smoothstep(1., ${_?".86":".7"}, v) * ${_?".95":".8"}); }`}));return S.position.y=Ur,S.renderOrder=-1,n.add(S),S});let s=[],r=[];for(let f=0;f<26;f++){let u=f/26*Bs+i()*.2,p=27+i()*25,g=1.4+i()*4.2,_=.6+i()*.9,x=Math.round(Math.cos(u)*p/6)*6+3,c=Math.round(Math.sin(u)*p/6)*6+3;if(Math.hypot(x,c)<24)continue;let M=new Vt(_*.55,_,g,6).translate(x,Ur+g/2,c),T=new rn(_*.62,.05+p*.0012,4,6).rotateX(Math.PI/2).translate(x,Ur+g,c);s.push(M),r.push(T)}n.add(new He(wt(s.map(f=>f.toNonIndexed())),new dt({color:1707090})),new He(wt(r),Mi(16743128,.95)));let a=16,o=new vt,l=new Float32Array(a*3),h=new Float32Array(a);for(let f=0;f<a;f++)l[f*3]=i(),l[f*3+1]=i(),l[f*3+2]=i(),h[f]=i();o.setAttribute("position",new en(l,3)),o.setAttribute("s",new en(h,1));let d=n.userData.bk=new ya(o,new tn({transparent:!0,depthWrite:!1,depthTest:!1,blending:Sn,uniforms:{t:xn.t,sh:{value:new we},px:{value:60}},vertexShader:"attribute float s; uniform float t, px; uniform vec2 sh; varying float o; varying vec3 c; void main(){ vec2 q = fract(position.xy + vec2(.004, .011) * t * (.5 + s) + sh * (.4 + s)) * 2.4 - 1.2; gl_Position = vec4(q, 0., 1.); gl_PointSize = px * (.45 + .9 * s); float e = max(abs(q.x), abs(q.y)); o = (.028 + .04 * position.z) * smoothstep(.15, .8, e) * (.7 + .3 * sin(t * .7 + s * 40.)); c = mix(vec3(.35,.7,1.), vec3(1.,.4,.8), step(.5, position.z)); }",fragmentShader:"varying float o; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * o * (smoothstep(1., .82, d) + .6 * smoothstep(1., .9, d) * smoothstep(.74, .9, d)), 1.); }"}));return d.frustumCulled=!1,d.renderOrder=9,n.add(d),n}function I0(n,e,t,i,s,r){n.position.set(e+i[0]*s*.5,i[1]*s*.16,t),n.userData.rid.forEach((a,o)=>{a.position.x=-i[0]*s*(.5+.5*o)}),n.userData.bk.material.uniforms.sh.value.set(i[0]*.02*s,i[1]*.02*s),n.userData.bk.material.uniforms.px.value=r}var Oh=null,Nf=["",""],Li=null,rl=null;function Hy(n){n.forEach((e,t)=>{let i=e.name+e.score+(e.tag||"")+e.img.src.length+"|"+(e.live?e.ln:"");if(i===Nf[t])return;if(Nf[t]=i,!e.img.complete||!e.img.naturalWidth){Nf[t]="";return}let s=kh[t].image.getContext("2d"),r=t?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(e.live||e.img,t?226:10,6,276,276);let a=t?16:496;s.textAlign=t?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(e.tag||(t?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(e.tag||(t?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',e.score!==""&&(s.strokeText(e.score,a,220),s.fillStyle="#fcee0a",s.fillText(e.score,a,220)),kh[t].needsUpdate=!0})}function zy(n){if(Br)return;xs=n.CX,_s=n.CY,(n.vw!==$n||n.vh!==Ba)&&Oy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/an,s=n.zs*an*i,r=(n.camx-xs)/an,a=(n.camy-_s)/an,o=n.yaw||0;Zn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Zn.up.set(0,1,0),Zn.lookAt(r,0,a),Zn.fov=2*Math.atan(Ba/2/s)*180/Math.PI,Zn.near=Math.max(i*.25,i-33),Zn.far=i+260,Zn.updateProjectionMatrix();{let u=Zn.projectionMatrix.elements;u[8]=-(n.cx-$n/2)/($n/2),u[9]=(n.cy-Ba/2)/(Ba/2),Zn.projectionMatrixInverse.copy(Zn.projectionMatrix).invert()}wy(n),Fy(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Uf.color.set(Vn).multiplyScalar(u),Ff.color.set(ni).multiplyScalar(u)}let l=n.tr&&n.tr.road,h=l&&a>62;Ii.visible=!h,!h&&!n.noScreens&&Hy(n.board),kh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,g=l?17:12;Fr.position.copy(Zn.position),xn.hz.value=-Math.sin(Math.atan2(Zn.position.y-Ur,72+t*i)),ul.position.set(r,0,a);{Oh||(Oh=P0(),fn.add(Oh));let x=za?[0,0,0]:zf(n.time),c=l?.6:1;I0(Oh,r,a,x,c,$n*.17*Math.min(n.dpr,[1,1.5,2][hi])),xn.off.value.set(x[0]*.55*c,x[1]*.45*c),Fr.rotation.set(x[1]*.004,x[0]*.007,0)}Jn.position.set(u-7,17,p+7),Jn.target.position.set(u,0,p),Jn.target.updateMatrixWorld();let _=Jn.shadow.camera;_.right!==g&&(_.left=_.bottom=-g,_.right=_.top=g,_.updateProjectionMatrix()),xn.c.value.set(r,a),xn.t.value=n.time%1e3,xn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),xn.tint.value.set(nr[1]),Hh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][hi]),ol.position.set(-11,6,p-3),ll.position.set(11,6,p-3)}if(Or.frame(n),ps&&n.gate){let u=n.gate;ps.userData.y=hl(ps.userData.y||0,u.open?-2.3:0,.18),ps.position.y=ps.userData.y,ps.children.forEach((p,g)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(g*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}fn.fog.near=i+8,fn.fog.far=i+120,ir&&(ir.offset.x=-n.time*1.4);let d=.5+.5*Math.sin(n.time*4);for(let u of ti.children)u.userData.beam&&(u.material.opacity=.28+.25*d);or.material.color.copy(kr(n.coreCol)).multiplyScalar(n.coreOn?2.6+d:1.1),n.hit?(Oa.position.set((n.hit.x-xs)/an,2.6,(n.hit.y-_s)/an),Oa.intensity=Math.max(Oa.intensity,75*n.hit.k)):Oa.intensity*=Math.exp(-14*n.dt);let f=sr.uniforms.dim;f.value=hl(f.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&sr.uniforms.foc.value.set(n.focus.x,1-n.focus.y),sr.uniforms.inv.value=n.inv?1:0,sr.uniforms.sh.value=n.rgb*.012,sr.enabled=n.inv||n.rgb>0||f.value>.01;{let u=(n.shout||[]).slice(0,6);rl.enabled=u.length>0,u.length&&Li.draw(u,$n,Ba)}pi.render(n.dt)}function Gh(){let n=new Ph;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function L0(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w",n.plain.visible=e==="c";let t=e==="a"?1.7:1.08;n.root.scale.setScalar(t)}var bn=null;function ky(n,e){if(Br||!n.length)return!1;let t=n.length;if(!bn){let s=new oi;s.environment=fn.environment,s.environmentIntensity=.7;let r=new Ai(16773856,2.4),a=new On(Vn,30,20),o=new On(ni,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new Vi(12635391,4862064,1));let l=new gn(24,1,1,60);bn={sc:s,cam:l,m:new Map,w:0,h:0}}($n!==-3||bn.w!==t*e||bn.h!==e)&&($n=-3,bn.w=t*e,bn.h=e,yt.setPixelRatio(1),yt.setSize(bn.w,bn.h,!1));for(let s of bn.m.values())s.root.visible=!1;yt.setRenderTarget(null),yt.setClearColor(0,0),yt.setScissorTest(!1),yt.setViewport(0,0,bn.w,bn.h),yt.clear(),yt.setScissorTest(!0);let i=yt.autoClear;return yt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=bn.m.get(a);if(!o){if(bn.m.size>9){let[l,h]=bn.m.entries().next().value;bn.sc.remove(h.root,h.trail),h.f.dispose(),h.trail.geometry.dispose(),bn.m.delete(l)}o=fl(s.top,bn.sc),bn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,L0(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,bn.cam.position.set(0,10.6,9.4),bn.cam.lookAt(0,.85,0),yt.setViewport(r*e,0,e,e),yt.setScissor(r*e,0,e,e),yt.clearDepth(),yt.render(bn.sc,bn.cam),o.root.visible=!1}),yt.autoClear=i,yt.setScissorTest(!1),yt.setClearColor(0,1),yt.setViewport(0,0,bn.w,bn.h),!0}function D0(n){let e=Dr([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);dn(e,Gn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Vn],[2.9,-.27,ni],[3.18,-.66,Vn]])n.add(new He(new rn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),Mi(s,2.2)))}var Yt=null;function Gy(n){if(Br)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Yt){let f=new oi;f.environment=fn.environment,f.environmentIntensity=.6,f.background=new Ue(263694),Yt={sc:f,cam:new gn(30,1,.5,60),key:"",w:0,h:0};let u=new Ai(16773856,2.1),p=new On(Vn,38,20),g=new On(ni,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),f.add(u,p,g,new Vi(11122431,3810656,.8)),D0(f);let _=new He(new $t(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Di(zr(),4865279,.5));f.add(_)}let s=n.top,r=s.key+(n.mode||"");if(Yt.key!==r){Yt.t&&(Yt.sc.remove(Yt.t.root,Yt.t.trail),Yt.t.f.dispose(),Yt.t.trail.geometry.dispose());let f=Yt.t=fl(s,Yt.sc);Yt.key=r,f.pool.visible=f.blur.visible=f.trail.visible=f.shield.visible=!1,L0(f,n.mode)}let a=Yt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),$n!==-1&&($n=-1,yt.setPixelRatio(e),yt.setSize(t,i,!1)),Yt.w!==t||Yt.h!==i||Yt.pr!==e){Yt.w=t,Yt.h=i,Yt.pr=e,$n=-1,yt.setPixelRatio(e),yt.setSize(t,i,!1),Yt.comp&&(Yt.comp.renderTarget1.dispose(),Yt.comp.renderTarget2.dispose(),Yt.comp.passes.forEach(u=>u.dispose&&u.dispose())),Yt.comp=new Ir(yt,new yn(4,4,{type:Cn,samples:4})),Yt.comp.addPass(new hs(Yt.sc,Yt.cam));let f=new Fs(new we(t,i),.3,.35,1.05);Yt.comp.addPass(f),Yt.comp.addPass(Gh()),Yt.comp.setPixelRatio(e),Yt.comp.setSize(t,i),f.setSize(t*e/2,i*e/2),Yt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=ar(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,h=l*(t<i?Math.max(1,i/t*.82):1),d=.55;return Yt.cam.position.set(0,d+o*h,Math.sqrt(1-o*o)*h),Yt.cam.lookAt(0,d,0),Yt.cam.updateProjectionMatrix(),Yt.comp.render(.016),!0}function Vy(){let n=new Ve,e=4.5,t=3.1,i=(M,T,v)=>{let S=new Mn;return[[-M+v,-T],[M-v,-T],[M,-T+v],[M,T-v],[M-v,T],[-M+v,T],[-M,T-v],[-M,-T+v]].forEach(([E,m],b)=>S[b?"lineTo":"moveTo"](E,m)),S.closePath(),S},s=(M,T,v,S,E,m)=>new An(i(M/2-m,T/2-m,v),{depth:S-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,E+m,0),r=(M,T,v,S,E,m)=>new In(M,T,v).translate(S,E,m),a=Gn(8884902,{metalness:.35,roughness:.5}),o=Gn(2304828,{metalness:.7,roughness:.4}),l=Gn(9675965,{metalness:.75,roughness:.3}),h=kn("hzC",()=>{let M=Zi(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let v=-1;v<3;v++)T.beginPath(),T.moveTo(v*32,64),T.lineTo(v*32+16,64),T.lineTo(v*32+80,0),T.lineTo(v*32+64,0),T.fill()});return M.wrapS=M.wrapT=ji,vs(new Jt({map:M,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:M,emissiveIntensity:.12}))}),d=new dt({color:Vn}),f=1.95;dn(s(e,t,.42,f,0,.09),a,n),n.add(new He(s(e+.02,t+.02,.42,.13,f-.03,.02),d));for(let M of[-1,1])dn(r(.62,1.35,.1,M*1.62,.95,t/2),h,n),dn(r(.1,1.3,1.5,M*e/2,.95,0),o,n),dn(new rn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(M*(e/2+.1),1.15,0),l,n);dn(r(2.2,.5,.1,0,.42,t/2),o,n),dn(new Vt(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new He(new $t(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,f+.11,0),d);n.add(u);let p=new Ve;p.position.set(0,f+.1,-t/2+.1),n.add(p);let g=new Ve;g.position.z=t/2-.1,p.add(g),dn(s(e,t,.42,.86,0,.2),a,g),dn(r(e-.9,.1,t-1,0,.87,0),o,g);for(let M of[-1,1])dn(r(.5,.1,t-1.1,M*1.72,.94,0),h,g);g.add(new He(wt([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),d));let _=[-.95,0,.95].map(M=>{dn(r(.4,.42,.2,M,f-.35,t/2+.05),l,n);let T=new Ve;T.position.set(M,f-.25,t/2+.2),dn(r(.32,.92,.14,0,.4,0),l,T),dn(new Vt(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),dn(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let v=new He(new $t(1.7,1.7),Di(zr(),Vn,0));return v.position.set(M,f+.05,t/2+.36),n.add(v),{g:T,f:v,k:0}}),x=new He(new Vt(4.6,1.5,9,24,1,!0).translate(0,f+4.5,0),Di(kn("beam",()=>Zi(8,64,M=>{let T=M.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=T,M.fillRect(0,0,8,64)})),Vn,0));n.add(x);let c=new On(Vn,0,14);return c.position.set(0,f+1.2,.3),n.add(c),{C:n,lid:p,cl:_,seam:d,beam:x,lp:c,col:new Ue(Vn),a:0}}var ve=null;function Wy(n){if(Br)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][hi]);if(!ve){let u=new oi;u.environment=fn.environment,u.environmentIntensity=.6,ve={sc:u,cam:new gn(30,1,1,400),key:"",w:0,h:0},ve.sky=new He(Fr.geometry,Fr.material),ve.sky.renderOrder=-2,ve.gr=new He(ul.geometry,ul.material),u.add(ve.sky,ve.gr);let p=new Ai(16773856,2.2),g=new On(Vn,45,22),_=new On(ni,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,g.position.set(-5,2.6,1),_.position.set(5,2.6,1),ve.la=g,ve.lb=_,u.add(p,g,_,new Vi(11122431,3810656,.8)),ve.pod=new Ve,u.add(ve.pod),D0(ve.pod),ve.cr=Vy(),ve.pod.add(ve.cr.C),ve.ring=new He(new rn(1,.03,6,72).rotateX(Math.PI/2),Di(null,16777215,0)),ve.ring.position.y=.06,u.add(ve.ring);let x=new $t(5.7,5.7,24,1),c=x.attributes.position;for(let v=0;v<c.count;v++)c.setZ(v,c.getX(v)**2*.075);ve.hm=new tn({transparent:!0,depthWrite:!1,side:Wt,uniforms:{map:{value:null},t:xn.t,red:{value:0},card:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red, card; varying vec2 u;
      void main(){ if (card > .5) { vec4 k = texture2D(map, u); if (k.a < .01) discard; vec3 c = pow(k.rgb, vec3(2.2)); gl_FragColor = vec4(c * (1. + .5 * smoothstep(.55, 1., max(c.r, max(c.g, c.b)))), k.a); return; } vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),ve.holo=new He(x,ve.hm),ve.holo.position.set(0,3.95,-1.9),u.add(ve.holo);let M=ve.gw=new He(new $t(11,11),Di(zr(),8011007,.5));M.position.set(0,3.9,-2.6),M.renderOrder=-1,u.add(M);let T=new vt;T.setAttribute("position",new st([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new st([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),ve.beam=new He(T,new dt({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Wt,blending:Sn})),u.add(ve.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(ve.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&ve.dk!==p){for(let g of ve.d||[])ve.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();ve.d=[u.a,u.b].map(g=>{let _=fl(g,ve.sc);return _.trail.visible=_.shield.visible=!1,_}),ve.dk=p}ve.d&&ve.d.forEach((g,_)=>{if(g.root.visible=!!u,!u)return;let x=_?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let c=u.t%1.6/1.6,M=E=>1-(1-E)**3,T=c<.55?(1-M(c/.55))*3.1:c<.7?0:M((c-.7)/.3)*1.5,v=_?1:-1,S=c>.53&&c<.8?1-(c-.53)/.27:0;g.root.position.set(v*(2.05+T),.12+(S?Math.sin((1-S)*Math.PI)*.35:0),_?-.25:.25),g.root.rotation.y=-v*u.t*14,g.tilt.rotation.z=-v*.1-v*S*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,_&&(ve.hitK=S)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(ve.cr.C.visible=!!r,s&&ve.key!==s.key){ve.t&&(ve.sc.remove(ve.t.root,ve.t.trail),ve.t.f.dispose(),ve.t.trail.geometry.dispose());let u=ve.t=fl(s,ve.sc);ve.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=ve.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),ve.hm.uniforms.card.value=n.card?1:0,ve.holo.scale.setScalar(n.card?1.16:1),n.card)ve.ct||(ve.ct=new Rs(n.card),ve.ct.generateMipmaps=!1,ve.ct.minFilter=qn),ve.ct.needsUpdate=!0,ve.hm.uniforms.map.value!==ve.ct&&(ve.hm.uniforms.map.value&&ve.hm.uniforms.map.value.dispose(),ve.hm.uniforms.map.value=ve.ct),ve.src=n.card;else if(n.face&&ve.src!==n.face&&n.face.complete&&n.face.naturalWidth){ve.src=n.face,ve.hm.uniforms.map.value&&ve.hm.uniforms.map.value!==ve.ct&&ve.hm.uniforms.map.value.dispose();let u=new Pn(n.face);u.colorSpace=vn,u.anisotropy=4,u.needsUpdate=!0,ve.hm.uniforms.map.value=u}ve.holo.visible=ve.gw.visible=ve.beam.visible=!!n.face&&!!ve.src;{let u=n.red?1:0;ve.hm.uniforms.red.value=u,ve.la.color.set(u?16722517:Vn),ve.lb.color.set(u?16722517:ni),ve.la.intensity=ve.lb.intensity=r?16:45}if($n!==-2&&($n=-2,yt.setPixelRatio(i),yt.setSize(e,t,!1)),ve.w!==e||ve.h!==t||ve.pr!==i||ve.q!==hi){if(ve.q=hi,ve.w=e,ve.h=t,ve.pr=i,$n=-2,yt.setPixelRatio(i),yt.setSize(e,t,!1),ve.comp&&(ve.comp.renderTarget1.dispose(),ve.comp.renderTarget2.dispose(),ve.comp.passes.forEach(p=>p.dispose&&p.dispose())),ve.comp=new Ir(yt,new yn(4,4,{type:Cn,samples:[0,2,4][hi]})),ve.comp.addPass(new hs(ve.sc,ve.cam)),!ve.lg){let p=new oi,g=h0({cel:vs,inkOf:Hr,inkMat:lr,neon:Mi,glowTex:zr,add:Di}),_=new Ai(16774884,2.3),x=new On(10479871,900,90),c=new On(16735432,500,90);p.environment=fn.environment,p.environmentIntensity=.55,_.position.set(-14,26,40),x.position.set(-30,8,16),c.position.set(30,-12,14),p.add(g.root,_,x,c,new Vi(16777215,6961792,.9)),ve.lg={sc:p,L:g,a:x,W:o0({cel:vs,inkOf:Hr,inkMat:lr}),cam:new gn(26,1,1,400)}}ve.lp=new hs(ve.lg.sc,ve.lg.cam),ve.lp.clear=!1,ve.lp.clearDepth=!0,ve.comp.addPass(ve.lp);let u=new Fs(new we(e,t),.3,.35,1.05);ve.comp.addPass(u),Li=Li||Ef(),ve.sp=new hs(Li.sc,Li.cam),ve.sp.clear=!1,ve.sp.clearDepth=!0,ve.comp.addPass(ve.sp),ve.comp.addPass(Gh()),ve.comp.setPixelRatio(i),ve.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),ve.cam.aspect=e/t}let l=17,h=a.ty,d=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),f=ve.cam;H1=za?[0,0,0]:zf(n.time),f.position.set(n.px*2.6+H1[0]*.55,h+l*.22+n.py*1.4+H1[1]*.34,l*.975+H1[2]*.25),f.up.set(H1[2]*.006,1,0),f.lookAt(H1[1]*.03,h+H1[0]*.03,0),f.fov=2*Math.atan(t/2/(d*l))*180/Math.PI,f.updateProjectionMatrix();{let u=f.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),f.projectionMatrixInverse.copy(f.projectionMatrix).invert()}if(ve.sky.position.copy(f.position),ve.gr.position.set(0,0,0),ve.sky.rotation.set(0,0,0),xn.off.value.set(0,0),ve.deep||(ve.deep=P0(),ve.sc.add(ve.deep)),I0(ve.deep,0,0,H1,.7,e*.17*i),xn.c.value.set(0,0),xn.t.value=n.time%1e3,xn.k.value=1+.8*(1-n.in),xn.tint.value.set(n.red?16722517:ni),xn.hz.value=-Math.sin(Math.atan2(f.position.y-Ur,72+l)),ve.pod.position.y=0,ve.ring.material.opacity=0,ve.ring.position.y=.06,n.duel&&ve.hitK>0&&(ve.ring.position.y=1.2,ve.ring.scale.setScalar(.4+(1-ve.hitK)*6),ve.ring.material.color.set(16774048),ve.ring.material.opacity=ve.hitK,xn.k.value+=ve.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:ar(n.drop/.42,0,1),g=(1-p*p)*9,_=n.drop==null?1:ar((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,_>0&&_<1&&(ve.ring.scale.setScalar(1.5+_*5),ve.ring.material.color.set(n.red?16722517:16761072),ve.ring.material.opacity=(1-_)*.9)}if(r){let u=ve.cr,p=1-Math.exp(-14*n.dt),g=kr("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,c)=>{let M=c<r.open?1:0;x.k=M?x.k+(M-x.k)*p:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+c))*(1-u.a)});let _=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+_),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),ve.pod.position.y=-r.sink,ve.pod.visible=r.sink<13,xn.tint.value.copy(u.col),xn.k.value=1+u.a*.7+r.open*.08}else ve.pod.visible=!0;ve.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),ve.beam.material.opacity=.5+.1*Math.sin(n.time*7);{let u=n.logo||n.word;if(ve.lp.enabled=!!u,u){let{L:p,W:g,cam:_,a:x}=ve.lg,c=96,M=n.word?g.get(n.word.key):null;p.root.visible=!M,ve.wd!==M&&(ve.wd&&ve.lg.sc.remove(ve.wd.root),M&&ve.lg.sc.add(M.root),ve.wd=M);let T=M?Math.min(u.w/M.w,u.h/M.h):Math.min(u.w/46,u.h/31);M?g.step(M,u.t,za):p.step(u.t,za,n.px,n.py),x.position.x=Math.sin(n.time*.9)*34,_.position.set(0,M?3:5,c),_.lookAt(0,0,0),_.aspect=e/t,_.fov=2*Math.atan(t/2/(T*c))*180/Math.PI,_.updateProjectionMatrix();let v=_.projectionMatrix.elements;v[8]=-(u.x+u.w/2-e/2)/(e/2),v[9]=(u.y+u.h/2-t/2)/(t/2),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}}{let u=n.shout||[];ve.sp.enabled=u.length>0,u.length&&Li.draw(u,e,t)}if(!ve.hot){let u=performance.now();if(!ve.at){ve.at=u;let p=yt.getRenderTarget();yt.setRenderTarget(ve.comp.renderTarget1),yt.compile(ve.sc,ve.cam),yt.compile(ve.lg.sc,ve.lg.cam),yt.setRenderTarget(p)}if(u-ve.at<2e4&&yt.info.programs.some(p=>!p.isReady()))return!0;ve.hot=Math.round(performance.now()-ve.at)+1}return ve.comp.render(.016),!0}var un=null;function Xy(n){if(Br)return null;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][hi]);if(un||(un=g0({cel:vs,paint:Gn,neon:Mi,inkOf:Hr,inkMat:lr,glowTex:zr,add:Di,cvTex:Zi}),un.sc.environment=fn.environment,un.sc.environmentIntensity=.5),$n!==-4&&($n=-4,yt.setPixelRatio(i),yt.setSize(e,t,!1)),un.w!==e||un.h!==t||un.pr!==i||un.q!==hi){un.w=e,un.h=t,un.pr=i,un.q=hi,yt.setPixelRatio(i),yt.setSize(e,t,!1),un.comp&&(un.comp.renderTarget1.dispose(),un.comp.renderTarget2.dispose(),un.comp.passes.forEach(a=>a.dispose&&a.dispose())),un.comp=new Ir(yt,new yn(4,4,{type:Cn,samples:[0,2,4][hi]})),un.comp.addPass(new hs(un.sc,un.cam));let r=new Fs(new we(e,t),.42,.4,.95);un.comp.addPass(r),un.comp.addPass(Gh()),un.comp.setPixelRatio(i),un.comp.setSize(e,t),r.setSize(e*i/2,t*i/2)}xn.t.value=n.time%1e3;let s=un.step(n,za?[0,0,0]:zf(n.time));return xn.hz.value=-.35,un.comp.render(.016),s}window.SPIN3D={init(n,e){try{By(n)}catch(t){return console.warn("3D off:",t.message),Br=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Br=!0,e()}),!0},arena(n){xs=n.CX,_s=n.CY,Uy(n)},view:Gy,stage:Wy,city:Xy,minis:ky,hot:()=>ve?ve.hot|0:0,canShout:n=>!!Li&&Li.ok(n),toon(n){A0.value=n},calm(n){za=n},track(n){Or.set(n)},frame:zy,quality(n){n!==hi&&(hi=n,$n=0)},warm(n){for(let e of n)cl("ring",e.w),cl("crown",e.c)},part:cl,dbg:()=>({trk:Or,THREE:{Scene:oi,PerspectiveCamera:gn,DirectionalLight:Ai},scene:fn,cam:Zn,renderer:yt,tops:ds,bowl:gs,U:an})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
