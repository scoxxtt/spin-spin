(()=>{var dd=0,mu=1,pd=2;var ur=1,md=2,ha=3,Us=0,Fn=1,Ot=2,gs=0,ua=1,An=2,gu=3,xu=4,gd=5;var fr=100,xd=101,_d=102,vd=103,yd=104,Md=200,Sd=201,bd=202,Ed=203,_u=204,vu=205,Td=206,wd=207,Ad=208,Rd=209,Cd=210,Pd=211,Id=212,Ld=213,Dd=214,Gl=0,Vl=1,Wl=2,qr=3,Xl=4,ql=5,Yl=6,Zl=7,yu=0,Nd=1,Ud=2,Xi=0,Eo=1,To=2,wo=3,Ao=4,Ro=5,Co=6,dr=7;var Mu=300,xs=301,Fs=302,Po=303,Io=304,Hi=1e3,Bi=1001,Jl=1002,xn=1003,Sc=1004;var Su=1005;var ei=1006,Fd=1007;var pr=1008;var ii=1009,bu=1010,Eu=1011,fa=1012,bc=1013,Ii=1014,ti=1015,En=1016,Ec=1017,Tc=1018,mr=1020,Tu=35902,wu=35899,Au=1021,Ru=1022,Li=1023,zi=1026,qi=1027,wc=1028,Ac=1029,Bs=1030,Rc=1031;var Cc=1033,Lo=33776,Do=33777,No=33778,Uo=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Nc=36196,Uc=37492,Fc=37496,Bc=37488,Oc=37489,Fo=37490,Hc=37491,zc=37808,kc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Zc=37816,Jc=37817,$c=37818,Kc=37819,Qc=37820,jc=37821,eh=36492,th=36494,nh=36495,ih=36283,sh=36284,Bo=36285,rh=36286;var Za=2300,$l=2301,zl=2302,iu=2303,su=2400,ru=2401,au=2402;var Bd=3200;var ah=0,Od=1,_s="",dn="srgb",Ja="srgb-linear",$a="linear",Yt="srgb";var kl=7680;var Hd=519,zd=512,kd=513,Gd=514,Cu=515,Vd=516,Wd=517,Pu=518,Iu=519,Lu=35044;var Du="300 es",mi=2e3,Yr=2001;function h0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var u0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(u0.Float16Array=Float16Array);function f0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Xd(){let n=Ka("canvas");return n.style.display="block",n}var bf={},Zr=null;function Qa(...n){let e="THREE."+n.shift();Zr?Zr("log",e,...n):console.log(e,...n)}function qd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function mt(...n){n=qd(n);let e="THREE."+n.shift();if(Zr)Zr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function _t(...n){n=qd(n);let e="THREE."+n.shift();if(Zr)Zr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Oi(...n){let e=n.join(" ");e in bf||(bf[e]=!0,mt(...n))}function Yd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Zd={[Gl]:Gl,[Wl]:Yl,[Xl]:Xl,[qr]:ql,[Vl]:Vl,[Yl]:Wl,[Zl]:Zl,[ql]:qr},ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ef=1234567,Wa=Math.PI/180,Jr=180/Math.PI;function vs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]).toLowerCase()}function Lt(n,e,t){return Math.max(e,Math.min(t,n))}function Nu(n,e){return(n%e+e)%e}function d0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function p0(n,e,t){return n!==e?(t-n)/(e-n):0}function Xa(n,e,t){return(1-t)*n+t*e}function m0(n,e,t,i){return Xa(n,e,1-Math.exp(-t*i))}function g0(n,e=1){return e-Math.abs(Nu(n,e*2)-e)}function x0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function _0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function v0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function y0(n,e){return n+Math.random()*(e-n)}function M0(n){return n*(.5-Math.random())}function S0(n){n!==void 0&&(Ef=n);let e=Ef+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b0(n){return n*Wa}function E0(n){return n*Jr}function T0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function w0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Oo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function A0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*f,o*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Fu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var da={DEG2RAD:Wa,RAD2DEG:Jr,generateUUID:vs,clamp:Lt,euclideanModulo:Nu,mapLinear:d0,inverseLerp:p0,lerp:Xa,damp:m0,pingpong:g0,smoothstep:x0,smootherstep:_0,randInt:v0,randFloat:y0,randFloatSpread:M0,seededRandom:S0,degToRad:b0,radToDeg:E0,isPowerOfTwo:T0,ceilPowerOfTwo:w0,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:A0,normalize:Fu,denormalize:Uu},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==p||f!==g){let x=l*u+c*p+f*g+d*y;x<0&&(u=-u,p=-p,g=-g,y=-y,x=-x);let h=1-o;if(x<.9995){let S=Math.acos(x),T=Math.sin(S);h=Math.sin(h*S)/T,o=Math.sin(o*S)/T,l=l*h+u*o,c=c*h+p*o,f=f*h+g*o,d=d*h+y*o}else{l=l*h+u*o,c=c*h+p*o,f=f*h+g*o,d=d*h+y*o;let S=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=S,c*=S,f*=S,d*=S}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*d+l*p-c*u,e[t+1]=l*g+f*u+c*d-o*p,e[t+2]=c*g+f*p+o*u-l*d,e[t+3]=f*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Tf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Tf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ph.copy(this).projectOnVector(e),this.sub(Ph)}reflect(e){return this.sub(Ph.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ph=new V,Tf=new qn,bt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],y=s[0],x=s[3],h=s[6],S=s[1],T=s[4],v=s[7],b=s[2],E=s[5],m=s[8];return r[0]=a*y+o*S+l*b,r[3]=a*x+o*T+l*E,r[6]=a*h+o*v+l*m,r[1]=c*y+f*S+d*b,r[4]=c*x+f*T+d*E,r[7]=c*h+f*v+d*m,r[2]=u*y+p*S+g*b,r[5]=u*x+p*T+g*E,r[8]=u*h+p*v+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(f*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=p*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ih.makeScale(e,t)),this}rotate(e){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ih.makeRotation(-e)),this}translate(e,t){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ih=new bt,wf=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Af=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function R0(){let n={enabled:!0,workingColorSpace:Ja,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=hs(s.r),s.g=hs(s.g),s.b=hs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=Xr(s.r),s.g=Xr(s.g),s.b=Xr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?$a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ja]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:wf,fromXYZ:Af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var Ft=R0();function hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ar,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ar===void 0&&(Ar=Ka("canvas")),Ar.width=e.width,Ar.height=e.height;let s=Ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ar}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=hs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hs(t[i]/255)*255):t[i]=hs(t[i]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},C0=0,$r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lh(s[a].image)):r.push(Lh(s[a]))}else r=Lh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Lh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var P0=0,Dh=new V,Mn=class n extends ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Bi,s=Bi,r=ei,a=pr,o=Li,l=ii,c=n.DEFAULT_ANISOTROPY,f=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=vs(),this.name="",this.source=new $r(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dh).x}get height(){return this.source.getSize(Dh).y}get depth(){return this.source.getSize(Dh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hi:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Jl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hi:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Jl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Mu;Mn.DEFAULT_ANISOTROPY=1;var sn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Lt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],x=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(p+1)/2,b=(h+1)/2,E=(f+u)/4,m=(d+y)/4,M=(g+x)/4;return T>v&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=m/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=m/r,s=M/r),this.set(i,s,r,t),this}let S=Math.sqrt((x-g)*(x-g)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(d-y)/S,this.z=(u-f)/S,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends ki{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new $r(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Ql{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ja=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends Mn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,d,u,p,g,y,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,u,p,g,y,x)}set(e,t,i,s,r,a,o,l,c,f,d,u,p,g,y,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=g,h[11]=y,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),a=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,y=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=c*f,y=c*d;t[0]=u+y*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=c*f,y=c*d;t[0]=u-y*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,y=o*d;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+y,t[1]=l*d,t[5]=y*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,y=o*c;t[0]=l*f,t[4]=y-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+g,t[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,y=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+y,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=y*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(I0,e,L0)}lookAt(e,t,i){let s=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),Ts.crossVectors(i,oi),Ts.lengthSq()===0&&(Math.abs(i.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),Ts.crossVectors(i,oi)),Ts.normalize(),rl.crossVectors(oi,Ts),s[0]=Ts.x,s[4]=rl.x,s[8]=oi.x,s[1]=Ts.y,s[5]=rl.y,s[9]=oi.y,s[2]=Ts.z,s[6]=rl.z,s[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],y=i[6],x=i[10],h=i[14],S=i[3],T=i[7],v=i[11],b=i[15],E=s[0],m=s[4],M=s[8],N=s[12],C=s[1],B=s[5],I=s[9],P=s[13],U=s[2],G=s[6],J=s[10],X=s[14],ae=s[3],ie=s[7],oe=s[11],be=s[15];return r[0]=a*E+o*C+l*U+c*ae,r[4]=a*m+o*B+l*G+c*ie,r[8]=a*M+o*I+l*J+c*oe,r[12]=a*N+o*P+l*X+c*be,r[1]=f*E+d*C+u*U+p*ae,r[5]=f*m+d*B+u*G+p*ie,r[9]=f*M+d*I+u*J+p*oe,r[13]=f*N+d*P+u*X+p*be,r[2]=g*E+y*C+x*U+h*ae,r[6]=g*m+y*B+x*G+h*ie,r[10]=g*M+y*I+x*J+h*oe,r[14]=g*N+y*P+x*X+h*be,r[3]=S*E+T*C+v*U+b*ae,r[7]=S*m+T*B+v*G+b*ie,r[11]=S*M+T*I+v*J+b*oe,r[15]=S*N+T*P+v*X+b*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],y=e[7],x=e[11],h=e[15],S=l*p-c*u,T=o*p-c*d,v=o*u-l*d,b=a*p-c*f,E=a*u-l*f,m=a*d-o*f;return t*(y*S-x*T+h*v)-i*(g*S-x*b+h*E)+s*(g*T-y*b+h*m)-r*(g*v-y*E+x*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],y=e[13],x=e[14],h=e[15],S=t*o-i*a,T=t*l-s*a,v=t*c-r*a,b=i*l-s*o,E=i*c-r*o,m=s*c-r*l,M=f*y-d*g,N=f*x-u*g,C=f*h-p*g,B=d*x-u*y,I=d*h-p*y,P=u*h-p*x,U=S*P-T*I+v*B+b*C-E*N+m*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/U;return e[0]=(o*P-l*I+c*B)*G,e[1]=(s*I-i*P-r*B)*G,e[2]=(y*m-x*E+h*b)*G,e[3]=(u*E-d*m-p*b)*G,e[4]=(l*C-a*P-c*N)*G,e[5]=(t*P-s*C+r*N)*G,e[6]=(x*v-g*m-h*T)*G,e[7]=(f*m-u*v+p*T)*G,e[8]=(a*I-o*C+c*M)*G,e[9]=(i*C-t*I-r*M)*G,e[10]=(g*E-y*v+h*S)*G,e[11]=(d*v-f*E-p*S)*G,e[12]=(o*N-a*B-l*M)*G,e[13]=(t*B-i*N+s*M)*G,e[14]=(y*T-g*b-x*S)*G,e[15]=(f*b-d*T+u*S)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,g=r*d,y=a*f,x=a*d,h=o*d,S=l*c,T=l*f,v=l*d,b=i.x,E=i.y,m=i.z;return s[0]=(1-(y+h))*b,s[1]=(p+v)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(u+h))*E,s[6]=(x+S)*E,s[7]=0,s[8]=(g+T)*m,s[9]=(x-S)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Rr.set(s[0],s[1],s[2]).length(),o=Rr.set(s[4],s[5],s[6]).length(),l=Rr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,f=1/o,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=f,Si.elements[5]*=f,Si.elements[6]*=f,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,t.setFromRotationMatrix(Si),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,y;if(l)g=r/(a-r),y=a*r/(a-r);else if(o===mi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Yr)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=mi,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,y;if(l)g=1/(a-r),y=a/(a-r);else if(o===mi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===Yr)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rr=new V,Si=new Bt,I0=new V(0,0,0),L0=new V(1,1,1),Ts=new V,rl=new V,oi=new V,Rf=new Bt,Cf=new qn,us=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Lt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Rf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cf.setFromEuler(this),this.setFromQuaternion(Cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};us.DEFAULT_ORDER="XYZ";var eo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},D0=0,Pf=new V,Cr=new qn,rs=new Bt,al=new V,Da=new V,N0=new V,U0=new qn,If=new V(1,0,0),Lf=new V(0,1,0),Df=new V(0,0,1),Nf={type:"added"},F0={type:"removed"},Pr={type:"childadded",child:null},Nh={type:"childremoved",child:null},Uh=!0,Fh=!0,zn=class n extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new us,i=new qn,s=new V(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new bt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Uh,this.matrixWorldAutoUpdate=Fh,this.matrixWorldNeedsUpdate=!1,this.layers=new eo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(If,e)}rotateY(e){return this.rotateOnAxis(Lf,e)}rotateZ(e){return this.rotateOnAxis(Df,e)}translateOnAxis(e,t){return Pf.copy(e).applyQuaternion(this.quaternion),this.position.add(Pf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(If,e)}translateY(e){return this.translateOnAxis(Lf,e)}translateZ(e){return this.translateOnAxis(Df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?al.copy(e):al.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Da,al,this.up):rs.lookAt(al,Da,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(rs),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(_t("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Nf),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):_t("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(F0),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Nf),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,e,N0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,U0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Uh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fh=e}};zn.DEFAULT_UP=new V(0,1,0);var We=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},Kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new We,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new We,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new We,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let x=t.getJointPose(y,i),h=this._getHandJoint(c,y);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new We;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Jd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function Bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ft.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ft.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ft.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ft.workingColorSpace){if(e=Nu(e,1),t=Lt(t,0,1),i=Lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Bh(a,r,e+1/3),this.g=Bh(a,r,e),this.b=Bh(a,r,e-1/3)}return Ft.colorSpaceToWorking(this,s),this}setStyle(e,t=dn){function i(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){let i=Jd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hs(e.r),this.g=hs(e.g),this.b=hs(e.b),this}copyLinearToSRGB(e){return this.r=Xr(e.r),this.g=Xr(e.g),this.b=Xr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return Ft.workingToColorSpace(Xn.copy(this),e),Math.round(Lt(Xn.r*255,0,255))*65536+Math.round(Lt(Xn.g*255,0,255))*256+Math.round(Lt(Xn.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ft.workingColorSpace){Ft.workingToColorSpace(Xn.copy(this),t);let i=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ft.workingColorSpace){return Ft.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=dn){Ft.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,i=Xn.g,s=Xn.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(Qs),bi.s===0&&(bi.h=Qs.h),Qs.s===0&&(Qs.h=bi.h);let i=Xa(bi.h,Qs.h,t),s=Xa(bi.s,Qs.s,t),r=Xa(bi.l,Qs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new De;De.NAMES=Jd;var to=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ai=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new us,this.environmentIntensity=1,this.environmentRotation=new us,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new V,as=new V,Oh=new V,os=new V,Ir=new V,Lr=new V,Uf=new V,Hh=new V,zh=new V,kh=new V,Gh=new sn,Vh=new sn,Wh=new sn,Qr=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ei.subVectors(e,t),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ei.subVectors(s,t),as.subVectors(i,t),Oh.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(as),l=Ei.dot(Oh),c=as.dot(as),f=as.dot(Oh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(a,os.y),l.addScaledVector(o,os.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Gh.setScalar(0),Vh.setScalar(0),Wh.setScalar(0),Gh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,i),Wh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Gh,r.x),a.addScaledVector(Vh,r.y),a.addScaledVector(Wh,r.z),a}static isFrontFacing(e,t,i,s){return Ei.subVectors(i,t),as.subVectors(e,t),Ei.cross(as).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Ei.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Ir.subVectors(s,i),Lr.subVectors(r,i),Hh.subVectors(e,i);let l=Ir.dot(Hh),c=Lr.dot(Hh);if(l<=0&&c<=0)return t.copy(i);zh.subVectors(e,s);let f=Ir.dot(zh),d=Lr.dot(zh);if(f>=0&&d<=f)return t.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Ir,a);kh.subVectors(e,r);let p=Ir.dot(kh),g=Lr.dot(kh);if(g>=0&&p<=g)return t.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Lr,o);let x=f*g-p*d;if(x<=0&&d-f>=0&&p-g>=0)return Uf.subVectors(r,s),o=(d-f)/(d-f+(p-g)),t.copy(s).addScaledVector(Uf,o);let h=1/(x+y+u);return a=y*h,o=u*h,t.copy(i).addScaledVector(Ir,a).addScaledVector(Lr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Na),ll.subVectors(this.max,Na),Dr.subVectors(e.a,Na),Nr.subVectors(e.b,Na),Ur.subVectors(e.c,Na),!Xh(O0,Dr,Nr,Ur,ll)))return!1;ws.subVectors(Nr,Dr),As.subVectors(Ur,Nr),js.subVectors(Dr,Ur);let t=[0,-ws.z,ws.y,0,-As.z,As.y,0,-js.z,js.y,ws.z,0,-ws.x,As.z,0,-As.x,js.z,0,-js.x,-ws.y,ws.x,0,-As.y,As.x,0,-js.y,js.x,0];return Xh(t,Dr,Nr,Ur,ll)?(cl.crossVectors(ws,As),t=[cl.x,cl.y,cl.z],Xh(t,Dr,Nr,Ur,ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new V,new V,new V,new V,new V,new V,new V,new V],Ti=new V,ol=new Gi,Dr=new V,Nr=new V,Ur=new V,ws=new V,As=new V,js=new V,Na=new V,ll=new V,cl=new V,er=new V,O0=[1,0,0,0,1,0,0,0,1];function Xh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){er.fromArray(n,r);let o=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=e.dot(er),c=t.dot(er),f=i.dot(er);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var wn=new V,hl=new Ee,H0=0,nn=class extends ki{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:H0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lu,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hl.fromBufferAttribute(this,t),hl.applyMatrix3(e),this.setXY(t,hl.x,hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.array)}};var sr=class extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var rr=class extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ot=class extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}},z0=new Gi,Ua=new V,qh=new V,Vi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):z0.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ua.subVectors(e,this.center);let t=Ua.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ua,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ua.copy(e.center).add(qh)),this.expandByPoint(Ua.copy(e.center).sub(qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},k0=0,pi=new Bt,Yh=new zn,Fr=new V,li=new Gi,Fa=new Gi,Ui=new V,ul=new V,fl=new V,Ct=class n extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(h0(e)?rr:sr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Yh.lookAt(e),Yh.updateMatrix(),this.applyMatrix4(Yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];li.setFromBufferAttribute(r),this.morphTargetsRelative?(ul.addVectors(this.boundingBox.min,li.min),fl.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ul),this.boundingBox.expandByPoint(fl)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&_t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){_t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(ul.addVectors(li.min,Fa.min),fl.addVectors(li.max,Fa.max),li.expandByPoint(ul),li.expandByPoint(fl)):(li.expandByPoint(Fa.min),li.expandByPoint(Fa.max))}li.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ui.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ui));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Ui.fromBufferAttribute(o,c),l&&(Fr.fromBufferAttribute(e,c),Ui.add(Fr)),s=Math.max(s,i.distanceToSquared(Ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&_t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){_t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new V,l[N]=new V;let f=new V,d=new V,u=new V,p=new Ee,g=new Ee,y=new Ee,x=new V,h=new V;function S(N,C,B){c[N]=c[C]=c[B]=1,f.fromBufferAttribute(i,N),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,B),p.fromBufferAttribute(r,N),g.fromBufferAttribute(r,C),y.fromBufferAttribute(r,B),d.sub(f),u.sub(f),g.sub(p),y.sub(p);let I=1/(g.x*y.y-y.x*g.y);isFinite(I)&&(x.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(I),h.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(I),o[N].add(x),o[C].add(x),o[B].add(x),l[N].add(h),l[C].add(h),l[B].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,C=T.length;N<C;++N){let B=T[N],I=B.start,P=B.count;for(let U=I,G=Math.min(e.count,I+P);U<G;U+=3)S(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let v=new V,b=new V,E=new V,m=new V;function M(N){E.fromBufferAttribute(s,N),m.copy(E);let C=o[N];v.copy(C),v.sub(E.multiplyScalar(E.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),b.crossVectors(m,C);let I=b.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,I)}for(let N=0,C=i.count;N<C;++N)c[N]&&M(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,c=new V,f=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),y=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,x),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ui.fromBufferAttribute(e,t),Ui.normalize(),e.setXYZ(t,Ui.x,Ui.y,Ui.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let y=0,x=l.length;y<x;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let h=0;h<f;h++)u[g++]=c[p++]}return new nn(u,f,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},no=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lu,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ff(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Ff(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=vs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var jn=new V,jr=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyMatrix4(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.applyNormalMatrix(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jn.fromBufferAttribute(this,t),jn.transformDirection(e),this.setXYZ(t,jn.x,jn.y,jn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Qa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new nn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fu(e,this.data.array)}},Zh=new V,G0=new V,V0=new bt,wi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Zh.subVectors(i,t).cross(G0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||V0.getNormalMatrix(e),s=this.coplanarPoint(Zh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},W0=0,Ri=class extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=ua,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=vu,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kl,this.stencilZFail=kl,this.stencilZPass=kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ea=class extends Ri{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Br,Ba=new V,Or=new V,Hr=new V,zr=new Ee,Oa=new Ee,$d=new Bt,dl=new V,Ha=new V,pl=new V,Bf=new Ee,Jh=new Ee,Of=new Ee,io=class extends zn{constructor(e=new ea){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new Ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new no(t,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new jr(i,3,0,!1)),Br.setAttribute("uv",new jr(i,2,3,!1))}this.geometry=Br,this.material=e,this.center=new Ee(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&_t('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Or.setFromMatrixScale(this.matrixWorld),$d.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Or.multiplyScalar(-Hr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ml(dl.set(-.5,-.5,0),Hr,a,Or,s,r),ml(Ha.set(.5,-.5,0),Hr,a,Or,s,r),ml(pl.set(.5,.5,0),Hr,a,Or,s,r),Bf.set(0,0),Jh.set(1,0),Of.set(1,1);let o=e.ray.intersectTriangle(dl,Ha,pl,!1,Ba);if(o===null&&(ml(Ha.set(-.5,.5,0),Hr,a,Or,s,r),Jh.set(0,1),o=e.ray.intersectTriangle(dl,pl,Ha,!1,Ba),o===null))return;let l=e.ray.origin.distanceTo(Ba);l<e.near||l>e.far||t.push({distance:l,point:Ba.clone(),uv:Qr.getInterpolation(Ba,dl,Ha,pl,Bf,Jh,Of,new Ee),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ml(n,e,t,i,s,r){zr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Oa.x=r*zr.x-s*zr.y,Oa.y=s*zr.x+r*zr.y):Oa.copy(zr),n.copy(e),n.x+=Oa.x,n.y+=Oa.y,n.applyMatrix4($d)}var cs=new V,$h=new V,gl=new V,xl=new V,ta=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){$h.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),xl.copy(this.origin).sub($h);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=xl.dot(this.direction),l=-xl.dot(gl),c=xl.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=r*f,d>=0)if(u>=-g)if(u<=g){let y=1/f;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($h).addScaledVector(gl,u),p}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let i=cs.dot(this.direction),s=cs.dot(cs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,y=t.y-a.y,x=t.z-a.z,h=i.x-a.x,S=i.y-a.y,T=i.z-a.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(f),m,M,N,C,B,I,P,U,G,J,X,ae;if(v>=b&&v>=E?(N=l,I=d,G=g,ae=h,l>=0?(m=c,M=f,C=u,B=p,P=y,U=x,J=S,X=T):(m=f,M=c,C=p,B=u,P=x,U=y,J=T,X=S)):b>=E?(N=c,I=u,G=y,ae=S,c>=0?(m=f,M=l,C=p,B=d,P=x,U=g,J=T,X=h):(m=l,M=f,C=d,B=p,P=g,U=x,J=h,X=T)):(N=f,I=p,G=x,ae=T,f>=0?(m=l,M=c,C=d,B=u,P=g,U=y,J=h,X=S):(m=c,M=l,C=u,B=d,P=y,U=g,J=S,X=h)),N===0)return null;let ie=m/N,oe=M/N,be=1/N,we=C-ie*I,Ze=B-oe*I,fe=P-ie*G,Re=U-oe*G,Ue=J-ie*ae,$e=X-oe*ae,He=Ue*Re-$e*fe,nt=we*$e-Ze*Ue,It=fe*Ze-Re*we;if(s){if(He<0||nt<0||It<0)return null}else if((He<0||nt<0||It<0)&&(He>0||nt>0||It>0))return null;let H=He+nt+It;if(H===0)return null;let W=be*(He*I+nt*G+It*ae);return(H>0?W<0:W>0)?null:this.at(W/H,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},vt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.combine=yu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hf=new Bt,tr=new ta,_l=new Vi,zf=new V,vl=new V,yl=new V,Ml=new V,kf=new V,Gf=new V,Vf=new V,Sl=new Ee,bl=new Ee,El=new Ee,Kh=new sn,Tl=new sn,Wf=new V,wl=new V,Ge=class extends zn{constructor(e=new Ct,t=new vt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Tl.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(Kh.fromBufferAttribute(a[c],t),o?Tl.addScaledVector(Kh,d):Tl.addScaledVector(Kh.sub(i),d))}i.add(Tl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),tr.copy(e.ray).recast(e.near),!(_l.containsPoint(tr.origin)===!1&&(tr.intersectSphere(_l,zf)===null||tr.origin.distanceToSquared(zf)>(e.far-e.near)**2))&&(Hf.copy(r).invert(),tr.copy(e.ray).applyMatrix4(Hf),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],h=a[x.materialIndex],S=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let v=S,b=T;v<b;v+=3){let E=o.getX(v),m=o.getX(v+1),M=o.getX(v+2);s=Al(this,h,e,i,c,f,d,E,m,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let x=g,h=y;x<h;x+=3){let S=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=Al(this,a,e,i,c,f,d,S,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let x=u[g],h=a[x.materialIndex],S=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let v=S,b=T;v<b;v+=3){let E=v,m=v+1,M=v+2;s=Al(this,h,e,i,c,f,d,E,m,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let x=g,h=y;x<h;x+=3){let S=x,T=x+1,v=x+2;s=Al(this,a,e,i,c,f,d,S,T,v),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function X0(n,e,t,i,s,r,a,o){let l;if(e.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Us,o),l===null)return null;wl.copy(o),wl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:n}}function Al(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,vl),n.getVertexAttribute("position",l,yl),n.getVertexAttribute("position",c,Ml);let f=X0(n,e,t,i,vl,yl,Ml,Wf);if(f){let d=new V;Qr.getBarycoord(Wf,vl,yl,Ml,d),s&&(n.getVertexAttribute("uv",o,Sl),n.getVertexAttribute("uv",l,bl),n.getVertexAttribute("uv",c,El),f.uv=new Ee().addScaledVector(Sl,d.x).addScaledVector(bl,d.y).addScaledVector(El,d.z)),r&&(n.getVertexAttribute("uv1",o,Sl),n.getVertexAttribute("uv1",l,bl),n.getVertexAttribute("uv1",c,El),f.uv1=new Ee().addScaledVector(Sl,d.x).addScaledVector(bl,d.y).addScaledVector(El,d.z)),a&&(n.getVertexAttribute("normal",o,kf),n.getVertexAttribute("normal",l,Gf),n.getVertexAttribute("normal",c,Vf),f.normal=new V().addScaledVector(kf,d.x).addScaledVector(Gf,d.y).addScaledVector(Vf,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new V,materialIndex:0};Qr.getNormal(vl,yl,Ml,u.normal),f.face=u,f.barycoord=d}return f}var so=class extends Mn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=xn,f=xn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var na=class extends nn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},kr=new Bt,Xf=new Bt,Rl=[],qf=new Gi,q0=new Bt,za=new Ge,ka=new Vi,ro=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new na(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,q0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),qf.copy(e.boundingBox).applyMatrix4(kr),this.boundingBox.union(qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,kr),ka.copy(e.boundingSphere).applyMatrix4(kr),this.boundingSphere.union(ka)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(za.geometry=this.geometry,za.material=this.material,za.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(i),e.ray.intersectsSphere(ka)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,kr),Xf.multiplyMatrices(i,kr),za.matrixWorld=Xf,za.raycast(e,Rl);for(let a=0,o=Rl.length;a<o;a++){let l=Rl[a];l.instanceId=r,l.object=this,t.push(l)}Rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new na(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new so(new Float32Array(s*this.count),s,this.count,wc,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},nr=new Vi,Y0=new Ee(.5,.5),Cl=new V,Cs=class{constructor(e=new wi,t=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=mi,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],g=r[8],y=r[9],x=r[10],h=r[11],S=r[12],T=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,p-f,h-g,b-S).normalize(),s[1].setComponents(c+a,p+f,h+g,b+S).normalize(),s[2].setComponents(c+o,p+d,h+y,b+T).normalize(),s[3].setComponents(c-o,p-d,h-y,b-T).normalize(),i)s[4].setComponents(l,u,x,v).normalize(),s[5].setComponents(c-l,p-u,h-x,b-v).normalize();else if(s[4].setComponents(c-l,p-u,h-x,b-v).normalize(),t===mi)s[5].setComponents(c+l,p+u,h+x,b+v).normalize();else if(t===Yr)s[5].setComponents(l,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=Y0.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Cl.x=s.normal.x>0?e.max.x:e.min.x,Cl.y=s.normal.y>0?e.max.y:e.min.y,Cl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yf=new Bt,ec=class n{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Yf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cs),i[s].setFromProjectionMatrix(Yf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ia=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new V,nc=new V,Zf=new Bt,Ga=new ta,Pl=new Vi,Qh=new V,Jf=new V,ic=class extends zn{constructor(e=new Ct,t=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)tc.fromBufferAttribute(t,s-1),nc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new ot(i,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;Zf.copy(s).invert(),Ga.copy(e.ray).applyMatrix4(Zf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=p,x=g-1;y<x;y+=c){let h=f.getX(y),S=f.getX(y+1),T=Il(this,e,Ga,l,h,S,y);T&&t.push(T)}if(this.isLineLoop){let y=f.getX(g-1),x=f.getX(p),h=Il(this,e,Ga,l,y,x,g-1);h&&t.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,x=g-1;y<x;y+=c){let h=Il(this,e,Ga,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=Il(this,e,Ga,l,g-1,p,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Il(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(tc.fromBufferAttribute(o,s),nc.fromBufferAttribute(o,r),t.distanceSqToSegment(tc,nc,Qh,Jf)>i)return;Qh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Qh);if(!(c<e.near||c>e.far))return{distance:c,point:Jf.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var $f=new V,Kf=new V,ao=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)$f.fromBufferAttribute(t,s),Kf.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+$f.distanceTo(Kf);e.setAttribute("lineDistance",new ot(i,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var sc=class extends Ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qf=new Bt,ou=new ta,Ll=new Vi,Dl=new V,sa=class extends zn{constructor(e=new Ct,t=new sc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(s),Ll.radius+=r,e.ray.intersectsSphere(Ll)===!1)return;Qf.copy(s).invert(),ou.copy(e.ray).applyMatrix4(Qf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,y=p;g<y;g++){let x=c.getX(g);Dl.fromBufferAttribute(d,x),jf(Dl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,y=p;g<y;g++)Dl.fromBufferAttribute(d,g),jf(Dl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function jf(n,e,t,i,s,r,a){let o=ou.distanceSqToPoint(n);if(o<t){let l=new V;ou.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var oo=class extends Mn{constructor(e=[],t=xs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ps=class extends Mn{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends Mn{constructor(e,t,i=Ii,s,r,a,o=xn,l=xn,c,f=zi,d=1){if(f!==zi&&f!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends fs{constructor(e,t=Ii,i=xs,s,r,a=xn,o=xn,l,c=zi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class n extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2));function g(y,x,h,S,T,v,b,E,m,M,N){let C=v/m,B=b/M,I=v/2,P=b/2,U=E/2,G=m+1,J=M+1,X=0,ae=0,ie=new V;for(let oe=0;oe<J;oe++){let be=oe*B-P;for(let we=0;we<G;we++){let Ze=we*C-I;ie[y]=Ze*S,ie[x]=be*T,ie[h]=U,c.push(ie.x,ie.y,ie.z),ie[y]=0,ie[x]=0,ie[h]=E>0?1:-1,f.push(ie.x,ie.y,ie.z),d.push(we/m),d.push(1-oe/M),X+=1}}for(let oe=0;oe<M;oe++)for(let be=0;be<m;be++){let we=u+be+G*oe,Ze=u+be+G*(oe+1),fe=u+(be+1)+G*(oe+1),Re=u+(be+1)+G*oe;l.push(we,Ze,Re),l.push(Ze,fe,Re),ae+=6}o.addGroup(p,ae,N),p+=ae,u+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ds=class n extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new V,f=new Ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$t=class n extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],g=0,y=[],x=i/2,h=0;S(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(p,2));function S(){let v=new V,b=new V,E=0,m=(t-e)/i;for(let M=0;M<=r;M++){let N=[],C=M/r,B=C*(t-e)+e;for(let I=0;I<=s;I++){let P=I/s,U=P*l+o,G=Math.sin(U),J=Math.cos(U);b.x=B*G,b.y=-C*i+x,b.z=B*J,d.push(b.x,b.y,b.z),v.set(G,m,J).normalize(),u.push(v.x,v.y,v.z),p.push(P,1-C),N.push(g++)}y.push(N)}for(let M=0;M<s;M++)for(let N=0;N<r;N++){let C=y[N][M],B=y[N+1][M],I=y[N+1][M+1],P=y[N][M+1];(e>0||N!==0)&&(f.push(C,B,P),E+=3),(t>0||N!==r-1)&&(f.push(B,I,P),E+=3)}c.addGroup(h,E,0),h+=E}function T(v){let b=g,E=new Ee,m=new V,M=0,N=v===!0?e:t,C=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,x*C,0),u.push(0,C,0),p.push(.5,.5),g++;let B=g;for(let I=0;I<=s;I++){let U=I/s*l+o,G=Math.cos(U),J=Math.sin(U);m.x=N*J,m.y=x*C,m.z=N*G,d.push(m.x,m.y,m.z),u.push(0,C,0),E.x=G*.5+.5,E.y=J*.5*C+.5,p.push(E.x,E.y),g++}for(let I=0;I<s;I++){let P=b+I,U=B+I;v===!0?f.push(U,U+1,P):f.push(U+1,U,P),M+=3}c.addGroup(h,M,v===!0?1:2),h+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class n extends $t{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ho=class n extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(r.slice(),3)),this.setAttribute("uv",new ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let T=new V,v=new V,b=new V;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],v),p(t[E+2],b),l(T,v,b,S)}function l(S,T,v,b){let E=b+1,m=[];for(let M=0;M<=E;M++){m[M]=[];let N=S.clone().lerp(v,M/E),C=T.clone().lerp(v,M/E),B=E-M;for(let I=0;I<=B;I++)I===0&&M===E?m[M][I]=N:m[M][I]=N.clone().lerp(C,I/B)}for(let M=0;M<E;M++)for(let N=0;N<2*(E-M)-1;N++){let C=Math.floor(N/2);N%2===0?(u(m[M][C+1]),u(m[M+1][C]),u(m[M][C])):(u(m[M][C+1]),u(m[M+1][C+1]),u(m[M+1][C]))}}function c(S){let T=new V;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(S),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function f(){let S=new V;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];let v=x(S)/2/Math.PI+.5,b=h(S)/Math.PI+.5;a.push(v,1-b)}g(),d()}function d(){for(let S=0;S<a.length;S+=6){let T=a[S+0],v=a[S+2],b=a[S+4],E=Math.max(T,v,b),m=Math.min(T,v,b);E>.9&&m<.1&&(T<.2&&(a[S+0]+=1),v<.2&&(a[S+2]+=1),b<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function p(S,T){let v=S*3;T.x=e[v+0],T.y=e[v+1],T.z=e[v+2]}function g(){let S=new V,T=new V,v=new V,b=new V,E=new Ee,m=new Ee,M=new Ee;for(let N=0,C=0;N<r.length;N+=9,C+=6){S.set(r[N+0],r[N+1],r[N+2]),T.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),E.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),M.set(a[C+4],a[C+5]),b.copy(S).add(T).add(v).divideScalar(3);let B=x(b);y(E,C+0,S,B),y(m,C+2,T,B),y(M,C+4,v,B)}}function y(S,T,v,b){b<0&&S.x===1&&(a[T]=S.x-1),v.x===0&&v.z===0&&(a[T]=b/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new V);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,s=[],r=[],a=[],o=new V,l=new Bt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Lt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Lt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ra=class extends ci{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends ra{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Bu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var ed=new V,td=new V,jh=new Bu,eu=new Bu,tu=new Bu,Ci=class extends ci{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new V){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(td.subVectors(s[0],s[1]).add(s[0]),c=td);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ed),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p);y<1e-4&&(y=1),g<1e-4&&(g=y),x<1e-4&&(x=y),jh.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,g,y,x),eu.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,g,y,x),tu.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,g,y,x)}else this.curveType==="catmullrom"&&(jh.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),eu.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),tu.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(jh.calc(l),eu.calc(l),tu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function nd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function Z0(n,e){let t=1-n;return t*t*e}function J0(n,e){return 2*(1-n)*n*e}function $0(n,e){return n*n*e}function qa(n,e,t,i){return Z0(n,e)+J0(n,t)+$0(n,i)}function K0(n,e){let t=1-n;return t*t*t*e}function Q0(n,e){let t=1-n;return 3*t*t*n*e}function j0(n,e){return 3*(1-n)*n*n*e}function em(n,e){return n*n*n*e}function Ya(n,e,t,i,s){return K0(n,e)+Q0(n,t)+j0(n,i)+em(n,s)}var uo=class extends ci{constructor(e=new Ee,t=new Ee,i=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,s.x,r.x,a.x,o.x),Ya(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends ci{constructor(e=new V,t=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ya(e,s.x,r.x,a.x,o.x),Ya(e,s.y,r.y,a.y,o.y),Ya(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fo=class extends ci{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gi=class extends ci{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},po=class extends ci{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mo=class extends ci{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(qa(e,s.x,r.x,a.x),qa(e,s.y,r.y,a.y),qa(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},go=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(nd(o,l.x,c.x,f.x,d.x),nd(o,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},oc=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Ci,CubicBezierCurve:uo,CubicBezierCurve3:ac,EllipseCurve:ra,LineCurve:fo,LineCurve3:gi,QuadraticBezierCurve:po,QuadraticBezierCurve3:mo,SplineCurve:go}),lc=class extends ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new oc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ps=class extends lc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new fo(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new po(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new uo(this.currentPoint.clone(),new Ee(e,t),new Ee(i,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new go(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new ra(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pn=class extends ps{constructor(e){super(e),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ps().fromJSON(s))}return this}};function tm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=Kd(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=am(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,d=l;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>f&&(f=p),g>d&&(d=g)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return xo(r,a,t,o,l,c,0),a}function Kd(n,e,t,i,s){let r;if(s===xm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=id(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=id(a/i|0,n[a],n[a+1],r);return r&&aa(r,r.next)&&(vo(r),r=r.next),r}function ar(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(aa(t,t.next)||gn(t.prev,t,t.next)===0)){if(vo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&um(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?im(n,i,s,r):nm(n)){e.push(l.i,n.i,c.i),vo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=sm(ar(n),e),xo(n,e,t,i,s,r,2)):a===2&&rm(n,e,t,i,s,r):xo(ar(n),e,t,i,s,r,1);break}}}function nm(n){let e=n.prev,t=n,i=n.next;if(gn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=d&&g.y<=p&&Va(s,o,r,l,a,c,g.x,g.y)&&gn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function im(n,e,t,i){let s=n.prev,r=n,a=n.next;if(gn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(f,d,u),y=Math.max(o,l,c),x=Math.max(f,d,u),h=lu(p,g,e,t,i),S=lu(y,x,e,t,i),T=n.prevZ,v=n.nextZ;for(;T&&T.z>=h&&v&&v.z<=S;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Va(o,f,l,d,c,u,T.x,T.y)&&gn(T.prev,T,T.next)>=0||(T=T.prevZ,v.x>=p&&v.x<=y&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&Va(o,f,l,d,c,u,v.x,v.y)&&gn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;T&&T.z>=h;){if(T.x>=p&&T.x<=y&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Va(o,f,l,d,c,u,T.x,T.y)&&gn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;v&&v.z<=S;){if(v.x>=p&&v.x<=y&&v.y>=g&&v.y<=x&&v!==s&&v!==a&&Va(o,f,l,d,c,u,v.x,v.y)&&gn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function sm(n,e){let t=n;do{let i=t.prev,s=t.next.next;!aa(i,s)&&jd(i,t,t.next,s)&&_o(i,s)&&_o(s,i)&&(e.push(i.i,t.i,s.i),vo(t),vo(t.next),t=n=s),t=t.next}while(t!==n);return ar(t)}function rm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pm(a,o)){let l=ep(a,o);a=ar(a,a.next),l=ar(l,l.next),xo(a,e,t,i,s,r,0),xo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function am(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Kd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(dm(c))}s.sort(om);for(let r=0;r<s.length;r++)t=lm(s[r],t);return t}function om(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function lm(n,e){let t=cm(n,e);if(!t)return e;let i=ep(t,n);return ar(i,i.next),ar(t,t.next)}function cm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(aa(n,t))return t;do{if(aa(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Qd(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);_o(t,n)&&(d<f||d===f&&(t.x>a.x||t.x===a.x&&hm(a,t)))&&(a=t,f=d)}t=t.next}while(t!==o);return a}function hm(n,e){return gn(n.prev,n,e.prev)<0&&gn(e.next,n,n.next)<0}function um(n,e,t,i){let s=n;do s.z===0&&(s.z=lu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,fm(s)}function fm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function lu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Qd(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Va(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Qd(n,e,t,i,s,r,a,o)}function pm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!mm(n,e)&&(_o(n,e)&&_o(e,n)&&gm(n,e)&&(gn(n.prev,n,e.prev)||gn(n,e.prev,e))||aa(n,e)&&gn(n.prev,n,n.next)>0&&gn(e.prev,e,e.next)>0)}function gn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function aa(n,e){return n.x===e.x&&n.y===e.y}function jd(n,e,t,i){let s=Ul(gn(n,e,t)),r=Ul(gn(n,e,i)),a=Ul(gn(t,i,n)),o=Ul(gn(t,i,e));return!!(s!==r&&a!==o||s===0&&Nl(n,t,e)||r===0&&Nl(n,i,e)||a===0&&Nl(t,n,i)||o===0&&Nl(t,e,i))}function Nl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ul(n){return n>0?1:n<0?-1:0}function mm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function _o(n,e){return gn(n.prev,n,n.next)<0?gn(n,e,n.next)>=0&&gn(n,n.prev,e)>=0:gn(n,e,n.prev)<0||gn(n,n.next,e)<0}function gm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ep(n,e){let t=cu(n.i,n.x,n.y),i=cu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function id(n,e,t,i){let s=cu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var hu=class{static triangulate(e,t,i=2){return tm(e,t,i)}},ir=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];sd(e),rd(i,e);let a=e.length;t.forEach(sd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,rd(i,t[l]);let o=hu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function sd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function rd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Un=class n extends Ct{constructor(e=new Pn([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new ot(s,3)),this.setAttribute("uv",new ot(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:_m,T,v=!1,b,E,m,M;if(h){T=h.getSpacedPoints(f),v=!0,u=!1;let ee=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(f,ee),E=new V,m=new V,M=new V}u||(x=0,p=0,g=0,y=0);let N=o.extractPoints(c),C=N.shape,B=N.holes;!ir.isClockWise(C)&&(C=C.reverse());for(let ee=0,K=B.length;ee<K;ee++){let k=B[ee];ir.isClockWise(k)&&(B[ee]=k.reverse())}function P(ee){let k=10000000000000001e-36,ne=ee[0];for(let q=1;q<=ee.length;q++){let te=q%ee.length,le=ee[te],_e=le.x-ne.x,Ne=le.y-ne.y,it=_e*_e+Ne*Ne,Q=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(ne.x),Math.abs(ne.y)),Kt=k*Q*Q;if(it<=Kt){ee.splice(te,1),q--;continue}ne=le}}P(C),B.forEach(P);let U=B.length,G=C;for(let ee=0;ee<U;ee++){let K=B[ee];C=C.concat(K)}function J(ee,K,k){return K||_t("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(K,k)}let X=C.length;function ae(ee,K,k){let ne,q,te,le=ee.x-K.x,_e=ee.y-K.y,Ne=k.x-ee.x,it=k.y-ee.y,Q=le*le+_e*_e,Kt=le*it-_e*Ne;if(Math.abs(Kt)>Number.EPSILON){let Pt=Math.sqrt(Q),Qt=Math.sqrt(Ne*Ne+it*it),Be=K.x-_e/Pt,on=K.y+le/Pt,Je=k.x-it/Qt,Qe=k.y+Ne/Qt,D=((Je-Be)*it-(Qe-on)*Ne)/(le*it-_e*Ne);ne=Be+le*D-ee.x,q=on+_e*D-ee.y;let A=ne*ne+q*q;if(A<=2)return new Ee(ne,q);te=Math.sqrt(A/2)}else{let Pt=!1;le>Number.EPSILON?Ne>Number.EPSILON&&(Pt=!0):le<-Number.EPSILON?Ne<-Number.EPSILON&&(Pt=!0):Math.sign(_e)===Math.sign(it)&&(Pt=!0),Pt?(ne=-_e,q=le,te=Math.sqrt(Q)):(ne=le,q=_e,te=Math.sqrt(Q/2))}return new Ee(ne/te,q/te)}let ie=[];for(let ee=0,K=G.length,k=K-1,ne=ee+1;ee<K;ee++,k++,ne++)k===K&&(k=0),ne===K&&(ne=0),ie[ee]=ae(G[ee],G[k],G[ne]);let oe=[],be,we=ie.concat();for(let ee=0,K=U;ee<K;ee++){let k=B[ee];be=[];for(let ne=0,q=k.length,te=q-1,le=ne+1;ne<q;ne++,te++,le++)te===q&&(te=0),le===q&&(le=0),be[ne]=ae(k[ne],k[te],k[le]);oe.push(be),we=we.concat(be)}let Ze;if(x===0)Ze=ir.triangulateShape(G,B);else{let ee=[],K=[];for(let k=0;k<x;k++){let ne=k/x,q=p*Math.cos(ne*Math.PI/2),te=g*Math.sin(ne*Math.PI/2)+y;for(let le=0,_e=G.length;le<_e;le++){let Ne=J(G[le],ie[le],te);nt(Ne.x,Ne.y,-q),ne===0&&ee.push(Ne)}for(let le=0,_e=U;le<_e;le++){let Ne=B[le];be=oe[le];let it=[];for(let Q=0,Kt=Ne.length;Q<Kt;Q++){let Pt=J(Ne[Q],be[Q],te);nt(Pt.x,Pt.y,-q),ne===0&&it.push(Pt)}ne===0&&K.push(it)}}Ze=ir.triangulateShape(ee,K)}let fe=Ze.length,Re=g+y;for(let ee=0;ee<X;ee++){let K=u?J(C[ee],we[ee],Re):C[ee];v?(m.copy(b.normals[0]).multiplyScalar(K.x),E.copy(b.binormals[0]).multiplyScalar(K.y),M.copy(T[0]).add(m).add(E),nt(M.x,M.y,M.z)):nt(K.x,K.y,0)}for(let ee=1;ee<=f;ee++)for(let K=0;K<X;K++){let k=u?J(C[K],we[K],Re):C[K];v?(m.copy(b.normals[ee]).multiplyScalar(k.x),E.copy(b.binormals[ee]).multiplyScalar(k.y),M.copy(T[ee]).add(m).add(E),nt(M.x,M.y,M.z)):nt(k.x,k.y,d/f*ee)}for(let ee=x-1;ee>=0;ee--){let K=ee/x,k=p*Math.cos(K*Math.PI/2),ne=g*Math.sin(K*Math.PI/2)+y;for(let q=0,te=G.length;q<te;q++){let le=J(G[q],ie[q],ne);nt(le.x,le.y,d+k)}for(let q=0,te=B.length;q<te;q++){let le=B[q];be=oe[q];for(let _e=0,Ne=le.length;_e<Ne;_e++){let it=J(le[_e],be[_e],ne);v?nt(it.x,it.y+T[f-1].y,T[f-1].x+k):nt(it.x,it.y,d+k)}}}Ue(),$e();function Ue(){let ee=s.length/3;if(u){let K=0,k=X*K;for(let ne=0;ne<fe;ne++){let q=Ze[ne];It(q[2]+k,q[1]+k,q[0]+k)}K=f+x*2,k=X*K;for(let ne=0;ne<fe;ne++){let q=Ze[ne];It(q[0]+k,q[1]+k,q[2]+k)}}else{for(let K=0;K<fe;K++){let k=Ze[K];It(k[2],k[1],k[0])}for(let K=0;K<fe;K++){let k=Ze[K];It(k[0]+X*f,k[1]+X*f,k[2]+X*f)}}i.addGroup(ee,s.length/3-ee,0)}function $e(){let ee=s.length/3,K=0;He(G,K),K+=G.length;for(let k=0,ne=B.length;k<ne;k++){let q=B[k];He(q,K),K+=q.length}i.addGroup(ee,s.length/3-ee,1)}function He(ee,K){let k=ee.length;for(;--k>=0;){let ne=k,q=k-1;q<0&&(q=ee.length-1);for(let te=0,le=f+x*2;te<le;te++){let _e=X*te,Ne=X*(te+1),it=K+ne+_e,Q=K+q+_e,Kt=K+q+Ne,Pt=K+ne+Ne;H(it,Q,Kt,Pt)}}}function nt(ee,K,k){l.push(ee),l.push(K),l.push(k)}function It(ee,K,k){W(ee),W(K),W(k);let ne=s.length/3,q=S.generateTopUV(i,s,ne-3,ne-2,ne-1);me(q[0]),me(q[1]),me(q[2])}function H(ee,K,k,ne){W(ee),W(K),W(ne),W(K),W(k),W(ne);let q=s.length/3,te=S.generateSideWallUV(i,s,q-6,q-3,q-2,q-1);me(te[0]),me(te[1]),me(te[3]),me(te[1]),me(te[2]),me(te[3])}function W(ee){s.push(l[ee*3+0]),s.push(l[ee*3+1]),s.push(l[ee*3+2])}function me(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return vm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new oc[s.type]().fromJSON(s)),new n(i,e.options)}},_m={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],y=e[r*3],x=e[r*3+1],h=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-d),new Ee(u,1-g),new Ee(y,1-h)]:[new Ee(o,1-l),new Ee(f,1-d),new Ee(p,1-g),new Ee(x,1-h)]}};function vm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var or=class n extends ho{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},lr=class n extends Ct{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Lt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,d=new V,u=new Ee,p=new V,g=new V,y=new V,x=0,h=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:x=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-x,p.z=h*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:x=e[S+1].x-e[S].x,h=e[S+1].y-e[S].y,p.x=h*1,p.y=-x,p.z=h*0,g.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(g)}for(let S=0;S<=t;S++){let T=i+S*f*s,v=Math.sin(T),b=Math.cos(T);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*v,d.y=e[E].y,d.z=e[E].x*b,a.push(d.x,d.y,d.z),u.x=S/t,u.y=E/(e.length-1),o.push(u.x,u.y);let m=l[3*E+0]*v,M=l[3*E+1],N=l[3*E+0]*b;c.push(m,M,N)}}for(let S=0;S<t;S++)for(let T=0;T<e.length-1;T++){let v=T+S*e.length,b=v,E=v+e.length,m=v+e.length+1,M=v+1;r.push(b,E,M),r.push(m,M,E)}this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("uv",new ot(o,2)),this.setAttribute("normal",new ot(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},cr=class n extends ho{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},qt=class n extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=t/l,p=[],g=[],y=[],x=[];for(let h=0;h<f;h++){let S=h*u-a;for(let T=0;T<c;T++){let v=T*d-r;g.push(v,-S,0),y.push(0,0,1),x.push(T/o),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let S=0;S<o;S++){let T=S+c*h,v=S+c*(h+1),b=S+1+c*(h+1),E=S+1+c*h;p.push(T,v,E),p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Pi=class n extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=e,u=(t-e)/s,p=new V,g=new Ee;for(let y=0;y<=s;y++){for(let x=0;x<=i;x++){let h=r+x/i*a;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}d+=u}for(let y=0;y<s;y++){let x=y*(i+1);for(let h=0;h<i;h++){let S=h+x,T=S,v=S+i+1,b=S+i+2,E=S+1;o.push(T,v,E),o.push(v,b,E)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Sn=class n extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new V,u=new V,p=[],g=[],y=[],x=[];for(let h=0;h<=i;h++){let S=[],T=h/i,v=a+T*o,b=e*Math.cos(v),E=Math.sqrt(e*e-b*b),m=0;h===0&&a===0?m=.5/t:h===i&&l===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){let N=M/t,C=s+N*r;d.x=-E*Math.cos(C),d.y=b,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),x.push(N+m,1-T),S.push(c++)}f.push(S)}for(let h=0;h<i;h++)for(let S=0;S<t;S++){let T=f[h][S+1],v=f[h][S],b=f[h+1][S],E=f[h+1][S+1];(h!==0||a>0)&&p.push(T,v,E),(h!==i-1||l<Math.PI)&&p.push(v,b,E)}this.setIndex(p),this.setAttribute("position",new ot(g,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bn=class n extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new V,p=new V,g=new V;for(let y=0;y<=i;y++){let x=a+y/i*o;for(let h=0;h<=s;h++){let S=h/s*r;p.x=(e+t*Math.cos(x))*Math.cos(S),p.y=(e+t*Math.cos(x))*Math.sin(S),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),u.x=e*Math.cos(S),u.y=e*Math.sin(S),g.subVectors(p,u).normalize(),f.push(g.x,g.y,g.z),d.push(h/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let x=1;x<=s;x++){let h=(s+1)*y+x-1,S=(s+1)*(y-1)+x-1,T=(s+1)*(y-1)+x,v=(s+1)*y+x;l.push(h,S,v),l.push(S,T,v)}this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(f,3)),this.setAttribute("uv",new ot(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var kn=class n extends Ct{constructor(e=new mo(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,l=new V,c=new Ee,f=new V,d=[],u=[],p=[],g=[];y(),this.setIndex(g),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(p,2));function y(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),S(),h()}function x(T){f=e.getPointAt(T/t,f);let v=a.normals[T],b=a.binormals[T];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,M=Math.sin(m),N=-Math.cos(m);l.x=N*v.x+M*b.x,l.y=N*v.y+M*b.y,l.z=N*v.z+M*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,d.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=t;T++)for(let v=1;v<=s;v++){let b=(s+1)*(T-1)+(v-1),E=(s+1)*T+(v-1),m=(s+1)*T+v,M=(s+1)*(T-1)+v;g.push(b,E,M),g.push(E,m,M)}}function S(){for(let T=0;T<=t;T++)for(let v=0;v<=s;v++)c.x=T/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new oc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function gr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ad(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ad(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Zn(n){let e={};for(let t=0;t<n.length;t++){let i=gr(n[t]);for(let s in i)e[s]=i[s]}return e}function ad(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ym(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ou(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ft.workingColorSpace}var ys={clone:gr,merge:Zn},Mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mm,this.fragmentShader=Sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gr(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Bt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},oa=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},tn=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ah,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new us,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cc=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hc=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ls=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:su,endingEnd:su}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ru:r=e,o=2*t-i;break;case au:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ru:a=e,l=2*i-t;break;case au:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),y=g*g,x=y*g,h=-u*x+2*u*y-u*g,S=(1+u)*x+(-1.5-2*u)*y+(-.5+u)*g+1,T=(-1-p)*x+(1.5+p)*y+.5*g,v=p*x-p*y;for(let b=0;b!==o;++b)r[b]=h*a[f+b]+S*a[c+b]+T*a[l+b]+v*a[d+b];return r}},fc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},dc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},pc=class extends Ls{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(s-t),y=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*y+a[l+x]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let y=a[c+g],x=a[l+g],h=p*u+g*2,S=d[h],T=d[h+1],v=e*u+g*2,b=f[v],E=f[v+1],m=Em(i,t,S,b,s);r[g]=tp(m,y,T,E,x)}return r}};function tp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function bm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Em(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=tp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=bm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Fl(e.settings)&&(i.settings={inTangents:Gr(e.settings.inTangents,Array),outTangents:Gr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new pc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Za:t=this.InterpolantFactoryMethodDiscrete;break;case $l:t=this.InterpolantFactoryMethodLinear;break;case zl:t=this.InterpolantFactoryMethodSmooth;break;case iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Za;case this.InterpolantFactoryMethodLinear:return $l;case this.InterpolantFactoryMethodSmooth:return zl;case this.InterpolantFactoryMethodBezier:return iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Fl(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Fl(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(_t("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(_t("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){_t("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){_t("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&f0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){_t("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let y=t[d+g];if(y!==t[u+g]||y!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Fl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ld(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=$l;var Ds=class extends hi{constructor(e,t,i){super(e,t,i)}};Ds.prototype.ValueTypeName="bool";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Za;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};mc.prototype.ValueTypeName="color";var gc=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};gc.prototype.ValueTypeName="number";var xc=class extends Ls{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yo=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};yo.prototype.ValueTypeName="quaternion";yo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends hi{constructor(e,t,i){super(e,t,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Za;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends hi{constructor(e,t,i,s){super(e,t,i,s)}};_c.prototype.ValueTypeName="vector";var vc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},np=new vc,yc=class{constructor(e){this.manager=e!==void 0?e:np,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};yc.DEFAULT_MATERIAL_NAME="__DEFAULT";var la=class extends zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ms=class extends la{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},nu=new Bt,cd=new V,hd=new V,Mo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cd.setFromMatrixPosition(e.matrixWorld),t.position.copy(cd),hd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){nu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(nu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Yr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Bl=new V,Ol=new qn,Fi=new V,So=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Bl,Ol,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Ol,Fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Bl,Ol,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Bl,Ol,Fi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Rs=new V,ud=new Ee,fd=new Ee,yn=class extends So{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z),Rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rs.x,Rs.y).multiplyScalar(-e/Rs.z)}getViewSize(e,t){return this.getViewBounds(e,ud,fd),t.subVectors(fd,ud)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Wa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var uu=class extends Mo{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Yn=class extends la{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},hr=class extends So{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},fu=class extends Mo{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends la{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Vr=-90,Wr=1,ca=class extends zn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Vr,Wr,e,t);s.layers=this.layers,this.add(s);let r=new yn(Vr,Wr,e,t);r.layers=this.layers,this.add(r);let a=new yn(Vr,Wr,e,t);a.layers=this.layers,this.add(a);let o=new yn(Vr,Wr,e,t);o.layers=this.layers,this.add(o);let l=new yn(Vr,Wr,e,t);l.layers=this.layers,this.add(l);let c=new yn(Vr,Wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Yr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Mc=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tm(){this._document.hidden===!1&&this.reset()}var Hu="\\[\\]\\.:\\/",wm=new RegExp("["+Hu+"]","g"),zu="[^"+Hu+"]",Am="[^"+Hu.replace("\\.","")+"]",Rm=/((?:WC+[\/:])*)/.source.replace("WC",zu),Cm=/(WCOD+)?/.source.replace("WCOD",Am),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Im=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Lm=new RegExp("^"+Rm+Cm+Pm+Im+"$"),Dm=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],du=class{constructor(e,t,i){let s=i||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},cn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Lm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(i)||Hl.includes(t.objectIndex)||Hl.includes(s)||Hl.includes(r)){_t("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){_t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){_t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){_t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){_t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){_t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){_t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;_t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){_t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){_t("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=du;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var py=new Float32Array(1);var pu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function ku(n,e,t,i){let s=Nm(i);switch(t){case Au:return n*e;case wc:return n*e/s.components*s.byteLength;case Ac:return n*e/s.components*s.byteLength;case Bs:return n*e*2/s.components*s.byteLength;case Rc:return n*e*2/s.components*s.byteLength;case Ru:return n*e*3/s.components*s.byteLength;case Li:return n*e*4/s.components*s.byteLength;case Cc:return n*e*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Dc:return Math.max(n,16)*Math.max(e,8)/4;case Pc:case Lc:return Math.max(n,8)*Math.max(e,8)/2;case Nc:case Uc:case Bc:case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Fo:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ih:case sh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Bo:case rh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nm(n){switch(n){case ii:case bu:return{byteLength:1,components:1};case fa:case Eu:case En:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Ii:case bc:case ti:return{byteLength:4,components:1};case Tu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ep(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Hm(n){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let d=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let y=u[p],x=u[g];x.start<=y.start+y.count+1?y.count=Math.max(y.count,x.start+x.count-y.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,y=u.length;g<y;g++){let x=u[g];n.bufferSubData(f,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,km=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,eg=`#ifdef USE_BUMPMAP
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cg=`#define PI 3.141592653589793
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
} // validated`,hg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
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
#endif`,Sg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ANISOTROPY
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
#endif`,Lg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fg=`PhysicalMaterial material;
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
#endif`,Bg=`uniform sampler2D dfgLUT;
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
}`,Og=`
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
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jg=`#if defined( USE_POINTS_UV )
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
#endif`,$g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`#ifdef USE_MORPHTARGETS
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
#endif`,nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ix=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ax=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ox=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lx=`#ifdef USE_NORMALMAP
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
#endif`,cx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,px=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_x=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ex=`float getShadowMask() {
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
}`,Tx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Ax=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rx=`#ifdef USE_SKINNING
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
#endif`,Cx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Px=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ix=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Lx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Nx=`#ifdef USE_TRANSMISSION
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ox=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zx=`uniform sampler2D t2D;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gx=`uniform float backgroundBlurriness;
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`#include <common>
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
}`,qx=`#if DEPTH_PACKING == 3200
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
}`,Yx=`#define DISTANCE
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
}`,Zx=`#define DISTANCE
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
}`,Jx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$x=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,jx=`#include <common>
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
}`,e1=`uniform vec3 diffuse;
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
}`,t1=`#define LAMBERT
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
}`,n1=`#define LAMBERT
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
}`,i1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,r1=`#define NORMAL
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
}`,a1=`#define NORMAL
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
}`,o1=`#define PHONG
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
}`,l1=`#define PHONG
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
}`,c1=`#define STANDARD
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
}`,h1=`#define STANDARD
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
}`,u1=`#define TOON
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
}`,f1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,p1=`uniform vec3 diffuse;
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
}`,m1=`#include <common>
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
}`,g1=`uniform vec3 color;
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
}`,x1=`uniform float rotation;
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
}`,_1=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:zm,alphahash_pars_fragment:km,alphamap_fragment:Gm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:Km,bsdfs:Qm,iridescence_fragment:jm,bumpmap_pars_fragment:eg,clipping_planes_fragment:tg,clipping_planes_pars_fragment:ng,clipping_planes_pars_vertex:ig,clipping_planes_vertex:sg,color_fragment:rg,color_pars_fragment:ag,color_pars_vertex:og,color_vertex:lg,common:cg,defaultnormal_vertex:hg,displacementmap_pars_vertex:ug,displacementmap_vertex:fg,emissivemap_fragment:dg,emissivemap_pars_fragment:pg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:xg,envmap_common_pars_fragment:_g,envmap_pars_fragment:vg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:Mg,fog_vertex:Sg,fog_pars_vertex:bg,fog_fragment:Eg,fog_pars_fragment:Tg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Pg,lights_toon_fragment:Lg,lights_toon_pars_fragment:Dg,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Fg,lights_physical_pars_fragment:Bg,lights_fragment_begin:Og,lights_fragment_maps:Hg,lights_fragment_end:zg,lightprobes_pars_fragment:kg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Vg,logdepthbuf_pars_vertex:Wg,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Yg,map_particle_fragment:Zg,map_particle_pars_fragment:Jg,metalnessmap_fragment:$g,metalnessmap_pars_fragment:Kg,morphinstance_vertex:Qg,morphcolor_vertex:jg,morphnormal_vertex:ex,morphtarget_pars_vertex:tx,morphtarget_vertex:nx,normal_fragment_begin:ix,normal_fragment_maps:sx,normal_pars_fragment:rx,normal_pars_vertex:ax,normal_vertex:ox,normalmap_pars_fragment:lx,clearcoat_normal_fragment_begin:cx,clearcoat_normal_fragment_maps:hx,clearcoat_pars_fragment:ux,iridescence_pars_fragment:fx,opaque_fragment:dx,packing:px,premultiplied_alpha_fragment:mx,project_vertex:gx,dithering_fragment:xx,dithering_pars_fragment:_x,roughnessmap_fragment:vx,roughnessmap_pars_fragment:yx,shadowmap_pars_fragment:Mx,shadowmap_pars_vertex:Sx,shadowmap_vertex:bx,shadowmask_pars_fragment:Ex,skinbase_vertex:Tx,skinning_pars_vertex:wx,skinning_vertex:Ax,skinnormal_vertex:Rx,specularmap_fragment:Cx,specularmap_pars_fragment:Px,tonemapping_fragment:Ix,tonemapping_pars_fragment:Lx,transmission_fragment:Dx,transmission_pars_fragment:Nx,uv_pars_fragment:Ux,uv_pars_vertex:Fx,uv_vertex:Bx,worldpos_vertex:Ox,background_vert:Hx,background_frag:zx,backgroundCube_vert:kx,backgroundCube_frag:Gx,cube_vert:Vx,cube_frag:Wx,depth_vert:Xx,depth_frag:qx,distance_vert:Yx,distance_frag:Zx,equirect_vert:Jx,equirect_frag:$x,linedashed_vert:Kx,linedashed_frag:Qx,meshbasic_vert:jx,meshbasic_frag:e1,meshlambert_vert:t1,meshlambert_frag:n1,meshmatcap_vert:i1,meshmatcap_frag:s1,meshnormal_vert:r1,meshnormal_frag:a1,meshphong_vert:o1,meshphong_frag:l1,meshphysical_vert:c1,meshphysical_frag:h1,meshtoon_vert:u1,meshtoon_frag:f1,points_vert:d1,points_frag:p1,shadow_vert:m1,shadow_frag:g1,sprite_vert:x1,sprite_frag:_1},ko=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new oo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:gs});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===pr&&(t.minFilter=ei),new ca(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},hh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ca(1,10,null),this._boxMesh=new Ge(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===xs||e.mapping===Fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uh(n,e,t){return new ko(n,{minFilter:pr,generateMipmaps:e,type:En,colorSpace:Ja,depthBuffer:t})}function ga(n,e,t){return new en({name:n,uniforms:e,vertexShader:Dt.cube_vert,fragmentShader:t,side:Fn,blending:gs,depthTest:!1,depthWrite:!1})}function ip(n){return ga(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sp(n){return ga(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var v1=256,rp=256,y1=512,Wu=class{constructor(e){this._cubeMapGenerator=new hh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Oo(6/r),16),v1),o=Math.min(2*a,rp),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=uh(a,!1,!1),i.texture.minFilter=ei);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=M1());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===xs||e.mapping===Fs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Oo(s),rp),y1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function M1(){return ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var je={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Zi={basic:{uniforms:Zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Zn([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Zn([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Zn([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new De(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Zn([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Zn([je.points,je.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Zn([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Zn([je.common,je.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Zn([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Zn([je.sprite,je.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distance:{uniforms:Zn([je.common,je.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distance_vert,fragmentShader:Dt.distance_frag},shadow:{uniforms:Zn([je.lights,je.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};Zi.physical={uniforms:Zn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var lh={r:0,b:0,g:0},S1=new Bt,Tp=new bt;Tp.set(-1,0,0,0,1,0,0,0,1);function b1(n,e,t,i,s,r){let a=new De(0),o=s===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,g=null;function y(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let m=E.mapping;(m===xs||m===Fs||m===Po||m===Io)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(b):E=e.get(E)}return E}function x(b){let E=b.background,m=p.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(b,m));let M=b.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==M){let N=E.image;if(!(N&&(E.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;g===null&&(g=new Wu(n)),m.renderTarget=g.fromTexture(E,M,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function h(b){let E=!1,m=y(b);m===null?T(a,o):m&&m.isColor&&(T(m,1),E=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(b,E){let m=y(E);m&&m.isCubeTexture?(c===void 0&&(c=new Ge(new Cn(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:gr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,N,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S1.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tp),c.material.toneMapped=Ft.getTransfer(m.colorSpace)!==Yt,(f!==m||d!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=m,d=m.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Ge(new qt(2,2),new en({name:"BackgroundMaterial",uniforms:gr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ft.getTransfer(m.colorSpace)!==Yt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||d!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=m,d=m.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,E){b.getRGB(lh,Ou(n)),t.buffers.color.setClear(lh.r,lh.g,lh.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:h,addToRenderList:S,dispose:v}}function E1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(B,I,P,U,G){let J=!1,X=d(B,U,P,I);r!==X&&(r=X,c(r.object)),J=p(B,U,P,G),J&&g(B,U,P,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(B,I,P,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(B){return n.bindVertexArray(B)}function f(B){return n.deleteVertexArray(B)}function d(B,I,P,U){let G=U.wireframe===!0,J=i[I.id];J===void 0&&(J={},i[I.id]=J);let X=B.isInstancedMesh===!0?B.id:0,ae=J[X];ae===void 0&&(ae={},J[X]=ae);let ie=ae[P.id];ie===void 0&&(ie={},ae[P.id]=ie);let oe=ie[G];return oe===void 0&&(oe=u(l()),ie[G]=oe),oe}function u(B){let I=[],P=[],U=[];for(let G=0;G<t;G++)I[G]=0,P[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:U,object:B,attributes:{},index:null}}function p(B,I,P,U){let G=r.attributes,J=I.attributes,X=0,ae=P.getAttributes();for(let ie in ae)if(ae[ie].location>=0){let be=G[ie],we=J[ie];if(we===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(we=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(we=B.instanceColor)),be===void 0||be.attribute!==we||we&&be.data!==we.data)return!0;X++}return r.attributesNum!==X||r.index!==U}function g(B,I,P,U){let G={},J=I.attributes,X=0,ae=P.getAttributes();for(let ie in ae)if(ae[ie].location>=0){let be=J[ie];be===void 0&&(ie==="instanceMatrix"&&B.instanceMatrix&&(be=B.instanceMatrix),ie==="instanceColor"&&B.instanceColor&&(be=B.instanceColor));let we={};we.attribute=be,be&&be.data&&(we.data=be.data),G[ie]=we,X++}r.attributes=G,r.attributesNum=X,r.index=U}function y(){let B=r.newAttributes;for(let I=0,P=B.length;I<P;I++)B[I]=0}function x(B){h(B,0)}function h(B,I){let P=r.newAttributes,U=r.enabledAttributes,G=r.attributeDivisors;P[B]=1,U[B]===0&&(n.enableVertexAttribArray(B),U[B]=1),G[B]!==I&&(n.vertexAttribDivisor(B,I),G[B]=I)}function S(){let B=r.newAttributes,I=r.enabledAttributes;for(let P=0,U=I.length;P<U;P++)I[P]!==B[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function T(B,I,P,U,G,J,X){X===!0?n.vertexAttribIPointer(B,I,P,G,J):n.vertexAttribPointer(B,I,P,U,G,J)}function v(B,I,P,U){y();let G=U.attributes,J=P.getAttributes(),X=I.defaultAttributeValues;for(let ae in J){let ie=J[ae];if(ie.location>=0){let oe=G[ae];if(oe===void 0&&(ae==="instanceMatrix"&&B.instanceMatrix&&(oe=B.instanceMatrix),ae==="instanceColor"&&B.instanceColor&&(oe=B.instanceColor)),oe!==void 0){let be=oe.normalized,we=oe.itemSize,Ze=e.get(oe);if(Ze===void 0)continue;let fe=Ze.buffer,Re=Ze.type,Ue=Ze.bytesPerElement,$e=Re===n.INT||Re===n.UNSIGNED_INT||oe.gpuType===bc;if(oe.isInterleavedBufferAttribute){let He=oe.data,nt=He.isInterleavedBuffer===!0?He.stride:He.itemSize,It=oe.offset;if(He.isInstancedInterleavedBuffer||He.isInstancedBufferAttribute){for(let H=0;H<ie.locationSize;H++)h(ie.location+H,He.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=He.meshPerAttribute*He.count)}else for(let H=0;H<ie.locationSize;H++)x(ie.location+H);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let H=0;H<ie.locationSize;H++)T(ie.location+H,we/ie.locationSize,Re,be,nt*Ue,(It+we/ie.locationSize*H)*Ue,$e)}else{if(oe.isInstancedBufferAttribute){for(let He=0;He<ie.locationSize;He++)h(ie.location+He,oe.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let He=0;He<ie.locationSize;He++)x(ie.location+He);n.bindBuffer(n.ARRAY_BUFFER,fe);for(let He=0;He<ie.locationSize;He++)T(ie.location+He,we/ie.locationSize,Re,be,we*Ue,we/ie.locationSize*He*Ue,$e)}}else if(X!==void 0){let be=X[ae];if(be!==void 0)switch(be.length){case 2:n.vertexAttrib2fv(ie.location,be);break;case 3:n.vertexAttrib3fv(ie.location,be);break;case 4:n.vertexAttrib4fv(ie.location,be);break;default:n.vertexAttrib1fv(ie.location,be)}}}}S()}function b(){N();for(let B in i){let I=i[B];for(let P in I){let U=I[P];for(let G in U){let J=U[G];for(let X in J)f(J[X].object),delete J[X];delete U[G]}}delete i[B]}}function E(B){if(i[B.id]===void 0)return;let I=i[B.id];for(let P in I){let U=I[P];for(let G in U){let J=U[G];for(let X in J)f(J[X].object),delete J[X];delete U[G]}}delete i[B.id]}function m(B){for(let I in i){let P=i[I];for(let U in P){let G=P[U];if(G[B.id]===void 0)continue;let J=G[B.id];for(let X in J)f(J[X].object),delete J[X];delete G[B.id]}}}function M(B){for(let I in i){let P=i[I],U=B.isInstancedMesh===!0?B.id:0,G=P[U];if(G!==void 0){for(let J in G){let X=G[J];for(let ae in X)f(X[ae].object),delete X[ae];delete G[J]}delete P[U],Object.keys(P).length===0&&delete i[I]}}}function N(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:x,disableUnusedAttributes:S}}function T1(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function w1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Li&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let M=m===En&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ii&&m!==ti&&!M&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(mt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:v,maxSamples:b,samples:E}}function A1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new wi,o=new bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,x=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!x)r?f(null):c();else{let S=r?0:i,T=S*4,v=h.clippingState||null;l.value=v,v=f(g,u,T,p);for(let b=0;b!==T;++b)v[b]=t[b];h.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let y=d!==null?d.length:0,x=null;if(y!==0){if(x=l.value,g!==!0||x===null){let h=p+y*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<h)&&(x=new Float32Array(h));for(let T=0,v=p;T!==y;++T,v+=4)a.copy(d[T]).applyMatrix4(S,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,x}}var ap=256,R1=3,C1=20,wp=256,Ap=16,P1=3,I1=new V,L1=new De,ma=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=I1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(L1));let x=new ca(i,s,f);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=y,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ap,Oo(e))}_fromTexture(e,t){e.mapping===xs||e.mapping===Fs?this._setSize(e.image.length===0?ap:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=uh(e,!1,!1),i=Math.log2(e)-R1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=D1(),this._integrationMaterial=N1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ap);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-P1)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(wp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=U1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function D1(){return ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${wp}u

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
	`)}function N1(){return ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ap}},`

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
	`)}function U1(){return ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C1}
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
	`)}function F1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Po||p===Io)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let y=new ko(g.height);return y.fromEquirectangularTexture(n,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===Po||p===Io,y=p===xs||p===Fs;if(g||y){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new ma(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let S=u.image;return g&&S&&S.height>0||y&&S&&l(S)?(i===null&&(i=new ma(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,p){return p===Po?u.mapping=xs:p===Io&&(u.mapping=Fs),u}function l(u){let p=0,g=6;for(let y=0;y<g;y++)u[y]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function B1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Oi("WebGLRenderer: "+i+" extension not supported."),s}}}function O1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function f(g){let y=g.attributes;for(let x in y)e.update(y[x],n.ARRAY_BUFFER)}function d(g){let y=g.index,x=g.attributes.position,h=0;if(x===void 0)return;let S=y!==null?y.count:x.count-1,T=x.count>=65535?rr:sr,v=new T(Math.ceil(S/3)*6,1),b=v.array;if(y!==null){let m=y.array;h=y.version;for(let M=0,N=0;M<S;M+=3){let C=m[M+0],B=m[M+1],I=m[M+2];b[N++]=C,b[N++]=B,b[N++]=B,b[N++]=I,b[N++]=I,b[N++]=C}}else{h=x.version;for(let m=0,M=0;m<S;m+=3){let N=m+0,C=m+1,B=m+2;b[M++]=N,b[M++]=C,b[M++]=C,b[M++]=B,b[M++]=B,b[M++]=N}}v.version=h;let E=r.get(g);E&&e.remove(E),r.set(g,v)}function u(g){let y=r.get(g);if(y){let x=g.index;x!==null&&y.version<x.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let y=s[g].deref();y!==void 0&&l(y)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function z1(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let y=0;for(let x=0;x<p;x++)y+=u[x];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function k1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:_t("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function G1(n,e,t){let i=new WeakMap,s=new sn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let N=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),y===!0&&(T=3);let v=o.attributes.position.count*T,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*d),m=new ja(E,v,b,d);m.type=ti,m.needsUpdate=!0;let M=T*4;for(let C=0;C<d;C++){let B=x[C],I=h[C],P=S[C],U=v*b*4*C;for(let G=0;G<B.count;G++){let J=G*M;p===!0&&(s.fromBufferAttribute(B,G),E[U+J+0]=s.x,E[U+J+1]=s.y,E[U+J+2]=s.z,E[U+J+3]=0),g===!0&&(s.fromBufferAttribute(I,G),E[U+J+4]=s.x,E[U+J+5]=s.y,E[U+J+6]=s.z,E[U+J+7]=0),y===!0&&(s.fromBufferAttribute(P,G),E[U+J+8]=s.x,E[U+J+9]=s.y,E[U+J+10]=s.z,E[U+J+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new Ee(v,b)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function V1(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var W1={[Eo]:"LINEAR_TONE_MAPPING",[To]:"REINHARD_TONE_MAPPING",[wo]:"CINEON_TONE_MAPPING",[Ao]:"ACES_FILMIC_TONE_MAPPING",[Co]:"AGX_TONE_MAPPING",[dr]:"NEUTRAL_TONE_MAPPING",[Ro]:"CUSTOM_TONE_MAPPING"};function X1(n,e,t,i,s,r){let a=new _n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ct;f.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new ot([0,2,0,0,2,0],2));let d=new oa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ge(f,d),p=new hr(-1,1,1,-1,0,1),g=null,y=null,x=!1,h,S=null,T=[],v=!1,b=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let M=0;M<T.length;M++){let N=T[M];N.setSize&&N.setSize(E,m)}},this.setEffects=function(E){T=E,v=T.length>0&&T[0].isRenderPass===!0;let m=a.width,M=a.height;T.length>0&&o===null&&(o=new _n(m,M,{type:En,depthBuffer:!1,stencilBuffer:!1}),l=new _n(m,M,{type:En,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&T.some(C=>C.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new fs(m,M),r===!0&&(c.format=qi,c.type=mr)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let C=0;C<T.length;C++){let B=T[C];B.setSize&&B.setSize(m,M),N&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(E,m){if(x||E.toneMapping===Xi&&T.length===0)return!1;if(S=m,m!==null){let M=m.width,N=m.height;(a.width!==M||a.height!==N)&&this.setSize(M,N)}return v===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=Xi,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=h,x=!0;let m=performance.now(),M=(m-b)/1e3;b=m;let N=a,C=o;for(let B=0;B<T.length;B++){let I=T[B];I.enabled!==!1&&(I.render(E,C,N,M),I.needsSwap!==!1&&(N=C,C=C===o?l:o))}if(g!==E.outputColorSpace||y!==E.toneMapping){g=E.outputColorSpace,y=E.toneMapping,d.defines={},Ft.getTransfer(g)===Yt&&(d.defines.SRGB_TRANSFER="");let B=W1[y];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=N.texture,E.setRenderTarget(S),E.render(u,p),S=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var Rp=new Mn,Cp=new fs(1,1),Pp=new lo(1),Ip=new ja,Lp=new jl,Dp=new oo,op=[],lp=[],cp=new Float32Array(16),hp=new Float32Array(9),up=new Float32Array(4);function xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=op[s];if(r===void 0&&(r=new Float32Array(s),op[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function In(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function dh(n,e){let t=lp[e];t===void 0&&(t=new Int32Array(e),lp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function q1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Y1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2fv(this.addr,e),Ln(t,e)}}function Z1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;n.uniform3fv(this.addr,e),Ln(t,e)}}function J1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4fv(this.addr,e),Ln(t,e)}}function $1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;up.set(i),n.uniformMatrix2fv(this.addr,!1,up),Ln(t,i)}}function K1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;hp.set(i),n.uniformMatrix3fv(this.addr,!1,hp),Ln(t,i)}}function Q1(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(In(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(In(t,i))return;cp.set(i),n.uniformMatrix4fv(this.addr,!1,cp),Ln(t,i)}}function j1(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2iv(this.addr,e),Ln(t,e)}}function t_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3iv(this.addr,e),Ln(t,e)}}function n_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4iv(this.addr,e),Ln(t,e)}}function i_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;n.uniform2uiv(this.addr,e),Ln(t,e)}}function r_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;n.uniform3uiv(this.addr,e),Ln(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;n.uniform4uiv(this.addr,e),Ln(t,e)}}function ph(n){return n.version===0&&(n.compareFunction=Iu,n.needsUpdate=!0),n}function o_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ph(Cp):r=Rp,t.setTexture2D(e||r,s)}function l_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Lp,s)}function c_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ph(Pp):r=Dp,t.setTextureCube(e||r,s)}function h_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Ip,s)}function u_(n){switch(n){case 5126:return q1;case 35664:return Y1;case 35665:return Z1;case 35666:return J1;case 35674:return $1;case 35675:return K1;case 35676:return Q1;case 5124:case 35670:return j1;case 35667:case 35671:return e_;case 35668:case 35672:return t_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}function f_(n,e){n.uniform1fv(this.addr,e)}function d_(n,e){let t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function p_(n,e){let t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function m_(n,e){let t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function g_(n,e){let t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function x_(n,e){let t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function __(n,e){let t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function v_(n,e){n.uniform1iv(this.addr,e)}function y_(n,e){n.uniform2iv(this.addr,e)}function M_(n,e){n.uniform3iv(this.addr,e)}function S_(n,e){n.uniform4iv(this.addr,e)}function b_(n,e){n.uniform1uiv(this.addr,e)}function E_(n,e){n.uniform2uiv(this.addr,e)}function T_(n,e){n.uniform3uiv(this.addr,e)}function w_(n,e){n.uniform4uiv(this.addr,e)}function A_(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ph(Cp):a=Rp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function R_(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lp,r[a])}function C_(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ph(Pp):a=Dp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function P_(n,e,t){let i=this.cache,s=e.length,r=dh(t,s);In(i,r)||(n.uniform1iv(this.addr,r),Ln(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ip,r[a])}function I_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return E_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return P_}}var Xu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u_(t.type)}},qu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=I_(t.type)}},Yu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function fp(n,e){n.seq.push(e),n.map[e.id]=e}function L_(n,e,t){let i=n.name,s=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){fp(t,c===void 0?new Xu(o,n,e):new qu(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Yu(o),fp(t,d)),t=d}}}var pa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);L_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function dp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var D_=37297,N_=0;function U_(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var pp=new bt;function F_(n){Ft._getMatrix(pp,Ft.workingColorSpace,n);let e=`mat3( ${pp.elements.map(t=>t.toFixed(4))} )`;switch(Ft.getTransfer(n)){case $a:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function mp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(n.getShaderSource(e),o)}else return r}function B_(n,e){let t=F_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var O_={[Eo]:"Linear",[To]:"Reinhard",[wo]:"Cineon",[Ao]:"ACESFilmic",[Co]:"AgX",[dr]:"Neutral",[Ro]:"Custom"};function H_(n,e){let t=O_[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ch=new V;function z_(){Ft.getLuminanceCoefficients(ch);let n=ch.x.toFixed(4),e=ch.y.toFixed(4),t=ch.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function G_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function V_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zo(n){return n!==""}function gp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zu(n){return n.replace(W_,X_)}function X_(n,e){let t=Dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zu(t)}var q_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(n){return n.replace(q_,Y_)}function Y_(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vp(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Z_={[ur]:"SHADOWMAP_TYPE_PCF",[ha]:"SHADOWMAP_TYPE_VSM"};function J_(n){return Z_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $_={[Fs]:"ENVMAP_MODE_REFRACTION"};function K_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":$_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q_={[yu]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function j_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Q_[n.combine]||"ENVMAP_BLENDING_NONE"}function ev(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=J_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=K_(t),d=j_(t),u=k_(t),p=G_(r),g=s.createProgram(),y,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zo).join(`
`),y.length>0&&(y+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(zo).join(`
`),x.length>0&&(x+=`
`)):(y=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),x=[vp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xi?"#define TONE_MAPPING":"",t.toneMapping!==Xi?Dt.tonemapping_pars_fragment:"",t.toneMapping!==Xi?H_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,B_("linearToOutputTexel",t.outputColorSpace),z_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),a=Zu(a),a=gp(a,t),a=xp(a,t),o=Zu(o),o=gp(o,t),o=xp(o,t),a=_p(a),o=_p(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,x=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let S=h+y+a,T=h+x+o,v=dp(s,s.VERTEX_SHADER,S),b=dp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,v),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(b)||"",U=B.trim(),G=I.trim(),J=P.trim(),X=!0,ae=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,b);else{let ie=mp(s,v,"vertex"),oe=mp(s,b,"fragment");_t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+ie+`
`+oe)}else U!==""?mt("WebGLProgram: Program Info Log:",U):(G===""||J==="")&&(ae=!1);ae&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:G,prefix:y},fragmentShader:{log:J,prefix:x}})}s.deleteShader(v),s.deleteShader(b),m=new pa(s,g),M=V_(s,g)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,D_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=b,this}var tv=0,Ju=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new $u(e),t.set(e,i)),i}},$u=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function nv(n){return n===Bs||n===Fo||n===Bo}function iv(n,e,t,i,s,r){let a=new eo,o=new Ju,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,M,N,C,B,I){let P=C.fog,U=B.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,X=e.get(m.envMap||G,J),ae=u[m.type],ie=i.precision;m.precision!==null&&(ie=i.getMaxPrecision(m.precision),ie!==m.precision&&mt("WebGLProgram.getParameters:",m.precision,"not supported, using",ie,"instead."));let oe=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,be=oe!==void 0?oe.length:0,we=0;U.morphAttributes.position!==void 0&&(we=1),U.morphAttributes.normal!==void 0&&(we=2),U.morphAttributes.color!==void 0&&(we=3);let Ze,fe,Re,Ue;if(ae){let Ye=Zi[ae];Ze=Ye.vertexShader,fe=Ye.fragmentShader}else{Ze=m.vertexShader,fe=m.fragmentShader;let Ye=o.getVertexShaderStage(m),At=o.getFragmentShaderStage(m);o.update(m,Ye,At),Re=Ye.id,Ue=At.id}let $e=n.getRenderTarget(),He=n.state.buffers.depth.getReversed(),nt=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,H=!!m.map,W=!!m.matcap,me=!!X,ee=me&&X.isPMREMTexture===!0,K=!!m.aoMap,k=!!m.lightMap,ne=!!m.bumpMap&&m.wireframe===!1,q=!!m.normalMap,te=!!m.displacementMap,le=!!m.emissiveMap,_e=!!m.metalnessMap,Ne=!!m.roughnessMap,it=m.anisotropy>0,Q=m.clearcoat>0,Kt=m.diffuseRoughness>0,Pt=m.dispersion>0,Qt=m.retroreflectivity>0,Be=m.iridescence>0,on=m.sheen>0,Je=m.transmission>0,Qe=it&&!!m.anisotropyMap,D=Q&&!!m.clearcoatMap,A=Q&&!!m.clearcoatNormalMap,ce=Q&&!!m.clearcoatRoughnessMap,Ie=Kt&&!!m.diffuseRoughnessMap,ue=Be&&!!m.iridescenceMap,ze=Be&&!!m.iridescenceThicknessMap,Ve=on&&!!m.sheenColorMap,ve=on&&!!m.sheenRoughnessMap,Se=!!m.specularMap,ke=!!m.specularColorMap,st=!!m.specularIntensityMap,Z=Je&&!!m.transmissionMap,ye=Je&&!!m.thicknessMap,Ae=!!m.gradientMap,Fe=!!m.alphaMap,Xe=m.alphaTest>0,qe=!!m.alphaHash,gt=!!m.extensions,Ce=Xi;m.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(Ce=n.toneMapping);let wt=ee?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,at={shaderID:ae,shaderType:m.type,shaderName:m.name,vertexShader:Ze,fragmentShader:fe,defines:m.defines,customVertexShaderID:Re,customFragmentShaderID:Ue,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:ie,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:nt,instancingColor:nt&&B.instanceColor!==null,instancingMorph:nt&&B.morphTexture!==null,outputColorSpace:$e===null?n.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:Ft.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:H,matcap:W,envMap:me,envMapMode:me&&X.mapping,envMapPMREM:ee,envMapMaxLod:ee?wt.length-1:null,envMapSize:ee?wt[0].width:null,aoMap:K,lightMap:k,bumpMap:ne,normalMap:q,displacementMap:te,emissiveMap:le,normalMapObjectSpace:q&&m.normalMapType===Od,normalMapTangentSpace:q&&m.normalMapType===ah,packedNormalMap:q&&m.normalMapType===ah&&nv(m.normalMap.format),metalnessMap:_e,roughnessMap:Ne,anisotropy:it,anisotropyMap:Qe,clearcoat:Q,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:ce,diffuseRoughness:Kt,diffuseRoughnessMap:Ie,dispersion:Pt,retroreflection:Qt,iridescence:Be,iridescenceMap:ue,iridescenceThicknessMap:ze,sheen:on,sheenColorMap:Ve,sheenRoughnessMap:ve,specularMap:Se,specularColorMap:ke,specularIntensityMap:st,transmission:Je,transmissionMap:Z,thicknessMap:ye,gradientMap:Ae,opaque:m.transparent===!1&&m.blending===ua&&m.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Xe,alphaHash:qe,combine:m.combine,mapUv:H&&p(m.map.channel),aoMapUv:K&&p(m.aoMap.channel),lightMapUv:k&&p(m.lightMap.channel),bumpMapUv:ne&&p(m.bumpMap.channel),normalMapUv:q&&p(m.normalMap.channel),displacementMapUv:te&&p(m.displacementMap.channel),emissiveMapUv:le&&p(m.emissiveMap.channel),metalnessMapUv:_e&&p(m.metalnessMap.channel),roughnessMapUv:Ne&&p(m.roughnessMap.channel),anisotropyMapUv:Qe&&p(m.anisotropyMap.channel),clearcoatMapUv:D&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ce&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ie&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(m.sheenRoughnessMap.channel),specularMapUv:Se&&p(m.specularMap.channel),specularColorMapUv:ke&&p(m.specularColorMap.channel),specularIntensityMapUv:st&&p(m.specularIntensityMap.channel),transmissionMapUv:Z&&p(m.transmissionMap.channel),thicknessMapUv:ye&&p(m.thicknessMap.channel),alphaMapUv:Fe&&p(m.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(q||it),vertexNormals:!!U.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!U.attributes.uv&&(H||Fe),fog:!!P,useFog:m.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||U.attributes.normal===void 0&&q===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:He,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:we,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(Ye=>Ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ce,decodeVideoTexture:H&&m.map.isVideoTexture===!0&&Ft.getTransfer(m.map.colorSpace)===Yt,decodeVideoTextureEmissive:le&&m.emissiveMap.isVideoTexture===!0&&Ft.getTransfer(m.emissiveMap.colorSpace)===Yt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ot,flipSided:m.side===Fn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:gt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&m.extensions.multiDraw===!0||It)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function y(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)M.push(N),M.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(x(M,m),h(M,m)),M.push(m.customProgramCacheKey),M.join()}function x(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function h(m,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let M=u[m.type],N;if(M){let C=Zi[M];N=ys.clone(C.uniforms)}else N=m.uniforms;return N}function T(m,M){let N=f.get(M);return N!==void 0?++N.usedTimes:(N=new ev(n,M,m,s),c.push(N),f.set(M,N)),N}function v(m){if(--m.usedTimes===0){let M=c.indexOf(m);c[M]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:S,acquireProgram:T,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function sv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function rv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function yp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Mp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,y,x,h){let S=n[e];return S===void 0?(S={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:x,group:h},n[e]=S):(S.id=u.id,S.object=u,S.geometry=p,S.material=g,S.materialVariant=a(u),S.groupOrder=y,S.renderOrder=u.renderOrder,S.z=x,S.group=h),e++,S}function l(u,p,g,y,x,h,S){S.reversedDepth===!0&&(x=-x);let T=o(u,p,g,y,x,h);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,p,g,y,x,h){let S=o(u,p,g,y,x,h);g.transmission>0?i.unshift(S):g.transparent===!0?s.unshift(S):t.unshift(S)}function f(u,p){t.length>1&&t.sort(u||rv),i.length>1&&i.sort(p||yp),s.length>1&&s.sort(p||yp)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function av(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Mp,n.set(i,[a])):s>=r.length?(a=new Mp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function ov(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new De};break;case"SpotLight":t={position:new V,direction:new V,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function lv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var cv=0;function hv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function uv(n){let e=new ov,t=lv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Bt,a=new Bt;function o(c){let f=0,d=0,u=0,p=0,g=0,y=0,x=0,h=0,S=0,T=0,v=0,b=0,E=0,m=0,M=0,N=0;c.sort(hv);for(let B=0,I=c.length;B<I;B++){let P=c[B],U=P.color,G=P.intensity,J=P.distance,X=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Bs?X=P.shadow.map.texture:X=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=U.r*G,d+=U.g*G,u+=U.b*G;else if(P.isSunLight){let ae=e.get(P);if(ae.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ie=P.shadow,oe=t.get(P);oe.shadowIntensity=ie.intensity,oe.shadowBias=ie.bias,oe.shadowNormalBias=ie.normalBias,oe.shadowRadius=ie.radius,oe.shadowMapSize.copy(ie.mapSize).multiply(ie.getFrameExtents()),i.sunShadow[g]=oe,i.sunShadowMap[g]=X;let be=ie.getViewportCount();for(let we=0;we<be;we++)i.sunShadowMatrix[y+we]=ie.getMatrix(we),i.sunShadowCascade[y+we]=ie._cascadeData[we];y+=be,g++}i.sun[p]=ae,p++}else if(P.isDirectionalLight){let ae=e.get(P);if(ae.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let ie=P.shadow,oe=t.get(P);oe.shadowIntensity=ie.intensity,oe.shadowBias=ie.bias,oe.shadowNormalBias=ie.normalBias,oe.shadowRadius=ie.radius,oe.shadowMapSize=ie.mapSize,i.directionalShadow[x]=oe,i.directionalShadowMap[x]=X,i.directionalShadowMatrix[x]=P.shadow.matrix,b++}i.directional[x]=ae,x++}else if(P.isSpotLight){let ae=e.get(P);ae.position.setFromMatrixPosition(P.matrixWorld),ae.color.copy(U).multiplyScalar(G),ae.distance=J,ae.coneCos=Math.cos(P.angle),ae.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),ae.decay=P.decay,i.spot[S]=ae;let ie=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,ie.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[S]=ie.matrix,P.castShadow){let oe=t.get(P);oe.shadowIntensity=ie.intensity,oe.shadowBias=ie.bias,oe.shadowNormalBias=ie.normalBias,oe.shadowRadius=ie.radius,oe.shadowMapSize=ie.mapSize,i.spotShadow[S]=oe,i.spotShadowMap[S]=X,m++}S++}else if(P.isRectAreaLight){let ae=e.get(P);ae.color.copy(U).multiplyScalar(G),ae.halfWidth.set(P.width*.5,0,0),ae.halfHeight.set(0,P.height*.5,0),i.rectArea[T]=ae,T++}else if(P.isPointLight){let ae=e.get(P);if(ae.color.copy(P.color).multiplyScalar(P.intensity),ae.distance=P.distance,ae.decay=P.decay,P.castShadow){let ie=P.shadow,oe=t.get(P);oe.shadowIntensity=ie.intensity,oe.shadowBias=ie.bias,oe.shadowNormalBias=ie.normalBias,oe.shadowRadius=ie.radius,oe.shadowMapSize=ie.mapSize,oe.shadowCameraNear=ie.camera.near,oe.shadowCameraFar=ie.camera.far,i.pointShadow[h]=oe,i.pointShadowMap[h]=X,i.pointShadowMatrix[h]=P.shadow.matrix,E++}i.point[h]=ae,h++}else if(P.isHemisphereLight){let ae=e.get(P);ae.skyColor.copy(P.color).multiplyScalar(G),ae.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[v]=ae,v++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=je.LTC_FLOAT_1,i.rectAreaLTC2=je.LTC_FLOAT_2):(i.rectAreaLTC1=je.LTC_HALF_1,i.rectAreaLTC2=je.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==h||C.spotLength!==S||C.rectAreaLength!==T||C.hemiLength!==v||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==E||C.numSpotShadows!==m||C.numSpotMaps!==M)&&(i.sun.length=p,i.directional.length=x,i.spot.length=S,i.rectArea.length=T,i.point.length=h,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,C.sunLength=p,C.directionalLength=x,C.pointLength=h,C.spotLength=S,C.rectAreaLength=T,C.hemiLength=v,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=E,C.numSpotShadows=m,C.numSpotMaps=M,i.version=cv++)}function l(c,f){let d=0,u=0,p=0,g=0,y=0,x=0,h=f.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let v=c[S];if(v.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),d++}else if(v.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),u++}else if(v.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),g++}else if(v.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(v.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(h),p++}else if(v.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:i}}function Sp(n){let e=new uv(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function fv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sp(n),e.set(s,[o])):r>=a.length?(o=new Sp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pv=`uniform sampler2D shadow_pass;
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
}`,mv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],gv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],bp=new Bt,Ho=new V,Vu=new V;function xv(n,e,t){let i=new Cs,s=new Ee,r=new Ee,a=new sn,o=new cc,l=new hc,c={},f=t.maxTextureSize,d={[Us]:Fn,[Fn]:Us,[Ot]:Ot},u=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:dv,fragmentShader:pv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ct;g.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ge(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let h=this.type;this.render=function(E,m,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===md&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let N=n.getRenderTarget(),C=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),I=n.state;I.setBlending(gs),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=h!==this.type;P&&m.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(G=>G.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,G=E.length;U<G;U++){let J=E[U],X=J.shadow;if(X===void 0){mt("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let ae=X.getFrameExtents();s.multiply(ae),r.copy(X.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/ae.x),s.x=r.x*ae.x,X.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/ae.y),s.y=r.y*ae.y,X.mapSize.y=r.y));let ie=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=ie,X.map===null||P===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===ha){if(J.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new _n(s.x,s.y,{format:Bs,type:En,minFilter:ei,magFilter:ei,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new fs(s.x,s.y,ti),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=zi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=xn,X.map.depthTexture.magFilter=xn}else J.isPointLight?(X.map=new ko(s.x),X.map.depthTexture=new lo(s.x,Ii)):(X.map=new _n(s.x,s.y),X.map.depthTexture=new fs(s.x,s.y,Ii)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=zi,this.type===ur?(X.map.depthTexture.compareFunction=ie?Pu:Cu,X.map.depthTexture.minFilter=ei,X.map.depthTexture.magFilter=ei):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=xn,X.map.depthTexture.magFilter=xn);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let oe=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,M);let be=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:M.layers;for(let we=0;we<oe;we++){let Ze=X.getCamera(we);if(J.isPointLight){let fe=X.camera,Re=X.matrix,Ue=J.distance||fe.far;Ue!==fe.far&&(fe.far=Ue,fe.updateProjectionMatrix()),Ho.setFromMatrixPosition(J.matrixWorld),fe.position.copy(Ho),Vu.copy(fe.position),Vu.add(mv[we]),fe.up.copy(gv[we]),fe.lookAt(Vu),fe.updateMatrixWorld(),Re.makeTranslation(-Ho.x,-Ho.y,-Ho.z),bp.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),X._frustum.setFromProjectionMatrix(bp,fe.coordinateSystem,fe.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,we),n.clear();else{we===0&&(n.setRenderTarget(X.map),n.clear());let fe=X.getViewport(we);a.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),I.viewport(a)}i=X.getFrustum(we),v(m,M,Ze,J,be,this.type)}X.isPointLightShadow!==!0&&this.type===ha&&S(X,M),X.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(N,C,B)};function S(E,m){let M=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new _n(s.x,s.y,{format:Bs,type:En}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(m,null,M,u,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(m,null,M,p,y,null)}function T(E,m,M,N){let C=null,B=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)C=B;else if(C=M.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let I=C.uuid,P=m.uuid,U=c[I];U===void 0&&(U={},c[I]=U);let G=U[P];G===void 0&&(G=C.clone(),U[P]=G,m.addEventListener("dispose",b)),C=G}if(C.visible=m.visible,C.wireframe=m.wireframe,N===ha?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let I=n.properties.get(C);I.light=M}return C}function v(E,m,M,N,C,B){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&B===ha)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let U=e.update(E),G=E.material;if(Array.isArray(G)){let J=U.groups;for(let X=0,ae=J.length;X<ae;X++){let ie=J[X],oe=G[ie.materialIndex];if(oe&&oe.visible){let be=T(E,oe,N,B);E.onBeforeShadow(n,E,m,M,U,be,ie),n.renderBufferDirect(M,null,U,be,E,ie),E.onAfterShadow(n,E,m,M,U,be,ie)}}}else if(G.visible){let J=T(E,G,N,B);E.onBeforeShadow(n,E,m,M,U,J,null),n.renderBufferDirect(M,null,U,J,E,null),E.onAfterShadow(n,E,m,M,U,J,null)}}let P=E.children;for(let U=0,G=P.length;U<G;U++)v(P[U],m,M,N,C,B)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let N=c[M],C=E.target.uuid;C in N&&(N[C].dispose(),delete N[C])}}}function _v(n,e){function t(){let Z=!1,ye=new sn,Ae=null,Fe=new sn(0,0,0,0);return{setMask:function(Xe){Ae!==Xe&&!Z&&(n.colorMask(Xe,Xe,Xe,Xe),Ae=Xe)},setLocked:function(Xe){Z=Xe},setClear:function(Xe,qe,gt,Ce,wt){wt===!0&&(Xe*=Ce,qe*=Ce,gt*=Ce),ye.set(Xe,qe,gt,Ce),Fe.equals(ye)===!1&&(n.clearColor(Xe,qe,gt,Ce),Fe.copy(ye))},reset:function(){Z=!1,Ae=null,Fe.set(-1,0,0,0)}}}function i(){let Z=!1,ye=!1,Ae=null,Fe=null,Xe=null;return{setReversed:function(qe){if(ye!==qe){let gt=e.get("EXT_clip_control");qe?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),ye=qe;let Ce=Xe;Xe=null,this.setClear(Ce)}},getReversed:function(){return ye},setTest:function(qe){qe?He(n.DEPTH_TEST):nt(n.DEPTH_TEST)},setMask:function(qe){Ae!==qe&&!Z&&(n.depthMask(qe),Ae=qe)},setFunc:function(qe){if(ye&&(qe=Zd[qe]),Fe!==qe){switch(qe){case Gl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case qr:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Fe=qe}},setLocked:function(qe){Z=qe},setClear:function(qe){Xe!==qe&&(Xe=qe,ye&&(qe=1-qe),n.clearDepth(qe))},reset:function(){Z=!1,Ae=null,Fe=null,Xe=null,ye=!1}}}function s(){let Z=!1,ye=null,Ae=null,Fe=null,Xe=null,qe=null,gt=null,Ce=null,wt=null;return{setTest:function(at){Z||(at?He(n.STENCIL_TEST):nt(n.STENCIL_TEST))},setMask:function(at){ye!==at&&!Z&&(n.stencilMask(at),ye=at)},setFunc:function(at,Ye,At){(Ae!==at||Fe!==Ye||Xe!==At)&&(n.stencilFunc(at,Ye,At),Ae=at,Fe=Ye,Xe=At)},setOp:function(at,Ye,At){(qe!==at||gt!==Ye||Ce!==At)&&(n.stencilOp(at,Ye,At),qe=at,gt=Ye,Ce=At)},setLocked:function(at){Z=at},setClear:function(at){wt!==at&&(n.clearStencil(at),wt=at)},reset:function(){Z=!1,ye=null,Ae=null,Fe=null,Xe=null,qe=null,gt=null,Ce=null,wt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],y=null,x=!1,h=null,S=null,T=null,v=null,b=null,E=null,m=null,M=new De(0,0,0),N=0,C=!1,B=null,I=null,P=null,U=null,G=null,J=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ae=0,ie=n.getParameter(n.VERSION);ie.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec(ie)[1]),X=ae>=1):ie.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),X=ae>=2);let oe=null,be={},we=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),fe=new sn().fromArray(we),Re=new sn().fromArray(Ze);function Ue(Z,ye,Ae,Fe){let Xe=new Uint8Array(4),qe=n.createTexture();n.bindTexture(Z,qe),n.texParameteri(Z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<Ae;gt++)Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Fe,0,n.RGBA,n.UNSIGNED_BYTE,Xe):n.texImage2D(ye+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Xe);return qe}let $e={};$e[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),He(n.DEPTH_TEST),a.setFunc(qr),q(!1),te(mu),He(n.CULL_FACE),k(gs);function He(Z){f[Z]!==!0&&(n.enable(Z),f[Z]=!0)}function nt(Z){f[Z]!==!1&&(n.disable(Z),f[Z]=!1)}function It(Z,ye){return Z===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===ye&&u[n.READ_FRAMEBUFFER]===ye?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ye),u[n.DRAW_FRAMEBUFFER]=ye,u[n.READ_FRAMEBUFFER]=ye,!0):u[Z]===ye?!1:(n.bindFramebuffer(Z,ye),u[Z]=ye,!0)}function H(Z){return Z===n.FRAMEBUFFER&&(Z=n.DRAW_FRAMEBUFFER),u[Z]||null}function W(Z,ye){let Ae=g,Fe=!1;if(Z){Ae=p.get(ye),Ae===void 0&&(Ae=[],p.set(ye,Ae));let Xe=Z.textures;if(Ae.length!==Xe.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let qe=0,gt=Xe.length;qe<gt;qe++)Ae[qe]=n.COLOR_ATTACHMENT0+qe;Ae.length=Xe.length,Fe=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Fe=!0);Fe&&n.drawBuffers(Ae)}function me(Z){return y!==Z?(n.useProgram(Z),y=Z,!0):!1}let ee={[fr]:n.FUNC_ADD,[xd]:n.FUNC_SUBTRACT,[_d]:n.FUNC_REVERSE_SUBTRACT};ee[vd]=n.MIN,ee[yd]=n.MAX;let K={[Md]:n.ZERO,[Sd]:n.ONE,[bd]:n.SRC_COLOR,[_u]:n.SRC_ALPHA,[Cd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[Td]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[vu]:n.ONE_MINUS_SRC_ALPHA,[Rd]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Pd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[Ld]:n.CONSTANT_ALPHA,[Dd]:n.ONE_MINUS_CONSTANT_ALPHA};function k(Z,ye,Ae,Fe,Xe,qe,gt,Ce,wt,at){if(Z===gs){x===!0&&(nt(n.BLEND),x=!1);return}if(x===!1&&(He(n.BLEND),x=!0),Z!==gd){if(Z!==h||at!==C){if((S!==fr||b!==fr)&&(n.blendEquation(n.FUNC_ADD),S=fr,b=fr),at)switch(Z){case ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFunc(n.ONE,n.ONE);break;case gu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:_t("WebGLState: Invalid blending: ",Z);break}else switch(Z){case ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case An:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case gu:_t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xu:_t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:_t("WebGLState: Invalid blending: ",Z);break}T=null,v=null,E=null,m=null,M.set(0,0,0),N=0,h=Z,C=at}return}Xe=Xe||ye,qe=qe||Ae,gt=gt||Fe,(ye!==S||Xe!==b)&&(n.blendEquationSeparate(ee[ye],ee[Xe]),S=ye,b=Xe),(Ae!==T||Fe!==v||qe!==E||gt!==m)&&(n.blendFuncSeparate(K[Ae],K[Fe],K[qe],K[gt]),T=Ae,v=Fe,E=qe,m=gt),(Ce.equals(M)===!1||wt!==N)&&(n.blendColor(Ce.r,Ce.g,Ce.b,wt),M.copy(Ce),N=wt),h=Z,C=!1}function ne(Z,ye){Z.side===Ot?nt(n.CULL_FACE):He(n.CULL_FACE);let Ae=Z.side===Fn;ye&&(Ae=!Ae),q(Ae),Z.blending===ua&&Z.transparent===!1?k(gs):k(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let Fe=Z.stencilWrite;o.setTest(Fe),Fe&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),_e(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?He(n.SAMPLE_ALPHA_TO_COVERAGE):nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(Z){B!==Z&&(Z?n.frontFace(n.CW):n.frontFace(n.CCW),B=Z)}function te(Z){Z!==dd?(He(n.CULL_FACE),Z!==I&&(Z===mu?n.cullFace(n.BACK):Z===pd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):nt(n.CULL_FACE),I=Z}function le(Z){Z!==P&&(X&&n.lineWidth(Z),P=Z)}function _e(Z,ye,Ae){Z?(He(n.POLYGON_OFFSET_FILL),(U!==ye||G!==Ae)&&(U=ye,G=Ae,a.getReversed()&&(ye=-ye,Ae=-Ae),n.polygonOffset(ye,Ae))):nt(n.POLYGON_OFFSET_FILL)}function Ne(Z){Z?He(n.SCISSOR_TEST):nt(n.SCISSOR_TEST)}function it(Z){Z===void 0&&(Z=n.TEXTURE0+J-1),oe!==Z&&(n.activeTexture(Z),oe=Z)}function Q(Z,ye,Ae){Ae===void 0&&(oe===null?Ae=n.TEXTURE0+J-1:Ae=oe);let Fe=be[Ae];Fe===void 0&&(Fe={type:void 0,texture:void 0},be[Ae]=Fe),(Fe.type!==Z||Fe.texture!==ye)&&(oe!==Ae&&(n.activeTexture(Ae),oe=Ae),n.bindTexture(Z,ye||$e[Z]),Fe.type=Z,Fe.texture=ye)}function Kt(){let Z=be[oe];Z!==void 0&&Z.type!==void 0&&(n.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function Pt(){try{n.compressedTexImage2D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function Qt(){try{n.compressedTexImage3D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function Be(){try{n.texSubImage2D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function on(){try{n.texSubImage3D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function Je(){try{n.compressedTexSubImage2D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function D(){try{n.texStorage2D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function A(){try{n.texStorage3D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function ce(){try{n.texImage2D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function Ie(){try{n.texImage3D(...arguments)}catch(Z){_t("WebGLState:",Z)}}function ue(Z){return d[Z]!==void 0?d[Z]:n.getParameter(Z)}function ze(Z,ye){d[Z]!==ye&&(n.pixelStorei(Z,ye),d[Z]=ye)}function Ve(Z){fe.equals(Z)===!1&&(n.scissor(Z.x,Z.y,Z.z,Z.w),fe.copy(Z))}function ve(Z){Re.equals(Z)===!1&&(n.viewport(Z.x,Z.y,Z.z,Z.w),Re.copy(Z))}function Se(Z,ye){let Ae=c.get(ye);Ae===void 0&&(Ae=new WeakMap,c.set(ye,Ae));let Fe=Ae.get(Z);Fe===void 0&&(Fe=n.getUniformBlockIndex(ye,Z.name),n.uniformBlockBinding(ye,Fe,Fe),Ae.set(Z,Fe))}function ke(Z,ye,Ae){let Xe=c.get(ye).get(Z);l[Xe]!==Ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Xe,Ae),l[Xe]=Ae)}function st(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},oe=null,be={},u={},l={},p=new WeakMap,g=[],y=null,x=!1,h=null,S=null,T=null,v=null,b=null,E=null,m=null,M=new De(0,0,0),N=0,C=!1,B=null,I=null,P=null,U=null,G=null,fe.set(0,0,n.canvas.width,n.canvas.height),Re.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:He,disable:nt,bindFramebuffer:It,getBoundFramebuffer:H,drawBuffers:W,useProgram:me,setBlending:k,setMaterial:ne,setFlipSided:q,setCullFace:te,setLineWidth:le,setPolygonOffset:_e,setScissorTest:Ne,activeTexture:it,bindTexture:Q,unbindTexture:Kt,compressedTexImage2D:Pt,compressedTexImage3D:Qt,texImage2D:ce,texImage3D:Ie,pixelStorei:ze,getParameter:ue,updateUBOMapping:Se,uniformBlockBinding:ke,texStorage2D:D,texStorage3D:A,texSubImage2D:Be,texSubImage3D:on,compressedTexSubImage2D:Je,compressedTexSubImage3D:Qe,scissor:Ve,viewport:ve,reset:st}}function vv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,y=new FinalizationRegistry(D=>g.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(D,A){return x?new OffscreenCanvas(D,A):Ka("canvas")}function S(D,A,ce){let Ie=1,ue=Qe(D);if((ue.width>ce||ue.height>ce)&&(Ie=ce/Math.max(ue.width,ue.height)),Ie<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ze=Math.floor(Ie*ue.width),Ve=Math.floor(Ie*ue.height);u===void 0&&(u=h(ze,Ve));let ve=A?h(ze,Ve):u;return ve.width=ze,ve.height=Ve,ve.getContext("2d").drawImage(D,0,0,ze,Ve),mt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ze+"x"+Ve+")."),ve}else return"data"in D&&mt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function T(D){return D.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){n.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(D,A,ce,Ie,ue,ze=!1){if(D!==null){if(n[D]!==void 0)return n[D];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ve;Ie&&(Ve=e.get("EXT_texture_norm16"),Ve||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=A;if(A===n.RED&&(ce===n.FLOAT&&(ve=n.R32F),ce===n.HALF_FLOAT&&(ve=n.R16F),ce===n.UNSIGNED_BYTE&&(ve=n.R8),ce===n.UNSIGNED_SHORT&&Ve&&(ve=Ve.R16_EXT),ce===n.SHORT&&Ve&&(ve=Ve.R16_SNORM_EXT)),A===n.RED_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ve=n.R8UI),ce===n.UNSIGNED_SHORT&&(ve=n.R16UI),ce===n.UNSIGNED_INT&&(ve=n.R32UI),ce===n.BYTE&&(ve=n.R8I),ce===n.SHORT&&(ve=n.R16I),ce===n.INT&&(ve=n.R32I)),A===n.RG&&(ce===n.FLOAT&&(ve=n.RG32F),ce===n.HALF_FLOAT&&(ve=n.RG16F),ce===n.UNSIGNED_BYTE&&(ve=n.RG8),ce===n.UNSIGNED_SHORT&&Ve&&(ve=Ve.RG16_EXT),ce===n.SHORT&&Ve&&(ve=Ve.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ve=n.RG8UI),ce===n.UNSIGNED_SHORT&&(ve=n.RG16UI),ce===n.UNSIGNED_INT&&(ve=n.RG32UI),ce===n.BYTE&&(ve=n.RG8I),ce===n.SHORT&&(ve=n.RG16I),ce===n.INT&&(ve=n.RG32I)),A===n.RGB_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ve=n.RGB8UI),ce===n.UNSIGNED_SHORT&&(ve=n.RGB16UI),ce===n.UNSIGNED_INT&&(ve=n.RGB32UI),ce===n.BYTE&&(ve=n.RGB8I),ce===n.SHORT&&(ve=n.RGB16I),ce===n.INT&&(ve=n.RGB32I)),A===n.RGBA_INTEGER&&(ce===n.UNSIGNED_BYTE&&(ve=n.RGBA8UI),ce===n.UNSIGNED_SHORT&&(ve=n.RGBA16UI),ce===n.UNSIGNED_INT&&(ve=n.RGBA32UI),ce===n.BYTE&&(ve=n.RGBA8I),ce===n.SHORT&&(ve=n.RGBA16I),ce===n.INT&&(ve=n.RGBA32I)),A===n.RGB&&(ce===n.UNSIGNED_SHORT&&Ve&&(ve=Ve.RGB16_EXT),ce===n.SHORT&&Ve&&(ve=Ve.RGB16_SNORM_EXT),ce===n.UNSIGNED_INT_5_9_9_9_REV&&(ve=n.RGB9_E5),ce===n.UNSIGNED_INT_10F_11F_11F_REV&&(ve=n.R11F_G11F_B10F)),A===n.RGBA){let Se=ze?$a:Ft.getTransfer(ue);ce===n.FLOAT&&(ve=n.RGBA32F),ce===n.HALF_FLOAT&&(ve=n.RGBA16F),ce===n.UNSIGNED_BYTE&&(ve=Se===Yt?n.SRGB8_ALPHA8:n.RGBA8),ce===n.UNSIGNED_SHORT&&Ve&&(ve=Ve.RGBA16_EXT),ce===n.SHORT&&Ve&&(ve=Ve.RGBA16_SNORM_EXT),ce===n.UNSIGNED_SHORT_4_4_4_4&&(ve=n.RGBA4),ce===n.UNSIGNED_SHORT_5_5_5_1&&(ve=n.RGB5_A1)}return(ve===n.R16F||ve===n.R32F||ve===n.RG16F||ve===n.RG32F||ve===n.RGBA16F||ve===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function m(D,A){let ce;return D?A===null||A===Ii||A===mr?ce=n.DEPTH24_STENCIL8:A===ti?ce=n.DEPTH32F_STENCIL8:A===fa&&(ce=n.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ii||A===mr?ce=n.DEPTH_COMPONENT24:A===ti?ce=n.DEPTH_COMPONENT32F:A===fa&&(ce=n.DEPTH_COMPONENT16),ce}function M(D,A){return T(D)===!0||D.isFramebufferTexture&&D.minFilter!==xn&&D.minFilter!==ei?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function N(D){let A=new WeakRef(D);i.get(D).__ref=A,g.add(A),y.register(D,A,A)}function C(D){let A=i.get(D).__ref;A!==void 0&&(g.delete(A),y.unregister(A))}function B(D){P(D.target)}function I(D){U(D.target)}function P(D){D.removeEventListener("dispose",B),C(D),J(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&d.delete(D)}function U(D){D.removeEventListener("dispose",I),C(D),ae(D)}function G(){for(let D of g){let A=D.deref();A!==void 0&&(A.isRenderTarget===!0?U(A):P(A))}g.clear(),d.clear()}function J(D){let A=i.get(D);if(A.__webglInit===void 0)return;let ce=D.source,Ie=p.get(ce);if(Ie){let ue=Ie[A.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&X(D),Object.keys(Ie).length===0&&p.delete(ce)}i.remove(D)}function X(D){let A=i.get(D);n.deleteTexture(A.__webglTexture);let ce=D.source,Ie=p.get(ce);delete Ie[A.__cacheKey],a.memory.textures--}function ae(D){let A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ce=D.depthTexture;if(ce&&ce.renderTarget===D&&P(ce),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(A.__webglFramebuffer[ue]))for(let ze=0;ze<A.__webglFramebuffer[ue].length;ze++)n.deleteFramebuffer(A.__webglFramebuffer[ue][ze]);else n.deleteFramebuffer(A.__webglFramebuffer[ue]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ue])}else{if(Array.isArray(A.__webglFramebuffer))for(let ue=0;ue<A.__webglFramebuffer.length;ue++)n.deleteFramebuffer(A.__webglFramebuffer[ue]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ue=0;ue<A.__webglColorRenderbuffer.length;ue++)A.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ue]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ie=D.textures;for(let ue=0,ze=Ie.length;ue<ze;ue++){let Ve=i.get(Ie[ue]);Ve.__webglTexture&&(n.deleteTexture(Ve.__webglTexture),a.memory.textures--),i.remove(Ie[ue])}i.remove(D)}let ie=0;function oe(){ie=0}function be(){return ie}function we(D){ie=D}function Ze(){let D=ie;return D>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),ie+=1,D}function fe(D){let A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function Re(D,A){let ce=i.get(D);if(D.isVideoTexture&&on(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ce.__version!==D.version){let Ie=D.image;if(Ie===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ie.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{k(ce,D,A);return}}else D.isExternalTexture&&(ce.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,ce.__webglTexture,n.TEXTURE0+A)}function Ue(D,A){let ce=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ce.__version!==D.version){k(ce,D,A);return}else D.isExternalTexture&&(ce.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,ce.__webglTexture,n.TEXTURE0+A)}function $e(D,A){let ce=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ce.__version!==D.version){k(ce,D,A);return}t.bindTexture(n.TEXTURE_3D,ce.__webglTexture,n.TEXTURE0+A)}function He(D,A){let ce=i.get(D);if(D.version>0&&ce.__version!==D.version){ne(ce,D,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture,n.TEXTURE0+A)}let nt={[Hi]:n.REPEAT,[Bi]:n.CLAMP_TO_EDGE,[Jl]:n.MIRRORED_REPEAT},It={[xn]:n.NEAREST,[Sc]:n.NEAREST_MIPMAP_NEAREST,[Su]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Fd]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},H={[zd]:n.NEVER,[Iu]:n.ALWAYS,[kd]:n.LESS,[Cu]:n.LEQUAL,[Gd]:n.EQUAL,[Pu]:n.GEQUAL,[Vd]:n.GREATER,[Wd]:n.NOTEQUAL};function W(D,A){let ce=A.magFilter,Ie=A.minFilter;if(A.type===ti&&A.format!==zi&&A.format!==qi&&e.has("OES_texture_float_linear")===!1&&((ce!==xn||Ie!==xn&&Ie!==Sc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ce=xn,Ie=Ie!==xn&&Ie!==ei&&A.mipmaps.length>0?Sc:xn),n.texParameteri(D,n.TEXTURE_WRAP_S,nt[A.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,nt[A.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,nt[A.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,It[ce]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,It[Ie]),A.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,H[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xn||A.minFilter!==Su&&A.minFilter!==pr||A.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function me(D,A){let ce=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",B),N(A));let Ie=A.source,ue=p.get(Ie);ue===void 0&&(ue={},p.set(Ie,ue));let ze=fe(A);if(ze!==D.__cacheKey){ue[ze]===void 0&&(ue[ze]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ce=!0),ue[ze].usedTimes++;let Ve=ue[D.__cacheKey];Ve!==void 0&&(ue[D.__cacheKey].usedTimes--,Ve.usedTimes===0&&X(A)),D.__cacheKey=ze,D.__webglTexture=ue[ze].texture}return ce}function ee(D,A,ce){return Math.floor(Math.floor(D/ce)/A)}function K(D,A,ce,Ie){let ze=D.updateRanges;if(ze.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,ce,Ie,A.data);else{ze.sort((st,Z)=>st.start-Z.start);let Ve=0;for(let st=1;st<ze.length;st++){let Z=ze[Ve],ye=ze[st],Ae=Z.start+Z.count,Fe=ee(ye.start,A.width,4),Xe=ee(Z.start,A.width,4);ye.start<=Ae+1&&Fe===Xe&&ee(ye.start+ye.count-1,A.width,4)===Fe?Z.count=Math.max(Z.count,ye.start+ye.count-Z.start):(++Ve,ze[Ve]=ye)}ze.length=Ve+1;let ve=t.getParameter(n.UNPACK_ROW_LENGTH),Se=t.getParameter(n.UNPACK_SKIP_PIXELS),ke=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let st=0,Z=ze.length;st<Z;st++){let ye=ze[st],Ae=Math.floor(ye.start/4),Fe=Math.ceil(ye.count/4),Xe=Ae%A.width,qe=Math.floor(Ae/A.width),gt=Fe,Ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Xe),t.pixelStorei(n.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(n.TEXTURE_2D,0,Xe,qe,gt,Ce,ce,Ie,A.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ve),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function k(D,A,ce){let Ie=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ie=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ie=n.TEXTURE_3D);let ue=me(D,A),ze=A.source;t.bindTexture(Ie,D.__webglTexture,n.TEXTURE0+ce);let Ve=i.get(ze);if(ze.version!==Ve.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+ce),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Ce=Ft.getPrimaries(Ft.workingColorSpace),wt=A.colorSpace===_s?null:Ft.getPrimaries(A.colorSpace),at=A.colorSpace===_s||Ce===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let Se=S(A.image,!1,s.maxTextureSize);Se=Je(A,Se);let ke=r.convert(A.format,A.colorSpace),st=r.convert(A.type),Z=E(A.internalFormat,ke,st,A.normalized,A.colorSpace,A.isVideoTexture);W(Ie,A);let ye,Ae=A.mipmaps,Fe=A.isVideoTexture!==!0,Xe=Ve.__version===void 0||ue===!0,qe=ze.dataReady,gt=M(A,Se);if(A.isDepthTexture)Z=m(A.format===qi,A.type),Xe&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Z,Se.width,Se.height):t.texImage2D(n.TEXTURE_2D,0,Z,Se.width,Se.height,0,ke,st,null));else if(A.isDataTexture)if(Ae.length>0){Fe&&Xe&&t.texStorage2D(n.TEXTURE_2D,gt,Z,Ae[0].width,Ae[0].height);for(let Ce=0,wt=Ae.length;Ce<wt;Ce++)ye=Ae[Ce],Fe?qe&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,ye.width,ye.height,ke,st,ye.data):t.texImage2D(n.TEXTURE_2D,Ce,Z,ye.width,ye.height,0,ke,st,ye.data);A.generateMipmaps=!1}else Fe?(Xe&&t.texStorage2D(n.TEXTURE_2D,gt,Z,Se.width,Se.height),qe&&K(A,Se,ke,st)):t.texImage2D(n.TEXTURE_2D,0,Z,Se.width,Se.height,0,ke,st,Se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Fe&&Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Z,Ae[0].width,Ae[0].height,Se.depth);for(let Ce=0,wt=Ae.length;Ce<wt;Ce++)if(ye=Ae[Ce],A.format!==Li)if(ke!==null)if(Fe){if(qe)if(A.layerUpdates.size>0){let at=ku(ye.width,ye.height,A.format,A.type);for(let Ye of A.layerUpdates){let At=ye.data.subarray(Ye*at/ye.data.BYTES_PER_ELEMENT,(Ye+1)*at/ye.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,Ye,ye.width,ye.height,1,ke,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,ye.width,ye.height,Se.depth,ke,ye.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ce,Z,ye.width,ye.height,Se.depth,0,ye.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?qe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ce,0,0,0,ye.width,ye.height,Se.depth,ke,st,ye.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ce,Z,ye.width,ye.height,Se.depth,0,ke,st,ye.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Fe&&Xe&&t.texStorage2D(n.TEXTURE_2D,gt,Z,Ae[0].width,Ae[0].height);for(let Ce=0,wt=Ae.length;Ce<wt;Ce++)ye=Ae[Ce],A.format!==Li?ke!==null?Fe?qe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ce,0,0,ye.width,ye.height,ke,ye.data):t.compressedTexImage2D(n.TEXTURE_2D,Ce,Z,ye.width,ye.height,0,ye.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?qe&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,ye.width,ye.height,ke,st,ye.data):t.texImage2D(n.TEXTURE_2D,Ce,Z,ye.width,ye.height,0,ke,st,ye.data)}else if(A.isDataArrayTexture)if(Fe){if(Xe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Z,Se.width,Se.height,Se.depth),qe)if(A.layerUpdates.size>0){let Ce=ku(Se.width,Se.height,A.format,A.type);for(let wt of A.layerUpdates){let at=Se.data.subarray(wt*Ce/Se.data.BYTES_PER_ELEMENT,(wt+1)*Ce/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,Se.width,Se.height,1,ke,st,at)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,ke,st,Se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Z,Se.width,Se.height,Se.depth,0,ke,st,Se.data);else if(A.isData3DTexture)Fe?(Xe&&t.texStorage3D(n.TEXTURE_3D,gt,Z,Se.width,Se.height,Se.depth),qe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,ke,st,Se.data)):t.texImage3D(n.TEXTURE_3D,0,Z,Se.width,Se.height,Se.depth,0,ke,st,Se.data);else if(A.isFramebufferTexture){if(Xe)if(Fe)t.texStorage2D(n.TEXTURE_2D,gt,Z,Se.width,Se.height);else{let Ce=Se.width,wt=Se.height;for(let at=0;at<gt;at++)t.texImage2D(n.TEXTURE_2D,at,Z,Ce,wt,0,ke,st,null),Ce>>=1,wt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ce=n.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==Ce){Ce.appendChild(Se),d.add(A),Ce.onpaint=At=>{let fn=At.changedElements;for(let Kn of d)fn.includes(Kn.image)&&(Kn.needsUpdate=!0)},Ce.requestPaint();return}let wt;try{wt=Ce.getElementImageDefaultSize(Se)}catch(At){if(At.name!=="InvalidStateError")throw At;Ce.requestPaint();return}let at=Math.ceil(wt.width),Ye=Math.ceil(wt.height);if(at===0||Ye===0)return;(Xe||D.__width!==at||D.__height!==Ye)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,at,Ye,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=at,D.__height=Ye),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Se,{width:at,height:Ye}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Fe&&Xe){let Ce=Qe(Ae[0]);t.texStorage2D(n.TEXTURE_2D,gt,Z,Ce.width,Ce.height)}for(let Ce=0,wt=Ae.length;Ce<wt;Ce++)ye=Ae[Ce],Fe?qe&&t.texSubImage2D(n.TEXTURE_2D,Ce,0,0,ke,st,ye):t.texImage2D(n.TEXTURE_2D,Ce,Z,ke,st,ye);A.generateMipmaps=!1}else if(Fe){if(Xe){let Ce=Qe(Se);t.texStorage2D(n.TEXTURE_2D,gt,Z,Ce.width,Ce.height)}qe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,st,Se)}else t.texImage2D(n.TEXTURE_2D,0,Z,ke,st,Se);T(A)&&A.mipmapsAutoUpdate===!0&&v(Ie),Ve.__version=ze.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ne(D,A,ce){if(A.image.length!==6)return;let Ie=me(D,A),ue=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+ce);let ze=i.get(ue);if(ue.version!==ze.__version||Ie===!0){t.activeTexture(n.TEXTURE0+ce);let Ve=Ft.getPrimaries(Ft.workingColorSpace),ve=A.colorSpace===_s?null:Ft.getPrimaries(A.colorSpace),Se=A.colorSpace===_s||Ve===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ke=A.isCompressedTexture||A.image[0].isCompressedTexture,st=A.image[0]&&A.image[0].isDataTexture,Z=[];for(let Ye=0;Ye<6;Ye++)!ke&&!st?Z[Ye]=S(A.image[Ye],!0,s.maxCubemapSize):Z[Ye]=st?A.image[Ye].image:A.image[Ye],Z[Ye]=Je(A,Z[Ye]);let ye=Z[0],Ae=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),Xe=E(A.internalFormat,Ae,Fe,A.normalized,A.colorSpace),qe=A.isVideoTexture!==!0,gt=ze.__version===void 0||Ie===!0,Ce=ue.dataReady,wt=M(A,ye);W(n.TEXTURE_CUBE_MAP,A);let at;if(A.isDepthTexture){if(Xe=m(A.format===qi,A.type),gt)if(qe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Xe,ye.width,ye.height);else for(let Ye=0;Ye<6;Ye++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Xe,ye.width,ye.height,0,Ae,Fe,null)}else if(ke){qe&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Xe,ye.width,ye.height);for(let Ye=0;Ye<6;Ye++){at=Z[Ye].mipmaps;for(let At=0;At<at.length;At++){let fn=at[At];A.format!==Li?Ae!==null?qe?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At,0,0,fn.width,fn.height,Ae,fn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At,Xe,fn.width,fn.height,0,fn.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At,0,0,fn.width,fn.height,Ae,Fe,fn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At,Xe,fn.width,fn.height,0,Ae,Fe,fn.data)}}}else{if(at=A.mipmaps,qe&&gt){at.length>0&&wt++;let Ye=Qe(Z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Xe,Ye.width,Ye.height)}for(let Ye=0;Ye<6;Ye++)if(st){qe?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,Z[Ye].width,Z[Ye].height,Ae,Fe,Z[Ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Xe,Z[Ye].width,Z[Ye].height,0,Ae,Fe,Z[Ye].data);for(let At=0;At<at.length;At++){let Kn=at[At].image[Ye].image;qe?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At+1,0,0,Kn.width,Kn.height,Ae,Fe,Kn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At+1,Xe,Kn.width,Kn.height,0,Ae,Fe,Kn.data)}}else{qe?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,0,0,Ae,Fe,Z[Ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,0,Xe,Ae,Fe,Z[Ye]);for(let At=0;At<at.length;At++){let fn=at[At];qe?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At+1,0,0,Ae,Fe,fn.image[Ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ye,At+1,Xe,Ae,Fe,fn.image[Ye])}}}T(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ze.__version=ue.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function q(D,A,ce,Ie,ue,ze){let Ve=r.convert(ce.format,ce.colorSpace),ve=r.convert(ce.type),Se=E(ce.internalFormat,Ve,ve,ce.normalized,ce.colorSpace),ke=i.get(A),st=i.get(ce);if(st.__renderTarget=A,!ke.__hasExternalTextures){let Z=Math.max(1,A.width>>ze),ye=Math.max(1,A.height>>ze);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,ze,Se,Z,ye,A.depth,0,Ve,ve,null):t.texImage2D(ue,ze,Se,Z,ye,0,Ve,ve,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ie,ue,st.__webglTexture,0,Qt(A)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Ie,ue,st.__webglTexture,ze),t.bindFramebuffer(n.FRAMEBUFFER,null)}function te(D,A,ce){if(n.bindRenderbuffer(n.RENDERBUFFER,D),A.depthBuffer){let Ie=A.depthTexture,ue=Ie&&Ie.isDepthTexture?Ie.type:null,ze=m(A.stencilBuffer,ue),Ve=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Be(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(A),ze,A.width,A.height):ce?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(A),ze,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ze,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ve,n.RENDERBUFFER,D)}else{let Ie=A.textures;for(let ue=0;ue<Ie.length;ue++){let ze=Ie[ue],Ve=r.convert(ze.format,ze.colorSpace),ve=r.convert(ze.type),Se=E(ze.internalFormat,Ve,ve,ze.normalized,ze.colorSpace);Be(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt(A),Se,A.width,A.height):ce?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt(A),Se,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Se,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function le(D,A,ce){let Ie=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(A.depthTexture);ue.__renderTarget=A;let ze=Ie?A.depthTexture.image[0]:A.depthTexture.image;(!ue.__webglTexture||ze.width!==A.width||ze.height!==A.height)&&(ze.width=A.width,ze.height=A.height,A.depthTexture.needsUpdate=!0),Ie?He(A.depthTexture,0):Re(A.depthTexture,0);let Ve=ue.__webglTexture,ve=Qt(A),Se=Ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+ce:n.TEXTURE_2D,ke=A.depthTexture.format===qi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===zi)Be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ke,Se,Ve,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,ke,Se,Ve,0);else if(A.depthTexture.format===qi)Be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ke,Se,Ve,0,ve):n.framebufferTexture2D(n.FRAMEBUFFER,ke,Se,Ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function _e(D){let A=i.get(D),ce=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){let Ie=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ie){let ue=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ie.removeEventListener("dispose",ue)};Ie.addEventListener("dispose",ue),A.__depthDisposeCallback=ue}A.__boundDepthTexture=Ie}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(ce)for(let Ie=0;Ie<6;Ie++)le(A.__webglFramebuffer[Ie],D,Ie);else D.texture.mipmaps.length>0?le(A.__webglFramebuffer[0],D,0):le(A.__webglFramebuffer,D,0);else if(ce){A.__webglDepthbuffer=[];for(let Ie=0;Ie<6;Ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[Ie]),A.__webglDepthbuffer[Ie]===void 0)A.__webglDepthbuffer[Ie]=n.createRenderbuffer(),te(A.__webglDepthbuffer[Ie],D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=A.__webglDepthbuffer[Ie];n.bindRenderbuffer(n.RENDERBUFFER,ze),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ze)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),te(A.__webglDepthbuffer,D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ze),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,ze)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(D,A,ce){let Ie=i.get(D);A!==void 0&&q(Ie.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ce!==void 0&&_e(D)}function it(D){let A=D.texture,ce=i.get(D),Ie=i.get(A);D.addEventListener("dispose",I),N(D);let ue=D.textures,ze=D.isWebGLCubeRenderTarget===!0,Ve=ue.length>1;if(Ve||(Ie.__webglTexture===void 0&&(Ie.__webglTexture=n.createTexture()),Ie.__version=A.version,a.memory.textures++),ze){ce.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(A.mipmaps.length>0){ce.__webglFramebuffer[ve]=[];for(let Se=0;Se<A.mipmaps.length;Se++)ce.__webglFramebuffer[ve][Se]=n.createFramebuffer()}else ce.__webglFramebuffer[ve]=n.createFramebuffer()}else{if(A.mipmaps.length>0){ce.__webglFramebuffer=[];for(let ve=0;ve<A.mipmaps.length;ve++)ce.__webglFramebuffer[ve]=n.createFramebuffer()}else ce.__webglFramebuffer=n.createFramebuffer();if(Ve)for(let ve=0,Se=ue.length;ve<Se;ve++){let ke=i.get(ue[ve]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Be(D)===!1){ce.__webglMultisampledFramebuffer=n.createFramebuffer(),ce.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer);for(let ve=0;ve<ue.length;ve++){let Se=ue[ve];ce.__webglColorRenderbuffer[ve]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ce.__webglColorRenderbuffer[ve]);let ke=r.convert(Se.format,Se.colorSpace),st=r.convert(Se.type),Z=E(Se.internalFormat,ke,st,Se.normalized,Se.colorSpace,D.isXRRenderTarget===!0),ye=Qt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,ce.__webglColorRenderbuffer[ve])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(ce.__webglDepthRenderbuffer=n.createRenderbuffer(),te(ce.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ze){t.bindTexture(n.TEXTURE_CUBE_MAP,Ie.__webglTexture),W(n.TEXTURE_CUBE_MAP,A);for(let ve=0;ve<6;ve++)if(A.mipmaps.length>0)for(let Se=0;Se<A.mipmaps.length;Se++)q(ce.__webglFramebuffer[ve][Se],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Se);else q(ce.__webglFramebuffer[ve],D,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);T(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ve){for(let ve=0,Se=ue.length;ve<Se;ve++){let ke=ue[ve],st=i.get(ke),Z=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Z=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,st.__webglTexture),W(Z,ke),q(ce.__webglFramebuffer,D,ke,n.COLOR_ATTACHMENT0+ve,Z,0),T(ke)&&v(Z)}t.unbindTexture()}else{let ve=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ve,Ie.__webglTexture),W(ve,A),A.mipmaps.length>0)for(let Se=0;Se<A.mipmaps.length;Se++)q(ce.__webglFramebuffer[Se],D,A,n.COLOR_ATTACHMENT0,ve,Se);else q(ce.__webglFramebuffer,D,A,n.COLOR_ATTACHMENT0,ve,0);T(A)?v(ve):A.mipmaps.length>0&&n.texParameteri(ve,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&_e(D)}function Q(D){let A=D.textures;for(let ce=0,Ie=A.length;ce<Ie;ce++){let ue=A[ce];if(T(ue)&&ue.mipmapsAutoUpdate===!0){let ze=b(D),Ve=i.get(ue).__webglTexture;t.bindTexture(ze,Ve),v(ze),t.unbindTexture()}}}let Kt=[];function Pt(D){if(D.samples>0){if(Be(D)===!1){let A=D.textures,ce=D.width,Ie=D.height,ue=n.COLOR_BUFFER_BIT,ze=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ve=i.get(D),ve=A.length>1;if(ve)for(let ke=0;ke<A.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let ke=0;ke<A.length;ke++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),ve){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[ke]);let st=i.get(A[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,ce,Ie,0,0,ce,Ie,ue,n.NEAREST),l===!0&&(Kt.length=0,Kt.push(n.COLOR_ATTACHMENT0+ke),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Kt.push(ze),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Kt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ve)for(let ke=0;ke<A.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,Ve.__webglColorRenderbuffer[ke]);let st=i.get(A[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let A=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function Qt(D){return Math.min(s.maxSamples,D.samples)}function Be(D){let A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function on(D){let A=a.render.frame;f.get(D)!==A&&(f.set(D,A),D.update())}function Je(D,A){let ce=D.colorSpace,Ie=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ce!==Ja&&ce!==_s&&(Ft.getTransfer(ce)===Yt?(Ie!==Li||ue!==ii)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):_t("WebGLTextures: Unsupported texture color space:",ce)),A}function Qe(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=oe,this.getTextureUnits=be,this.setTextureUnits=we,this.setTexture2D=Re,this.setTexture2DArray=Ue,this.setTexture3D=$e,this.setTextureCube=He,this.rebindTextures=Ne,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Be,this.dispose=G}function yv(n,e){function t(i,s=_s){let r,a=Ft.getTransfer(s);if(i===ii)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Tc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bu)return n.BYTE;if(i===Eu)return n.SHORT;if(i===fa)return n.UNSIGNED_SHORT;if(i===bc)return n.INT;if(i===Ii)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===En)return n.HALF_FLOAT;if(i===Au)return n.ALPHA;if(i===Ru)return n.RGB;if(i===Li)return n.RGBA;if(i===zi)return n.DEPTH_COMPONENT;if(i===qi)return n.DEPTH_STENCIL;if(i===wc)return n.RED;if(i===Ac)return n.RED_INTEGER;if(i===Bs)return n.RG;if(i===Rc)return n.RG_INTEGER;if(i===Cc)return n.RGBA_INTEGER;if(i===Lo||i===Do||i===No||i===Uo)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Pc||i===Ic||i===Lc||i===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nc||i===Uc||i===Fc||i===Bc||i===Oc||i===Fo||i===Hc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nc||i===Uc)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Bc)return r.COMPRESSED_R11_EAC;if(i===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Fo)return r.COMPRESSED_RG11_EAC;if(i===Hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zc||i===kc||i===Gc||i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===Qc||i===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===kc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Zc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$c)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eh||i===th||i===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===eh)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ih||i===sh||i===Bo||i===rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sv=`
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

}`,Ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new en({vertexShader:Mv,fragmentShader:Sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new qt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,y=typeof XRWebGLBinding<"u",x=new Ku,h={},S=t.getContextAttributes(),T=null,v=null,b=[],E=[],m=new Ee,M=null,N=null,C=new yn;C.viewport=new sn;let B=new yn;B.viewport=new sn;let I=[C,B],P=new Mc,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(fe){let Re=b[fe];return Re===void 0&&(Re=new Kr,b[fe]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(fe){let Re=b[fe];return Re===void 0&&(Re=new Kr,b[fe]=Re),Re.getGripSpace()},this.getHand=function(fe){let Re=b[fe];return Re===void 0&&(Re=new Kr,b[fe]=Re),Re.getHandSpace()};function J(fe){let Re=E.indexOf(fe.inputSource);if(Re===-1)return;let Ue=b[Re];Ue!==void 0&&(Ue.update(fe.inputSource,fe.frame,c||a),Ue.dispatchEvent({type:fe.type,data:fe.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",ae);for(let fe=0;fe<b.length;fe++){let Re=E[fe];Re!==null&&(E[fe]=null,b[fe].disconnect(Re))}U=null,G=null,x.reset();for(let fe in h)delete h[fe];if(e.setRenderTarget(T),p=null,u=null,d=null,s=null,v=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),N!==null){let fe=N.camera;fe.fov=N.fov,fe.zoom=N.zoom,fe.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(fe){r=fe,i.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(fe){o=fe,i.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(fe){c=fe},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(fe){if(s=fe,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",ae),S.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,$e=null,He=null;S.depth&&(He=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=S.stencil?qi:zi,$e=S.stencil?mr:Ii);let nt={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(nt),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),v=new _n(u.textureWidth,u.textureHeight,{format:Li,type:ii,depthTexture:new fs(u.textureWidth,u.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ue={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new _n(p.framebufferWidth,p.framebufferHeight,{format:Li,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ae(fe){for(let Re=0;Re<fe.removed.length;Re++){let Ue=fe.removed[Re],$e=E.indexOf(Ue);$e>=0&&(E[$e]=null,b[$e].disconnect(Ue))}for(let Re=0;Re<fe.added.length;Re++){let Ue=fe.added[Re],$e=E.indexOf(Ue);if($e===-1){for(let nt=0;nt<b.length;nt++)if(nt>=E.length){E.push(Ue),$e=nt;break}else if(E[nt]===null){E[nt]=Ue,$e=nt;break}if($e===-1)break}let He=b[$e];He&&He.connect(Ue)}}function ie(fe,Re){Re===null?fe.matrixWorld.copy(fe.matrix):fe.matrixWorld.multiplyMatrices(Re.matrixWorld,fe.matrix),fe.matrixWorldInverse.copy(fe.matrixWorld).invert()}this.updateCamera=function(fe){if(s===null)return;let Re=fe.near,Ue=fe.far;x.texture!==null&&(x.depthNear>0&&(Re=x.depthNear),x.depthFar>0&&(Ue=x.depthFar)),P.near=B.near=C.near=Re,P.far=B.far=C.far=Ue,(U!==P.near||G!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,G=P.far),P.layers.mask=fe.layers.mask|6,C.layers.mask=P.layers.mask&-5,B.layers.mask=P.layers.mask&-3;let $e=fe.parent,He=P.cameras;ie(P,$e);for(let nt=0;nt<He.length;nt++)ie(He[nt],$e);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&fe.isPerspectiveCamera&&(N={camera:fe,fov:fe.fov,zoom:fe.zoom}),oe(fe,P,$e)};function oe(fe,Re,Ue){Ue===null?fe.matrix.copy(Re.matrixWorld):(fe.matrix.copy(Ue.matrixWorld),fe.matrix.invert(),fe.matrix.multiply(Re.matrixWorld)),fe.matrix.decompose(fe.position,fe.quaternion,fe.scale),fe.updateMatrixWorld(!0),fe.projectionMatrix.copy(Re.projectionMatrix),fe.projectionMatrixInverse.copy(Re.projectionMatrixInverse),fe.isPerspectiveCamera&&(fe.fov=Jr*2*Math.atan(1/fe.projectionMatrix.elements[5]),fe.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(fe){l=fe,u!==null&&(u.fixedFoveation=fe),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=fe)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(P)},this.getCameraTexture=function(fe){return h[fe]};let be=null;function we(fe,Re){if(f=Re.getViewerPose(c||a),g=Re,f!==null){let Ue=f.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let $e=!1;Ue.length!==P.cameras.length&&(P.cameras.length=0,$e=!0);for(let H=0;H<Ue.length;H++){let W=Ue[H],me=null;if(p!==null)me=p.getViewport(W);else{let K=d.getViewSubImage(u,W);me=K.viewport,H===0&&(e.setRenderTargetTextures(v,K.colorTexture,K.depthStencilTexture),e.setRenderTarget(v))}let ee=I[H];ee===void 0&&(ee=new yn,ee.layers.enable(H),ee.viewport=new sn,I[H]=ee),ee.matrix.fromArray(W.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(W.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(me.x,me.y,me.width,me.height),H===0&&(P.matrix.copy(ee.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),$e===!0&&P.cameras.push(ee)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let H=d.getDepthInformation(Ue[0]);H&&H.isValid&&H.texture&&x.init(H,s.renderState)}if(He&&He.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let H=0;H<Ue.length;H++){let W=Ue[H].camera;if(W){let me=h[W];me||(me=new co,h[W]=me);let ee=d.getCameraImage(W);me.sourceTexture=ee}}}}for(let Ue=0;Ue<b.length;Ue++){let $e=E[Ue],He=b[Ue];$e!==null&&He!==void 0&&He.update($e,Re,c||a)}be&&be(fe,Re),Re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Re}),g=null}let Ze=new Ep;Ze.setAnimationLoop(we),this.setAnimationLoop=function(fe){be=fe},this.dispose=function(){}}},bv=new Bt,Np=new bt;Np.set(-1,0,0,0,1,0,0,0,1);function Ev(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Ou(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,S,T,v){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),d(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&p(x,h,v)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),y(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?l(x,h,S,T):h.isSpriteMaterial?c(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Fn&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Fn&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let S=e.get(h),T=S.envMap,v=S.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(bv.makeRotationFromEuler(v)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Np),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,S,T){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*S,x.scale.value=T*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function d(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function p(x,h,S){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Fn&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function y(x,h){let S=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Tv(n,e,t,i){let s={},r={};function a(S,T){let v=T.program;i.uniformBlockBinding(S,v,s[S.id])}function o(S,T){let v=s[S.id];v===void 0&&(g(S),v=l(S),s[S.id]=v,S.addEventListener("dispose",x));let b=T.program;i.updateUBOMapping(S,b);let E=e.render.frame;r[S.id]!==E&&(c(S),r[S.id]=E)}function l(S){let T=n.createBuffer(),v=S.__size,b=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],v=S.uniforms,b=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,m=v.length;E<m;E++){let M=v[E];if(Array.isArray(M))for(let N=0,C=M.length;N<C;N++)f(M[N],E,N,b);else f(M,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(S,T,v,b){if(u(S,T,v,b)===!0){let E=S.__offset,m=S.value;if(Array.isArray(m)){let M=0;for(let N=0;N<m.length;N++){let C=m[N],B=y(C,!0);d(C,S.__data,M),M+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,S.__data)}}function d(S,T,v){typeof S=="number"||typeof S=="boolean"?T[v]=S:S.isMatrix3?(T[v]=S.elements[0],T[v+1]=S.elements[1],T[v+2]=S.elements[2],T[v+3]=0,T[v+4]=S.elements[3],T[v+5]=S.elements[4],T[v+6]=S.elements[5],T[v+7]=0,T[v+8]=S.elements[6],T[v+9]=S.elements[7],T[v+10]=S.elements[8],T[v+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-v),v):S.toArray(T,v)}function u(S,T,v,b){let E=S.value,m=T+"_"+v;if(Array.isArray(E)){b[m]===void 0&&(b[m]=[]);let M=b[m],N=!1;for(let C=0;C<E.length;C++)p(E[C],M,C)===!0&&(N=!0);return N}return p(E,b,m)}function p(S,T,v){if(T[v]===void 0)return typeof S=="number"||typeof S=="boolean"?T[v]=S:ArrayBuffer.isView(S)?T[v]=S.slice():T[v]=S.clone(),!0;{let b=T[v];if(typeof S=="number"||typeof S=="boolean"){if(b!==S)return T[v]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(b.equals(S)===!1)return b.copy(S),!0}}return!1}function g(S){let T=S.uniforms,v=0,b=16;for(let m=0,M=T.length;m<M;m++){let N=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,B=N.length;C<B;C++){let I=N[C],P=Array.isArray(I.value)?I.value:[I.value],U=Array.isArray(T[m])||Array.isArray(I.value),G=v;for(let X=0,ae=P.length;X<ae;X++){let ie=P[X],oe=y(ie,U),be=v%b,we=be%oe.boundary,Ze=be+we;v+=we,Ze!==0&&b-Ze<oe.storage&&(v+=b-Ze),X===0&&(G=v),v+=oe.storage}let J=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new J((v-G)/Float32Array.BYTES_PER_ELEMENT),I.__offset=G}}let E=v%b;return E>0&&(v+=b-E),S.__size=v,S.__cache={},this}function y(S,T){let v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=16,v.storage=48):S.isMatrix4?(v.boundary=16,v.storage=64):S.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(v.boundary=16,v.storage=S.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function x(S){let T=S.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(let S in s)n.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:h}}var wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yi=null;function Av(){return Yi===null&&(Yi=new so(wv,16,16,Bs,En),Yi.name="DFG_LUT",Yi.minFilter=ei,Yi.magFilter=ei,Yi.wrapS=Bi,Yi.wrapT=Bi,Yi.generateMipmaps=!1,Yi.needsUpdate=!0),Yi}var fh=class{constructor(e={}){let{canvas:t=Xd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ii}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let y=p,x=new Set([Cc,Rc,Ac]),h=new Set([ii,Ii,fa,mr,Ec,Tc]),S=new Uint32Array(4),T=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,m=[],M=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,B=!1,I=null,P=null,U=null,G=null;this._outputColorSpace=dn;let J=0,X=0,ae=null,ie=-1,oe=null,be=new sn,we=new sn,Ze=null,fe=new De(0),Re=0,Ue=t.width,$e=t.height,He=1,nt=null,It=null,H=new sn(0,0,Ue,$e),W=new sn(0,0,Ue,$e),me=!1,ee=new Cs,K=new ec,k=!1,ne=!1,q=new Bt,te=new V,le=new sn,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function it(){return ae===null?He:1}let Q=i;function Kt(_,R){return t.getContext(_,R)}let Pt,Qt,Be,on,Je,Qe,D,A,ce,Ie,ue,ze,Ve,ve,Se,ke,st,Z,ye,Ae,Fe,Xe,qe;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),Q===null){let R="webgl2";if(Q=Kt(R,_),Q===null)throw Kt(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(_){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),_t("WebGLRenderer: "+_.message),_}function gt(){Pt=new B1(Q),Pt.init(),Fe=new yv(Q,Pt),Qt=new w1(Q,Pt,e,Fe),Be=new _v(Q,Pt),Qt.reversedDepthBuffer&&u&&Be.buffers.depth.setReversed(!0),P=Q.createFramebuffer(),U=Q.createFramebuffer(),G=Q.createFramebuffer(),on=new k1(Q),Je=new sv,Qe=new vv(Q,Pt,Be,Je,Qt,Fe,on),D=new F1(C),A=new Hm(Q),Xe=new E1(Q,A),ce=new O1(Q,A,on,Xe),Ie=new V1(Q,ce,A,Xe,on),Z=new G1(Q,Qt,Qe),Se=new A1(Je),ue=new iv(C,D,Pt,Qt,Xe,Se),ze=new Ev(C,Je),Ve=new av,ve=new fv(Pt),st=new b1(C,D,Be,Ie,g,l),ke=new xv(C,Ie,Qt),qe=new Tv(Q,on,Qt,Be),ye=new T1(Q,Pt,on),Ae=new z1(Q,Pt,on),on.programs=ue.programs,C.capabilities=Qt,C.extensions=Pt,C.properties=Je,C.renderLists=Ve,C.shadowMap=ke,C.state=Be,C.info=on}y!==ii&&(N=new X1(y,t.width,t.height,o,s,r));let Ce=new Qu(C,Q);this.xr=Ce,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let _=Pt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Pt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return He},this.setPixelRatio=function(_){_===void 0||_===He||(He=_,this.setSize(Ue,$e,!1))},this.getSize=function(_){return _.set(Ue,$e)},this.setSize=function(_,R,L=!0){if(Ce.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=_,$e=R,t.width=Math.floor(_*He),t.height=Math.floor(R*He),L===!0&&(t.style.width=_+"px",t.style.height=R+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,R)},this.getDrawingBufferSize=function(_){return _.set(Ue*He,$e*He).floor()},this.setDrawingBufferSize=function(_,R,L){Ue=_,$e=R,He=L,t.width=Math.floor(_*L),t.height=Math.floor(R*L),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,_,R)},this.setEffects=function(_){if(y===ii){_t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let R=0;R<_.length;R++)if(_[R].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(be)},this.getViewport=function(_){return _.copy(H)},this.setViewport=function(_,R,L,O){_.isVector4?H.set(_.x,_.y,_.z,_.w):H.set(_,R,L,O),Be.viewport(be.copy(H).multiplyScalar(it()).round())},this.getScissor=function(_){return _.copy(W)},this.setScissor=function(_,R,L,O){_.isVector4?W.set(_.x,_.y,_.z,_.w):W.set(_,R,L,O),Be.scissor(we.copy(W).multiplyScalar(it()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(_){Be.setScissorTest(me=_)},this.setOpaqueSort=function(_){nt=_},this.setTransparentSort=function(_){It=_},this.getClearColor=function(_){return _.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(_=!0,R=!0,L=!0){let O=0;if(_){let Y=!1;if(ae!==null){let pe=ae.texture.format;Y=x.has(pe)}if(Y){let pe=ae.texture.type,de=h.has(pe),xe=st.getClearColor(),Me=st.getClearAlpha(),Ke=xe.r,lt=xe.g,ut=xe.b;de?(S[0]=Ke,S[1]=lt,S[2]=ut,S[3]=Me,Q.clearBufferuiv(Q.COLOR,0,S)):(T[0]=Ke,T[1]=lt,T[2]=ut,T[3]=Me,Q.clearBufferiv(Q.COLOR,0,T))}else O|=Q.COLOR_BUFFER_BIT}R&&(O|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),L&&(O|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&Q.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),I=_},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),N!==null&&N.dispose(),st.dispose(),Ve.dispose(),ve.dispose(),Qe.dispose(),Je.dispose(),D.dispose(),Ie.dispose(),ce.dispose(),Xe.dispose(),qe.dispose(),ue.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Ra),Ce.removeEventListener("sessionend",Ca),Qn.stop()};function wt(_){_.preventDefault(),Qa("WebGLRenderer: Context Lost."),B=!0}function at(){Qa("WebGLRenderer: Context Restored."),B=!1;let _=on.autoReset,R=ke.enabled,L=ke.autoUpdate,O=ke.needsUpdate,Y=ke.type;gt(),on.autoReset=_,ke.enabled=R,ke.autoUpdate=L,ke.needsUpdate=O,ke.type=Y}function Ye(_){_t("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function At(_){let R=_.target;R.removeEventListener("dispose",At),fn(R)}function fn(_){Kn(_),Je.remove(_)}function Kn(_){let R=Je.get(_).programs;R!==void 0&&(R.forEach(function(L){ue.releaseProgram(L)}),(_.isShaderMaterial||_.isNodeMaterial)&&ue.releaseShaderCache(_))}this.renderBufferDirect=function(_,R,L,O,Y,pe){R===null&&(R=_e);let de=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,xe=z(_,R,L,O,Y);Be.setMaterial(O,de);let Me=L.index,Ke=1;if(O.wireframe===!0){if(Me=ce.getWireframeAttribute(L),Me===void 0)return;Ke=2}let lt=L.drawRange,ut=L.attributes.position,tt=lt.start*Ke,ft=(lt.start+lt.count)*Ke;pe!==null&&(tt=Math.max(tt,pe.start*Ke),ft=Math.min(ft,(pe.start+pe.count)*Ke)),Me!==null?(tt=Math.max(tt,0),ft=Math.min(ft,Me.count)):ut!=null&&(tt=Math.max(tt,0),ft=Math.min(ft,ut.count));let Jt=ft-tt;if(Jt<0||Jt===1/0)return;Xe.setup(Y,O,xe,L,Me);let Ut,Gt=ye;if(Me!==null&&(Ut=A.get(Me),Gt=Ae,Gt.setIndex(Ut)),Y.isMesh)O.wireframe===!0?(Be.setLineWidth(O.wireframeLinewidth*it()),Gt.setMode(Q.LINES)):Gt.setMode(Q.TRIANGLES);else if(Y.isLine){let re=O.linewidth;re===void 0&&(re=1),Be.setLineWidth(re*it()),Y.isLineSegments?Gt.setMode(Q.LINES):Y.isLineLoop?Gt.setMode(Q.LINE_LOOP):Gt.setMode(Q.LINE_STRIP)}else Y.isPoints?Gt.setMode(Q.POINTS):Y.isSprite&&Gt.setMode(Q.TRIANGLES);if(Y.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Gt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let re=Y._multiDrawStarts,se=Y._multiDrawCounts,ge=Y._multiDrawCount,Le=Me?A.get(Me).bytesPerElement:1,rt=Je.get(O).currentProgram.getUniforms();for(let et=0;et<ge;et++)rt.setValue(Q,"_gl_DrawID",et),Gt.render(re[et]/Le,se[et])}else if(Y.isInstancedMesh)Gt.renderInstances(tt,Jt,Y.count);else if(L.isInstancedBufferGeometry){let re=L._maxInstanceCount!==void 0?L._maxInstanceCount:1/0,se=Math.min(L.instanceCount,re);Gt.renderInstances(tt,Jt,se)}else Gt.render(tt,Jt)};function ri(_,R,L,O){I!==null&&_.isNodeMaterial&&I.setObject(O,_),k===!0&&Se.setState(_,L,!1),_.transparent===!0&&_.side===Ot&&_.forceSinglePass===!1?(_.side=Fn,_.needsUpdate=!0,$s(_,R,O),_.side=Us,_.needsUpdate=!0,$s(_,R,O),_.side=Ot):$s(_,R,O)}this.compile=function(_,R,L=null){L===null&&(L=_),I!==null&&I.renderStart(_,R,L),E=ve.get(L),E.init(R),M.push(E),L.traverseVisible(function(Y){Y.isLight&&Y.layers.test(R.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),_!==L&&_.traverseVisible(function(Y){Y.isLight&&Y.layers.test(R.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),ne=this.localClippingEnabled,k=Se.init(this.clippingPlanes,ne),k===!0&&Se.setGlobalState(this.clippingPlanes,R),I!==null&&ke.render(E.state.shadowsArray,L,R);let O=new Set;return _.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let pe=Y.material;if(pe)if(Array.isArray(pe))for(let de=0;de<pe.length;de++){let xe=pe[de];ri(xe,L,R,Y),O.add(xe)}else ri(pe,L,R,Y),O.add(pe)}),E=M.pop(),I!==null&&I.renderEnd(),O},this.compileAsync=function(_,R,L=null){let O=this.compile(_,R,L);return new Promise(Y=>{function pe(){if(O.forEach(function(de){let Me=Je.get(de).currentProgram;(Me===void 0||Me.isReady())&&O.delete(de)}),O.size===0){Y(_);return}setTimeout(pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Aa=null;function Rh(_){Aa&&Aa(_)}function Ra(){Qn.stop()}function Ca(){Qn.start()}let Qn=new Ep;Qn.setAnimationLoop(Rh),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(_){Aa=_,Ce.setAnimationLoop(_),_===null?Qn.stop():Qn.start()},Ce.addEventListener("sessionstart",Ra),Ce.addEventListener("sessionend",Ca),this.render=function(_,R){if(R!==void 0&&R.isCamera!==!0){_t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;I!==null&&I.renderStart(_,R);let L=Ce.enabled===!0&&Ce.isPresenting===!0,O=N!==null&&(ae===null||L)&&N.begin(C,ae);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(R),R=Ce.getCamera()),_.isScene===!0&&_.onBeforeRender(C,_,R,ae),E=ve.get(_,M.length),E.init(R),E.state.textureUnits=Qe.getTextureUnits(),M.push(E),q.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?K.setFromArrayCamera(R):ee.setFromProjectionMatrix(q,mi,R.reversedDepth),ne=this.localClippingEnabled,k=Se.init(this.clippingPlanes,ne),b=Ve.get(_,m.length),b.init(),m.push(b),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&Tr(de,R,-1/0,C.sortObjects)}Tr(_,R,0,C.sortObjects),b.finish(),I!==null&&I.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(nt,It),Ne=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,Ne&&st.addToRenderList(b,_),this.info.autoReset===!0&&this.info.reset(),k===!0&&Se.beginShadows();let Y=E.state.shadowsArray;if(ke.render(Y,_,R),k===!0&&Se.endShadows(),(O&&N.hasRenderPass())===!1){let de=b.opaque,xe=b.transmissive;if(E.setupLights(),R.isArrayCamera){let Me=R.cameras;if(xe.length>0)for(let Ke=0,lt=Me.length;Ke<lt;Ke++){let ut=Me[Ke];sl(de,xe,_,ut)}Ne&&st.render(_);for(let Ke=0,lt=Me.length;Ke<lt;Ke++){let ut=Me[Ke];Pa(b,_,ut,ut.viewport)}}else xe.length>0&&sl(de,xe,_,R),Ne&&st.render(_),Pa(b,_,R)}ae!==null&&X===0&&(Qe.updateMultisampleRenderTarget(ae),Qe.updateRenderTargetMipmap(ae)),O&&N.end(C),_.isScene===!0&&_.onAfterRender(C,_,R),Xe.resetDefaultState(),ie=-1,oe=null,M.pop(),M.length>0?(E=M[M.length-1],Qe.setTextureUnits(E.state.textureUnits),k===!0&&Se.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,I!==null&&I.renderEnd()};function Tr(_,R,L,O){if(_.visible===!1)return;if(_.layers.test(R.layers)){if(_.isGroup)L=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(R);else if(_.isLight)E.pushLight(_),_.castShadow&&E.pushShadow(_);else if(_.isSprite){let de=R.isArrayCamera?K:ee;if(!_.frustumCulled||_.intersectsFrustum(de)){O&&le.setFromMatrixPosition(_.matrixWorld).applyMatrix4(q);let xe=Ie.update(_),Me=_.material;Me.visible&&b.push(_,xe,Me,L,le.z,null,R)}}else if(_.isMesh||_.isLine||_.isPoints){let de=R.isArrayCamera?K:ee;if(!_.frustumCulled||_.intersectsFrustum(de)){let xe=Ie.update(_),Me=_.material;if(O&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),le.copy(_.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),le.copy(xe.boundingSphere.center)),le.applyMatrix4(_.matrixWorld).applyMatrix4(q)),Array.isArray(Me)){let Ke=xe.groups;for(let lt=0,ut=Ke.length;lt<ut;lt++){let tt=Ke[lt],ft=Me[tt.materialIndex];ft&&ft.visible&&b.push(_,xe,ft,L,le.z,tt,R)}}else Me.visible&&b.push(_,xe,Me,L,le.z,null,R)}}}let pe=_.children;for(let de=0,xe=pe.length;de<xe;de++)Tr(pe[de],R,L,O)}function Pa(_,R,L,O){let{opaque:Y,transmissive:pe,transparent:de}=_;E.setupLightsView(L),k===!0&&Se.setGlobalState(C.clippingPlanes,L),O&&Be.viewport(be.copy(O)),Y.length>0&&wr(Y,R,L),pe.length>0&&wr(pe,R,L),de.length>0&&wr(de,R,L),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function sl(_,R,L,O){if((L.isScene===!0?L.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let tt=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new _n(1,1,{generateMipmaps:!0,type:tt?En:ii,minFilter:pr,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ft.workingColorSpace})}let pe=E.state.transmissionRenderTarget[O.id],de=O.viewport||be;pe.setSize(de.z*C.transmissionResolutionScale,de.w*C.transmissionResolutionScale);let xe=C.getRenderTarget(),Me=C.getActiveCubeFace(),Ke=C.getActiveMipmapLevel();C.setRenderTarget(pe),C.getClearColor(fe),Re=C.getClearAlpha(),Re<1&&C.setClearColor(16777215,.5),C.clear(),Ne&&st.render(L);let lt=C.toneMapping;C.toneMapping=Xi;let ut=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),k===!0&&Se.setGlobalState(C.clippingPlanes,O),wr(_,L,O),Qe.updateMultisampleRenderTarget(pe),Qe.updateRenderTargetMipmap(pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let ft=0,Jt=R.length;ft<Jt;ft++){let Ut=R[ft],{object:Gt,geometry:re,material:se,group:ge}=Ut;if(se.side===Ot&&Gt.layers.test(O.layers)){let Le=se.side;se.side=Fn,se.needsUpdate=!0,Ia(Gt,L,O,re,se,ge),se.side=Le,se.needsUpdate=!0,tt=!0}}tt===!0&&(Qe.updateMultisampleRenderTarget(pe),Qe.updateRenderTargetMipmap(pe))}C.setRenderTarget(xe,Me,Ke),C.setClearColor(fe,Re),ut!==void 0&&(O.viewport=ut),C.toneMapping=lt}function wr(_,R,L){let O=R.isScene===!0?R.overrideMaterial:null;for(let Y=0,pe=_.length;Y<pe;Y++){let de=_[Y],{object:xe,geometry:Me,group:Ke}=de,lt=de.material;lt.allowOverride===!0&&O!==null&&(lt=O),xe.layers.test(L.layers)&&Ia(xe,R,L,Me,lt,Ke)}}function Ia(_,R,L,O,Y,pe){I!==null&&Y.isNodeMaterial&&I.setObject(_,Y),_.onBeforeRender(C,R,L,O,Y,pe),_.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Y.onBeforeRender(C,R,L,O,_,pe),Y.transparent===!0&&Y.side===Ot&&Y.forceSinglePass===!1?(Y.side=Fn,Y.needsUpdate=!0,C.renderBufferDirect(L,R,O,Y,_,pe),Y.side=Us,Y.needsUpdate=!0,C.renderBufferDirect(L,R,O,Y,_,pe),Y.side=Ot):C.renderBufferDirect(L,R,O,Y,_,pe),_.onAfterRender(C,R,L,O,Y,pe)}function La(_){let R=0;for(let L of _)L.texture!==null&&R++;return R}function $s(_,R,L){R.isScene!==!0&&(R=_e);let O=Je.get(_),Y=E.state.lights,pe=E.state.shadowsArray,de=Y.state.version,xe=ue.getParameters(_,Y.state,pe,R,L,E.state.lightProbeGridArray),Me=ue.getProgramCacheKey(xe),Ke=O.programs;O.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,O.fog=R.fog;let lt=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;O.envMap=D.get(_.envMap||O.environment,lt),O.envMapRotation=O.environment!==null&&_.envMap===null?R.environmentRotation:_.envMapRotation,Ke===void 0&&(_.addEventListener("dispose",At),Ke=new Map,O.programs=Ke,O.programVariants=new Map);let ut=Ke.get(Me);if(ut!==void 0){if(O.currentProgram===ut&&O.lightsStateVersion===de)return F(_,xe),ut}else xe.uniforms=ue.getUniforms(_),I!==null&&_.isNodeMaterial&&I.build(_,L,xe),_.onBeforeCompile(xe,C),ut=ue.acquireProgram(xe,Me),Ke.set(Me,ut),O.uniforms=xe.uniforms;let tt=O.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(tt.clippingPlanes=Se.uniform),F(_,xe),O.needsLights=he(_),O.lightsStateVersion=de,O.needsLights&&(tt.ambientLightColor.value=Y.state.ambient,tt.sunLights.value=Y.state.sun,tt.sunLightShadows.value=Y.state.sunShadow,tt.directionalLights.value=Y.state.directional,tt.directionalLightShadows.value=Y.state.directionalShadow,tt.spotLights.value=Y.state.spot,tt.spotLightShadows.value=Y.state.spotShadow,tt.rectAreaLights.value=Y.state.rectArea,tt.ltc_1.value=Y.state.rectAreaLTC1,tt.ltc_2.value=Y.state.rectAreaLTC2,tt.pointLights.value=Y.state.point,tt.pointLightShadows.value=Y.state.pointShadow,tt.hemisphereLights.value=Y.state.hemi,tt.sunShadowMatrix.value=Y.state.sunShadowMatrix,tt.sunShadowCascade.value=Y.state.sunShadowCascade,tt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,tt.spotLightMatrix.value=Y.state.spotLightMatrix,tt.spotLightMap.value=Y.state.spotLightMap,tt.pointShadowMatrix.value=Y.state.pointShadowMatrix),O.numLightProbeGrids=La(E.state.lightProbeGridArray),O.currentProgram=ut,O.uniformsList=null,ut}function Ch(_,R,L,O,Y){let pe=Je.get(_),de=pe.currentProgram.id+","+O+","+Y,xe=pe.programVariants.get(de);return xe===void 0?(xe=$s(_,R,L),pe.programVariants.set(de,xe)):(pe.currentProgram=xe,pe.uniformsList=null,pe.outputColorSpace=O,pe.toneMapping=Y),xe}function w(_){if(_.uniformsList===null){let R=_.currentProgram.getUniforms();_.uniformsList=pa.seqWithValue(R.seq,_.uniforms)}return _.uniformsList}function F(_,R){let L=Je.get(_);L.outputColorSpace=R.outputColorSpace,L.batching=R.batching,L.batchingColor=R.batchingColor,L.instancing=R.instancing,L.instancingColor=R.instancingColor,L.instancingMorph=R.instancingMorph,L.skinning=R.skinning,L.morphTargets=R.morphTargets,L.morphNormals=R.morphNormals,L.morphColors=R.morphColors,L.morphTargetsCount=R.morphTargetsCount,L.numClippingPlanes=R.numClippingPlanes,L.numIntersection=R.numClipIntersection,L.vertexAlphas=R.vertexAlphas,L.vertexTangents=R.vertexTangents,L.toneMapping=R.toneMapping}function z(_,R,L,O,Y){R.isScene!==!0&&(R=_e),Qe.resetTextureUnits();let pe=R.fog,de=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?R.environment:null,xe=ae===null?C.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Ft.workingColorSpace,Me=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ke=D.get(O.envMap||de,Me),lt=O.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,ut=!!L.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),tt=!!L.morphAttributes.position,ft=!!L.morphAttributes.normal,Jt=!!L.morphAttributes.color,Ut=Xi;O.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Ut=C.toneMapping);let Gt=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,re=Gt!==void 0?Gt.length:0,se=Je.get(O),ge=E.state.lights;if(k===!0&&(ne===!0||_!==oe)){let kt=_===oe&&O.id===ie;Se.setState(O,_,kt)}let Le=!1,rt=!1;O.version===se.__version?se.needsLights&&se.lightsStateVersion!==ge.state.version||Y.isBatchedMesh&&se.batching===!1||!Y.isBatchedMesh&&se.batching===!0||Y.isBatchedMesh&&se.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&se.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&se.instancing===!1||!Y.isInstancedMesh&&se.instancing===!0||Y.isSkinnedMesh&&se.skinning===!1||!Y.isSkinnedMesh&&se.skinning===!0||Y.isInstancedMesh&&se.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&se.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&se.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&se.instancingMorph===!1&&Y.morphTexture!==null||se.envMap!==Ke||O.fog===!0&&se.fog!==pe||se.numClippingPlanes!==void 0&&(se.numClippingPlanes!==Se.numPlanes||se.numIntersection!==Se.numIntersection)||se.vertexAlphas!==lt||se.vertexTangents!==ut||se.morphTargets!==tt||se.morphNormals!==ft||se.morphColors!==Jt||se.morphTargetsCount!==re||se.numLightProbeGrids!==La(E.state.lightProbeGridArray)?Le=!0:(se.outputColorSpace!==xe||se.toneMapping!==Ut)&&(rt=!0):(Le=!0,se.__version=O.version);let et=se.currentProgram;(Le===!0||rt===!0)&&(et=rt===!0?Ch(O,R,Y,xe,Ut):$s(O,R,Y),I&&O.isNodeMaterial&&I.onUpdateProgram(O,et,se));let Mt=!1,yt=!1,Rt=!1,xt=et.getUniforms(),Nt=se.uniforms;if(Be.useProgram(et.program)&&(Mt=!0,yt=!0,Rt=!0),O.id!==ie&&(ie=O.id,yt=!0),Mt||oe!==_){Be.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),xt.setValue(Q,"projectionMatrix",_.projectionMatrix),xt.setValue(Q,"viewMatrix",_.matrixWorldInverse);let ct=xt.map.cameraPosition;ct!==void 0&&ct.setValue(Q,te.setFromMatrixPosition(_.matrixWorld)),Qt.logarithmicDepthBuffer&&xt.setValue(Q,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&xt.setValue(Q,"isOrthographic",_.isOrthographicCamera===!0),oe!==_&&(oe=_,yt=!0,Rt=!0)}if(se.needsLights&&(ge.state.sunShadowMap.length>0&&xt.setValue(Q,"sunShadowMap",ge.state.sunShadowMap,Qe),ge.state.directionalShadowMap.length>0&&xt.setValue(Q,"directionalShadowMap",ge.state.directionalShadowMap,Qe),ge.state.spotShadowMap.length>0&&xt.setValue(Q,"spotShadowMap",ge.state.spotShadowMap,Qe),ge.state.pointShadowMap.length>0&&xt.setValue(Q,"pointShadowMap",ge.state.pointShadowMap,Qe)),Y.isSkinnedMesh){xt.setOptional(Q,Y,"bindMatrix"),xt.setOptional(Q,Y,"bindMatrixInverse");let kt=Y.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),xt.setValue(Q,"boneTexture",kt.boneTexture,Qe))}Y.isBatchedMesh&&(xt.setOptional(Q,Y,"batchingTexture"),xt.setValue(Q,"batchingTexture",Y._matricesTexture,Qe),xt.setOptional(Q,Y,"batchingIdTexture"),xt.setValue(Q,"batchingIdTexture",Y._indirectTexture,Qe),xt.setOptional(Q,Y,"batchingColorTexture"),Y._colorsTexture!==null&&xt.setValue(Q,"batchingColorTexture",Y._colorsTexture,Qe));let mn=L.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Z.update(Y,L,et),(yt||se.receiveShadow!==Y.receiveShadow)&&(se.receiveShadow=Y.receiveShadow,xt.setValue(Q,"receiveShadow",Y.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&R.environment!==null&&(Nt.envMapIntensity.value=R.environmentIntensity),Nt.dfgLUT!==void 0&&(Nt.dfgLUT.value=Av()),yt){if(xt.setValue(Q,"toneMappingExposure",C.toneMappingExposure),se.needsLights&&$(Nt,Rt),pe&&O.fog===!0&&ze.refreshFogUniforms(Nt,pe),ze.refreshMaterialUniforms(Nt,O,He,$e,E.state.transmissionRenderTarget[_.id]),se.needsLights&&se.numLightProbeGrids>0){let kt=v,ct=0;for(let Et of E.state.lightProbeGridArray)Et.texture!==null&&(kt.textures[ct]=Et.texture,kt.min[ct]=Et.boundingBox.min,kt.max[ct]=Et.boundingBox.max,kt.resolution[ct]=Et.resolution,kt.intensity[ct]=Et.intensity,ct++);for(let Et in kt)kt[Et].length=ct;Nt.probesSH.value=kt.textures,Nt.probesMin.value=kt.min,Nt.probesMax.value=kt.max,Nt.probesResolution.value=kt.resolution,Nt.probesIntensity.value=kt.intensity}pa.upload(Q,w(se),Nt,Qe)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(pa.upload(Q,w(se),Nt,Qe),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&xt.setValue(Q,"center",Y.center),xt.setValue(Q,"modelViewMatrix",Y.modelViewMatrix),xt.setValue(Q,"normalMatrix",Y.normalMatrix),xt.setValue(Q,"modelMatrix",Y.matrixWorld),O.uniformsGroups!==void 0){let kt=O.uniformsGroups;for(let ct=0,Et=kt.length;ct<Et;ct++){let Tn=kt[ct];qe.update(Tn,et),qe.bind(Tn,et)}}return et}function $(_,R){_.ambientLightColor.needsUpdate=R,_.sunLights.needsUpdate=R,_.sunLightShadows.needsUpdate=R,_.directionalLights.needsUpdate=R,_.directionalLightShadows.needsUpdate=R,_.pointLights.needsUpdate=R,_.pointLightShadows.needsUpdate=R,_.spotLights.needsUpdate=R,_.spotLightShadows.needsUpdate=R,_.rectAreaLights.needsUpdate=R,_.hemisphereLights.needsUpdate=R}function he(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(_,R,L){let O=Je.get(_);O.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Je.get(_.texture).__webglTexture=R,Je.get(_.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:L,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,R){let L=Je.get(_);L.__webglFramebuffer=R,L.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(_,R=0,L=0){ae=_,J=R,X=L;let O=null,Y=!1,pe=!1;if(_){let xe=Je.get(_);if(xe.__useDefaultFramebuffer!==void 0){Be.bindFramebuffer(Q.FRAMEBUFFER,xe.__webglFramebuffer),be.copy(_.viewport),we.copy(_.scissor),Ze=_.scissorTest,Be.viewport(be),Be.scissor(we),Be.setScissorTest(Ze),ie=-1;return}else if(xe.__webglFramebuffer===void 0)Qe.setupRenderTarget(_);else if(xe.__hasExternalTextures)Qe.rebindTextures(_,Je.get(_.texture).__webglTexture,Je.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let lt=_.depthTexture;if(xe.__boundDepthTexture!==lt){if(lt!==null&&Je.has(lt)&&(_.width!==lt.image.width||_.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(_)}}let Me=_.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(pe=!0);let Ke=Je.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ke[R])?O=Ke[R][L]:O=Ke[R],Y=!0):_.samples>0&&Qe.useMultisampledRTT(_)===!1?O=Je.get(_).__webglMultisampledFramebuffer:Array.isArray(Ke)?O=Ke[L]:O=Ke,be.copy(_.viewport),we.copy(_.scissor),Ze=_.scissorTest}else be.copy(H).multiplyScalar(He).round(),we.copy(W).multiplyScalar(He).round(),Ze=me;if(L!==0&&(O=P),Be.bindFramebuffer(Q.FRAMEBUFFER,O)&&Be.drawBuffers(_,O),Be.viewport(be),Be.scissor(we),Be.setScissorTest(Ze),Y){let xe=Je.get(_.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+R,xe.__webglTexture,L)}else if(pe){let xe=R;for(let Me=0;Me<_.textures.length;Me++){let Ke=Je.get(_.textures[Me]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Me,Ke.__webglTexture,L,xe)}}else if(_!==null&&L!==0){let xe=Je.get(_.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,xe.__webglTexture,L)}ie=-1};function j(_){let R=Je.get(_);return(R.__readFormat!==_.format||R.__readType!==_.type)&&(R.__readFormat=_.format,R.__readType=_.type,R.__formatReadable=Qt.textureFormatReadable(_.format),R.__typeReadable=Qt.textureTypeReadable(_.type)),R}this.readRenderTargetPixels=function(_,R,L,O,Y,pe,de,xe=0){if(!(_&&_.isWebGLRenderTarget)){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ke=Be.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Be.bindFramebuffer(Q.READ_FRAMEBUFFER,Me);try{let lt=_.textures[xe],ut=lt.format,tt=lt.type;_.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+xe);let ft=j(lt);if(ft.__formatReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){_t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=_.width-O&&L>=0&&L<=_.height-Y&&Q.readPixels(R,L,O,Y,Fe.convert(ut),Fe.convert(tt),pe)}finally{Be.bindFramebuffer(Q.READ_FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(_,R,L,O,Y,pe,de,xe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Je.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&de!==void 0&&(Me=Me[de]),Array.isArray(Me)&&(Me=Me[0]),Me)if(R>=0&&R<=_.width-O&&L>=0&&L<=_.height-Y){let Ke=Be.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Be.bindFramebuffer(Q.READ_FRAMEBUFFER,Me);let lt=_.textures[xe],ut=lt.format,tt=lt.type;_.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+xe);let ft=j(lt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Jt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Jt),Q.bufferData(Q.PIXEL_PACK_BUFFER,pe.byteLength,Q.STREAM_READ),Q.readPixels(R,L,O,Y,Fe.convert(ut),Fe.convert(tt),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Be.bindFramebuffer(Q.READ_FRAMEBUFFER,Ke);let Ut=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Yd(Q,Ut,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Jt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,pe),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Jt),Q.deleteSync(Ut),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,R=null,L=0){let O=Math.pow(2,-L),Y=Math.floor(_.image.width*O),pe=Math.floor(_.image.height*O),de=R!==null?R.x:0,xe=R!==null?R.y:0;Qe.setTexture2D(_,0),Be.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,L,0,0,de,xe,Y,pe),Be.unbindTexture()},this.copyTextureToTexture=function(_,R,L=null,O=null,Y=0,pe=0){let de,xe,Me,Ke,lt,ut,tt,ft,Jt,Ut=_.isCompressedTexture?_.mipmaps[pe]:_.image;if(L!==null)de=L.max.x-L.min.x,xe=L.max.y-L.min.y,Me=L.isBox3?L.max.z-L.min.z:1,Ke=L.min.x,lt=L.min.y,ut=L.isBox3?L.min.z:0;else{let xt=Math.pow(2,-Y);de=Math.floor(_.width*xt),xe=Math.floor(_.height*xt),_.isDataArrayTexture?Me=Ut.depth:_.isData3DTexture?Me=Math.floor(Ut.depth*xt):Me=1,Ke=0,lt=0,ut=0}O!==null?(tt=O.x,ft=O.y,Jt=O.z):(tt=0,ft=0,Jt=0);let Gt=Fe.convert(R.format),re=Fe.convert(R.type),se;R.isData3DTexture?(Qe.setTexture3D(R,0),se=Q.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(Qe.setTexture2DArray(R,0),se=Q.TEXTURE_2D_ARRAY):(Qe.setTexture2D(R,0),se=Q.TEXTURE_2D),Be.activeTexture(Q.TEXTURE0),Be.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,R.flipY),Be.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Be.pixelStorei(Q.UNPACK_ALIGNMENT,R.unpackAlignment);let ge=Be.getParameter(Q.UNPACK_ROW_LENGTH),Le=Be.getParameter(Q.UNPACK_IMAGE_HEIGHT),rt=Be.getParameter(Q.UNPACK_SKIP_PIXELS),et=Be.getParameter(Q.UNPACK_SKIP_ROWS),Mt=Be.getParameter(Q.UNPACK_SKIP_IMAGES);Be.pixelStorei(Q.UNPACK_ROW_LENGTH,Ut.width),Be.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ut.height),Be.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ke),Be.pixelStorei(Q.UNPACK_SKIP_ROWS,lt),Be.pixelStorei(Q.UNPACK_SKIP_IMAGES,ut);let yt=_.isDataArrayTexture||_.isData3DTexture,Rt=R.isDataArrayTexture||R.isData3DTexture;if(_.isDepthTexture){let xt=Je.get(_),Nt=Je.get(R),mn=Je.get(xt.__renderTarget),kt=Je.get(Nt.__renderTarget);Be.bindFramebuffer(Q.READ_FRAMEBUFFER,mn.__webglFramebuffer),Be.bindFramebuffer(Q.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ct=0;ct<Me;ct++)yt&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Je.get(_).__webglTexture,Y,ut+ct),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Je.get(R).__webglTexture,pe,Jt+ct)),Q.blitFramebuffer(Ke,lt,Ke+de,lt+xe,tt,ft,tt+de,ft+xe,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Be.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Be.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(Y!==0||_.isRenderTargetTexture||Je.has(_)){let xt=Je.get(_),Nt=Je.get(R);Be.bindFramebuffer(Q.READ_FRAMEBUFFER,U),Be.bindFramebuffer(Q.DRAW_FRAMEBUFFER,G);for(let mn=0;mn<Me;mn++)yt?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,xt.__webglTexture,Y,ut+mn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,xt.__webglTexture,Y),Rt?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Nt.__webglTexture,pe,Jt+mn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Nt.__webglTexture,pe),Y!==0?Q.blitFramebuffer(Ke,lt,Ke+de,lt+xe,tt,ft,tt+de,ft+xe,Q.COLOR_BUFFER_BIT,Q.NEAREST):Rt?Q.copyTexSubImage3D(se,pe,tt,ft,Jt+mn,Ke,lt,de,xe):Q.copyTexSubImage2D(se,pe,tt,ft,Ke,lt,de,xe);Be.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Be.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Rt?_.isDataTexture||_.isData3DTexture?Q.texSubImage3D(se,pe,tt,ft,Jt,de,xe,Me,Gt,re,Ut.data):R.isCompressedArrayTexture?Q.compressedTexSubImage3D(se,pe,tt,ft,Jt,Ut.width,Ut.height,Me,Gt,Ut.data):Q.texSubImage3D(se,pe,tt,ft,Jt,de,xe,Me,Gt,re,Ut):_.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,pe,tt,ft,de,xe,Gt,re,Ut.data):_.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,pe,tt,ft,Ut.width,Ut.height,Gt,Ut.data):Q.texSubImage2D(Q.TEXTURE_2D,pe,tt,ft,de,xe,Gt,re,Ut);Be.pixelStorei(Q.UNPACK_ROW_LENGTH,ge),Be.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Le),Be.pixelStorei(Q.UNPACK_SKIP_PIXELS,rt),Be.pixelStorei(Q.UNPACK_SKIP_ROWS,et),Be.pixelStorei(Q.UNPACK_SKIP_IMAGES,Mt),pe===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&Q.generateMipmap(se),Be.unbindTexture()},this.initRenderTarget=function(_){Je.get(_).__webglFramebuffer===void 0&&Qe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Qe.setTextureCube(_,0):_.isData3DTexture?Qe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Qe.setTexture2DArray(_,0):Qe.setTexture2D(_,0),Be.unbindTexture()},this.resetState=function(){J=0,X=0,ae=null,Be.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ft._getUnpackColorSpace()}};var _a={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ui=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Rv=new hr(-1,1,1,-1,0,1),ju=class extends Ct{constructor(){super(),this.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ot([0,2,0,0,2,0],2))}},Cv=new ju,Os=class{constructor(e){this._mesh=new Ge(Cv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Rv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var va=class extends ui{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ys.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Os(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends ui{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},mh=class extends ui{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ya=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:En}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new va(_a),this.copyPass.material.blending=gs,this.timer=new bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(a instanceof Go?i=!0:a instanceof mh&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var _r=class extends ui{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var Up={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Hs=class n extends ui{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,a,{type:En,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new _n(r,a,{type:En,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new _n(r,a,{type:En,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=Up;this.highPassUniforms=ys.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ys.clone(_a.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,premultipliedAlpha:!0,blending:An,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new vt,this._fsQuad=new Os(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Hs.BlurDirectionX=new Ee(1,0);Hs.BlurDirectionY=new Ee(0,1);var Vo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var gh=class extends ui{constructor(){super(),this.isOutputPass=!0,this.uniforms=ys.clone(Vo.uniforms),this.material=new oa({name:Vo.name,uniforms:this.uniforms,vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader}),this._fsQuad=new Os(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ft.getTransfer(this._outputColorSpace)===Yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Eo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===To?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ro&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Tt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ct;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let d=n[f],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(d)}for(let f in r){let d=Fp(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let p=[];for(let y=0;y<a[f].length;++y)p.push(a[f][y][u]);let g=Fp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function Fp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?ti:f.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new nn(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=f.count;u<p;u++)for(let g=0;g<t;g++){let y=f.getComponent(u,g);o.setComponent(u+d,g,y)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var Hp=new Float64Array(1),Bp=new Int32Array(Hp.buffer);function xh(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),d=0;for(let E of i){let m=E.itemSize;for(let M=0;M<r;M++)for(let N=0;N<m;N++){let C=Math.trunc(E.getComponent(M,N)*l+c)+0;f[M*s+d+N]=C===C?C:.5}d+=m}let u=1;for(;u<r*2;)u<<=1;let p=u-1,g=new Uint32Array(u).fill(4294967295),y=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),h=new Uint32Array(a),S=0;for(let E=0;E<a;E++){let m=t?t.getX(E):E,M=y[m];if(M===4294967295){let N=m*s,C=-2128831035;for(let I=0;I<s;I++)Hp[0]=f[N+I],C^=Bp[0]^Bp[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let B=C&p;for(;;){let I=g[B];if(I===4294967295){x[S]=m,M=S++,g[B]=m;break}let P=I*s,U=!0;for(let G=0;G<s;G++)if(f[P+G]!==f[N+G]){U=!1;break}if(U){M=y[I];break}B=B+1&p}y[m]=M}h[E]=M}let T=x.subarray(0,S),v=new Map,b=n.clone();for(let E in n.attributes)b.setAttribute(E,Op(n.attributes[E],T,v));for(let E in n.morphAttributes)b.morphAttributes[E]=n.morphAttributes[E].map(m=>Op(m,T,v));return b.setIndex(S>65535?new rr(h.buffer,1):new sr(h,1)),b}function Op(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var hn="#05060a",ht=Math.PI*2,_i={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Oe(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=hn,n.lineJoin="round",n.stroke())}function xi(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function si(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),(zs[0]||zs[1]!==1)&&(n.translate(zs[0],0),n.scale(1-zs[0]*.006,zs[1])),t(s),n.restore()}function Xo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=hn,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function fi(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function Pv(n,e,t){Xo(n,76,0,ht,25,"#2c3440",5.5),Xo(n,85.5,0,ht,6,"#a9b7c6",0),Xo(n,81.5,0,ht,2.5,"#5c697a",0),Xo(n,66,0,ht,5,"#141922",0),si(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),si(n,t,()=>{let i=ht/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ht),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=hn,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=hn,n.stroke()}),si(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ht),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=hn,n.stroke()},ht/t/2)}var Iv={vibrosword(n){let e=_i.melee;si(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];fi(n,e.c,14,()=>Oe(n,t,"#e9f2fb",6)),n.save(),Oe(n,t,null,0),n.clip(),Oe(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Oe(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=_i.melee;si(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Oe(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Oe(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Oe(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Oe(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};si(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];fi(n,"#c86bff",24,()=>Oe(n,t,e.c,5.5)),n.save(),Oe(n,t,null,0),n.clip(),Oe(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Oe(n,t,null,5.5)})},hydrohammer(n){let e=_i.melee;si(n,4,()=>{Oe(n,[[84,-11],[104,-11],[104,11],[84,11]],xi(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Oe(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],xi(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Oe(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=_i.gun;si(n,6,()=>{for(let t of[-9,0,9])Oe(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],xi(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Oe(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ht),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};si(n,6,()=>{Oe(n,[[88,-14],[112,-14],[112,14],[88,14]],xi(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Oe(n,[[110,-16],[123,-16],[123,16],[110,16]],xi(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=_i.gun;n.save(),Oe(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Oe(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),fi(n,"#6ff",22,()=>Oe(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Oe(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Oe(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};si(n,2,()=>{Oe(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],xi(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Oe(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),fi(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ht),n.fill()})})},missilepod(n){let e=_i.blast;si(n,4,()=>{for(let t of[-17,0,17])Oe(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Oe(n,[[84,-30],[110,-30],[110,30],[84,30]],xi(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=hn;for(let t of[-20,0,20])Oe(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],hn,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};si(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ht),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ht),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ht),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=hn,n.beginPath(),n.arc(106,0,20,0,ht),n.stroke(),Oe(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};si(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];fi(n,"#ff7a1a",20,()=>Oe(n,t,"#ff4a1a",5.5)),Oe(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Oe(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],xi(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};Xo(n,112,0,ht,9,"#1b2b66",5),fi(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ht,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),si(n,6,()=>{Oe(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],xi(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Oe(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},Lv={vibrosword:[_i.melee,4],chainaxe:[_i.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[_i.melee,4],gatling:[_i.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[_i.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[_i.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},Dv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},zs=[0,1];function tf(n,e){zs=[0,1],Pv(n,...Lv[e]),zs=Dv[e],Iv[e](n),zs=[0,1]}var Zt=41,dt=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ht+i),t(s),n.restore()};function Wt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ht),n.arc(0,0,e,0,ht,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=hn,n.beginPath(),n.arc(0,0,t,0,ht),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ht),n.stroke())}function Ht(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ht),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=hn,n.stroke())}function St(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=hn,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function _h(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let d=e+c*(.32+f*.1),u=.07*80/d;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+f%2*u/2)*d,Math.sin(p+f%2*u/2)*d,c*.055*(1-f*.2),0,ht),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=hn,n.lineJoin="round",n.stroke())}function Nv(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function Ji(n,e,t){n.save(),n.beginPath(),Nv(n,e),n.clip(),t(),n.restore()}function Wo(n,e,t,i=5,s="#d5dfea"){Ht(n,e,t,i,s,3),St(n,[[e-i*.5,t],[e+i*.5,t]],1.8,hn)}function rn(n,e,t,i=56){Wt(n,Zt,i,"#1b222d",5),n.beginPath(),n.arc(0,0,(Zt+i)/2+1,0,ht),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,(Zt+i)/2+2,0,ht),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var ef=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=hn,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},Uv={berserker(n){Wt(n,Zt,96,"#4a0d1a"),dt(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Oe(n,e,"#ff3348",0),Ji(n,e,()=>{Oe(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),St(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Oe(n,e,null,5.5),St(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,hn)}),rn(n,"#d5dee8","#fff"),dt(n,6,()=>Oe(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Wt(n,Zt,100,"#3c4756"),dt(n,6,()=>{_h(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ht/12),dt(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Oe(n,e,"#8fa3b8",0),Ji(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),St(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Oe(n,e,null,5.5),Oe(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),rn(n,"#4da3ff","#dff0ff")},assassin(n){Wt(n,Zt,86,"#191327"),dt(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Oe(n,t,e%2?"#2b2440":"#b066ff",0),Ji(n,t,()=>{Oe(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),St(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Oe(n,t,null,5.5)}),rn(n,"#b066ff","#f1e2ff")},mage(n){Wt(n,Zt,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ht/6)*e,Math.sin(i*ht/6)*e]);fi(n,"#29e0d0",10,()=>St(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),dt(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Oe(n,t,"#1fbcae",0),Ji(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),St(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Oe(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];St(n,i,4.5,"#eafffc",2.5)}),rn(n,"#29e0d0","#eafffc",60)},hunter(n){Wt(n,Zt,88,"#16332c"),dt(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Oe(n,e,"#2f7d5c",0),Ji(n,e,()=>{Oe(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),St(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Oe(n,e,null,5.5),fi(n,"#00f0ff",10,()=>St(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),rn(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Oe(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Oe(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Wt(n,Zt,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ht),n.arc(0,0,Zt,0,ht,!0),n.clip(),Oe(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ht),n.fill();for(let e of[-24,0,24])Oe(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])St(n,[[e*62,8+t*.6],[e*98,t]],4.5,hn);for(let e of[-1,1]){Ht(n,e*74,78,27,"#ffb84d",5.5),Ht(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])Ht(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}rn(n,"#00f0ff","#dffcff",54)},rat(n){dt(n,12,()=>Oe(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Wt(n,Zt,104,"#d95a3a"),Wt(n,60,82,"#5a2417",4),dt(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ht/6)*13,Math.sin(t*ht/6)*13]);Oe(n,e,"#d5dee8",4),Ht(n,93,0,5.5,"#5c697a",3)}),dt(n,9,()=>Oe(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),rn(n,"#ff6b6b","#ffe0dc")},rex(n){Wt(n,Zt,92,"#3b1018"),dt(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Oe(n,e,"#e8364a",0),Ji(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Oe(n,e,null,6);for(let t of[-17,0,17])St(n,[[100,t],[125,t]],4.5,hn);for(let t of[-26,-9,8,25])Ht(n,109,t,5.5,"#e8f0f8",3);Oe(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),dt(n,4,()=>Wo(n,78,0,9),ht/8),rn(n,"#ffd23d","#fff7c9")},octo(n){dt(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";St(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),St(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])Ht(n,r,a+5,3.2,"#ffd0ee",0)}),Wt(n,Zt,78,"#6b46e0"),dt(n,8,()=>Ht(n,66,0,6,"#29e0ff",3.5),ht/16),rn(n,"#ff7ad9","#ffe3f7",54)},rider(n){dt(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];St(n,t,14,"#93a2b3",5),St(n,t,5,"#f3f8ff"),Ht(n,121,e*40,8,"#ff7a1a",4.5)}}),dt(n,2,()=>{n.save(),n.translate(0,-82),Wt(n,16,40,"#171b23",5),n.save(),dt(n,14,()=>St(n,[[34,0],[40,0]],4,"#5c697a")),dt(n,8,()=>St(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ht),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),Ht(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ht/2]){n.save(),n.rotate(e),_h(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Oe(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Wt(n,Zt,70,"#ffb000"),dt(n,6,()=>Oe(n,[[58,-5],[70,-9],[70,9],[58,5]],hn,0)),rn(n,"#d5dfea","#fff",57)},tesla(n){Wt(n,Zt,108,"#24324a"),Wt(n,90,108,"#5b7492",4),fi(n,"#7fdfff",16,()=>dt(n,9,()=>St(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),dt(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Oe(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],xi(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);fi(n,"#7fdfff",18,()=>Ht(n,118,0,9,"#eafaff",4))}),rn(n,"#7fdfff","#fff",58)},cactus(n){dt(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Oe(n,e,"#3fd67f",0),Ji(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])St(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");St(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Oe(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])St(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),dt(n,6,e=>{if(e%2)return Ht(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)Ht(n,88+Math.cos(t*ht/5)*9,Math.sin(t*ht/5)*9,7,"#ff6fae",3);Ht(n,88,0,5.5,"#fcee0a",3)},ht/12),rn(n,"#59f2a1","#e4fff0",54)},erin(n){Wt(n,Zt,96,"#37424f"),dt(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Oe(n,e,"#fcee0a",0),Ji(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Oe(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Oe(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),St(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Oe(n,e,null,6);for(let t of[-34,34])Wo(n,72,t,5.5);St(n,[[104,26],[112,34],[106,40],[114,48]],3.5,hn)}),rn(n,"#8fa3b8","#f0f6fb")},jack(n){Wt(n,Zt,116,"#c96a14",6),dt(n,6,()=>{_h(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),Ht(n,88,0,.1,null,0)},ht/12),dt(n,6,()=>{Ht(n,88,0,21,"#2a1a10",5.5),Ht(n,88,0,14,xi(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),Ht(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ht/4+ht/24*2),Oe(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();rn(n,"#ff2a55","#ffd0da",57)},dj(n){Wt(n,Zt,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ht),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ht/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];dt(n,24,t=>{let i=e[t%12];Oe(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Wt(n,Zt,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ht),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),dt(n,4,()=>Ht(n,112,0,6.5,"#fcee0a",4))},spam(n){Wt(n,Zt,104,"#e8a800"),dt(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Oe(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Oe(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),St(n,[[-i,-t],[-6,-5]],3.5,hn),St(n,[[-i,t],[-6,5]],3.5,hn),e%2?(Ht(n,2,0,11,"#ff2a55",4.5),ef(n,"!",2,0,15,"#fff",Math.PI/2)):Ht(n,2,0,8,"#00c8f0",4),n.restore()}),rn(n,"#fcee0a","#fffce0")},nova(n){Wt(n,Zt,118,"#0b2a55",6),Wt(n,104,118,"#1586c4",4),dt(n,8,e=>{fi(n,"#00f0ff",6,()=>{St(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),St(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),Ht(n,98,e%2?9:-9,6,"#eaffff",3.5),Ht(n,82,19,4.5,"#ff7ad9",3)}),dt(n,4,()=>{Oe(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),St(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),St(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])St(n,[[106,e],[113,e]],4,"#d5dfea")},ht/16),rn(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])dt(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Oe(n,a,i,0),Ji(n,a,()=>{Oe(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),St(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Oe(n,a,null,5)},t*3);rn(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Wt(n,Zt,118,e?"#f2f7fb":"#1fb3aa",6),Wt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ht),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])St(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);St(n,[[0,-118],[0,-Zt]],7,"#fcee0a",4),St(n,[[0,Zt],[0,118]],7,"#fcee0a",4),ef(n,"0",-77,0,46,"#eafffc"),ef(n,"1",77,0,46,"#29e0d0"),rn(n,"#fcee0a","#fff",53)},chrono(n){dt(n,16,()=>Oe(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Wt(n,Zt,112,"#f0b83c",5.5),Wt(n,56,98,"#dff6ff",5),dt(n,12,e=>St(n,[[e%3?88:80,0],[95,0]],e%3?4:7,hn)),n.save(),n.rotate(-.95),Oe(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Oe(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),dt(n,8,()=>Wo(n,105,0,4.5,"#fff3c4"),ht/16),rn(n,"#f0b83c","#fff3c4",57)},david(n){Wt(n,Zt,116,"#e3e9ef",6),Wt(n,98,116,"#b7c3cf",4),dt(n,8,()=>{Oe(n,[[62,-13],[96,-13],[96,13],[62,13]],xi(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])St(n,[[68,e],[90,e]],2.4,"#7d8b99")}),dt(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Oe(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),St(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),St(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),rn(n,"#f6c343","#fff6d6",57)},sheep(n){dt(n,11,()=>Ht(n,100,0,27,"#c9a7ff",6)),Ht(n,0,0,104,"#c9a7ff",0),dt(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),dt(n,9,()=>Ht(n,78,0,19,"#dcc6ff",4.5),.2),dt(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),dt(n,3,()=>fi(n,"#fcee0a",8,()=>Oe(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Wt(n,Zt,64,"#e9dcff",5),rn(n,"#7fdfff","#fff",54)},maiden(n){dt(n,12,e=>Oe(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Wt(n,Zt,100,"#2c2533",5.5),Wt(n,90,100,"#d8b46a",4),dt(n,12,e=>{Oe(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),St(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),dt(n,12,()=>Ht(n,84,0,4.5,"#d8b46a",3),ht/24),rn(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Wt(n,Zt,96,"#20262f"),dt(n,7,i=>{_h(n,55,t[i],.41,...e[i],5.5),Wo(n,t[i]-14,16,4.6),Wo(n,t[i]-14,-16,4.6)}),dt(n,7,()=>{for(let i of[70,82,94])St(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ht/14),rn(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];dt(n,7,()=>{Oe(n,e,"#ff7ad9",6),Ji(n,e,()=>{Oe(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),St(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),dt(n,7,t=>Ht(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),rn(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Wt(n,Zt,88,"#2b1145"),dt(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];St(n,i,15,"#6a2bb8",5),St(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),dt(n,4,()=>{Oe(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),Ht(n,91,0,10,"#ff2a8a",4),Oe(n,[[91,-8],[94,0],[91,8],[88,0]],hn,0),Ht(n,95,-4,2.4,"#fff",0)},ht/16),rn(n,"#ff2a8a","#ffd0e6",56)},undead(n){Wt(n,Zt,92,"#16382c"),fi(n,"#59f2a1",12,()=>dt(n,5,()=>Ht(n,76,0,6,"#8dffc4",0),ht/10)),dt(n,10,()=>{St(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),St(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),dt(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),Ht(n,0,-5,20,"#ecebd6",5.5),Oe(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),Ht(n,-8,-4,5.6,"#0f2a20",0),Ht(n,8,-4,5.6,"#0f2a20",0),Ht(n,-8,-4,2.4,"#8dffc4",0),Ht(n,8,-4,2.4,"#8dffc4",0),St(n,[[-3,14],[-3,21]],2.6,hn),St(n,[[4,14],[4,21]],2.6,hn),n.restore()}),rn(n,"#59f2a1","#e4fff0",55)}};function nf(n,e){Uv[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,Zt-2.5,0,ht),n.fill(),n.restore()}var ks=Math.PI*2,$i=272,Ma=80,rf=n=>n&&n.stops?rf(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function Fv(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(d,u)=>{let p=t.M;return[p[0]*d+p[2]*u+p[4],p[1]*d+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(d,u,p,g,y,x)=>{let[h,S,T,v,b,E]=t.M;t.M=[h*d+T*u,S*d+v*u,h*p+T*g,S*p+v*g,h*y+T*x+b,S*y+v*x+E]},l=(d,u)=>{for(let p=1;p<=d;p++)a().p.push(s(...u(p/d)))},c=()=>{let d={stops:[],addColorStop(u,p){d.stops.push(p)}};return d},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(d,u){o(1,0,0,1,d,u)},scale(d,u){o(d,0,0,u,0,0)},rotate(d){o(Math.cos(d),Math.sin(d),-Math.sin(d),Math.cos(d),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(d,u){i.push({p:[s(d,u)],l:[d,u]})},lineTo(d,u){if(!a())return f.moveTo(d,u);a().p.push(s(d,u)),a().l=[d,u]},quadraticCurveTo(d,u,p,g){let[y,x]=a().l;l(6,h=>{let S=1-h;return[S*S*y+2*S*h*d+h*h*p,S*S*x+2*S*h*u+h*h*g]}),a().l=[p,g]},bezierCurveTo(d,u,p,g,y,x){let[h,S]=a().l;l(8,T=>{let v=1-T;return[v*v*v*h+3*v*v*T*d+3*v*T*T*p+T*T*T*y,v*v*v*S+3*v*v*T*u+3*v*T*T*g+T*T*T*x]}),a().l=[y,x]},arc(d,u,p,g,y,x){let h=y-g;x&&h>0&&(h-=ks),!x&&h<0&&(h+=ks);let S=Math.abs(h)>ks-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(h)*Math.sqrt(p*r())*1.15)));if(S){i.push({p:Array.from({length:T},(v,b)=>s(d+Math.cos(b/T*ks)*p,u+Math.sin(b/T*ks)*p)),closed:!0,r:p*r(),c:s(d,u),l:[d+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let v=0;v<=T;v++){let b=g+h*v/T;a().p.push(s(d+Math.cos(b)*p,u+Math.sin(b)*p))}a().l=[d+Math.cos(y)*p,u+Math.sin(y)*p]},rect(d,u,p,g){f.moveTo(d,u),f.lineTo(d+p,u),f.lineTo(d+p,u+g),f.lineTo(d,u+g),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let d=rf(t.fillStyle),u=i.length&&i[0].r>78;if(!d||t.erase||t.globalAlpha<.6||t.clip&&!u||d==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],g=i.slice(1).filter(y=>y.r&&p.r&&y.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:g.map(y=>y.p),c:d,neon:t.shadowBlur>0})},stroke(){let d=rf(t.strokeStyle),u=t.lineWidth*r();if(!(!d||t.erase||t.globalAlpha<.6||t.clip||d==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let g=p.p.length,y=x=>Array.from({length:g},(h,S)=>[p.c[0]+Math.cos(S/g*ks)*x,p.c[1]+Math.sin(S/g*ks)*x]);n.push({p:y(p.r+u/2),holes:[y(p.r-u/2)],c:d,neon:t.shadowBlur>0})}else if(p.p.length>1){let g=p.closed?[...p.p,p.p[0]]:p.p,y=[],x=[];g.forEach((h,S)=>{let T=g[Math.max(0,S-1)],v=g[Math.min(g.length-1,S+1)],b=Math.hypot(v[0]-T[0],v[1]-T[1])||1,E=-(v[1]-T[1])/b*u/2,m=(v[0]-T[0])/b*u/2;y.push([h[0]+E,h[1]+m]),x.unshift([h[0]-E,h[1]-m])}),n.push({p:[...y,...x],holes:[],c:d,neon:t.shadowBlur>0})}}}};for(let d of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,d,{get:()=>t[d],set:u=>{t[d]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:d=>{t.erase=d==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}var Bv=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},zp=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function sf(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new Ct;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new nn(o,a.itemSize))}return s}function af(n,e,t,i,s,r){let{g:a,out:o}=Fv();(n==="crown"?nf:tf)(a,e);let l=t/128,c=new Float32Array(Ma*Ma),f=$i/Ma,d=[],u=[],p=[],g=0,y=0;if(n==="crown"){let m=7;for(let N of e)m=(m*31+N.charCodeAt(0))%9973;let M=5+m%3;for(let N of o){let C=Math.max(...N.p.map(([I,P])=>Math.hypot(I,P))),B=Math.min(...N.p.map(([I,P])=>Math.hypot(I,P)));C>78&&B>C*.97&&(N.p=N.p.map(([I,P])=>{let U=(Math.atan2(P,I)/ks+1)%1*M,G=Math.floor(U),J=U-G,X=1-(.1+.14*(m*(G+3)*7%10)/10)*(J<.82?1-J/.82:(J-.82)/.18);return[I*X,P*X]}))}}for(let m of o){let M=Bv(m.p);if(M<55)continue;let N=1e9,C=-1e9,B=1e9,I=-1e9;for(let[H,W]of m.p)N=Math.min(N,H),C=Math.max(C,H),B=Math.min(B,W),I=Math.max(I,W);let P=[],U=H=>Math.max(0,Math.min(Ma-1,Math.floor((H+$i/2)/f)));for(let H=U(B);H<=U(I);H++)for(let W=U(N);W<=U(C);W++){let me=(W+.5)*f-$i/2,ee=(H+.5)*f-$i/2;zp(m.p,me,ee)&&!m.holes.some(K=>zp(K,me,ee))&&P.push(H*Ma+W)}let G=P.length?P.map(H=>c[H]).sort((H,W)=>H-W):[c[U((B+I)/2)*Ma+U((N+C)/2)]],J=n==="crown"&&m.holes.length&&M>9e3,X=J?.03*y++:Math.min(s*1.7,G[Math.floor(G.length*.62)]),ae=s*(M>9e3?.8:M>1300?1:M>350?.62:.4),ie=Math.min(X+ae,n==="crown"?s*2.1:9);for(let H of P)c[H]=Math.max(c[H],ie);let oe=H=>H.map(W=>new Ee(W[0]*l,W[1]*l)),be=new Pn(oe(m.p));for(let H of m.holes)be.holes.push(new ps(oe(H)));let we=Math.min(.045,Math.sqrt(M)*l*.09),Ze=8e-4*(g++%40),fe;try{fe=new Un(be,{depth:Math.max(.02,ie-we),bevelEnabled:!0,bevelThickness:we,bevelSize:we,bevelOffset:-we*.5,bevelSegments:1,curveSegments:1})}catch{continue}fe=fe.index?fe.toNonIndexed():fe,fe.rotateX(Math.PI/2).translate(0,i+ie-we*1+Ze,0);let Re=new De(m.c),Ue=fe.attributes.position,$e=fe.attributes.uv,He=new Float32Array(Ue.count*3);for(let H=0;H<Ue.count;H++){let W=Ue.getX(H),me=Ue.getZ(H);$e.setXY(H,.5+W/l/$i,.5-me/l/$i),r&&Ue.setY(H,Ue.getY(H)+r*Math.max(0,1-Math.hypot(W,me)/t)),He.set([Re.r,Re.g,Re.b],H*3)}fe.setAttribute("color",new nn(He,3));let nt=fe.groups[0].count,It=(H,W)=>{let me=new Ct;for(let ee of["position","normal","uv","color"]){let K=fe.attributes[ee];me.setAttribute(ee,new nn(K.array.slice(H*K.itemSize,W*K.itemSize),K.itemSize))}return me};m.neon?p.push(sf(It(0,Ue.count),i+.03)):(d.push(sf(It(0,nt),i+.03)),u.push(sf(It(nt,Ue.count),i+.03)))}let x=m=>(m=m.filter(M=>M.attributes.position.count)).length?Tt(m):null,h={cap:x(d),side:x(u),neon:x(p)},S=x([...d,...u,...p]);for(let m of["normal","uv","color"])S.deleteAttribute(m);let T=xh(S,.002);T.computeVertexNormals(),h.ink=T;let v=document.createElement("canvas");v.width=v.height=512;let b=v.getContext("2d");b.scale(512/$i,512/$i),b.translate($i/2,$i/2),(n==="crown"?nf:tf)(b,e);let E=new Ps(v);return E.colorSpace=dn,E.anisotropy=4,h.map=E,h}var lf=Math.PI*2,kp=5.05,cf=.25,Ov=(n,e,t)=>Array.from({length:8},(i,s)=>[n+Math.cos((s+.5)/8*lf)*t,e+Math.sin((s+.5)/8*lf)*t]),Hv={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]]},of=(n,e,t,i)=>{let s=new Pn(n.map(r=>new Ee(...r)));return e&&s.holes.push(new ps(e.map(r=>new Ee(...r)))),new Un(s,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:-i,bevelSegments:1}).translate(0,0,-t/2)};function zv(n,e){let t=n.attributes.position,i=[],s=.07,r=e?kp+s:kp-s,a=l=>e?l[1]-r:r-l[1];for(let l=0;l<t.count;l+=3){let c=[0,1,2].map(d=>[t.getX(l+d),t.getY(l+d),t.getZ(l+d)]),f=[];for(let d=0;d<3;d++){let u=c[d],p=c[(d+1)%3],g=a(u),y=a(p);if(g>=0&&f.push(u),g*y<0){let x=g/(g-y);f.push(u.map((h,S)=>h+(p[S]-h)*x))}}for(let d=1;d+1<f.length;d++)i.push(...f[0],...f[d],...f[d+1])}let o=new Ct;return o.setAttribute("position",new ot(i,3)),o.computeVertexNormals(),o}function Gp(n,e){let t=n.attributes.position,i=n.attributes.normal,s=[],r=new De,a=new De("#fff52a"),o=new De("#ffe600"),l=new De("#ff3d78"),c=new De("#5a0a4a");for(let f=0;f<t.count;f++){let d=t.getY(f)/10,u=i.getZ(f);u>.95?r.lerpColors(o,a,d):u>.3?r.set(i.getY(f)+i.getX(f)*-.5>0?"#fffbd0":"#d98a00"):r.lerpColors(c,l,da.clamp(t.getZ(f)/2.6+.5,0,1)),s.push(r.r,r.g,r.b)}n.setAttribute("color",new ot(s,3));for(let f=0;f<t.count;f++)t.setX(f,t.getX(f)+e+(t.getY(f)-5)*cf);return n.computeVertexNormals(),n}function Vp({cel:n,inkOf:e,inkMat:t,neon:i,glowTex:s,add:r}){let a=new We,o=n(new tn({vertexColors:!0,flatShading:!0,metalness:0,roughness:.4,envMapIntensity:.7,emissive:5917184,emissiveIntensity:1})),l=n(new tn({color:723478,metalness:.6,roughness:.35,flatShading:!0})),c=[],f=i(3528959,1.5),d=i(16735432,1.5),u=y=>{let x=new Ge(e(y),t);return x.scale.setScalar(1),x};for(let y of[0,1]){let x=new We,h=[];a.add(x);let S=0,T=6.4+6.4+2.4+6.8+2.8+4*.95;for(let I of"SPIN!"){let[P,U,G]=Hv[I],J=new We,X=of(U.map(([oe,be])=>[oe-P/2,be]),G&&G.map(([oe,be])=>[oe-P/2,be]),2.2,.26),ae=[!0,!1].map(oe=>{let be=Gp(zv(X,oe),0),we=new We;return we.add(new Ge(be,o),u(be)),J.add(we),we}),ie=null;if(I==="!"){let oe=Gp(of(Ov(0,0,1.4),null,2.2,.26),0);ie=new We;let be=new We;oe.translate(1.25,0,0),be.add(new Ge(oe,o),u(oe)),be.position.x=0,ie.add(be),ie.position.set(-.2-5*cf+.35,1.3,0),J.add(ie)}J.position.set(S+P/2-T/2,-5,0),J.userData={hs:ae,dot:ie,x:J.position.x},S+=P+.95,x.add(J),h.push(J)}let v=T/2+2,b=I=>I*cf,E=(I,P,U,G)=>{let J=G?[[-v+b(I),I],[v-2+b(I),I],[v+b(I+2),I+2],[v+b(P),P],[-v+b(P),P]]:[[-v+b(I),I],[v+b(I),I],[v+b(P),P],[-v+2+b(P),P],[-v+b(P-2),P-2]],X=of(J.map(([ie,oe])=>[ie+U,oe]),null,.9,.2).translate(0,0,-2.2),ae=new We;return ae.add(new Ge(X,l),u(X)),[ae,J.map(([ie,oe])=>new V(ie+U,oe,-1.68))]},[m,M]=E(.12,6.7,.5,!1),[N,C]=E(-6.7,-.12,-.5,!0),B=(I,P)=>new Ge(Tt(I.slice(1).map((U,G)=>new kn(new gi(I[G],U),1,.17,6))),P);m.add(B(M.slice(1),f)),N.add(B([C[4],C[0],C[1],C[2]],d)),x.add(m,N),x.position.set(y?3.9:-3.9,y?-7.1:7.1,y?1.2:-.6),c.push({L:x,letters:h,u:m,d:N})}let p=new Ge(new qt(78,56),r(s(),6962431,.5));p.position.z=-7,a.add(p);let g=y=>y*y*(3-2*y);return{root:a,step(y,x,h,S){x&&(y=.01);let T=Math.pow(Math.max(0,Math.sin(y*Math.PI*2.2)),3);a.rotation.set(.04+.05*Math.sin(y*.83)+S*.12,-.05+.2*Math.sin(y*.62)+h*.28,.012*Math.sin(y*.9)),a.scale.setScalar(1+.014*T);let v=y%5.3,b=v<.32?(Math.floor(v*25)%2?1:-.6)*(1-v/.32):0;c.forEach((E,m)=>{E.L.rotation.y=.05*Math.sin(y*.8+m*1.7),E.L.position.z=(m?1.2:-.6)+.5*Math.sin(y*1.05+m*2.2),E.u.position.x=b*.8,E.d.position.x=-b*.8,E.letters.forEach((M,N)=>{let C=(y+1.2)%7.5-(m*5+N)*.16,B=C>0&&C<.95?C/.95:0,I=Math.max(0,Math.sin(y*2.6-N*.55-m*.9));M.rotation.y=g(B)*lf,M.position.z=Math.sin(B*Math.PI)*4.2+.35*I,M.position.y=-5+.22*I;let[P,U]=M.userData.hs;P.position.x=.22+b,U.position.x=-.22-b,M.userData.dot&&(M.userData.dot.rotation.y=x?0:y*4.5)})})}}}var kv=Math.PI*2,Gv={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},hf={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};Object.assign(hf,{_iron:["#ff2a55",[["ram",0,.22,.9],["ram",.26,.15,.7],["ram",.45,.22,.84],["ram",.72,.2,.76]]],_wild:["#59f2a1",[["claw",0,.24,.95],["claw",.27,.18,.74],["claw",.48,.23,.9],["claw",.75,.2,.8]]],_hack:["#00f0ff",[["step",0,.3,.92],["bolt",.34,.14,.7],["step",.51,.28,.84],["bolt",.83,.13,.66]]],_philo:["#b066ff",[["moon",0,.42,.95],["moon",.5,.42,.82]]]});function uf(n,e=1.2,t=1.42,i=2.62,s){let[r,a]=hf[n]||hf.vibrosword,o=s||r,l=new De(o),c=new De("#2b3650"),f=new De("#46556f"),d=new De("#e8f1fa"),u=new De("#93a5bb"),p=new De("#141a26"),g=[],y=[],x=[],h=(v,b,E,m,M=g)=>{if(M.push(...v,...b,...E),m)for(let N=0;N<3;N++)y.push(m.r,m.g,m.b)},S=(v,b,E,m,M,N)=>{h(v,b,E,M,N),h(v,E,m,M,N)};a.forEach(([v,b,E,m])=>{let M=Gv[v],N=M.map(([I,P])=>{let U=t+(i-t)*P*m,G=oe=>-(b+I*E)*kv-.42*Math.max(0,oe-t)/(i-t),J=1+.1*P*m,X=(oe,be)=>{let we=G(oe);return[Math.cos(we)*oe,be,Math.sin(we)*oe]},ae=e+(U-e)*.5,ie=e+(U-e)*.8;return[X(e,J+.16),X(ae,J+.2+.12*P),X(ie,J+.13),X(U,J-.03),X(ie,J-.15),X(e,J-.2)]});for(let I=0;I+1<N.length;I++){let P=N[I],U=N[I+1],G=I===N.length-2;S(P[0],P[1],U[1],U[0],G?c:l),S(P[1],P[2],U[2],U[1],G?c:I%2?f:c),S(P[2],P[3],U[3],U[2],G?u:d),S(P[3],P[4],U[4],U[3],p),S(P[4],P[5],U[5],U[4],p),S(P[5],P[0],U[0],U[5],p);let J=(X,ae)=>[X[0],X[1]+ae,X[2]];G||S(J(P[1],.012),J(P[1].map((X,ae)=>X+(P[2][ae]-X)*.16),.014),J(U[1].map((X,ae)=>X+(U[2][ae]-X)*.16),.014),J(U[1],.012),null,x)}let C=N[0],B=N[N.length-1];for(let I=1;I<5;I++)h(C[0],C[I+1],C[I],u),h(B[0],B[I],B[I+1],u)});let T=(v,b)=>{let E=0;for(let M=0;M<v.length;M+=9)E+=v[M]*(v[M+4]*v[M+8]-v[M+5]*v[M+7])-v[M+1]*(v[M+3]*v[M+8]-v[M+5]*v[M+6])+v[M+2]*(v[M+3]*v[M+7]-v[M+4]*v[M+6]);if(b&&E<0)for(let M=0;M<v.length;M+=9)for(let N=0;N<3;N++)[v[M+3+N],v[M+6+N]]=[v[M+6+N],v[M+3+N]];let m=new Ct;return m.setAttribute("position",new ot(v,3)),b&&m.setAttribute("color",new ot(b,3)),m.computeVertexNormals(),m};return{body:T(g,y),edge:T(x),col:o}}var Rn=Math.PI*2,Pe=(n,e,t)=>new V(n,e,t);function Wp({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=H=>{H=H.index?H.toNonIndexed():H;for(let W of Object.keys(H.attributes))["position","normal","uv"].includes(W)||H.deleteAttribute(W);return H.computeVertexNormals(),H},l=H=>(H=H.index?H.toNonIndexed():H,H),c=(H,W,me,ee=0,K=0,k=0,ne=.07)=>{let q=new Pn,te=H/2-ne,le=W/2-ne,_e=Math.min(te,le)*.35;return[[-te+_e,-le],[te-_e,-le],[te,-le+_e],[te,le-_e],[te-_e,le],[-te+_e,le],[-te,le-_e],[-te,-le+_e]].forEach((Ne,it)=>q[it?"lineTo":"moveTo"](...Ne)),q.closePath(),o(new Un(q,{depth:me-2*ne,bevelEnabled:!0,bevelSize:ne,bevelThickness:ne,bevelSegments:1}).translate(ee,K,k-me/2+ne))},f=(H,W,me,ee,K=16)=>l(new Sn(H,K,K>>1).translate(W,me,ee)),d=(H,W)=>new lr(H.map(me=>new Ee(...me)),W),u=(H,W,me)=>H.applyQuaternion(new qn().setFromUnitVectors(Pe(0,1,0),W.clone().normalize())).translate(me.x,me.y,me.z),p=(H,W,me,ee=me,K=8)=>{let k=W.clone().sub(H);return o(u(new $t(ee,me,k.length(),K),k,H.clone().add(W).multiplyScalar(.5)))},g=(H,W,me,ee,K=14)=>o(u(new $t(H*.86,H,W,K),me,ee));function y(H,W,me,ee=10,K=7,k=1){let ne=new Ci(H),q=l(new kn(ne,ee,1,K)),te=q.attributes.position,le=q.attributes.uv,_e=Pe(0,0,0);for(let Ne=0;Ne<te.count;Ne++){let it=le.getX(Ne),Q=W+(me-W)*it;ne.getPointAt(it,_e),te.setXYZ(Ne,_e.x+(te.getX(Ne)-_e.x)*Q*k,_e.y+(te.getY(Ne)-_e.y)*Q,_e.z+(te.getZ(Ne)-_e.z)*Q)}return o(q)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),h=()=>n(12899044,{metalness:.5,roughness:.26}),S=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),v=()=>r("mR",()=>e(16719685,1.35)),b=()=>r("mC",()=>e(3528959,1.7)),E=()=>r("mH",()=>new vt({color:new De(3,3,3)})),m=(H,W)=>r("mb"+H,()=>{let me=new Map,ee=[];for(let[k,ne,q]of W())me.has(ne)||me.set(ne,[]),me.get(ne).push(k),q||ee.push(k);let K=[...me].map(([k,ne])=>({g:Tt(ne),m:k}));return K.ink=ee.length?i(Tt(ee)):null,K});function M(H,W,me=0,ee=0,K=0){let k=new We;k.position.set(me,ee,K);for(let ne of H){let q=new Ge(ne.g,ne.m);q.castShadow=!ne.m.isMeshBasicMaterial,q.receiveShadow=q.castShadow,q.userData.m=ne.m,k.add(q)}return H.ink&&k.add(new Ge(H.ink,t)),W.add(k),k}let N={};N[0]=()=>{let H=new We,W=new We;H.add(W);let me=(k,ne,q,te)=>{let le=new Sn(1,9,7,0,Rn,0,Math.PI*.5);return le.scale(1.5*q,.98*q,1.3*q).translate(0,te,0),le};M(m("crab",()=>{let k=[],ne=(q,te,le,_e)=>{let Ne=o(me(0,0,q,te)),it=Ne.attributes.position;for(let Q=0;Q<it.count;Q++)it.setX(Q,Math.max(le,Math.min(_e,it.getX(Q))));return o(Ne)};k.push([ne(.95,1.32,-9,9),S()],[ne(1.03,1.32,-.36,.36),x()],[ne(1,1.32,.46,9),x()],[ne(1,1.32,-9,-.46),x()]),k.push([o(d([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),S()]),k.push([c(.62,.16,.5,0,2.3,.1),h()],[c(.4,.06,.12,0,2.4,.2,.02),b(),1],[c(.4,.06,.12,0,2.4,-.02,.02),b(),1]);for(let q of[-1,1])k.push([c(.66,.78,1.1,q*1.5,1.62,.1,.12),x()],[c(.2,.5,.72,q*1.86,1.62,.12,.06),h()],[f(.17,q*1.5,1.66,.68),v(),1],[g(.25,.1,Pe(0,0,1),Pe(q*1.5,1.66,.65)),S()],[c(.34,.07,.5,q*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[q,te,le]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])k.push([g(le+.09,.2,Pe(q*.35,.25,1),Pe(q,te,1.18-(te-1.4)*.5)),S()],[f(le,q*1.03,te+.02,1.25-(te-1.4)*.5),v(),1]);for(let q of[-1,1])k.push([y([Pe(q*.26,1.06,1.12),Pe(q*.36,.84,1.42),Pe(q*.1,.6,1.5)],.13,.03,6,6),h()]);return k}),W);let ee=[];for(let k of[-1,1])for(let ne of[0,1,2]){let q=[.55,-.15,-.8][ne],te=M(m("leg"+k+ne,()=>{let le=Pe(0,0,0),_e=Pe(k*.82,.42,[.32,0,-.35][ne]),Ne=Pe(k*1.24,-1.12,[.55,0,-.6][ne]),it=[[p(le,_e,.2,.17),S()],[f(.25,_e.x,_e.y,_e.z,10),h()]];return it.push([y([_e,_e.clone().lerp(Ne,.42).add(Pe(k*.26,.1,0)),Ne],.3,.03,8,6,.8),x()],[c(.1,.42,.14,_e.x+k*.32,_e.y-.42,_e.z,.03),T()]),it}),H,k*1.18,1.14,q);te.userData.s=k,te.userData.p=(ne+(k>0?1:0))%2,ee.push(te)}let K=[-1,1].map(k=>{let ne=M(m("arm"+k,()=>[[p(Pe(0,0,0),Pe(k*.34,.05,.62),.19,.17),S()],[f(.24,k*.34,.05,.62,10),h()],[y([Pe(k*.34,.05,.6),Pe(k*.42,.02,1),Pe(k*.16,0,1.3)],.34,.24,6,7),x()],[y([Pe(k*.3,0,1.2),Pe(k*.38,0,1.62),Pe(k*-.1,0,2.02)],.26,.03,8,6),h()]]),H,k*.86,.98,.75),q=M(m("jaw"+k,()=>[[y([Pe(0,0,0),Pe(k*-.34,0,.34),Pe(k*-.22,0,.82)],.2,.03,8,6),h()]]),ne,k*.12,0,1.18);return{A:ne,J:q,s:k}});return{root:H,step(k,ne){let q=Math.min(1,ne.v/60),te=k*(6+q*9);W.position.y=.05*Math.sin(te*2)*(.4+q),W.rotation.z=.05*Math.sin(te)*q,ee.forEach(le=>{let _e=Math.sin(te+le.userData.p*Math.PI);le.rotation.z=le.userData.s*Math.max(0,_e)*.3*(.18+q),le.rotation.y=Math.cos(te+le.userData.p*Math.PI)*.26*q});for(let le of K){let _e=Math.pow(Math.max(0,Math.sin(k*3.2+le.s)),6);le.J.rotation.y=le.s*(-.34+.42*_e),le.A.rotation.y=le.s*.12*Math.sin(k*1.6),le.A.rotation.x=-.12-.1*Math.sin(k*2.1+le.s)}}}},N[2]=()=>{let H=new We,W=new We;H.add(W);let me=1.62,ee=me+.34,K=q=>q.rotateZ(-Math.PI/2),k=M(m("wheel",()=>{let q=[];q.push([o(K(d([[1.1,-.62],[1.42,-.62],[me,-.42],[me,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),S()]);for(let te=0;te<22;te++)q.push([c(1.02,.12,.26,0,me+.02,0,.03).rotateX(te/22*Rn),x()]);for(let te of[-1,1]){let le=[[0,te*.5],[.55,te*.62],[.98,te*.5],[1.14,te*.46],[1.14,te*.3],[0,te*.3]];q.push([o(K(d(te>0?le.reverse():le,18))),x()]),q.push([K(new bn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,te*.58,0)).toNonIndexed(),h()]);for(let _e=0;_e<6;_e++)q.push([c(.08,.34,.2,te*.6,.8,0,.02).rotateX(_e/6*Rn),_e%2?v():T(),_e%2]),q.push([g(.07,.1,Pe(te,0,0),Pe(te*.6,.86,0),6).rotateX((_e+.5)/6*Rn),h()])}for(let[te,le,_e]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let Ne=0;Ne<_e;Ne++)q.push([o(new Is(.17,.46,7).translate(te,me+.26,0).rotateX((Ne+le)/_e*Rn)),h()]);return q}),W,0,ee,0);M(m("pods",()=>{let q=[[p(Pe(-1.05,0,0),Pe(1.05,0,0),.2,.2,10),S()]];for(let te of[-1,1])q.push([c(.5,.56,1.1,te*1.18,0,.1,.1),x()],[c(.08,.26,.5,te*1.45,.04,0,.02),v(),1],[c(.3,.08,.6,te*1.18,.3,.1,.03),T()]),q.push([p(Pe(te*1.18,0,.6),Pe(te*1.18,0,1.16),.2,.2,8),h()],[g(.13,.03,Pe(0,0,1),Pe(te*1.18,0,1.18),8),v(),1]);return q}),W,0,ee,0);let ne=0;return{root:H,step(q,te,le){ne+=le*(te.v>25?te.v/22.8/me:2.2),k.rotation.x=ne;let _e=te.v>60?0:1;W.rotation.z=.07*Math.sin(q*2.3)*_e,W.position.y=Math.abs(Math.sin(q*17))*.05}}};let C=()=>r("veins",()=>s(512,256,H=>{let W=H.createLinearGradient(0,0,0,256);W.addColorStop(0,"#2a6fd0"),W.addColorStop(.3,"#2b2f8c"),W.addColorStop(1,"#3a1f78"),H.fillStyle=W,H.fillRect(0,0,512,256),H.lineCap=H.lineJoin="round";for(let[me,ee]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){H.lineWidth=me,H.strokeStyle=ee;for(let K=0;K<8;K++){let k=K*64+32;H.beginPath(),H.moveTo(k,70),H.bezierCurveTo(k+26,96,k-24,118,k+6,150),H.stroke(),H.beginPath(),H.moveTo(k+32,118),H.lineTo(k+32+(K%2?9:-9),146),H.stroke()}H.beginPath();for(let K=0;K<=32;K++)H[K?"lineTo":"moveTo"](K*16,200+(K%2?10:-10));H.stroke()}})),B={value:0},I=H=>{let W=H.clone(),me=H.onBeforeCompile;return W.onBeforeCompile=ee=>{me&&me(ee),ee.uniforms.sw=B,ee.vertexShader=`uniform float sw;
`+ee.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* 0.042;/,K=>K+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},W.customProgramCacheKey=()=>"sway"+(H===t),W};N[5]=()=>{let H=new We,W=new We;H.add(W);let me=M(r("mbbell",()=>{let k=d([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),ne=r("bellM",()=>a(new tn({map:C(),emissive:16777215,emissiveMap:C(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),q=[{g:k,m:ne}];return q.ink=i(k),q}),W);M(m("jelly",()=>{let k=[[o(d([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),S()],[f(.42,0,1.44,0).scale(1,1,1),b(),1],[new bn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),h()]];for(let ne=0;ne<6;ne++){let q=ne/6*Rn+Math.PI/2,te=Pe(Math.cos(q),-.12,Math.sin(q));k.push([g(.33,.36,te,te.clone().multiplyScalar(1.56),12),x()],[f(.22,te.x*1.72,te.y*1.7,te.z*1.72),v(),1])}return k}),W);let ee=r("mbcables",()=>{let k=[[],[],[]],ne=[];for(let te=0;te<9;te++){let le=te/9*Rn+.2,_e=te%3?.95:.5,Ne=1.5+te*7%4*.22,it=Math.cos(le),Q=Math.sin(le),Kt=Pe(it*_e*1.55,-Ne,Q*_e*1.55);k[te%3].push(y([Pe(it*_e,-.25,Q*_e),Pe(it*_e*1.05,-Ne*.5,Q*_e*1.05),Kt],.12,.06,9,6)),ne.push(y([Kt,Kt.clone().add(Pe(it*.05,-.36,Q*.05))],.15,.02,3,6))}let q=[[k[0],I(h())],[k[1],I(T())],[k[2],I(x())],[ne,I(v())]].map(([te,le])=>({g:Tt(te),m:le}));return q.ink=i(Tt([...k.flat(),...ne])),q.inkM=I(t),q}),K=M(ee,W);return K.children[K.children.length-1].material=ee.inkM,{root:H,step(k,ne){B.value=k;let q=Math.sin(k*3.4);W.position.y=2.45+.16*Math.sin(k*1.9),me.scale.set(1-.05*q,1+.07*q,1-.05*q),W.rotation.x=Math.min(.35,ne.v/900),W.rotation.z=.06*Math.sin(k*1.3)}}};let P=()=>n(8677082,{metalness:.45,roughness:.22}),U=()=>n(4404606,{metalness:.4,roughness:.3}),G=()=>n(15655622,{metalness:.05,roughness:.5}),J=()=>n(3124882,{metalness:.15,roughness:.32}),X=()=>n(1333327,{metalness:.2,roughness:.4}),ae=()=>n(5857418,{metalness:.1,roughness:.7}),ie=()=>n(2961748,{metalness:.1,roughness:.75}),oe=()=>r("mV",()=>e(12078591,1.7)),be=()=>r("mT",()=>e(3014600,1.35)),we=()=>r("mP",()=>e(16734400,1.6)),Ze=(H,W,me,ee,K,k,ne,q=14)=>l(new Sn(H,q,q>>1).scale(W,me,ee).translate(K,k,ne)),fe=(H,W,me,ee,K,k,ne)=>Tt([o(new $t(0,H,W*.35,6).translate(0,W*.82,0)),o(new $t(H,H*.7,W*.65,6).translate(0,W*.325,0))]).rotateX(me).rotateZ(ee).translate(K,k,ne),Re=(H,W,me,ee,K,k)=>()=>m(H,()=>[[y(W.slice(0,2).concat([W[1].clone().lerp(W[2],.1)]),me,me*.8,6,6),k()],[f(me*1.15,W[1].x,W[1].y,W[1].z,8),K()],[y([W[1],W[1].clone().lerp(W[2],.5).add(Pe(Math.sign(W[1].x)*.12,.05,0)),W[2]],me*.95,ee,7,6),K()]]),Ue=(H,W,me,ee)=>H.forEach(K=>{let k=Math.sin(W+K.userData.p*Math.PI);K.rotation.z=K.userData.s*Math.max(0,k)*.34*me,K.rotation.y=K.userData.s*Math.cos(W+K.userData.p*Math.PI)*.36*ee}),$e=(H,W,me,ee,K,k,ne,q)=>{let te=new or(H,1),le=te.attributes.position;for(let _e=0;_e<le.count;_e++){let Ne=le.getX(_e),it=le.getY(_e),Q=le.getZ(_e),Kt=1+.13*Math.sin(Ne*5.1+q)*Math.cos(it*4.3+Q*3.7+q);le.setXYZ(_e,Ne*Kt,it*Kt,Q*Kt)}return o(te.scale(K,k,ne).translate(W,me,ee))},He=()=>r("iris",()=>s(512,256,H=>{H.fillStyle="#efe6ff",H.fillRect(0,0,512,256);let W=128,me=128;H.strokeStyle="rgba(190,80,255,.55)",H.lineWidth=3;for(let K=0;K<26;K++){let k=K/26*Rn;H.beginPath(),H.moveTo(W+Math.cos(k)*62,me+Math.sin(k)*62),H.quadraticCurveTo(W+Math.cos(k+.2)*90,me+Math.sin(k+.2)*90,W+Math.cos(k-.1)*(105+K%3*14),me+Math.sin(k-.1)*(105+K%3*14)),H.stroke()}let ee=H.createRadialGradient(W,me,8,W,me,64);ee.addColorStop(0,"#ffffff"),ee.addColorStop(.3,"#ff8be0"),ee.addColorStop(.62,"#a63dff"),ee.addColorStop(1,"#2a1260"),H.fillStyle=ee,H.beginPath(),H.arc(W,me,64,0,Rn),H.fill(),H.strokeStyle="#160a34",H.lineWidth=7,H.stroke(),H.lineWidth=2,H.strokeStyle="rgba(255,255,255,.5)";for(let K=0;K<30;K++){let k=K/30*Rn;H.beginPath(),H.moveTo(W+Math.cos(k)*26,me+Math.sin(k)*26),H.lineTo(W+Math.cos(k)*56,me+Math.sin(k)*56),H.stroke()}H.fillStyle="#0a0416",H.beginPath(),H.ellipse(W,me,11,38,0,0,Rn),H.fill(),H.fillStyle="#fff",H.beginPath(),H.arc(W-20,me-24,9,0,Rn),H.fill()})),nt=()=>r("mbeye",()=>{let H=new Sn(1.16,28,18),W=r("eyeM",()=>a(new tn({map:He(),emissive:16777215,emissiveMap:He(),emissiveIntensity:.38,roughness:.08,metalness:0,envMapIntensity:1.4}))),me=[{g:H,m:W}];return me.ink=i(H),me});N[1]=()=>{let H=new We,W=new We;H.add(W);let me=M(nt(),W),ee=te=>M(m("lid"+te,()=>{let le=new Sn(1.27,20,6,0,Rn,0,Math.PI*.42);te<0&&le.rotateX(Math.PI);let _e=[[o(le),P()]];for(let Ne=0;Ne<5;Ne++){let it=(Ne-2)*.5,Q=1.16;_e.push([y([Pe(Math.sin(it)*Q*.7,te*.86,Math.cos(it)*Q*.55-.25),Pe(Math.sin(it)*Q*1,te*1.3,-.35),Pe(Math.sin(it)*Q*1.25,te*(1.7-Math.abs(it)*.35),-.95)],.17,.02,6,6),Ne%2?G():U()])}return _e}),W),K=ee(1),k=ee(-1);M(m("eyeback",()=>{let te=[[Ze(1.22,1,1,.8,0,0,-.36),U()]];for(let le of[-1,1])te.push([y([Pe(le*1,0,-.3),Pe(le*1.6,.25,-.5),Pe(le*2.05,.05,.1)],.24,.03,8,6),P()],[f(.13,le*1.24,.1,.02,8),oe(),1]);return te}),W);let ne=r("mbeyet",()=>{let te=[[],[]];for(let _e=0;_e<6;_e++){let Ne=_e/6*Rn,it=Math.cos(Ne)*.5,Q=Math.sin(Ne)*.4-.4;te[_e%2].push(y([Pe(it,-.9,Q),Pe(it*1.3,-1.5,Q*1.2),Pe(it*1.6,-2.1-_e%3*.16,Q*1.5)],.13,.02,8,6))}let le=[[te[0],I(P())],[te[1],I(oe())]].map(([_e,Ne])=>({g:Tt(_e),m:Ne}));return le.ink=i(Tt(te.flat())),le.inkM=I(t),le}),q=M(ne,W);return q.children[q.children.length-1].material=ne.inkM,{root:H,step(te,le){B.value=te,W.position.y=2.5+.18*Math.sin(te*2);let _e=Math.pow(Math.max(0,Math.sin(te*1.35)),40),Ne=Math.min(1,le.v/260);K.rotation.x=-.5+_e*.75+Ne*.3,k.rotation.x=.5-_e*.75-Ne*.3;let it=Math.floor(te*.8);me.rotation.y=.28*Math.sin(it*12.9)*(1-Ne),me.rotation.x=-.24+.14*Math.sin(it*7.7),W.rotation.z=.08*Math.sin(te*1.4)}}},N[3]=()=>{let H=new We,W=[],me=K=>m("lar"+K,()=>{let k=[.98,1.08,1,.84,.62][K],ne=[[Ze(k,1.08,.86,.74,0,0,0,18),K%2?J():X()]];for(let q of[-1,1])ne.push([f(.15*k+.04,q*k*.98,.12,.12,8),be(),1],[y([Pe(q*k*.8,-.35,0),Pe(q*k*1.2,-.5,.05),Pe(q*k*1.3,-.82*k,.1)],.15,.04,5,5),X()]);return ne.push([y([Pe(0,k*.7,.1),Pe(0,k*1.15,-.12),Pe(0,k*1.42,-.5)],.24,.02,6,6),we(),0]),ne}),ee=m("larf",()=>{let K=[];for(let[k,ne]of[[-.62,.95],[-.22,1.25],[.22,1.25],[.62,.95]])K.push([y([Pe(k*.7,.4,.5),Pe(k,ne*.8,.75),Pe(k*1.25,ne,1)],.1,.07,6,6),J()],[f(.21,k*1.28,ne+.08,1.05,10),be(),1]);return K.push([Ze(.34,1.5,.6,.6,0,-.1,.72),X()],[c(.5,.09,.1,0,-.1,.93,.03),we(),1]),K});for(let K=0;K<5;K++){let k=M(me(K),H,0,.95,1.1-K*.78);K||M(ee,k),W.push(k)}return{root:H,step(K,k){let ne=.5+Math.min(1,k.v/80)*.9;W.forEach((q,te)=>{let le=Math.sin(K*5.5+te*1.15);q.position.y=.9-te*.05+.13*ne*le,q.position.x=.12*ne*Math.sin(K*2.6+te*.9),q.scale.set(1-.05*le*ne,1+.09*le*ne,1+.12*ne*Math.cos(K*5.5+te*1.15))})}}},N[4]=()=>{let H=new We,W=new We;H.add(W),M(m("btl",()=>{let ne=[[Ze(1,1.18,.62,1.35,0,1,-.35,18),U()],[Ze(.82,1.15,.72,.7,0,1.12,.92,16),P()],[g(.5,.34,Pe(0,.12,1),Pe(0,1.18,1.46),9),G()]];for(let q of[-1,1])ne.push([f(.2,q*.66,1.32,1.3,10),we(),1],[y([Pe(q*.5,.95,1.35),Pe(q*1,.8,1.8),Pe(q*.62,.72,2.3)],.2,.03,8,6),G()],[Ze(.5,1.2,.06,2,q*.55,1.5,-.5,10),oe(),1]);return ne}),W);let me=M(m("drl",()=>{let ne=[[o(new Is(.42,1.7,9).rotateX(Math.PI/2).translate(0,0,.85)),G()]],q=[];for(let te=0;te<=26;te++){let le=te/26,_e=le*Rn*2.6,Ne=.46*(1-le)+.02;q.push(Pe(Math.cos(_e)*Ne,Math.sin(_e)*Ne,.05+le*1.6))}return ne.push([y(q,.1,.03,48,5),we()]),ne}),W,0,1.2,1.55);me.rotation.order="YXZ",me.rotation.x=-.12;let ee=[-1,1].map(ne=>{let q=M(m("ely"+ne,()=>{let te=new Sn(1,14,8,ne>0?Math.PI*.5:-Math.PI*.5,Math.PI,0,Math.PI*.55).scale(1.3,.86,1.55).translate(0,0,-.95),le=[[o(te),P()]];for(let _e of[-.25,-.95,-1.6])le.push([Ze(.17,1,.45,1,ne*.66,.68-Math.abs(_e+.9)*.16,_e,8),be(),1]);return le}),W,ne*.05,.98,.55);return q.userData.x=ne,q}),K=[];for(let ne of[-1,1])for(let q of[0,1,2]){let te=M(Re("btleg"+ne+q,[Pe(0,0,0),Pe(ne*.75,.32,[.4,0,-.4][q]),Pe(ne*1.2,-.92,[.7,.05,-.75][q])],.17,.03,P,U)(),H,ne*.95,.92,[.75,-.1,-.9][q]);te.userData.s=ne,te.userData.p=(q+(ne>0?1:0))%2,K.push(te)}let k=0;return{root:H,step(ne,q,te){let le=Math.min(1,q.v/160);k+=te*(4+le*26),me.rotation.z=k;let _e=ne*(7+le*12);Ue(K,_e,.25+le,le),W.position.y=.05*Math.sin(_e*2)+le*.12;for(let Ne of ee)Ne.rotation.z=-Ne.userData.x*(.03+le*.42+le*.1*Math.sin(ne*46)),Ne.rotation.y=Ne.userData.x*le*-.3}}},N[6]=()=>{let H=new We;M(m("podroot",()=>{let K=[[o(d([[0,.98],[.62,.95],[.92,.62],[.72,.2],[0,.12]].reverse(),9)),X()]];for(let k=0;k<7;k++){let ne=k/7*Rn+.2,q=1.75+k*5%3*.24,te=Math.cos(ne),le=Math.sin(ne);K.push([y([Pe(te*.5,.62,le*.5),Pe(te*1.15,.6,le*1.15),Pe(Math.cos(ne+.24)*q,.08,Math.sin(ne+.24)*q)],.3,.04,8,6),k%2?J():X()]),k%2&&K.push([f(.13,te*1.12,.8,le*1.12,8),we(),1])}return K}),H);let W=new We;W.position.y=1.15,H.add(W),M(m("podneck",()=>[[y([Pe(0,-.35,0),Pe(0,.2,-.12),Pe(0,.6,.1)],.55,.46,6,9),J()],[Ze(.78,1,.86,1,0,.82,.12,14),X()]]),W);let me=M(m("podseed",()=>[[Ze(.52,1,1,1,0,0,0,14),we(),1]]),W,0,1.2,.5),ee=[];for(let K=0;K<6;K++){let k=new We;k.position.set(0,1,.32),k.rotation.set(.72,0,0),W.add(k);let ne=new We;ne.rotation.y=K/6*Rn,k.add(ne);let q=M(m("petal"+K%2,()=>{let te=new Pn;te.moveTo(-.3,0),te.quadraticCurveTo(-.62,.75,0,1.62),te.quadraticCurveTo(.62,.75,.3,0);let le=new Un(te,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6}),_e=le.attributes.position;for(let Ne=0;Ne<_e.count;Ne++)_e.setZ(Ne,_e.getZ(Ne)+.42*Math.sin(Math.min(1,_e.getY(Ne)/1.62)*Math.PI)-Math.abs(_e.getX(Ne))*.4);return[[o(le),K%2?P():J()],[y([Pe(0,.15,-.04),Pe(0,.8,.36),Pe(0,1.4,.06)],.06,.03,6,5),be(),1]]}),ne,0,0,.5);ee.push(q)}return{root:H,step(K){let k=.5+.5*Math.sin(K*2.2),ne=.12+.62*k*k;ee.forEach((te,le)=>{te.rotation.x=ne+.05*Math.sin(K*5+le)});let q=.75+.35*k;me.scale.setScalar(q),W.rotation.x=.1+.08*Math.sin(K*2.2+1),W.rotation.z=.1*Math.sin(K*1.2)}}},N[7]=()=>{let H=new We,W=new We;H.add(W),M(m("hnd",()=>{let ne=[[y([Pe(0,1.35,1),Pe(0,1.62,.2),Pe(0,1.42,-.7),Pe(0,1.3,-1.45)],.74,.34,12,9,.9),U()],[Ze(.8,1.02,.9,.85,0,1.45,.62,14),P()]];for(let q=0;q<6;q++){let te=.95-q*.45,le=[.62,.95,1.05,.85,.62,.42][q],_e=1.95-Math.abs(q-1.5)*.09;ne.push([y([Pe(0,_e-.2,te),Pe(0,_e+le*.55,te-.22),Pe(0,_e+le,te-.72)],.2,.02,6,5),q%2?G():oe(),q%2?0:1])}for(let q of[-1,1])for(let te of[.55,.1,-.35])ne.push([c(.06,.34,.12,q*.78-q*Math.abs(te-.4)*.16,1.5,te,.02),be(),1]);return ne}),W);let me=M(m("hhd",()=>{let ne=[[y([Pe(0,0,-.1),Pe(0,.16,.5),Pe(0,-.06,1.35)],.5,.2,9,8,1.1),P()],[y([Pe(0,.32,.05),Pe(0,.42,.55),Pe(0,.16,1.36)],.26,.1,8,6,1.5),G()]];for(let q of[-1,1])ne.push([y([Pe(q*.36,.3,.1),Pe(q*.7,.62,-.3),Pe(q*.62,.95,-.95)],.17,.02,8,6),G()],[Ze(.13,.7,.8,1.7,q*.4,.2,.55,8),we(),1],[Ze(.09,.7,.8,1.6,q*.34,.14,.95,8),we(),1]);return ne}),W,0,1.5,1.05),ee=M(m("hjw",()=>[[y([Pe(0,0,0),Pe(0,-.08,.5),Pe(0,.02,1.1)],.28,.08,7,6,1.3),U()]]),me,0,-.26,.15),K=M(m("htl",()=>[[y([Pe(0,0,0),Pe(0,.4,-.7),Pe(0,1,-1.1),Pe(0,1.5,-.95)],.24,.05,12,6),P()],[y([Pe(0,1.4,-1),Pe(0,1.8,-.75),Pe(0,1.86,-.3)],.2,.02,6,5),we(),1]]),W,0,1.32,-1.4),k=[];for(let ne of[-1,1])for(let q of[0,1,2]){let te=M(Re("hleg"+ne+q,[Pe(0,0,0),Pe(ne*.62,.25,[.5,-.1,-.5][q]),Pe(ne*.95,-1.38,[.55,.05,-.35][q])],.22,.05,P,U)(),H,ne*.52,1.38,[.8,-.1,-1.05][q]);te.userData.s=ne,te.userData.p=(q+(ne>0?1:0))%2,k.push(te)}return{root:H,step(ne,q){let te=Math.min(1,q.v/150),le=ne*(5+te*13);Ue(k,le,.2+te,.15+te*1.2),W.position.y=.07*Math.sin(le*2)*(.4+te),W.rotation.x=.05*Math.sin(le)*te,me.rotation.x=.08*Math.sin(ne*2.3)+te*.16,ee.rotation.x=.1+.2*Math.max(0,Math.sin(ne*2.8))+te*.18,K.rotation.y=.45*Math.sin(ne*3.1)}}},N[8]=()=>{let H=new We,W=new We;H.add(W),M(m("rck",()=>{let K=[[$e(1.25,0,1.28,-.15,1.28,.78,1.16,1),ae()],[$e(.9,0,.92,-.1,1.5,.66,1.4,4),ie()]];for(let k of[-1,1])K.push([$e(.62,k*1.38,1.42,.35,1,.9,1.1,k+3),ae()],[y([Pe(k*1,.98,1.1),Pe(k*1.2,.9,1.6),Pe(k*.8,.7,2)],.27,.04,7,5),G()]);return[[0,1.5,0,-.12,0,-.1,.36],[.55,1.15,.45,.02,.5,.1,.27],[-.55,1.25,-.45,.02,-.5,.12,.29],[.3,.95,.2,-.65,.3,-.7,.24],[-.32,1,-.25,-.7,-.3,-.72,.25],[.05,.75,0,.6,0,.6,.2],[.98,.7,.85,.1,.95,-.2,.18],[-.98,.75,-.85,.1,-.95,-.2,.18]].forEach(([k,ne,q,te,,le,_e],Ne)=>K.push([fe(_e,ne,te*.9,-q*.75,k,1.85-Math.abs(k)*.18,le),Ne%3===1?be():Ne%3?oe():we()])),K}),W);let me=M(m("rckh",()=>[[$e(.62,0,0,.1,1.15,.82,1,7),ae()],[c(.86,.13,.14,0,.08,.7,.04),we(),1],[c(1.02,.3,.3,0,.3,.5,.08),ie()]]),W,0,1,1.25),ee=[];for(let K of[-1,1])for(let k of[0,1]){let ne=M(m("rckl"+K+k,()=>[[$e(.44,K*.2,-.3,0,1,1.25,1,K+k),ie()],[$e(.42,K*.28,-.74,.08,1.2,.62,1.3,K+k+2),ae()]]),H,K*1.05,1,k?-.95:.8);ne.userData.s=K,ne.userData.p=(k+(K>0?1:0))%2,ee.push(ne)}return{root:H,step(K,k){let ne=Math.min(1,k.v/60),q=K*(3+ne*5);ee.forEach(te=>{let le=Math.sin(q+te.userData.p*Math.PI);te.position.y=1+Math.max(0,le)*.3*(.12+ne),te.rotation.x=-.3*Math.cos(q+te.userData.p*Math.PI)*ne}),W.position.y=.05*Math.sin(q*2)*(.5+ne)+.02*Math.sin(K*2),W.rotation.z=.06*Math.sin(q)*ne,me.rotation.y=.25*Math.sin(K*1.1)}}};let It={};return{kit:{horn:y,gem:fe,rough:$e,ball:f,bake:m,put:M,eyeB:nt},has:H=>!!N[H],take(H){let W=(It[H]||(It[H]=[])).pop()||N[H]();return W.all||(W.all=[],W.root.traverse(me=>{me.isMesh&&me.userData.m&&(me.userData.m=me.material,W.all.push(me))})),W.yaw=null,W},give(H,W){It[H].push(W)},step(H,W,me,ee){H.yaw==null&&(H.yaw=ee.dir||0);let K=(ee.dir==null?0:ee.dir-H.yaw)%Rn;if(K>Math.PI&&(K-=Rn),K<-Math.PI&&(K+=Rn),H.yaw+=K*(1-Math.exp(-me*9)),H.root.rotation.y=H.yaw,H.step(W+(H.ph||(H.ph=Math.random()*9)),ee,me),H.hot!==ee.flash){H.hot=ee.flash;for(let k of H.all)k.material=ee.flash?E():k.userData.m}}}}var Gs=Math.PI*2,Ms=(n,e,t)=>new V(n,e,t),Di=(n,e,t)=>Ms(Math.cos(e)*n,t,Math.sin(e)*n),vh=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,yh=n=>{let e=7;for(let t of n)e=(e*31+t.charCodeAt(0))%999983;return e+1};function Xp({paint:n,neon:e,once:t,kit:i}){let{horn:s,gem:r,rough:a,ball:o,bake:l,put:c,eyeB:f}=i,d=()=>n(15655622,{metalness:.05,roughness:.5}),u=()=>n(4864658,{metalness:.75,roughness:.16}),p=()=>n(4143724,{metalness:.15,roughness:.7}),g=()=>n(3877490,{metalness:.3,roughness:.3}),y=()=>n(2064240,{metalness:.2,roughness:.35}),x=(B,I=1.6)=>t("bg"+B+I,()=>e(B,I)),h={hunter:[6,.72,.42,.13,.55,0],guardian:[5,.5,.2,.3,.3,1],mechcat:[5,.7,.3,.17,.75,0],cactus:[12,.62,.5,.1,.05,0],erin:[4,.55,.22,.34,.25,1],jack:[7,.62,.3,.14,.7,0]};function S(B,I,P){return l("wild"+B+(P?"B":""),()=>{let[U,G,J,X,ae,ie]=h[B]||[7,.6,.34,.15,.5,0],oe=vh(yh(B)),be=[],we=n(new De(P?9049136:I).lerp(new De(P?2752528:1862226),.45).getHex(),{metalness:.25,roughness:.28}),Ze=x(P?16719685:6160296,1.35);for(let Re=0;Re<U;Re++){let Ue=(Re+oe()*.35)/U*Gs,$e=.78+oe()*.4,He=G*$e,nt=ae*$e;be.push([s([Di(.86,Ue,1.52),Di(1.12+He*.35,Ue-nt*.28,1.6+J*$e),Di(1.12+He,Ue-nt,1.62+J*$e*.55)],X*(.85+oe()*.3),.02,9,ie?5:7,1),Re%3===1?d():we]);let It=Ue+Math.PI/U,H=.98+oe()*.12;be.push([o(.07+oe()*.045,Math.cos(It)*H,1.66,Math.sin(It)*H,8),Ze,1])}let fe=[];for(let Re=0;Re<=40;Re++){let Ue=Re/40*Gs;fe.push(Di(.8+.07*Math.sin(Ue*U),Ue,1.64+.05*Math.cos(Ue*U*1.5)))}return be.push([s(fe,.06,.06,60,5),n(3121012,{metalness:.1,roughness:.4})]),be})}function T(B,I){return l("void"+B+(I?"B":""),()=>{let P=vh(yh(B)+77),U=4+Math.floor(P()*3),G=[],J=x(I?16719685:[12999935,16734400,7321343][yh(B)%3],1.7);for(let X=0;X<U;X++){let ae=(X+P()*.4)/U*Gs,ie=1.36+P()*.22,oe=.62+P()*.5,be=1.78+P()*.25,we=.15+P()*.08,Ze=1.15+P()*.3,fe=new Bt().makeRotationY(-ae).multiply(new Bt().makeTranslation(ie,be,0)).multiply(new Bt().makeRotationX(Ze)),Re=(Ue,$e)=>G.push([Ue.applyMatrix4(fe),$e,$e===J?1:0]);Re(r(we,oe,0,0,0,-oe/2,0),u()),Re(r(we*.55,oe*.5,0,0,we*.55,-oe*.35,0),n(9268202,{metalness:.5,roughness:.15})),Re(new $t(.035,.035,oe*.9,4).toNonIndexed().translate(we*.9,0,0),J),Re(o(.05,0,-oe*.62,0,6),J)}return G})}function v(B,I){if(B.fac==="wild"){let P=c(S(B.c,B.color,B.boss),I.cg);P.children[0].onBeforeRender=()=>{let U=Math.sin(performance.now()/420),G=1+.035*U;P.scale.set(G,1,G),P.position.y=.02*U}}if(B.fac==="void"){let P=c(T(B.c,B.boss),I.pg),U=c(f(),I.pic,0,.02,.92),G=yh(B.c),J=()=>{let ae=performance.now()/1e3+G%9;P.rotation.y=-ae*.8,P.position.y=.05*Math.sin(ae*2.1);let ie=Math.floor(ae*.9),oe=Math.pow(Math.max(0,Math.sin(ae*1.7)),60);U.rotation.set(-.8+.16*Math.sin(ie*7.3),.5*Math.sin(ie*12.9),0),U.scale.set(.3,.3*(1-.85*oe),.3)};J(),P.children[0].onBeforeRender=J;let X=new Ge(t("eyerim",()=>new bn(.345,.06,7,20).rotateX(-.8)),n(B.boss?5900834:3877490,{metalness:.6,roughness:.2}));X.position.copy(U.position),I.pic.add(X)}}let b=(B,I,P,U,G)=>{let J=c(f(),B,I,P,U);J.scale.setScalar(G);let X=Ms(),ae=Math.abs(I*7+U);return J.children.forEach(ie=>{ie.castShadow=ie.receiveShadow=!1}),J.children[0].onBeforeRender=(ie,oe,be)=>{let we=performance.now()/1e3+ae,Ze=Math.floor(we*.5);X.copy(be.position),X.x+=6*Math.sin(Ze*5.1),X.y-=9,J.lookAt(X),J.scale.y=G*(1-.92*Math.pow(Math.max(0,Math.sin(we*.8)),90))},J},E=(B,I,P,U,G,J)=>{B.push([s([I,P,U],G,.03,10,6),J%3===2?y():g()]);let X=.13*G/.3+.06,ae=I.clone().multiplyScalar(.25).add(P.clone().multiplyScalar(.5)).add(U.clone().multiplyScalar(.25));B.push([o(X+.07,ae.x,ae.y+G*.85,ae.z,8),x(J%2?3014600:16734400,1.4),1])},m=(B,I)=>{let P=new Map;for(let[G,J,X]of B){let ae=J.uuid+(X?1:0);P.has(ae)||P.set(ae,[J,[]]),P.get(ae)[1].push(G)}let U=new We;for(let[G,J]of P.values()){let X=new Ge(Tt(J),G);X.receiveShadow=!G.isMeshBasicMaterial,U.add(X)}return I.add(U),U},M=(B,I,P,U,G,J)=>{if(B.push([a(J,P,U,G,1.2,.8,1,I()*9),p()]),I()<.55)for(let X=0;X<2;X++)B.push([r(J*.22,J*(.9+I()*.6),(I()-.5)*.8,(I()-.5)*.9,P+(X-.5)*J*.6,U+J*.5,G),x([12999935,16734400,7321343][Math.floor(I()*3)],1.3),1])};function N(B,I,P){let U=P.R,G=vh(P.seed||5),J=[],X=ae=>P.gates.some(ie=>Math.abs(((ae-ie.a)%Gs+Gs*1.5)%Gs-Math.PI)<ie.half+.14);if(I.k===1){let ae=Math.round(9+I.n*13);for(let ie=0;ie<ae;ie++){let oe=(ie+G()*.6)/ae*Gs,be=Math.sin(oe)>.35;if(X(oe)||P.road&&be)continue;let we=be?P.WH+.25:P.WH*1.5+.3+G()*.7;E(J,Di(U+2.9,oe+.1,-1.9),Di(U+1.75,oe,we),Di(U+.3,oe-.12-G()*.12,we*.5),.2+.16*I.n,ie)}m(J,B)}if(I.k===2){for(let ae=0;ae<10;ae++){let ie=.3-ae*.415,oe=Math.sin(ie);oe<-.72||X(ie)||P.road&&oe>.35||J.push([s([Di(U+1.7,ie,-.8),Di(U+3.5,ie,2),Di(U+2.9,ie,4.4),Di(U+1.2,ie,5.8)],.42,.04,14,7),d()])}for(let ae=0;ae<26;ae++){let ie=G()*Gs,oe=Math.sin(ie)>.2,be=15.5+G()*13;P.road&&oe||M(J,G,Math.cos(ie)*be,oe?-5-G()*3:-5+G()*11,Math.sin(ie)*be,.5+G()*1.5)}m(J,B),P.gates.some(ae=>ae.goal)?(b(B,-9.5,1.6,-19,2.7),b(B,9.5,.4,-18,1.8)):(b(B,-17,.5,-14,2.4),b(B,17.5,-.5,-13,2)),P.road||b(B,-7.5,-4.6,13,1.5)}}function C(B,I,P){let U=vh(P.seed||9),G=P.w+.5,J=P.z0-P.z1,X=I.k===2?5.5:11-5*I.n,ae=[],ie=0,oe=()=>{ae.length&&m(ae,B),ae=[]};for(let be=5,we=0;be<J-4;be+=X,we++){let Ze=P.z0-be,fe=we%2?1:-1;if(Math.floor(be/90)!==ie&&(ie=Math.floor(be/90),oe()),I.k===1)for(let Re of U()<I.n?[-1,1]:[fe]){let Ue=Ze+(U()-.5)*3;E(ae,Ms(Re*(G+1.9),-2.6,Ue+.8),Ms(Re*(G+.7),3+U()*.9,Ue),Ms(Re*(G-1.5),1.5,Ue-1.6),.26+.16*I.n,we)}else{if(M(ae,U,fe*(G+1.9+U()*3.4),-2+U()*5,Ze,.6+U()*1.4),we%3===0)for(let Re of[-1,1])ae.push([s([Ms(Re*(G+.5),-1.4,Ze),Ms(Re*(G+1.5),1.6,Ze),Ms(Re*(G+1),3.7,Ze-.3),Ms(Re*(G-.9),5,Ze-.7)],.36,.04,12,6),d()]);we%9===5&&b(B,fe*(G+1.9),2.6,Ze-2.7,1.5)}}oe()}return{dressTop:v,arena:N,road:C}}var ni=Math.PI*2,ff=(n,e,t)=>Math.max(e,Math.min(t,n)),qo=40,Bn=26;function qp({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:c,add:f,glowTex:d,colOf:u,once:p,cel:g,CYAN:y,PINK:x}){let h=w=>w/i,S=270,T=470,v=w=>(w-S)/i,b=w=>(w-T)/i,E=w=>{w=w.index?w.toNonIndexed():w;for(let F of Object.keys(w.attributes))["position","normal","uv"].includes(F)||w.deleteAttribute(F);return w.morphAttributes={},w},m=(w,F,z,$=0,he=0,j=0)=>new Cn(h(w),h(F),h(z)).translate(h($),h(he),h(j)),M=(w,F,z,$=20,he=0)=>new $t(h(w),h(F),h(z),$).translate(0,h(he+z/2),0),N=(w,F,z=0,$=36)=>new bn(h(w),h(F),8,$).rotateX(Math.PI/2).translate(0,h(z),0),C=(w,F,z=.5)=>new qt(h(w),h(F)).rotateX(-Math.PI/2).translate(0,h(z),0),B=(w,F=.5,z=40)=>new ds(h(w),z).rotateX(-Math.PI/2).translate(0,h(F),0);function I(w,F,z,$,he=[0,0,1,0,1,1,0,1]){let j=new Ct,_=[w,F,z,w,z,$],R=[0,1,2,0,2,3];return j.setAttribute("position",new ot(_.flat(),3)),j.setAttribute("uv",new ot(R.flatMap(L=>[he[L*2],he[L*2+1]]),2)),j.computeVertexNormals(),j}function P(w,F,z){let $=new V(...w),he=new V(...F),j=$.distanceTo(he),_=new $t(z,z,j,6);return _.applyQuaternion(new qn().setFromUnitVectors(new V(0,1,0),he.clone().sub($).normalize())),_.translate(($.x+he.x)/2,($.y+he.y)/2,($.z+he.z)/2)}let U=w=>(w.wrapS=w.wrapT=Hi,w.anisotropy=8,w),G=w=>U(Object.assign(new Mn(w),{colorSpace:dn,needsUpdate:!0})),J=(w,F)=>n(Math.hypot(v(w),b(F))),X=(w,F,z=24)=>Math.max(J(w,F),J(w-z,F),J(w+z,F),J(w,F-z),J(w,F+z)),ae=()=>p("hazT",()=>U(c(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let F of[-64,0,64])w.beginPath(),w.moveTo(F,64),w.lineTo(F+32,64),w.lineTo(F+96,0),w.lineTo(F+64,0),w.fill()}))),ie=(w=16777215)=>p("hazM"+w,()=>g(new tn({map:ae(),color:w,metalness:.35,roughness:.42}))),oe=p("ledT",()=>U(c(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),be=p("chevT2",()=>U(c(64,64,w=>{let F=w.createLinearGradient(0,64,0,0);F.addColorStop(0,"#123a6a"),F.addColorStop(1,"#5a1f6e"),w.fillStyle=F,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),we=p("windT",()=>U(c(128,256,w=>{w.lineCap="round";for(let F=0;F<9;F++){let z=8+F*14,$=F*97%256,he=50+F*31%60;for(let j of[0,256,-256]){let _=w.createLinearGradient(0,$+j+he,0,$+j);_.addColorStop(0,"rgba(210,255,246,0)"),_.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=_,w.lineWidth=4,w.beginPath(),w.moveTo(z,$+j+he),w.lineTo(z,$+j),w.moveTo(z-6,$+j+9),w.lineTo(z,$+j),w.lineTo(z+6,$+j+9),w.stroke()}}}))),Ze=p("swirlT",()=>c(256,256,w=>{w.translate(128,128);let F=w.createRadialGradient(0,0,8,0,0,126);F.addColorStop(0,"#fff"),F.addColorStop(.25,"rgba(255,255,255,.55)"),F.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=F,w.beginPath(),w.arc(0,0,126,0,ni),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let z=0;z<5;z++){w.beginPath();for(let $=0;$<=30;$++){let he=z*ni/5+$*.12,j=14+$*3.6;w[$?"lineTo":"moveTo"](Math.cos(he)*j,Math.sin(he)*j)}w.lineWidth=9,w.stroke()}})),fe=p("hexT",()=>U(c(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let F=(z,$)=>{w.beginPath();for(let he=0;he<6;he++)w[he?"lineTo":"moveTo"](z+Math.cos(he*ni/6)*37,$+Math.sin(he*ni/6)*37);w.closePath(),w.stroke()};for(let[z,$]of[[0,0],[128,0],[0,111],[128,111],[64,55]])F(z,$)}))),Re=()=>p("flameT",()=>c(96,160,w=>{for(let[F,z,$]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let he=w.createLinearGradient(0,160,0,160-z);he.addColorStop(0,`rgba(${$},.95)`),he.addColorStop(.6,`rgba(${$},.8)`),he.addColorStop(1,`rgba(${$},0)`),w.fillStyle=he,w.beginPath(),w.moveTo(48-F*.6,160),w.bezierCurveTo(48-F*1.3,160-z*.35,48-F*.2,160-z*.55,50,160-z),w.bezierCurveTo(48+F*.5,160-z*.6,48+F*1.25,160-z*.4,48+F*.6,160),w.fill()}})),Ue=()=>p("iceT",()=>c(512,384,w=>{let F=w.createLinearGradient(0,0,512,384);F.addColorStop(0,"#2f6f9c"),F.addColorStop(.5,"#4d9cc4"),F.addColorStop(1,"#2a5f8e"),w.fillStyle=F,w.fillRect(0,0,512,384);let z=5,$=()=>(z=z*16807%2147483647)/2147483647;for(let he=0;he<26;he++){let j=$()*512,_=$()*384,R=$()*6.3;w.fillStyle=`rgba(${he%2?"200,240,255":"20,60,110"},${.08+$()*.12})`,w.beginPath();for(let L=0;L<4;L++){let O=R+L*1.5+$()*.6,Y=30+$()*80;w.lineTo(j+Math.cos(O)*Y,_+Math.sin(O)*Y)}w.fill()}w.lineCap="round";for(let he=0;he<9;he++){let j=$()*512,_=$()*384,R=$()*6.3;w.beginPath(),w.moveTo(j,_);for(let L=0;L<7;L++)R+=($()-.5)*1.1,j+=Math.cos(R)*38,_+=Math.sin(R)*38,w.lineTo(j,_);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),$e={},He=(w,F,z=256,$=64,he="#0a0d18")=>$e[w+F+z]||($e[w+F+z]=c(z,$,j=>{j.fillStyle=he,j.beginPath(),j.moveTo(14,2),j.lineTo(z-2,2),j.lineTo(z-14,$-2),j.lineTo(2,$-2),j.closePath(),j.fill(),j.lineWidth=5,j.strokeStyle=F,j.stroke();let _=$*.72;do j.font=`italic 900 ${_}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,_-=2;while(j.measureText(w).width>z-44&&_>10);j.textAlign="center",j.textBaseline="middle",j.fillStyle=F,j.fillText(w,z/2,$/2+3)})),nt=(w,F,z,$)=>new vt({map:He(w,F,z,$),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new De(1.15,1.15,1.15)}),It=(w,F=.5)=>f(null,w,F),H=s,W=(w,F,z,$=0)=>{let he=new Ge(w,F);return he.castShadow=!!($&1),he.receiveShadow=!!($&2),z.add(he),he},me=[],ee=null,K={},k=new Map,ne=0,q=[],te=null,le=null,_e=null,Ne=null,it=null,Q=null,Kt=[];function Pt(){ee&&(t.remove(ee),ee.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),me.forEach(w=>w.dispose()),me=[],ee=null,q=[],te=null,le=null)}function Qt(w){Pt(),_e=w,S=w.CX,T=w.CY,K=w.img,ee=new We,t.add(ee);let F=w.HW,z=S-F,$=S+F,he=w.y0,j=w.len-w.fun,_=w.top,R=he-j,L=re=>he-re,O=new De(w.floorCol).lerp(new De(16777215),.62).multiplyScalar(1.25),Y=(re,se,ge=.5)=>{let Le=G(re);return me.push(Le),g(new tn({map:Le,color:se,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:se,emissiveMap:Le,emissiveIntensity:ge,side:Ot}))},pe={road:e(Y(K.floor,O),h(F*2)/8,h(F),.6,1),deck:e(Y(K.floor,O.clone().lerp(new De(9425151),.6).multiplyScalar(1.45),.8),h(F*2)/8,h(F),.6,1.5),side:Y(K.side,new De(11187408),.12),ramp:Y(K.top,new De(14212848),.12),wall:H(4148592,{metalness:.6,roughness:.36}),dark:H(1514540,{metalness:.7,roughness:.5}),steel:H(6977164,{metalness:.8,roughness:.3}),yel:H(16576010,{roughness:.4}),haz:ie(),nc:a(y,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new vt({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new vt({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new vt({color:197642})},de={},xe=900,Me=(re,se,ge,Le=!1)=>{let rt=Math.floor(ge/xe),et=de[rt]||(de[rt]={m:{},ink:[]});se=E(se),(et.m[re]||(et.m[re]=[])).push(se),Le&&et.ink.push(se)},Ke=(re,se,ge,Le)=>{let rt=F*2;return[(re-z)/rt,-Le/rt,(se-z)/rt,-Le/rt,(se-z)/rt,-ge/rt,(re-z)/rt,-ge/rt]},lt=(re,se,ge,Le,rt,et=0)=>{for(let Mt=Le;Mt<rt-.01;){let yt=Math.min(rt,(Math.floor(Mt/xe)+1)*xe);Me(re,I([v(se),h(et),b(yt)],[v(ge),h(et),b(yt)],[v(ge),h(et),b(Mt)],[v(se),h(et),b(Mt)],Ke(se,ge,Mt,yt)),(Mt+yt)/2),Mt=yt+1e-6}},ut=[[R,he]],tt=(re,se)=>{ut=ut.flatMap(([ge,Le])=>se<=ge||re>=Le?[[ge,Le]]:[[ge,re],[se,Le]].filter(rt=>rt[1]-rt[0]>.5))};for(let re of w.chasms)tt(L(re.y+re.l),L(re.y));let ft={};for(let re of w.cells){let se=re.grp,ge=ft[se]||(ft[se]=[1e9,-1e9,1e9,-1e9]);ge[0]=Math.min(ge[0],re.x-re.sw/2),ge[1]=Math.max(ge[1],re.x+re.sw/2),ge[2]=Math.min(ge[2],re.y-re.sl/2),ge[3]=Math.max(ge[3],re.y+re.sl/2)}for(let re in ft)tt(ft[re][2],ft[re][3]);for(let[re,se]of ut){lt("road",z,$,re,se);for(let[ge,Le]of[[se,1],[re,-1]])ge>R+1&&ge<he-1&&(Me("side",I([v(z),h(-34),b(ge)],[v($),h(-34),b(ge)],[v($),0,b(ge)],[v(z),0,b(ge)],[0,0,5,0,5,1,0,1]),ge),Me("haz",m(F*2,5,9,0,1,0).translate(0,0,b(ge-Le*5)),ge,!1),Me("nr",m(F*2,3,3,0,-5,0).translate(0,0,b(ge+Le*2)),ge))}for(let re in ft){let se=ft[re];lt("road",z,se[0],se[2],se[3]),lt("road",se[1],$,se[2],se[3])}{let re=I([v(z),0,b(R)],[v($),0,b(R)],[v(S+w.gw),0,b(_)],[v(S-w.gw),0,b(_)],[0,0,1,0,.66,.7,.34,.7]);Me("road",re,R)}for(let[re,se]of ut){for(let ge of[-1,1])for(let Le=re;Le<se;Le+=xe){let rt=Math.min(se,Le+xe);Me("white",C(4,rt-Le,.9).translate(v(S+ge*(F-56)),0,b((Le+rt)/2)),(Le+rt)/2)}for(let ge=Math.ceil(re/60)*60;ge+28<se;ge+=60)Me("ny",C(5,26,.9).translate(0,0,b(ge+14)),ge);for(let ge=Math.ceil(re/240)*240;ge<se;ge+=240)Me("seam",C(F*2,3,.7).translate(0,0,b(ge)),ge)}for(let re=0;re<10;re++)for(let se=0;se<2;se++)Me((re+se)%2?"black":"white",C(F/5,11,1.1).translate(v(z+(re+.5)*F/5),0,b(L(150)+5+se*11)),L(150));if(w.noBoss)for(let re=-4;re<4;re++)for(let se=0;se<2;se++)Me(re+se&1?"black":"yel",C(w.gw/4,10,1.2).translate(v(S+(re+.5)*w.gw/4),0,b(_+14+se*10)),_);for(let re=R;re<he+24;re+=xe){let se=Math.min(he+24,re+xe),ge=(re+se)/2;for(let Le of[-1,1])Me("dark",m(26,42,se-re,0,-22,0).translate(v(S+Le*(F+12)),0,b(ge)),ge)}for(let re=60;re<j;re+=320)for(let se of[-1,1])Me("dark",m(30,340,30,0,-190,0).translate(v(S+se*(F+4)),0,b(L(re))),L(re)),Me(se<0?"nc":"np",m(3,300,3,se*17,-190,14).translate(v(S+se*(F+4)),0,b(L(re))),L(re));let Jt=re=>{let se=new Pn;return[[0,0],[0,Bn-6],[5,Bn],[21,Bn],[25,Bn-5],[25,-12],[0,-12]].forEach(([ge,Le],rt)=>se[rt?"lineTo":"moveTo"](h(ge)*re,h(Le))),se},Ut=[];for(let re of[-1,1]){let se=[[0,j]];for(let et of w.gaps)et.side===re&&(se=se.flatMap(([Mt,yt])=>et.to<=Mt||et.from>=yt?[[Mt,yt]]:[[Mt,et.from],[et.to,yt]].filter(Rt=>Rt[1]-Rt[0]>1)));let ge=Jt(re),Le=re<0?"nc":"np",rt=v(S+re*F);for(let[et,Mt]of se){let yt=Math.max(1,Math.round((Mt-et)/118)),Rt=(Mt-et)/yt;for(let xt=0;xt<yt;xt++){let Nt=L(et+(xt+.5)*Rt);Me(xt%6===3?"yel":"wall",new Un(ge,{depth:h(Rt-3),bevelEnabled:!1}).translate(rt,0,b(Nt)-h(Rt-3)/2),Nt,!0),Me(Le,m(2.5,2.5,Rt).translate(rt-re*h(1),h(16),b(Nt)),Nt),Me(Le,m(2,2,Rt).translate(rt+re*h(24),h(Bn-2),b(Nt)),Nt),Ut.push(E(I([rt-re*h(1.5),h(6),b(Nt+Rt/2)],[rt-re*h(1.5),h(6),b(Nt-Rt/2)],[rt-re*h(1.5),h(9),b(Nt-Rt/2)],[rt-re*h(1.5),h(9),b(Nt+Rt/2)],[0,0,Rt/90,0,Rt/90,1,0,1])))}}{let et=[rt,b(R)],Mt=[v(S+re*w.gw),b(_)],yt=h(Bn),Rt=.8;for(let xt=0;xt<3;xt++){let Nt=Hn=>[et[0]+(Mt[0]-et[0])*Hn,et[1]+(Mt[1]-et[1])*Hn],mn=Nt(xt/3+.01),kt=Nt((xt+1)/3-.01),ct=yt+(Rt-yt)*xt/3,Et=yt+(Rt-yt)*(xt+1)/3,Tn=re*h(25),ln=[[mn[0],0,mn[1]],[kt[0],0,kt[1]],[kt[0],Et,kt[1]],[mn[0],ct,mn[1]]],Vt=ln.map(Hn=>[Hn[0]+Tn,Hn[1],Hn[2]]),ai=(Hn,Ks,ss,Es)=>re<0?I(Hn,Ks,ss,Es):I(Ks,Hn,Es,ss);Me("wall",Tt([ai(ln[0],ln[1],ln[2],ln[3]),ai(Vt[1],Vt[0],Vt[3],Vt[2]),ai(ln[3],ln[2],Vt[2],Vt[3]),ai(Vt[0],ln[0],ln[3],Vt[3]),ai(ln[1],Vt[1],Vt[2],ln[2])]),R-1,!0),Me(Le,P([mn[0],ct,mn[1]],[kt[0],Et,kt[1]],.05),R-1)}}}Me("dark",m(F*2+50,Bn+14,24,0,(Bn-14)/2,0).translate(0,0,b(he+12)),he,!0),Me("haz",I([v(z),h(4),b(he)],[v($),h(4),b(he)],[v($),h(20),b(he)],[v(z),h(20),b(he)],[0,0,14,0,14,1,0,1]),he);for(let re of w.gaps){let se=S+re.side*F,ge=L((re.from+re.to)/2),Le=re.to-re.from;Me("nr",m(5,4,Le,0,1,0).translate(v(se),0,b(ge)),ge),Me("haz",m(12,3,Le,0,.6,0).translate(v(se-re.side*8),0,b(ge)),ge);let rt=W(new qt(h(Le),h(46)).rotateY(Math.PI/2).translate(v(se),h(20),b(ge)),new vt({map:Be(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Ot,blending:An}),ee);q.push(Mt=>{rt.material.opacity=.3+.2*Math.sin(Mt*5)});let et=W(C(64,20,1.6).translate(v(se-re.side*50),0,b(L(re.to)-14)),nt("OUT","#ff2a55",192,60),ee)}for(let re of w.signs)W(C(170,40,1.4).translate(0,0,b(L(re.y))),nt(re.txt,re.col||"#fcee0a",256,60),ee);for(let re=500;re<j;re+=500)if(!w.chasms.some(se=>re>se.y-60&&re<se.y+se.l+60)){let se=W(C(150,56,1).translate(0,0,b(L(re)-60)),new vt({map:$e["n"+re]||($e["n"+re]=c(192,72,ge=>{ge.font="italic 900 70px Rajdhani, sans-serif",ge.textAlign="center",ge.textBaseline="middle",ge.fillStyle="#fcee0a",ge.fillText(re,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),ee)}for(let re of w.chasms)for(let se of re.planks){let ge=re.l+14,Le=(yt,Rt)=>{let xt=[],Nt=Math.round(ge/27);for(let mn=0;mn<Nt;mn++)xt.push(m(se.w-8,7,23,0,-4,-ge/2+(mn+.5)*ge/Nt));return xt},rt=L(re.y+re.l/2),et=new We;et.position.set(v(se.x),0,b(rt)),ee.add(et);let Mt=Tt(Le().map(E));W(Mt,se.sway?H(11041605,{metalness:.1,roughness:.7}):pe.steel,et,3),W(l(Mt),o,et);for(let yt of[-1,1])W(m(5,9,ge,yt*(se.w/2-2),-1,0),pe.yel,et,1);se.sway&&q.push(yt=>{et.position.x=v(se.x+Math.sin((yt+se.ph)*1.6)*se.sway),et.rotation.z=Math.cos((yt+se.ph)*1.6)*.06})}let Gt=(re,se,ge,Le,rt)=>{let et=re.cx-re.w/2,Mt=re.cx+re.w/2,yt=L(re.y),Rt=L(re.y+re.l),xt=(ct,Et,Tn,ln)=>{let Vt=re.w;return[0,-ln/Vt,1,-ln/Vt,1,-Tn/Vt,0,-Tn/Vt]},Nt=Le-ge,mn=re.l;for(let ct=Rt;ct<yt-.01;){let Et=Math.min(yt,(Math.floor(ct/xe)+1)*xe),Tn=(ct+Et)/2;se("deck",I([v(et),h(Le),b(Et)],[v(Mt),h(Le),b(Et)],[v(Mt),h(Le),b(ct)],[v(et),h(Le),b(ct)],xt(et,Mt,ct,Et)),Tn);for(let ln of[-1,1]){let Vt=v(ln<0?et:Mt),ai=[Vt,h(ge),b(ct)],Hn=[Vt,h(ge),b(Et)],Ks=[Vt,h(Le),b(Et)],ss=[Vt,h(Le),b(ct)],Es=[0,0,(Et-ct)/80,0,(Et-ct)/80,1,0,1];se("side",ln<0?I(ai,Hn,Ks,ss,Es):I(Hn,ai,ss,Ks,Es),Tn),se("haz",m(6,5,Et-ct,0,0,0).translate(Vt-ln*h(3),h(Le-1),b(Tn)),Tn,!0),se(ln<0?"nc":"np",m(2.5,2.5,Et-ct).translate(Vt+ln*h(1),h(Le-9),b(Tn)),Tn)}ct=Et+1e-6}for(let[ct,Et]of[[yt,1],[Rt,-1]]){let Tn=[v(et),h(ge),b(ct)],ln=[v(Mt),h(ge),b(ct)],Vt=[v(Mt),h(Le),b(ct)],ai=[v(et),h(Le),b(ct)],Hn=[0,0,re.w/80,0,re.w/80,1,0,1];se("side",Et>0?I(Tn,ln,Vt,ai,Hn):I(ln,Tn,ai,Vt,Hn),ct),(Et>0?!re.up:!re.down)&&se("haz",m(re.w,5,6).translate(v(re.cx),h(Le-1),b(ct-Et*3)),ct,!0)}let kt=(ct,Et,Tn)=>{se(Tn,Tn==="ramp"?I([v(et),h(ge),b(ct)],[v(Mt),h(ge),b(ct)],[v(Mt),h(Le),b(Et)],[v(et),h(Le),b(Et)],[0,0,1,0,1,1,0,1]):I([v(Mt),h(ge),b(ct)],[v(et),h(ge),b(ct)],[v(et),h(Le),b(Et)],[v(Mt),h(Le),b(Et)],[0,0,1,0,1,1.3,0,1.3]),(ct+Et)/2);for(let ln of[-1,1]){let Vt=v(ln<0?et:Mt),ai=I([Vt,h(ge),b(ct)],[Vt,h(ge),b(Et)],[Vt,h(Le),b(Et)],[Vt,h(Le),b(Et)],[0,0,1.6,0,1.6,1,1.6,1]);se("side",ai,Et);let Hn=[Vt,h(ge+6),b(ct)],Ks=[Vt,h(Le+12),b(Et)];se("yel",P(Hn,Ks,h(2.6)),Et,!0);for(let ss of[0,.5,1]){let Es=ct+(Et-ct)*ss,Sf=ge+Nt*ss;se("steel",P([Vt,h(Sf),b(Es)],[Vt,h(Sf+6+6*ss),b(Es)],h(2)),Et)}}};re.up&&kt(yt+re.up,yt,"ramp"),re.down&&kt(Rt-re.down,Rt,"deck")};for(let re of w.decks)if(re.lift){let se=new We,ge={};ee.add(se),Gt(re,(rt,et,Mt,yt)=>(ge[rt]||(ge[rt]=[])).push(E(et)),-14,0);for(let rt in ge)W(Tt(ge[rt]),pe[rt],se,3);let Le=[-1,1].flatMap(rt=>[-1,1].map(et=>W(M(7,7,100,10,-100),pe.steel,se,1).position.set(v(re.cx+rt*re.w*.36),0,b(L(re.y+re.l/2)+et*re.l*.38))));W(C(80,26,1).translate(v(re.cx),0,b(L(re.y)-24)),nt("LIFT","#fcee0a",192,60),se),q.push((rt,et)=>{se.position.y=h(et.lv(re.i)*qo)})}else Gt(re,Me,re.b*qo,re.h*qo),W(C(56,22,1).translate(v(re.cx),h(re.h*qo),b(L(re.y)-20)),nt(`${re.h+1}F`,"#fcee0a",160,60),ee);for(let re=700;re<j-250;re+=900){let se=L(re),ge=134,Le=new We,rt={},et=[],Mt=(yt,Rt,xt,Nt)=>{Rt=E(Rt),(rt[yt]||(rt[yt]=[])).push(Rt),Nt&&et.push(Rt)};ee.add(Le);for(let yt of[-1,1]){let Rt=v(S+yt*(F+12));Mt("dark",m(18,ge-Bn,18,0,(ge+Bn)/2,0).translate(Rt,0,b(se)),se,!0),Mt("steel",m(28,7,26,0,Bn+3,0).translate(Rt,0,b(se)),se,!0),Mt(yt<0?"nc":"np",m(3,ge-Bn-14,3,-yt*10,(ge+Bn)/2,0).translate(Rt,0,b(se)),se)}Mt("dark",m(F*2+60,18,20,0,ge+8,0).translate(0,0,b(se)),se,!0),Mt("haz",I([v(z-24),h(ge+2),b(se+11)],[v($+24),h(ge+2),b(se+11)],[v($+24),h(ge+9),b(se+11)],[v(z-24),h(ge+9),b(se+11)],[0,0,20,0,20,.6,0,.6]),se),Mt("nc",m(F*2,2.5,2.5,0,ge+14,0).translate(0,0,b(se+11)),se),Mt("dark",m(164,38,6,0,ge-25,0).translate(0,0,b(se)),se,!0),W(new qt(h(154),h(32)).translate(0,h(ge-25),b(se+4)),new vt({map:He(`GOAL ${Math.max(0,Math.round((j-re)/10))}M`,"#fcee0a",256,54),color:new De(1.3,1.3,1.3)}),Le);for(let yt in rt)W(Tt(rt[yt]),pe[yt],Le,1);W(l(Tt(et)),o,Le),q.push((yt,Rt)=>{Le.visible=Rt.py>se+30})}for(let re of[-1,1])for(let se=200+(re>0?225:0);se<j-60;se+=450){let ge=L(se);if(w.gaps.some(rt=>rt.side===re&&se>rt.from-20&&se<rt.to+20))continue;let Le=v(S+re*(F+13));Me("steel",M(2.6,4,84,8,Bn).translate(Le,0,b(ge)),ge,!0),Me("steel",P([Le,h(Bn+82),b(ge)],[Le-re*h(40),h(Bn+92),b(ge)],h(2.4)),ge),Me("dark",m(26,6,12,0,Bn+92,0).translate(Le-re*h(44),0,b(ge)),ge,!0),Me("lamp",m(20,3,9,0,Bn+88,0).translate(Le-re*h(44),0,b(ge)),ge),Me("poolL",C(120,120,1.2).translate(v(S+re*(F-40)),0,b(ge)),ge)}pe.lamp=a(16771520,2.2),pe.poolL=f(d(),16767392,.16);for(let re in de){let se=de[re];for(let ge in se.m)W(Tt(se.m[ge]),pe[ge],ee,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(ge)?ge==="road"?2:3:0);se.ink.length&&W(l(Tt(se.ink)),o,ee)}if(Ut.length){let re=W(Tt(Ut),new vt({map:oe,blending:An,transparent:!0,depthWrite:!1,side:Ot,color:new De(1.6,1.6,1.6)}),ee)}for(let re of w.lowg)W(new Cn(h(F*2),h(120),h(re.to-re.from)).translate(0,h(60),b(L((re.from+re.to)/2))),It(8015871,.07),ee);if(w.cells.length){let re=w.cells.length,se=new Cn(1,1,1);te=new ro(se,g(new tn({color:16777215,metalness:.4,roughness:.5})),re),te.receiveShadow=!0,te.frustumCulled=!1,te.userData.y=new Float32Array(re),ee.add(te)}if(w.chase){le=new We,ee.add(le);let re=h(1400),se=h(170);W(new qt(re,se,60,1).translate(0,se/2,0),p("virus",()=>new en({transparent:!0,side:Ot,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),le),W(C(1400,2600,3).translate(0,0,h(1300)),It(16715840,.5),le);for(let ge=-1;ge<2;ge+=2)W(new qt(h(150),h(44)).translate(h(ge*100),h(92),.1),nt("VIRUS","#ffffff",256,64),le)}w.theme&&Xe.road(ee,w.theme,{w:h(F),z0:b(he),z1:b(R),seed:Math.round(w.len)})}let Be=()=>p("beam2",()=>c(8,64,w=>{let F=w.createLinearGradient(0,64,0,0);F.addColorStop(0,"rgba(255,255,255,.95)"),F.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=F,w.fillRect(0,0,8,64)})),on={},Je=(w,F)=>on[w]||(on[w]=(()=>{let z=F().map(([j,_,R=1])=>({g:E(j),m:_,ink:R})),$=new Map;z.forEach(j=>$.set(j.m,($.get(j.m)||[]).concat(j.g)));let he=z.filter(j=>j.ink).map(j=>j.g);return{parts:[...$].map(([j,_])=>[Tt(_),j]),ink:he.length?l(Tt(he)):null}})()),Qe=(w,F)=>{let z=new We;for(let[$,he]of w.parts)W($,he,z,3);return w.ink&&W(w.ink,o,z),F.add(z),z},D=()=>H(2304828,{metalness:.75,roughness:.35}),A=()=>r(11451596,.24),ce=()=>H(16576010,{roughness:.36}),Ie=()=>H(14688572,{roughness:.34}),ue=(w,F,z)=>{let $=W(w,F,z);return $.userData.own=1,$},ze=(w,F=.8)=>w.r?B(w.r,F):C(w.w,w.l,F),Ve=(w,F,z,$=2)=>ue(w.r?N(w.r,$,1.5):Tt([[w.w,$*2,0,w.l/2],[w.w,$*2,0,-w.l/2],[$*2,w.l,w.w/2,0],[$*2,w.l,-w.w/2,0]].map(([he,j,_,R])=>E(m(he,$*2,j,_,1,R)))),F,z),ve=w=>(w=w.clone(),w.userData={cp:1},w),Se=w=>(w-3)/12*ni,ke={boost(w,F){Qe(Je(`boost${w.w}${w.l}`,()=>[[m(w.w+10,5,w.l+10,0,1.5,0),D()],[m(5,7,w.l+6,-w.w/2-3,3,0),ce()],[m(5,7,w.l+6,w.w/2+3,3,0),ce()]]),F);let z=ve(be);return z.repeat.set(1,w.l/w.w*.9),z.needsUpdate=!0,ue(C(w.w,w.l,4.6),new vt({map:z,color:new De(1.7,1.7,1.7)}),F),F.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,($,he)=>{z.offset.y=-he.time*1.8}},bumper(w,F){let z=w.r,$=Qe(Je("bump"+z,()=>[[M(z+3,z+6,6,24),D()],[M(z*.78,z*.86,24,24,5),A()],[M(z,z,9,28,27),H(16732120,{roughness:.3})],[M(z*.55,z*.95,7,24,36),D()],[new Sn(h(z*.4),16,10).translate(0,h(43),0),ce()]]),F),he=ue(N(z*.86,2.6,16),a(x,2.4),F);return(j,_)=>{let R=ff(1-(_.time-j.hitAt)/.22,0,1);F.scale.set(1+R*.28,1-R*.2,1+R*.28),he.material.color.set(R?16777215:x).multiplyScalar(2+R*3)}},barrel(w,F){let z=w.r;Qe(Je("barrel"+z,()=>[[M(z,z,38,22),Ie()],[M(z+1.8,z+1.8,4,22,1),D()],[M(z+1.8,z+1.8,4,22,33),D()],[M(z+.8,z+.8,10,22,14),ie()],[M(z*.3,z*.3,4,12,38),A()]]),F);let $=ue(new Sn(h(4),10,8).translate(0,h(44),0),a(16752688,2),F);return(he,j)=>{$.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(j.time*7+he.x)>0))}},spikes(w,F){let z=w.r,$=w.skin==="fire",he=ue(B(z,1.2),f(d(),$?12601864:16722517,.7),F);if($){ue(N(z,2,1.5),a(16742938,1.6),F);let O=Array.from({length:5},(Y,pe)=>{let de=pe*ni/4,xe=pe?z*.5:0,Me=new Ge(p("flG",()=>Tt([0,1,2].map(Ke=>E(new qt(h(46),h(74)).translate(0,h(37),0).rotateY(Ke*Math.PI/3))))),p("flM",()=>new vt({map:Re(),transparent:!0,depthWrite:!1,side:Ot,blending:An,color:new De(.42,.42,.42)})));return F.add(Me),Me.position.set(h(Math.cos(de)*xe),0,h(Math.sin(de)*xe)),Me});return(Y,pe)=>{let de=pe.spikesOn(Y);he.material.opacity=de?.95:.3,O.forEach((xe,Me)=>{xe.visible=de,xe.scale.set(.85+.2*Math.sin(pe.time*17+Me),.75+.4*Math.abs(Math.sin(pe.time*11+Me*2)),.85+.2*Math.sin(pe.time*17+Me)),xe.rotation.y=Math.sin(pe.time*5+Me)*.5})}}let j=Je("spkb"+z,()=>[[M(z,z+4,4,32,-1),D()],[N(z-2,3,3),ce()]]);Qe(j,F);let _=Qe(Je("spk"+z,()=>{let O=[];for(let Y=-z;Y<=z;Y+=19)for(let pe=-z+(Math.round(Y/19)&1?9:0);pe<=z;pe+=19)Math.hypot(pe,Y)<z-9&&O.push([new Is(h(6.4),h(30),6).translate(h(pe),h(15),h(Y)),r(14673904,.18)]);return O}),F),R=ue(N(z+1,2,4),a(16722517,2),F),L=0;return(O,Y)=>{let pe=Y.spikesOn(O),de=O.on+O.off,xe=!pe&&O.on&&((Y.time-(O.t0||0))%de+de)%de>de-.7;L+=((pe?1:.06)-L)*.35,_.scale.y=Math.max(.03,L),R.material.color.set(xe&&Math.sin(Y.time*30)>0?16576010:16722517).multiplyScalar(pe?2.6:1.3),he.material.opacity=pe?.9:.25}},laser(w,F){let z=Je("lpost",()=>[[M(9,12,6,8),D()],[M(6.5,6.5,30,8,5),A()],[M(9,7,8,8,33),D()],[M(3,3,5,8,41),Ie()]]),$=Qe(z,F),he=Qe(z,F),j=ue(new $t(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),F),_=ue(new $t(h(9),h(9),1,10).rotateZ(Math.PI/2),f(null,16722517,.3),F);return j.position.y=_.position.y=h(24),(R,L)=>{let O=L.seg(R,0),Y=h(Math.hypot(O.x2-O.x1,O.y2-O.y1)),pe=L.laserOn(R,L.time),de=!pe&&L.laserOn(R,L.time+.5);F.rotation.y=-Math.atan2(O.y2-O.y1,O.x2-O.x1),F.position.x=v((O.x1+O.x2)/2),F.position.z=b((O.y1+O.y2)/2),$.position.x=-Y/2,he.position.x=Y/2,j.scale.x=_.scale.x=Y;let xe=pe?1:.16;j.scale.y=j.scale.z=xe,_.visible=pe,_.scale.y=_.scale.z=1+.15*Math.sin(L.time*40),j.material.color.set(de&&Math.sin(L.time*40)>0?16576010:16722517).multiplyScalar(pe?4:1.6)}},magnet(w,F){let z=w.power>0,$=z?16732120:61695,he=()=>new bn(h(17),h(7),10,20,Math.PI),j=Je("mag"+z,()=>[[M(28,32,6,24),D()],[he().translate(0,h(26),0),H(z?14688572:2064352,{roughness:.3})],[M(7,7,14,12,12).translate(h(17),0,0),H(z?14688572:2064352,{roughness:.3})],[M(7,7,14,12,12).translate(h(-17),0,0),H(z?14688572:2064352,{roughness:.3})],[M(7.6,7.6,7,12,6).translate(h(17),0,0),A()],[M(7.6,7.6,7,12,6).translate(h(-17),0,0),A()]]),_=Qe(j,F);ue(B(w.r,1),f(d(),$,.35),F),ue(N(w.r,1.4,1.5,64),a($,1.2),F);let R=[0,1,2].map(()=>ue(new Pi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),f(null,$,.6),F));return(L,O)=>{_.rotation.y=O.time*.9,R.forEach((Y,pe)=>{let de=(((z?-O.time:O.time)*.7+pe/3)%1+1)%1,xe=Math.max(.02,h(L.r)*de);Y.scale.set(xe,1,xe),Y.material.opacity=.8*Math.sin(de*Math.PI)})}},mover(w,F){let z=w.len,$=w.skin==="door"||w.lock;if(w.skin==="popup"){let j=p("ad",()=>c(256,160,_=>{_.fillStyle="#f2f6fb",_.fillRect(0,0,256,160),_.fillStyle="#2b6cff",_.fillRect(0,0,256,40),_.fillStyle="#ff2a55",_.fillRect(214,5,34,30),_.fillStyle="#fff",_.font="900 30px sans-serif",_.textAlign="center",_.fillText("\xD7",231,31),_.fillStyle="#05060a",_.font="900 60px sans-serif",_.fillText("\u5EE3\u544A\uFF01",128,122)}));Qe(Je("pop"+z,()=>[[m(z,44,8,0,24,0),H(9413563)]]),F);for(let _ of[1,-1]){let R=ue(new qt(h(z-4),h(40)).translate(0,h(24),h(4.6)),new vt({map:j}),F);R.rotation.y=_>0?0:Math.PI}}else if(w.hp!=null){Qe(Je("fwf"+z,()=>{let L=Math.max(1,Math.round(z/95)),O=[[m(z+8,8,16,0,3,0),D()],[m(z+4,5,10,0,55,0),D()]];for(let Y=0;Y<=L;Y++)O.push([m(9,58,14,-z/2+z*Y/L,52/2+3,0),A()]);return O}),F);let _=ve(fe);_.repeat.set(z/46,1.3),_.needsUpdate=!0;let R=ue(new qt(h(z),h(52)).translate(0,h(52/2+4),0),new vt({map:_,transparent:!0,opacity:.85,side:Ot,depthWrite:!1}),F);F.userData.fw=R}else if($)Qe(Je("door"+z,()=>{let j=Math.max(1,Math.round(z/110)),_=[[m(z+14,9,20,0,58,0),D()],[m(z,8,22,0,2,0),D()]];for(let R=0;R<j;R++){let L=z/j,O=-z/2+L*(R+.5),Y=new Cn(h(L-5),h(50),h(12)).translate(h(O),h(30),0),pe=Y.attributes.uv;for(let de=0;de<pe.count;de++)pe.setXY(de,pe.getX(de)*L/44,pe.getY(de));_.push([Y,ie()],[m(L*.5,13,15,O,30,0),D()])}for(let R of[-1,1])_.push([m(13,66,22,R*(z/2+3),33,0),A()]);return _}),F);else{let j=w.skin==="sweep",_=j?34:18,R=j?30:17,L=!w.speed&&w.move==="spin";if(Qe(Je("mv"+z+j+L,()=>{let O=new Cn(h(z),h(R),h(_)).translate(0,h(R/2+(L?3:8)),0),Y=O.attributes.uv;for(let de=0;de<Y.count;de++)Y.setXY(de,Y.getX(de)*z/40,Y.getY(de));let pe=[[O,j?ie(16728160):ie()]];for(let de of[-1,1])pe.push([m(13,R+5,_+5,de*(z/2-5),R/2+(L?3:8),0),A()]);return L?pe.push([m(z+6,7,_+10,0,2,0),D()]):w.move==="spin"&&pe.push([M(j?24:17,j?30:21,R+13,20),D()],[M(j?13:9,j?17:12,7,16,R+13),ce()]),pe}),F),!L){let O=[-1,1].map(Y=>ue(new Sn(h(4.5),10,8).translate(h(Y*(z/2-5)),h(R+13),0),a(16722517,2),F));F.userData.l=O}}let he=new De;return(j,_)=>{let R=_.seg(j,_.time),L=ff(1-(_.time-j.hitAt)/.2,0,1);F.position.x=v((R.x1+R.x2)/2),F.position.z=b((R.y1+R.y2)/2),F.rotation.y=-Math.atan2(R.y2-R.y1,R.x2-R.x1),F.position.y+=L*.12,F.userData.l&&F.userData.l.forEach(Y=>Y.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(_.time*9))));let O=F.userData.fw;if(O){let Y=ff(j.hp/j.hp0,0,1),pe=j.flash>0;pe&&(j.flash-=1/60),he.set(pe?16777215:Y>.5?4182271:16726634),O.material.color.copy(he).multiplyScalar(pe?3:1.5+.25*Math.sin(_.time*5)),O.material.opacity=Y<.5&&Math.sin(_.time*31)>.6?.3:.85,O.material.map.offset.y=_.time*.12}}},ice(w,F){ue(ze(w,1.4),p("iceM"+!!w.r,()=>{let he=Ue();return new tn({map:he,color:10476799,emissive:7325951,emissiveMap:he,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),F).receiveShadow=!0,Ve(w,a(11074559,1.3),F,1.6);let z=w.r?w.r*1.5:w.w,$=w.r?w.r*1.5:w.l;return Qe(Je(`icec${z}${$}`,()=>{let he=[],j=Math.round(z*$/9e3)+3;for(let _=0;_<j;_++){let R=5+_*7%8,L=(_*.618%1-.5)*z*.96,O=((_*.377+.2)%1-.5)*$*.96;Math.abs(L)<z*.42&&Math.abs(O)<$*.42||he.push([new cr(h(R)).scale(.7,1.3,.7).translate(h(L),h(R*.4),h(O)),H(13169407,{metalness:.1,roughness:.08})])}return he.push([new cr(h(6)).translate(h(-z*.48),h(3),h(-$*.48)),H(13169407,{metalness:.1,roughness:.08})]),he}),F),()=>{}},wind(w,F){let z=Se(w.dir),$=ve(we),he=w.r?w.r*2:w.w,j=w.r?w.r*2:w.l,_=ue(ze(w,6),new vt({map:$,transparent:!0,depthWrite:!1,opacity:.9}),F);$.center.set(.5,.5);let R=Math.abs(Math.cos(z))>.7;$.repeat.set(R?j/150:he/150,R?he/260:j/260),w.r&&$.repeat.set(1.4,1.1);let L=_.geometry.attributes.uv;for(let de=0;de<L.count;de++){let xe=L.getX(de)-.5,Me=L.getY(de)-.5,Ke=-z-Math.PI/2;L.setXY(de,.5+xe*Math.cos(Ke)-Me*Math.sin(Ke),.5+xe*Math.sin(Ke)+Me*Math.cos(Ke))}$.needsUpdate=!0,ue(ze(w,1),It(8388576,.08),F),Ve(w,a(14221302,.8),F,1);let O=Je("fan",()=>[[M(22,26,9,20),D()],[N(20,3,10),A()]]),Y=Je("fanb",()=>[0,1,2,3].map(de=>[m(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(de*Math.PI/4),ce()])),pe=[-1,1].map(de=>{let xe=new We;return F.add(xe),xe.position.set(-Math.cos(z)*h(R?he/2-26:0)+(R?0:de*h(he/2-34)),0,-Math.sin(z)*h(R?0:j/2-26)+(R?de*h(j/2-34):0)),Qe(O,xe),Qe(Y,xe)});return(de,xe)=>{$.offset.y=-xe.time*1.3*de.power,pe.forEach(Me=>{Me.rotation.y=xe.time*14})}},portal(w,F){let z=!!w.dst,$=z?3520767:16735432,he=w.r;Qe(Je("port"+he+z,()=>[[N(he+5,6,4),D()],...[0,1,2,3].map(L=>[m(15,14,11,he+6,7,0).rotateY(L*ni/4+.4),H(z?2064352:13645978)])]),F);let j=ue(new qt(h(he*2),h(he*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new vt({map:Ze,color:$,transparent:!0,depthWrite:!1}),F),_=ue(new $t(h(he*1.05),h(he*.9),h(70),28,1,!0).translate(0,h(38),0),f(Be(),$,.5),F),R=ue(N(he,2.4,9),a($,2.4),F);return(L,O)=>{let Y=O.time-L.hitAt<.3;j.rotation.y=O.time*(z?4:-4),j.material.color.set($).multiplyScalar(Y?4:1.5),_.material.opacity=.4+.2*Math.sin(O.time*5)+(Y?.5:0),R.position.y=h(4+4*Math.sin(O.time*3))}},rail(w,F){let z=w.x2-w.x,$=w.y2-w.y,he=Math.hypot(z,$);Qe(Je("rail"+Math.round(he),()=>{let _=[],R=Math.max(2,Math.round(he/40));for(let L of[-10,10])_.push([P([0,h(16),h(L)],[h(he),h(16),h(L)],h(3.8)),ce()]);for(let L=0;L<=R;L++){_.push([m(7,5,34,he*L/R,10,0),D()]);for(let O of[-13,13])_.push([m(5,10,5,he*L/R,5,O),A()])}for(let L of[0,he])_.push([M(18,21,15,20).translate(h(L),0,0),D()]);return _}),F);for(let _ of[0,he])ue(N(11,2.6,16).translate(h(_),0,0),a(y,2.4),F);let j=[0,1,2,3].map(()=>ue(new Sn(h(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),F));return F.rotation.y=-Math.atan2($,z),(_,R)=>j.forEach((L,O)=>L.position.set(h(he)*((R.time*.55+O/4)%1),h(20),h(O%2?10:-10)))},ramp(w,F){let z=w.w,$=w.l,he=34,j=h(z/2),_=h($/2),R=h(he);Qe(Je(`ramp${z}${$}`,()=>[[Tt([I([j,0,_],[j,0,-_],[j,R,-_],[j,R,-_]),I([-j,0,-_],[-j,0,_],[-j,R,-_],[-j,R,-_]),I([j,0,-_],[-j,0,-_],[-j,R,-_],[j,R,-_])]),D()],[P([-j-.1,h(7),_],[-j-.1,R+h(12),-_],h(3)),ce()],[P([j+.1,h(7),_],[j+.1,R+h(12),-_],h(3)),ce()],...[-1,1].flatMap(O=>[0,.5,1].map(Y=>[P([O*(j+.1),R*Y,_-2*_*Y],[O*(j+.1),R*Y+h(7+5*Y),_-2*_*Y],h(2.2)),A()]))]),F),ue(I([-j,.03,_],[j,.03,_],[j,R+.03,-_],[-j,R+.03,-_]),_e&&_e.rampM||st(),F);let L=ue(P([-j,R,-_],[j,R,-_],h(2.6)),a(x,2.6),F);return(O,Y)=>L.material.color.set(x).multiplyScalar(1.8+Math.sin(Y.time*6))},belt(w,F){let z=Se(w.dir),$=Math.abs(Math.cos(z))>.7,he=$?w.l:w.w,j=$?w.w:w.l,_=G(K.belt);_.userData.cp=1,_.repeat.set(1,j/(he*K.belt.height/K.belt.width)),ue(C(he-10,j,5),g(new tn({map:_,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:_,emissiveIntensity:.25})),F).receiveShadow=!0,Qe(Je(`belt${he}|${j}`,()=>[[m(9,11,j+6,-he/2,4,0),D()],[m(9,11,j+6,he/2,4,0),D()],[new $t(h(7),h(7),h(he),12).rotateZ(Math.PI/2).translate(0,h(1),h(j/2)),A()],[new $t(h(7),h(7),h(he),12).rotateZ(Math.PI/2).translate(0,h(1),h(-j/2)),A()]]),F);for(let R of[-1,1])ue(m(2.5,2.5,j,R*he/2,10.5,0),a(16576010,1.5),F);return F.rotation.y=-z-Math.PI/2,(R,L)=>{_.offset.y=-L.time*120*(R.power||1)/(he*K.belt.height/K.belt.width)}},turn(w,F){let z=w.r;Qe(Je("turnb"+z,()=>[[M(z+7,z+10,5,48),D()],[N(z+5,3,5,56),ce()]]),F);let $=new We;return F.add($),Qe(Je("turn"+z,()=>[[M(z,z,8,48,1),H(3819112)],[M(15,19,9,16,8),A()],...[0,1,2,3,4,5].map(he=>[m(z*.62,4,13,z*.6,10,0).rotateY(he*ni/6),he%2?H(3520767,{roughness:.3}):H(16735432,{roughness:.3})])]),$),ue(N(z-3,2,9.5,56),a(y,1.8),$),(he,j)=>{$.rotation.y=-j.time*(he.speed||.5)*ni}},switch(w,F){let z=w.r;Qe(Je("swb"+z,()=>[[M(z+7,z+11,6,28),D()],[N(z+4,3,6),A()]]),F);let $=Qe(Je("swc"+z,()=>[[M(z-2,z,12,28),ce()],[M(z*.5,z*.62,3,20,12),D()]]),F),he=ue(N(z+13,2,2,48),a(16576010,2),F);return(j,_)=>{$.position.y=h(j.on?-4:5),he.visible=!j.on;let R=1+.14*Math.sin(_.time*6);he.scale.set(R,1,R)}},oneway(w,F){let z=w.w||380,$=ve(be);$.repeat.set(Math.round(z/40),1),$.needsUpdate=!0,ue(C(z,40,1.6),new vt({map:$,blending:An,transparent:!0,depthWrite:!1}),F);let he=ue(new qt(h(z),h(30)).translate(0,h(15),0),new vt({map:Be(),color:y,transparent:!0,opacity:.4,side:Ot,depthWrite:!1,blending:An}),F);return ue(m(z,4,5,0,2,0),a(y,2.2),F),Qe(Je("ow"+z,()=>[-1,1].map(j=>[m(12,34,14,j*(z/2-6),17,0),D()])),F),(j,_)=>{$.offset.y=-_.time*1.2}},chip(w,F){let z=new We;F.add(z);let $=ue(new cr(h(17)).scale(1,1.25,.6),w.had?H(4879492,{transparent:!0,opacity:.5}):g(new tn({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),z);W(l($.geometry),o,z).userData.own=1;let he=ue(N(24,1.8,0),a(w.had?3828346:y,w.had?.8:2.2),z);return ue(B(30,1),f(d(),y,w.had?.15:.6),F),w.had||ue(new $t(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),f(Be(),y,.35),F),(j,_)=>{z.position.y=h(30+Math.sin(_.time*4+(j.idx||0))*5),z.rotation.y=_.time*2,he.rotation.x=Math.sin(_.time*2)*.5}},pit(w,F){return ue(B(w.r,1.2),new vt({color:131848}),F),ue(N(w.r,4,1.5),a(16722517,1.8),F),Qe(Je("pit"+w.r,()=>[[N(w.r+8,5,2),ie()]]),F),()=>{}},tube(w,F){let $=Array.from({length:41},(ft,Jt)=>{let Ut=_e.tubePt(w,Jt/40);return new V(h(Ut.x-w.x),h(Ut.z),h(Ut.y-w.y))}),he=new V(0,h(4),0),j=new V(h(w.ex-w.x),h(4),h(w.ey-w.y)),_=new Ci([he,...$,j]),R=h(26);ue(new kn(_,90,R,16),p("tubeGl",()=>new tn({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Ot})),F);let L=[],O=new V,Y=new V,pe=new V(0,0,1),de=Math.max(6,Math.round(_.getLength()/2.6));for(let ft=0;ft<=de;ft++)_.getPointAt(ft/de,O),_.getTangentAt(ft/de,Y),L.push(E(new bn(R*1.05,h(3.4),6,24).applyQuaternion(new qn().setFromUnitVectors(pe,Y)).translate(O.x,O.y,O.z)));let xe=Tt(L),Me=ue(xe,A(),F);Me.castShadow=!0,ue(l(xe),o,F);let Ke=[0,1,2,3].map(()=>ue(new bn(R*.8,h(3),6,24),a(x,2.6),F)),lt=Je("tbm"+w.r,()=>[[M(w.r+10,w.r+15,7,32),D()],[N(w.r+6,5,8),H(16732120,{roughness:.3})]]);Qe(lt,F);let ut=new We;ut.position.set(j.x,0,j.z),F.add(ut),Qe(lt,ut);let tt=ue(new qt(h(w.r*2),h(w.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new vt({map:Ze,color:x,transparent:!0,depthWrite:!1}),F);return(ft,Jt)=>{let Ut=Jt.tubeOpen(ft);tt.rotation.y=Jt.time*4,tt.material.color.set(Ut?x:3752014).multiplyScalar(Ut?1.6:1),Ke.forEach((Gt,re)=>{let se=(Jt.time*.5+re/4)%1;_.getPointAt(se,Gt.position),_.getTangentAt(se,Y),Gt.quaternion.setFromUnitVectors(pe,Y),Gt.visible=Ut})}}},st=()=>p("rampM",()=>{let w=G(K.top);return g(new tn({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Ot}))});function Z(w,F){t.remove(F.G),F.G.traverse(z=>{if(z.userData.own){z.geometry.dispose();let $=z.material.map;$&&$.userData.cp&&$.dispose()}}),k.delete(w)}function ye(w){ne++;let F=b(w.camy),z=w.tr;z.time=w.time;for(let $ of z.props){if($.dead||!ke[$.type])continue;let he=$.type==="rail"?Math.max($.y,$.y2):$.type==="tube"?Math.max($.y,$.ey):$.y,j=$.type==="rail"?Math.min($.y,$.y2):$.type==="tube"?Math.min($.y,$.ey):$.y,_=k.get($);if(!(b(he)>F-78&&b(j)<F+26)){_&&(_.G.visible=!1,_.s=ne);continue}if(!_){if($.type==="belt"&&!K.belt||$.type==="ramp"&&!K.top)continue;let L=new We;t.add(L),_={G:L,up:ke[$.type]($,L)},k.set($,_)}_.s=ne,_.G.visible=!0,_.G.position.set(v($.x),$.deck?h(z.lv($.deck.i)*qo):X($.x,$.y),b($.y)),_.up($,z)}for(let[$,he]of k)he.s!==ne&&Z($,he)}let Ae=Wp({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:c,once:p,cel:g}),Fe=new Map,Xe=Xp({paint:s,neon:a,once:p,kit:Ae.kit}),qe=0;function gt(w,F,z,$,he){qe++;for(let j of w){let _=Fe.get(j.id);if(!_){let O=new We;_={G:O,sk:j.sk,M:Ae.take(j.sk)},O.add(_.M.root),W(B(34,1.5),p("mobSh",()=>new vt({map:d(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),O),W(N(40,2,2,40),p("mobRg",()=>a(16722517,1.6)),O),t.add(O),Fe.set(j.id,_)}_.n=qe,_.G.position.set(v(j.x),h(j.z)+J(j.x,j.y),b(j.y)),_.G.scale.setScalar((j.k||1)*.76);let R=Math.hypot(j.vx,j.vy),L=j.sk===2;Ae.step(_.M,F,z,{v:R,flash:j.flash,dir:L&&R>40?Math.atan2(j.vx,j.vy):Math.atan2(he-j.x,$-j.y)})}for(let[j,_]of Fe)_.n!==qe&&(t.remove(_.G),_.G.remove(_.M.root),_.G.traverse(R=>{R.geometry&&R.geometry.dispose()}),Ae.give(_.sk,_.M),Fe.delete(j))}let Ce=[];function wt(w,F,z){w.forEach(($,he)=>{let j=Ce[he];if(!j){let L=new We;j=Ce[he]={G:L,c:W(new qt(1,1).translate(0,.5,0),new vt({transparent:!0,alphaTest:.35,side:Ot}),L),b:Array.from({length:6},(O,Y)=>W(new qt(1,1).translate(0,.5,0),new vt({transparent:!1,alphaTest:.35,side:Ot,color:Y>4?329226:4016760}),L)),s:W(B(34,1.5),new vt({map:d(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),L),r:W(N(31,2,2,40),a(16722517,1.6),L)},t.add(L)}j.G.visible=!0;let _=p("mobT"+$.img.src,()=>{let L=new Mn($.img);return L.colorSpace=dn,L.needsUpdate=!0,L});j.c.material.map!==_&&(j.c.material.map=_,j.c.material.needsUpdate=!0);let R=h(80)*($.k||1);j.c.scale.set(R*$.face,R*$.img.height/$.img.width,1),j.c.position.y=h(4+Math.sin(z*7+$.x*.05)*3),j.G.position.set(v($.x),h($.z)+J($.x,$.y),b($.y)),j.G.rotation.y=F,j.c.rotation.x=-.5,j.c.material.color.setScalar($.flash?2.6:1.35),j.c.rotation.y=Math.sin(z*1.7+he*2)*.32,j.b.forEach((L,O)=>{L.material.map!==_&&(L.material.map=_,L.material.onBeforeCompile=pe=>{pe.fragmentShader=pe.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},L.material.needsUpdate=!0),L.scale.copy(j.c.scale),L.rotation.copy(j.c.rotation),L.position.copy(j.c.position);let Y=-(O+1)*h(2.1);L.translateZ(Y)})});for(let $=w.length;$<Ce.length;$++)Ce[$].G.visible=!1}let at=()=>p("rock",()=>new or(h(16),0)),Ye=[],At=(w,F)=>Ye[w]||(Ye[w]=F()),fn=[],Kn=[],ri=null;function Aa(w,F){let z=w?w.shots:[];for(let _=0;_<Math.max(z.length,Ye.length);_++){let R=At(_,()=>{let L=new We;return W(at(),H(9081244,{metalness:.1,roughness:.8}),L,1),W(p("rockI",()=>l(at())),o,L),t.add(L),L});R.visible=_<z.length,R.visible&&(R.position.set(v(z[_].x),h(22),b(z[_].y)),R.rotation.set(F*9,F*7,0))}let $=w?w.rings:[];for(let _=0;_<Math.max($.length,fn.length);_++){let R=fn[_]||(fn[_]=W(new $t(1,1,h(26),64,1,!0).translate(0,h(13),0),f(Be(),x,.95),t));if(R.visible=_<$.length,R.visible){R.position.set(v($[_].x),0,b($[_].y));let L=Math.max(.01,h($[_].r));R.scale.set(L,1,L),R.material.color.copy(u($[_].col||"#ff4fd8")).multiplyScalar(2)}}let he=w?w.bolts.filter(_=>_.t<=0):[];for(let _=0;_<Math.max(he.length,Kn.length);_++){let R=Kn[_]||(Kn[_]=(()=>{let L=new We;for(let O=0;O<3;O++){let Y=[0,0,0],pe=[];for(let de=1;de<10;de++){let xe=[(Math.random()-.5)*1.5,de*2,(Math.random()-.5)*1.5];pe.push(E(P(Y,xe,.13-O*.03))),Y=xe}W(Tt(pe),a(O?8380415:16777215,4),L)}return t.add(L),L})());R.visible=_<he.length&&he[_].fx>0,R.visible&&(R.position.set(v(he[_].x),0,b(he[_].y)),R.rotation.y=Math.floor(F*30)*1.7,R.children.forEach((L,O)=>{L.visible=(Math.floor(F*30)+O)%2===0}))}let j=w&&w.shield;if(j&&!ri){ri=new We;let _=new $t(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);W(_,new vt({map:fe,color:16576010,transparent:!0,opacity:.85,side:Ot,depthWrite:!1}),ri),t.add(ri)}if(ri&&(ri.visible=!!j,j)){let _=h(j.r);ri.position.set(v(j.x),0,b(j.y)),ri.scale.set(_,1,_),ri.rotation.y=-j.a;let R=ri.children[0].material;R.opacity=j.off?.2:.85,R.color.set(j.hit?16777215:16576010).multiplyScalar(j.hit?3:1.5)}}let Rh=()=>p("zoneT",()=>c(256,256,w=>{let F=w.createRadialGradient(128,128,20,128,128,127);F.addColorStop(0,"rgba(255,255,255,.10)"),F.addColorStop(.7,"rgba(255,255,255,.22)"),F.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=F,w.beginPath(),w.arc(128,128,127,0,ni),w.fill(),w.globalCompositeOperation="destination-out";for(let z=0;z<256;z+=14)for(let $=(z/14&1)*7;$<256;$+=14)w.beginPath(),w.arc($,z,2.6,0,ni),w.fill()})),Ra=()=>p("ringG",()=>new Pi(.962,1,72).rotateX(-Math.PI/2)),Ca=()=>p("dashG",()=>Tt(Array.from({length:16},(w,F)=>new Pi(.95,1,4,1,F*ni/16,ni/16*.62).rotateX(-Math.PI/2)))),Qn=w=>new vt({transparent:!0,depthWrite:!1,side:Ot,...w}),Tr={zone(){let w=new We,F=new $t(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:W(new ds(1,56).rotateX(-Math.PI/2).translate(0,.07,0),Qn({map:Rh()}),w),d:W(Ca(),Qn({}),w),p:W(Ra(),Qn({}),w),c:W(F,f(Be(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new We;return w.userData={f:W(new qt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),Qn({map:fe}),w),c:W(new $t(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),f(Be(),16777215,.8),w),n:W(Tt([[2,0,1],[2,0,-1]].flatMap(([F,,z])=>[new Cn(F,.06,.05).translate(0,.09,z),new Cn(.05,.06,F).translate(z,.09,0)])),a(16777215,2),w)},w},dome(){let w=new We,F=ve(fe);return F.repeat.set(9,4),F.needsUpdate=!0,w.userData={s:W(new Sn(1,36,14,0,ni,0,Math.PI/2),Qn({map:F,blending:An}),w),r:W(Ra(),Qn({}),w),t:F},w.userData.r.position.y=.14,w},beam(){let w=new We,F=new $t(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:W(F,a(16777215,3),w),b:W(F,f(null,16777215,.28),w)},w},cloud(){let w=new We;for(let F=0;F<12;F++){let z=new io(new ea({map:d(),transparent:!0,depthWrite:!1}));w.add(z)}return w.userData={},w},arm(){let w=new We,F=p("armG",()=>new Sn(1,12,9)),z=p("armI",()=>l(F));for(let $=0;$<16;$++){let he=new We;W(F,H(12079103,{roughness:.25}),he,1),W(z,o,he),w.add(he)}return w},cross(){let w=new We;return w.userData={m:W(Tt([Ca().clone(),...[0,1,2,3].map(F=>new qt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(F*ni/4))]),Qn({color:16722517}),w)},w}},Pa={};function sl(w,F,z){for(let $ in Tr){let he=Pa[$]||(Pa[$]=[]),j=w.filter(_=>_.k===$);for(let _=0;_<Math.max(j.length,he.length);_++){let R=he[_],L=j[_];if(!L){R.visible=!1;continue}R||(R=he[_]=Tr[$](),t.add(R)),R.visible=!0;let O=R.userData,Y=u(L.col||"#fff"),pe=L.a==null?1:L.a;if(R.position.set(v(L.x),h(L.z||0)+J(L.x,L.y),b(L.y)),$==="zone"){let de=Math.max(.01,h(L.r));for(let xe of[O.f,O.d,O.p,O.c])xe.material.color.copy(Y);if(O.f.scale.set(de,1,de),O.d.scale.set(de,1,de),O.d.rotation.y=-F*.7,O.c.scale.set(de,h(L.h||40),de),O.f.material.opacity=(L.fill==null?.5:L.fill)*pe*.55,O.f.visible=L.fill!==0,O.c.material.opacity=(L.r<14?.5:.14+.2*(L.pr||0))*pe,O.d.material.color.multiplyScalar(1.7),O.p.visible=L.pr!=null,O.p.visible){let xe=Math.max(.01,de*(L.inn?1-L.pr:L.pr));O.p.scale.set(xe,1,xe),O.p.material.color.multiplyScalar(2.2)}}else if($==="box"){let de=h(L.r);R.scale.set(de,1,de),O.c.scale.y=h(L.on?60:16),O.f.material.color.copy(Y),O.c.material.color.copy(Y),O.n.material.color.copy(Y).multiplyScalar(L.on?2.4:1),O.f.material.opacity=L.on?.5:.18,O.c.material.opacity=L.on?.6+.3*Math.sin(F*18):.3}else if($==="dome"){let de=h(L.r);O.s.scale.set(de,de*.92,de),O.r.scale.set(de,1,de),O.s.material.color.copy(Y),O.s.material.opacity=pe*(.32+.12*Math.sin(F*10)),O.r.material.color.copy(Y).multiplyScalar(2),O.t.offset.x=F*.06}else if($==="beam"){let de=h(L.x2-L.x),xe=h(L.y2-L.y),Me=Math.max(.01,Math.hypot(de,xe)),Ke=h(L.w||3);R.position.y=h((L.z||0)+(L.h||24)),R.rotation.y=-Math.atan2(xe,de),O.a.scale.set(Me,Ke,Ke),O.b.scale.set(Me,Ke*3.2,Ke*3.2),O.a.material.color.copy(Y).multiplyScalar(2.6),O.b.material.color.copy(Y),O.a.visible=!L.dash||Math.sin(F*30)>-.3}else if($==="cloud"){let de=h(L.r);R.children.forEach((xe,Me)=>{let Ke=Me*2.4+F*(.25+Me%3*.1),lt=de*(Me%4?.72:.3),ut=.5+Me%3*.5+.2*Math.sin(F*2+Me);xe.position.set(Math.cos(Ke)*lt,ut,Math.sin(Ke)*lt),xe.scale.setScalar(de*1.15),xe.material.color.set(Me%2?16751334:13127640),xe.material.opacity=.42*pe})}else if($==="arm"){let de=h(L.x2-L.x),xe=h(L.y2-L.y),Me=Math.hypot(de,xe)||1;R.children.forEach((Ke,lt)=>{let ut=lt/15,tt=Math.sin(F*12-ut*7)*.5*Math.sin(ut*Math.PI);Ke.position.set(de*ut-xe/Me*tt,.8+Math.sin(ut*Math.PI)*1.7,xe*ut+de/Me*tt),Ke.scale.setScalar(.42-ut*.17)})}else{let de=h(L.r);R.position.y+=.35,R.rotation.y=-F,R.scale.set(de,1,de),O.m.material.color.copy(Y).multiplyScalar(2)}}}}let wr=new Bt,Ia=new V,La=new V,$s=new qn,Ch=new De;return{mobs:Ae,dress:Xe,set(w){w?Qt(w):Pt();for(let[F,z]of k)Z(F,z)},frame(w){let F=w.tr,z=!!(ee&&F&&F.road);ee&&(ee.visible=z),ye({...w,tr:F||{props:[]}});{let $=F?F.mobs:[];gt($.filter(he=>Ae.has(he.sk)),w.time,w.dt||.016,F?F.py:0,F?F.px:0),wt($.filter(he=>!Ae.has(he.sk)),w.yaw||0,w.time)}if(Aa(F&&F.boss,w.time),sl(F&&F.fx||[],w.time),!!z){oe.offset.x=-w.time*3.4;for(let $ of q)$(w.time,F);if(te){let $=te.userData.y;_e.cells.forEach((he,j)=>{$[j]=he.st===2?$[j]-.5*Math.min(1,w.dt*60):0;let _=he.st===1?Math.sin(w.time*70+j)*.05:0;Ia.set(v(he.x)+_,h(-7)+Math.max(-26,$[j]),b(he.y)),La.set(h(he.sw-4),h(14),h(he.sl-4)),te.setMatrixAt(j,wr.compose(Ia,$s,La)),te.setColorAt(j,Ch.set(he.st===1?14696540:5924756))}),te.instanceMatrix.needsUpdate=!0,te.instanceColor&&(te.instanceColor.needsUpdate=!0)}le&&(le.visible=!!F.chase,F.chase&&(le.position.z=b(F.chase.y),p("virus").uniforms.t.value=w.time))}}}}var Ss=Math.PI*2,Ys=(n,e,t)=>Math.max(e,Math.min(t,n)),t0=(n,e)=>n+Math.random()*(e-n),Qo=(n,e,t)=>n+(e-n)*t,jt=22.8,pt=10,yr=6.2,Th=.82,Vv=329226,Nn=3520767,$n=16735432,Wv=.68,Mr=-8,ji=yr-1.25,es=n=>n<ji?-Th+.1*(n/ji)**2:n<yr?Qo(-Th+.1,0,da.smoothstep(n,ji,yr)*.55+(n-ji)/(yr-ji)*.45):0,Xt,un,Gn,di,df,Xs,Mi=0,Yo=0,ts=270,ns=470,bs=1,Ea=!1,qs,Jn,Zo,Zs,Vn,Jo,$o,Sa,Yp;var gf,xf,Sr,jo,vn,Eh,vi,br,Xv,Qi,n0=[],Vs=[Nn,$n],wh=[];function Js(n){return n.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
  { float l = max(max(reflectedLight.directDiffuse.r, reflectedLight.directDiffuse.g), reflectedLight.directDiffuse.b); float s = l < 0.02 ? 0.0 : (floor(l * 3.0) + smoothstep(0.35, 0.65, fract(l * 3.0))) / 3.0; reflectedLight.directDiffuse *= mix(1.0, s / max(l, 0.001), 0.8); }`)},n}function Zp(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=c=>c.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=c=>{o&&a(c),c.uniforms.gT=vn.t,c.uniforms.gK=vn.k,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l(ji-.15)}, ${l(ji+.1)}, q) * (1. - smoothstep(${l(yr-.12)}, ${l(yr)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l(ji-2.2)}, ${l(ji+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var Jp={},Dn=(n,e)=>Jp[n]||(Jp[n]=e()),On=(n,e={})=>Dn("p"+n+JSON.stringify(e),()=>Js(new tn(Object.assign({color:n,metalness:.45,roughness:.34},e)))),_f=(n=12175060,e=.2)=>On(n,{metalness:.95,roughness:e}),yi=(n,e=2.4)=>new vt({color:new De(n).multiplyScalar(e)}),Ta=Dn("ink",()=>{let n=new vt({color:Vv,side:Fn});return n.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * 0.042;")},n}),el=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=xh(e,.001),e.computeVertexNormals(),e};function an(n,e,t,i=!0){let s=new Ge(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new Ge(el(n),Ta)),s}var vr=(n,e=48)=>new lr(n.map(t=>new Ee(t[0],t[1])),e);function is(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new Ps(i);return s.colorSpace=dn,s}var wa=()=>Dn("gt",()=>is(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),qv=()=>Dn("bt",()=>is(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Ss;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),Ni=(n,e,t=1)=>new vt({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Ot,blending:An}),pf={},Er=n=>{if(pf[n])return pf[n];let e=new De(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,dn):e.set(n)}catch{}return pf[n]=e},$p={};function Ko(n,e){return $p[n+e]||($p[n+e]=(()=>{let t=n==="crown"?af("crown",e,1.24,1.36,.2,.2):af("ring",e,1.66,1.12,.2,0);return t.capM=Js(new tn({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=Js(new tn({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new vt({vertexColors:!0,color:new De(1.2,1.2,1.2)}),t})())}var Kp=(n,e,t)=>Dn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new De(1,.36,.4),i.emissive=new De(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function Qp(n,e,t){for(let[i,s,r]of[[n.cap,t?Kp(t,n.capM,0):n.capM,!0],[n.side,t?Kp(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new Ge(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new Ge(n.ink,Ta))}var vf=n=>(n=n.toNonIndexed(),n.computeVertexNormals(),n),Yv=()=>Dn("base",()=>({tip:vr([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:vf(vr([[.42,.5],[.72,.56],[1.14,.84],[1,.96],[.4,.98]],7)),core:new bn(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:vf(vr([[.3,.96],[1.06,.96],[.92,1.36],[.3,1.38]],9)),collar:vr([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new ds(.44,40).rotateX(-Math.PI/2),glass:new Sn(.47,28,10,0,Ss,0,Math.PI/2).scale(1,.42,1),pool:new qt(6.8,6.8).rotateX(-Math.PI/2),blur:new Pi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new Sn(2.55,32,20)})),Ki={},Mh=0;function tl(n,e=un){let t=Yv(),i=new We,s=new We,r=new We,a=new We,o=new We,l=new We,c=new We;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;an(t.tip,_f(14674160,.14),l),an(t.hull,On(2304568,{metalness:.8,roughness:.3}),l),l.add(new Ge(t.core,yi(n.glow,2.4))),an(t.neck,_f(5858679,.28),l),an(t.collar,On(new De(n.color).getHex(),{metalness:.75,roughness:.2}),a),Qp(Ko("ring",n.w),o);{let C=Dn("bl"+n.w,()=>{let I=uf(n.w);return I.ink=el(I.body),I.edgeM=new vt({color:new De(I.col).multiplyScalar(1.5),side:Ot}),I}),B=new Ge(C.body,Dn("bladeM",()=>Js(new tn({vertexColors:!0,flatShading:!0,metalness:.45,roughness:.28}))));B.castShadow=B.receiveShadow=!0,o.add(B,new Ge(C.ink,Ta),new Ge(C.edge,C.edgeM))}Qp(Ko("crown",n.c),a,n.boss&&n.c);let d=new Mn(n.img);d.colorSpace=dn,d.needsUpdate=!0,d.anisotropy=4;let[u,p,g]=n.face;d.repeat.set(2*g/256,2*g/256),d.offset.set((u-g)/256,1-(p+g)/256);let y=new Ge(t.pic,new vt({map:d,toneMapped:!1}));y.position.y=1.9,c.add(y);let x=new Ge(t.glass,Dn("glass",()=>new tn({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,c.add(x);let h=Dn("plainb"+n.kin+n.color+!!n.boss,()=>{let C=uf("_"+(n.kin||"iron"),1.2,1.42,2.62,n.boss?"#8a1430":n.color);return C.ink=el(C.body),C.edgeM=new vt({color:new De(C.col).multiplyScalar(1.5),side:Ot}),C}),S=new We;S.visible=!1,S.add(new Ge(h.body,Dn("bladeM")),new Ge(h.ink,Ta),new Ge(h.edge,h.edgeM)),an(Dn("plainh",()=>vf(vr([[.3,1.08],[1.3,1.08],[1.42,1.2],[1.2,1.36],[.3,1.38]],12))),On(3819112,{metalness:.6,roughness:.3}),S),r.add(S),br&&n.fac&&br.dress.dressTop(n,{cg:a,pg:c,pic:y});let T=new Ge(t.pool,Ni(wa(),f,.42)),v=new Ge(t.blur,Ni(qv(),f,.3));i.add(T),v.position.y=1.32,s.add(v);let b=new Ge(t.shield,new en({transparent:!0,depthWrite:!1,side:Ot,blending:An,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));b.position.y=1,b.visible=!1,i.add(b);let E=16,m=new Ct;m.setAttribute("position",new nn(new Float32Array(E*6),3)),m.setAttribute("color",new nn(new Float32Array(E*6),3));let M=[];for(let C=0;C<E-1;C++)M.push(C*2,C*2+1,C*2+2,C*2+1,C*2+3,C*2+2);m.setIndex(M);let N=new Ge(m,Dn("tr",()=>new vt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ot,blending:An})));return N.frustumCulled=!1,e.add(N),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,plain:S,pic:y,pool:T,blur:v,shield:b,trail:N,lx:0,lz:0,img:n.img,f:d}}function Zv(n){let e=Ki[n];un.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete Ki[n]}function Jv(n){Mh++;let e=n.time;for(let t of n.tops){let i=Ki[t.key];if(i||(i=Ki[t.key]=tl(t)),i.stamp=Mh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-ts)/jt,r=(t.y-ns)/jt,a=Math.hypot(s,r),o=a>pt?0:es(a),l=o+t.h,c=t.vx/jt,f=t.vy/jt;i.root.position.set(s,l,r);let d=Ys(t.spin,0,1),u=t.stop?0:.02+(1-d)*.2+t.wob,p=e*(9-4*d)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=Qo(i.lx,Ys(f*.018,-.3,.3)+Math.sin(p)*u,g),i.lz=Qo(i.lz,Ys(-c*.018,-.3,.3)+Math.cos(p)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*d;let y=t.h-(t.fz||0);i.pool.position.y=.06-y,i.pool.material.opacity=.42*Ys(1-y/5,0,1),i.pool.visible=a<pt+1||!!t.road,i.root.scale.setScalar((t.s||1)*Wv);{let b=t.burst||0,E=(m,M,N,C,B,I)=>{if(!b){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(M*b,Math.max(-1.1,N*b-7*b*b),C*b),m.rotation.set(B*b,0,I*b)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),b?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,h=i.trail.geometry.attributes.color,S=t.trail,T=S.length,v=Er(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let b=0;b<16;b++){let E=Math.min(b,T-1),m=S[Math.max(0,E-1)],M=S[Math.min(T-1,E+1)],N=Math.hypot(M.x-m.x,M.y-m.y)||1,C=E/T,B=(3+17*C*C)/jt,I=-(M.y-m.y)/N*B,P=(M.x-m.x)/N*B,U=(S[E].x-ts)/jt,G=(S[E].y-ns)/jt,J=es(Math.min(pt,Math.hypot(U,G)))+.12+(t.fz||0);x.setXYZ(b*2,U+I,J,G+P),x.setXYZ(b*2+1,U-I,J,G-P);let X=.75*C;h.setXYZ(b*2,v.r*X,v.g*X,v.b*X),h.setXYZ(b*2+1,v.r*X,v.g*X,v.b*X)}x.needsUpdate=h.needsUpdate=!0}}for(let t in Ki)Ki[t].stamp!==Mh&&(Ki[t].root.visible=Ki[t].trail.visible=!1,Mh-Ki[t].stamp>1200&&Zv(t))}var jp=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},Sh=(n,e,t,i,s,r,a=.05)=>{let o=new Pn,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new Un(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function $v(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new V(Math.cos(l)*n,e,Math.sin(l)*n))}return new kn(new Ci(r),a,s,6)}function Kv(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],d=n[Math.min(n.length-1,c+1)],u=Math.hypot(d.x-f.x,d.z-f.z)||1,p=-(d.z-f.z)/u*e,g=(d.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let y=es(Math.hypot(l.x,l.z))+t;i.push(l.x+p,y,l.z+g,l.x-p,y,l.z-g),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new Ct;return o.setAttribute("position",new ot(i,3)),o.setAttribute("uv",new ot(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var nl=(n,e,t,i)=>new Un(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new Pn),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),il=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function Qv(n,e,t,i){let s=(e-n)/2,r=pt/Math.cos(s)+.05,a=(e-n)*.2;return il(nl([[r,n],[r,e],[pt+.85,e],[pt+1.3,e-a],[pt+1.3,n+a],[pt+.85,n]],t,i,.05),(o,l,c)=>{let f=Math.hypot(o,c),d=Math.max(0,l-i)*.2+f,u=d/f;return[o*u,l-Math.max(0,f-pt-.45)*.42*(l>i+t*.5?1:0),c*u]})}function e0(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=c=>new V(Math.cos(c)*a*o,i,Math.sin(c)*a*o);return new kn(new gi(l(e),l(t)),1,r,5)}function jv(n,e,t){let i=e-n,s=pt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,p)=>p-Math.max(0,u-s)*.3-(p<-.1?-.25*Math.max(0,u-s)/t:0),o=il(nl(r,.42,-.36,.05),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]),l=r.slice(2).map(([u,p])=>new V(Math.cos(p)*(u+.03),a(u,.06)+.03,Math.sin(p)*(u+.03))),c=[],f=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],d=il(nl(f,.1,.06,.03),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]);for(let u=0;u+1<l.length;u++)c.push(new kn(new gi(l[u],l[u+1]),1,.06,5));return{body:o,inlay:d,edge:Tt(c)}}function ey(n,e,t){let i=(e-n)*.22;return il(nl([[pt+.22,n],[pt+.22,e],[pt+.62,e],[pt+.9,e-i],[pt+.9,n+i],[pt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-pt-.45+0)*.42,a*l]})}function ty(n,e,t){return il(nl([[pt+1.24,n],[pt+1.24,e],[pt+1.42,e-.02],[pt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function ny(n,e){let t=new Pn;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new Un(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(pt+1.35),-.1,Math.sin(n)*(pt+1.35))}function iy(n){let e=new Pn;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new Un(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var Ws;function sy(n){let e=Ys((n.wallH||24)/24,.45,2.2)*.8;Qi=null,Vs=n.lit||[Nn,$n],n0.forEach(m=>{m.visible=!n.road}),Jo.color.set(Vs[0]),$o.color.set(Vs[1]),jp(Jn),jp(Zo),qs.map&&qs.map.dispose();let t=new Ps(n.floor);t.colorSpace=dn,t.anisotropy=8,qs.map=qs.emissiveMap=t,qs.needsUpdate=!0;let i=n.gates.slice().sort((m,M)=>m.a-M.a),s=[],r=[],a=i.length?i.map((m,M)=>[m.a+m.half,M+1<i.length?i[M+1].a-i[M+1].half:i[0].a-i[0].half+Ss]):[[0,Ss]],o=[],l=[],c=[],f=[],d=[],u=[],p=[],g=[],y=[],x=[],h=[1,1.28,.92,1.12,1.42,.98,1.2],S=m=>Math.sin(m)>.35,T=m=>Math.sin(m)<-.72,v=0;for(let[m,M]of a){let N=Math.max(1,Math.round((M-m)/.3)),C=(M-m)/N,B=.012;for(let I=0;I<N;I++,v++){let P=m+C*I,U=P+C,G=P+C/2,J=e*(S(G)?.86+.14*(v%2):h[v%7]);(v%5===2?r:s).push(Qv(P+B,U-B,J,.12)),(Math.cos(G)<0?o:l).push(e0(pt-.07,P+.04,U-.04,.12+J*.86,J,.05),e0(pt+1.4,P+.09,U-.09,.12+J*.36,J,.05)),g.push(ey(P+.045,U-.045,J)),v%2&&y.push(ty(P+.1,U-.1,J))}Jn.add(new Ge(Sh(pt+.06,pt+1.1,m,M,.4,-.2,0),On(1053727,{})));for(let I=m+.02,P=v;I<M-.1;P++){let U=Math.min([.42,.26,.52,.32,.38][P%5],M-.02-I),G=I+U/2;if(!(n.road&&S(G))&&U>.12){let J=T(G)?1.1:[2.9,1.5,3.6,1.9,2.4][P%5]*Math.min(1,U/.3),X=jv(I,I+U-.03,J);(P%2?c:f).push(X.body),(Math.cos(G)<0?d:u).push(X.edge),x.push(X.inlay),!S(G)&&!T(G)&&P%2&&p.push(ny(G,1.5+e*.7))}I+=U}}let b=n.theme,E=b&&b.k===2?[3418206,13220072,2366536,4010098,9271496,5916569,1183016,6968752]:[4872830,16576010,3819112,5662092,10466002,8886717,2305095,8228790];b&&br.dress.arena(Jn,b,{R:pt,WH:e,road:!!n.road,gates:i,seed:b.s}),an(Tt(s),On(E[0],{metalness:.6,roughness:.36}),Jn),r.length&&an(Tt(r),On(E[1],{roughness:.4}),Jn);for(let[m,M,N]of[[o,Vs[0],2.4],[l,Vs[1],2.4],[d,Vs[0],1.7],[u,Vs[1],1.7]])m.length&&Jn.add(new Ge(Tt(m),yi(M,N)));for(let[m,M]of[[c,E[2]],[f,E[3]],[p,E[4]],[g,E[5]],[y,E[6]],[x,E[7]]])m.length&&an(Tt(m),On(M,{metalness:.55,roughness:.34,flatShading:!0}),Jn);for(let m of i){let M=Er(m.col);for(let I of[-1,1]){let P=m.a+I*(m.half+.035),U=m.goal?2.6:1.9,G=iy(U),J=new We;J.position.set(Math.cos(P)*(pt+.62),0,Math.sin(P)*(pt+.62)),J.rotation.y=-P,an(G,On(2831698,{metalness:.6,flatShading:!0}),J);let X=new Ge(new Cn(.1,U*.62,.16).rotateZ(-.16).translate(-.36+U*.03,U*.5,0),new vt({color:M.clone().multiplyScalar(2.6)}));J.add(X);let ae=X.clone();ae.position.set(.98+U*.06,0,0),J.add(ae),Jn.add(J)}if(m.goal){Qi=new We;let I=3;for(let P=0;P<I;P++){let U=2*m.half/I,G=Sh(pt+.15,pt+.75,m.a-m.half+U*P+.004,m.a-m.half+U*(P+1)-.004,2,0,.05),J=G.attributes.uv,X=G.attributes.position;for(let ae=0;ae<X.count;ae++)J.setXY(ae,(X.getX(ae)+X.getY(ae))*.8,0);an(G,Js(new tn({map:Dn("hzG",()=>{let ae=is(64,4,ie=>{ie.fillStyle="#fcee0a",ie.fillRect(0,0,64,4),ie.fillStyle="#0b0b0f",ie.fillRect(0,0,30,4)});return ae.wrapS=Hi,ae}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),Qi)}Jn.add(Qi)}if((m.door||m.goal)&&(Jn.add(new Ge(Sh(pt-.1,pt+1.3,m.a-m.half,m.a+m.half,.04,-.02,0),On(2765648))),m.door))continue;let N=new Ge(Sh(pt,pt+1.5,m.a-m.half,m.a+m.half,.05,-.7,0),new vt({color:M.clone().multiplyScalar(.9)}));Jn.add(N);let C=new Ge($v(pt-.02,.05,m.a-m.half,m.a+m.half,.08),new vt({color:M.clone().multiplyScalar(2.6)}));Jn.add(C);let B=new Ge(new qt(m.half*pt*2.6,3.2).translate(0,1.2,0),Ni(Dn("beam",()=>is(8,64,I=>{let P=I.createLinearGradient(0,64,0,0);P.addColorStop(0,"rgba(255,255,255,.9)"),P.addColorStop(1,"rgba(255,255,255,0)"),I.fillStyle=P,I.fillRect(0,0,8,64)})),M.clone(),.4));B.position.set(Math.cos(m.a)*(pt+.9),-.5,Math.sin(m.a)*(pt+.9)),B.rotation.y=Math.PI/2-m.a,B.userData.beam=1,Jn.add(B)}n.rails.length&&!Ws&&(Ws=is(64,64,m=>{m.fillStyle="#0f3d47",m.fillRect(0,0,64,64),m.strokeStyle="#00f0ff",m.lineWidth=9,m.beginPath(),m.moveTo(16,8),m.lineTo(44,32),m.lineTo(16,56),m.stroke()}),Ws.wrapS=Hi,Ws.repeat.x=1);for(let m of n.rails){let M=m.filter((C,B)=>B%4===0||B===m.length-1).map(C=>({x:(C.x-ts)/jt,z:(C.y-ns)/jt})),N=Kv(M,.5,.1);Zo.add(new Ge(N,Dn("chev",()=>new tn({map:Ws,emissive:16777215,emissiveMap:Ws,emissiveIntensity:.85,roughness:.4,side:Ot}))));for(let C of[-1,1]){let B=M.map((I,P)=>{let U=M[Math.max(0,P-1)],G=M[Math.min(M.length-1,P+1)],J=Math.hypot(G.x-U.x,G.z-U.z)||1,X=I.x-(G.z-U.z)/J*.5*C,ae=I.z+(G.x-U.x)/J*.5*C;return new V(X,es(Math.hypot(X,ae))+.17,ae)});an(new kn(new Ci(B),B.length*2,.085,6),On(16576010,{roughness:.3}),Zo)}}n.goalOnly&&(Zs.visible=!1),Zs.visible=n.core>0,Zs.scale.set((n.core||.3)*pt,1,(n.core||.3)*pt)}var yf=420,ba,i0=[],s0=[],lE=new V;function ry(n){let e=0,t=ba.geometry.attributes.position,i=ba.geometry.attributes.color;for(let s of n.particles){if(e>=yf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/jt:0,s.z3=.9,s.vz3=t0(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-ts)/jt,o=(s.y-ns)/jt,l=es(Math.min(pt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=Er(s.color),d=s.streak?.055:.03,u=(s.vx||0)/jt,p=(s.vy||0)/jt,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*d-g,l+s.z3-s.vz3*d*.6-g,o-p*d),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}ba.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,i0.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/jt,c=(a.x-ts)/jt,f=(a.y-ns)/jt;s.position.set(c,es(Math.min(pt,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/jt:0),f),s.scale.set(l,1,l),s.material.color.copy(Er(a.col)),s.material.opacity=o*.9}),s0.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-ts)/jt,l=(a.y-ns)/jt;s.position.set(o,es(Math.min(pt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/jt*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function ay(n){Xt=new fh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),Xt.toneMapping=dr,Xt.toneMappingExposure=.98,Xt.shadowMap.enabled=!0,Xt.shadowMap.type=ur,un=new Ai,Gn=new yn(46,1,1,400),Gn.matrixAutoUpdate=!0,vi=new We,un.add(vi),un.fog=new to(2888816,60,170);{let s=new Ai,r=(o,l,c,f,d,u,p,g)=>{let y=new Ge(new Cn(o,l,c),new vt({color:new De(p).multiplyScalar(g)}));y.position.set(f,d,u),s.add(y)};s.background=new De(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,Nn,5),r(1,10,14,14,5,0,$n,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new ma(Xt);un.environment=a.fromScene(s,.03).texture,un.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*pt;s.push([Math.max(f,1e-4),es(f)])}let r=vr(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/pt*.5,.5-a.getZ(c)/pt*.5);r.computeVertexNormals(),qs=new tn({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Ot,emissive:16777215,emissiveIntensity:.42}),Zp(qs,pt/6,pt,1,.8,1);let l=new Ge(r,qs);l.receiveShadow=!0,vi.add(l),vi.add(Xv=new Ge(new bn(yr+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),yi($n,2.2))),vi.add(new Ge(new bn(ji,.026,6,96).rotateX(Math.PI/2).translate(0,-Th+.13,0),yi(Nn,1.5)))}Jn=new We,Zo=new We,vi.add(Jn,Zo);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[pt+.35,-.12,0],[pt+1.2,-.62,.35],[pt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,p)=>{let[g,y,x]=a[u],h=(p%14+u%2*.5)*Ss/14,S=g+x*r[(p+u*5)%14];return[Math.cos(h)*S,y-x*.25*r[(p*3+u)%14],Math.sin(h)*S]};for(let u=0;u<4;u++)for(let p=0;p<14;p++){let g=l(u,p),y=l(u,p+1),x=l(u+1,p),h=l(u+1,p+1);u%2?o.push(...g,...h,...x,...g,...y,...h):o.push(...g,...y,...x,...y,...h,...x)}let c=new Ct;c.setAttribute("position",new ot(o,3)),c.computeVertexNormals(),vi.add(new Ge(c,On(2765398,{side:Ot,metalness:.5,roughness:.4,flatShading:!0})));let f=[],d=(u,p)=>new V(...l(u,p));for(let u=0;u<14;u+=2)f.push(new kn(new gi(d(1,u),d(2,u+1)),1,.04,5));vi.add(new Ge(Tt(f),yi($n,1.5)))}Zs=new Ge(new Pi(.955,1,72).rotateX(-Math.PI/2),yi(16576010,1.6)),Zs.material.transparent=!0,Zs.position.y=-Th+.06,vi.add(Zs);{gf=yi(Nn,1.2),xf=yi($n,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,d]of s)for(let u=0;u<8;u++){let p=(u+.5)*Ss/8,g=Math.abs(p-Math.PI/2)<.8?1:0,y=Math.cos(p)<0?1:0;if(!(g!==r||y!==a)){let x=.1+.05*((u*3+(c|0))%3),h=f+.5*((u*5+(c|0))%3-1),S=(T,v)=>new V(Math.cos(T)*(c+v),h,Math.sin(T)*(c+v));o.push(new kn(new gi(S(p-x,.9),S(p+x*.6,0)),1,d,5),new kn(new gi(S(p+x*.6,0),S(p+x,1.1)),1,d,5))}}let l=new Ge(Tt(o),a?gf:xf);vi.add(l),r&&n0.push(l)}}vn={t:{value:0},k:{value:1},c:{value:new Ee},tint:{value:new De($n)},far:{value:72},hz:{value:0},off:{value:new Ee}},Sr=new Ge(new Sn(190,32,20),new en({side:Fn,fog:!1,depthWrite:!1,uniforms:vn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    float soft(vec2 q, float n){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i + 9.); vec2 o = vec2(h1(i + 1.3), h1(i + 5.1)) * .4 - .2; float d = length(f - o); return step(.8, a) * smoothstep(.15, .02, d) * .055; } // far lights out of focus
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7) + soft(q + 2.1, 7.)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),Sr.renderOrder=-2,un.add(Sr),jo=new Ge(new ds(72,64).rotateX(-Math.PI/2).translate(0,Mr,0),new en({fog:!1,uniforms:vn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c, off; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = (w.xz + off) / vec2(6., 6.); float r = length(w.xz - c); vec2 f = fwidth(p) * (1.2 + 2.6 * smoothstep(18., 60., r)); float fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),un.add(jo);{let r=new Ct,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new nn(a,3)),r.setAttribute("s",new nn(o,1)),Eh=new sa(r,new en({transparent:!0,depthWrite:!1,blending:An,uniforms:{...vn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${Mr.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),Eh.frustumCulled=!1,un.add(Eh)}wh=[0,1].map(s=>{let r=new We,a=is(512,288,()=>{}),o=new Ge(new qt(7.6,4.28),new vt({map:a}));return an(new Cn(8.2,4.9,.5).translate(0,0,-.32),On(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),vi.add(r),a.userData={G0:r},a}),Vn=new Wi(16773856,2.5),Vn.position.set(-7,17,7),Vn.castShadow=!0,Object.assign(Vn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Vn.shadow.bias=-6e-4,Vn.shadow.normalBias=.03,un.add(Vn,Vn.target),Jo=new Yn(Nn,95,30),$o=new Yn($n,95,30),Jo.position.set(-11,6,-3),$o.position.set(11,6,-3),Yp=new ms(11122431,3810656,.9),Sa=new Yn(16769162,0,16),un.add(Jo,$o,Yp,Sa);{let s=new Ct;s.setAttribute("position",new nn(new Float32Array(yf*6),3)),s.setAttribute("color",new nn(new Float32Array(yf*6),3)),ba=new ao(s,new ia({vertexColors:!0,transparent:!0,blending:An,depthWrite:!1})),ba.frustumCulled=!1,un.add(ba)}let e=new Pi(.88,1,56).rotateX(-Math.PI/2);i0=Array.from({length:8},()=>{let s=new Ge(e,Ni(null,16777215));return s.visible=!1,un.add(s),s});let t=is(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Ss,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=t0(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new qt(2,2).rotateX(-Math.PI/2);s0=Array.from({length:24},()=>{let s=new Ge(i,new vt({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,un.add(s),s}),br=qp({bowl:es,gridFloor:Zp,scene:un,U:jt,paint:On,steel:_f,neon:yi,inkMat:Ta,inkOf:el,cvTex:is,add:Ni,glowTex:wa,colOf:Er,once:Dn,cel:Js,CYAN:Nn,PINK:$n}),di=null}function oy(n,e,t){Mi=n,Yo=e;let i=Math.min(t,[1,1.5,2][bs]);Xt.setPixelRatio(i),Xt.setSize(n,e,!1),Gn.aspect=n/e,di&&(di.renderTarget1.dispose(),di.renderTarget2.dispose(),di.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][bs];Vn.shadow.mapSize.x!==s&&(Vn.shadow.mapSize.set(s,s),Vn.shadow.map&&(Vn.shadow.map.dispose(),Vn.shadow.map=null)),di=new ya(Xt,new _n(4,4,{type:En,samples:[0,2,4][bs]})),di.addPass(new _r(un,Gn)),df=new Hs(new Ee(n,e),.3,.35,1.05),di.addPass(df),di.addPass(Mf()),Xs=new va({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new Ee(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),di.addPass(Xs),di.setPixelRatio(i),di.setSize(n,e),df.setSize(n*i/2,e*i/2),Xs.uniforms.asp.value=e/n}var r0=n=>[Math.sin(n*.71)*.5+Math.sin(n*1.37+1.3)*.3+Math.sin(n*2.9+.4)*.09,Math.sin(n*.83+2.1)*.5+Math.sin(n*1.61+.2)*.28+Math.sin(n*3.3)*.08,Math.sin(n*.47+.7)*.6+Math.sin(n*1.1)*.25],Ah=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function a0(){let n=new We,e=[[66,5.5,0,2823284],[58,3.4,1.9,1575500]],t=5,i=()=>(t=t*16807%2147483647)/2147483647;n.userData.rid=e.map(([d,u,p,g],y)=>{let h=[],S=[],T=[];for(let E=0;E<=180;E++){let m=E/180*Ss,M=u*(.35+.65*Math.abs(Math.sin(m*9+p)*.55+Math.sin(m*23+p*3)*.3+Math.sin(m*47+p)*.15));h.push(Math.cos(m)*d,0,Math.sin(m)*d,Math.cos(m)*d,M,Math.sin(m)*d),S.push(0,1),E<180&&T.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2)}let v=new Ct;v.setAttribute("position",new ot(h,3)),v.setAttribute("e",new ot(S,1)),v.setIndex(T);let b=new Ge(v,new en({transparent:!0,depthWrite:!1,side:Ot,uniforms:{c:{value:new De(g)}},vertexShader:"attribute float e; varying float v; void main(){ v = e; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 c; varying float v; void main(){ gl_FragColor = vec4(mix(vec3(.62,.2,.72), c, smoothstep(0., .5, v)) + vec3(.55,.2,.6) * smoothstep(.7, 1., v) * .35, smoothstep(1., ${y?".86":".7"}, v) * ${y?".95":".8"}); }`}));return b.position.y=Mr,b.renderOrder=-1,n.add(b),b});let s=[],r=[];for(let d=0;d<26;d++){let u=d/26*Ss+i()*.2,p=27+i()*25,g=1.4+i()*4.2,y=.6+i()*.9,x=Math.round(Math.cos(u)*p/6)*6+3,h=Math.round(Math.sin(u)*p/6)*6+3;if(Math.hypot(x,h)<24)continue;let S=new $t(y*.55,y,g,6).translate(x,Mr+g/2,h),T=new bn(y*.62,.05+p*.0012,4,6).rotateX(Math.PI/2).translate(x,Mr+g,h);s.push(S),r.push(T)}n.add(new Ge(Tt(s.map(d=>d.toNonIndexed())),new vt({color:1707090})),new Ge(Tt(r),yi(16743128,.95)));let a=16,o=new Ct,l=new Float32Array(a*3),c=new Float32Array(a);for(let d=0;d<a;d++)l[d*3]=i(),l[d*3+1]=i(),l[d*3+2]=i(),c[d]=i();o.setAttribute("position",new nn(l,3)),o.setAttribute("s",new nn(c,1));let f=n.userData.bk=new sa(o,new en({transparent:!0,depthWrite:!1,depthTest:!1,blending:An,uniforms:{t:vn.t,sh:{value:new Ee},px:{value:60}},vertexShader:"attribute float s; uniform float t, px; uniform vec2 sh; varying float o; varying vec3 c; void main(){ vec2 q = fract(position.xy + vec2(.004, .011) * t * (.5 + s) + sh * (.4 + s)) * 2.4 - 1.2; gl_Position = vec4(q, 0., 1.); gl_PointSize = px * (.45 + .9 * s); float e = max(abs(q.x), abs(q.y)); o = (.028 + .04 * position.z) * smoothstep(.15, .8, e) * (.7 + .3 * sin(t * .7 + s * 40.)); c = mix(vec3(.35,.7,1.), vec3(1.,.4,.8), step(.5, position.z)); }",fragmentShader:"varying float o; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * o * (smoothstep(1., .82, d) + .6 * smoothstep(1., .9, d) * smoothstep(.74, .9, d)), 1.); }"}));return f.frustumCulled=!1,f.renderOrder=9,n.add(f),n}function o0(n,e,t,i,s,r){n.position.set(e+i[0]*s*.5,i[1]*s*.16,t),n.userData.rid.forEach((a,o)=>{a.position.x=-i[0]*s*(.5+.5*o)}),n.userData.bk.material.uniforms.sh.value.set(i[0]*.02*s,i[1]*.02*s),n.userData.bk.material.uniforms.px.value=r}var bh=null,mf="";function ly(n){let e=n.map(t=>t.name+t.score+(t.tag||"")+t.img.src.length).join("|");e!==mf&&(mf=e,n.forEach((t,i)=>{if(!t.img.complete||!t.img.naturalWidth){mf="";return}let s=wh[i].image.getContext("2d"),r=i?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(t.img,i?226:10,6,276,276);let a=i?16:496;s.textAlign=i?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(t.tag||(i?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(t.tag||(i?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',t.score!==""&&(s.strokeText(t.score,a,220),s.fillStyle="#fcee0a",s.fillText(t.score,a,220)),wh[i].needsUpdate=!0}))}function cy(n){if(Ea)return;ts=n.CX,ns=n.CY,(n.vw!==Mi||n.vh!==Yo)&&oy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/jt,s=n.zs*jt*i,r=(n.camx-ts)/jt,a=(n.camy-ns)/jt,o=n.yaw||0;Gn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Gn.up.set(0,1,0),Gn.lookAt(r,0,a),Gn.fov=2*Math.atan(Yo/2/s)*180/Math.PI,Gn.near=Math.max(i*.25,i-33),Gn.far=i+260,Gn.updateProjectionMatrix();{let u=Gn.projectionMatrix.elements;u[8]=-(n.cx-Mi/2)/(Mi/2),u[9]=(n.cy-Yo/2)/(Yo/2),Gn.projectionMatrixInverse.copy(Gn.projectionMatrix).invert()}Jv(n),ry(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));gf.color.set(Nn).multiplyScalar(u),xf.color.set($n).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;vi.visible=!c,c||ly(n.board),wh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,g=l?17:12;Sr.position.copy(Gn.position),vn.hz.value=-Math.sin(Math.atan2(Gn.position.y-Mr,72+t*i)),jo.position.set(r,0,a);{bh||(bh=a0(),un.add(bh));let x=Ah?[0,0,0]:r0(n.time),h=l?.6:1;o0(bh,r,a,x,h,Mi*.17*Math.min(n.dpr,[1,1.5,2][bs])),vn.off.value.set(x[0]*.55*h,x[1]*.45*h),Sr.rotation.set(x[1]*.004,x[0]*.007,0)}Vn.position.set(u-7,17,p+7),Vn.target.position.set(u,0,p),Vn.target.updateMatrixWorld();let y=Vn.shadow.camera;y.right!==g&&(y.left=y.bottom=-g,y.right=y.top=g,y.updateProjectionMatrix()),vn.c.value.set(r,a),vn.t.value=n.time%1e3,vn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),vn.tint.value.set(Vs[1]),Eh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][bs]),Jo.position.set(-11,6,p-3),$o.position.set(11,6,p-3)}if(br.frame(n),Qi&&n.gate){let u=n.gate;Qi.userData.y=Qo(Qi.userData.y||0,u.open?-2.3:0,.18),Qi.position.y=Qi.userData.y,Qi.children.forEach((p,g)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(g*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}un.fog.near=i+8,un.fog.far=i+120,Ws&&(Ws.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of Jn.children)u.userData.beam&&(u.material.opacity=.28+.25*f);Zs.material.color.copy(Er(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(Sa.position.set((n.hit.x-ts)/jt,2.6,(n.hit.y-ns)/jt),Sa.intensity=Math.max(Sa.intensity,75*n.hit.k)):Sa.intensity*=Math.exp(-14*n.dt);let d=Xs.uniforms.dim;d.value=Qo(d.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&Xs.uniforms.foc.value.set(n.focus.x,1-n.focus.y),Xs.uniforms.inv.value=n.inv?1:0,Xs.uniforms.sh.value=n.rgb*.012,Xs.enabled=n.inv||n.rgb>0||d.value>.01,di.render(n.dt)}function Mf(){let n=new gh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function l0(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w",n.plain.visible=e==="c";let t=e==="a"?1.7:1.08;n.root.scale.setScalar(t)}var pn=null;function hy(n,e){if(Ea||!n.length)return!1;let t=n.length;if(!pn){let s=new Ai;s.environment=un.environment,s.environmentIntensity=.7;let r=new Wi(16773856,2.4),a=new Yn(Nn,30,20),o=new Yn($n,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new ms(12635391,4862064,1));let l=new yn(24,1,1,60);pn={sc:s,cam:l,m:new Map,w:0,h:0}}(Mi!==-3||pn.w!==t*e||pn.h!==e)&&(Mi=-3,pn.w=t*e,pn.h=e,Xt.setPixelRatio(1),Xt.setSize(pn.w,pn.h,!1));for(let s of pn.m.values())s.root.visible=!1;Xt.setRenderTarget(null),Xt.setClearColor(0,0),Xt.setScissorTest(!1),Xt.setViewport(0,0,pn.w,pn.h),Xt.clear(),Xt.setScissorTest(!0);let i=Xt.autoClear;return Xt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=pn.m.get(a);if(!o){if(pn.m.size>9){let[l,c]=pn.m.entries().next().value;pn.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),pn.m.delete(l)}o=tl(s.top,pn.sc),pn.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,l0(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,pn.cam.position.set(0,10.6,9.4),pn.cam.lookAt(0,.85,0),Xt.setViewport(r*e,0,e,e),Xt.setScissor(r*e,0,e,e),Xt.clearDepth(),Xt.render(pn.sc,pn.cam),o.root.visible=!1}),Xt.autoClear=i,Xt.setScissorTest(!1),Xt.setClearColor(0,1),Xt.setViewport(0,0,pn.w,pn.h),!0}function c0(n){let e=vr([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);an(e,On(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,Nn],[2.9,-.27,$n],[3.18,-.66,Nn]])n.add(new Ge(new bn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),yi(s,2.2)))}var zt=null;function uy(n){if(Ea)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!zt){let d=new Ai;d.environment=un.environment,d.environmentIntensity=.6,d.background=new De(263694),zt={sc:d,cam:new yn(30,1,.5,60),key:"",w:0,h:0};let u=new Wi(16773856,2.1),p=new Yn(Nn,38,20),g=new Yn($n,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),d.add(u,p,g,new ms(11122431,3810656,.8)),c0(d);let y=new Ge(new qt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),Ni(wa(),4865279,.5));d.add(y)}let s=n.top,r=s.key+(n.mode||"");if(zt.key!==r){zt.t&&(zt.sc.remove(zt.t.root,zt.t.trail),zt.t.f.dispose(),zt.t.trail.geometry.dispose());let d=zt.t=tl(s,zt.sc);zt.key=r,d.pool.visible=d.blur.visible=d.trail.visible=d.shield.visible=!1,l0(d,n.mode)}let a=zt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),zt.w!==t||zt.h!==i||zt.pr!==e||Mi!==-1){zt.w=t,zt.h=i,zt.pr=e,Mi=-1,Xt.setPixelRatio(e),Xt.setSize(t,i,!1),zt.comp&&(zt.comp.renderTarget1.dispose(),zt.comp.renderTarget2.dispose(),zt.comp.passes.forEach(u=>u.dispose&&u.dispose())),zt.comp=new ya(Xt,new _n(4,4,{type:En,samples:4})),zt.comp.addPass(new _r(zt.sc,zt.cam));let d=new Hs(new Ee(t,i),.3,.35,1.05);zt.comp.addPass(d),zt.comp.addPass(Mf()),zt.comp.setPixelRatio(e),zt.comp.setSize(t,i),d.setSize(t*e/2,i*e/2),zt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=Ys(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=.55;return zt.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),zt.cam.lookAt(0,f,0),zt.cam.updateProjectionMatrix(),zt.comp.render(.016),!0}function fy(){let n=new We,e=4.5,t=3.1,i=(S,T,v)=>{let b=new Pn;return[[-S+v,-T],[S-v,-T],[S,-T+v],[S,T-v],[S-v,T],[-S+v,T],[-S,T-v],[-S,-T+v]].forEach(([E,m],M)=>b[M?"lineTo":"moveTo"](E,m)),b.closePath(),b},s=(S,T,v,b,E,m)=>new Un(i(S/2-m,T/2-m,v),{depth:b-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,E+m,0),r=(S,T,v,b,E,m)=>new Cn(S,T,v).translate(b,E,m),a=On(8884902,{metalness:.35,roughness:.5}),o=On(2304828,{metalness:.7,roughness:.4}),l=On(9675965,{metalness:.75,roughness:.3}),c=Dn("hzC",()=>{let S=is(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let v=-1;v<3;v++)T.beginPath(),T.moveTo(v*32,64),T.lineTo(v*32+16,64),T.lineTo(v*32+80,0),T.lineTo(v*32+64,0),T.fill()});return S.wrapS=S.wrapT=Hi,Js(new tn({map:S,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:S,emissiveIntensity:.12}))}),f=new vt({color:Nn}),d=1.95;an(s(e,t,.42,d,0,.09),a,n),n.add(new Ge(s(e+.02,t+.02,.42,.13,d-.03,.02),f));for(let S of[-1,1])an(r(.62,1.35,.1,S*1.62,.95,t/2),c,n),an(r(.1,1.3,1.5,S*e/2,.95,0),o,n),an(new bn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(S*(e/2+.1),1.15,0),l,n);an(r(2.2,.5,.1,0,.42,t/2),o,n),an(new $t(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new Ge(new qt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,d+.11,0),f);n.add(u);let p=new We;p.position.set(0,d+.1,-t/2+.1),n.add(p);let g=new We;g.position.z=t/2-.1,p.add(g),an(s(e,t,.42,.86,0,.2),a,g),an(r(e-.9,.1,t-1,0,.87,0),o,g);for(let S of[-1,1])an(r(.5,.1,t-1.1,S*1.72,.94,0),c,g);g.add(new Ge(Tt([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let y=[-.95,0,.95].map(S=>{an(r(.4,.42,.2,S,d-.35,t/2+.05),l,n);let T=new We;T.position.set(S,d-.25,t/2+.2),an(r(.32,.92,.14,0,.4,0),l,T),an(new $t(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),an(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let v=new Ge(new qt(1.7,1.7),Ni(wa(),Nn,0));return v.position.set(S,d+.05,t/2+.36),n.add(v),{g:T,f:v,k:0}}),x=new Ge(new $t(4.6,1.5,9,24,1,!0).translate(0,d+4.5,0),Ni(Dn("beam",()=>is(8,64,S=>{let T=S.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),S.fillStyle=T,S.fillRect(0,0,8,64)})),Nn,0));n.add(x);let h=new Yn(Nn,0,14);return h.position.set(0,d+1.2,.3),n.add(h),{C:n,lid:p,cl:y,seam:f,beam:x,lp:h,col:new De(Nn),a:0}}var Te=null;function dy(n){if(Ea)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][bs]);if(!Te){let u=new Ai;u.environment=un.environment,u.environmentIntensity=.6,Te={sc:u,cam:new yn(30,1,1,400),key:"",w:0,h:0},Te.sky=new Ge(Sr.geometry,Sr.material),Te.sky.renderOrder=-2,Te.gr=new Ge(jo.geometry,jo.material),u.add(Te.sky,Te.gr);let p=new Wi(16773856,2.2),g=new Yn(Nn,45,22),y=new Yn($n,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,g.position.set(-5,2.6,1),y.position.set(5,2.6,1),Te.la=g,Te.lb=y,u.add(p,g,y,new ms(11122431,3810656,.8)),Te.pod=new We,u.add(Te.pod),c0(Te.pod),Te.cr=fy(),Te.pod.add(Te.cr.C),Te.ring=new Ge(new bn(1,.03,6,72).rotateX(Math.PI/2),Ni(null,16777215,0)),Te.ring.position.y=.06,u.add(Te.ring);let x=new qt(5.7,5.7,24,1),h=x.attributes.position;for(let v=0;v<h.count;v++)h.setZ(v,h.getX(v)**2*.075);Te.hm=new en({transparent:!0,depthWrite:!1,side:Ot,uniforms:{map:{value:null},t:vn.t,red:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red; varying vec2 u;
      void main(){ vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),Te.holo=new Ge(x,Te.hm),Te.holo.position.set(0,3.95,-1.9),u.add(Te.holo);let S=Te.gw=new Ge(new qt(11,11),Ni(wa(),8011007,.5));S.position.set(0,3.9,-2.6),S.renderOrder=-1,u.add(S);let T=new Ct;T.setAttribute("position",new ot([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new ot([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),Te.beam=new Ge(T,new vt({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Ot,blending:An})),u.add(Te.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(Te.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&Te.dk!==p){for(let g of Te.d||[])Te.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();Te.d=[u.a,u.b].map(g=>{let y=tl(g,Te.sc);return y.trail.visible=y.shield.visible=!1,y}),Te.dk=p}Te.d&&Te.d.forEach((g,y)=>{if(g.root.visible=!!u,!u)return;let x=y?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let h=u.t%1.6/1.6,S=E=>1-(1-E)**3,T=h<.55?(1-S(h/.55))*3.1:h<.7?0:S((h-.7)/.3)*1.5,v=y?1:-1,b=h>.53&&h<.8?1-(h-.53)/.27:0;g.root.position.set(v*(2.05+T),.12+(b?Math.sin((1-b)*Math.PI)*.35:0),y?-.25:.25),g.root.rotation.y=-v*u.t*14,g.tilt.rotation.z=-v*.1-v*b*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,y&&(Te.hitK=b)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(Te.cr.C.visible=!!r,s&&Te.key!==s.key){Te.t&&(Te.sc.remove(Te.t.root,Te.t.trail),Te.t.f.dispose(),Te.t.trail.geometry.dispose());let u=Te.t=tl(s,Te.sc);Te.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=Te.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),n.face&&Te.src!==n.face&&n.face.complete&&n.face.naturalWidth){Te.src=n.face,Te.hm.uniforms.map.value&&Te.hm.uniforms.map.value.dispose();let u=new Mn(n.face);u.colorSpace=dn,u.anisotropy=4,u.needsUpdate=!0,Te.hm.uniforms.map.value=u}Te.holo.visible=Te.gw.visible=Te.beam.visible=!!n.face&&!!Te.src;{let u=n.red?1:0;Te.hm.uniforms.red.value=u,Te.la.color.set(u?16722517:Nn),Te.lb.color.set(u?16722517:$n),Te.la.intensity=Te.lb.intensity=r?16:45}if(Te.w!==e||Te.h!==t||Te.pr!==i||Mi!==-2){if(Te.w=e,Te.h=t,Te.pr=i,Mi=-2,Xt.setPixelRatio(i),Xt.setSize(e,t,!1),Te.comp&&(Te.comp.renderTarget1.dispose(),Te.comp.renderTarget2.dispose(),Te.comp.passes.forEach(p=>p.dispose&&p.dispose())),Te.comp=new ya(Xt,new _n(4,4,{type:En,samples:[0,2,4][bs]})),Te.comp.addPass(new _r(Te.sc,Te.cam)),!Te.lg){let p=new Ai,g=Vp({cel:Js,inkOf:el,inkMat:Ta,neon:yi,glowTex:wa,add:Ni}),y=new Wi(16774884,2.3),x=new Yn(10479871,900,90),h=new Yn(16735432,500,90);p.environment=un.environment,p.environmentIntensity=.55,y.position.set(-14,26,40),x.position.set(-30,8,16),h.position.set(30,-12,14),p.add(g.root,y,x,h,new ms(16777215,6961792,.9)),Te.lg={sc:p,L:g,a:x,cam:new yn(26,1,1,400)}}Te.lp=new _r(Te.lg.sc,Te.lg.cam),Te.lp.clear=!1,Te.lp.clearDepth=!0,Te.comp.addPass(Te.lp);let u=new Hs(new Ee(e,t),.3,.35,1.05);Te.comp.addPass(u),Te.comp.addPass(Mf()),Te.comp.setPixelRatio(i),Te.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),Te.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),d=Te.cam;H1=Ah?[0,0,0]:r0(n.time),d.position.set(n.px*2.6+H1[0]*.55,c+l*.22+n.py*1.4+H1[1]*.34,l*.975+H1[2]*.25),d.up.set(H1[2]*.006,1,0),d.lookAt(H1[1]*.03,c+H1[0]*.03,0),d.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,d.updateProjectionMatrix();{let u=d.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}if(Te.sky.position.copy(d.position),Te.gr.position.set(0,0,0),Te.sky.rotation.set(0,0,0),vn.off.value.set(0,0),Te.deep||(Te.deep=a0(),Te.sc.add(Te.deep)),o0(Te.deep,0,0,H1,.7,e*.17*i),vn.c.value.set(0,0),vn.t.value=n.time%1e3,vn.k.value=1+.8*(1-n.in),vn.tint.value.set(n.red?16722517:$n),vn.hz.value=-Math.sin(Math.atan2(d.position.y-Mr,72+l)),Te.pod.position.y=0,Te.ring.material.opacity=0,Te.ring.position.y=.06,n.duel&&Te.hitK>0&&(Te.ring.position.y=1.2,Te.ring.scale.setScalar(.4+(1-Te.hitK)*6),Te.ring.material.color.set(16774048),Te.ring.material.opacity=Te.hitK,vn.k.value+=Te.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:Ys(n.drop/.42,0,1),g=(1-p*p)*9,y=n.drop==null?1:Ys((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,y>0&&y<1&&(Te.ring.scale.setScalar(1.5+y*5),Te.ring.material.color.set(n.red?16722517:16761072),Te.ring.material.opacity=(1-y)*.9)}if(r){let u=Te.cr,p=1-Math.exp(-14*n.dt),g=Er("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,h)=>{let S=h<r.open?1:0;x.k=S?x.k+(S-x.k)*p:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+h))*(1-u.a)});let y=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+y),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),Te.pod.position.y=-r.sink,Te.pod.visible=r.sink<13,vn.tint.value.copy(u.col),vn.k.value=1+u.a*.7+r.open*.08}else Te.pod.visible=!0;Te.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),Te.beam.material.opacity=.5+.1*Math.sin(n.time*7);{let u=n.logo;if(Te.lp.enabled=!!u,u){let{L:p,cam:g,a:y}=Te.lg,x=96,h=Math.min(u.w/46,u.h/31);p.step(u.t,Ah,n.px,n.py),y.position.x=Math.sin(n.time*.9)*34,g.position.set(0,5,x),g.lookAt(0,0,0),g.aspect=e/t,g.fov=2*Math.atan(t/2/(h*x))*180/Math.PI,g.updateProjectionMatrix();let S=g.projectionMatrix.elements;S[8]=-(u.x+u.w/2-e/2)/(e/2),S[9]=(u.y+u.h/2-t/2)/(t/2),g.projectionMatrixInverse.copy(g.projectionMatrix).invert()}}return Te.comp.render(.016),!0}window.SPIN3D={init(n,e){try{ay(n)}catch(t){return console.warn("3D off:",t.message),Ea=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ea=!0,e()}),!0},arena(n){ts=n.CX,ns=n.CY,sy(n)},view:uy,stage:dy,minis:hy,calm(n){Ah=n},track(n){br.set(n)},frame:cy,quality(n){n!==bs&&(bs=n,Mi=0)},warm(n){for(let e of n)Ko("ring",e.w),Ko("crown",e.c)},part:Ko,dbg:()=>({trk:br,THREE:{Scene:Ai,PerspectiveCamera:yn,DirectionalLight:Wi},scene:un,cam:Gn,renderer:Xt,tops:Ki,bowl:es,U:jt})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
