(()=>{var Rd=0,wu=1,Cd=2;var vr=1,Id=2,xa=3,Vs=0,Pn=1,Ht=2,Ss=0,_a=1,wn=2,Au=3,Ru=4,Pd=5;var yr=100,Ld=101,Dd=102,Nd=103,Ud=104,Fd=200,Bd=201,Od=202,Hd=203,Cu=204,Iu=205,zd=206,kd=207,Gd=208,Vd=209,Wd=210,Xd=211,qd=212,Yd=213,Zd=214,Kl=0,Ql=1,jl=2,jr=3,ec=4,tc=5,nc=6,ic=7,Pu=0,Jd=1,$d=2,Qi=0,Ro=1,Co=2,Io=3,Po=4,Lo=5,Do=6,Mr=7;var Lu=300,bs=301,Ws=302,No=303,Uo=304,qi=1e3,Wi=1001,sc=1002,Sn=1003,Pc=1004;var Du=1005;var kn=1006,Kd=1007;var Sr=1008;var ri=1009,Nu=1010,Uu=1011,va=1012,Lc=1013,Bi=1014,ii=1015,Cn=1016,Dc=1017,Nc=1018,br=1020,Fu=35902,Bu=35899,Ou=1021,Hu=1022,Oi=1023,Yi=1026,ji=1027,Uc=1028,Fc=1029,Xs=1030,Bc=1031;var Oc=1033,Fo=33776,Bo=33777,Oo=33778,Ho=33779,Hc=35840,zc=35841,kc=35842,Gc=35843,Vc=36196,Wc=37492,Xc=37496,qc=37488,Yc=37489,zo=37490,Zc=37491,Jc=37808,$c=37809,Kc=37810,Qc=37811,jc=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,ah=37819,oh=37820,lh=37821,ch=36492,hh=36494,uh=36495,fh=36283,dh=36284,ko=36285,ph=36286;var ja=2300,rc=2301,Jl=2302,pu=2303,mu=2400,gu=2401,xu=2402;var Qd=3200;var mh=0,jd=1,Es="",mn="srgb",eo="srgb-linear",to="linear",Jt="srgb";var $l=7680;var ep=519,tp=512,np=513,ip=514,zu=515,sp=516,rp=517,ku=518,Gu=519,Vu=35044,gh=35048;var Wu="300 es",_i=2e3,ea=2001;function I0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var P0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(P0.Float16Array=Float16Array);function L0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){let n=no("canvas");return n.style.display="block",n}var Of={},ta=null;function io(...n){let e="THREE."+n.shift();ta?ta("log",e,...n):console.log(e,...n)}function op(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function mt(...n){n=op(n);let e="THREE."+n.shift();if(ta)ta("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=op(n);let e="THREE."+n.shift();if(ta)ta("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xi(...n){let e=n.join(" ");e in Of||(Of[e]=!0,mt(...n))}function lp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var cp={[Kl]:Kl,[jl]:nc,[ec]:ec,[jr]:tc,[Ql]:Ql,[nc]:jl,[ic]:ic,[tc]:jr},Zi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hf=1234567,Ja=Math.PI/180,na=180/Math.PI;function Ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function It(n,e,t){return Math.max(e,Math.min(t,n))}function Xu(n,e){return(n%e+e)%e}function D0(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function N0(n,e,t){return n!==e?(t-n)/(e-n):0}function $a(n,e,t){return(1-t)*n+t*e}function U0(n,e,t,i){return $a(n,e,1-Math.exp(-t*i))}function F0(n,e=1){return e-Math.abs(Xu(n,e*2)-e)}function B0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function O0(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function H0(n,e){return n+Math.floor(Math.random()*(e-n+1))}function z0(n,e){return n+Math.random()*(e-n)}function k0(n){return n*(.5-Math.random())}function G0(n){n!==void 0&&(Hf=n);let e=Hf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function V0(n){return n*Ja}function W0(n){return n*na}function X0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function q0(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Go(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Y0(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),f=a((e+i)/2),d=r((e-i)/2),u=a((e-i)/2),p=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*f,l*d,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*d,o*c);break;case"ZXZ":n.set(l*d,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*p,o*c);break;case"YXY":n.set(l*p,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*p,o*f,o*c);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Yu(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=xh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Hi={DEG2RAD:Ja,RAD2DEG:na,generateUUID:Ts,clamp:It,euclideanModulo:Xu,mapLinear:D0,inverseLerp:N0,lerp:$a,damp:U0,pingpong:F0,smoothstep:B0,smootherstep:O0,randInt:H0,randFloat:z0,randFloatSpread:k0,seededRandom:G0,degToRad:V0,radToDeg:W0,isPowerOfTwo:X0,ceilPowerOfTwo:q0,floorPowerOfTwo:Go,setQuaternionFromProperEuler:Y0,normalize:Yu,denormalize:qu},Se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==p||f!==g){let x=l*u+c*p+f*g+d*_;x<0&&(u=-u,p=-p,g=-g,_=-_,x=-x);let h=1-o;if(x<.9995){let M=Math.acos(x),T=Math.sin(M);h=Math.sin(h*M)/T,o=Math.sin(o*M)/T,l=l*h+u*o,c=c*h+p*o,f=f*h+g*o,d=d*h+_*o}else{l=l*h+u*o,c=c*h+p*o,f=f*h+g*o,d=d*h+_*o;let M=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=M,c*=M,f*=M,d*=M}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+f*d+l*p-c*u,e[t+1]=l*g+f*u+c*d-o*p,e[t+2]=c*g+f*p+o*u-l*d,e[t+3]=f*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],f=t[6],d=t[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,t=Math.sin(t*c)/f,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return kh.copy(this).projectOnVector(e),this.sub(kh)}reflect(e){return this.sub(kh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(It(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kh=new W,zf=new Hn,Et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],_=s[0],x=s[3],h=s[6],M=s[1],T=s[4],y=s[7],b=s[2],E=s[5],m=s[8];return r[0]=a*_+o*M+l*b,r[3]=a*x+o*T+l*E,r[6]=a*h+o*y+l*m,r[1]=c*_+f*M+d*b,r[4]=c*x+f*T+d*E,r[7]=c*h+f*y+d*m,r[2]=u*_+p*M+g*b,r[5]=u*x+p*T+g*E,r[8]=u*h+p*y+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,g=t*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=d*_,e[1]=(s*c-f*i)*_,e[2]=(o*i-s*a)*_,e[3]=u*_,e[4]=(f*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gh.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gh.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gh=new Et,kf=new Et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gf=new Et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z0(){let n={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Jt&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Jt&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Es?to:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[eo]:{primaries:e,whitePoint:i,transfer:to,toXYZ:kf,fromXYZ:Gf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:e,whitePoint:i,transfer:Jt,toXYZ:kf,fromXYZ:Gf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),n}var Ot=Z0();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Nr,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Nr===void 0&&(Nr=no("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Nr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xs(t[i]/255)*255):t[i]=xs(t[i]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},J0=0,ia=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vh(s[a].image)):r.push(Vh(s[a]))}else r=Vh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}var $0=0,Wh=new W,An=class n extends Zi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Wi,s=Wi,r=kn,a=Sr,o=Oi,l=ri,c=n.DEFAULT_ANISOTROPY,f=Es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Ts(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wh).x}get height(){return this.source.getSize(Wh).y}get depth(){return this.source.getSize(Wh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Wi:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Wi:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Lu;An.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=It(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],_=l[2],x=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+x)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,y=(p+1)/2,b=(h+1)/2,E=(f+u)/4,m=(d+_)/4,S=(g+x)/4;return T>y&&T>b?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=E/i,r=m/i):y>b?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=E/s,r=S/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=m/r,s=S/r),this.set(i,s,r,t),this}let M=Math.sqrt((x-g)*(x-g)+(d-_)*(d-_)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(x-g)/M,this.y=(d-_)/M,this.z=(u-f)/M,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(It(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Zi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ia(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends oc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},so=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends An{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Nt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,f,d,u,p,g,_,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,f,d,u,p,g,_,x)}set(e,t,i,s,r,a,o,l,c,f,d,u,p,g,_,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=g,h[11]=_,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,_=o*d;t[0]=l*f,t[4]=-l*d,t[8]=c,t[1]=p+g*c,t[5]=u-_*c,t[9]=-o*l,t[2]=_-u*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=c*f,_=c*d;t[0]=u+_*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*d,t[5]=a*f,t[9]=-o,t[2]=p*o-g,t[6]=_+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=c*f,_=c*d;t[0]=u-_*o,t[4]=-a*d,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*f,t[9]=_-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,_=o*d;t[0]=l*f,t[4]=g*c-p,t[8]=u*c+_,t[1]=l*d,t[5]=_*c+u,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*f,t[4]=_-u*d,t[8]=g*d+p,t[1]=d,t[5]=a*f,t[9]=-o*f,t[2]=-c*f,t[6]=p*d+g,t[10]=u-_*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,_=o*c;t[0]=l*f,t[4]=-d,t[8]=c*f,t[1]=u*d+_,t[5]=a*f,t[9]=p*d-g,t[2]=g*d-p,t[6]=o*f,t[10]=_*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K0,e,Q0)}lookAt(e,t,i){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Ns.crossVectors(i,ci),Ns.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Ns.crossVectors(i,ci)),Ns.normalize(),pl.crossVectors(ci,Ns),s[0]=Ns.x,s[4]=pl.x,s[8]=ci.x,s[1]=Ns.y,s[5]=pl.y,s[9]=ci.y,s[2]=Ns.z,s[6]=pl.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],_=i[6],x=i[10],h=i[14],M=i[3],T=i[7],y=i[11],b=i[15],E=s[0],m=s[4],S=s[8],L=s[12],C=s[1],U=s[5],D=s[9],I=s[13],O=s[2],G=s[6],P=s[10],F=s[14],K=s[3],X=s[7],Q=s[11],oe=s[15];return r[0]=a*E+o*C+l*O+c*K,r[4]=a*m+o*U+l*G+c*X,r[8]=a*S+o*D+l*P+c*Q,r[12]=a*L+o*I+l*F+c*oe,r[1]=f*E+d*C+u*O+p*K,r[5]=f*m+d*U+u*G+p*X,r[9]=f*S+d*D+u*P+p*Q,r[13]=f*L+d*I+u*F+p*oe,r[2]=g*E+_*C+x*O+h*K,r[6]=g*m+_*U+x*G+h*X,r[10]=g*S+_*D+x*P+h*Q,r[14]=g*L+_*I+x*F+h*oe,r[3]=M*E+T*C+y*O+b*K,r[7]=M*m+T*U+y*G+b*X,r[11]=M*S+T*D+y*P+b*Q,r[15]=M*L+T*I+y*F+b*oe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],_=e[7],x=e[11],h=e[15],M=l*p-c*u,T=o*p-c*d,y=o*u-l*d,b=a*p-c*f,E=a*u-l*f,m=a*d-o*f;return t*(_*M-x*T+h*y)-i*(g*M-x*b+h*E)+s*(g*T-_*b+h*m)-r*(g*y-_*E+x*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],f=e[10];return t*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],_=e[13],x=e[14],h=e[15],M=t*o-i*a,T=t*l-s*a,y=t*c-r*a,b=i*l-s*o,E=i*c-r*o,m=s*c-r*l,S=f*_-d*g,L=f*x-u*g,C=f*h-p*g,U=d*x-u*_,D=d*h-p*_,I=u*h-p*x,O=M*I-T*D+y*U+b*C-E*L+m*S;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/O;return e[0]=(o*I-l*D+c*U)*G,e[1]=(s*D-i*I-r*U)*G,e[2]=(_*m-x*E+h*b)*G,e[3]=(u*E-d*m-p*b)*G,e[4]=(l*C-a*I-c*L)*G,e[5]=(t*I-s*C+r*L)*G,e[6]=(x*y-g*m-h*T)*G,e[7]=(f*m-u*y+p*T)*G,e[8]=(a*D-o*C+c*S)*G,e[9]=(i*C-t*D-r*S)*G,e[10]=(g*E-_*y+h*M)*G,e[11]=(d*y-f*E-p*M)*G,e[12]=(o*L-a*U-l*S)*G,e[13]=(t*U-i*L+s*S)*G,e[14]=(_*T-g*b-x*M)*G,e[15]=(f*b-d*T+u*M)*G,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,g=r*d,_=a*f,x=a*d,h=o*d,M=l*c,T=l*f,y=l*d,b=i.x,E=i.y,m=i.z;return s[0]=(1-(_+h))*b,s[1]=(p+y)*b,s[2]=(g-T)*b,s[3]=0,s[4]=(p-y)*E,s[5]=(1-(u+h))*E,s[6]=(x+M)*E,s[7]=0,s[8]=(g+T)*m,s[9]=(x-M)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),l=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ri.copy(this);let c=1/a,f=1/o,d=1/l;return Ri.elements[0]*=c,Ri.elements[1]*=c,Ri.elements[2]*=c,Ri.elements[4]*=f,Ri.elements[5]*=f,Ri.elements[6]*=f,Ri.elements[8]*=d,Ri.elements[9]*=d,Ri.elements[10]*=d,t.setFromRotationMatrix(Ri),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=_i,l=!1){let c=this.elements,f=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),p=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===_i)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ea)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=_i,l=!1){let c=this.elements,f=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),p=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===_i)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ea)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ur=new W,Ri=new Nt,K0=new W(0,0,0),Q0=new W(1,1,1),Ns=new W,pl=new W,ci=new W,Vf=new Nt,Wf=new Hn,Di=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Vf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var ro=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j0=0,Xf=new W,Fr=new Hn,fs=new Nt,ml=new W,Oa=new W,em=new W,tm=new Hn,qf=new W(1,0,0),Yf=new W(0,1,0),Zf=new W(0,0,1),Jf={type:"added"},nm={type:"removed"},Br={type:"childadded",child:null},Xh={type:"childremoved",child:null},qh=!0,Yh=!0,Gn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new W,t=new Di,i=new Hn,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Et}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=qh,this.matrixWorldAutoUpdate=Yh,this.matrixWorldNeedsUpdate=!1,this.layers=new ro,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Zf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Zf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ml.copy(e):ml.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Oa,ml,this.up):fs.lookAt(ml,Oa,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(fs),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jf),Br.child=e,this.dispatchEvent(Br),Br.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nm),Xh.child=e,this.dispatchEvent(Xh),Xh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jf),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,em),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,tm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),qh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Yh=e}};Gn.DEFAULT_UP=new W(0,1,0);var Ve=class extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},im={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let x=t.getJointPose(_,i),h=this._getHandJoint(c,_);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(im)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ve;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},hp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ci={h:0,s:0,l:0},rr={h:0,s:0,l:0};function Zh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ot.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Ot.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ot.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Ot.workingColorSpace){if(e=Xu(e,1),t=It(t,0,1),i=It(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Zh(a,r,e+1/3),this.g=Zh(a,r,e),this.b=Zh(a,r,e-1/3)}return Ot.colorSpaceToWorking(this,s),this}setStyle(e,t=mn){function i(r){r!==void 0&&parseFloat(r)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mn){let i=hp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xs(e.r),this.g=xs(e.g),this.b=xs(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mn){return Ot.workingToColorSpace(Yn.copy(this),e),Math.round(It(Yn.r*255,0,255))*65536+Math.round(It(Yn.g*255,0,255))*256+Math.round(It(Yn.b*255,0,255))}getHexString(e=mn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ot.workingColorSpace){Ot.workingToColorSpace(Yn.copy(this),t);let i=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=Ot.workingColorSpace){return Ot.workingToColorSpace(Yn.copy(this),t),e.r=Yn.r,e.g=Yn.g,e.b=Yn.b,e}getStyle(e=mn){Ot.workingToColorSpace(Yn.copy(this),e);let t=Yn.r,i=Yn.g,s=Yn.b;return e!==mn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ci),this.setHSL(Ci.h+e,Ci.s+t,Ci.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ci),e.getHSL(rr),Ci.s===0&&(Ci.h=rr.h),rr.s===0&&(rr.h=Ci.h);let i=$a(Ci.h,rr.h,t),s=$a(Ci.s,rr.s,t),r=$a(Ci.l,rr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new De;De.NAMES=hp;var ao=class n{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ui=class extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ii=new W,ds=new W,Jh=new W,ps=new W,Or=new W,Hr=new W,$f=new W,$h=new W,Kh=new W,Qh=new W,jh=new rn,eu=new rn,tu=new rn,ra=class n{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Ii.subVectors(e,t),s.cross(Ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Ii.subVectors(s,t),ds.subVectors(i,t),Jh.subVectors(e,t);let a=Ii.dot(Ii),o=Ii.dot(ds),l=Ii.dot(Jh),c=ds.dot(ds),f=ds.dot(Jh),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return jh.setScalar(0),eu.setScalar(0),tu.setScalar(0),jh.fromBufferAttribute(e,t),eu.fromBufferAttribute(e,i),tu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(jh,r.x),a.addScaledVector(eu,r.y),a.addScaledVector(tu,r.z),a}static isFrontFacing(e,t,i,s){return Ii.subVectors(i,t),ds.subVectors(e,t),Ii.cross(ds).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),ds.subVectors(this.a,this.b),Ii.cross(ds).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Or.subVectors(s,i),Hr.subVectors(r,i),$h.subVectors(e,i);let l=Or.dot($h),c=Hr.dot($h);if(l<=0&&c<=0)return t.copy(i);Kh.subVectors(e,s);let f=Or.dot(Kh),d=Hr.dot(Kh);if(f>=0&&d<=f)return t.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),t.copy(i).addScaledVector(Or,a);Qh.subVectors(e,r);let p=Or.dot(Qh),g=Hr.dot(Qh);if(g>=0&&p<=g)return t.copy(r);let _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Hr,o);let x=f*g-p*d;if(x<=0&&d-f>=0&&p-g>=0)return $f.subVectors(r,s),o=(d-f)/(d-f+(p-g)),t.copy(s).addScaledVector($f,o);let h=1/(x+_+u);return a=_*h,o=u*h,t.copy(i).addScaledVector(Or,a).addScaledVector(Hr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ji=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pi):Pi.fromBufferAttribute(r,a),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),gl.copy(i.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ha),xl.subVectors(this.max,Ha),zr.subVectors(e.a,Ha),kr.subVectors(e.b,Ha),Gr.subVectors(e.c,Ha),!nu(sm,zr,kr,Gr,xl)))return!1;Us.subVectors(kr,zr),Fs.subVectors(Gr,kr),ar.subVectors(zr,Gr);let t=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-ar.z,ar.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,ar.z,0,-ar.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-ar.y,ar.x,0];return nu(t,zr,kr,Gr,xl)?(_l.crossVectors(Us,Fs),t=[_l.x,_l.y,_l.z],nu(t,zr,kr,Gr,xl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ms),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ms=[new W,new W,new W,new W,new W,new W,new W,new W],Pi=new W,gl=new Ji,zr=new W,kr=new W,Gr=new W,Us=new W,Fs=new W,ar=new W,Ha=new W,xl=new W,_l=new W,or=new W,sm=[1,0,0,0,1,0,0,0,1];function nu(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){or.fromArray(n,r);let o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=e.dot(or),c=t.dot(or),f=i.dot(or);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var In=new W,vl=new Se,rm=0,Kt=class extends Zi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vu,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?xh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)vl.fromBufferAttribute(this,t),vl.applyMatrix3(e),this.setXY(t,vl.x,vl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.array)}};var ur=class extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var fr=class extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var nt=class extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}},am=new Ji,za=new W,iu=new W,$i=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):am.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;za.subVectors(e,this.center);let t=za.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(za,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(za.copy(e.center).add(iu)),this.expandByPoint(za.copy(e.center).sub(iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},om=0,xi=new Nt,su=new Gn,Vr=new W,hi=new Ji,ka=new Ji,Gi=new W,yl=new W,Ml=new W,_t=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(I0(e)?fr:ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return su.lookAt(e),su.updateMatrix(),this.applyMatrix4(su.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(yl.addVectors(this.boundingBox.min,hi.min),Ml.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(yl),this.boundingBox.expandByPoint(Ml)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let i=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ka.setFromBufferAttribute(o),this.morphTargetsRelative?(yl.addVectors(hi.min,ka.min),Ml.addVectors(hi.max,ka.max),hi.expandByPoint(yl),hi.expandByPoint(Ml)):(hi.expandByPoint(ka.min),hi.expandByPoint(ka.max))}hi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Gi.fromBufferAttribute(o,c),l&&(Vr.fromBufferAttribute(e,c),Gi.add(Vr)),s=Math.max(s,i.distanceToSquared(Gi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Kt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)o[L]=new W,l[L]=new W;let f=new W,d=new W,u=new W,p=new Se,g=new Se,_=new Se,x=new W,h=new W;function M(L,C,U){c[L]=c[C]=c[U]=1,f.fromBufferAttribute(i,L),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,U),p.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,U),d.sub(f),u.sub(f),g.sub(p),_.sub(p);let D=1/(g.x*_.y-_.x*g.y);isFinite(D)&&(x.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(D),h.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(D),o[L].add(x),o[C].add(x),o[U].add(x),l[L].add(h),l[C].add(h),l[U].add(h))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,C=T.length;L<C;++L){let U=T[L],D=U.start,I=U.count;for(let O=D,G=Math.min(e.count,D+I);O<G;O+=3)M(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new W,b=new W,E=new W,m=new W;function S(L){E.fromBufferAttribute(s,L),m.copy(E);let C=o[L];y.copy(C),y.sub(E.multiplyScalar(E.dot(C))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),b.crossVectors(m,C);let D=b.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,C=i.count;L<C;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,f=new W,d=new W;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),_=e.getX(u+1),x=e.getX(u+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,x),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,x),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gi.fromBufferAttribute(e,t),Gi.normalize(),e.setXYZ(t,Gi.x,Gi.y,Gi.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let _=0,x=l.length;_<x;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*f;for(let h=0;h<f;h++)u[g++]=c[p++]}return new Kt(u,f,d)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(t))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},oo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vu,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Kf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Kf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ni=new W,aa=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?xh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyMatrix4(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.applyNormalMatrix(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ni.fromBufferAttribute(this,t),ni.transformDirection(e),this.setXYZ(t,ni.x,ni.y,ni.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Kt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Yu(e,this.data.array)}},ru=new W,lm=new W,cm=new Et,Li=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=ru.subVectors(i,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(ru),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||cm.getNormalMatrix(e),s=this.coplanarPoint(ru).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hm=0,Ni=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=_a,this.side=Vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cu,this.blendDst=Iu,this.blendEquation=yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ep,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Li().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},oa=class extends Ni{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wr,Ga=new W,Xr=new W,qr=new W,Yr=new Se,Va=new Se,up=new Nt,Sl=new W,Wa=new W,bl=new W,Qf=new Se,au=new Se,jf=new Se,lo=class extends Gn{constructor(e=new oa){if(super(),this.isSprite=!0,this.type="Sprite",Wr===void 0){Wr=new _t;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new oo(t,5);Wr.setIndex([0,1,2,0,2,3]),Wr.setAttribute("position",new aa(i,3,0,!1)),Wr.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Wr,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&xt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),up.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),qr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-qr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;El(Sl.set(-.5,-.5,0),qr,a,Xr,s,r),El(Wa.set(.5,-.5,0),qr,a,Xr,s,r),El(bl.set(.5,.5,0),qr,a,Xr,s,r),Qf.set(0,0),au.set(1,0),jf.set(1,1);let o=e.ray.intersectTriangle(Sl,Wa,bl,!1,Ga);if(o===null&&(El(Wa.set(-.5,.5,0),qr,a,Xr,s,r),au.set(0,1),o=e.ray.intersectTriangle(Sl,bl,Wa,!1,Ga),o===null))return;let l=e.ray.origin.distanceTo(Ga);l<e.near||l>e.far||t.push({distance:l,point:Ga.clone(),uv:ra.getInterpolation(Ga,Sl,Wa,bl,Qf,au,jf,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function El(n,e,t,i,s,r){Yr.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Va.x=r*Yr.x-s*Yr.y,Va.y=s*Yr.x+r*Yr.y):Va.copy(Yr),n.copy(e),n.x+=Va.x,n.y+=Va.y,n.applyMatrix4(up)}var gs=new W,ou=new W,Tl=new W,wl=new W,la=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gs.copy(this.origin).addScaledVector(this.direction,t),gs.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ou.copy(e).add(t).multiplyScalar(.5),Tl.copy(t).sub(e).normalize(),wl.copy(this.origin).sub(ou);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Tl),o=wl.dot(this.direction),l=-wl.dot(Tl),c=wl.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=r*f,d>=0)if(u>=-g)if(u<=g){let _=1/f;d*=_,u*=_,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ou).addScaledVector(Tl,u),p}intersectSphere(e,t){if(e.radius<0)return null;gs.subVectors(e.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,gs)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,g=t.x-a.x,_=t.y-a.y,x=t.z-a.z,h=i.x-a.x,M=i.y-a.y,T=i.z-a.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(f),m,S,L,C,U,D,I,O,G,P,F,K;if(y>=b&&y>=E?(L=l,D=d,G=g,K=h,l>=0?(m=c,S=f,C=u,U=p,I=_,O=x,P=M,F=T):(m=f,S=c,C=p,U=u,I=x,O=_,P=T,F=M)):b>=E?(L=c,D=u,G=_,K=M,c>=0?(m=f,S=l,C=p,U=d,I=x,O=g,P=T,F=h):(m=l,S=f,C=d,U=p,I=g,O=x,P=h,F=T)):(L=f,D=p,G=x,K=T,f>=0?(m=l,S=c,C=d,U=u,I=g,O=_,P=h,F=M):(m=c,S=l,C=u,U=d,I=_,O=g,P=M,F=h)),L===0)return null;let X=m/L,Q=S/L,oe=1/L,le=C-X*D,be=U-Q*D,ee=I-X*G,ue=O-Q*G,_e=P-X*K,Ie=F-Q*K,Ce=_e*ue-Ie*ee,ke=le*Ie-be*_e,ht=ee*be-ue*le;if(s){if(Ce<0||ke<0||ht<0)return null}else if((Ce<0||ke<0||ht<0)&&(Ce>0||ke>0||ht>0))return null;let $=Ce+ke+ht;if($===0)return null;let Y=oe*(Ce*D+ke*G+ht*K);return($>0?Y<0:Y>0)?null:this.at(Y/$,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class extends Ni{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ed=new Nt,lr=new la,Al=new $i,td=new W,Rl=new W,Cl=new W,Il=new W,nd=new W,id=new W,sd=new W,Pl=new Se,Ll=new Se,Dl=new Se,lu=new rn,Nl=new rn,rd=new W,Ul=new W,ze=class extends Gn{constructor(e=new _t,t=new ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Nl.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(lu.fromBufferAttribute(a[c],t),o?Nl.addScaledVector(lu,d):Nl.addScaledVector(lu.sub(i),d))}i.add(Nl)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Al.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Al,td)===null||lr.origin.distanceToSquared(td)>(e.far-e.near)**2))&&(ed.copy(r).invert(),lr.copy(e.ray).applyMatrix4(ed),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let x=u[g],h=a[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(o.count,Math.min(x.start+x.count,p.start+p.count));for(let y=M,b=T;y<b;y+=3){let E=o.getX(y),m=o.getX(y+1),S=o.getX(y+2);s=Fl(this,h,e,i,c,f,d,E,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let x=g,h=_;x<h;x+=3){let M=o.getX(x),T=o.getX(x+1),y=o.getX(x+2);s=Fl(this,a,e,i,c,f,d,M,T,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let x=u[g],h=a[x.materialIndex],M=Math.max(x.start,p.start),T=Math.min(l.count,Math.min(x.start+x.count,p.start+p.count));for(let y=M,b=T;y<b;y+=3){let E=y,m=y+1,S=y+2;s=Fl(this,h,e,i,c,f,d,E,m,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let x=g,h=_;x<h;x+=3){let M=x,T=x+1,y=x+2;s=Fl(this,a,e,i,c,f,d,M,T,y),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function um(n,e,t,i,s,r,a,o){let l;if(e.side===Pn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Vs,o),l===null)return null;Ul.copy(o),Ul.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ul);return c<t.near||c>t.far?null:{distance:c,point:Ul.clone(),object:n}}function Fl(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Rl),n.getVertexAttribute("position",l,Cl),n.getVertexAttribute("position",c,Il);let f=um(n,e,t,i,Rl,Cl,Il,rd);if(f){let d=new W;ra.getBarycoord(rd,Rl,Cl,Il,d),s&&(n.getVertexAttribute("uv",o,Pl),n.getVertexAttribute("uv",l,Ll),n.getVertexAttribute("uv",c,Dl),f.uv=new Se().addScaledVector(Pl,d.x).addScaledVector(Ll,d.y).addScaledVector(Dl,d.z)),r&&(n.getVertexAttribute("uv1",o,Pl),n.getVertexAttribute("uv1",l,Ll),n.getVertexAttribute("uv1",c,Dl),f.uv1=new Se().addScaledVector(Pl,d.x).addScaledVector(Ll,d.y).addScaledVector(Dl,d.z)),a&&(n.getVertexAttribute("normal",o,nd),n.getVertexAttribute("normal",l,id),n.getVertexAttribute("normal",c,sd),f.normal=new W().addScaledVector(nd,d.x).addScaledVector(id,d.y).addScaledVector(sd,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new W,materialIndex:0};ra.getNormal(Rl,Cl,Il,u.normal),f.face=u,f.barycoord=d}return f}var co=class extends An{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Sn,f=Sn,d,u){super(null,a,o,l,c,f,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends Kt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zr=new Nt,ad=new Nt,Bl=[],od=new Ji,fm=new Nt,Xa=new ze,qa=new $i,dr=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,fm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zr),od.copy(e.boundingBox).applyMatrix4(Zr),this.boundingBox.union(od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Zr),qa.copy(e.boundingSphere).applyMatrix4(Zr),this.boundingSphere.union(qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Xa.geometry=this.geometry,Xa.material=this.material,Xa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qa.copy(this.boundingSphere),qa.applyMatrix4(i),e.ray.intersectsSphere(qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zr),ad.multiplyMatrices(i,Zr),Xa.matrixWorld=ad,Xa.raycast(e,Bl);for(let a=0,o=Bl.length;a<o;a++){let l=Bl[a];l.instanceId=r,l.object=this,t.push(l)}Bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new co(new Float32Array(s*this.count),s,this.count,Uc,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},cr=new $i,dm=new Se(.5,.5),Ol=new W,Os=class{constructor(e=new Li,t=new Li,i=new Li,s=new Li,r=new Li,a=new Li){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],u=r[6],p=r[7],g=r[8],_=r[9],x=r[10],h=r[11],M=r[12],T=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-a,p-f,h-g,b-M).normalize(),s[1].setComponents(c+a,p+f,h+g,b+M).normalize(),s[2].setComponents(c+o,p+d,h+_,b+T).normalize(),s[3].setComponents(c-o,p-d,h-_,b-T).normalize(),i)s[4].setComponents(l,u,x,y).normalize(),s[5].setComponents(c-l,p-u,h-x,b-y).normalize();else if(s[4].setComponents(c-l,p-u,h-x,b-y).normalize(),t===_i)s[5].setComponents(c+l,p+u,h+x,b+y).normalize();else if(t===ea)s[5].setComponents(l,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);let t=dm.distanceTo(e.center);return cr.radius=.7071067811865476+t,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ol.x=s.normal.x>0?e.max.x:e.min.x,Ol.y=s.normal.y>0?e.max.y:e.min.y,Ol.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new Nt,cc=class n{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Os),i[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Os),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ha=class extends Ni{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hc=new W,uc=new W,cd=new Nt,Ya=new la,Hl=new $i,cu=new W,hd=new W,fc=class extends Gn{constructor(e=new _t,t=new ha){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)hc.fromBufferAttribute(t,s-1),uc.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=hc.distanceTo(uc);e.setAttribute("lineDistance",new nt(i,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,e.ray.intersectsSphere(Hl)===!1)return;cd.copy(s).invert(),Ya.copy(e.ray).applyMatrix4(cd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=c){let h=f.getX(_),M=f.getX(_+1),T=zl(this,e,Ya,l,h,M,_);T&&t.push(T)}if(this.isLineLoop){let _=f.getX(g-1),x=f.getX(p),h=zl(this,e,Ya,l,_,x,g-1);h&&t.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=p,x=g-1;_<x;_+=c){let h=zl(this,e,Ya,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=zl(this,e,Ya,l,g-1,p,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zl(n,e,t,i,s,r,a){let o=n.geometry.attributes.position;if(hc.fromBufferAttribute(o,s),uc.fromBufferAttribute(o,r),t.distanceSqToSegment(hc,uc,cu,hd)>i)return;cu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(cu);if(!(c<e.near||c>e.far))return{distance:c,point:hd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}var ud=new W,fd=new W,ho=class extends fc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)ud.fromBufferAttribute(t,s),fd.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ud.distanceTo(fd);e.setAttribute("lineDistance",new nt(i,1))}else mt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var dc=class extends Ni{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},dd=new Nt,_u=new la,kl=new $i,Gl=new W,ua=class extends Gn{constructor(e=new _t,t=new dc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(s),kl.radius+=r,e.ray.intersectsSphere(kl)===!1)return;dd.copy(s).invert(),_u.copy(e.ray).applyMatrix4(dd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,_=p;g<_;g++){let x=c.getX(g);Gl.fromBufferAttribute(d,x),pd(Gl,x,l,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,_=p;g<_;g++)Gl.fromBufferAttribute(d,g),pd(Gl,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pd(n,e,t,i,s,r,a){let o=_u.distanceSqToPoint(n);if(o<t){let l=new W;_u.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var uo=class extends An{constructor(e=[],t=bs,i,s,r,a,o,l,c,f){super(e,t,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends An{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends An{constructor(e,t,i=Bi,s,r,a,o=Sn,l=Sn,c,f=Yi,d=1){if(f!==Yi&&f!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},fo=class extends vs{constructor(e,t=Bi,i=bs,s,r,a=Sn,o=Sn,l,c=Yi){let f={width:e,height:e,depth:1},d=[f,f,f,f,f,f];super(e,e,t,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},po=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rn=class n extends _t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2));function g(_,x,h,M,T,y,b,E,m,S,L){let C=y/m,U=b/S,D=y/2,I=b/2,O=E/2,G=m+1,P=S+1,F=0,K=0,X=new W;for(let Q=0;Q<P;Q++){let oe=Q*U-I;for(let le=0;le<G;le++){let be=le*C-D;X[_]=be*M,X[x]=oe*T,X[h]=O,c.push(X.x,X.y,X.z),X[_]=0,X[x]=0,X[h]=E>0?1:-1,f.push(X.x,X.y,X.z),d.push(le/m),d.push(1-Q/S),F+=1}}for(let Q=0;Q<S;Q++)for(let oe=0;oe<m;oe++){let le=u+oe+G*Q,be=u+oe+G*(Q+1),ee=u+(oe+1)+G*(Q+1),ue=u+(oe+1)+G*Q;l.push(le,be,ue),l.push(be,ee,ue),K+=6}o.addGroup(p,K,L),p+=K,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ys=class n extends _t{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new W,f=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=i+d/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/e+1)/2,f.y=(a[u+1]/e+1)/2,l.push(f.x,f.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Vt=class n extends _t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],u=[],p=[],g=0,_=[],x=i/2,h=0;M(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(f),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(p,2));function M(){let y=new W,b=new W,E=0,m=(t-e)/i;for(let S=0;S<=r;S++){let L=[],C=S/r,U=C*(t-e)+e;for(let D=0;D<=s;D++){let I=D/s,O=I*l+o,G=Math.sin(O),P=Math.cos(O);b.x=U*G,b.y=-C*i+x,b.z=U*P,d.push(b.x,b.y,b.z),y.set(G,m,P).normalize(),u.push(y.x,y.y,y.z),p.push(I,1-C),L.push(g++)}_.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let C=_[L][S],U=_[L+1][S],D=_[L+1][S+1],I=_[L][S+1];(e>0||L!==0)&&(f.push(C,U,I),E+=3),(t>0||L!==r-1)&&(f.push(U,D,I),E+=3)}c.addGroup(h,E,0),h+=E}function T(y){let b=g,E=new Se,m=new W,S=0,L=y===!0?e:t,C=y===!0?1:-1;for(let D=1;D<=s;D++)d.push(0,x*C,0),u.push(0,C,0),p.push(.5,.5),g++;let U=g;for(let D=0;D<=s;D++){let O=D/s*l+o,G=Math.cos(O),P=Math.sin(O);m.x=L*P,m.y=x*C,m.z=L*G,d.push(m.x,m.y,m.z),u.push(0,C,0),E.x=G*.5+.5,E.y=P*.5*C+.5,p.push(E.x,E.y),g++}for(let D=0;D<s;D++){let I=b+D,O=U+D;y===!0?f.push(O,O+1,I):f.push(O+1,O,I),S+=3}c.addGroup(h,S,y===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Hs=class n extends Vt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class n extends _t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new nt(r,3)),this.setAttribute("normal",new nt(r.slice(),3)),this.setAttribute("uv",new nt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let T=new W,y=new W,b=new W;for(let E=0;E<t.length;E+=3)p(t[E+0],T),p(t[E+1],y),p(t[E+2],b),l(T,y,b,M)}function l(M,T,y,b){let E=b+1,m=[];for(let S=0;S<=E;S++){m[S]=[];let L=M.clone().lerp(y,S/E),C=T.clone().lerp(y,S/E),U=E-S;for(let D=0;D<=U;D++)D===0&&S===E?m[S][D]=L:m[S][D]=L.clone().lerp(C,D/U)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){let C=Math.floor(L/2);L%2===0?(u(m[S][C+1]),u(m[S+1][C]),u(m[S][C])):(u(m[S][C+1]),u(m[S+1][C+1]),u(m[S+1][C]))}}function c(M){let T=new W;for(let y=0;y<r.length;y+=3)T.x=r[y+0],T.y=r[y+1],T.z=r[y+2],T.normalize().multiplyScalar(M),r[y+0]=T.x,r[y+1]=T.y,r[y+2]=T.z}function f(){let M=new W;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let y=x(M)/2/Math.PI+.5,b=h(M)/Math.PI+.5;a.push(y,1-b)}g(),d()}function d(){for(let M=0;M<a.length;M+=6){let T=a[M+0],y=a[M+2],b=a[M+4],E=Math.max(T,y,b),m=Math.min(T,y,b);E>.9&&m<.1&&(T<.2&&(a[M+0]+=1),y<.2&&(a[M+2]+=1),b<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function p(M,T){let y=M*3;T.x=e[y+0],T.y=e[y+1],T.z=e[y+2]}function g(){let M=new W,T=new W,y=new W,b=new W,E=new Se,m=new Se,S=new Se;for(let L=0,C=0;L<r.length;L+=9,C+=6){M.set(r[L+0],r[L+1],r[L+2]),T.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),E.set(a[C+0],a[C+1]),m.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),b.copy(M).add(T).add(y).divideScalar(3);let U=x(b);_(E,C+0,M,U),_(m,C+2,T,U),_(S,C+4,y,U)}}function _(M,T,y,b){b<0&&M.x===1&&(a[T]=M.x-1),y.x===0&&y.z===0&&(a[T]=b/2/Math.PI+.5)}function x(M){return Math.atan2(M.z,-M.x)}function h(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){mt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Se:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new W,s=[],r=[],a=[],o=new W,l=new Nt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(It(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(It(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends fi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*d+this.aX,c=u*d+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends fa{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,d){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+d)+(l-o)/d;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var md=new W,gd=new W,hu=new Zu,uu=new Zu,fu=new Zu,Ui=class extends fi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new W){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(gd.subVectors(s[0],s[1]).add(s[0]),c=gd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(md.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=md),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),p),_=Math.pow(d.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),hu.initNonuniformCatmullRom(c.x,d.x,u.x,f.x,g,_,x),uu.initNonuniformCatmullRom(c.y,d.y,u.y,f.y,g,_,x),fu.initNonuniformCatmullRom(c.z,d.z,u.z,f.z,g,_,x)}else this.curveType==="catmullrom"&&(hu.initCatmullRom(c.x,d.x,u.x,f.x,this.tension),uu.initCatmullRom(c.y,d.y,u.y,f.y,this.tension),fu.initCatmullRom(c.z,d.z,u.z,f.z,this.tension));return i.set(hu.calc(l),uu.calc(l),fu.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function pm(n,e){let t=1-n;return t*t*e}function mm(n,e){return 2*(1-n)*n*e}function gm(n,e){return n*n*e}function Ka(n,e,t,i){return pm(n,e)+mm(n,t)+gm(n,i)}function xm(n,e){let t=1-n;return t*t*t*e}function _m(n,e){let t=1-n;return 3*t*t*n*e}function vm(n,e){return 3*(1-n)*n*n*e}function ym(n,e){return n*n*n*e}function Qa(n,e,t,i,s){return xm(n,e)+_m(n,t)+vm(n,i)+ym(n,s)}var go=class extends fi{constructor(e=new Se,t=new Se,i=new Se,s=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mc=class extends fi{constructor(e=new W,t=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Qa(e,s.x,r.x,a.x,o.x),Qa(e,s.y,r.y,a.y,o.y),Qa(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends fi{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vi=class extends fi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends fi{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(e,s.x,r.x,a.x),Ka(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends fi{constructor(e=new W,t=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new W){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ka(e,s.x,r.x,a.x),Ka(e,s.y,r.y,a.y),Ka(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(xd(o,l.x,c.x,f.x,d.x),xd(o,l.y,c.y,f.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Se().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:Ui,CubicBezierCurve:go,CubicBezierCurve3:mc,EllipseCurve:fa,LineCurve:xo,LineCurve3:vi,QuadraticBezierCurve:_o,QuadraticBezierCurve3:vo,SplineCurve:yo}),xc=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},yi=class extends xc{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new xo(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new _o(this.currentPoint.clone(),new Se(e,t),new Se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new go(this.currentPoint.clone(),new Se(e,t),new Se(i,s),new Se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new yo(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){let c=new fa(e,t,i,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},gn=class extends yi{constructor(e){super(e),this.uuid=Ts(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new yi().fromJSON(s))}return this}};function Mm(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=fp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=wm(n,e,r,t)),n.length>80*t){o=n[0],l=n[1];let f=o,d=l;for(let u=t;u<s;u+=t){let p=n[u],g=n[u+1];p<o&&(o=p),g<l&&(l=g),p>f&&(f=p),g>d&&(d=g)}c=Math.max(f-o,d-l),c=c!==0?32767/c:0}return Mo(r,a,t,o,l,c,0),a}function fp(n,e,t,i,s){let r;if(s===Bm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=_d(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=_d(a/i|0,n[a],n[a+1],r);return r&&da(r,r.next)&&(bo(r),r=r.next),r}function pr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(da(t,t.next)||Mn(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Mo(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Pm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?bm(n,i,s,r):Sm(n)){e.push(l.i,n.i,c.i),bo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Em(pr(n),e),Mo(n,e,t,i,s,r,2)):a===2&&Tm(n,e,t,i,s,r):Mo(pr(n),e,t,i,s,r,1);break}}}function Sm(n){let e=n.prev,t=n,i=n.next;if(Mn(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,f=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=u&&g.y>=d&&g.y<=p&&Za(s,o,r,l,a,c,g.x,g.y)&&Mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bm(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Mn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,d=r.y,u=a.y,p=Math.min(o,l,c),g=Math.min(f,d,u),_=Math.max(o,l,c),x=Math.max(f,d,u),h=vu(p,g,e,t,i),M=vu(_,x,e,t,i),T=n.prevZ,y=n.nextZ;for(;T&&T.z>=h&&y&&y.z<=M;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Za(o,f,l,d,c,u,T.x,T.y)&&Mn(T.prev,T,T.next)>=0||(T=T.prevZ,y.x>=p&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&Za(o,f,l,d,c,u,y.x,y.y)&&Mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;T&&T.z>=h;){if(T.x>=p&&T.x<=_&&T.y>=g&&T.y<=x&&T!==s&&T!==a&&Za(o,f,l,d,c,u,T.x,T.y)&&Mn(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;y&&y.z<=M;){if(y.x>=p&&y.x<=_&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&Za(o,f,l,d,c,u,y.x,y.y)&&Mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Em(n,e){let t=n;do{let i=t.prev,s=t.next.next;!da(i,s)&&pp(i,t,t.next,s)&&So(i,s)&&So(s,i)&&(e.push(i.i,t.i,s.i),bo(t),bo(t.next),t=n=s),t=t.next}while(t!==n);return pr(t)}function Tm(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Nm(a,o)){let l=mp(a,o);a=pr(a,a.next),l=pr(l,l.next),Mo(a,e,t,i,s,r,0),Mo(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function wm(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=fp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dm(c))}s.sort(Am);for(let r=0;r<s.length;r++)t=Rm(s[r],t);return t}function Am(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Rm(n,e){let t=Cm(n,e);if(!t)return e;let i=mp(t,n);return pr(i,i.next),pr(t,t.next)}function Cm(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(da(n,t))return t;do{if(da(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&dp(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){let d=Math.abs(s-t.y)/(i-t.x);So(t,n)&&(d<f||d===f&&(t.x>a.x||t.x===a.x&&Im(a,t)))&&(a=t,f=d)}t=t.next}while(t!==o);return a}function Im(n,e){return Mn(n.prev,n,e.prev)<0&&Mn(e.next,n,n.next)<0}function Pm(n,e,t,i){let s=n;do s.z===0&&(s.z=vu(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Lm(s)}function Lm(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function vu(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dm(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function dp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Za(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&dp(n,e,t,i,s,r,a,o)}function Nm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Um(n,e)&&(So(n,e)&&So(e,n)&&Fm(n,e)&&(Mn(n.prev,n,e.prev)||Mn(n,e.prev,e))||da(n,e)&&Mn(n.prev,n,n.next)>0&&Mn(e.prev,e,e.next)>0)}function Mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function da(n,e){return n.x===e.x&&n.y===e.y}function pp(n,e,t,i){let s=Wl(Mn(n,e,t)),r=Wl(Mn(n,e,i)),a=Wl(Mn(t,i,n)),o=Wl(Mn(t,i,e));return!!(s!==r&&a!==o||s===0&&Vl(n,t,e)||r===0&&Vl(n,i,e)||a===0&&Vl(t,n,i)||o===0&&Vl(t,e,i))}function Vl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wl(n){return n>0?1:n<0?-1:0}function Um(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&pp(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function So(n,e){return Mn(n.prev,n,n.next)<0?Mn(n,e,n.next)>=0&&Mn(n,n.prev,e)>=0:Mn(n,e,n.prev)<0||Mn(n,n.next,e)<0}function Fm(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function mp(n,e){let t=yu(n.i,n.x,n.y),i=yu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function _d(n,e,t,i){let s=yu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function bo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Mu=class{static triangulate(e,t,i=2){return Mm(e,t,i)}},hr=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];vd(e),yd(i,e);let a=e.length;t.forEach(vd);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,yd(i,t[l]);let o=Mu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function vd(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function yd(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var En=class n extends _t{constructor(e=new gn([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new nt(s,3)),this.setAttribute("uv",new nt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Om,T,y=!1,b,E,m,S;if(h){T=h.getSpacedPoints(f),y=!0,u=!1;let j=h.isCatmullRomCurve3?h.closed:!1;b=h.computeFrenetFrames(f,j),E=new W,m=new W,S=new W}u||(x=0,p=0,g=0,_=0);let L=o.extractPoints(c),C=L.shape,U=L.holes;!hr.isClockWise(C)&&(C=C.reverse());for(let j=0,Z=U.length;j<Z;j++){let k=U[j];hr.isClockWise(k)&&(U[j]=k.reverse())}function I(j){let k=10000000000000001e-36,se=j[0];for(let J=1;J<=j.length;J++){let re=J%j.length,he=j[re],Me=he.x-se.x,Be=he.y-se.y,rt=Me*Me+Be*Be,ae=Math.max(Math.abs(he.x),Math.abs(he.y),Math.abs(se.x),Math.abs(se.y)),en=k*ae*ae;if(rt<=en){j.splice(re,1),J--;continue}se=he}}I(C),U.forEach(I);let O=U.length,G=C;for(let j=0;j<O;j++){let Z=U[j];C=C.concat(Z)}function P(j,Z,k){return Z||xt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(Z,k)}let F=C.length;function K(j,Z,k){let se,J,re,he=j.x-Z.x,Me=j.y-Z.y,Be=k.x-j.x,rt=k.y-j.y,ae=he*he+Me*Me,en=he*rt-Me*Be;if(Math.abs(en)>Number.EPSILON){let Rt=Math.sqrt(ae),tn=Math.sqrt(Be*Be+rt*rt),He=Z.x-Me/Rt,hn=Z.y+he/Rt,Qe=k.x-rt/tn,je=k.y+Be/tn,B=((Qe-He)*rt-(je-hn)*Be)/(he*rt-Me*Be);se=He+he*B-j.x,J=hn+Me*B-j.y;let R=se*se+J*J;if(R<=2)return new Se(se,J);re=Math.sqrt(R/2)}else{let Rt=!1;he>Number.EPSILON?Be>Number.EPSILON&&(Rt=!0):he<-Number.EPSILON?Be<-Number.EPSILON&&(Rt=!0):Math.sign(Me)===Math.sign(rt)&&(Rt=!0),Rt?(se=-Me,J=he,re=Math.sqrt(ae)):(se=he,J=Me,re=Math.sqrt(ae/2))}return new Se(se/re,J/re)}let X=[];for(let j=0,Z=G.length,k=Z-1,se=j+1;j<Z;j++,k++,se++)k===Z&&(k=0),se===Z&&(se=0),X[j]=K(G[j],G[k],G[se]);let Q=[],oe,le=X.concat();for(let j=0,Z=O;j<Z;j++){let k=U[j];oe=[];for(let se=0,J=k.length,re=J-1,he=se+1;se<J;se++,re++,he++)re===J&&(re=0),he===J&&(he=0),oe[se]=K(k[se],k[re],k[he]);Q.push(oe),le=le.concat(oe)}let be;if(x===0)be=hr.triangulateShape(G,U);else{let j=[],Z=[];for(let k=0;k<x;k++){let se=k/x,J=p*Math.cos(se*Math.PI/2),re=g*Math.sin(se*Math.PI/2)+_;for(let he=0,Me=G.length;he<Me;he++){let Be=P(G[he],X[he],re);ke(Be.x,Be.y,-J),se===0&&j.push(Be)}for(let he=0,Me=O;he<Me;he++){let Be=U[he];oe=Q[he];let rt=[];for(let ae=0,en=Be.length;ae<en;ae++){let Rt=P(Be[ae],oe[ae],re);ke(Rt.x,Rt.y,-J),se===0&&rt.push(Rt)}se===0&&Z.push(rt)}}be=hr.triangulateShape(j,Z)}let ee=be.length,ue=g+_;for(let j=0;j<F;j++){let Z=u?P(C[j],le[j],ue):C[j];y?(m.copy(b.normals[0]).multiplyScalar(Z.x),E.copy(b.binormals[0]).multiplyScalar(Z.y),S.copy(T[0]).add(m).add(E),ke(S.x,S.y,S.z)):ke(Z.x,Z.y,0)}for(let j=1;j<=f;j++)for(let Z=0;Z<F;Z++){let k=u?P(C[Z],le[Z],ue):C[Z];y?(m.copy(b.normals[j]).multiplyScalar(k.x),E.copy(b.binormals[j]).multiplyScalar(k.y),S.copy(T[j]).add(m).add(E),ke(S.x,S.y,S.z)):ke(k.x,k.y,d/f*j)}for(let j=x-1;j>=0;j--){let Z=j/x,k=p*Math.cos(Z*Math.PI/2),se=g*Math.sin(Z*Math.PI/2)+_;for(let J=0,re=G.length;J<re;J++){let he=P(G[J],X[J],se);ke(he.x,he.y,d+k)}for(let J=0,re=U.length;J<re;J++){let he=U[J];oe=Q[J];for(let Me=0,Be=he.length;Me<Be;Me++){let rt=P(he[Me],oe[Me],se);y?ke(rt.x,rt.y+T[f-1].y,T[f-1].x+k):ke(rt.x,rt.y,d+k)}}}_e(),Ie();function _e(){let j=s.length/3;if(u){let Z=0,k=F*Z;for(let se=0;se<ee;se++){let J=be[se];ht(J[2]+k,J[1]+k,J[0]+k)}Z=f+x*2,k=F*Z;for(let se=0;se<ee;se++){let J=be[se];ht(J[0]+k,J[1]+k,J[2]+k)}}else{for(let Z=0;Z<ee;Z++){let k=be[Z];ht(k[2],k[1],k[0])}for(let Z=0;Z<ee;Z++){let k=be[Z];ht(k[0]+F*f,k[1]+F*f,k[2]+F*f)}}i.addGroup(j,s.length/3-j,0)}function Ie(){let j=s.length/3,Z=0;Ce(G,Z),Z+=G.length;for(let k=0,se=U.length;k<se;k++){let J=U[k];Ce(J,Z),Z+=J.length}i.addGroup(j,s.length/3-j,1)}function Ce(j,Z){let k=j.length;for(;--k>=0;){let se=k,J=k-1;J<0&&(J=j.length-1);for(let re=0,he=f+x*2;re<he;re++){let Me=F*re,Be=F*(re+1),rt=Z+se+Me,ae=Z+J+Me,en=Z+J+Be,Rt=Z+se+Be;$(rt,ae,en,Rt)}}}function ke(j,Z,k){l.push(j),l.push(Z),l.push(k)}function ht(j,Z,k){Y(j),Y(Z),Y(k);let se=s.length/3,J=M.generateTopUV(i,s,se-3,se-2,se-1);ce(J[0]),ce(J[1]),ce(J[2])}function $(j,Z,k,se){Y(j),Y(Z),Y(se),Y(Z),Y(k),Y(se);let J=s.length/3,re=M.generateSideWallUV(i,s,J-6,J-3,J-2,J-1);ce(re[0]),ce(re[1]),ce(re[3]),ce(re[1]),ce(re[2]),ce(re[3])}function Y(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ce(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Hm(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gc[s.type]().fromJSON(s)),new n(i,e.options)}},Om={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],f=e[s*3+1];return[new Se(r,a),new Se(o,l),new Se(c,f)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],d=e[i*3+2],u=e[s*3],p=e[s*3+1],g=e[s*3+2],_=e[r*3],x=e[r*3+1],h=e[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new Se(a,1-l),new Se(c,1-d),new Se(u,1-g),new Se(_,1-h)]:[new Se(o,1-l),new Se(f,1-d),new Se(p,1-g),new Se(x,1-h)]}};function Hm(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var mr=class n extends mo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},gr=class n extends _t{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=It(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/t,d=new W,u=new Se,p=new W,g=new W,_=new W,x=0,h=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:x=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,p.x=h*1,p.y=-x,p.z=h*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:x=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,p.x=h*1,p.y=-x,p.z=h*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let M=0;M<=t;M++){let T=i+M*f*s,y=Math.sin(T),b=Math.cos(T);for(let E=0;E<=e.length-1;E++){d.x=e[E].x*y,d.y=e[E].y,d.z=e[E].x*b,a.push(d.x,d.y,d.z),u.x=M/t,u.y=E/(e.length-1),o.push(u.x,u.y);let m=l[3*E+0]*y,S=l[3*E+1],L=l[3*E+0]*b;c.push(m,S,L)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let y=T+M*e.length,b=y,E=y+e.length,m=y+e.length+1,S=y+1;r.push(b,E,S),r.push(m,S,E)}this.setIndex(r),this.setAttribute("position",new nt(a,3)),this.setAttribute("uv",new nt(o,2)),this.setAttribute("normal",new nt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},xr=class n extends mo{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Yt=class n extends _t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=t/l,p=[],g=[],_=[],x=[];for(let h=0;h<f;h++){let M=h*u-a;for(let T=0;T<c;T++){let y=T*d-r;g.push(y,-M,0),_.push(0,0,1),x.push(T/o),x.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<o;M++){let T=M+c*h,y=M+c*(h+1),b=M+1+c*(h+1),E=M+1+c*h;p.push(T,y,E),p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Fi=class n extends _t{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],f=[],d=e,u=(t-e)/s,p=new W,g=new Se;for(let _=0;_<=s;_++){for(let x=0;x<=i;x++){let h=r+x/i*a;p.x=d*Math.cos(h),p.y=d*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,f.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let x=_*(i+1);for(let h=0;h<i;h++){let M=h+x,T=M,y=M+i+1,b=M+i+2,E=M+1;o.push(T,y,E),o.push(y,b,E)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var an=class n extends _t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],d=new W,u=new W,p=[],g=[],_=[],x=[];for(let h=0;h<=i;h++){let M=[],T=h/i,y=a+T*o,b=e*Math.cos(y),E=Math.sqrt(e*e-b*b),m=0;h===0&&a===0?m=.5/t:h===i&&l===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let L=S/t,C=s+L*r;d.x=-E*Math.cos(C),d.y=b,d.z=E*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),x.push(L+m,1-T),M.push(c++)}f.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let T=f[h][M+1],y=f[h][M],b=f[h+1][M],E=f[h+1][M+1];(h!==0||a>0)&&p.push(T,y,E),(h!==i-1||l<Math.PI)&&p.push(y,b,E)}this.setIndex(p),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(_,3)),this.setAttribute("uv",new nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class n extends _t{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],d=[],u=new W,p=new W,g=new W;for(let _=0;_<=i;_++){let x=a+_/i*o;for(let h=0;h<=s;h++){let M=h/s*r;p.x=(e+t*Math.cos(x))*Math.cos(M),p.y=(e+t*Math.cos(x))*Math.sin(M),p.z=t*Math.sin(x),c.push(p.x,p.y,p.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),g.subVectors(p,u).normalize(),f.push(g.x,g.y,g.z),d.push(h/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let x=1;x<=s;x++){let h=(s+1)*_+x-1,M=(s+1)*(_-1)+x-1,T=(s+1)*(_-1)+x,y=(s+1)*_+x;l.push(h,M,y),l.push(M,T,y)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(f,3)),this.setAttribute("uv",new nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vn=class n extends _t{constructor(e=new vo(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,l=new W,c=new Se,f=new W,d=[],u=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new nt(d,3)),this.setAttribute("normal",new nt(u,3)),this.setAttribute("uv",new nt(p,2));function _(){for(let T=0;T<t;T++)x(T);x(r===!1?t:0),M(),h()}function x(T){f=e.getPointAt(T/t,f);let y=a.normals[T],b=a.binormals[T];for(let E=0;E<=s;E++){let m=E/s*Math.PI*2,S=Math.sin(m),L=-Math.cos(m);l.x=L*y.x+S*b.x,l.y=L*y.y+S*b.y,l.z=L*y.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+i*l.x,o.y=f.y+i*l.y,o.z=f.z+i*l.z,d.push(o.x,o.y,o.z)}}function h(){for(let T=1;T<=t;T++)for(let y=1;y<=s;y++){let b=(s+1)*(T-1)+(y-1),E=(s+1)*T+(y-1),m=(s+1)*T+y,S=(s+1)*(T-1)+y;g.push(b,E,S),g.push(E,m,S)}}function M(){for(let T=0;T<=t;T++)for(let y=0;y<=s;y++)c.x=T/t,c.y=y/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Er(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Md(s))s.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=Er(n[t]);for(let s in i)e[s]=i[s]}return e}function Md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function zm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ju(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ot.workingColorSpace}var ws={clone:Er,merge:Jn},km=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends Ni{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=km,this.fragmentShader=Gm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Er(e.uniforms),this.uniformsGroups=zm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(s.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Nt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},pa=class extends Qt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},jt=class extends Ni{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var _c=class extends Ni{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Qd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vc=class extends Ni{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Xl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var zs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yc=class extends zs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:r=e,o=2*t-i;break;case xu:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gu:a=e,l=2*i-t;break;case xu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,f=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-t)/(s-t),_=g*g,x=_*g,h=-u*x+2*u*_-u*g,M=(1+u)*x+(-1.5-2*u)*_+(-.5+u)*g+1,T=(-1-p)*x+(1.5+p)*_+.5*g,y=p*x-p*_;for(let b=0;b!==o;++b)r[b]=h*a[f+b]+M*a[c+b]+T*a[l+b]+y*a[d+b];return r}},Mc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-t)/(s-t),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},Sc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},bc=class extends zs{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let g=(i-t)/(s-t),_=1-g;for(let x=0;x!==o;++x)r[x]=a[c+x]*_+a[l+x]*g;return r}let u=o*2,p=e-1;for(let g=0;g!==o;++g){let _=a[c+g],x=a[l+g],h=p*u+g*2,M=d[h],T=d[h+1],y=e*u+g*2,b=f[y],E=f[y+1],m=Wm(i,t,M,b,s);r[g]=gp(m,_,T,E,x)}return r}};function gp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Vm(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Wm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=gp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Vm(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var di=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Xl(e.settings)&&(i.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ja:t=this.InterpolantFactoryMethodDiscrete;break;case rc:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case pu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return mt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ja;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Xl(this.settings)&&(Sd(this.settings.inTangents,e),Sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Xl(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){xt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){xt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&L0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let _=t[d+g];if(_!==t[u+g]||_!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Sd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function bd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=rc;var ks=class extends di{constructor(e,t,i){super(e,t,i)}};ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=ja;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Ec=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Ec.prototype.ValueTypeName="color";var Tc=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Tc.prototype.ValueTypeName="number";var wc=class extends zs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let f=c+o;c!==f;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Eo=class extends di{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}};Eo.prototype.ValueTypeName="quaternion";Eo.prototype.InterpolantFactoryMethodSmooth=void 0;var Gs=class extends di{constructor(e,t,i){super(e,t,i)}};Gs.prototype.ValueTypeName="string";Gs.prototype.ValueBufferType=Array;Gs.prototype.DefaultInterpolation=ja;Gs.prototype.InterpolantFactoryMethodLinear=void 0;Gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends di{constructor(e,t,i,s){super(e,t,i,s)}};Ac.prototype.ValueTypeName="vector";var Rc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xp=new Rc,Cc=class{constructor(e){this.manager=e!==void 0?e:xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ma=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ms=class extends ma{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},du=new Nt,Ed=new W,Td=new W,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ed),Td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){du.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(du,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ea||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(du)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ql=new W,Yl=new Hn,Vi=new W,wo=class extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ql,Yl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ql,Yl,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bs=new W,wd=new Se,Ad=new Se,yn=class extends wo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ja*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(Ja*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,t){return this.getViewBounds(e,wd,Ad),t.subVectors(Ad,wd)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ja*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Su=class extends To{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0}},Zn=class extends ma{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Su}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},_r=class extends wo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},bu=class extends To{constructor(){super(new _r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ki=class extends ma{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new bu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $r=-90,Kr=1,ga=class extends Gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn($r,Kr,e,t);s.layers=this.layers,this.add(s);let r=new yn($r,Kr,e,t);r.layers=this.layers,this.add(r);let a=new yn($r,Kr,e,t);a.layers=this.layers,this.add(a);let o=new yn($r,Kr,e,t);o.layers=this.layers,this.add(o);let l=new yn($r,Kr,e,t);l.layers=this.layers,this.add(l);let c=new yn($r,Kr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ic=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Ao=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Xm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Xm(){this._document.hidden===!1&&this.reset()}var $u="\\[\\]\\.:\\/",qm=new RegExp("["+$u+"]","g"),Ku="[^"+$u+"]",Ym="[^"+$u.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",Ku),Jm=/(WCOD+)?/.source.replace("WCOD",Ym),$m=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),Qm=new RegExp("^"+Zm+Jm+$m+Km+"$"),jm=["material","materials","bones","map"],Zl=["__proto__","constructor","prototype"],Eu=class{constructor(e,t,i){let s=i||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},un=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(qm,"")}static parseTrackName(e){let t=Qm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){mt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zl.includes(i)||Zl.includes(t.objectIndex)||Zl.includes(s)||Zl.includes(r)){xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Eu;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);var Tu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};function Qu(n,e,t,i){let s=eg(i);switch(t){case Ou:return n*e;case Uc:return n*e/s.components*s.byteLength;case Fc:return n*e/s.components*s.byteLength;case Xs:return n*e*2/s.components*s.byteLength;case Bc:return n*e*2/s.components*s.byteLength;case Hu:return n*e*3/s.components*s.byteLength;case Oi:return n*e*4/s.components*s.byteLength;case Oc:return n*e*4/s.components*s.byteLength;case Fo:case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oo:case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:case Gc:return Math.max(n,16)*Math.max(e,8)/4;case Hc:case kc:return Math.max(n,8)*Math.max(e,8)/2;case Vc:case Wc:case qc:case Yc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:case zo:case Zc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case eh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case th:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case nh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ih:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case sh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case rh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ah:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case oh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case lh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ch:case hh:case uh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case fh:case dh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ko:case ph:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(n){switch(n){case ri:case Nu:return{byteLength:1,components:1};case va:case Uu:case Cn:return{byteLength:2,components:1};case Dc:case Nc:return{byteLength:2,components:4};case Bi:case Lc:case ii:return{byteLength:4,components:1};case Fu:case Bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hp(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function rg(n){let e=new WeakMap;function t(l,c){let f=l.array,d=l.usage,u=f.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,f,d),l.onUploadCallback();let g;if(f instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)g=n.HALF_FLOAT;else if(f instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=n.SHORT;else if(f instanceof Uint32Array)g=n.UNSIGNED_INT;else if(f instanceof Int32Array)g=n.INT;else if(f instanceof Int8Array)g=n.BYTE;else if(f instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:p,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,f){let d=c.array,u=c.updateRanges;if(n.bindBuffer(f,l),u.length===0)n.bufferSubData(f,0,d);else{u.sort(s);let p=0;for(let g=1;g<u.length;g++){let _=u[p],x=u[g];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++p,u[p]=x)}u.length=p+1;for(let g=0,_=u.length;g<_;g++){let x=u[g];n.bufferSubData(f,x.start*d.BYTES_PER_ELEMENT,d,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=e.get(l);(!d||d.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=e.get(l);if(f===void 0)e.set(l,t(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var ag=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,og=`#ifdef USE_ALPHAHASH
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
#endif`,lg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ug=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fg=`#ifdef USE_AOMAP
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
#endif`,dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pg=`#ifdef USE_BATCHING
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
#endif`,mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,Mg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Cg=`#define PI 3.141592653589793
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
} // validated`,Ig=`vec3 transformedNormal = objectNormal;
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
#endif`,Pg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Dg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bg=`#ifdef USE_ENVMAP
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
#endif`,Og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qg=`#ifdef USE_GRADIENTMAP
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
}`,Yg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Kg=`#ifdef USE_ANISOTROPY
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
#endif`,Qg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,e1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,n1=`PhysicalMaterial material;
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
#endif`,i1=`uniform sampler2D dfgLUT;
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
}`,s1=`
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
#endif`,r1=`#if defined( RE_IndirectDiffuse )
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,o1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,l1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,u1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,f1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,d1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,p1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,m1=`#if defined( USE_POINTS_UV )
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
#endif`,g1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,v1=`#if defined( USE_MORPHCOLORS )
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
#endif`,y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,T1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,C1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,I1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,P1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,D1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,N1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,U1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,F1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,B1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,z1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,V1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ex=`#ifdef USE_TRANSMISSION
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
#endif`,tx=`#ifdef USE_TRANSMISSION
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ax=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ox=`uniform sampler2D t2D;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform float backgroundBlurriness;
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
}`,hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ux=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fx=`#include <common>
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
}`,px=`#define DISTANCE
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
}`,mx=`#define DISTANCE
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
}`,gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_x=`uniform float scale;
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
}`,vx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#define LAMBERT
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
}`,bx=`#define LAMBERT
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
}`,Ex=`#define MATCAP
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
}`,Tx=`#define MATCAP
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
}`,wx=`#define NORMAL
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
}`,Ax=`#define NORMAL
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
}`,Rx=`#define PHONG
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
}`,Cx=`#define PHONG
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
}`,Ix=`#define STANDARD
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
}`,Px=`#define STANDARD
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
}`,Lx=`#define TOON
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
}`,Dx=`#define TOON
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
}`,Ux=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Bx=`uniform vec3 color;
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
}`,Hx=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:ag,alphahash_pars_fragment:og,alphamap_fragment:lg,alphamap_pars_fragment:cg,alphatest_fragment:hg,alphatest_pars_fragment:ug,aomap_fragment:fg,aomap_pars_fragment:dg,batching_pars_vertex:pg,batching_vertex:mg,begin_vertex:gg,beginnormal_vertex:xg,bsdfs:_g,iridescence_fragment:vg,bumpmap_pars_fragment:yg,clipping_planes_fragment:Mg,clipping_planes_pars_fragment:Sg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:Eg,color_fragment:Tg,color_pars_fragment:wg,color_pars_vertex:Ag,color_vertex:Rg,common:Cg,defaultnormal_vertex:Ig,displacementmap_pars_vertex:Pg,displacementmap_vertex:Lg,emissivemap_fragment:Dg,emissivemap_pars_fragment:Ng,colorspace_fragment:Ug,colorspace_pars_fragment:Fg,envmap_fragment:Bg,envmap_common_pars_fragment:Og,envmap_pars_fragment:Hg,envmap_pars_vertex:zg,envmap_physical_pars_fragment:Kg,envmap_vertex:kg,fog_vertex:Gg,fog_pars_vertex:Vg,fog_fragment:Wg,fog_pars_fragment:Xg,gradientmap_pars_fragment:qg,lightmap_pars_fragment:Yg,lights_lambert_fragment:Zg,lights_lambert_pars_fragment:Jg,lights_pars_begin:$g,lights_toon_fragment:Qg,lights_toon_pars_fragment:jg,lights_phong_fragment:e1,lights_phong_pars_fragment:t1,lights_physical_fragment:n1,lights_physical_pars_fragment:i1,lights_fragment_begin:s1,lights_fragment_maps:r1,lights_fragment_end:a1,lightprobes_pars_fragment:o1,logdepthbuf_fragment:l1,logdepthbuf_pars_fragment:c1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:u1,map_fragment:f1,map_pars_fragment:d1,map_particle_fragment:p1,map_particle_pars_fragment:m1,metalnessmap_fragment:g1,metalnessmap_pars_fragment:x1,morphinstance_vertex:_1,morphcolor_vertex:v1,morphnormal_vertex:y1,morphtarget_pars_vertex:M1,morphtarget_vertex:S1,normal_fragment_begin:b1,normal_fragment_maps:E1,normal_pars_fragment:T1,normal_pars_vertex:w1,normal_vertex:A1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:C1,clearcoat_normal_fragment_maps:I1,clearcoat_pars_fragment:P1,iridescence_pars_fragment:L1,opaque_fragment:D1,packing:N1,premultiplied_alpha_fragment:U1,project_vertex:F1,dithering_fragment:B1,dithering_pars_fragment:O1,roughnessmap_fragment:z1,roughnessmap_pars_fragment:k1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:V1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:$1,specularmap_pars_fragment:K1,tonemapping_fragment:Q1,tonemapping_pars_fragment:j1,transmission_fragment:ex,transmission_pars_fragment:tx,uv_pars_fragment:nx,uv_pars_vertex:ix,uv_vertex:sx,worldpos_vertex:rx,background_vert:ax,background_frag:ox,backgroundCube_vert:lx,backgroundCube_frag:cx,cube_vert:hx,cube_frag:ux,depth_vert:fx,depth_frag:dx,distance_vert:px,distance_frag:mx,equirect_vert:gx,equirect_frag:xx,linedashed_vert:_x,linedashed_frag:vx,meshbasic_vert:yx,meshbasic_frag:Mx,meshlambert_vert:Sx,meshlambert_frag:bx,meshmatcap_vert:Ex,meshmatcap_frag:Tx,meshnormal_vert:wx,meshnormal_frag:Ax,meshphong_vert:Rx,meshphong_frag:Cx,meshphysical_vert:Ix,meshphysical_frag:Px,meshtoon_vert:Lx,meshtoon_frag:Dx,points_vert:Nx,points_frag:Ux,shadow_vert:Fx,shadow_frag:Bx,sprite_vert:Ox,sprite_frag:Hx},Xo=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new uo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:Ss});r.uniforms.tEquirect.value=t;let a=new ze(s,r),o=t.minFilter;return t.minFilter===Sr&&(t.minFilter=kn),new ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},yh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ga(1,10,null),this._boxMesh=new ze(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===bs||e.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_p(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(n,e,t){return new Xo(n,{minFilter:Sr,generateMipmaps:e,type:Cn,colorSpace:eo,depthBuffer:t})}function Sa(n,e,t){return new Qt({name:n,uniforms:e,vertexShader:Pt.cube_vert,fragmentShader:t,side:Pn,blending:Ss,depthTest:!1,depthWrite:!1})}function _p(n){return Sa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function vp(n){return Sa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zx=256,yp=256,kx=512,tf=class{constructor(e){this._cubeMapGenerator=new yh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Go(6/r),16),zx),o=Math.min(2*a,yp),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Mh(a,!1,!1),i.texture.minFilter=kn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(f*f),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===bs||e.mapping===Ws?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Go(s),yp),kx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gx(){return Sa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var tt={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Et}},envmap:{envMap:{value:null},envMapRotation:{value:new Et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Et},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0},uvTransform:{value:new Et}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Et},alphaMap:{value:null},alphaMapTransform:{value:new Et},alphaTest:{value:0}}},ts={basic:{uniforms:Jn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Jn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Jn([tt.common,tt.specularmap,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,tt.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Jn([tt.common,tt.envmap,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.roughnessmap,tt.metalnessmap,tt.fog,tt.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Jn([tt.common,tt.aomap,tt.lightmap,tt.emissivemap,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.gradientmap,tt.fog,tt.lights,{emissive:{value:new De(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Jn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,tt.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Jn([tt.points,tt.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Jn([tt.common,tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Jn([tt.common,tt.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Jn([tt.common,tt.bumpmap,tt.normalmap,tt.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Jn([tt.sprite,tt.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Et}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distance:{uniforms:Jn([tt.common,tt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distance_vert,fragmentShader:Pt.distance_frag},shadow:{uniforms:Jn([tt.lights,tt.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};ts.physical={uniforms:Jn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Et},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Et},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Et},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Et},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Et},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Et}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var _h={r:0,b:0,g:0},Vx=new Nt,zp=new Et;zp.set(-1,0,0,0,1,0,0,0,1);function Wx(n,e,t,i,s,r){let a=new De(0),o=s===!0?0:1,l,c,f=null,d=0,u=null,p=new WeakMap,g=null;function _(b){let E=b.isScene===!0?b.background:null;if(E&&E.isTexture){let m=E.mapping;(m===bs||m===Ws||m===No||m===Uo)&&b.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(b):E=e.get(E)}return E}function x(b){let E=b.background,m=p.get(b);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(b,m));let S=b.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==S){let L=E.image;if(!(L&&(E.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new tf(n)),m.renderTarget=g.fromTexture(E,S,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function h(b){let E=!1,m=_(b);m===null?T(a,o):m&&m.isColor&&(T(m,1),E=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(b,E){let m=_(E);m&&m.isCubeTexture?(c===void 0&&(c=new ze(new Rn(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Er(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,L,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vx.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zp),c.material.toneMapped=Ot.getTransfer(m.colorSpace)!==Jt,(f!==m||d!==m.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=m,d=m.version,u=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ze(new Yt(2,2),new Qt({name:"BackgroundMaterial",uniforms:Er(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Ot.getTransfer(m.colorSpace)!==Jt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||d!==m.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=m,d=m.version,u=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function T(b,E){b.getRGB(_h,Ju(n)),t.buffers.color.setClear(_h.r,_h.g,_h.b,E,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(b,E=1){a.set(b),o=E,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,T(a,o)},render:h,addToRenderList:M,dispose:y}}function Xx(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(U,D,I,O,G){let P=!1,F=d(U,O,I,D);r!==F&&(r=F,c(r.object)),P=p(U,O,I,G),P&&g(U,O,I,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(P||a)&&(a=!1,y(U,D,I,O),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function f(U){return n.deleteVertexArray(U)}function d(U,D,I,O){let G=O.wireframe===!0,P=i[D.id];P===void 0&&(P={},i[D.id]=P);let F=U.isInstancedMesh===!0?U.id:0,K=P[F];K===void 0&&(K={},P[F]=K);let X=K[I.id];X===void 0&&(X={},K[I.id]=X);let Q=X[G];return Q===void 0&&(Q=u(l()),X[G]=Q),Q}function u(U){let D=[],I=[],O=[];for(let G=0;G<t;G++)D[G]=0,I[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:O,object:U,attributes:{},index:null}}function p(U,D,I,O){let G=r.attributes,P=D.attributes,F=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let oe=G[X],le=P[X];if(le===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(le=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(le=U.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;F++}return r.attributesNum!==F||r.index!==O}function g(U,D,I,O){let G={},P=D.attributes,F=0,K=I.getAttributes();for(let X in K)if(K[X].location>=0){let oe=P[X];oe===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(oe=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(oe=U.instanceColor));let le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),G[X]=le,F++}r.attributes=G,r.attributesNum=F,r.index=O}function _(){let U=r.newAttributes;for(let D=0,I=U.length;D<I;D++)U[D]=0}function x(U){h(U,0)}function h(U,D){let I=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;I[U]=1,O[U]===0&&(n.enableVertexAttribArray(U),O[U]=1),G[U]!==D&&(n.vertexAttribDivisor(U,D),G[U]=D)}function M(){let U=r.newAttributes,D=r.enabledAttributes;for(let I=0,O=D.length;I<O;I++)D[I]!==U[I]&&(n.disableVertexAttribArray(I),D[I]=0)}function T(U,D,I,O,G,P,F){F===!0?n.vertexAttribIPointer(U,D,I,G,P):n.vertexAttribPointer(U,D,I,O,G,P)}function y(U,D,I,O){_();let G=O.attributes,P=I.getAttributes(),F=D.defaultAttributeValues;for(let K in P){let X=P[K];if(X.location>=0){let Q=G[K];if(Q===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let oe=Q.normalized,le=Q.itemSize,be=e.get(Q);if(be===void 0)continue;let ee=be.buffer,ue=be.type,_e=be.bytesPerElement,Ie=ue===n.INT||ue===n.UNSIGNED_INT||Q.gpuType===Lc;if(Q.isInterleavedBufferAttribute){let Ce=Q.data,ke=Ce.isInterleavedBuffer===!0?Ce.stride:Ce.itemSize,ht=Q.offset;if(Ce.isInstancedInterleavedBuffer||Ce.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)h(X.location+$,Ce.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let $=0;$<X.locationSize;$++)x(X.location+$);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let $=0;$<X.locationSize;$++)T(X.location+$,le/X.locationSize,ue,oe,ke*_e,(ht+le/X.locationSize*$)*_e,Ie)}else{if(Q.isInstancedBufferAttribute){for(let Ce=0;Ce<X.locationSize;Ce++)h(X.location+Ce,Q.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let Ce=0;Ce<X.locationSize;Ce++)x(X.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ce=0;Ce<X.locationSize;Ce++)T(X.location+Ce,le/X.locationSize,ue,oe,le*_e,le/X.locationSize*Ce*_e,Ie)}}else if(F!==void 0){let oe=F[K];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(X.location,oe);break;case 3:n.vertexAttrib3fv(X.location,oe);break;case 4:n.vertexAttrib4fv(X.location,oe);break;default:n.vertexAttrib1fv(X.location,oe)}}}}M()}function b(){L();for(let U in i){let D=i[U];for(let I in D){let O=D[I];for(let G in O){let P=O[G];for(let F in P)f(P[F].object),delete P[F];delete O[G]}}delete i[U]}}function E(U){if(i[U.id]===void 0)return;let D=i[U.id];for(let I in D){let O=D[I];for(let G in O){let P=O[G];for(let F in P)f(P[F].object),delete P[F];delete O[G]}}delete i[U.id]}function m(U){for(let D in i){let I=i[D];for(let O in I){let G=I[O];if(G[U.id]===void 0)continue;let P=G[U.id];for(let F in P)f(P[F].object),delete P[F];delete G[U.id]}}}function S(U){for(let D in i){let I=i[D],O=U.isInstancedMesh===!0?U.id:0,G=I[O];if(G!==void 0){for(let P in G){let F=G[P];for(let K in F)f(F[K].object),delete F[K];delete G[P]}delete I[O],Object.keys(I).length===0&&delete i[D]}}}function L(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:C,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:x,disableUnusedAttributes:M}}function qx(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),t.update(c,i,f))}function o(l,c,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Yx(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Oi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let S=m===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==ri&&m!==ii&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",f=l(c);f!==c&&(mt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:y,maxSamples:b,samples:E}}function Zx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Li,o=new Et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,_=d.clipIntersection,x=d.clipShadows,h=n.get(d);if(!s||g===null||g.length===0||r&&!x)r?f(null):c();else{let M=r?0:i,T=M*4,y=h.clippingState||null;l.value=y,y=f(g,u,T,p);for(let b=0;b!==T;++b)y[b]=t[b];h.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let _=d!==null?d.length:0,x=null;if(_!==0){if(x=l.value,g!==!0||x===null){let h=p+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(x===null||x.length<h)&&(x=new Float32Array(h));for(let T=0,y=p;T!==_;++T,y+=4)a.copy(d[T]).applyMatrix4(M,o),a.normal.toArray(x,y),x[y+3]=a.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,x}}var Mp=256,Jx=3,$x=20,kp=256,Gp=16,Kx=3,Qx=new W,jx=new De,Ma=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=Qx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);t>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(jx));let x=new ga(i,s,f);return x.position.copy(o),x.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=g,e.background=_,t>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mp,Go(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Ws?this._setSize(e.image.length===0?Mp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Mh(e,!1,!1),i=Math.log2(e)-Jx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=e_(),this._integrationMaterial=t_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Gp);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Kx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(kp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function e_(){return Sa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kp}u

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
	`)}function t_(){return Sa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gp}},`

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
	`)}function n_(){return Sa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function i_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===No||p===Uo)if(e.has(u)){let g=e.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Xo(g.height);return _.fromEquirectangularTexture(n,u),e.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,g=p===No||p===Uo,_=p===bs||p===Ws;if(g||_){let x=t.get(u),h=x!==void 0?x.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==h)return i===null&&(i=new Ma(n)),x=g?i.fromEquirectangular(u,x):i.fromCubemap(u,x),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),x.texture;if(x!==void 0)return x.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Ma(n)),x=g?i.fromEquirectangular(u):i.fromCubemap(u),x.texture.pmremVersion=u.pmremVersion,t.set(u,x),u.addEventListener("dispose",f),x.texture):null}}}return u}function o(u,p){return p===No?u.mapping=bs:p===Uo&&(u.mapping=Ws),u}function l(u){let p=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&p++;return p===g}function c(u){let p=u.target;p.removeEventListener("dispose",c);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function s_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&Xi("WebGLRenderer: "+i+" extension not supported."),s}}}function r_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let x in g.attributes)e.remove(g.attributes[x]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function f(g){let _=g.attributes;for(let x in _)e.update(_[x],n.ARRAY_BUFFER)}function d(g){let _=g.index,x=g.attributes.position,h=0;if(x===void 0)return;let M=_!==null?_.count:x.count-1,T=x.count>=65535?fr:ur,y=new T(Math.ceil(M/3)*6,1),b=y.array;if(_!==null){let m=_.array;h=_.version;for(let S=0,L=0;S<M;S+=3){let C=m[S+0],U=m[S+1],D=m[S+2];b[L++]=C,b[L++]=U,b[L++]=U,b[L++]=D,b[L++]=D,b[L++]=C}}else{h=x.version;for(let m=0,S=0;m<M;m+=3){let L=m+0,C=m+1,U=m+2;b[S++]=L,b[S++]=C,b[S++]=C,b[S++]=U,b[S++]=U,b[S++]=L}}y.version=h;let E=r.get(g);E&&e.remove(E),r.set(g,y)}function u(g){let _=r.get(g);if(_){let x=g.index;x!==null&&_.version<x.version&&d(g)}else d(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function a_(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function c(d,u,p){p!==0&&(n.drawElementsInstanced(i,u,r,d*a,p),t.update(u,i,p))}function f(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,p);let _=0;for(let x=0;x<p;x++)_+=u[x];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function o_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function l_(n,e,t){let i=new WeakMap,s=new rn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let L=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let y=o.attributes.position.count*T,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*b*4*d),m=new so(E,y,b,d);m.type=ii,m.needsUpdate=!0;let S=T*4;for(let C=0;C<d;C++){let U=x[C],D=h[C],I=M[C],O=y*b*4*C;for(let G=0;G<U.count;G++){let P=G*S;p===!0&&(s.fromBufferAttribute(U,G),E[O+P+0]=s.x,E[O+P+1]=s.y,E[O+P+2]=s.z,E[O+P+3]=0),g===!0&&(s.fromBufferAttribute(D,G),E[O+P+4]=s.x,E[O+P+5]=s.y,E[O+P+6]=s.z,E[O+P+7]=0),_===!0&&(s.fromBufferAttribute(I,G),E[O+P+8]=s.x,E[O+P+9]=s.y,E[O+P+10]=s.z,E[O+P+11]=I.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new Se(y,b)},i.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function c_(n,e,t,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==f&&(e.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:a,dispose:o}}var h_={[Ro]:"LINEAR_TONE_MAPPING",[Co]:"REINHARD_TONE_MAPPING",[Io]:"CINEON_TONE_MAPPING",[Po]:"ACES_FILMIC_TONE_MAPPING",[Do]:"AGX_TONE_MAPPING",[Mr]:"NEUTRAL_TONE_MAPPING",[Lo]:"CUSTOM_TONE_MAPPING"};function u_(n,e,t,i,s,r){let a=new bn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new _t;f.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new nt([0,2,0,0,2,0],2));let d=new pa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(f,d),p=new _r(-1,1,1,-1,0,1),g=null,_=null,x=!1,h,M=null,T=[],y=!1,b=performance.now();this.setSize=function(E,m){a.setSize(E,m),o!==null&&o.setSize(E,m),l!==null&&l.setSize(E,m);for(let S=0;S<T.length;S++){let L=T[S];L.setSize&&L.setSize(E,m)}},this.setEffects=function(E){T=E,y=T.length>0&&T[0].isRenderPass===!0;let m=a.width,S=a.height;T.length>0&&o===null&&(o=new bn(m,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(m,S,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&T.some(C=>C.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new vs(m,S),r===!0&&(c.format=ji,c.type=br)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let C=0;C<T.length;C++){let U=T[C];U.setSize&&U.setSize(m,S),L&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(E,m){if(x||E.toneMapping===Qi&&T.length===0)return!1;if(M=m,m!==null){let S=m.width,L=m.height;(a.width!==S||a.height!==L)&&this.setSize(S,L)}return y===!1&&E.setRenderTarget(a),h=E.toneMapping,E.toneMapping=Qi,!0},this.hasRenderPass=function(){return y},this.end=function(E){E.toneMapping=h,x=!0;let m=performance.now(),S=(m-b)/1e3;b=m;let L=a,C=o;for(let U=0;U<T.length;U++){let D=T[U];D.enabled!==!1&&(D.render(E,C,L,S),D.needsSwap!==!1&&(L=C,C=C===o?l:o))}if(g!==E.outputColorSpace||_!==E.toneMapping){g=E.outputColorSpace,_=E.toneMapping,d.defines={},Ot.getTransfer(g)===Jt&&(d.defines.SRGB_TRANSFER="");let U=h_[_];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,E.setRenderTarget(M),E.render(u,p),M=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var Vp=new An,Wp=new vs(1,1),Xp=new fo(1),qp=new so,Yp=new lc,Zp=new uo,Sp=[],bp=[],Ep=new Float32Array(16),Tp=new Float32Array(9),wp=new Float32Array(4);function ba(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Sp[s];if(r===void 0&&(r=new Float32Array(s),Sp[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Un(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Fn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function bh(n,e){let t=bp[e];t===void 0&&(t=new Int32Array(e),bp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function f_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function d_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2fv(this.addr,e),Fn(t,e)}}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;n.uniform3fv(this.addr,e),Fn(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4fv(this.addr,e),Fn(t,e)}}function g_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;wp.set(i),n.uniformMatrix2fv(this.addr,!1,wp),Fn(t,i)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;Tp.set(i),n.uniformMatrix3fv(this.addr,!1,Tp),Fn(t,i)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Un(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,i))return;Ep.set(i),n.uniformMatrix4fv(this.addr,!1,Ep),Fn(t,i)}}function v_(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2iv(this.addr,e),Fn(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3iv(this.addr,e),Fn(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4iv(this.addr,e),Fn(t,e)}}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;n.uniform2uiv(this.addr,e),Fn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;n.uniform3uiv(this.addr,e),Fn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;n.uniform4uiv(this.addr,e),Fn(t,e)}}function Eh(n){return n.version===0&&(n.compareFunction=Gu,n.needsUpdate=!0),n}function A_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Eh(Wp):r=Vp,t.setTexture2D(e||r,s)}function R_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Yp,s)}function C_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Eh(Xp):r=Zp,t.setTextureCube(e||r,s)}function I_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||qp,s)}function P_(n){switch(n){case 5126:return f_;case 35664:return d_;case 35665:return p_;case 35666:return m_;case 35674:return g_;case 35675:return x_;case 35676:return __;case 5124:case 35670:return v_;case 35667:case 35671:return y_;case 35668:case 35672:return M_;case 35669:case 35673:return S_;case 5125:return b_;case 36294:return E_;case 36295:return T_;case 36296:return w_;case 35678:case 36198:case 36298:case 36306:case 35682:return A_;case 35679:case 36299:case 36307:return R_;case 35680:case 36300:case 36308:case 36293:return C_;case 36289:case 36303:case 36311:case 36292:return I_}}function L_(n,e){n.uniform1fv(this.addr,e)}function D_(n,e){let t=ba(e,this.size,2);n.uniform2fv(this.addr,t)}function N_(n,e){let t=ba(e,this.size,3);n.uniform3fv(this.addr,t)}function U_(n,e){let t=ba(e,this.size,4);n.uniform4fv(this.addr,t)}function F_(n,e){let t=ba(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B_(n,e){let t=ba(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function O_(n,e){let t=ba(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H_(n,e){n.uniform1iv(this.addr,e)}function z_(n,e){n.uniform2iv(this.addr,e)}function k_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function V_(n,e){n.uniform1uiv(this.addr,e)}function W_(n,e){n.uniform2uiv(this.addr,e)}function X_(n,e){n.uniform3uiv(this.addr,e)}function q_(n,e){n.uniform4uiv(this.addr,e)}function Y_(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Eh(Wp):a=Vp;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Z_(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Yp,r[a])}function J_(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Eh(Xp):a=Zp;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $_(n,e,t){let i=this.cache,s=e.length,r=bh(t,s);Un(i,r)||(n.uniform1iv(this.addr,r),Fn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||qp,r[a])}function K_(n){switch(n){case 5126:return L_;case 35664:return D_;case 35665:return N_;case 35666:return U_;case 35674:return F_;case 35675:return B_;case 35676:return O_;case 5124:case 35670:return H_;case 35667:case 35671:return z_;case 35668:case 35672:return k_;case 35669:case 35673:return G_;case 5125:return V_;case 36294:return W_;case 36295:return X_;case 36296:return q_;case 35678:case 36198:case 36298:case 36306:case 35682:return Y_;case 35679:case 36299:case 36307:return Z_;case 35680:case 36300:case 36308:case 36293:return J_;case 36289:case 36303:case 36311:case 36292:return $_}}var nf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=P_(t.type)}},sf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K_(t.type)}},rf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Ap(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){let i=n.name,s=i.length;for(ju.lastIndex=0;;){let r=ju.exec(i),a=ju.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ap(t,c===void 0?new nf(o,n,e):new sf(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new rf(o),Ap(t,d)),t=d}}}var ya=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Q_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rp(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var j_=37297,ev=0;function tv(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Cp=new Et;function nv(n){Ot._getMatrix(Cp,Ot.workingColorSpace,n);let e=`mat3( ${Cp.elements.map(t=>t.toFixed(4))} )`;switch(Ot.getTransfer(n)){case to:return[e,"LinearTransferOETF"];case Jt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ip(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+tv(n.getShaderSource(e),o)}else return r}function iv(n,e){let t=nv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sv={[Ro]:"Linear",[Co]:"Reinhard",[Io]:"Cineon",[Po]:"ACESFilmic",[Do]:"AgX",[Mr]:"Neutral",[Lo]:"Custom"};function rv(n,e){let t=sv[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vh=new W;function av(){Ot.getLuminanceCoefficients(vh);let n=vh.x.toFixed(4),e=vh.y.toFixed(4),t=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function lv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function cv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Wo(n){return n!==""}function Pp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hv=/^[ \t]*#include +<([\w\d./]+)>/gm;function af(n){return n.replace(hv,uv)}function uv(n,e){let t=Pt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return af(t)}var fv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dp(n){return n.replace(fv,dv)}function dv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Np(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var pv={[vr]:"SHADOWMAP_TYPE_PCF",[xa]:"SHADOWMAP_TYPE_VSM"};function mv(n){return pv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gv={[Ws]:"ENVMAP_MODE_REFRACTION"};function xv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":gv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _v={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[Jd]:"ENVMAP_BLENDING_MIX",[$d]:"ENVMAP_BLENDING_ADD"};function vv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":_v[n.combine]||"ENVMAP_BLENDING_NONE"}function yv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=mv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=xv(t),d=vv(t),u=ov(t),p=lv(r),g=s.createProgram(),_,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wo).join(`
`),_.length>0&&(_+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Wo).join(`
`),x.length>0&&(x+=`
`)):(_=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),x=[Np(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qi?"#define TONE_MAPPING":"",t.toneMapping!==Qi?Pt.tonemapping_pars_fragment:"",t.toneMapping!==Qi?rv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,iv("linearToOutputTexel",t.outputColorSpace),av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),a=af(a),a=Pp(a,t),a=Lp(a,t),o=af(o),o=Pp(o,t),o=Lp(o,t),a=Dp(a),o=Dp(o),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,x=["#define varying in",t.glslVersion===Wu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=h+_+a,T=h+x+o,y=Rp(s,s.VERTEX_SHADER,M),b=Rp(s,s.FRAGMENT_SHADER,T);s.attachShader(g,y),s.attachShader(g,b),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",D=s.getShaderInfoLog(y)||"",I=s.getShaderInfoLog(b)||"",O=U.trim(),G=D.trim(),P=I.trim(),F=!0,K=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,b);else{let X=Ip(s,y,"vertex"),Q=Ip(s,b,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+Q)}else O!==""?mt("WebGLProgram: Program Info Log:",O):(G===""||P==="")&&(K=!1);K&&(C.diagnostics={runnable:F,programLog:O,vertexShader:{log:G,prefix:_},fragmentShader:{log:P,prefix:x}})}s.deleteShader(y),s.deleteShader(b),m=new ya(s,g),S=cv(s,g)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,j_)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ev++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var Mv=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new lf(e),t.set(e,i)),i}},lf=class{constructor(e){this.id=Mv++,this.code=e,this.usedTimes=0}};function Sv(n){return n===Xs||n===zo||n===ko}function bv(n,e,t,i,s,r){let a=new ro,o=new of,l=new Set,c=[],f=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,S,L,C,U,D){let I=C.fog,O=U.geometry,G=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,P=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,F=e.get(m.envMap||G,P),K=u[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&mt("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let Q=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,oe=Q!==void 0?Q.length:0,le=0;O.morphAttributes.position!==void 0&&(le=1),O.morphAttributes.normal!==void 0&&(le=2),O.morphAttributes.color!==void 0&&(le=3);let be,ee,ue,_e;if(K){let Je=ts[K];be=Je.vertexShader,ee=Je.fragmentShader}else{be=m.vertexShader,ee=m.fragmentShader;let Je=o.getVertexShaderStage(m),At=o.getFragmentShaderStage(m);o.update(m,Je,At),ue=Je.id,_e=At.id}let Ie=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,ht=U.isBatchedMesh===!0,$=!!m.map,Y=!!m.matcap,ce=!!F,j=ce&&F.isPMREMTexture===!0,Z=!!m.aoMap,k=!!m.lightMap,se=!!m.bumpMap&&m.wireframe===!1,J=!!m.normalMap,re=!!m.displacementMap,he=!!m.emissiveMap,Me=!!m.metalnessMap,Be=!!m.roughnessMap,rt=m.anisotropy>0,ae=m.clearcoat>0,en=m.diffuseRoughness>0,Rt=m.dispersion>0,tn=m.retroreflectivity>0,He=m.iridescence>0,hn=m.sheen>0,Qe=m.transmission>0,je=rt&&!!m.anisotropyMap,B=ae&&!!m.clearcoatMap,R=ae&&!!m.clearcoatNormalMap,de=ae&&!!m.clearcoatRoughnessMap,Fe=en&&!!m.diffuseRoughnessMap,me=He&&!!m.iridescenceMap,We=He&&!!m.iridescenceThicknessMap,qe=hn&&!!m.sheenColorMap,Ee=hn&&!!m.sheenRoughnessMap,Ae=!!m.specularMap,Xe=!!m.specularColorMap,at=!!m.specularIntensityMap,ne=Qe&&!!m.transmissionMap,Te=Qe&&!!m.thicknessMap,Le=!!m.gradientMap,Oe=!!m.alphaMap,Ye=m.alphaTest>0,Ze=!!m.alphaHash,gt=!!m.extensions,Ne=Qi;m.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&(Ne=n.toneMapping);let wt=j?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,lt={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:be,fragmentShader:ee,defines:m.defines,customVertexShaderID:ue,customFragmentShaderID:_e,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:ht,batchingColor:ht&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Ie===null?n.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:Ot.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$,matcap:Y,envMap:ce,envMapMode:ce&&F.mapping,envMapPMREM:j,envMapMaxLod:j?wt.length-1:null,envMapSize:j?wt[0].width:null,aoMap:Z,lightMap:k,bumpMap:se,normalMap:J,displacementMap:re,emissiveMap:he,normalMapObjectSpace:J&&m.normalMapType===jd,normalMapTangentSpace:J&&m.normalMapType===mh,packedNormalMap:J&&m.normalMapType===mh&&Sv(m.normalMap.format),metalnessMap:Me,roughnessMap:Be,anisotropy:rt,anisotropyMap:je,clearcoat:ae,clearcoatMap:B,clearcoatNormalMap:R,clearcoatRoughnessMap:de,diffuseRoughness:en,diffuseRoughnessMap:Fe,dispersion:Rt,retroreflection:tn,iridescence:He,iridescenceMap:me,iridescenceThicknessMap:We,sheen:hn,sheenColorMap:qe,sheenRoughnessMap:Ee,specularMap:Ae,specularColorMap:Xe,specularIntensityMap:at,transmission:Qe,transmissionMap:ne,thicknessMap:Te,gradientMap:Le,opaque:m.transparent===!1&&m.blending===_a&&m.alphaToCoverage===!1,alphaMap:Oe,alphaTest:Ye,alphaHash:Ze,combine:m.combine,mapUv:$&&p(m.map.channel),aoMapUv:Z&&p(m.aoMap.channel),lightMapUv:k&&p(m.lightMap.channel),bumpMapUv:se&&p(m.bumpMap.channel),normalMapUv:J&&p(m.normalMap.channel),displacementMapUv:re&&p(m.displacementMap.channel),emissiveMapUv:he&&p(m.emissiveMap.channel),metalnessMapUv:Me&&p(m.metalnessMap.channel),roughnessMapUv:Be&&p(m.roughnessMap.channel),anisotropyMapUv:je&&p(m.anisotropyMap.channel),clearcoatMapUv:B&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Fe&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:me&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:We&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(m.sheenRoughnessMap.channel),specularMapUv:Ae&&p(m.specularMap.channel),specularColorMapUv:Xe&&p(m.specularColorMap.channel),specularIntensityMapUv:at&&p(m.specularIntensityMap.channel),transmissionMapUv:ne&&p(m.transmissionMap.channel),thicknessMapUv:Te&&p(m.thicknessMap.channel),alphaMapUv:Oe&&p(m.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(J||rt),vertexNormals:!!O.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&($||Oe),fog:!!I,useFog:m.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||O.attributes.normal===void 0&&J===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ce,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:le,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Je=>Je.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ne,decodeVideoTexture:$&&m.map.isVideoTexture===!0&&Ot.getTransfer(m.map.colorSpace)===Jt,decodeVideoTextureEmissive:he&&m.emissiveMap.isVideoTexture===!0&&Ot.getTransfer(m.emissiveMap.colorSpace)===Jt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ht,flipSided:m.side===Pn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:gt&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&m.extensions.multiDraw===!0||ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return lt.vertexUv1s=l.has(1),lt.vertexUv2s=l.has(2),lt.vertexUv3s=l.has(3),l.clear(),lt}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)S.push(L),S.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(x(S,m),h(S,m)),S.push(m.customProgramCacheKey),S.join()}function x(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function h(m,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let S=u[m.type],L;if(S){let C=ts[S];L=ws.clone(C.uniforms)}else L=m.uniforms;return L}function T(m,S){let L=f.get(S);return L!==void 0?++L.usedTimes:(L=new yv(n,S,m,s),c.push(L),f.set(S,L)),L}function y(m){if(--m.usedTimes===0){let S=c.indexOf(m);c[S]=c[c.length-1],c.pop(),f.delete(m.cacheKey),m.destroy()}}function b(m){o.remove(m)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:T,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function Ev(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Tv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Up(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fp(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,_,x,h){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:x,group:h},n[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=x,M.group=h),e++,M}function l(u,p,g,_,x,h,M){M.reversedDepth===!0&&(x=-x);let T=o(u,p,g,_,x,h);g.transmission>0?i.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(u,p,g,_,x,h){let M=o(u,p,g,_,x,h);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):t.unshift(M)}function f(u,p){t.length>1&&t.sort(u||Tv),i.length>1&&i.sort(p||Up),s.length>1&&s.sort(p||Up)}function d(){for(let u=e,p=n.length;u<p;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function wv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Fp,n.set(i,[a])):s>=r.length?(a=new Fp,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Av(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new De};break;case"SpotLight":t={position:new W,direction:new W,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Rv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Cv=0;function Iv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Pv(n){let e=new Av,t=Rv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Nt,a=new Nt;function o(c){let f=0,d=0,u=0,p=0,g=0,_=0,x=0,h=0,M=0,T=0,y=0,b=0,E=0,m=0,S=0,L=0;c.sort(Iv);for(let U=0,D=c.length;U<D;U++){let I=c[U],O=I.color,G=I.intensity,P=I.distance,F=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Xs?F=I.shadow.map.texture:F=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)f+=O.r*G,d+=O.g*G,u+=O.b*G;else if(I.isSunLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Q=t.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=F;let oe=X.getViewportCount();for(let le=0;le<oe;le++)i.sunShadowMatrix[_+le]=X.getMatrix(le),i.sunShadowCascade[_+le]=X._cascadeData[le];_+=oe,g++}i.sun[p]=K,p++}else if(I.isDirectionalLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let X=I.shadow,Q=t.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.directionalShadow[x]=Q,i.directionalShadowMap[x]=F,i.directionalShadowMatrix[x]=I.shadow.matrix,b++}i.directional[x]=K,x++}else if(I.isSpotLight){let K=e.get(I);K.position.setFromMatrixPosition(I.matrixWorld),K.color.copy(O).multiplyScalar(G),K.distance=P,K.coneCos=Math.cos(I.angle),K.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),K.decay=I.decay,i.spot[M]=K;let X=I.shadow;if(I.map&&(i.spotLightMap[S]=I.map,S++,X.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[M]=X.matrix,I.castShadow){let Q=t.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=F,m++}M++}else if(I.isRectAreaLight){let K=e.get(I);K.color.copy(O).multiplyScalar(G),K.halfWidth.set(I.width*.5,0,0),K.halfHeight.set(0,I.height*.5,0),i.rectArea[T]=K,T++}else if(I.isPointLight){let K=e.get(I);if(K.color.copy(I.color).multiplyScalar(I.intensity),K.distance=I.distance,K.decay=I.decay,I.castShadow){let X=I.shadow,Q=t.get(I);Q.shadowIntensity=X.intensity,Q.shadowBias=X.bias,Q.shadowNormalBias=X.normalBias,Q.shadowRadius=X.radius,Q.shadowMapSize=X.mapSize,Q.shadowCameraNear=X.camera.near,Q.shadowCameraFar=X.camera.far,i.pointShadow[h]=Q,i.pointShadowMap[h]=F,i.pointShadowMatrix[h]=I.shadow.matrix,E++}i.point[h]=K,h++}else if(I.isHemisphereLight){let K=e.get(I);K.skyColor.copy(I.color).multiplyScalar(G),K.groundColor.copy(I.groundColor).multiplyScalar(G),i.hemi[y]=K,y++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=tt.LTC_FLOAT_1,i.rectAreaLTC2=tt.LTC_FLOAT_2):(i.rectAreaLTC1=tt.LTC_HALF_1,i.rectAreaLTC2=tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let C=i.hash;(C.sunLength!==p||C.directionalLength!==x||C.pointLength!==h||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==y||C.numSunShadows!==g||C.numDirectionalShadows!==b||C.numPointShadows!==E||C.numSpotShadows!==m||C.numSpotMaps!==S)&&(i.sun.length=p,i.directional.length=x,i.spot.length=M,i.rectArea.length=T,i.point.length=h,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-L,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=L,C.sunLength=p,C.directionalLength=x,C.pointLength=h,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=y,C.numSunShadows=g,C.numDirectionalShadows=b,C.numPointShadows=E,C.numSpotShadows=m,C.numSpotMaps=S,i.version=Cv++)}function l(c,f){let d=0,u=0,p=0,g=0,_=0,x=0,h=f.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let y=c[M];if(y.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),d++}else if(y.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),u++}else if(y.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(h),g++}else if(y.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),a.identity(),r.copy(y.matrixWorld),r.premultiply(h),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let b=i.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(h),p++}else if(y.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(h),x++}}}return{setup:o,setupView:l,state:i}}function Bp(n){let e=new Pv(n),t=[],i=[],s=[];function r(d){f.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function l(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(t,d)}let f={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Lv(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bp(n),e.set(s,[o])):r>=a.length?(o=new Bp(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Dv=`void main() {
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
}`,Uv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Fv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Op=new Nt,Vo=new W,ef=new W;function Bv(n,e,t){let i=new Os,s=new Se,r=new Se,a=new rn,o=new _c,l=new vc,c={},f=t.maxTextureSize,d={[Vs]:Pn,[Pn]:Vs,[Ht]:Ht},u=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:Dv,fragmentShader:Nv}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new _t;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(g,u),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let h=this.type;this.render=function(E,m,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Id&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let L=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),D=n.state;D.setBlending(Ss),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let I=h!==this.type;I&&m.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(G=>G.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,G=E.length;O<G;O++){let P=E[O],F=P.shadow;if(F===void 0){mt("WebGLShadowMap:",P,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let K=F.getFrameExtents();s.multiply(K),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/K.y),s.y=r.y*K.y,F.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=X,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===xa){if(P.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bn(s.x,s.y,{format:Xs,type:Cn,minFilter:kn,magFilter:kn,generateMipmaps:!1}),F.map.texture.name=P.name+".shadowMap",F.map.depthTexture=new vs(s.x,s.y,ii),F.map.depthTexture.name=P.name+".shadowMapDepth",F.map.depthTexture.format=Yi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn}else P.isPointLight?(F.map=new Xo(s.x),F.map.depthTexture=new fo(s.x,Bi)):(F.map=new bn(s.x,s.y),F.map.depthTexture=new vs(s.x,s.y,Bi)),F.map.depthTexture.name=P.name+".shadowMap",F.map.depthTexture.format=Yi,this.type===vr?(F.map.depthTexture.compareFunction=X?ku:zu,F.map.depthTexture.minFilter=kn,F.map.depthTexture.magFilter=kn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Sn,F.map.depthTexture.magFilter=Sn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Q=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();P.isPointLight!==!0&&F.updateMatrices(P,S);let oe=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let le=0;le<Q;le++){let be=F.getCamera(le);if(P.isPointLight){let ee=F.camera,ue=F.matrix,_e=P.distance||ee.far;_e!==ee.far&&(ee.far=_e,ee.updateProjectionMatrix()),Vo.setFromMatrixPosition(P.matrixWorld),ee.position.copy(Vo),ef.copy(ee.position),ef.add(Uv[le]),ee.up.copy(Fv[le]),ee.lookAt(ef),ee.updateMatrixWorld(),ue.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Op.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Op,ee.coordinateSystem,ee.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,le),n.clear();else{le===0&&(n.setRenderTarget(F.map),n.clear());let ee=F.getViewport(le);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),D.viewport(a)}i=F.getFrustum(le),y(m,S,be,P,oe,this.type)}F.isPointLightShadow!==!0&&this.type===xa&&M(F,S),F.needsUpdate=!1}h=this.type,x.needsUpdate=!1,n.setRenderTarget(L,C,U)};function M(E,m){let S=e.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(s.x,s.y,{format:Xs,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(m,null,S,u,_,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(m,null,S,p,_,null)}function T(E,m,S,L){let C=null,U=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)C=U;else if(C=S.isPointLight===!0?l:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let D=C.uuid,I=m.uuid,O=c[D];O===void 0&&(O={},c[D]=O);let G=O[I];G===void 0&&(G=C.clone(),O[I]=G,m.addEventListener("dispose",b)),C=G}if(C.visible=m.visible,C.wireframe=m.wireframe,L===xa?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:d[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let D=n.properties.get(C);D.light=S}return C}function y(E,m,S,L,C,U){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&U===xa)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let O=e.update(E),G=E.material;if(Array.isArray(G)){let P=O.groups;for(let F=0,K=P.length;F<K;F++){let X=P[F],Q=G[X.materialIndex];if(Q&&Q.visible){let oe=T(E,Q,L,U);E.onBeforeShadow(n,E,m,S,O,oe,X),n.renderBufferDirect(S,null,O,oe,E,X),E.onAfterShadow(n,E,m,S,O,oe,X)}}}else if(G.visible){let P=T(E,G,L,U);E.onBeforeShadow(n,E,m,S,O,P,null),n.renderBufferDirect(S,null,O,P,E,null),E.onAfterShadow(n,E,m,S,O,P,null)}}let I=E.children;for(let O=0,G=I.length;O<G;O++)y(I[O],m,S,L,C,U)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],C=E.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}function Ov(n,e){function t(){let ne=!1,Te=new rn,Le=null,Oe=new rn(0,0,0,0);return{setMask:function(Ye){Le!==Ye&&!ne&&(n.colorMask(Ye,Ye,Ye,Ye),Le=Ye)},setLocked:function(Ye){ne=Ye},setClear:function(Ye,Ze,gt,Ne,wt){wt===!0&&(Ye*=Ne,Ze*=Ne,gt*=Ne),Te.set(Ye,Ze,gt,Ne),Oe.equals(Te)===!1&&(n.clearColor(Ye,Ze,gt,Ne),Oe.copy(Te))},reset:function(){ne=!1,Le=null,Oe.set(-1,0,0,0)}}}function i(){let ne=!1,Te=!1,Le=null,Oe=null,Ye=null;return{setReversed:function(Ze){if(Te!==Ze){let gt=e.get("EXT_clip_control");Ze?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),Te=Ze;let Ne=Ye;Ye=null,this.setClear(Ne)}},getReversed:function(){return Te},setTest:function(Ze){Ze?Ce(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(Ze){Le!==Ze&&!ne&&(n.depthMask(Ze),Le=Ze)},setFunc:function(Ze){if(Te&&(Ze=cp[Ze]),Oe!==Ze){switch(Ze){case Kl:n.depthFunc(n.NEVER);break;case Ql:n.depthFunc(n.ALWAYS);break;case jl:n.depthFunc(n.LESS);break;case jr:n.depthFunc(n.LEQUAL);break;case ec:n.depthFunc(n.EQUAL);break;case tc:n.depthFunc(n.GEQUAL);break;case nc:n.depthFunc(n.GREATER);break;case ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Oe=Ze}},setLocked:function(Ze){ne=Ze},setClear:function(Ze){Ye!==Ze&&(Ye=Ze,Te&&(Ze=1-Ze),n.clearDepth(Ze))},reset:function(){ne=!1,Le=null,Oe=null,Ye=null,Te=!1}}}function s(){let ne=!1,Te=null,Le=null,Oe=null,Ye=null,Ze=null,gt=null,Ne=null,wt=null;return{setTest:function(lt){ne||(lt?Ce(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(lt){Te!==lt&&!ne&&(n.stencilMask(lt),Te=lt)},setFunc:function(lt,Je,At){(Le!==lt||Oe!==Je||Ye!==At)&&(n.stencilFunc(lt,Je,At),Le=lt,Oe=Je,Ye=At)},setOp:function(lt,Je,At){(Ze!==lt||gt!==Je||Ne!==At)&&(n.stencilOp(lt,Je,At),Ze=lt,gt=Je,Ne=At)},setLocked:function(lt){ne=lt},setClear:function(lt){wt!==lt&&(n.clearStencil(lt),wt=lt)},reset:function(){ne=!1,Te=null,Le=null,Oe=null,Ye=null,Ze=null,gt=null,Ne=null,wt=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,f={},d={},u={},p=new WeakMap,g=[],_=null,x=!1,h=null,M=null,T=null,y=null,b=null,E=null,m=null,S=new De(0,0,0),L=0,C=!1,U=null,D=null,I=null,O=null,G=null,P=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,K=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),F=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),F=K>=2);let Q=null,oe={},le=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),ee=new rn().fromArray(le),ue=new rn().fromArray(be);function _e(ne,Te,Le,Oe){let Ye=new Uint8Array(4),Ze=n.createTexture();n.bindTexture(ne,Ze),n.texParameteri(ne,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ne,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<Le;gt++)ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,Oe,0,n.RGBA,n.UNSIGNED_BYTE,Ye):n.texImage2D(Te+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ye);return Ze}let Ie={};Ie[n.TEXTURE_2D]=_e(n.TEXTURE_2D,n.TEXTURE_2D,1),Ie[n.TEXTURE_CUBE_MAP]=_e(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[n.TEXTURE_2D_ARRAY]=_e(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ie[n.TEXTURE_3D]=_e(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ce(n.DEPTH_TEST),a.setFunc(jr),J(!1),re(wu),Ce(n.CULL_FACE),k(Ss);function Ce(ne){f[ne]!==!0&&(n.enable(ne),f[ne]=!0)}function ke(ne){f[ne]!==!1&&(n.disable(ne),f[ne]=!1)}function ht(ne,Te){return ne===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===Te&&u[n.READ_FRAMEBUFFER]===Te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Te),u[n.DRAW_FRAMEBUFFER]=Te,u[n.READ_FRAMEBUFFER]=Te,!0):u[ne]===Te?!1:(n.bindFramebuffer(ne,Te),u[ne]=Te,!0)}function $(ne){return ne===n.FRAMEBUFFER&&(ne=n.DRAW_FRAMEBUFFER),u[ne]||null}function Y(ne,Te){let Le=g,Oe=!1;if(ne){Le=p.get(Te),Le===void 0&&(Le=[],p.set(Te,Le));let Ye=ne.textures;if(Le.length!==Ye.length||Le[0]!==n.COLOR_ATTACHMENT0){for(let Ze=0,gt=Ye.length;Ze<gt;Ze++)Le[Ze]=n.COLOR_ATTACHMENT0+Ze;Le.length=Ye.length,Oe=!0}}else Le[0]!==n.BACK&&(Le[0]=n.BACK,Oe=!0);Oe&&n.drawBuffers(Le)}function ce(ne){return _!==ne?(n.useProgram(ne),_=ne,!0):!1}let j={[yr]:n.FUNC_ADD,[Ld]:n.FUNC_SUBTRACT,[Dd]:n.FUNC_REVERSE_SUBTRACT};j[Nd]=n.MIN,j[Ud]=n.MAX;let Z={[Fd]:n.ZERO,[Bd]:n.ONE,[Od]:n.SRC_COLOR,[Cu]:n.SRC_ALPHA,[Wd]:n.SRC_ALPHA_SATURATE,[Gd]:n.DST_COLOR,[zd]:n.DST_ALPHA,[Hd]:n.ONE_MINUS_SRC_COLOR,[Iu]:n.ONE_MINUS_SRC_ALPHA,[Vd]:n.ONE_MINUS_DST_COLOR,[kd]:n.ONE_MINUS_DST_ALPHA,[Xd]:n.CONSTANT_COLOR,[qd]:n.ONE_MINUS_CONSTANT_COLOR,[Yd]:n.CONSTANT_ALPHA,[Zd]:n.ONE_MINUS_CONSTANT_ALPHA};function k(ne,Te,Le,Oe,Ye,Ze,gt,Ne,wt,lt){if(ne===Ss){x===!0&&(ke(n.BLEND),x=!1);return}if(x===!1&&(Ce(n.BLEND),x=!0),ne!==Pd){if(ne!==h||lt!==C){if((M!==yr||b!==yr)&&(n.blendEquation(n.FUNC_ADD),M=yr,b=yr),lt)switch(ne){case _a:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",ne);break}else switch(ne){case _a:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Au:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",ne);break}T=null,y=null,E=null,m=null,S.set(0,0,0),L=0,h=ne,C=lt}return}Ye=Ye||Te,Ze=Ze||Le,gt=gt||Oe,(Te!==M||Ye!==b)&&(n.blendEquationSeparate(j[Te],j[Ye]),M=Te,b=Ye),(Le!==T||Oe!==y||Ze!==E||gt!==m)&&(n.blendFuncSeparate(Z[Le],Z[Oe],Z[Ze],Z[gt]),T=Le,y=Oe,E=Ze,m=gt),(Ne.equals(S)===!1||wt!==L)&&(n.blendColor(Ne.r,Ne.g,Ne.b,wt),S.copy(Ne),L=wt),h=ne,C=!1}function se(ne,Te){ne.side===Ht?ke(n.CULL_FACE):Ce(n.CULL_FACE);let Le=ne.side===Pn;Te&&(Le=!Le),J(Le),ne.blending===_a&&ne.transparent===!1?k(Ss):k(ne.blending,ne.blendEquation,ne.blendSrc,ne.blendDst,ne.blendEquationAlpha,ne.blendSrcAlpha,ne.blendDstAlpha,ne.blendColor,ne.blendAlpha,ne.premultipliedAlpha),a.setFunc(ne.depthFunc),a.setTest(ne.depthTest),a.setMask(ne.depthWrite),r.setMask(ne.colorWrite);let Oe=ne.stencilWrite;o.setTest(Oe),Oe&&(o.setMask(ne.stencilWriteMask),o.setFunc(ne.stencilFunc,ne.stencilRef,ne.stencilFuncMask),o.setOp(ne.stencilFail,ne.stencilZFail,ne.stencilZPass)),Me(ne.polygonOffset,ne.polygonOffsetFactor,ne.polygonOffsetUnits),ne.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function J(ne){U!==ne&&(ne?n.frontFace(n.CW):n.frontFace(n.CCW),U=ne)}function re(ne){ne!==Rd?(Ce(n.CULL_FACE),ne!==D&&(ne===wu?n.cullFace(n.BACK):ne===Cd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),D=ne}function he(ne){ne!==I&&(F&&n.lineWidth(ne),I=ne)}function Me(ne,Te,Le){ne?(Ce(n.POLYGON_OFFSET_FILL),(O!==Te||G!==Le)&&(O=Te,G=Le,a.getReversed()&&(Te=-Te,Le=-Le),n.polygonOffset(Te,Le))):ke(n.POLYGON_OFFSET_FILL)}function Be(ne){ne?Ce(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function rt(ne){ne===void 0&&(ne=n.TEXTURE0+P-1),Q!==ne&&(n.activeTexture(ne),Q=ne)}function ae(ne,Te,Le){Le===void 0&&(Q===null?Le=n.TEXTURE0+P-1:Le=Q);let Oe=oe[Le];Oe===void 0&&(Oe={type:void 0,texture:void 0},oe[Le]=Oe),(Oe.type!==ne||Oe.texture!==Te)&&(Q!==Le&&(n.activeTexture(Le),Q=Le),n.bindTexture(ne,Te||Ie[ne]),Oe.type=ne,Oe.texture=Te)}function en(){let ne=oe[Q];ne!==void 0&&ne.type!==void 0&&(n.bindTexture(ne.type,null),ne.type=void 0,ne.texture=void 0)}function Rt(){try{n.compressedTexImage2D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function tn(){try{n.compressedTexImage3D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function He(){try{n.texSubImage2D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function hn(){try{n.texSubImage3D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function Qe(){try{n.compressedTexSubImage2D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function je(){try{n.compressedTexSubImage3D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function B(){try{n.texStorage2D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function R(){try{n.texStorage3D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function de(){try{n.texImage2D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function Fe(){try{n.texImage3D(...arguments)}catch(ne){xt("WebGLState:",ne)}}function me(ne){return d[ne]!==void 0?d[ne]:n.getParameter(ne)}function We(ne,Te){d[ne]!==Te&&(n.pixelStorei(ne,Te),d[ne]=Te)}function qe(ne){ee.equals(ne)===!1&&(n.scissor(ne.x,ne.y,ne.z,ne.w),ee.copy(ne))}function Ee(ne){ue.equals(ne)===!1&&(n.viewport(ne.x,ne.y,ne.z,ne.w),ue.copy(ne))}function Ae(ne,Te){let Le=c.get(Te);Le===void 0&&(Le=new WeakMap,c.set(Te,Le));let Oe=Le.get(ne);Oe===void 0&&(Oe=n.getUniformBlockIndex(Te,ne.name),n.uniformBlockBinding(Te,Oe,Oe),Le.set(ne,Oe))}function Xe(ne,Te,Le){let Ye=c.get(Te).get(ne);l[Ye]!==Le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ye,Le),l[Ye]=Le)}function at(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},Q=null,oe={},u={},l={},p=new WeakMap,g=[],_=null,x=!1,h=null,M=null,T=null,y=null,b=null,E=null,m=null,S=new De(0,0,0),L=0,C=!1,U=null,D=null,I=null,O=null,G=null,ee.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ce,disable:ke,bindFramebuffer:ht,getBoundFramebuffer:$,drawBuffers:Y,useProgram:ce,setBlending:k,setMaterial:se,setFlipSided:J,setCullFace:re,setLineWidth:he,setPolygonOffset:Me,setScissorTest:Be,activeTexture:rt,bindTexture:ae,unbindTexture:en,compressedTexImage2D:Rt,compressedTexImage3D:tn,texImage2D:de,texImage3D:Fe,pixelStorei:We,getParameter:me,updateUBOMapping:Ae,uniformBlockBinding:Xe,texStorage2D:B,texStorage3D:R,texSubImage2D:He,texSubImage3D:hn,compressedTexSubImage2D:Qe,compressedTexSubImage3D:je,scissor:qe,viewport:Ee,reset:at}}function Hv(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,f=new WeakMap,d=new Set,u,p=new WeakMap,g=new Set,_=new FinalizationRegistry(B=>g.delete(B)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(B,R){return x?new OffscreenCanvas(B,R):no("canvas")}function M(B,R,de){let Fe=1,me=je(B);if((me.width>de||me.height>de)&&(Fe=de/Math.max(me.width,me.height)),Fe<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let We=Math.floor(Fe*me.width),qe=Math.floor(Fe*me.height);u===void 0&&(u=h(We,qe));let Ee=R?h(We,qe):u;return Ee.width=We,Ee.height=qe,Ee.getContext("2d").drawImage(B,0,0,We,qe),mt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+We+"x"+qe+")."),Ee}else return"data"in B&&mt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),B;return B}function T(B){return B.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function y(B){n.generateMipmap(B)}function b(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(B,R,de,Fe,me,We=!1){if(B!==null){if(n[B]!==void 0)return n[B];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let qe;Fe&&(qe=e.get("EXT_texture_norm16"),qe||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ee=R;if(R===n.RED&&(de===n.FLOAT&&(Ee=n.R32F),de===n.HALF_FLOAT&&(Ee=n.R16F),de===n.UNSIGNED_BYTE&&(Ee=n.R8),de===n.UNSIGNED_SHORT&&qe&&(Ee=qe.R16_EXT),de===n.SHORT&&qe&&(Ee=qe.R16_SNORM_EXT)),R===n.RED_INTEGER&&(de===n.UNSIGNED_BYTE&&(Ee=n.R8UI),de===n.UNSIGNED_SHORT&&(Ee=n.R16UI),de===n.UNSIGNED_INT&&(Ee=n.R32UI),de===n.BYTE&&(Ee=n.R8I),de===n.SHORT&&(Ee=n.R16I),de===n.INT&&(Ee=n.R32I)),R===n.RG&&(de===n.FLOAT&&(Ee=n.RG32F),de===n.HALF_FLOAT&&(Ee=n.RG16F),de===n.UNSIGNED_BYTE&&(Ee=n.RG8),de===n.UNSIGNED_SHORT&&qe&&(Ee=qe.RG16_EXT),de===n.SHORT&&qe&&(Ee=qe.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(de===n.UNSIGNED_BYTE&&(Ee=n.RG8UI),de===n.UNSIGNED_SHORT&&(Ee=n.RG16UI),de===n.UNSIGNED_INT&&(Ee=n.RG32UI),de===n.BYTE&&(Ee=n.RG8I),de===n.SHORT&&(Ee=n.RG16I),de===n.INT&&(Ee=n.RG32I)),R===n.RGB_INTEGER&&(de===n.UNSIGNED_BYTE&&(Ee=n.RGB8UI),de===n.UNSIGNED_SHORT&&(Ee=n.RGB16UI),de===n.UNSIGNED_INT&&(Ee=n.RGB32UI),de===n.BYTE&&(Ee=n.RGB8I),de===n.SHORT&&(Ee=n.RGB16I),de===n.INT&&(Ee=n.RGB32I)),R===n.RGBA_INTEGER&&(de===n.UNSIGNED_BYTE&&(Ee=n.RGBA8UI),de===n.UNSIGNED_SHORT&&(Ee=n.RGBA16UI),de===n.UNSIGNED_INT&&(Ee=n.RGBA32UI),de===n.BYTE&&(Ee=n.RGBA8I),de===n.SHORT&&(Ee=n.RGBA16I),de===n.INT&&(Ee=n.RGBA32I)),R===n.RGB&&(de===n.UNSIGNED_SHORT&&qe&&(Ee=qe.RGB16_EXT),de===n.SHORT&&qe&&(Ee=qe.RGB16_SNORM_EXT),de===n.UNSIGNED_INT_5_9_9_9_REV&&(Ee=n.RGB9_E5),de===n.UNSIGNED_INT_10F_11F_11F_REV&&(Ee=n.R11F_G11F_B10F)),R===n.RGBA){let Ae=We?to:Ot.getTransfer(me);de===n.FLOAT&&(Ee=n.RGBA32F),de===n.HALF_FLOAT&&(Ee=n.RGBA16F),de===n.UNSIGNED_BYTE&&(Ee=Ae===Jt?n.SRGB8_ALPHA8:n.RGBA8),de===n.UNSIGNED_SHORT&&qe&&(Ee=qe.RGBA16_EXT),de===n.SHORT&&qe&&(Ee=qe.RGBA16_SNORM_EXT),de===n.UNSIGNED_SHORT_4_4_4_4&&(Ee=n.RGBA4),de===n.UNSIGNED_SHORT_5_5_5_1&&(Ee=n.RGB5_A1)}return(Ee===n.R16F||Ee===n.R32F||Ee===n.RG16F||Ee===n.RG32F||Ee===n.RGBA16F||Ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Ee}function m(B,R){let de;return B?R===null||R===Bi||R===br?de=n.DEPTH24_STENCIL8:R===ii?de=n.DEPTH32F_STENCIL8:R===va&&(de=n.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Bi||R===br?de=n.DEPTH_COMPONENT24:R===ii?de=n.DEPTH_COMPONENT32F:R===va&&(de=n.DEPTH_COMPONENT16),de}function S(B,R){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==Sn&&B.minFilter!==kn?Math.log2(Math.max(R.width,R.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?R.mipmaps.length:1}function L(B){let R=new WeakRef(B);i.get(B).__ref=R,g.add(R),_.register(B,R,R)}function C(B){let R=i.get(B).__ref;R!==void 0&&(g.delete(R),_.unregister(R))}function U(B){I(B.target)}function D(B){O(B.target)}function I(B){B.removeEventListener("dispose",U),C(B),P(B),B.isVideoTexture&&f.delete(B),B.isHTMLTexture&&d.delete(B)}function O(B){B.removeEventListener("dispose",D),C(B),K(B)}function G(){for(let B of g){let R=B.deref();R!==void 0&&(R.isRenderTarget===!0?O(R):I(R))}g.clear(),d.clear()}function P(B){let R=i.get(B);if(R.__webglInit===void 0)return;let de=B.source,Fe=p.get(de);if(Fe){let me=Fe[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&F(B),Object.keys(Fe).length===0&&p.delete(de)}i.remove(B)}function F(B){let R=i.get(B);n.deleteTexture(R.__webglTexture);let de=B.source,Fe=p.get(de);delete Fe[R.__cacheKey],a.memory.textures--}function K(B){let R=i.get(B);R.__depthDisposeCallback&&R.__depthDisposeCallback();let de=B.depthTexture;if(de&&de.renderTarget===B&&I(de),B.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let We=0;We<R.__webglFramebuffer[me].length;We++)n.deleteFramebuffer(R.__webglFramebuffer[me][We]);else n.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)n.deleteFramebuffer(R.__webglFramebuffer[me]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Fe=B.textures;for(let me=0,We=Fe.length;me<We;me++){let qe=i.get(Fe[me]);qe.__webglTexture&&(n.deleteTexture(qe.__webglTexture),a.memory.textures--),i.remove(Fe[me])}i.remove(B)}let X=0;function Q(){X=0}function oe(){return X}function le(B){X=B}function be(){let B=X;return B>=s.maxTextures&&mt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,B}function ee(B){let R=[];return R.push(B.wrapS),R.push(B.wrapT),R.push(B.wrapR||0),R.push(B.magFilter),R.push(B.minFilter),R.push(B.anisotropy),R.push(B.internalFormat),R.push(B.format),R.push(B.type),R.push(B.generateMipmaps),R.push(B.mipmapsAutoUpdate),R.push(B.premultiplyAlpha),R.push(B.flipY),R.push(B.unpackAlignment),R.push(B.colorSpace),R.join()}function ue(B,R){let de=i.get(B);if(B.isVideoTexture&&hn(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&de.__version!==B.version){let Fe=B.image;if(Fe===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(Fe.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{k(de,B,R);return}}else B.isExternalTexture&&(de.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,de.__webglTexture,n.TEXTURE0+R)}function _e(B,R){let de=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&de.__version!==B.version){k(de,B,R);return}else B.isExternalTexture&&(de.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,de.__webglTexture,n.TEXTURE0+R)}function Ie(B,R){let de=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&de.__version!==B.version){k(de,B,R);return}t.bindTexture(n.TEXTURE_3D,de.__webglTexture,n.TEXTURE0+R)}function Ce(B,R){let de=i.get(B);if(B.version>0&&de.__version!==B.version){se(de,B,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,de.__webglTexture,n.TEXTURE0+R)}let ke={[qi]:n.REPEAT,[Wi]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},ht={[Sn]:n.NEAREST,[Pc]:n.NEAREST_MIPMAP_NEAREST,[Du]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Kd]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},$={[tp]:n.NEVER,[Gu]:n.ALWAYS,[np]:n.LESS,[zu]:n.LEQUAL,[ip]:n.EQUAL,[ku]:n.GEQUAL,[sp]:n.GREATER,[rp]:n.NOTEQUAL};function Y(B,R){let de=R.magFilter,Fe=R.minFilter;if(R.type===ii&&R.format!==Yi&&R.format!==ji&&e.has("OES_texture_float_linear")===!1&&((de!==Sn||Fe!==Sn&&Fe!==Pc)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),de=Sn,Fe=Fe!==Sn&&Fe!==kn&&R.mipmaps.length>0?Pc:Sn),n.texParameteri(B,n.TEXTURE_WRAP_S,ke[R.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,ke[R.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,ke[R.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,ht[de]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,ht[Fe]),R.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,$[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Sn||R.minFilter!==Du&&R.minFilter!==Sr||R.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function ce(B,R){let de=!1;B.__webglInit===void 0&&(B.__webglInit=!0,R.addEventListener("dispose",U),L(R));let Fe=R.source,me=p.get(Fe);me===void 0&&(me={},p.set(Fe,me));let We=ee(R);if(We!==B.__cacheKey){me[We]===void 0&&(me[We]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,de=!0),me[We].usedTimes++;let qe=me[B.__cacheKey];qe!==void 0&&(me[B.__cacheKey].usedTimes--,qe.usedTimes===0&&F(R)),B.__cacheKey=We,B.__webglTexture=me[We].texture}return de}function j(B,R,de){return Math.floor(Math.floor(B/de)/R)}function Z(B,R,de,Fe){let We=B.updateRanges;if(We.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,de,Fe,R.data);else{We.sort((at,ne)=>at.start-ne.start);let qe=0;for(let at=1;at<We.length;at++){let ne=We[qe],Te=We[at],Le=ne.start+ne.count,Oe=j(Te.start,R.width,4),Ye=j(ne.start,R.width,4);Te.start<=Le+1&&Oe===Ye&&j(Te.start+Te.count-1,R.width,4)===Oe?ne.count=Math.max(ne.count,Te.start+Te.count-ne.start):(++qe,We[qe]=Te)}We.length=qe+1;let Ee=t.getParameter(n.UNPACK_ROW_LENGTH),Ae=t.getParameter(n.UNPACK_SKIP_PIXELS),Xe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let at=0,ne=We.length;at<ne;at++){let Te=We[at],Le=Math.floor(Te.start/4),Oe=Math.ceil(Te.count/4),Ye=Le%R.width,Ze=Math.floor(Le/R.width),gt=Oe,Ne=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(n.TEXTURE_2D,0,Ye,Ze,gt,Ne,de,Fe,R.data)}B.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe)}}function k(B,R,de){let Fe=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Fe=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Fe=n.TEXTURE_3D);let me=ce(B,R),We=R.source;t.bindTexture(Fe,B.__webglTexture,n.TEXTURE0+de);let qe=i.get(We);if(We.version!==qe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+de),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Ne=Ot.getPrimaries(Ot.workingColorSpace),wt=R.colorSpace===Es?null:Ot.getPrimaries(R.colorSpace),lt=R.colorSpace===Es||Ne===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let Ae=M(R.image,!1,s.maxTextureSize);Ae=Qe(R,Ae);let Xe=r.convert(R.format,R.colorSpace),at=r.convert(R.type),ne=E(R.internalFormat,Xe,at,R.normalized,R.colorSpace,R.isVideoTexture);Y(Fe,R);let Te,Le=R.mipmaps,Oe=R.isVideoTexture!==!0,Ye=qe.__version===void 0||me===!0,Ze=We.dataReady,gt=S(R,Ae);if(R.isDepthTexture)ne=m(R.format===ji,R.type),Ye&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,ne,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,ne,Ae.width,Ae.height,0,Xe,at,null));else if(R.isDataTexture)if(Le.length>0){Oe&&Ye&&t.texStorage2D(n.TEXTURE_2D,gt,ne,Le[0].width,Le[0].height);for(let Ne=0,wt=Le.length;Ne<wt;Ne++)Te=Le[Ne],Oe?Ze&&t.texSubImage2D(n.TEXTURE_2D,Ne,0,0,Te.width,Te.height,Xe,at,Te.data):t.texImage2D(n.TEXTURE_2D,Ne,ne,Te.width,Te.height,0,Xe,at,Te.data);R.generateMipmaps=!1}else Oe?(Ye&&t.texStorage2D(n.TEXTURE_2D,gt,ne,Ae.width,Ae.height),Ze&&Z(R,Ae,Xe,at)):t.texImage2D(n.TEXTURE_2D,0,ne,Ae.width,Ae.height,0,Xe,at,Ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Oe&&Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,ne,Le[0].width,Le[0].height,Ae.depth);for(let Ne=0,wt=Le.length;Ne<wt;Ne++)if(Te=Le[Ne],R.format!==Oi)if(Xe!==null)if(Oe){if(Ze)if(R.layerUpdates.size>0){let lt=Qu(Te.width,Te.height,R.format,R.type);for(let Je of R.layerUpdates){let At=Te.data.subarray(Je*lt/Te.data.BYTES_PER_ELEMENT,(Je+1)*lt/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ne,0,0,Je,Te.width,Te.height,1,Xe,At)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Ne,0,0,0,Te.width,Te.height,Ae.depth,Xe,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Ne,ne,Te.width,Te.height,Ae.depth,0,Te.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?Ze&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Ne,0,0,0,Te.width,Te.height,Ae.depth,Xe,at,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Ne,ne,Te.width,Te.height,Ae.depth,0,Xe,at,Te.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Oe&&Ye&&t.texStorage2D(n.TEXTURE_2D,gt,ne,Le[0].width,Le[0].height);for(let Ne=0,wt=Le.length;Ne<wt;Ne++)Te=Le[Ne],R.format!==Oi?Xe!==null?Oe?Ze&&t.compressedTexSubImage2D(n.TEXTURE_2D,Ne,0,0,Te.width,Te.height,Xe,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,Ne,ne,Te.width,Te.height,0,Te.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?Ze&&t.texSubImage2D(n.TEXTURE_2D,Ne,0,0,Te.width,Te.height,Xe,at,Te.data):t.texImage2D(n.TEXTURE_2D,Ne,ne,Te.width,Te.height,0,Xe,at,Te.data)}else if(R.isDataArrayTexture)if(Oe){if(Ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,ne,Ae.width,Ae.height,Ae.depth),Ze)if(R.layerUpdates.size>0){let Ne=Qu(Ae.width,Ae.height,R.format,R.type);for(let wt of R.layerUpdates){let lt=Ae.data.subarray(wt*Ne/Ae.data.BYTES_PER_ELEMENT,(wt+1)*Ne/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,Ae.width,Ae.height,1,Xe,at,lt)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,Xe,at,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,Ae.width,Ae.height,Ae.depth,0,Xe,at,Ae.data);else if(R.isData3DTexture)Oe?(Ye&&t.texStorage3D(n.TEXTURE_3D,gt,ne,Ae.width,Ae.height,Ae.depth),Ze&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,Xe,at,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,ne,Ae.width,Ae.height,Ae.depth,0,Xe,at,Ae.data);else if(R.isFramebufferTexture){if(Ye)if(Oe)t.texStorage2D(n.TEXTURE_2D,gt,ne,Ae.width,Ae.height);else{let Ne=Ae.width,wt=Ae.height;for(let lt=0;lt<gt;lt++)t.texImage2D(n.TEXTURE_2D,lt,ne,Ne,wt,0,Xe,at,null),Ne>>=1,wt>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Ne=n.canvas;if(Ne.getAttribute("content")!=="drawable"&&Ne.setAttribute("content","drawable"),Ae.hasAttribute("drawable")||Ae.setAttribute("drawable",""),Ae.parentNode!==Ne){Ne.appendChild(Ae),d.add(R),Ne.onpaint=At=>{let pn=At.changedElements;for(let jn of d)pn.includes(jn.image)&&(jn.needsUpdate=!0)},Ne.requestPaint();return}let wt;try{wt=Ne.getElementImageDefaultSize(Ae)}catch(At){if(At.name!=="InvalidStateError")throw At;Ne.requestPaint();return}let lt=Math.ceil(wt.width),Je=Math.ceil(wt.height);if(lt===0||Je===0)return;(Ye||B.__width!==lt||B.__height!==Je)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,lt,Je,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=lt,B.__height=Je),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Ae,{width:lt,height:Je}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Oe&&Ye){let Ne=je(Le[0]);t.texStorage2D(n.TEXTURE_2D,gt,ne,Ne.width,Ne.height)}for(let Ne=0,wt=Le.length;Ne<wt;Ne++)Te=Le[Ne],Oe?Ze&&t.texSubImage2D(n.TEXTURE_2D,Ne,0,0,Xe,at,Te):t.texImage2D(n.TEXTURE_2D,Ne,ne,Xe,at,Te);R.generateMipmaps=!1}else if(Oe){if(Ye){let Ne=je(Ae);t.texStorage2D(n.TEXTURE_2D,gt,ne,Ne.width,Ne.height)}Ze&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Xe,at,Ae)}else t.texImage2D(n.TEXTURE_2D,0,ne,Xe,at,Ae);T(R)&&R.mipmapsAutoUpdate===!0&&y(Fe),qe.__version=We.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function se(B,R,de){if(R.image.length!==6)return;let Fe=ce(B,R),me=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+de);let We=i.get(me);if(me.version!==We.__version||Fe===!0){t.activeTexture(n.TEXTURE0+de);let qe=Ot.getPrimaries(Ot.workingColorSpace),Ee=R.colorSpace===Es?null:Ot.getPrimaries(R.colorSpace),Ae=R.colorSpace===Es||qe===Ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Xe=R.isCompressedTexture||R.image[0].isCompressedTexture,at=R.image[0]&&R.image[0].isDataTexture,ne=[];for(let Je=0;Je<6;Je++)!Xe&&!at?ne[Je]=M(R.image[Je],!0,s.maxCubemapSize):ne[Je]=at?R.image[Je].image:R.image[Je],ne[Je]=Qe(R,ne[Je]);let Te=ne[0],Le=r.convert(R.format,R.colorSpace),Oe=r.convert(R.type),Ye=E(R.internalFormat,Le,Oe,R.normalized,R.colorSpace),Ze=R.isVideoTexture!==!0,gt=We.__version===void 0||Fe===!0,Ne=me.dataReady,wt=S(R,Te);Y(n.TEXTURE_CUBE_MAP,R);let lt;if(R.isDepthTexture){if(Ye=m(R.format===ji,R.type),gt)if(Ze)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ye,Te.width,Te.height);else for(let Je=0;Je<6;Je++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Ye,Te.width,Te.height,0,Le,Oe,null)}else if(Xe){Ze&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Ye,Te.width,Te.height);for(let Je=0;Je<6;Je++){lt=ne[Je].mipmaps;for(let At=0;At<lt.length;At++){let pn=lt[At];R.format!==Oi?Le!==null?Ze?Ne&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At,0,0,pn.width,pn.height,Le,pn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At,Ye,pn.width,pn.height,0,pn.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At,0,0,pn.width,pn.height,Le,Oe,pn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At,Ye,pn.width,pn.height,0,Le,Oe,pn.data)}}}else{if(lt=R.mipmaps,Ze&&gt){lt.length>0&&wt++;let Je=je(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,wt,Ye,Je.width,Je.height)}for(let Je=0;Je<6;Je++)if(at){Ze?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,0,0,ne[Je].width,ne[Je].height,Le,Oe,ne[Je].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Ye,ne[Je].width,ne[Je].height,0,Le,Oe,ne[Je].data);for(let At=0;At<lt.length;At++){let jn=lt[At].image[Je].image;Ze?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At+1,0,0,jn.width,jn.height,Le,Oe,jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At+1,Ye,jn.width,jn.height,0,Le,Oe,jn.data)}}else{Ze?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,0,0,Le,Oe,ne[Je]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,0,Ye,Le,Oe,ne[Je]);for(let At=0;At<lt.length;At++){let pn=lt[At];Ze?Ne&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At+1,0,0,Le,Oe,pn.image[Je]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Je,At+1,Ye,Le,Oe,pn.image[Je])}}}T(R)&&R.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),We.__version=me.version,R.onUpdate&&R.onUpdate(R)}B.__version=R.version}function J(B,R,de,Fe,me,We){let qe=r.convert(de.format,de.colorSpace),Ee=r.convert(de.type),Ae=E(de.internalFormat,qe,Ee,de.normalized,de.colorSpace),Xe=i.get(R),at=i.get(de);if(at.__renderTarget=R,!Xe.__hasExternalTextures){let ne=Math.max(1,R.width>>We),Te=Math.max(1,R.height>>We);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,We,Ae,ne,Te,R.depth,0,qe,Ee,null):t.texImage2D(me,We,Ae,ne,Te,0,qe,Ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),He(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,me,at.__webglTexture,0,tn(R)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Fe,me,at.__webglTexture,We),t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(B,R,de){if(n.bindRenderbuffer(n.RENDERBUFFER,B),R.depthBuffer){let Fe=R.depthTexture,me=Fe&&Fe.isDepthTexture?Fe.type:null,We=m(R.stencilBuffer,me),qe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;He(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(R),We,R.width,R.height):de?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(R),We,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,We,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,qe,n.RENDERBUFFER,B)}else{let Fe=R.textures;for(let me=0;me<Fe.length;me++){let We=Fe[me],qe=r.convert(We.format,We.colorSpace),Ee=r.convert(We.type),Ae=E(We.internalFormat,qe,Ee,We.normalized,We.colorSpace);He(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tn(R),Ae,R.width,R.height):de?n.renderbufferStorageMultisample(n.RENDERBUFFER,tn(R),Ae,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ae,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(B,R,de){let Fe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(R.depthTexture);me.__renderTarget=R;let We=Fe?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||We.width!==R.width||We.height!==R.height)&&(We.width=R.width,We.height=R.height,R.depthTexture.needsUpdate=!0),Fe?Ce(R.depthTexture,0):ue(R.depthTexture,0);let qe=me.__webglTexture,Ee=tn(R),Ae=Fe?n.TEXTURE_CUBE_MAP_POSITIVE_X+de:n.TEXTURE_2D,Xe=R.depthTexture.format===ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Yi)He(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xe,Ae,qe,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,Xe,Ae,qe,0);else if(R.depthTexture.format===ji)He(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Xe,Ae,qe,0,Ee):n.framebufferTexture2D(n.FRAMEBUFFER,Xe,Ae,qe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(B){let R=i.get(B),de=B.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==B.depthTexture){let Fe=B.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Fe){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Fe.removeEventListener("dispose",me)};Fe.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=Fe}if(B.depthTexture&&!R.__autoAllocateDepthBuffer)if(de)for(let Fe=0;Fe<6;Fe++)he(R.__webglFramebuffer[Fe],B,Fe);else B.texture.mipmaps.length>0?he(R.__webglFramebuffer[0],B,0):he(R.__webglFramebuffer,B,0);else if(de){R.__webglDepthbuffer=[];for(let Fe=0;Fe<6;Fe++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[Fe]),R.__webglDepthbuffer[Fe]===void 0)R.__webglDepthbuffer[Fe]=n.createRenderbuffer(),re(R.__webglDepthbuffer[Fe],B,!1);else{let me=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=R.__webglDepthbuffer[Fe];n.bindRenderbuffer(n.RENDERBUFFER,We),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,We)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),re(R.__webglDepthbuffer,B,!1);else{let me=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,We=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,We),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,We)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(B,R,de){let Fe=i.get(B);R!==void 0&&J(Fe.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),de!==void 0&&Me(B)}function rt(B){let R=B.texture,de=i.get(B),Fe=i.get(R);B.addEventListener("dispose",D),L(B);let me=B.textures,We=B.isWebGLCubeRenderTarget===!0,qe=me.length>1;if(qe||(Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture()),Fe.__version=R.version,a.memory.textures++),We){de.__webglFramebuffer=[];for(let Ee=0;Ee<6;Ee++)if(R.mipmaps.length>0){de.__webglFramebuffer[Ee]=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)de.__webglFramebuffer[Ee][Ae]=n.createFramebuffer()}else de.__webglFramebuffer[Ee]=n.createFramebuffer()}else{if(R.mipmaps.length>0){de.__webglFramebuffer=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)de.__webglFramebuffer[Ee]=n.createFramebuffer()}else de.__webglFramebuffer=n.createFramebuffer();if(qe)for(let Ee=0,Ae=me.length;Ee<Ae;Ee++){let Xe=i.get(me[Ee]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=n.createTexture(),a.memory.textures++)}if(B.samples>0&&He(B)===!1){de.__webglMultisampledFramebuffer=n.createFramebuffer(),de.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer);for(let Ee=0;Ee<me.length;Ee++){let Ae=me[Ee];de.__webglColorRenderbuffer[Ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,de.__webglColorRenderbuffer[Ee]);let Xe=r.convert(Ae.format,Ae.colorSpace),at=r.convert(Ae.type),ne=E(Ae.internalFormat,Xe,at,Ae.normalized,Ae.colorSpace,B.isXRRenderTarget===!0),Te=tn(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,Te,ne,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,de.__webglColorRenderbuffer[Ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(de.__webglDepthRenderbuffer=n.createRenderbuffer(),re(de.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(We){t.bindTexture(n.TEXTURE_CUBE_MAP,Fe.__webglTexture),Y(n.TEXTURE_CUBE_MAP,R);for(let Ee=0;Ee<6;Ee++)if(R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)J(de.__webglFramebuffer[Ee][Ae],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Ae);else J(de.__webglFramebuffer[Ee],B,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0);T(R)?y(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(qe){for(let Ee=0,Ae=me.length;Ee<Ae;Ee++){let Xe=me[Ee],at=i.get(Xe),ne=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ne=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,at.__webglTexture),Y(ne,Xe),J(de.__webglFramebuffer,B,Xe,n.COLOR_ATTACHMENT0+Ee,ne,0),T(Xe)&&y(ne)}t.unbindTexture()}else{let Ee=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Ee=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,Fe.__webglTexture),Y(Ee,R),R.mipmaps.length>0)for(let Ae=0;Ae<R.mipmaps.length;Ae++)J(de.__webglFramebuffer[Ae],B,R,n.COLOR_ATTACHMENT0,Ee,Ae);else J(de.__webglFramebuffer,B,R,n.COLOR_ATTACHMENT0,Ee,0);T(R)?y(Ee):R.mipmaps.length>0&&n.texParameteri(Ee,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&Me(B)}function ae(B){let R=B.textures;for(let de=0,Fe=R.length;de<Fe;de++){let me=R[de];if(T(me)&&me.mipmapsAutoUpdate===!0){let We=b(B),qe=i.get(me).__webglTexture;t.bindTexture(We,qe),y(We),t.unbindTexture()}}}let en=[];function Rt(B){if(B.samples>0){if(He(B)===!1){let R=B.textures,de=B.width,Fe=B.height,me=n.COLOR_BUFFER_BIT,We=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,qe=i.get(B),Ee=R.length>1;if(Ee)for(let Xe=0;Xe<R.length;Xe++)t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,qe.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let Xe=0;Xe<R.length;Xe++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),Ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Xe]);let at=i.get(R[Xe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,de,Fe,0,0,de,Fe,me,n.NEAREST),l===!0&&(en.length=0,en.push(n.COLOR_ATTACHMENT0+Xe),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&en.push(We),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,en))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Ee)for(let Xe=0;Xe<R.length;Xe++){t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.RENDERBUFFER,qe.__webglColorRenderbuffer[Xe]);let at=i.get(R[Xe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,qe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Xe,n.TEXTURE_2D,at,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,qe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let R=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function tn(B){return Math.min(s.maxSamples,B.samples)}function He(B){let R=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function hn(B){let R=a.render.frame;f.get(B)!==R&&(f.set(B,R),B.update())}function Qe(B,R){let de=B.colorSpace,Fe=B.format,me=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||de!==eo&&de!==Es&&(Ot.getTransfer(de)===Jt?(Fe!==Oi||me!==ri)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",de)),R}function je(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=Q,this.getTextureUnits=oe,this.setTextureUnits=le,this.setTexture2D=ue,this.setTexture2DArray=_e,this.setTexture3D=Ie,this.setTextureCube=Ce,this.rebindTextures=Be,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=J,this.useMultisampledRTT=He,this.dispose=G}function zv(n,e){function t(i,s=Es){let r,a=Ot.getTransfer(s);if(i===ri)return n.UNSIGNED_BYTE;if(i===Dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nu)return n.BYTE;if(i===Uu)return n.SHORT;if(i===va)return n.UNSIGNED_SHORT;if(i===Lc)return n.INT;if(i===Bi)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===Cn)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Oi)return n.RGBA;if(i===Yi)return n.DEPTH_COMPONENT;if(i===ji)return n.DEPTH_STENCIL;if(i===Uc)return n.RED;if(i===Fc)return n.RED_INTEGER;if(i===Xs)return n.RG;if(i===Bc)return n.RG_INTEGER;if(i===Oc)return n.RGBA_INTEGER;if(i===Fo||i===Bo||i===Oo||i===Ho)if(a===Jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hc||i===zc||i===kc||i===Gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Vc||i===Wc||i===Xc||i===qc||i===Yc||i===zo||i===Zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Vc||i===Wc)return a===Jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Xc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===qc)return r.COMPRESSED_R11_EAC;if(i===Yc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===zo)return r.COMPRESSED_RG11_EAC;if(i===Zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Jc||i===$c||i===Kc||i===Qc||i===jc||i===eh||i===th||i===nh||i===ih||i===sh||i===rh||i===ah||i===oh||i===lh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Jc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===$c)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Kc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Qc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===jc)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===eh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===th)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===nh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ih)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===sh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===rh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ah)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===oh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===lh)return a===Jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ch||i===hh||i===uh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===ch)return a===Jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===hh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===uh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===fh||i===dh||i===ko||i===ph)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===fh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ph)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===br?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kv=`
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

}`,cf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new po(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Qt({vertexShader:kv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Yt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hf=class extends Zi{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,_=typeof XRWebGLBinding<"u",x=new cf,h={},M=t.getContextAttributes(),T=null,y=null,b=[],E=[],m=new Se,S=null,L=null,C=new yn;C.viewport=new rn;let U=new yn;U.viewport=new rn;let D=[C,U],I=new Ic,O=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ue=b[ee];return ue===void 0&&(ue=new sa,b[ee]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ee){let ue=b[ee];return ue===void 0&&(ue=new sa,b[ee]=ue),ue.getGripSpace()},this.getHand=function(ee){let ue=b[ee];return ue===void 0&&(ue=new sa,b[ee]=ue),ue.getHandSpace()};function P(ee){let ue=E.indexOf(ee.inputSource);if(ue===-1)return;let _e=b[ue];_e!==void 0&&(_e.update(ee.inputSource,ee.frame,c||a),_e.dispatchEvent({type:ee.type,data:ee.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",K);for(let ee=0;ee<b.length;ee++){let ue=E[ee];ue!==null&&(E[ee]=null,b[ee].disconnect(ue))}O=null,G=null,x.reset();for(let ee in h)delete h[ee];if(e.setRenderTarget(T),p=null,u=null,d=null,s=null,y=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),L!==null){let ee=L.camera;ee.fov=L.fov,ee.zoom=L.zoom,ee.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Ie=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,_e=M.stencil?ji:Yi,Ie=M.stencil?br:Bi);let ke={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new bn(u.textureWidth,u.textureHeight,{format:Oi,type:ri,depthTexture:new vs(u.textureWidth,u.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let _e={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,_e),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new bn(p.framebufferWidth,p.framebufferHeight,{format:Oi,type:ri,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function K(ee){for(let ue=0;ue<ee.removed.length;ue++){let _e=ee.removed[ue],Ie=E.indexOf(_e);Ie>=0&&(E[Ie]=null,b[Ie].disconnect(_e))}for(let ue=0;ue<ee.added.length;ue++){let _e=ee.added[ue],Ie=E.indexOf(_e);if(Ie===-1){for(let ke=0;ke<b.length;ke++)if(ke>=E.length){E.push(_e),Ie=ke;break}else if(E[ke]===null){E[ke]=_e,Ie=ke;break}if(Ie===-1)break}let Ce=b[Ie];Ce&&Ce.connect(_e)}}function X(ee,ue){ue===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ue.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ue=ee.near,_e=ee.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(_e=x.depthFar)),I.near=U.near=C.near=ue,I.far=U.far=C.far=_e,(O!==I.near||G!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),O=I.near,G=I.far),I.layers.mask=ee.layers.mask|6,C.layers.mask=I.layers.mask&-5,U.layers.mask=I.layers.mask&-3;let Ie=ee.parent,Ce=I.cameras;X(I,Ie);for(let ke=0;ke<Ce.length;ke++)X(Ce[ke],Ie);I.projectionMatrix.copy(C.projectionMatrix),I.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&ee.isPerspectiveCamera&&(L={camera:ee,fov:ee.fov,zoom:ee.zoom}),Q(ee,I,Ie)};function Q(ee,ue,_e){_e===null?ee.matrix.copy(ue.matrixWorld):(ee.matrix.copy(_e.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ue.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=na*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(I)},this.getCameraTexture=function(ee){return h[ee]};let oe=null;function le(ee,ue){if(f=ue.getViewerPose(c||a),g=ue,f!==null){let _e=f.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ie=!1;_e.length!==I.cameras.length&&(I.cameras.length=0,Ie=!0);for(let $=0;$<_e.length;$++){let Y=_e[$],ce=null;if(p!==null)ce=p.getViewport(Y);else{let Z=d.getViewSubImage(u,Y);ce=Z.viewport,$===0&&(e.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(y))}let j=D[$];j===void 0&&(j=new yn,j.layers.enable($),j.viewport=new rn,D[$]=j),j.matrix.fromArray(Y.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Y.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ce.x,ce.y,ce.width,ce.height),$===0&&(I.matrix.copy(j.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ie===!0&&I.cameras.push(j)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let $=d.getDepthInformation(_e[0]);$&&$.isValid&&$.texture&&x.init($,s.renderState)}if(Ce&&Ce.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let $=0;$<_e.length;$++){let Y=_e[$].camera;if(Y){let ce=h[Y];ce||(ce=new po,h[Y]=ce);let j=d.getCameraImage(Y);ce.sourceTexture=j}}}}for(let _e=0;_e<b.length;_e++){let Ie=E[_e],Ce=b[_e];Ie!==null&&Ce!==void 0&&Ce.update(Ie,ue,c||a)}oe&&oe(ee,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),g=null}let be=new Hp;be.setAnimationLoop(le),this.setAnimationLoop=function(ee){oe=ee},this.dispose=function(){}}},Vv=new Nt,Jp=new Et;Jp.set(-1,0,0,0,1,0,0,0,1);function Wv(n,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function i(x,h){h.color.getRGB(x.fogColor.value,Ju(n)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function s(x,h,M,T,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?r(x,h):h.isMeshLambertMaterial?(r(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(r(x,h),d(x,h)):h.isMeshPhongMaterial?(r(x,h),f(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(r(x,h),u(x,h),h.isMeshPhysicalMaterial&&p(x,h,y)):h.isMeshMatcapMaterial?(r(x,h),g(x,h)):h.isMeshDepthMaterial?r(x,h):h.isMeshDistanceMaterial?(r(x,h),_(x,h)):h.isMeshNormalMaterial?r(x,h):h.isLineBasicMaterial?(a(x,h),h.isLineDashedMaterial&&o(x,h)):h.isPointsMaterial?l(x,h,M,T):h.isSpriteMaterial?c(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Pn&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Pn&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let M=e.get(h),T=M.envMap,y=M.envMapRotation;T&&(x.envMap.value=T,x.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(y)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Jp),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function a(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function o(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function l(x,h,M,T){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*M,x.scale.value=T*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function c(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function f(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function d(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function u(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function p(x,h,M){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Pn&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=M.texture,x.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,h){h.matcap&&(x.matcap.value=h.matcap)}function _(x,h){let M=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(M.matrixWorld),x.nearDistance.value=M.shadow.camera.near,x.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Xv(n,e,t,i){let s={},r={};function a(M,T){let y=T.program;i.uniformBlockBinding(M,y,s[M.id])}function o(M,T){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",x));let b=T.program;i.updateUBOMapping(M,b);let E=e.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let T=n.createBuffer(),y=M.__size,b=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,y,b),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],y=M.uniforms,b=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let E=0,m=y.length;E<m;E++){let S=y[E];if(Array.isArray(S))for(let L=0,C=S.length;L<C;L++)f(S[L],E,L,b);else f(S,E,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,T,y,b){if(u(M,T,y,b)===!0){let E=M.__offset,m=M.value;if(Array.isArray(m)){let S=0;for(let L=0;L<m.length;L++){let C=m[L],U=_(C,!0);d(C,M.__data,S),S+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function d(M,T,y){typeof M=="number"||typeof M=="boolean"?T[y]=M:M.isMatrix3?(T[y]=M.elements[0],T[y+1]=M.elements[1],T[y+2]=M.elements[2],T[y+3]=0,T[y+4]=M.elements[3],T[y+5]=M.elements[4],T[y+6]=M.elements[5],T[y+7]=0,T[y+8]=M.elements[6],T[y+9]=M.elements[7],T[y+10]=M.elements[8],T[y+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-y),y):M.toArray(T,y)}function u(M,T,y,b){let E=M.value,m=T+"_"+y;if(Array.isArray(E)){b[m]===void 0&&(b[m]=[]);let S=b[m],L=!1;for(let C=0;C<E.length;C++)p(E[C],S,C)===!0&&(L=!0);return L}return p(E,b,m)}function p(M,T,y){if(T[y]===void 0)return typeof M=="number"||typeof M=="boolean"?T[y]=M:ArrayBuffer.isView(M)?T[y]=M.slice():T[y]=M.clone(),!0;{let b=T[y];if(typeof M=="number"||typeof M=="boolean"){if(b!==M)return T[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(b.equals(M)===!1)return b.copy(M),!0}}return!1}function g(M){let T=M.uniforms,y=0,b=16;for(let m=0,S=T.length;m<S;m++){let L=Array.isArray(T[m])?T[m]:[T[m]];for(let C=0,U=L.length;C<U;C++){let D=L[C],I=Array.isArray(D.value)?D.value:[D.value],O=Array.isArray(T[m])||Array.isArray(D.value),G=y;for(let F=0,K=I.length;F<K;F++){let X=I[F],Q=_(X,O),oe=y%b,le=oe%Q.boundary,be=oe+le;y+=le,be!==0&&b-be<Q.storage&&(y+=b-be),F===0&&(G=y),y+=Q.storage}let P=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new P((y-G)/Float32Array.BYTES_PER_ELEMENT),D.__offset=G}}let E=y%b;return E>0&&(y+=b-E),M.__size=y,M.__cache={},this}function _(M,T){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(M){let T=M.target;T.removeEventListener("dispose",x),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function h(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:h}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function Yv(){return es===null&&(es=new co(qv,16,16,Xs,Cn),es.name="DFG_LUT",es.minFilter=kn,es.magFilter=kn,es.wrapS=Wi,es.wrapT=Wi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var Sh=class{constructor(e={}){let{canvas:t=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ri}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=p,x=new Set([Oc,Bc,Fc]),h=new Set([ri,Bi,va,br,Dc,Nc]),M=new Uint32Array(4),T=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,E=null,m=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,D=null,I=null,O=null,G=null;this._outputColorSpace=mn;let P=0,F=0,K=null,X=-1,Q=null,oe=new rn,le=new rn,be=null,ee=new De(0),ue=0,_e=t.width,Ie=t.height,Ce=1,ke=null,ht=null,$=new rn(0,0,_e,Ie),Y=new rn(0,0,_e,Ie),ce=!1,j=new Os,Z=new cc,k=!1,se=!1,J=new Nt,re=new W,he=new rn,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Be=!1;function rt(){return K===null?Ce:1}let ae=i;function en(v,A){return t.getContext(v,A)}let Rt,tn,He,hn,Qe,je,B,R,de,Fe,me,We,qe,Ee,Ae,Xe,at,ne,Te,Le,Oe,Ye,Ze;try{let v={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",lt,!1),t.addEventListener("webglcontextcreationerror",Je,!1),ae===null){let A="webgl2";if(ae=en(A,v),ae===null)throw en(A)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(v){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),xt("WebGLRenderer: "+v.message),v}function gt(){Rt=new s_(ae),Rt.init(),Oe=new zv(ae,Rt),tn=new Yx(ae,Rt,e,Oe),He=new Ov(ae,Rt),tn.reversedDepthBuffer&&u&&He.buffers.depth.setReversed(!0),I=ae.createFramebuffer(),O=ae.createFramebuffer(),G=ae.createFramebuffer(),hn=new o_(ae),Qe=new Ev,je=new Hv(ae,Rt,He,Qe,tn,Oe,hn),B=new i_(C),R=new rg(ae),Ye=new Xx(ae,R),de=new r_(ae,R,hn,Ye),Fe=new c_(ae,de,R,Ye,hn),ne=new l_(ae,tn,je),Ae=new Zx(Qe),me=new bv(C,B,Rt,tn,Ye,Ae),We=new Wv(C,Qe),qe=new wv,Ee=new Lv(Rt),at=new Wx(C,B,He,Fe,g,l),Xe=new Bv(C,Fe,tn),Ze=new Xv(ae,hn,tn,He),Te=new qx(ae,Rt,hn),Le=new a_(ae,Rt,hn),hn.programs=me.programs,C.capabilities=tn,C.extensions=Rt,C.properties=Qe,C.renderLists=qe,C.shadowMap=Xe,C.state=He,C.info=hn}_!==ri&&(L=new u_(_,t.width,t.height,o,s,r));let Ne=new hf(C,ae);this.xr=Ne,this.getContext=function(){return ae},this.getContextAttributes=function(){return ae.getContextAttributes()},this.forceContextLoss=function(){let v=Rt.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=Rt.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Ce},this.setPixelRatio=function(v){v===void 0||v===Ce||(Ce=v,this.setSize(_e,Ie,!1))},this.getSize=function(v){return v.set(_e,Ie)},this.setSize=function(v,A,H=!0){if(Ne.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=v,Ie=A,t.width=Math.floor(v*Ce),t.height=Math.floor(A*Ce),H===!0&&(t.style.width=v+"px",t.style.height=A+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.getDrawingBufferSize=function(v){return v.set(_e*Ce,Ie*Ce).floor()},this.setDrawingBufferSize=function(v,A,H){_e=v,Ie=A,Ce=H,t.width=Math.floor(v*H),t.height=Math.floor(A*H),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,v,A)},this.setEffects=function(v){if(_===ri){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let A=0;A<v.length;A++)if(v[A].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(oe)},this.getViewport=function(v){return v.copy($)},this.setViewport=function(v,A,H,N){v.isVector4?$.set(v.x,v.y,v.z,v.w):$.set(v,A,H,N),He.viewport(oe.copy($).multiplyScalar(rt()).round())},this.getScissor=function(v){return v.copy(Y)},this.setScissor=function(v,A,H,N){v.isVector4?Y.set(v.x,v.y,v.z,v.w):Y.set(v,A,H,N),He.scissor(le.copy(Y).multiplyScalar(rt()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(v){He.setScissorTest(ce=v)},this.setOpaqueSort=function(v){ke=v},this.setTransparentSort=function(v){ht=v},this.getClearColor=function(v){return v.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor(...arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha(...arguments)},this.clear=function(v=!0,A=!0,H=!0){let N=0;if(v){let V=!1;if(K!==null){let ge=K.texture.format;V=x.has(ge)}if(V){let ge=K.texture.type,Re=h.has(ge),pe=at.getClearColor(),we=at.getClearAlpha(),Pe=pe.r,it=pe.g,yt=pe.b;Re?(M[0]=Pe,M[1]=it,M[2]=yt,M[3]=we,ae.clearBufferuiv(ae.COLOR,0,M)):(T[0]=Pe,T[1]=it,T[2]=yt,T[3]=we,ae.clearBufferiv(ae.COLOR,0,T))}else N|=ae.COLOR_BUFFER_BIT}A&&(N|=ae.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),H&&(N|=ae.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N!==0&&ae.clear(N)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),D=v},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",lt,!1),t.removeEventListener("webglcontextcreationerror",Je,!1),L!==null&&L.dispose(),at.dispose(),qe.dispose(),Ee.dispose(),je.dispose(),Qe.dispose(),B.dispose(),Fe.dispose(),de.dispose(),Ye.dispose(),Ze.dispose(),me.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",Na),Ne.removeEventListener("sessionend",Ua),ei.stop()};function wt(v){v.preventDefault(),io("WebGLRenderer: Context Lost."),U=!0}function lt(){io("WebGLRenderer: Context Restored."),U=!1;let v=hn.autoReset,A=Xe.enabled,H=Xe.autoUpdate,N=Xe.needsUpdate,V=Xe.type;gt(),hn.autoReset=v,Xe.enabled=A,Xe.autoUpdate=H,Xe.needsUpdate=N,Xe.type=V}function Je(v){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function At(v){let A=v.target;A.removeEventListener("dispose",At),pn(A)}function pn(v){jn(v),Qe.remove(v)}function jn(v){let A=Qe.get(v).programs;A!==void 0&&(A.forEach(function(H){me.releaseProgram(H)}),(v.isShaderMaterial||v.isNodeMaterial)&&me.releaseShaderCache(v))}this.renderBufferDirect=function(v,A,H,N,V,ge){A===null&&(A=Me);let Re=V.isMesh&&V.matrixWorld.determinantAffine()<0,pe=z(v,A,H,N,V);He.setMaterial(N,Re);let we=H.index,Pe=1;if(N.wireframe===!0){if(we=de.getWireframeAttribute(H),we===void 0)return;Pe=2}let it=H.drawRange,yt=H.attributes.position,Ke=it.start*Pe,bt=(it.start+it.count)*Pe;ge!==null&&(Ke=Math.max(Ke,ge.start*Pe),bt=Math.min(bt,(ge.start+ge.count)*Pe)),we!==null?(Ke=Math.max(Ke,0),bt=Math.min(bt,we.count)):yt!=null&&(Ke=Math.max(Ke,0),bt=Math.min(bt,yt.count));let Ut=bt-Ke;if(Ut<0||Ut===1/0)return;Ye.setup(V,N,pe,H,we);let Wt,Lt=Te;if(we!==null&&(Wt=R.get(we),Lt=Le,Lt.setIndex(Wt)),V.isMesh)N.wireframe===!0?(He.setLineWidth(N.wireframeLinewidth*rt()),Lt.setMode(ae.LINES)):Lt.setMode(ae.TRIANGLES);else if(V.isLine){let vn=N.linewidth;vn===void 0&&(vn=1),He.setLineWidth(vn*rt()),V.isLineSegments?Lt.setMode(ae.LINES):V.isLineLoop?Lt.setMode(ae.LINE_LOOP):Lt.setMode(ae.LINE_STRIP)}else V.isPoints?Lt.setMode(ae.POINTS):V.isSprite&&Lt.setMode(ae.TRIANGLES);if(V.isBatchedMesh)if(Rt.get("WEBGL_multi_draw"))Lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let vn=V._multiDrawStarts,te=V._multiDrawCounts,ve=V._multiDrawCount,xe=we?R.get(we).bytesPerElement:1,$e=Qe.get(N).currentProgram.getUniforms();for(let et=0;et<ve;et++)$e.setValue(ae,"_gl_DrawID",et),Lt.render(vn[et]/xe,te[et])}else if(V.isInstancedMesh)Lt.renderInstances(Ke,Ut,V.count);else if(H.isInstancedBufferGeometry){let vn=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,te=Math.min(H.instanceCount,vn);Lt.renderInstances(Ke,Ut,te)}else Lt.render(Ke,Ut)};function li(v,A,H,N){D!==null&&v.isNodeMaterial&&D.setObject(N,v),k===!0&&Ae.setState(v,H,!1),v.transparent===!0&&v.side===Ht&&v.forceSinglePass===!1?(v.side=Pn,v.needsUpdate=!0,Ls(v,A,N),v.side=Vs,v.needsUpdate=!0,Ls(v,A,N),v.side=Ht):Ls(v,A,N)}this.compile=function(v,A,H=null){H===null&&(H=v),D!==null&&D.renderStart(v,A,H),E=Ee.get(H),E.init(A),S.push(E),H.traverseVisible(function(V){V.isLight&&V.layers.test(A.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),v!==H&&v.traverseVisible(function(V){V.isLight&&V.layers.test(A.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),se=this.localClippingEnabled,k=Ae.init(this.clippingPlanes,se),k===!0&&Ae.setGlobalState(this.clippingPlanes,A),D!==null&&Xe.render(E.state.shadowsArray,H,A);let N=new Set;return v.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let ge=V.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){let pe=ge[Re];li(pe,H,A,V),N.add(pe)}else li(ge,H,A,V),N.add(ge)}),E=S.pop(),D!==null&&D.renderEnd(),N},this.compileAsync=function(v,A,H=null){let N=this.compile(v,A,H);return new Promise(V=>{function ge(){if(N.forEach(function(Re){let we=Qe.get(Re).currentProgram;(we===void 0||we.isReady())&&N.delete(Re)}),N.size===0){V(v);return}setTimeout(ge,10)}Rt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Da=null;function Hh(v){Da&&Da(v)}function Na(){ei.stop()}function Ua(){ei.start()}let ei=new Hp;ei.setAnimationLoop(Hh),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(v){Da=v,Ne.setAnimationLoop(v),v===null?ei.stop():ei.start()},Ne.addEventListener("sessionstart",Na),Ne.addEventListener("sessionend",Ua),this.render=function(v,A){if(A!==void 0&&A.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;D!==null&&D.renderStart(v,A);let H=Ne.enabled===!0&&Ne.isPresenting===!0,N=L!==null&&(K===null||H)&&L.begin(C,K);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),A.parent===null&&A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(A),A=Ne.getCamera()),v.isScene===!0&&v.onBeforeRender(C,v,A,K),E=Ee.get(v,S.length),E.init(A),E.state.textureUnits=je.getTextureUnits(),S.push(E),J.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse),A.isArrayCamera?Z.setFromArrayCamera(A):j.setFromProjectionMatrix(J,_i,A.reversedDepth),se=this.localClippingEnabled,k=Ae.init(this.clippingPlanes,se),b=qe.get(v,m.length),b.init(),m.push(b),this.info.render.frame++,Ne.enabled===!0&&Ne.isPresenting===!0){let Re=C.xr.getDepthSensingMesh();Re!==null&&Lr(Re,A,-1/0,C.sortObjects)}Lr(v,A,0,C.sortObjects),b.finish(),D!==null&&D.updateLights(E.state.lightsArray),C.sortObjects===!0&&b.sort(ke,ht),Be=Ne.enabled===!1||Ne.isPresenting===!1||Ne.hasDepthSensing()===!1,Be&&at.addToRenderList(b,v),this.info.autoReset===!0&&this.info.reset(),k===!0&&Ae.beginShadows();let V=E.state.shadowsArray;if(Xe.render(V,v,A),k===!0&&Ae.endShadows(),(N&&L.hasRenderPass())===!1){let Re=b.opaque,pe=b.transmissive;if(E.setupLights(),A.isArrayCamera){let we=A.cameras;if(pe.length>0)for(let Pe=0,it=we.length;Pe<it;Pe++){let yt=we[Pe];ul(Re,pe,v,yt)}Be&&at.render(v);for(let Pe=0,it=we.length;Pe<it;Pe++){let yt=we[Pe];Fa(b,v,yt,yt.viewport)}}else pe.length>0&&ul(Re,pe,v,A),Be&&at.render(v),Fa(b,v,A)}K!==null&&F===0&&(je.updateMultisampleRenderTarget(K),je.updateRenderTargetMipmap(K)),N&&L.end(C),v.isScene===!0&&v.onAfterRender(C,v,A),Ye.resetDefaultState(),X=-1,Q=null,S.pop(),S.length>0?(E=S[S.length-1],je.setTextureUnits(E.state.textureUnits),k===!0&&Ae.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?b=m[m.length-1]:b=null,D!==null&&D.renderEnd()};function Lr(v,A,H,N){if(v.visible===!1)return;if(v.layers.test(A.layers)){if(v.isGroup)H=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(A);else if(v.isLight)E.pushLight(v),v.castShadow&&E.pushShadow(v);else if(v.isSprite){let Re=A.isArrayCamera?Z:j;if(!v.frustumCulled||v.intersectsFrustum(Re)){N&&he.setFromMatrixPosition(v.matrixWorld).applyMatrix4(J);let pe=Fe.update(v),we=v.material;we.visible&&b.push(v,pe,we,H,he.z,null,A)}}else if(v.isMesh||v.isLine||v.isPoints){let Re=A.isArrayCamera?Z:j;if(!v.frustumCulled||v.intersectsFrustum(Re)){let pe=Fe.update(v),we=v.material;if(N&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),he.copy(v.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),he.copy(pe.boundingSphere.center)),he.applyMatrix4(v.matrixWorld).applyMatrix4(J)),Array.isArray(we)){let Pe=pe.groups;for(let it=0,yt=Pe.length;it<yt;it++){let Ke=Pe[it],bt=we[Ke.materialIndex];bt&&bt.visible&&b.push(v,pe,bt,H,he.z,Ke,A)}}else we.visible&&b.push(v,pe,we,H,he.z,null,A)}}}let ge=v.children;for(let Re=0,pe=ge.length;Re<pe;Re++)Lr(ge[Re],A,H,N)}function Fa(v,A,H,N){let{opaque:V,transmissive:ge,transparent:Re}=v;E.setupLightsView(H),k===!0&&Ae.setGlobalState(C.clippingPlanes,H),N&&He.viewport(oe.copy(N)),V.length>0&&Dr(V,A,H),ge.length>0&&Dr(ge,A,H),Re.length>0&&Dr(Re,A,H),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function ul(v,A,H,N){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[N.id]===void 0){let Ke=Rt.has("EXT_color_buffer_half_float")||Rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[N.id]=new bn(1,1,{generateMipmaps:!0,type:Ke?Cn:ri,minFilter:Sr,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ot.workingColorSpace})}let ge=E.state.transmissionRenderTarget[N.id],Re=N.viewport||oe;ge.setSize(Re.z*C.transmissionResolutionScale,Re.w*C.transmissionResolutionScale);let pe=C.getRenderTarget(),we=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(ge),C.getClearColor(ee),ue=C.getClearAlpha(),ue<1&&C.setClearColor(16777215,.5),C.clear(),Be&&at.render(H);let it=C.toneMapping;C.toneMapping=Qi;let yt=N.viewport;if(N.viewport!==void 0&&(N.viewport=void 0),E.setupLightsView(N),k===!0&&Ae.setGlobalState(C.clippingPlanes,N),Dr(v,H,N),je.updateMultisampleRenderTarget(ge),je.updateRenderTargetMipmap(ge),Rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let bt=0,Ut=A.length;bt<Ut;bt++){let Wt=A[bt],{object:Lt,geometry:vn,material:te,group:ve}=Wt;if(te.side===Ht&&Lt.layers.test(N.layers)){let xe=te.side;te.side=Pn,te.needsUpdate=!0,fl(Lt,H,N,vn,te,ve),te.side=xe,te.needsUpdate=!0,Ke=!0}}Ke===!0&&(je.updateMultisampleRenderTarget(ge),je.updateRenderTargetMipmap(ge))}C.setRenderTarget(pe,we,Pe),C.setClearColor(ee,ue),yt!==void 0&&(N.viewport=yt),C.toneMapping=it}function Dr(v,A,H){let N=A.isScene===!0?A.overrideMaterial:null;for(let V=0,ge=v.length;V<ge;V++){let Re=v[V],{object:pe,geometry:we,group:Pe}=Re,it=Re.material;it.allowOverride===!0&&N!==null&&(it=N),pe.layers.test(H.layers)&&fl(pe,A,H,we,it,Pe)}}function fl(v,A,H,N,V,ge){D!==null&&V.isNodeMaterial&&D.setObject(v,V),v.onBeforeRender(C,A,H,N,V,ge),v.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),V.onBeforeRender(C,A,H,N,v,ge),V.transparent===!0&&V.side===Ht&&V.forceSinglePass===!1?(V.side=Pn,V.needsUpdate=!0,C.renderBufferDirect(H,A,N,V,v,ge),V.side=Vs,V.needsUpdate=!0,C.renderBufferDirect(H,A,N,V,v,ge),V.side=Ht):C.renderBufferDirect(H,A,N,V,v,ge),v.onAfterRender(C,A,H,N,V,ge)}function Ba(v){let A=0;for(let H of v)H.texture!==null&&A++;return A}function Ls(v,A,H){A.isScene!==!0&&(A=Me);let N=Qe.get(v),V=E.state.lights,ge=E.state.shadowsArray,Re=V.state.version,pe=me.getParameters(v,V.state,ge,A,H,E.state.lightProbeGridArray),we=me.getProgramCacheKey(pe),Pe=N.programs;N.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,N.fog=A.fog;let it=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;N.envMap=B.get(v.envMap||N.environment,it),N.envMapRotation=N.environment!==null&&v.envMap===null?A.environmentRotation:v.envMapRotation,Pe===void 0&&(v.addEventListener("dispose",At),Pe=new Map,N.programs=Pe,N.programVariants=new Map);let yt=Pe.get(we);if(yt!==void 0){if(N.currentProgram===yt&&N.lightsStateVersion===Re)return w(v,pe),yt}else pe.uniforms=me.getUniforms(v),D!==null&&v.isNodeMaterial&&D.build(v,H,pe),v.onBeforeCompile(pe,C),yt=me.acquireProgram(pe,we),Pe.set(we,yt),N.uniforms=pe.uniforms;let Ke=N.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(Ke.clippingPlanes=Ae.uniform),w(v,pe),N.needsLights=ie(v),N.lightsStateVersion=Re,N.needsLights&&(Ke.ambientLightColor.value=V.state.ambient,Ke.sunLights.value=V.state.sun,Ke.sunLightShadows.value=V.state.sunShadow,Ke.directionalLights.value=V.state.directional,Ke.directionalLightShadows.value=V.state.directionalShadow,Ke.spotLights.value=V.state.spot,Ke.spotLightShadows.value=V.state.spotShadow,Ke.rectAreaLights.value=V.state.rectArea,Ke.ltc_1.value=V.state.rectAreaLTC1,Ke.ltc_2.value=V.state.rectAreaLTC2,Ke.pointLights.value=V.state.point,Ke.pointLightShadows.value=V.state.pointShadow,Ke.hemisphereLights.value=V.state.hemi,Ke.sunShadowMatrix.value=V.state.sunShadowMatrix,Ke.sunShadowCascade.value=V.state.sunShadowCascade,Ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ke.spotLightMatrix.value=V.state.spotLightMatrix,Ke.spotLightMap.value=V.state.spotLightMap,Ke.pointShadowMatrix.value=V.state.pointShadowMatrix),N.numLightProbeGrids=Ba(E.state.lightProbeGridArray),N.currentProgram=yt,N.uniformsList=null,yt}function zh(v,A,H,N,V){let ge=Qe.get(v),Re=ge.currentProgram.id+","+N+","+V,pe=ge.programVariants.get(Re);return pe===void 0?(pe=Ls(v,A,H),ge.programVariants.set(Re,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=N,ge.toneMapping=V),pe}function dl(v){if(v.uniformsList===null){let A=v.currentProgram.getUniforms();v.uniformsList=ya.seqWithValue(A.seq,v.uniforms)}return v.uniformsList}function w(v,A){let H=Qe.get(v);H.outputColorSpace=A.outputColorSpace,H.batching=A.batching,H.batchingColor=A.batchingColor,H.instancing=A.instancing,H.instancingColor=A.instancingColor,H.instancingMorph=A.instancingMorph,H.skinning=A.skinning,H.morphTargets=A.morphTargets,H.morphNormals=A.morphNormals,H.morphColors=A.morphColors,H.morphTargetsCount=A.morphTargetsCount,H.numClippingPlanes=A.numClippingPlanes,H.numIntersection=A.numClipIntersection,H.vertexAlphas=A.vertexAlphas,H.vertexTangents=A.vertexTangents,H.toneMapping=A.toneMapping}function z(v,A,H,N,V){A.isScene!==!0&&(A=Me),je.resetTextureUnits();let ge=A.fog,Re=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?A.environment:null,pe=K===null?C.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Ot.workingColorSpace,we=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap,Pe=B.get(N.envMap||Re,we),it=N.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,yt=!!H.attributes.tangent&&(!!N.normalMap||N.anisotropy>0),Ke=!!H.morphAttributes.position,bt=!!H.morphAttributes.normal,Ut=!!H.morphAttributes.color,Wt=Qi;N.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Wt=C.toneMapping);let Lt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,vn=Lt!==void 0?Lt.length:0,te=Qe.get(N),ve=E.state.lights;if(k===!0&&(se===!0||v!==Q)){let Ct=v===Q&&N.id===X;Ae.setState(N,v,Ct)}let xe=!1,$e=!1;N.version===te.__version?te.needsLights&&te.lightsStateVersion!==ve.state.version||V.isBatchedMesh&&te.batching===!1||!V.isBatchedMesh&&te.batching===!0||V.isBatchedMesh&&te.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&te.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&te.instancing===!1||!V.isInstancedMesh&&te.instancing===!0||V.isSkinnedMesh&&te.skinning===!1||!V.isSkinnedMesh&&te.skinning===!0||V.isInstancedMesh&&te.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&te.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&te.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&te.instancingMorph===!1&&V.morphTexture!==null||te.envMap!==Pe||N.fog===!0&&te.fog!==ge||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==Ae.numPlanes||te.numIntersection!==Ae.numIntersection)||te.vertexAlphas!==it||te.vertexTangents!==yt||te.morphTargets!==Ke||te.morphNormals!==bt||te.morphColors!==Ut||te.morphTargetsCount!==vn||te.numLightProbeGrids!==Ba(E.state.lightProbeGridArray)?xe=!0:(te.outputColorSpace!==pe||te.toneMapping!==Wt)&&($e=!0):(xe=!0,te.__version=N.version);let et=te.currentProgram;(xe===!0||$e===!0)&&(et=$e===!0?zh(N,A,V,pe,Wt):Ls(N,A,V),D&&N.isNodeMaterial&&D.onUpdateProgram(N,et,te));let ot=!1,pt=!1,vt=!1,st=et.getUniforms(),Ft=te.uniforms;if(He.useProgram(et.program)&&(ot=!0,pt=!0,vt=!0),N.id!==X&&(X=N.id,pt=!0),ot||Q!==v){He.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),st.setValue(ae,"projectionMatrix",v.projectionMatrix),st.setValue(ae,"viewMatrix",v.matrixWorldInverse);let Zt=st.map.cameraPosition;Zt!==void 0&&Zt.setValue(ae,re.setFromMatrixPosition(v.matrixWorld)),tn.logarithmicDepthBuffer&&st.setValue(ae,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(N.isMeshPhongMaterial||N.isMeshToonMaterial||N.isMeshLambertMaterial||N.isMeshBasicMaterial||N.isMeshStandardMaterial||N.isShaderMaterial)&&st.setValue(ae,"isOrthographic",v.isOrthographicCamera===!0),Q!==v&&(Q=v,pt=!0,vt=!0)}if(te.needsLights&&(ve.state.sunShadowMap.length>0&&st.setValue(ae,"sunShadowMap",ve.state.sunShadowMap,je),ve.state.directionalShadowMap.length>0&&st.setValue(ae,"directionalShadowMap",ve.state.directionalShadowMap,je),ve.state.spotShadowMap.length>0&&st.setValue(ae,"spotShadowMap",ve.state.spotShadowMap,je),ve.state.pointShadowMap.length>0&&st.setValue(ae,"pointShadowMap",ve.state.pointShadowMap,je)),V.isSkinnedMesh){st.setOptional(ae,V,"bindMatrix"),st.setOptional(ae,V,"bindMatrixInverse");let Ct=V.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),st.setValue(ae,"boneTexture",Ct.boneTexture,je))}V.isBatchedMesh&&(st.setOptional(ae,V,"batchingTexture"),st.setValue(ae,"batchingTexture",V._matricesTexture,je),st.setOptional(ae,V,"batchingIdTexture"),st.setValue(ae,"batchingIdTexture",V._indirectTexture,je),st.setOptional(ae,V,"batchingColorTexture"),V._colorsTexture!==null&&st.setValue(ae,"batchingColorTexture",V._colorsTexture,je));let Bt=H.morphAttributes;if((Bt.position!==void 0||Bt.normal!==void 0||Bt.color!==void 0)&&ne.update(V,H,et),(pt||te.receiveShadow!==V.receiveShadow)&&(te.receiveShadow=V.receiveShadow,st.setValue(ae,"receiveShadow",V.receiveShadow)),(N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial)&&N.envMap===null&&A.environment!==null&&(Ft.envMapIntensity.value=A.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=Yv()),pt){if(st.setValue(ae,"toneMappingExposure",C.toneMappingExposure),te.needsLights&&q(Ft,vt),ge&&N.fog===!0&&We.refreshFogUniforms(Ft,ge),We.refreshMaterialUniforms(Ft,N,Ce,Ie,E.state.transmissionRenderTarget[v.id]),te.needsLights&&te.numLightProbeGrids>0){let Ct=y,Zt=0;for(let Mt of E.state.lightProbeGridArray)Mt.texture!==null&&(Ct.textures[Zt]=Mt.texture,Ct.min[Zt]=Mt.boundingBox.min,Ct.max[Zt]=Mt.boundingBox.max,Ct.resolution[Zt]=Mt.resolution,Ct.intensity[Zt]=Mt.intensity,Zt++);for(let Mt in Ct)Ct[Mt].length=Zt;Ft.probesSH.value=Ct.textures,Ft.probesMin.value=Ct.min,Ft.probesMax.value=Ct.max,Ft.probesResolution.value=Ct.resolution,Ft.probesIntensity.value=Ct.intensity}ya.upload(ae,dl(te),Ft,je)}if(N.isShaderMaterial&&N.uniformsNeedUpdate===!0&&(ya.upload(ae,dl(te),Ft,je),N.uniformsNeedUpdate=!1),N.isSpriteMaterial&&st.setValue(ae,"center",V.center),st.setValue(ae,"modelViewMatrix",V.modelViewMatrix),st.setValue(ae,"normalMatrix",V.normalMatrix),st.setValue(ae,"modelMatrix",V.matrixWorld),N.uniformsGroups!==void 0){let Ct=N.uniformsGroups;for(let Zt=0,Mt=Ct.length;Zt<Mt;Zt++){let Dt=Ct[Zt];Ze.update(Dt,et),Ze.bind(Dt,et)}}return et}function q(v,A){v.ambientLightColor.needsUpdate=A,v.sunLights.needsUpdate=A,v.sunLightShadows.needsUpdate=A,v.directionalLights.needsUpdate=A,v.directionalLightShadows.needsUpdate=A,v.pointLights.needsUpdate=A,v.pointLightShadows.needsUpdate=A,v.spotLights.needsUpdate=A,v.spotLightShadows.needsUpdate=A,v.rectAreaLights.needsUpdate=A,v.hemisphereLights.needsUpdate=A}function ie(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(v,A,H){let N=Qe.get(v);N.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,N.__autoAllocateDepthBuffer===!1&&(N.__useRenderToTexture=!1),Qe.get(v.texture).__webglTexture=A,Qe.get(v.depthTexture).__webglTexture=N.__autoAllocateDepthBuffer?void 0:H,N.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,A){let H=Qe.get(v);H.__webglFramebuffer=A,H.__useDefaultFramebuffer=A===void 0},this.setRenderTarget=function(v,A=0,H=0){K=v,P=A,F=H;let N=null,V=!1,ge=!1;if(v){let pe=Qe.get(v);if(pe.__useDefaultFramebuffer!==void 0){He.bindFramebuffer(ae.FRAMEBUFFER,pe.__webglFramebuffer),oe.copy(v.viewport),le.copy(v.scissor),be=v.scissorTest,He.viewport(oe),He.scissor(le),He.setScissorTest(be),X=-1;return}else if(pe.__webglFramebuffer===void 0)je.setupRenderTarget(v);else if(pe.__hasExternalTextures)je.rebindTextures(v,Qe.get(v.texture).__webglTexture,Qe.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let it=v.depthTexture;if(pe.__boundDepthTexture!==it){if(it!==null&&Qe.has(it)&&(v.width!==it.image.width||v.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(v)}}let we=v.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ge=!0);let Pe=Qe.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(Pe[A])?N=Pe[A][H]:N=Pe[A],V=!0):v.samples>0&&je.useMultisampledRTT(v)===!1?N=Qe.get(v).__webglMultisampledFramebuffer:Array.isArray(Pe)?N=Pe[H]:N=Pe,oe.copy(v.viewport),le.copy(v.scissor),be=v.scissorTest}else oe.copy($).multiplyScalar(Ce).round(),le.copy(Y).multiplyScalar(Ce).round(),be=ce;if(H!==0&&(N=I),He.bindFramebuffer(ae.FRAMEBUFFER,N)&&He.drawBuffers(v,N),He.viewport(oe),He.scissor(le),He.setScissorTest(be),V){let pe=Qe.get(v.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_CUBE_MAP_POSITIVE_X+A,pe.__webglTexture,H)}else if(ge){let pe=A;for(let we=0;we<v.textures.length;we++){let Pe=Qe.get(v.textures[we]);ae.framebufferTextureLayer(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0+we,Pe.__webglTexture,H,pe)}}else if(v!==null&&H!==0){let pe=Qe.get(v.texture);ae.framebufferTexture2D(ae.FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_2D,pe.__webglTexture,H)}X=-1};function fe(v){let A=Qe.get(v);return(A.__readFormat!==v.format||A.__readType!==v.type)&&(A.__readFormat=v.format,A.__readType=v.type,A.__formatReadable=tn.textureFormatReadable(v.format),A.__typeReadable=tn.textureTypeReadable(v.type)),A}this.readRenderTargetPixels=function(v,A,H,N,V,ge,Re,pe=0){if(!(v&&v.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we){let Pe=He.getBoundFramebuffer(ae.READ_FRAMEBUFFER);He.bindFramebuffer(ae.READ_FRAMEBUFFER,we);try{let it=v.textures[pe],yt=it.format,Ke=it.type;v.textures.length>1&&ae.readBuffer(ae.COLOR_ATTACHMENT0+pe);let bt=fe(it);if(bt.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}A>=0&&A<=v.width-N&&H>=0&&H<=v.height-V&&ae.readPixels(A,H,N,V,Oe.convert(yt),Oe.convert(Ke),ge)}finally{He.bindFramebuffer(ae.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(v,A,H,N,V,ge,Re,pe=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Qe.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Re!==void 0&&(we=we[Re]),Array.isArray(we)&&(we=we[0]),we)if(A>=0&&A<=v.width-N&&H>=0&&H<=v.height-V){let Pe=He.getBoundFramebuffer(ae.READ_FRAMEBUFFER);He.bindFramebuffer(ae.READ_FRAMEBUFFER,we);let it=v.textures[pe],yt=it.format,Ke=it.type;v.textures.length>1&&ae.readBuffer(ae.COLOR_ATTACHMENT0+pe);let bt=fe(it);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=ae.createBuffer();ae.bindBuffer(ae.PIXEL_PACK_BUFFER,Ut),ae.bufferData(ae.PIXEL_PACK_BUFFER,ge.byteLength,ae.STREAM_READ),ae.readPixels(A,H,N,V,Oe.convert(yt),Oe.convert(Ke),0),ae.bindBuffer(ae.PIXEL_PACK_BUFFER,null),He.bindFramebuffer(ae.READ_FRAMEBUFFER,Pe);let Wt=ae.fenceSync(ae.SYNC_GPU_COMMANDS_COMPLETE,0);return ae.flush(),await lp(ae,Wt,4),ae.bindBuffer(ae.PIXEL_PACK_BUFFER,Ut),ae.getBufferSubData(ae.PIXEL_PACK_BUFFER,0,ge),ae.bindBuffer(ae.PIXEL_PACK_BUFFER,null),ae.deleteBuffer(Ut),ae.deleteSync(Wt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,A=null,H=0){let N=Math.pow(2,-H),V=Math.floor(v.image.width*N),ge=Math.floor(v.image.height*N),Re=A!==null?A.x:0,pe=A!==null?A.y:0;je.setTexture2D(v,0),He.activeTexture(ae.TEXTURE0),ae.copyTexSubImage2D(ae.TEXTURE_2D,H,0,0,Re,pe,V,ge),He.unbindTexture()},this.copyTextureToTexture=function(v,A,H=null,N=null,V=0,ge=0){let Re,pe,we,Pe,it,yt,Ke,bt,Ut,Wt=v.isCompressedTexture?v.mipmaps[ge]:v.image;if(H!==null)Re=H.max.x-H.min.x,pe=H.max.y-H.min.y,we=H.isBox3?H.max.z-H.min.z:1,Pe=H.min.x,it=H.min.y,yt=H.isBox3?H.min.z:0;else{let st=Math.pow(2,-V);Re=Math.floor(v.width*st),pe=Math.floor(v.height*st),v.isDataArrayTexture?we=Wt.depth:v.isData3DTexture?we=Math.floor(Wt.depth*st):we=1,Pe=0,it=0,yt=0}N!==null?(Ke=N.x,bt=N.y,Ut=N.z):(Ke=0,bt=0,Ut=0);let Lt=Oe.convert(A.format),vn=Oe.convert(A.type),te;A.isData3DTexture?(je.setTexture3D(A,0),te=ae.TEXTURE_3D):A.isDataArrayTexture||A.isCompressedArrayTexture?(je.setTexture2DArray(A,0),te=ae.TEXTURE_2D_ARRAY):(je.setTexture2D(A,0),te=ae.TEXTURE_2D),He.activeTexture(ae.TEXTURE0),He.pixelStorei(ae.UNPACK_FLIP_Y_WEBGL,A.flipY),He.pixelStorei(ae.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),He.pixelStorei(ae.UNPACK_ALIGNMENT,A.unpackAlignment);let ve=He.getParameter(ae.UNPACK_ROW_LENGTH),xe=He.getParameter(ae.UNPACK_IMAGE_HEIGHT),$e=He.getParameter(ae.UNPACK_SKIP_PIXELS),et=He.getParameter(ae.UNPACK_SKIP_ROWS),ot=He.getParameter(ae.UNPACK_SKIP_IMAGES);He.pixelStorei(ae.UNPACK_ROW_LENGTH,Wt.width),He.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,Wt.height),He.pixelStorei(ae.UNPACK_SKIP_PIXELS,Pe),He.pixelStorei(ae.UNPACK_SKIP_ROWS,it),He.pixelStorei(ae.UNPACK_SKIP_IMAGES,yt);let pt=v.isDataArrayTexture||v.isData3DTexture,vt=A.isDataArrayTexture||A.isData3DTexture;if(v.isDepthTexture){let st=Qe.get(v),Ft=Qe.get(A),Bt=Qe.get(st.__renderTarget),Ct=Qe.get(Ft.__renderTarget);He.bindFramebuffer(ae.READ_FRAMEBUFFER,Bt.__webglFramebuffer),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Zt=0;Zt<we;Zt++)pt&&(ae.framebufferTextureLayer(ae.READ_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,Qe.get(v).__webglTexture,V,yt+Zt),ae.framebufferTextureLayer(ae.DRAW_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,Qe.get(A).__webglTexture,ge,Ut+Zt)),ae.blitFramebuffer(Pe,it,Pe+Re,it+pe,Ke,bt,Ke+Re,bt+pe,ae.DEPTH_BUFFER_BIT,ae.NEAREST);He.bindFramebuffer(ae.READ_FRAMEBUFFER,null),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,null)}else if(V!==0||v.isRenderTargetTexture||Qe.has(v)){let st=Qe.get(v),Ft=Qe.get(A);He.bindFramebuffer(ae.READ_FRAMEBUFFER,O),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,G);for(let Bt=0;Bt<we;Bt++)pt?ae.framebufferTextureLayer(ae.READ_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,st.__webglTexture,V,yt+Bt):ae.framebufferTexture2D(ae.READ_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_2D,st.__webglTexture,V),vt?ae.framebufferTextureLayer(ae.DRAW_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,Ft.__webglTexture,ge,Ut+Bt):ae.framebufferTexture2D(ae.DRAW_FRAMEBUFFER,ae.COLOR_ATTACHMENT0,ae.TEXTURE_2D,Ft.__webglTexture,ge),V!==0?ae.blitFramebuffer(Pe,it,Pe+Re,it+pe,Ke,bt,Ke+Re,bt+pe,ae.COLOR_BUFFER_BIT,ae.NEAREST):vt?ae.copyTexSubImage3D(te,ge,Ke,bt,Ut+Bt,Pe,it,Re,pe):ae.copyTexSubImage2D(te,ge,Ke,bt,Pe,it,Re,pe);He.bindFramebuffer(ae.READ_FRAMEBUFFER,null),He.bindFramebuffer(ae.DRAW_FRAMEBUFFER,null)}else vt?v.isDataTexture||v.isData3DTexture?ae.texSubImage3D(te,ge,Ke,bt,Ut,Re,pe,we,Lt,vn,Wt.data):A.isCompressedArrayTexture?ae.compressedTexSubImage3D(te,ge,Ke,bt,Ut,Wt.width,Wt.height,we,Lt,Wt.data):ae.texSubImage3D(te,ge,Ke,bt,Ut,Re,pe,we,Lt,vn,Wt):v.isDataTexture?ae.texSubImage2D(ae.TEXTURE_2D,ge,Ke,bt,Re,pe,Lt,vn,Wt.data):v.isCompressedTexture?ae.compressedTexSubImage2D(ae.TEXTURE_2D,ge,Ke,bt,Wt.width,Wt.height,Lt,Wt.data):ae.texSubImage2D(ae.TEXTURE_2D,ge,Ke,bt,Re,pe,Lt,vn,Wt);He.pixelStorei(ae.UNPACK_ROW_LENGTH,ve),He.pixelStorei(ae.UNPACK_IMAGE_HEIGHT,xe),He.pixelStorei(ae.UNPACK_SKIP_PIXELS,$e),He.pixelStorei(ae.UNPACK_SKIP_ROWS,et),He.pixelStorei(ae.UNPACK_SKIP_IMAGES,ot),ge===0&&A.generateMipmaps===!0&&A.mipmapsAutoUpdate===!0&&ae.generateMipmap(te),He.unbindTexture()},this.initRenderTarget=function(v){Qe.get(v).__webglFramebuffer===void 0&&je.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?je.setTextureCube(v,0):v.isData3DTexture?je.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?je.setTexture2DArray(v,0):je.setTexture2D(v,0),He.unbindTexture()},this.resetState=function(){P=0,F=0,K=null,He.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ot._getUnpackColorSpace()}};var Ea={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var pi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Zv=new _r(-1,1,1,-1,0,1),uf=class extends _t{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}},Jv=new uf,qs=class{constructor(e){this._mesh=new ze(Jv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Ta=class extends pi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ws.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new qs(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qo=class extends pi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Th=class extends pi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var wa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ta(Ea),this.copyPass.material.blending=Ss,this.timer=new Ao}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}qo!==void 0&&(a instanceof qo?i=!0:a instanceof Th&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Rs=class extends pi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var $p={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ys=class n extends pi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:Cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){let d=new bn(r,a,{type:Cn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new bn(r,a,{type:Cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=$p;this.highPassUniforms=ws.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new Se(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ws.clone(Ea.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,premultipliedAlpha:!0,blending:wn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new ct,this._fsQuad=new qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Se(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Qt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ys.BlurDirectionX=new Se(1,0);Ys.BlurDirectionY=new Se(0,1);var Yo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var wh=class extends pi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ws.clone(Yo.uniforms),this.material=new pa({name:Yo.name,uniforms:this.uniforms,vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader}),this._fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ot.getTransfer(this._outputColorSpace)===Jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ro?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Co?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Io?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Mr?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Lo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};function Tt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new _t;l.morphTargetsRelative=o;let c=0;for(let f=0;f<n.length;++f){let d=n[f],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in d.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(d.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in d.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(d.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,f),c+=g}}if(t){let f=0,d=[];for(let u=0;u<n.length;++u){let p=n[u].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+f);f+=n[u].attributes.position.count}l.setIndex(d)}for(let f in r){let d=Kp(r[f]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,d)}for(let f in a){let d=a[f][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<d;++u){let p=[];for(let _=0;_<a[f].length;++_)p.push(a[f][_][u]);let g=Kp(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(g)}}}return l}function Kp(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let f=n[c];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=f.isInterleavedBufferAttribute?ii:f.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*t}let a=new e(r),o=new Kt(a,t,i),l=0;for(let c=0;c<n.length;++c){let f=n[c];if(f.isInterleavedBufferAttribute){let d=l/t;for(let u=0,p=f.count;u<p;u++)for(let g=0;g<t;g++){let _=f.getComponent(u,g);o.setComponent(u+d,g,_)}}else a.set(f.array,l);l+=f.count*t}return s!==void 0&&(o.gpuType=s),o}var e0=new Float64Array(1),Qp=new Int32Array(e0.buffer);function Ah(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,l=Math.pow(10,Math.log10(1/e)),c=o*l,f=new Float64Array(r*s),d=0;for(let E of i){let m=E.itemSize;for(let S=0;S<r;S++)for(let L=0;L<m;L++){let C=Math.trunc(E.getComponent(S,L)*l+c)+0;f[S*s+d+L]=C===C?C:.5}d+=m}let u=1;for(;u<r*2;)u<<=1;let p=u-1,g=new Uint32Array(u).fill(4294967295),_=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),h=new Uint32Array(a),M=0;for(let E=0;E<a;E++){let m=t?t.getX(E):E,S=_[m];if(S===4294967295){let L=m*s,C=-2128831035;for(let D=0;D<s;D++)e0[0]=f[L+D],C^=Qp[0]^Qp[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let U=C&p;for(;;){let D=g[U];if(D===4294967295){x[M]=m,S=M++,g[U]=m;break}let I=D*s,O=!0;for(let G=0;G<s;G++)if(f[I+G]!==f[L+G]){O=!1;break}if(O){S=_[D];break}U=U+1&p}_[m]=S}h[E]=S}let T=x.subarray(0,M),y=new Map,b=n.clone();for(let E in n.attributes)b.setAttribute(E,jp(n.attributes[E],T,y));for(let E in n.morphAttributes)b.morphAttributes[E]=n.morphAttributes[E].map(m=>jp(m,T,y));return b.setIndex(M>65535?new fr(h.buffer,1):new ur(h,1)),b}function jp(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let l=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let f=0;f<r;f++)l[c*r+f]=s.array[e[c]*r+f];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}var Rh=class{constructor(e=.1,t=6){this.maxEdgeLength=e,this.maxIterations=t}modify(e){e.index!==null&&(e=e.toNonIndexed());let t=this.maxIterations,i=this.maxEdgeLength*this.maxEdgeLength,s=new W,r=new W,a=new W,o=new W,l=[s,r,a,o],c=new W,f=new W,d=new W,u=new W,p=[c,f,d,u],g=new De,_=new De,x=new De,h=new De,M=[g,_,x,h],T=new Se,y=new Se,b=new Se,E=new Se,m=[T,y,b,E],S=new Se,L=new Se,C=new Se,U=new Se,D=[S,L,C,U],I=e.attributes,O=I.normal!==void 0,G=I.color!==void 0,P=I.uv!==void 0,F=I.uv1!==void 0,K=I.position.array,X=O?I.normal.array:null,Q=G?I.color.array:null,oe=P?I.uv.array:null,le=F?I.uv1.array:null,be=K,ee=X,ue=Q,_e=oe,Ie=le,Ce=0,ke=!0;function ht(Y,ce,j){let Z=l[Y],k=l[ce],se=l[j];if(be.push(Z.x,Z.y,Z.z),be.push(k.x,k.y,k.z),be.push(se.x,se.y,se.z),O){let J=p[Y],re=p[ce],he=p[j];ee.push(J.x,J.y,J.z),ee.push(re.x,re.y,re.z),ee.push(he.x,he.y,he.z)}if(G){let J=M[Y],re=M[ce],he=M[j];ue.push(J.r,J.g,J.b),ue.push(re.r,re.g,re.b),ue.push(he.r,he.g,he.b)}if(P){let J=m[Y],re=m[ce],he=m[j];_e.push(J.x,J.y),_e.push(re.x,re.y),_e.push(he.x,he.y)}if(F){let J=D[Y],re=D[ce],he=D[j];Ie.push(J.x,J.y),Ie.push(re.x,re.y),Ie.push(he.x,he.y)}}for(;ke&&Ce<t;){Ce++,ke=!1,K=be,be=[],O&&(X=ee,ee=[]),G&&(Q=ue,ue=[]),P&&(oe=_e,_e=[]),F&&(le=Ie,Ie=[]);for(let Y=0,ce=0,j=K.length;Y<j;Y+=9,ce+=6){s.fromArray(K,Y+0),r.fromArray(K,Y+3),a.fromArray(K,Y+6),O&&(c.fromArray(X,Y+0),f.fromArray(X,Y+3),d.fromArray(X,Y+6)),G&&(g.fromArray(Q,Y+0),_.fromArray(Q,Y+3),x.fromArray(Q,Y+6)),P&&(T.fromArray(oe,ce+0),y.fromArray(oe,ce+2),b.fromArray(oe,ce+4)),F&&(S.fromArray(le,ce+0),L.fromArray(le,ce+2),C.fromArray(le,ce+4));let Z=s.distanceToSquared(r),k=r.distanceToSquared(a),se=s.distanceToSquared(a);Z>i||k>i||se>i?(ke=!0,Z>=k&&Z>=se?(o.lerpVectors(s,r,.5),O&&u.lerpVectors(c,f,.5),G&&h.lerpColors(g,_,.5),P&&E.lerpVectors(T,y,.5),F&&U.lerpVectors(S,L,.5),ht(0,3,2),ht(3,1,2)):k>=Z&&k>=se?(o.lerpVectors(r,a,.5),O&&u.lerpVectors(f,d,.5),G&&h.lerpColors(_,x,.5),P&&E.lerpVectors(y,b,.5),F&&U.lerpVectors(L,C,.5),ht(0,1,3),ht(3,2,0)):(o.lerpVectors(s,a,.5),O&&u.lerpVectors(c,d,.5),G&&h.lerpColors(g,x,.5),P&&E.lerpVectors(T,b,.5),F&&U.lerpVectors(S,C,.5),ht(0,1,3),ht(3,1,2))):ht(0,1,2)}}let $=new _t;return $.setAttribute("position",new nt(be,3)),O&&$.setAttribute("normal",new nt(ee,3)),G&&$.setAttribute("color",new nt(ue,3)),P&&$.setAttribute("uv",new nt(_e,2)),F&&$.setAttribute("uv1",new nt(Ie,2)),$}};var fn="#05060a",ut=Math.PI*2,Si={melee:{c:"#ff2a55",d:"#8c1030",l:"#ff8fa6"},gun:{c:"#14c4f5",d:"#0a5b86",l:"#a6f1ff"},blast:{c:"#ffb400",d:"#a35400",l:"#ffe98a"}};function Ge(n,e,t,i=5,s=!0){n.beginPath(),e.forEach((r,a)=>r.length===2?n[a?"lineTo":"moveTo"](r[0],r[1]):n.quadraticCurveTo(...r)),s&&n.closePath(),t&&(n.fillStyle=t,n.fill()),i&&(n.lineWidth=i,n.strokeStyle=fn,n.lineJoin="round",n.stroke())}function Mi(n,e,t,i,s,r,a,o,l=.38,c=.72){let f=n.createLinearGradient(e,t,i,s);return f.addColorStop(0,r),f.addColorStop(l,r),f.addColorStop(l+.01,a),f.addColorStop(c,a),f.addColorStop(c+.01,o),f.addColorStop(1,o),f}function ai(n,e,t,i=0){for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ut+i),(Zs[0]||Zs[1]!==1)&&(n.translate(Zs[0],0),n.scale(1-Zs[0]*.006,Zs[1])),t(s),n.restore()}function Jo(n,e,t,i,s,r,a=5){n.lineCap="butt",a&&(n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s+a*2,n.strokeStyle=fn,n.stroke()),n.beginPath(),n.arc(0,0,e,t,i),n.lineWidth=s,n.strokeStyle=r,n.stroke()}function mi(n,e,t,i){n.save(),n.shadowColor=e,n.shadowBlur=t,i(),n.restore()}function $v(n,e,t){Jo(n,76,0,ut,25,"#2c3440",5.5),Jo(n,85.5,0,ut,6,"#a9b7c6",0),Jo(n,81.5,0,ut,2.5,"#5c697a",0),Jo(n,66,0,ut,5,"#141922",0),ai(n,t*6,()=>{n.beginPath(),n.moveTo(68,0),n.lineTo(80,0),n.lineWidth=2,n.strokeStyle="rgba(5,6,10,.7)",n.stroke()}),ai(n,t,()=>{let i=ut/t*.33,s=65,r=88;n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(0,0,66,-i,i),n.lineWidth=11,n.strokeStyle=e.d,n.stroke(),n.fillStyle=e.d;for(let a=72;a<80;a+=3.6)for(let o=-i;o<i;o+=.052){let l=(80-a)/9*1.5;n.beginPath(),n.arc(Math.cos(o+a%2*.02)*a,Math.sin(o+a%2*.02)*a,l,0,ut),n.fill()}n.beginPath(),n.arc(0,0,87,-i,i),n.lineWidth=5,n.strokeStyle=e.l,n.stroke(),n.beginPath(),n.moveTo(64,-7),n.lineTo(76,-7),n.lineTo(80,0),n.lineTo(76,7),n.lineTo(64,7),n.lineWidth=2.6,n.strokeStyle=fn,n.stroke(),n.restore(),n.beginPath(),n.arc(0,0,r,-i,i),n.lineTo(Math.cos(i*.8)*s,Math.sin(i*.8)*s),n.arc(0,0,s,i*.8,-i*.8,!0),n.closePath(),n.lineWidth=4,n.strokeStyle=fn,n.stroke()}),ai(n,t,()=>{n.beginPath(),n.arc(77,0,4.6,0,ut),n.fillStyle="#d5dfea",n.fill(),n.lineWidth=2.6,n.strokeStyle=fn,n.stroke()},ut/t/2)}var Kv={vibrosword(n){let e=Si.melee;ai(n,2,()=>{let t=[[60,-62],[104,-70,118,-22],[127,12,104,58],[112,16,94,-14],[84,-34,60,-34]];mi(n,e.c,14,()=>Ge(n,t,"#e9f2fb",6)),n.save(),Ge(n,t,null,0),n.clip(),Ge(n,[[60,-62],[100,-64,110,-20],[117,10,104,58],[104,14,92,-10],[82,-30,60,-34]],"#9fb0c4",0),n.restore(),Ge(n,t,null,6),n.beginPath(),n.moveTo(72,-58),n.quadraticCurveTo(108,-60,116,-20),n.quadraticCurveTo(122,8,108,44),n.lineWidth=4,n.strokeStyle=e.c,n.stroke()})},chainaxe(n){let e=Si.melee;ai(n,3,()=>{let t=[];for(let i=0;i<=9;i++){let s=-.46+.92*i/9;if(t.push([Math.cos(s)*118,Math.sin(s)*118]),i<9){let r=s+.055;t.push([Math.cos(r)*127,Math.sin(r)*127])}}Ge(n,[[72,-16],[92,-44],...t,[92,44],[72,16]],"#d5dee8",5.5),Ge(n,[[74,-12],[92,-34],[108,-36],[112,0],[108,36],[92,34],[74,12]],e.c,4.5),Ge(n,[[78,4],[110,6],[106,32],[93,30]],e.d,0),Ge(n,[[90,-28],[105,-30],[107,-22],[88,-20]],e.l,0)})},plasmascythe(n){let e={c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"};ai(n,2,()=>{let t=[[58,60],[122,40,118,-26],[112,-60,78,-92],[96,-50,92,-18],[88,22,58,38]];mi(n,"#c86bff",24,()=>Ge(n,t,e.c,5.5)),n.save(),Ge(n,t,null,0),n.clip(),Ge(n,[[64,62],[132,40,126,-30],[118,-64,78,-92],[106,-52,104,-20],[100,26,60,50]],"#fbe9ff",0),n.restore(),Ge(n,t,null,5.5)})},hydrohammer(n){let e=Si.melee;ai(n,4,()=>{Ge(n,[[84,-11],[104,-11],[104,11],[84,11]],Mi(n,0,-11,0,11,"#f3f8ff","#a9b7c6","#5f6c7c"),5),Ge(n,[[101,-29],[120,-29],[126,-22],[126,22],[120,29],[101,29]],Mi(n,0,-29,0,29,e.l,e.c,e.d,.2,.68),5.5),Ge(n,[[107,-29],[112,-29],[112,29],[107,29]],"#fcee0a",3)})},gatling(n){let e=Si.gun;ai(n,6,()=>{for(let t of[-9,0,9])Ge(n,[[88,t-4.5],[122,t-4.5],[122,t+4.5],[88,t+4.5]],Mi(n,0,t-4.5,0,t+4.5,"#eef5fb","#93a2b3","#525f6e"),3.5);Ge(n,[[108,-16],[114,-16],[114,16],[108,16]],e.c,4),n.fillStyle="#ffd23d";for(let t of[-9,0,9])n.beginPath(),n.arc(123,t,2.6,0,ut),n.fill()})},shotgun(n){let e={c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"};ai(n,6,()=>{Ge(n,[[88,-14],[112,-14],[112,14],[88,14]],Mi(n,0,-14,0,14,e.l,e.c,e.d,.25,.7),5),Ge(n,[[110,-16],[123,-16],[123,16],[110,16]],Mi(n,0,-16,0,16,"#fff3a8","#f0c02a","#9a6a08"),5)})},railgun(n){let e=Si.gun;n.save(),Ge(n,[[-126,-20],[-104,-42],[-78,-36],[-78,36],[-104,42],[-126,20]],e.d,5.5),Ge(n,[[-118,-14],[-102,-30],[-92,-28],[-92,28],[-102,30],[-118,14]],e.c,4),mi(n,"#6ff",22,()=>Ge(n,[[84,-7],[126,-7],[126,7],[84,7]],"#eaffff",0));for(let t of[-1,1]){n.save(),n.scale(1,t),Ge(n,[[76,8],[126,8],[126,20],[112,27],[76,34]],t<0?"#c4d0dd":"#7d8b9b",5.5);for(let i of[90,102,114])Ge(n,[[i,9],[i+5,9],[i+5,19],[i,19]],e.c,2.5);n.restore()}n.restore()},smartpistol(n){let e={c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"};ai(n,2,()=>{Ge(n,[[84,30],[100,34],[110,16],[126,10],[124,-52],[104,-56],[98,-18],[84,-10]],Mi(n,84,0,126,0,"#5d6b7b","#aebccb","#eef4fa",.35,.75),5.5),Ge(n,[[108,-52],[120,-50],[121,-4],[109,0]],e.c,4),mi(n,e.c,14,()=>{n.fillStyle="#eafff6",n.beginPath(),n.arc(114,-58,5,0,ut),n.fill()})})},missilepod(n){let e=Si.blast;ai(n,4,()=>{for(let t of[-17,0,17])Ge(n,[[104,t-7],[114,t-7],[128,t-5,128,t],[128,t+5,114,t+7],[104,t+7]],"#ff2a55",4);Ge(n,[[84,-30],[110,-30],[110,30],[84,30]],Mi(n,0,-30,0,30,e.l,e.c,e.d,.2,.7),5.5),n.fillStyle=fn;for(let t of[-20,0,20])Ge(n,[[90,t-5],[104,t-9],[104,t+1],[90,t+5]],fn,0)})},grenade(n){let e={c:"#8bd943",d:"#3e7413",l:"#dcff9f"};ai(n,6,()=>{n.beginPath(),n.arc(106,0,20,0,ut),n.fillStyle=e.c,n.fill(),n.save(),n.clip(),n.beginPath(),n.arc(98,6,20,0,ut),n.fillStyle=e.d,n.globalAlpha=.55,n.fill(),n.globalAlpha=1,n.beginPath(),n.arc(112,-8,6,0,ut),n.fillStyle=e.l,n.fill(),n.restore(),n.lineWidth=5.5,n.strokeStyle=fn,n.beginPath(),n.arc(106,0,20,0,ut),n.stroke(),Ge(n,[[103,-20],[108,-20],[108,20],[103,20]],"#fcee0a",3)})},flamer(n){let e={c:"#ff5a1f",d:"#94220a",l:"#ffc06b"};ai(n,3,()=>{let t=[[98,-18],[122,-10,126,26],[128,54,104,78],[112,44,96,30],[92,10,98,-18]];mi(n,"#ff7a1a",20,()=>Ge(n,t,"#ff4a1a",5.5)),Ge(n,[[102,-8],[116,2,118,26],[118,42,108,58],[112,34,101,24],[99,10,102,-8]],"#ffd23d",0),Ge(n,[[80,-34],[104,-38],[116,-18],[110,2],[80,6]],Mi(n,0,-38,0,6,"#dfe8f1","#8e9cad","#4d5967",.3,.7),5.5)})},emp(n){let e={c:"#3d7bff",d:"#152f93",l:"#b8d2ff"};Jo(n,112,0,ut,9,"#1b2b66",5),mi(n,"#6fb0ff",20,()=>{n.beginPath();for(let t=0;t<=48;t++){let i=t/48*ut,s=112+(t%2?7:-7);n.lineTo(Math.cos(i)*s,Math.sin(i)*s)}n.closePath(),n.lineWidth=4,n.strokeStyle="#dff0ff",n.lineJoin="miter",n.stroke()}),ai(n,6,()=>{Ge(n,[[92,-13],[122,-15],[127,0],[122,15],[92,13]],Mi(n,0,-15,0,15,e.l,e.c,e.d,.25,.7),5.5),Ge(n,[[104,-9],[115,-9],[115,9],[104,9]],"#eaf6ff",3)})}},Qv={vibrosword:[Si.melee,4],chainaxe:[Si.melee,3],plasmascythe:[{c:"#b44dff",d:"#5a1a99",l:"#e6c2ff"},4],hydrohammer:[Si.melee,4],gatling:[Si.gun,6],shotgun:[{c:"#ff7a1a",d:"#9c3600",l:"#ffc78f"},6],railgun:[Si.gun,5],smartpistol:[{c:"#2fe39a",d:"#0c7a55",l:"#b5ffdc"},4],missilepod:[Si.blast,4],grenade:[{c:"#8bd943",d:"#3e7413",l:"#dcff9f"},6],flamer:[{c:"#ff5a1f",d:"#94220a",l:"#ffc06b"},3],emp:[{c:"#3d7bff",d:"#152f93",l:"#b8d2ff"},6]},jv={vibrosword:[-9,1.12],chainaxe:[-10,1.2],plasmascythe:[-6,1.1],hydrohammer:[-10,1.25],gatling:[-13,1.35],shotgun:[-12,1.15],railgun:[0,1.15],smartpistol:[-8,1.15],missilepod:[-10,1.25],grenade:[-7,1.25],flamer:[-6,1.12],emp:[-4,1.2]},Zs=[0,1];function df(n,e){Zs=[0,1],$v(n,...Qv[e]),Zs=jv[e],Kv[e](n),Zs=[0,1]}var $t=41,ft=(n,e,t,i=0)=>{for(let s=0;s<e;s++)n.save(),n.rotate(s/e*ut+i),t(s),n.restore()};function Xt(n,e,t,i,s=5){n.beginPath(),n.arc(0,0,t,0,ut),n.arc(0,0,e,0,ut,!0),n.fillStyle=i,n.fill(),s&&(n.lineWidth=s,n.strokeStyle=fn,n.beginPath(),n.arc(0,0,t,0,ut),n.stroke(),n.beginPath(),n.arc(0,0,e,0,ut),n.stroke())}function kt(n,e,t,i,s,r=4){n.beginPath(),n.arc(e,t,i,0,ut),s&&(n.fillStyle=s,n.fill()),r&&(n.lineWidth=r,n.strokeStyle=fn,n.stroke())}function St(n,e,t,i,s=0){n.lineJoin=n.lineCap="round";let r=()=>{n.beginPath(),e.forEach((a,o)=>a.length===2?n[o?"lineTo":"moveTo"](a[0],a[1]):a.length===4?n.quadraticCurveTo(...a):n.bezierCurveTo(...a))};s&&(r(),n.lineWidth=t+s*2,n.strokeStyle=fn,n.stroke()),r(),n.lineWidth=t,n.strokeStyle=i,n.stroke()}function Ch(n,e,t,i,s,r,a,o=5){let l=()=>{n.beginPath(),n.arc(0,0,t,-i,i),n.arc(0,0,e,i,-i,!0),n.closePath()};l(),n.fillStyle=s,n.fill(),n.save(),n.clip();let c=t-e;n.lineWidth=c*.5,n.strokeStyle=r,n.beginPath(),n.arc(0,0,e,-i,i),n.stroke(),n.fillStyle=r;for(let f=0;f<4;f++){let d=e+c*(.32+f*.1),u=.07*80/d;for(let p=-i-u;p<i+u;p+=u)n.beginPath(),n.arc(Math.cos(p+f%2*u/2)*d,Math.sin(p+f%2*u/2)*d,c*.055*(1-f*.2),0,ut),n.fill()}n.lineWidth=c*.2,n.strokeStyle=a,n.beginPath(),n.arc(0,0,t-1,-i,i),n.stroke(),n.restore(),o&&(l(),n.lineWidth=o,n.strokeStyle=fn,n.lineJoin="round",n.stroke())}function ey(n,e){e.forEach((t,i)=>t.length===2?n[i?"lineTo":"moveTo"](t[0],t[1]):n.quadraticCurveTo(...t)),n.closePath()}function ns(n,e,t){n.save(),n.beginPath(),ey(n,e),n.clip(),t(),n.restore()}function Zo(n,e,t,i=5,s="#d5dfea"){kt(n,e,t,i,s,3),St(n,[[e-i*.5,t],[e+i*.5,t]],1.8,fn)}function ln(n,e,t,i=56){Xt(n,$t,i,"#1b222d",5),n.beginPath(),n.arc(0,0,($t+i)/2+1,0,ut),n.lineWidth=5,n.strokeStyle=e,n.stroke(),n.beginPath(),n.arc(0,0,($t+i)/2+2,0,ut),n.lineWidth=1.6,n.strokeStyle=t,n.stroke()}var ff=(n,e,t,i,s,r,a=0,o='900 %px "Arial Black", Arial')=>{n.save(),n.translate(t,i),n.rotate(a),n.font=o.replace("%",s),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=s*.26,n.strokeStyle=fn,n.strokeText(e,0,0),n.fillStyle=r,n.fillText(e,0,0),n.restore()},ty={berserker(n){Xt(n,$t,96,"#4a0d1a"),ft(n,6,()=>{let e=[[52,-26],[84,-52],[96,-42],[124,-30],[112,-12],[124,8],[98,12],[88,30],[62,22]];Ge(n,e,"#ff3348",0),ns(n,e,()=>{Ge(n,[[50,2],[92,-10],[130,0],[98,40],[50,34]],"#a30f2b",0),St(n,[[62,-28],[86,-46],[98,-38],[122,-29]],7,"#ff9aa6")}),Ge(n,e,null,5.5),St(n,[[70,-12],[84,-18],[92,-8],[106,-14]],3.5,fn)}),ln(n,"#d5dee8","#fff"),ft(n,6,()=>Ge(n,[[52,-7],[70,0],[52,7]],"#eef4fa",4),.52)},guardian(n){Xt(n,$t,100,"#3c4756"),ft(n,6,()=>{Ch(n,66,108,.24,"#fcee0a","#b28a00","#fffbb0")},ut/12),ft(n,6,()=>{let e=[[58,-22],[92,-34],[118,-26],[126,0],[118,26],[92,34],[58,22]];Ge(n,e,"#8fa3b8",0),ns(n,e,()=>{n.fillStyle="#56677b",n.fillRect(50,4,80,40),St(n,[[92,-31],[116,-23],[123,0]],7,"#e3edf6")}),Ge(n,e,null,5.5),Ge(n,[[80,-12],[104,-12],[110,0],[104,12],[80,12]],"#4da3ff",4)}),ln(n,"#4da3ff","#dff0ff")},assassin(n){Xt(n,$t,86,"#191327"),ft(n,6,e=>{let t=[[46,10],[70,-44,126,-34],[104,-12,100,18],[92,46,58,42]];Ge(n,t,e%2?"#2b2440":"#b066ff",0),ns(n,t,()=>{Ge(n,[[46,14],[78,-20,128,-34],[100,0,98,22],[90,50,50,46]],e%2?"#15101f":"#6a2bb8",0),St(n,[[56,-4],[76,-36,122,-35]],6,e%2?"#6b5a99":"#ead2ff")}),Ge(n,t,null,5.5)}),ln(n,"#b066ff","#f1e2ff")},mage(n){Xt(n,$t,104,"#0c3b46"),n.save(),n.globalAlpha=1;for(let e of[74,98]){let t=[0,1,2,3,4,5].map(i=>[Math.cos(i*ut/6)*e,Math.sin(i*ut/6)*e]);mi(n,"#29e0d0",10,()=>St(n,[...t,t[0]],4,"#29e0d0"))}n.restore(),ft(n,6,e=>{let t=[[84,-20],[114,-24],[124,-12],[124,12],[114,24],[84,20]];Ge(n,t,"#1fbcae",0),ns(n,t,()=>{n.fillStyle="#0d7a75",n.fillRect(80,4,50,30),St(n,[[90,-20],[114,-21],[121,-12]],5,"#c4fff8")}),Ge(n,t,null,5.5);let i=[[[95,-9],[113,0],[95,9]],[[95,0],[113,0]],[[95,-9],[113,-9],[95,9],[113,9]],[[104,-10],[104,10]],[[95,-9],[113,9]],[[113,-9],[95,0],[113,9]]][e];St(n,i,4.5,"#eafffc",2.5)}),ln(n,"#29e0d0","#eafffc",60)},hunter(n){Xt(n,$t,88,"#16332c"),ft(n,5,()=>{let e=[[48,26],[64,-30],[100,-50],[126,-14],[104,-18],[96,10],[112,22],[80,44]];Ge(n,e,"#2f7d5c",0),ns(n,e,()=>{Ge(n,[[48,28],[70,-8],[98,-20],[96,12],[114,24],[80,46]],"#17483a",0),St(n,[[65,-29],[100,-47],[124,-15]],6,"#a4f5cf")}),Ge(n,e,null,5.5),mi(n,"#00f0ff",10,()=>St(n,[[66,14],[76,-14],[98,-30]],5,"#7ff8ff"))}),ln(n,"#ffa53d","#ffe2b8")},mechcat(n){for(let e of[-1,1])n.save(),n.scale(e,1),Ge(n,[[34,-84],[92,-126],[104,-46]],"#ff9f1a",6),Ge(n,[[60,-86],[85,-106],[90,-66]],"#ffd6ea",4),n.restore();Xt(n,$t,106,"#ff9f1a",6),n.save(),n.beginPath(),n.arc(0,0,103,0,ut),n.arc(0,0,$t,0,ut,!0),n.clip(),Ge(n,[[-130,10],[0,46],[130,10],[130,130],[-130,130]],"#fff6ea",5),n.fillStyle="rgba(190,90,0,.55)";for(let e=64;e<110;e+=9)for(let t=-110;t<110;t+=9)n.beginPath(),n.arc(t+e%2*4,e,(e-58)/16,0,ut),n.fill();for(let e of[-24,0,24])Ge(n,[[e-8,-112],[e+8,-112],[e,-66]],"#7a3d00",4);n.restore();for(let e of[-1,1])for(let t of[-6,12,30])St(n,[[e*62,8+t*.6],[e*98,t]],4.5,fn);for(let e of[-1,1]){kt(n,e*74,78,27,"#ffb84d",5.5),kt(n,e*74,85,10,"#ff6fae",3);for(let t of[-1,0,1])kt(n,e*74+t*12,67+Math.abs(t)*4,5,"#ff6fae",2.5)}ln(n,"#00f0ff","#dffcff",54)},rat(n){ft(n,12,()=>Ge(n,[[92,-13],[120,-9],[120,9],[92,13]],"#b8492f",5)),Xt(n,$t,104,"#d95a3a"),Xt(n,60,82,"#5a2417",4),ft(n,6,()=>{let e=[];for(let t=0;t<6;t++)e.push([93+Math.cos(t*ut/6)*13,Math.sin(t*ut/6)*13]);Ge(n,e,"#d5dee8",4),kt(n,93,0,5.5,"#5c697a",3)}),ft(n,9,()=>Ge(n,[[58,-8],[78,4],[58,10]],"#ffb39c",3.5)),ln(n,"#ff6b6b","#ffe0dc")},rex(n){Xt(n,$t,92,"#3b1018"),ft(n,4,()=>{let e=[[58,-34],[92,-40],[118,-34],[126,-14],[126,16],[116,34],[90,40],[58,34]];Ge(n,e,"#e8364a",0),ns(n,e,()=>{n.fillStyle="#961529",n.fillRect(50,14,90,40),n.fillStyle="#ff93a0",n.fillRect(50,-44,90,10)}),Ge(n,e,null,6);for(let t of[-17,0,17])St(n,[[100,t],[125,t]],4.5,fn);for(let t of[-26,-9,8,25])kt(n,109,t,5.5,"#e8f0f8",3);Ge(n,[[62,-20],[80,-24],[80,24],[62,20]],"#6d7c8d",4)}),ft(n,4,()=>Zo(n,78,0,9),ut/8),ln(n,"#ffd23d","#fff7c9")},octo(n){ft(n,8,e=>{let t=e%2?"#8a5cff":"#29c4ff",i=e%2?"#4a27b0":"#0f6aa8";St(n,[[60,0],[88,-30,112,-18],[128,0,112,12],[98,20,97,4]],17,i,5),St(n,[[60,-3],[88,-33,111,-20],[124,-4,111,8]],9,t);for(let[r,a]of[[80,-14],[93,-19],[106,-14]])kt(n,r,a+5,3.2,"#ffd0ee",0)}),Xt(n,$t,78,"#6b46e0"),ft(n,8,()=>kt(n,66,0,6,"#29e0ff",3.5),ut/16),ln(n,"#ff7ad9","#ffe3f7",54)},rider(n){ft(n,2,()=>{for(let e of[-1,1]){let t=[[30,e*82],[66,e*92,92,e*64],[108,e*46,122,e*40]];St(n,t,14,"#93a2b3",5),St(n,t,5,"#f3f8ff"),kt(n,121,e*40,8,"#ff7a1a",4.5)}}),ft(n,2,()=>{n.save(),n.translate(0,-82),Xt(n,16,40,"#171b23",5),n.save(),ft(n,14,()=>St(n,[[34,0],[40,0]],4,"#5c697a")),ft(n,8,()=>St(n,[[8,0],[25,0]],3.5,"#d5dfea")),n.restore(),n.beginPath(),n.arc(0,0,25,0,ut),n.lineWidth=5,n.strokeStyle="#ffb000",n.stroke(),kt(n,0,0,9,"#d5dfea",4),n.restore()});for(let e of[0,ut/2]){n.save(),n.rotate(e),Ch(n,60,92,.62,"#ff7a1a","#9c3600","#ffd9b5");for(let t of[-26,0,26])Ge(n,[[72,t-6],[98,t-6],[98,t+6],[72,t+6]],"#93a2b3",4);n.restore()}Xt(n,$t,70,"#ffb000"),ft(n,6,()=>Ge(n,[[58,-5],[70,-9],[70,9],[58,5]],fn,0)),ln(n,"#d5dfea","#fff",57)},tesla(n){Xt(n,$t,108,"#24324a"),Xt(n,90,108,"#5b7492",4),mi(n,"#7fdfff",16,()=>ft(n,9,()=>St(n,[[72,-14],[84,-4],[76,2],[88,14]],4.5,"#dff8ff"))),ft(n,3,()=>{for(let[e,t]of[[64,20],[77,26],[90,30],[103,26]])Ge(n,[[e-5,-t],[e+6,-t],[e+6,t],[e-5,t]],Mi(n,0,-t,0,t,"#ffe0b8","#e8893a","#8a4312",.28,.7),4.5);mi(n,"#7fdfff",18,()=>kt(n,118,0,9,"#eafaff",4))}),ln(n,"#7fdfff","#fff",58)},cactus(n){ft(n,6,()=>{let e=[[54,-20],[84,-42,112,-26],[130,0,112,26],[84,42,54,20]];Ge(n,e,"#3fd67f",0),ns(n,e,()=>{n.fillStyle="#1c8a4d",n.fillRect(50,10,90,40);for(let t of[-14,0,14])St(n,[[56,t*.7],[86,t*1.6,120,t*.6]],3.5,"#0f5c33");St(n,[[62,-25],[86,-36,110,-24]],5,"#c8ffdf")}),Ge(n,e,null,5.5);for(let[t,i,s]of[[118,-18,-.7],[125,0,0],[118,18,.7],[92,-34,-1.3],[92,34,1.3]])St(n,[[t,i],[t+Math.cos(s)*9,i+Math.sin(s)*9]],3,"#fffbe0",2.2)}),ft(n,6,e=>{if(e%2)return kt(n,88,0,6,"#1c8a4d",4);for(let t=0;t<5;t++)kt(n,88+Math.cos(t*ut/5)*9,Math.sin(t*ut/5)*9,7,"#ff6fae",3);kt(n,88,0,5.5,"#fcee0a",3)},ut/12),ln(n,"#59f2a1","#e4fff0",54)},erin(n){Xt(n,$t,96,"#37424f"),ft(n,3,()=>{let e=[[52,-42],[92,-58],[118,-42],[127,0],[118,42],[92,58],[52,42]];Ge(n,e,"#fcee0a",0),ns(n,e,()=>{n.fillStyle="#c39a00",n.fillRect(40,18,100,50),Ge(n,[[86,-70],[104,-70],[104,70],[86,70]],"#3c4756",4),n.save(),n.translate(95,0),Ge(n,[[-9,-12],[9,-12],[9,12],[-9,12]],"#00f0ff",4),n.restore(),St(n,[[93,-55],[116,-40],[124,0]],6,"#fffcc4")}),Ge(n,e,null,6);for(let t of[-34,34])Zo(n,72,t,5.5);St(n,[[104,26],[112,34],[106,40],[114,48]],3.5,fn)}),ln(n,"#8fa3b8","#f0f6fb")},jack(n){Xt(n,$t,116,"#c96a14",6),ft(n,6,()=>{Ch(n,60,114,.17,"#ffa53d","#a8520a","#ffe3bd",4.5),kt(n,88,0,.1,null,0)},ut/12),ft(n,6,()=>{kt(n,88,0,21,"#2a1a10",5.5),kt(n,88,0,14,Mi(n,78,-12,98,12,"#fff2b0","#e8b52a","#8d620a"),4),kt(n,88,0,5,"#b03018",3)});for(let e=0;e<4;e++)n.save(),n.rotate(e*ut/4+ut/24*2),Ge(n,[[108,-6],[127,0],[108,6]],"#ff2a55",4),n.restore();ln(n,"#ff2a55","#ffd0da",57)},dj(n){Xt(n,$t,120,"#15121c",6);for(let t=72;t<116;t+=6)n.beginPath(),n.arc(0,0,t,0,ut),n.lineWidth=1.4,n.strokeStyle="#3a3247",n.stroke();n.save(),n.globalAlpha=.28;for(let t of[.5,.5+ut/2])n.beginPath(),n.moveTo(0,0),n.arc(0,0,118,t,t+.5),n.closePath(),n.fillStyle="#fff",n.fill();n.restore();let e=[22,34,16,44,28,38,18,30,46,20,36,26];ft(n,24,t=>{let i=e[t%12];Ge(n,[[66,-5],[66+i,-7],[66+i,7],[66,5]],t%2?"#ff7ad9":"#7fdfff",3.5)}),Xt(n,$t,64,"#ff4fc4",5),n.beginPath(),n.arc(0,0,58,0,ut),n.lineWidth=4,n.strokeStyle="#ffd0f0",n.stroke(),ft(n,4,()=>kt(n,112,0,6.5,"#fcee0a",4))},spam(n){Xt(n,$t,104,"#e8a800"),ft(n,6,e=>{n.save(),n.translate(90,0),n.rotate(.35);let t=34,i=25;Ge(n,[[-i,-t],[i,-t],[i,t],[-i,t]],"#ffffff",5.5),Ge(n,[[i,-t],[i,t],[-4,0]],"#ffe24a",4.5),St(n,[[-i,-t],[-6,-5]],3.5,fn),St(n,[[-i,t],[-6,5]],3.5,fn),e%2?(kt(n,2,0,11,"#ff2a55",4.5),ff(n,"!",2,0,15,"#fff",Math.PI/2)):kt(n,2,0,8,"#00c8f0",4),n.restore()}),ln(n,"#fcee0a","#fffce0")},nova(n){Xt(n,$t,118,"#0b2a55",6),Xt(n,104,118,"#1586c4",4),ft(n,8,e=>{mi(n,"#00f0ff",6,()=>{St(n,[[58,0],[76,0],[84,e%2?9:-9],[100,e%2?9:-9]],4.5,"#4ff5ff"),St(n,[[62,14],[80,18]],3.5,"#1fb8dc")}),kt(n,98,e%2?9:-9,6,"#eaffff",3.5),kt(n,82,19,4.5,"#ff7ad9",3)}),ft(n,4,()=>{Ge(n,[[80,-17],[104,-17],[104,17],[80,17]],"#123d78",5),St(n,[[86,-9],[98,9]],4.5,"#ff7ad9"),St(n,[[98,-9],[86,9]],4.5,"#ff7ad9");for(let e of[-10,0,10])St(n,[[106,e],[113,e]],4,"#d5dfea")},ut/16),ln(n,"#00f0ff","#eaffff",57)},raven(n){for(let[e,t,i,s,r]of[[12,1,"#4b2a80","#22113f","#c48bff"],[12,.82,"#2a2338","#120e1b","#8d79b8"],[9,.62,"#7a3fd0","#3c1a75","#e2c6ff"]])ft(n,e,()=>{n.scale(t,t);let a=[[50,14],[84,-30,128,-26],[116,-14,118,-4],[104,-4,104,8],[84,14,60,34]];Ge(n,a,i,0),ns(n,a,()=>{Ge(n,[[50,18],[90,-8,130,-26],[120,0,104,12],[84,24,58,40]],s,0),St(n,[[58,0],[86,-24,124,-25]],4.5,r)}),Ge(n,a,null,5)},t*3);ln(n,"#b066ff","#f1e2ff",54)},twins(n){for(let e of[0,1]){n.save(),n.beginPath(),n.rect(e?0:-140,-140,140,280),n.clip(),Xt(n,$t,118,e?"#f2f7fb":"#1fb3aa",6),Xt(n,98,118,e?"#aebccb":"#0c6f70",4),n.fillStyle=e?"#a9b7c6":"#0c7c7a";for(let t=10;t<100;t+=9)for(let i=-96;i<96;i+=9)Math.hypot(i,t)<96&&(n.beginPath(),n.arc(i+t%2*4,t,t/28,0,ut),n.fill());n.restore()}for(let[e,t]of[[-1,"#eafffc"],[1,"#1fb3aa"]])for(let i of[-58,58])St(n,[[e*26,i],[e*52,i],[e*62,i*.75],[e*94,i*.75]],4.5,t,2);St(n,[[0,-118],[0,-$t]],7,"#fcee0a",4),St(n,[[0,$t],[0,118]],7,"#fcee0a",4),ff(n,"0",-77,0,46,"#eafffc"),ff(n,"1",77,0,46,"#29e0d0"),ln(n,"#fcee0a","#fff",53)},chrono(n){ft(n,16,()=>Ge(n,[[104,-9],[124,-7],[124,7],[104,9]],"#d99a2b",4.5)),Xt(n,$t,112,"#f0b83c",5.5),Xt(n,56,98,"#dff6ff",5),ft(n,12,e=>St(n,[[e%3?88:80,0],[95,0]],e%3?4:7,fn)),n.save(),n.rotate(-.95),Ge(n,[[50,-6],[84,-4],[92,0],[84,4],[50,6]],"#2d6fb8",3.5),n.restore(),n.save(),n.rotate(-2.45),Ge(n,[[50,-8],[72,-7],[80,0],[72,7],[50,8]],"#ff2a55",3.5),n.restore(),ft(n,8,()=>Zo(n,105,0,4.5,"#fff3c4"),ut/16),ln(n,"#f0b83c","#fff3c4",57)},david(n){Xt(n,$t,116,"#e3e9ef",6),Xt(n,98,116,"#b7c3cf",4),ft(n,8,()=>{Ge(n,[[62,-13],[96,-13],[96,13],[62,13]],Mi(n,0,-13,0,13,"#ffffff","#d5dee6","#97a5b3",.3,.7),4.5);for(let e of[-5,4])St(n,[[68,e],[90,e]],2.4,"#7d8b99")}),ft(n,16,e=>{n.save(),n.translate(108,0),n.rotate(e%2?1:.7),Ge(n,[[-12,0],[0,-9,13,0],[0,9,-12,0]],"#f6c343",3.5),n.restore()}),St(n,[[70,70],[60,54],[72,44],[64,30]],3.5,"#5c697a"),St(n,[[-88,-58],[-72,-52],[-70,-36]],3.5,"#5c697a"),ln(n,"#f6c343","#fff6d6",57)},sheep(n){ft(n,11,()=>kt(n,100,0,27,"#c9a7ff",6)),kt(n,0,0,104,"#c9a7ff",0),ft(n,11,()=>{n.beginPath(),n.arc(98,0,19,-1.2,1.2),n.lineWidth=7,n.strokeStyle="#f3e9ff",n.stroke()}),ft(n,9,()=>kt(n,78,0,19,"#dcc6ff",4.5),.2),ft(n,9,()=>{n.beginPath(),n.arc(77,2,10,.2,5),n.lineWidth=4,n.strokeStyle="#8a63d8",n.stroke()},.2),ft(n,3,()=>mi(n,"#fcee0a",8,()=>Ge(n,[[92,-4],[104,-20],[103,-7],[115,-8],[100,14],[102,1]],"#fcee0a",4))),Xt(n,$t,64,"#e9dcff",5),ln(n,"#7fdfff","#fff",54)},maiden(n){ft(n,12,e=>Ge(n,[[92,-9],[e%2?114:127,0],[92,9]],e%2?"#d8b46a":"#c4d0dd",4.5)),Xt(n,$t,100,"#2c2533",5.5),Xt(n,90,100,"#d8b46a",4),ft(n,12,e=>{Ge(n,[[56,-7],[78,-13,88,0],[78,13,56,7]],e%2?"#c22b52":"#5a3fa8",4),St(n,[[62,-4],[76,-7]],3,e%2?"#ff9ab0":"#c0a8ff")}),ft(n,12,()=>kt(n,84,0,4.5,"#d8b46a",3),ut/24),ln(n,"#d8b46a","#fff1cf",55)},theseus(n){let e=[["#ff9a4d","#a8501a","#ffd9b5"],["#a9b7c6","#5c697a","#f0f6fb"],["#4fb8ad","#1f6e68","#c4fff8"],["#d9c08a","#8a7038","#fff3cf"],["#c25b5b","#6e2424","#ffc4c4"],["#8fa3b8","#4a5a6c","#e3edf6"],["#ffb36b","#a8601a","#ffe6cc"]],t=[118,108,124,110,120,106,116];Xt(n,$t,96,"#20262f"),ft(n,7,i=>{Ch(n,55,t[i],.41,...e[i],5.5),Zo(n,t[i]-14,16,4.6),Zo(n,t[i]-14,-16,4.6)}),ft(n,7,()=>{for(let i of[70,82,94])St(n,[[i,-8],[i,8]],4,"#f0f6fb",2.5)},ut/14),ln(n,"#ffb36b","#fff",57)},proteus(n){let e=[[44,24],[58,-40,104,-44],[130,-40,124,-20],[118,-4,104,-14],[90,-20,88,4],[88,34,60,46]];ft(n,7,()=>{Ge(n,e,"#ff7ad9",6),ns(n,e,()=>{Ge(n,[[44,30],[70,-10,108,-20],[130,-10,100,10],[90,40,56,54]],"#c22f9b",0),St(n,[[62,-18],[78,-36,104,-37]],7,"#ffe3f7")})}),ft(n,7,t=>kt(n,114+t%3*3,20,5+t%2*3,t%2?"#7fdfff":"#ff7ad9",4)),ln(n,"#7fdfff","#fff",56)},host(n){n.scale(.94,.94),Xt(n,$t,88,"#2b1145"),ft(n,8,e=>{let t=e%2?1:-1,i=[[52,10*t],[74,-34*t,98,-8*t],[112,10*t,124,-12*t]];St(n,i,15,"#6a2bb8",5),St(n,i.map(s=>s.map((r,a)=>a%2?r-3:r)),6,"#cf9bff")}),ft(n,4,()=>{Ge(n,[[70,0],[90,-24,112,0],[90,24,70,0]],"#fdf2ff",5.5),kt(n,91,0,10,"#ff2a8a",4),Ge(n,[[91,-8],[94,0],[91,8],[88,0]],fn,0),kt(n,95,-4,2.4,"#fff",0)},ut/16),ln(n,"#ff2a8a","#ffd0e6",56)},undead(n){Xt(n,$t,92,"#16382c"),mi(n,"#59f2a1",12,()=>ft(n,5,()=>kt(n,76,0,6,"#8dffc4",0),ut/10)),ft(n,10,()=>{St(n,[[54,-8],[84,-22,98,4]],9,"#8d9688",4.5),St(n,[[56,-10],[84,-24,97,0]],4,"#f4f3df")}),ft(n,5,()=>{let e=[[94,-20],[116,-24,124,-4],[126,16,110,20],[104,20,104,13],[92,13],[84,0,94,-20]];n.save(),n.translate(105,0),n.rotate(Math.PI/2),kt(n,0,-5,20,"#ecebd6",5.5),Ge(n,[[-11,8],[11,8],[9,22],[-9,22]],"#ecebd6",5),n.fillStyle="#ecebd6",n.fillRect(-9,4,18,8),kt(n,-8,-4,5.6,"#0f2a20",0),kt(n,8,-4,5.6,"#0f2a20",0),kt(n,-8,-4,2.4,"#8dffc4",0),kt(n,8,-4,2.4,"#8dffc4",0),St(n,[[-3,14],[-3,21]],2.6,fn),St(n,[[4,14],[4,21]],2.6,fn),n.restore()}),ln(n,"#59f2a1","#e4fff0",55)}};function pf(n,e){ty[e](n),n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,$t-2.5,0,ut),n.fill(),n.restore()}var Js=Math.PI*2,bi=272,is=80,xf=n=>n&&n.stops?xf(n.stops[n.stops.length>>1]):typeof n=="string"&&n[0]==="#"?n:null;function ny(){let n=[],e=[],t={M:[1,0,0,1,0,0],fillStyle:"#000",strokeStyle:"#000",lineWidth:1,shadowBlur:0,globalAlpha:1,clip:!1,erase:!1},i=[],s=(d,u)=>{let p=t.M;return[p[0]*d+p[2]*u+p[4],p[1]*d+p[3]*u+p[5]]},r=()=>Math.sqrt(Math.abs(t.M[0]*t.M[3]-t.M[1]*t.M[2])),a=()=>i[i.length-1],o=(d,u,p,g,_,x)=>{let[h,M,T,y,b,E]=t.M;t.M=[h*d+T*u,M*d+y*u,h*p+T*g,M*p+y*g,h*_+T*x+b,M*_+y*x+E]},l=(d,u)=>{for(let p=1;p<=d;p++)a().p.push(s(...u(p/d)))},c=()=>{let d={stops:[],addColorStop(u,p){d.stops.push(p)}};return d},f={save(){e.push({...t})},restore(){t=e.pop()||t},translate(d,u){o(1,0,0,1,d,u)},scale(d,u){o(d,0,0,u,0,0)},rotate(d){o(Math.cos(d),Math.sin(d),-Math.sin(d),Math.cos(d),0,0)},beginPath(){i=[]},closePath(){a()&&(a().closed=!0)},moveTo(d,u){i.push({p:[s(d,u)],l:[d,u]})},lineTo(d,u){if(!a())return f.moveTo(d,u);a().p.push(s(d,u)),a().l=[d,u]},quadraticCurveTo(d,u,p,g){let[_,x]=a().l;l(6,h=>{let M=1-h;return[M*M*_+2*M*h*d+h*h*p,M*M*x+2*M*h*u+h*h*g]}),a().l=[p,g]},bezierCurveTo(d,u,p,g,_,x){let[h,M]=a().l;l(8,T=>{let y=1-T;return[y*y*y*h+3*y*y*T*d+3*y*T*T*p+T*T*T*_,y*y*y*M+3*y*y*T*u+3*y*T*T*g+T*T*T*x]}),a().l=[_,x]},arc(d,u,p,g,_,x){let h=_-g;x&&h>0&&(h-=Js),!x&&h<0&&(h+=Js);let M=Math.abs(h)>Js-.01,T=Math.max(4,Math.min(64,Math.ceil(Math.abs(h)*Math.sqrt(p*r())*1.15)));if(M){i.push({p:Array.from({length:T},(y,b)=>s(d+Math.cos(b/T*Js)*p,u+Math.sin(b/T*Js)*p)),closed:!0,r:p*r(),c:s(d,u),l:[d+p,u]});return}(!a()||a().r)&&i.push({p:[]});for(let y=0;y<=T;y++){let b=g+h*y/T;a().p.push(s(d+Math.cos(b)*p,u+Math.sin(b)*p))}a().l=[d+Math.cos(_)*p,u+Math.sin(_)*p]},rect(d,u,p,g){f.moveTo(d,u),f.lineTo(d+p,u),f.lineTo(d+p,u+g),f.lineTo(d,u+g),f.closePath()},clip(){t.clip=!0},createLinearGradient:c,createRadialGradient:c,fillRect(){},strokeRect(){},fillText(){},strokeText(){},setLineDash(){},drawImage(){},measureText:()=>({width:10}),fill(){let d=xf(t.fillStyle),u=i.length&&i[0].r>78;if(!d||t.erase||t.globalAlpha<.6||t.clip&&!u||d==="#05060a"||!i.length||i[0].p.length<3)return;let p=i[0],g=i.slice(1).filter(_=>_.r&&p.r&&_.r<p.r);p.r&&p.r<66&&Math.hypot(...p.c)<2||n.push({p:p.p,holes:g.map(_=>_.p),c:d,neon:t.shadowBlur>0})},stroke(){let d=xf(t.strokeStyle),u=t.lineWidth*r();if(!(!d||t.erase||t.globalAlpha<.6||t.clip||d==="#05060a"||u<(t.shadowBlur>0?2.5:4))){for(let p of i)if(p.r){if(p.r<62)continue;let g=p.p.length,_=x=>Array.from({length:g},(h,M)=>[p.c[0]+Math.cos(M/g*Js)*x,p.c[1]+Math.sin(M/g*Js)*x]);n.push({p:_(p.r+u/2),holes:[_(p.r-u/2)],c:d,neon:t.shadowBlur>0})}else if(p.p.length>1){let g=p.closed?[...p.p,p.p[0]]:p.p,_=[],x=[];g.forEach((h,M)=>{let T=g[Math.max(0,M-1)],y=g[Math.min(g.length-1,M+1)],b=Math.hypot(y[0]-T[0],y[1]-T[1])||1,E=-(y[1]-T[1])/b*u/2,m=(y[0]-T[0])/b*u/2;_.push([h[0]+E,h[1]+m]),x.unshift([h[0]-E,h[1]-m])}),n.push({p:[..._,...x],holes:[],c:d,neon:t.shadowBlur>0})}}}};for(let d of["fillStyle","strokeStyle","lineWidth","shadowBlur","globalAlpha"])Object.defineProperty(f,d,{get:()=>t[d],set:u=>{t[d]=u}});return Object.defineProperty(f,"globalCompositeOperation",{set:d=>{t.erase=d==="destination-out"},get:()=>"source-over"}),{g:f,out:n}}function mf(n,e,t,i){if(!e)return;let s=n.attributes.position,r=n.attributes.normal,a=(o,l)=>ry(e,o,l);for(let o=0;o<s.count;o++){let l=s.getX(o)/t,c=s.getZ(o)/t;if(s.setY(o,s.getY(o)+a(l,c)),i){let d=(a(l+1.2,c)-a(l-1.2,c))/(2.4*t),u=(a(l,c+1.2)-a(l,c-1.2))/(2*1.2*t),p=Math.hypot(d,1,u);r.setXYZ(o,-d/p,1/p,-u/p)}}}var iy=n=>{let e=0;for(let t=0,i=n.length-1;t<n.length;i=t++)e+=n[i][0]*n[t][1]-n[t][0]*n[i][1];return Math.abs(e/2)},_f=(n,e,t)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++)n[s][1]>t!=n[r][1]>t&&e<(n[r][0]-n[s][0])*(t-n[s][1])/(n[r][1]-n[s][1])+n[s][0]&&(i=!i);return i};function gf(n,e){let t=n.attributes.position,i=[];for(let r=0;r<t.count;r+=3)(t.getY(r)>e||t.getY(r+1)>e||t.getY(r+2)>e)&&i.push(r,r+1,r+2);let s=new _t;for(let r of["position","normal","uv","color"]){let a=n.attributes[r];if(!a)continue;let o=new Float32Array(i.length*a.itemSize);i.forEach((l,c)=>{for(let f=0;f<a.itemSize;f++)o[c*a.itemSize+f]=a.array[l*a.itemSize+f]}),s.setAttribute(r,new Kt(o,a.itemSize))}return s}var t0=(n,e,t)=>{let i=1e9;for(let s of[n.p,...n.holes])for(let r=0,a=s.length-1;r<s.length;a=r++){let[o,l]=s[a],c=s[r][0]-o,f=s[r][1]-l,d=Math.max(0,Math.min(1,((e-o)*c+(t-l)*f)/(c*c+f*f||1))),u=e-o-c*d,p=t-l-f*d;i=Math.min(i,u*u+p*p)}return Math.sqrt(i)},sy=(n,e,t)=>{if(!n.amp||!_f(n.p,e,t))return 0;let i=Math.min(1,t0(n,e,t)/n.deep),s=Math.max(0,Math.min(1,(Math.hypot(e,t)-60)/22));return n.amp*Math.sqrt(1-(1-i)**2)*(n.free?1:s)},ry=(n,e,t)=>{let i=0;for(;n;n=n.on)i+=sy(n,e,t);return Math.min(.2,i)};function vf(n,e,t,i,s,r){let a=new Array(is*is).fill(null),o=new Rh(.13,5),{g:l,out:c}=ny();(n==="crown"?pf:df)(l,e);let f=t/128,d=new Float32Array(is*is),u=bi/is,p=[],g=[],_=[],x=0,h=0;if(n==="crown"){let L=7;for(let U of e)L=(L*31+U.charCodeAt(0))%9973;let C=5+L%3;for(let U of c){let D=Math.max(...U.p.map(([O,G])=>Math.hypot(O,G))),I=Math.min(...U.p.map(([O,G])=>Math.hypot(O,G)));D>78&&I>D*.97&&(U.p=U.p.map(([O,G])=>{let P=(Math.atan2(G,O)/Js+1)%1*C,F=Math.floor(P),K=P-F,X=1-(.1+.14*(L*(F+3)*7%10)/10)*(K<.82?1-K/.82:(K-.82)/.18);return[O*X,G*X]}))}}for(let L of c){let C=iy(L.p);if(C<55)continue;let U=1e9,D=-1e9,I=1e9,O=-1e9;for(let[ce,j]of L.p)U=Math.min(U,ce),D=Math.max(D,ce),I=Math.min(I,j),O=Math.max(O,j);let G=[],P=ce=>Math.max(0,Math.min(is-1,Math.floor((ce+bi/2)/u)));for(let ce=P(I);ce<=P(O);ce++)for(let j=P(U);j<=P(D);j++){let Z=(j+.5)*u-bi/2,k=(ce+.5)*u-bi/2;_f(L.p,Z,k)&&!L.holes.some(se=>_f(se,Z,k))&&G.push(ce*is+j)}let F=G.length?G.map(ce=>d[ce]).sort((ce,j)=>ce-j):[d[P((I+O)/2)*is+P((U+D)/2)]],K=n==="crown"&&L.holes.length&&C>9e3,X=K?.03*h++:Math.min(s*1.7,F[Math.floor(F.length*.62)]),Q=s*(C>9e3?.8:C>1300?1:C>350?.62:.4),oe=Math.min(X+Q,n==="crown"?s*2.1:9);{let ce=new Map;for(let Z of G)a[Z]&&ce.set(a[Z],(ce.get(a[Z])||0)+1);{let Z=[...ce].sort((k,se)=>se[1]-k[1])[0];L.on=!K&&Z&&Z[1]>G.length*.97?Z[0]:null}let j=0;for(let Z of G)j=Math.max(j,t0(L,(Z%is+.5)*u-bi/2,(Math.floor(Z/is)+.5)*u-bi/2));L.deep=Math.max(3,j),L.amp=L.neon||C<120?0:Math.min(n==="crown"?.12:.1,L.deep*f*(K?.3:.6))}for(let ce of G)oe>=d[ce]&&(a[ce]=L),d[ce]=Math.max(d[ce],oe);let le=ce=>ce.map(j=>new Se(j[0]*f,j[1]*f)),be=new gn(le(L.p));for(let ce of L.holes)be.holes.push(new yi(le(ce)));let ee=Math.min(.045,Math.sqrt(C)*f*.09),ue=8e-4*(x++%40),_e;try{_e=new En(be,{depth:Math.max(.02,oe-ee),bevelEnabled:!0,bevelThickness:ee,bevelSize:ee,bevelOffset:-ee*.5,bevelSegments:2,curveSegments:1})}catch{continue}_e=_e.index?_e.toNonIndexed():_e,_e.rotateX(Math.PI/2).translate(0,i+oe-ee*1+ue,0);let Ie=new De(L.c),Ce=_e.attributes.position,ke=_e.attributes.uv,ht=new Float32Array(Ce.count*3);for(let ce=0;ce<Ce.count;ce++){let j=Ce.getX(ce),Z=Ce.getZ(ce);ke.setXY(ce,.5+j/f/bi,.5-Z/f/bi),r&&Ce.setY(ce,Ce.getY(ce)+r*Math.max(0,1-Math.hypot(j,Z)/t)),ht.set([Ie.r,Ie.g,Ie.b],ce*3)}_e.setAttribute("color",new Kt(ht,3));let $=_e.groups[0].count,Y=(ce,j)=>{let Z=new _t;for(let k of["position","normal","uv","color"]){let se=_e.attributes[k];Z.setAttribute(k,new Kt(se.array.slice(ce*se.itemSize,j*se.itemSize),se.itemSize))}return Z};if(L.neon){let ce=gf(Y(0,Ce.count),i+.03);mf(ce,L.on,f,!1),_.push(ce)}else{let ce=gf(Y(0,$),i+.03);L.amp&&ce.attributes.position.count&&(ce=o.modify(ce),ce=ce.index?ce.toNonIndexed():ce),mf(ce,L,f,!0),p.push(ce),ce=gf(Y($,Ce.count),i+.03),mf(ce,L.on,f,!1),g.push(ce)}}let M=L=>(L=L.filter(C=>C.attributes.position.count)).length?Tt(L):null,T={cap:M(p),side:M(g),neon:M(_)},y=M([...p,...g,..._]);for(let L of["normal","uv","color"])y.deleteAttribute(L);let b=Ah(y,.002);b.computeVertexNormals(),T.ink=b;let E=document.createElement("canvas");E.width=E.height=512;let m=E.getContext("2d");m.scale(512/bi,512/bi),m.translate(bi/2,bi/2),(n==="crown"?pf:df)(m,e);let S=new _s(E);return S.colorSpace=mn,S.anisotropy=4,T.map=S,T}var n0=Math.PI*2,Ih=.22,$o={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],V:[7,[[0,10],[2.5,10],[3.5,3.6],[4.5,10],[7,10],[4.9,0],[2.1,0]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],C:[6.2,[[1.1,10],[5.2,10],[6.2,9],[6.2,6.4],[3.9,6.4],[3.9,7.8],[2.4,7.8],[2.4,2.2],[3.9,2.2],[3.9,3.6],[6.2,3.6],[6.2,1],[5.2,0],[1.1,0],[0,1.1],[0,8.9]]],T:[6.2,[[0,10],[6.2,10],[6.2,7.8],[4.3,7.8],[4.3,0],[1.9,0],[1.9,7.8],[0,7.8]]],O:[6.6,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],R:[6.6,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,5.2],[5.5,4.3],[6.6,0],[4.2,0],[3.3,3.7],[2.3,3.7],[2.3,0]],[[2.3,5.7],[4.1,5.7],[4.1,7.9],[2.3,7.9]]],Y:[6.8,[[0,10],[2.5,10],[3.4,6.6],[4.3,10],[6.8,10],[4.6,4],[4.6,0],[2.2,0],[2.2,4]]],D:[6.5,[[0,0],[0,10],[5,10],[6.5,8.5],[6.5,1.5],[5,0]],[[2.4,2.2],[3.7,2.2],[4.1,2.6],[4.1,7.4],[3.7,7.8],[2.4,7.8]]],E:[5.8,[[0,0],[0,10],[5.8,10],[5.8,7.8],[2.4,7.8],[2.4,6.1],[5.1,6.1],[5.1,4],[2.4,4],[2.4,2.2],[5.8,2.2],[5.8,0]]],F:[5.7,[[0,0],[0,10],[5.7,10],[5.7,7.8],[2.4,7.8],[2.4,5.9],[5,5.9],[5,3.8],[2.4,3.8],[2.4,0]]],A:[7,[[0,0],[2,10],[5,10],[7,0],[4.6,0],[4.25,2],[2.75,2],[2.4,0]],[[3.05,4],[3.95,4],[3.5,7.2]]],L:[5.5,[[0,0],[0,10],[2.4,10],[2.4,2.2],[5.5,2.2],[5.5,0]]],G:[6.5,[[1.1,10],[5.4,10],[6.5,9],[6.5,7],[4.1,7],[4.1,7.8],[2.4,7.8],[2.4,2.2],[4.1,2.2],[4.1,3.6],[3.2,3.6],[3.2,5.5],[6.5,5.5],[6.5,1.1],[5.4,0],[1.1,0],[0,1.1],[0,8.9]]],M:[8,[[0,0],[0,10],[2.6,10],[4,5.6],[5.4,10],[8,10],[8,0],[5.7,0],[5.7,5],[4.6,1.8],[3.4,1.8],[2.3,5],[2.3,0]]],B:[6.5,[[0,0],[0,10],[5.2,10],[6.2,9],[6.2,6.1],[5.4,5.2],[6.5,4.2],[6.5,1.1],[5.4,0]],[[2.3,2.1],[4.2,2.1],[4.2,4.2],[2.3,4.2]],[[2.3,6.1],[3.9,6.1],[3.9,7.9],[2.3,7.9]]],H:[6.7,[[0,0],[0,10],[2.4,10],[2.4,6.2],[4.3,6.2],[4.3,10],[6.7,10],[6.7,0],[4.3,0],[4.3,4],[2.4,4],[2.4,0]]],J:[5.8,[[3.4,10],[5.8,10],[5.8,1.1],[4.7,0],[1.1,0],[0,1.1],[0,3.6],[2.3,3.6],[2.3,2.2],[3.4,2.2]]],K:[6.9,[[0,0],[0,10],[2.4,10],[2.4,6.4],[4.1,10],[6.8,10],[4.4,5.3],[6.9,0],[4.2,0],[2.4,3.9],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],Q:[6.9,[[1.1,10],[5.5,10],[6.6,8.9],[6.6,1.9],[7.2,.4],[5.6,-.9],[4.7,0],[1.1,0],[0,1.1],[0,8.9]],[[2.4,2.2],[4.2,2.2],[4.2,7.8],[2.4,7.8]]],U:[6.6,[[0,10],[2.4,10],[2.4,2.2],[4.2,2.2],[4.2,10],[6.6,10],[6.6,1.1],[5.5,0],[1.1,0],[0,1.1]]],W:[9,[[0,10],[2.3,10],[3,4.2],[3.9,8.6],[5.1,8.6],[6,4.2],[6.7,10],[9,10],[7.2,0],[5.3,0],[4.5,4],[3.7,0],[1.8,0]]],X:[7,[[0,10],[2.6,10],[3.5,7.3],[4.4,10],[7,10],[4.9,5],[7,0],[4.4,0],[3.5,2.7],[2.6,0],[0,0],[2.1,5]]],Z:[6.2,[[0,10],[6.2,10],[6.2,7.9],[2.9,2.2],[6.2,2.2],[6.2,0],[0,0],[0,2.1],[3.3,7.8],[0,7.8]]],1:[4,[[0,8.2],[2,10],[4,10],[4,0],[1.6,0],[1.6,6.9],[0,6]]],2:[6.4,[[1,10],[5.4,10],[6.4,9],[6.4,5.8],[2.6,2.2],[6.4,2.2],[6.4,0],[0,0],[0,2.7],[4,6.6],[4,7.8],[2.3,7.8],[2.3,6.7],[0,6.7],[0,9]]],3:[6.4,[[1,10],[5.4,10],[6.4,9],[6.4,6.1],[5.5,5],[6.4,3.9],[6.4,1],[5.4,0],[1,0],[0,1],[0,3.2],[2.3,3.2],[2.3,2.2],[4,2.2],[4,4],[2.2,4],[2.2,6],[4,6],[4,7.8],[2.3,7.8],[2.3,6.8],[0,6.8],[0,9]]],"-":[3.6,[[0,4],[0,6.2],[3.6,6.2],[3.6,4]]],"~":[5,[[0,4.2],[0,6],[1.4,6.8],[3.6,5.6],[5,6.3],[5,4.5],[3.6,3.8],[1.4,5]]]," ":[2.6,null],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]],".":[2.4,[[0,0],[0,2.3],[2.4,2.3],[2.4,0]]]},$s=(n,e,t,i,s,r)=>{let a=new gn(n.map(c=>new Se(...c)));e&&a.holes.push(new yi(e.map(c=>new Se(...c)))),r&&a.holes.push(new yi(r.map(c=>new Se(...c))));let o=new En(a,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:s??-i,bevelSegments:1}).translate(0,0,-t/2);return o.index?o.toNonIndexed():o},ay={win:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]},lose:{a:"#5a6684",b:"#ff1f40",hi:"#8f9ab4",lo:"#5a0a1e",s0:"#4a0a1c",s1:"#0c0610"},vs:{a:"#38c4ff",b:"#ff5cc4",hi:"#ffffff",lo:"#3a6fc0",s0:"#6a2cc0",s1:"#1a0a4a",burst:["#ffc400","#ff4d00"]}};function i0({cel:n,inkOf:e,inkMat:t}){let i={},s=new ct({color:329226}),r=()=>new ct({vertexColors:!0}),a=r(),o=(f,d)=>{let u=f.attributes.position,p=f.attributes.normal,g=[],_=new De;for(let x=0;x<u.count;x++)d(_,u.getX(x),u.getY(x),u.getZ(x),p.getX(x),p.getY(x),p.getZ(x)),g.push(_.r,_.g,_.b);return f.setAttribute("color",new nt(g,3)),f},l=(f,d)=>{d.add(new ze(f,a),new ze(e(f),t))};function c(f){let[d,u]=f.split("|"),p=ay[u],g=new Ve,_=[],x=new De(p.a),h=new De(p.b),M=new De(p.s0),T=new De(p.s1),y=0,b=d.split("/");b.forEach((S,L)=>{let C=[...S].reduce((D,I)=>D+$o[I][0]+.8,-.8);y=Math.max(y,C);let U=-C/2;for(let D of S){let[I,O,G]=$o[D],P=new Ve,F=X=>X.map(([Q,oe])=>[Q-I/2,oe-5]),K=X=>{o(X,(oe,le,be,ee,ue,_e,Ie)=>{let Ce=be/10+.5;Ie>.95?oe.lerpColors(h,x,Hi.smoothstep(Ce,.38,.62)):Ie>.3?oe.set(_e-ue*.5>0?p.hi:p.lo):oe.lerpColors(T,M,Hi.clamp(ee/2.8+.5,0,1))});let Q=X.attributes.position;for(let oe=0;oe<Q.count;oe++)Q.setX(oe,Q.getX(oe)+Q.getY(oe)*Ih);return X.computeVertexNormals(),X};l(K($s(F(O),G&&F(G),2.6,.3)),P),D==="!"&&l(K($s(F([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,2.6,.3)),P),P.userData={x:U+I/2+(b.length>1?(.5-L)*2.6:0),y:(b.length-1)*5.8-L*11.6,i:_.length},U+=I+.8;{let X=$s(F(O),null,1.6,.1,.75),Q=X.attributes.position;for(let oe=0;oe<Q.count;oe++)Q.setXYZ(oe,Q.getX(oe)+Q.getY(oe)*Ih+.25,Q.getY(oe)-.35,Q.getZ(oe)-1.7);if(P.add(new ze(X,s)),D==="!"){let oe=$s(F([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]]),null,1.6,.1,.75),le=oe.attributes.position;for(let be=0;be<le.count;be++)le.setXYZ(be,le.getX(be)+le.getY(be)*Ih+.25,le.getY(be)-.35,le.getZ(be)-1.7);P.add(new ze(oe,s))}}_.push(P),g.add(P)}});let E=b.length*11.6,m=null;if(p.burst){m=new Ve;for(let[S,L,C]of[[1,p.burst[1],-4.2],[.84,p.burst[0],-3]]){let U=[];for(let G=0;G<28;G++){let P=G/28*n0+.11,F=(G%2?.7:1+.16*Math.sin(G*2.7))*S;U.push([Math.cos(P)*(y*.62+5)*F,Math.sin(P)*(E*.72+5)*F])}let I=new De(L),O=I.clone().multiplyScalar(.45);l(o($s(U,null,1.1,.3).translate(0,0,C),(G,P,F,K,X,Q,oe)=>G.copy(oe>.9?I:oe>.3?I.clone().lerp(new De("#ffffff"),.5):O)),m)}g.add(m)}return{root:g,L:_,star:m,w:y*(p.burst?1.24:1.08)+6,h:E*(p.burst?1.44:1.1)+7,look:u}}return{get(f){return i[f]||(i[f]=c(f))},step(f,d,u){let p=f.look==="lose",g=u?1:0;if(f.root.rotation.set(g?0:.05*Math.sin(d*.9),g?-.14:-.05+.24*Math.sin(d*.8),.06),f.star){let _=g?1:Hi.clamp(d/.3,.01,1);f.star.scale.setScalar(_*(1+(g?0:.025*Math.sin(d*5)))),f.star.rotation.z=g?0:.04*Math.sin(d*1.3)}for(let _ of f.L){let x=_.userData,h=g?1:Hi.clamp((d-.1-x.i*.055)/.32,0,1),M=1-(1-h)**3,T=g?0:Math.max(0,Math.sin(d*2.4-x.i*.5)),y=h>=1?0:Math.sin(h*Math.PI);_.visible=h>0,p?(_.position.set(x.x,x.y+(1-M)*26-(x.i%3===1?.7:0),x.i%2?.5:-.3),_.rotation.set(0,0,Math.sin(x.i*5.1)*.07*M+(g?0:.012*Math.sin(d*2+x.i)))):(_.position.set(x.x,x.y+.45*T,(1-M)*40+.7*T),_.rotation.set(0,(1-M)*1.6,0),_.scale.setScalar(1+.2*y))}}}}function yf(){let n=new ui,e=new yn(30,1,100,9e3),t={},i={},s=[],r=()=>new Qt({uniforms:{a:{value:new De},d:{value:0}},vertexShader:"attribute float k; varying float v; varying float y; void main(){ v = k; y = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"uniform vec3 a; uniform float d; varying float v, y; void main(){ vec3 c = v > 2.5 ? mix(a, vec3(1.), .72) : v > 1.5 ? a * .5 : v > .5 ? mix(a * vec3(.82,.74,.86), a, smoothstep(-3., 1.5, y)) : a * vec3(.24,.13,.30); gl_FragColor = vec4(c * (1. + d), 1.); }"}),a=(d,u)=>{let p=d.attributes.normal,g=new Float32Array(p.count);for(let _=0;_<p.count;_++){let x=p.getZ(_),h=p.getY(_)-p.getX(_)*.5;g[_]=x>.9?1:x>.3?h>0?3:2:0}return d.setAttribute("k",new Kt(g,1)),d.deleteAttribute("uv"),d},o=(d,u,p,g)=>{let _=d.attributes.position;for(let x=0;x<_.count;x++)_.setXYZ(x,_.getX(x)+_.getY(x)*Ih+u,_.getY(x)+p,_.getZ(x)+g);return d};function l(d){if(t[d])return t[d];let u=[],p=[],g=[...d].reduce((h,M)=>h+$o[M][0]+.9,-.9),_=-g/2;for(let h of d){let[M,T,y,b]=$o[h];if(T){let E=S=>S&&S.map(([L,C])=>[L,C-5]),m=[[E(T),E(y),E(b)]];h==="!"&&m.push([E([[.15,0],[.15,2.4],[2.6,2.4],[2.6,0]])]);for(let[S,L,C]of m)u.push(o(a($s(S,L,3,.32,null,C)),_,0,0)),p.push(o(a($s(S,null,2.4,.1,.95)),_+.35,-.5,-1.6))}_+=M+.9}let x=h=>{let M=new _t;for(let[T,y]of[["position",3],["k",1]]){let b=h.reduce((S,L)=>S+L.attributes[T].count,0),E=new Float32Array(b*y),m=0;for(let S of h)E.set(S.attributes[T].array,m),m+=S.attributes[T].array.length;M.setAttribute(T,new Kt(E,y))}return M};return t[d]={f:x(u),b:x(p),w:g}}function c(d){return i[d]||(i[d]=[1,.86].map((u,p)=>{let g=[],_=13+d;for(let x=0;x<_*2;x++){let h=x/(_*2)*n0,M=(x%2?.62:1+.17*Math.sin(x*(2.3+d)))*u;g.push([Math.cos(h)*M*10,Math.sin(h)*M*10])}return a($s(g,null,1.6,.25).translate(0,0,p?-3.4:-5))}))}let f=d=>s[d]||(s[d]=(()=>{let u=new Ve,p=[0,1,2,3].map(()=>new ze(void 0,r()));return u.add(...p),n.add(u),{G:u,m:p}})());return{sc:n,cam:e,ok:d=>[...d].every(u=>$o[u]),draw(d,u,p){e.aspect=u/p;let g=p/2/Math.tan(15*Math.PI/180);e.position.set(0,0,g),e.updateProjectionMatrix(),d.forEach((_,x)=>{let{G:h,m:M}=f(x),T=l(_.word),y=c(_.seed%4),b=_.size/10.5,E=Math.min(1,_.age/.22),m=1-(1-E)**3;h.visible=!0,M[0].geometry=T.f,M[1].geometry=T.b,M[2].geometry=y[1],M[3].geometry=y[0],M[0].material.uniforms.a.value.set(_.fill),M[1].material.uniforms.a.value.set(329226),M[2].material.uniforms.a.value.set(_.back),M[3].material.uniforms.a.value.set(789012);let S=Math.max(T.w*.078,1.15),L=1.02;M[2].scale.set(S,L,1),M[3].scale.set(S*1.14,L*1.2,1),h.position.set(_.x-u/2,p/2-_.y,60+x*4),h.scale.setScalar(b*_.pop),h.rotation.set(.1*Math.sin(_.age*5+_.seed),(1-m)*(_.seed%2?1.5:-1.5)+.32*Math.sin(_.age*4.2+_.seed),-_.rot,"ZYX"),M[0].position.z=(1-m)*14+1.2*Math.sin(_.age*9)});for(let _=d.length;_<s.length;_++)s[_].G.visible=!1}}}var Sf=Math.PI*2,s0=5.05,bf=.25,oy=(n,e,t)=>Array.from({length:8},(i,s)=>[n+Math.cos((s+.5)/8*Sf)*t,e+Math.sin((s+.5)/8*Sf)*t]),ly={S:[6.4,[[1.1,10],[5.4,10],[6.4,9],[6.4,6.7],[4.1,6.7],[4.1,7.9],[2.4,7.9],[2.4,7.1],[6.4,4],[6.4,1.1],[5.3,0],[1,0],[0,1],[0,3.3],[2.3,3.3],[2.3,2.1],[4.1,2.1],[4.1,2.95],[0,6.1],[0,8.9]]],P:[6.4,[[0,0],[0,10],[5.4,10],[6.4,9],[6.4,4.4],[5.4,3.3],[2.3,3.3],[2.3,0]],[[2.3,5.4],[4.1,5.4],[4.1,7.9],[2.3,7.9]]],I:[2.4,[[0,0],[0,10],[2.4,10],[2.4,0]]],N:[6.8,[[0,0],[0,10],[2.5,10],[4.5,4.8],[4.5,10],[6.8,10],[6.8,0],[4.3,0],[2.3,5.2],[2.3,0]]],"!":[2.8,[[.45,3.4],[.1,10],[2.8,10],[2.35,3.4]]]},Mf=(n,e,t,i)=>{let s=new gn(n.map(r=>new Se(...r)));return e&&s.holes.push(new yi(e.map(r=>new Se(...r)))),new En(s,{depth:t,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelOffset:-i,bevelSegments:1}).translate(0,0,-t/2)};function cy(n,e){let t=n.attributes.position,i=[],s=.07,r=e?s0+s:s0-s,a=l=>e?l[1]-r:r-l[1];for(let l=0;l<t.count;l+=3){let c=[0,1,2].map(d=>[t.getX(l+d),t.getY(l+d),t.getZ(l+d)]),f=[];for(let d=0;d<3;d++){let u=c[d],p=c[(d+1)%3],g=a(u),_=a(p);if(g>=0&&f.push(u),g*_<0){let x=g/(g-_);f.push(u.map((h,M)=>h+(p[M]-h)*x))}}for(let d=1;d+1<f.length;d++)i.push(...f[0],...f[d],...f[d+1])}let o=new _t;return o.setAttribute("position",new nt(i,3)),o.computeVertexNormals(),o}function r0(n,e){let t=n.attributes.position,i=n.attributes.normal,s=[],r=new De,a=new De("#fff52a"),o=new De("#ffe600"),l=new De("#ff3d78"),c=new De("#5a0a4a");for(let f=0;f<t.count;f++){let d=t.getY(f)/10,u=i.getZ(f);u>.95?r.lerpColors(o,a,d):u>.3?r.set(i.getY(f)+i.getX(f)*-.5>0?"#fffbd0":"#d98a00"):r.lerpColors(c,l,Hi.clamp(t.getZ(f)/2.6+.5,0,1)),s.push(r.r,r.g,r.b)}n.setAttribute("color",new nt(s,3));for(let f=0;f<t.count;f++)t.setX(f,t.getX(f)+e+(t.getY(f)-5)*bf);return n.computeVertexNormals(),n}function a0({cel:n,inkOf:e,inkMat:t,neon:i,glowTex:s,add:r}){let a=new Ve,o=n(new jt({vertexColors:!0,flatShading:!0,metalness:0,roughness:.4,envMapIntensity:.7,emissive:5917184,emissiveIntensity:1})),l=n(new jt({color:723478,metalness:.6,roughness:.35,flatShading:!0})),c=[],f=i(3528959,1.5),d=i(16735432,1.5),u=_=>{let x=new ze(e(_),t);return x.scale.setScalar(1),x};for(let _ of[0,1]){let x=new Ve,h=[];a.add(x);let M=0,T=6.4+6.4+2.4+6.8+2.8+4*.95;for(let D of"SPIN!"){let[I,O,G]=ly[D],P=new Ve,F=Mf(O.map(([Q,oe])=>[Q-I/2,oe]),G&&G.map(([Q,oe])=>[Q-I/2,oe]),2.2,.26),K=[!0,!1].map(Q=>{let oe=r0(cy(F,Q),0),le=new Ve;return le.add(new ze(oe,o),u(oe)),P.add(le),le}),X=null;if(D==="!"){let Q=r0(Mf(oy(0,0,1.4),null,2.2,.26),0);X=new Ve;let oe=new Ve;Q.translate(1.25,0,0),oe.add(new ze(Q,o),u(Q)),oe.position.x=0,X.add(oe),X.position.set(-.2-5*bf+.35,1.3,0),P.add(X)}P.position.set(M+I/2-T/2,-5,0),P.userData={hs:K,dot:X,x:P.position.x},M+=I+.95,x.add(P),h.push(P)}let y=T/2+2,b=D=>D*bf,E=(D,I,O,G)=>{let P=G?[[-y+b(D),D],[y-2+b(D),D],[y+b(D+2),D+2],[y+b(I),I],[-y+b(I),I]]:[[-y+b(D),D],[y+b(D),D],[y+b(I),I],[-y+2+b(I),I],[-y+b(I-2),I-2]],F=Mf(P.map(([X,Q])=>[X+O,Q]),null,.9,.2).translate(0,0,-2.2),K=new Ve;return K.add(new ze(F,l),u(F)),[K,P.map(([X,Q])=>new W(X+O,Q,-1.68))]},[m,S]=E(.12,6.7,.5,!1),[L,C]=E(-6.7,-.12,-.5,!0),U=(D,I)=>new ze(Tt(D.slice(1).map((O,G)=>new Vn(new vi(D[G],O),1,.17,6))),I);m.add(U(S.slice(1),f)),L.add(U([C[4],C[0],C[1],C[2]],d)),x.add(m,L),x.position.set(_?3.9:-3.9,_?-7.1:7.1,_?1.2:-.6),c.push({L:x,letters:h,u:m,d:L})}let p=new ze(new Yt(78,56),r(s(),6962431,.5));p.position.z=-7,a.add(p);let g=_=>_*_*(3-2*_);return{root:a,step(_,x,h,M){x&&(_=.01);let T=Math.pow(Math.max(0,Math.sin(_*Math.PI*2.2)),3);a.rotation.set(.04+.05*Math.sin(_*.83)+M*.12,-.05+.2*Math.sin(_*.62)+h*.28,.012*Math.sin(_*.9)),a.scale.setScalar(1+.014*T);let y=_%5.3,b=y<.32?(Math.floor(y*25)%2?1:-.6)*(1-y/.32):0;c.forEach((E,m)=>{E.L.rotation.y=.05*Math.sin(_*.8+m*1.7),E.L.position.z=(m?1.2:-.6)+.5*Math.sin(_*1.05+m*2.2),E.u.position.x=b*.8,E.d.position.x=-b*.8,E.letters.forEach((S,L)=>{let C=(_+1.2)%7.5-(m*5+L)*.16,U=C>0&&C<.95?C/.95:0,D=Math.max(0,Math.sin(_*2.6-L*.55-m*.9));S.rotation.y=g(U)*Sf,S.position.z=Math.sin(U*Math.PI)*4.2+.35*D,S.position.y=-5+.22*D;let[I,O]=S.userData.hs;I.position.x=.22+b,O.position.x=-.22-b,S.userData.dot&&(S.userData.dot.rotation.y=x?0:_*4.5)})})}}}var hy=Math.PI*2,uy={sweep:[[0,0],[.25,.3],[.55,.62],[.86,1],[.9,.62],[1,0]],axe:[[0,.05],[.12,.78],[.24,.66],[.36,.96],[.48,.82],[.62,1],[.74,.8],[.88,.86],[1,.02]],moon:[[0,0],[.18,.55],[.4,.82],[.66,.8],[.94,1],[1,.3]],ram:[[0,.1],[.1,.84],[.45,1],[.7,.88],[.8,.45],[1,.12]],claw:[[0,0],[.4,.34],[.8,1],[1,.05]],step:[[0,.08],[.2,.46],[.34,.4],[.52,.76],[.64,.66],[.84,1],[1,.08]],flame:[[0,0],[.16,.5],[.26,.26],[.48,.8],[.58,.5],[.84,1],[1,0]],bolt:[[0,0],[.3,.8],[.44,.42],[.72,1],[1,0]]},Ef={vibrosword:["#ff2a55",[["sweep",0,.43,1],["sweep",.47,.34,.8],["claw",.85,.12,.5]]],chainaxe:["#ff2a55",[["axe",0,.27,1],["axe",.34,.22,.82],["axe",.64,.25,.93],["claw",.91,.08,.45]]],plasmascythe:["#b44dff",[["moon",0,.4,1],["moon",.46,.3,.86],["claw",.8,.16,.7]]],hydrohammer:["#ff2a55",[["ram",0,.26,1],["ram",.3,.16,.72],["ram",.5,.24,.94],["ram",.79,.16,.66]]],gatling:["#14c4f5",[["step",0,.27,1],["claw",.3,.12,.7],["step",.45,.22,.86],["claw",.7,.1,.62],["claw",.83,.13,.8]]],shotgun:["#ff7a1a",[["ram",0,.2,1],["claw",.22,.1,.6],["ram",.35,.18,.84],["claw",.56,.1,.7],["ram",.69,.19,.93],["claw",.9,.08,.5]]],railgun:["#14c4f5",[["sweep",.02,.5,1],["step",.56,.24,.78],["claw",.84,.13,.6]]],smartpistol:["#2fe39a",[["step",0,.3,1],["claw",.34,.12,.62],["step",.5,.27,.88],["claw",.82,.14,.7]]],missilepod:["#ffb400",[["step",0,.2,.92],["sweep",.24,.24,1],["step",.52,.18,.76],["sweep",.73,.23,.9]]],grenade:["#8bd943",[["claw",0,.18,1],["claw",.2,.13,.72],["claw",.36,.17,.92],["claw",.55,.12,.66],["claw",.69,.16,.97],["claw",.87,.11,.6]]],flamer:["#ff5a1f",[["flame",0,.36,1],["flame",.39,.26,.8],["flame",.68,.29,.92]]],emp:["#3d7bff",[["bolt",0,.21,1],["bolt",.23,.14,.7],["bolt",.39,.19,.9],["bolt",.6,.13,.64],["bolt",.75,.2,.96]]]};Object.assign(Ef,{_iron:["#ff2a55",[["ram",0,.22,.9],["ram",.26,.15,.7],["ram",.45,.22,.84],["ram",.72,.2,.76]]],_wild:["#59f2a1",[["claw",0,.24,.95],["claw",.27,.18,.74],["claw",.48,.23,.9],["claw",.75,.2,.8]]],_hack:["#00f0ff",[["step",0,.3,.92],["bolt",.34,.14,.7],["step",.51,.28,.84],["bolt",.83,.13,.66]]],_philo:["#b066ff",[["moon",0,.42,.95],["moon",.5,.42,.82]]]});var fy=n=>{let t=[],i=(s,r)=>n[Math.max(0,Math.min(n.length-1,s))][r];for(let s=0;s+1<n.length;s++)for(let r=0;r<5;r++){let a=r/5,o=s===n.length-2||s===0,l=c=>{let f=i(s-1,c),d=i(s,c),u=i(s+1,c),p=i(s+2,c),g=(u-f)*.42,_=(p-d)*.42,x=a*a,h=x*a;return o?d+(u-d)*a:(2*h-3*x+1)*d+(h-2*x+a)*g+(3*x-2*h)*u+(h-x)*_};t.push([l(0),Math.max(0,l(1))])}return t.push(n[n.length-1]),t},dy=[[0,.13],[.1,.2],[.22,.27],[.34,.3],[.45,.28],[.5,.235],[.57,.225],[.62,.25],[.7,.215],[.8,.135],[.9,.05],[1,-.03]];function Tf(n,e=1.2,t=1.42,i=2.62,s){let[r,a]=Ef[n]||Ef.vibrosword,o=s||r,l=E=>new De(E),c=l(o),f=l(o).multiplyScalar(.62),d=l("#1f2940"),u=l("#c9d6e6"),p=l("#ffffff"),g=l("#141a26"),_=[],x=[],h=[],M=[],T=[],y=(E,m)=>{let S=_.length/3,L=E[0].length;E.forEach(C=>C.forEach((U,D)=>{_.push(...U);let I=m(D/(L-1),D);x.push(I.r,I.g,I.b)}));for(let C=0;C+1<E.length;C++)for(let U=0;U+1<L;U++){let D=S+C*L+U;h.push(D,D+1,D+L+1,D,D+L+1,D+L)}};a.forEach(([E,m,S,L])=>{let C=fy(uy[E]),U=[],D=[],I=[];for(let[P,F]of C){let K=t+(i-t)*F*L,X=ue=>-(m+P*S)*hy-.42*Math.max(0,ue-t)/(i-t),Q=1+.1*F*L,oe=.35+.65*Math.min(1,F*1.6),le=Math.min(1,P*7,(1-P)*9),be=(ue,_e)=>{let Ie=e+(K-e)*ue,Ce=X(Ie);return[Math.cos(Ce)*Ie,Q+_e,Math.sin(Ce)*Ie]},ee=ue=>-.06+(ue+.06)*(.35+.65*le)*(.6+.5*oe);U.push(dy.map(([ue,_e])=>be(ue,_e<=-.03?_e:ee(_e)))),D.push([1,.8,.45,0].map((ue,_e)=>be(ue,[-.03,-.12,-.19,-.2][_e]))),I.push([be(.515,ee(.232)+.012),be(.555,ee(.226)+.012)])}let O=(P,F,K)=>y(U.map(X=>X.slice(P,F+1)),K);O(0,5,P=>P<.5?f.clone().lerp(c,P*2):c),O(5,7,()=>d),O(7,11,P=>u.clone().lerp(p,P)),y(D,()=>g);let G=M.length/3;I.forEach(([P,F])=>M.push(...P,...F));for(let P=1;P+2<I.length;P++){let F=G+P*2;T.push(F,F+1,F+3,F,F+3,F+2)}for(let P of[0,C.length-1]){let F=U[P],K=D[P],X=_.length/3;F.forEach(le=>{_.push(...le),x.push(d.r,d.g,d.b)}),K.forEach(le=>{_.push(...le),x.push(d.r,d.g,d.b)});let Q=F.length+K.length,oe=[0,1,2].map(le=>[...F,...K].reduce((be,ee)=>be+ee[le],0)/Q);_.push(...oe),x.push(d.r,d.g,d.b);for(let le=0;le<Q;le++){let be=X+le,ee=X+(le+1)%Q;P?h.push(X+Q,be,ee):h.push(X+Q,ee,be)}}});let b=(E,m,S)=>{let L=new _t;L.setAttribute("position",new nt(E,3)),S&&L.setAttribute("color",new nt(S,3));let C=0;for(let U=0;U<m.length;U+=3){let[D,I,O]=[m[U]*3,m[U+1]*3,m[U+2]*3];C+=E[D]*(E[I+1]*E[O+2]-E[I+2]*E[O+1])-E[D+1]*(E[I]*E[O+2]-E[I+2]*E[O])+E[D+2]*(E[I]*E[O+1]-E[I+1]*E[O])}return L.setIndex(S&&C<0?m.map((U,D)=>m[D%3===1?D+1:D%3===2?D-1:D]):m),L.computeVertexNormals(),L};return{body:b(_,h,x),edge:b(M,T),col:o}}var Ko=new W;function Ei(n,e,t,i,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ko.copy(e),Ko[i]=0,Ko.normalize();let c=.5*a/(a+o),f=1-Ko.angleTo(n)/l;return Math.sign(Ko[t])===1?f*c:o/(a+o)+c+c*(1-f)}var Qo=class n extends Rn{constructor(e=1,t=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,f=new W(e,t,i).divideScalar(2).subScalar(r),d=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,g=d.length/6,_=new W,x=.5/a;for(let h=0,M=0;h<d.length;h+=3,M+=2)switch(l.fromArray(d,h),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),d[h+0]=f.x*Math.sign(l.x)+c.x*r,d[h+1]=f.y*Math.sign(l.y)+c.y*r,d[h+2]=f.z*Math.sign(l.z)+c.z*r,u[h+0]=c.x,u[h+1]=c.y,u[h+2]=c.z,Math.floor(h/g)){case 0:_.set(1,0,0),p[M+0]=Ei(_,c,"z","y",r,i),p[M+1]=1-Ei(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),p[M+0]=1-Ei(_,c,"z","y",r,i),p[M+1]=1-Ei(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),p[M+0]=1-Ei(_,c,"x","z",r,e),p[M+1]=Ei(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),p[M+0]=1-Ei(_,c,"x","z",r,e),p[M+1]=1-Ei(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),p[M+0]=1-Ei(_,c,"x","y",r,e),p[M+1]=1-Ei(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),p[M+0]=Ei(_,c,"x","y",r,e),p[M+1]=1-Ei(_,c,"y","x",r,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var o0=Math.PI*2,wf=110;function l0({scene:n,u:e,X:t,Z:i,dipAt:s,cel:r,inkOf:a,inkMat:o,once:l}){let c=P=>{P=P.index?P.toNonIndexed():P;for(let F of Object.keys(P.attributes))["position","normal"].includes(F)||P.deleteAttribute(F);return P.computeVertexNormals(),P},f=(P,F,K=.08)=>{let X=new gn(P.map(Q=>new Se(...Q)));return c(new En(X,{depth:F,bevelEnabled:!0,bevelSize:K,bevelThickness:K,bevelOffset:-K,bevelSegments:1}).translate(0,0,-F/2))},d=P=>{P.computeVertexNormals(),P=P.index?P.toNonIndexed():P;for(let F of Object.keys(P.attributes))["position","normal"].includes(F)||P.deleteAttribute(F);return P},u=(P,F)=>{let K=P.attributes.position;for(let X=0;X<K.count;X++)K.setXYZ(X,...F(K.getX(X),K.getY(X),K.getZ(X)));return d(P)},p=(P,F,K,X=22,Q=14)=>{let oe=[],le=[],be=_e=>P(_e);for(let _e=0;_e<=X;_e++){let Ie=_e/X,[Ce,ke]=be(Ie),[ht,$]=be(Math.min(1,Ie+.01)),[Y,ce]=be(Math.max(0,Ie-.01)),j=Math.hypot(ht-Y,$-ce)||1,Z=-($-ce)/j,k=(ht-Y)/j,se=F(Ie),J=K(Ie);for(let re=0;re<Q;re++){let he=re/Q*o0,Me=Math.cos(he),Be=Math.sin(he),rt=Math.sign(Me)*Math.pow(Math.abs(Me),.9);oe.push(Ce+Z*rt*se,ke+k*rt*se,Be*Math.abs(Be)**.35*J)}}for(let _e=0;_e<X;_e++)for(let Ie=0;Ie<Q;Ie++){let Ce=_e*Q+Ie,ke=_e*Q+(Ie+1)%Q;le.push(Ce,ke,ke+Q,Ce,ke+Q,Ce+Q)}let ee=new _t;ee.setAttribute("position",new nt(oe,3)),ee.setIndex(le);let ue=0;for(let _e=0;_e<le.length;_e+=3){let[Ie,Ce,ke]=[le[_e]*3,le[_e+1]*3,le[_e+2]*3];ue+=oe[Ie]*(oe[Ce+1]*oe[ke+2]-oe[Ce+2]*oe[ke+1])-oe[Ie+1]*(oe[Ce]*oe[ke+2]-oe[Ce+2]*oe[ke])+oe[Ie+2]*(oe[Ce]*oe[ke+1]-oe[Ce+1]*oe[ke])}return ue<0&&ee.setIndex(le.map((_e,Ie)=>le[Ie%3===1?Ie+1:Ie%3===2?Ie-1:Ie])),d(ee)},_={box:()=>d(new Qo(2,2,2,4,.42)),hex:()=>{let F=[],K=[],X=ee=>ee>.55?.9-(ee-.55)*.35:.9*Math.pow(Math.max(0,(ee+1.15)/1.7),.62),Q=(ee,ue,_e)=>{let Ie=1-2.15*ee/20,Ce=2*ue/20-1,ke=X(Ie),ht=.1*(1-Math.abs(Ce)**1.5)*Math.max(0,1-ee/3),$=Ce*ke,Y=Ie+ht,ce=Math.min(1-Math.abs(Ce),ee/20,1-ee/20)*20,j=ce<1.2?.07:ce<2.4?0:.05*Math.min(1,(ce-2.4)/2.5),Z=.12*Math.max(0,1-Math.abs(Ce)*5)*Math.min(1,ee/4)*Math.min(1,(20-ee)/4),k=.38*(1-$*$)+.1*(1-Y*Y);return[$,Y,_e?k-.3:k+j+Z-.12]};for(let ee of[0,1])for(let ue=0;ue<=20;ue++)for(let _e=0;_e<=20;_e++)F.push(...Q(ue,_e,ee));let oe=21**2,le=(ee,ue,_e)=>_e*oe+ee*21+ue;for(let ee=0;ee<20;ee++)for(let ue=0;ue<20;ue++)K.push(le(ee,ue,0),le(ee+1,ue,0),le(ee+1,ue+1,0),le(ee,ue,0),le(ee+1,ue+1,0),le(ee,ue+1,0),le(ee,ue,1),le(ee+1,ue+1,1),le(ee+1,ue,1),le(ee,ue,1),le(ee,ue+1,1),le(ee+1,ue+1,1));for(let ee=0;ee<20;ee++){let ue=(_e,Ie,Ce,ke)=>K.push(_e,Ie,Ce,_e,Ce,ke);ue(le(0,ee,1),le(0,ee,0),le(0,ee+1,0),le(0,ee+1,1)),ue(le(20,ee,0),le(20,ee,1),le(20,ee+1,1),le(20,ee+1,0)),ue(le(ee,0,0),le(ee,0,1),le(ee+1,0,1),le(ee+1,0,0)),ue(le(ee,20,1),le(ee,20,0),le(ee+1,20,0),le(ee+1,20,1))}let be=new _t;return be.setAttribute("position",new nt(F,3)),be.setIndex(K),d(be)},slab:()=>d(new Qo(2,2,2,3,.2)),ball:()=>new an(1,20,14).toNonIndexed(),rock:()=>u(new an(1,16,12),(P,F,K)=>{let X=1+.16*Math.sin(P*4.1+F*2.3)+.13*Math.sin(F*5.2-K*3.1)+.1*Math.sin(K*6.3+P*2);return[P*X,F*X*.92,K*X]}),spike:()=>u(new Vt(.015,.62,2,16,14,!1).translate(0,1,0),(P,F,K)=>{let X=F/2,Q=Math.pow(1-X,.72)/Math.max(.03,1-X*.976),oe=Math.hypot(P,K),le=Math.atan2(K,P),be=1+.1*Math.cos(le*5)*(1-X);return[Math.cos(le)*oe*Q*be+.34*X*X,F,Math.sin(le)*oe*Q*be]}),ring:()=>d(new xn(1,.055,8,56).rotateX(Math.PI/2)),fat:()=>d(new xn(1,.2,12,36).rotateX(Math.PI/2)),disc:()=>c(new Vt(1,1,.06,40)),tube:()=>d(new Vt(1,1,1,48,1,!0).translate(0,.5,0)),claw:()=>p(P=>[-1.1+2.1*Math.sin(P*1.5)+.1*P,.75+.35*Math.sin(P*2.2)-2*P*P*P],P=>.34*Math.pow(Math.max(0,1-P),.75)+.01,P=>.22*Math.pow(Math.max(0,1-P),.6)+.01),crescent:()=>p(P=>{let F=-1.3+2.6*P;return[Math.cos(F)*.88,Math.sin(F)]},P=>.2*Math.pow(Math.sin(Math.PI*Math.min(.999,Math.max(.001,P))),.8)+.006,P=>.07*Math.sin(Math.PI*P)+.006,34),gear:()=>{let F=[[.36,-.12],[.36,.12],[.5,.2],[.68,.14],[.82,.16],[.97,.1],[1,0],[.97,-.1],[.82,-.16],[.68,-.14],[.5,-.2],[.36,-.12]],K=[],X=[],Q=F.length;for(let le=0;le<=96;le++){let be=le/96*o0,ee=.5+.5*Math.tanh(4*Math.cos(be*8));for(let[ue,_e]of F){let Ie=ue>.7?.7+(ue-.7)*(.2+.95*ee):ue;K.push(Math.cos(be)*Ie,Math.sin(be)*Ie,_e)}}for(let le=0;le<96;le++)for(let be=0;be+1<Q;be++){let ee=le*Q+be;X.push(ee,ee+Q+1,ee+Q,ee,ee+1,ee+Q+1)}let oe=new _t;return oe.setAttribute("position",new nt(K,3)),oe.setIndex(X),d(oe)},egg:()=>{let P=new an(1,28,20),F=P.attributes.position;for(let K=0;K<F.count;K++){let X=F.getY(K),Q=1-.16*X;F.setXYZ(K,F.getX(K)*Q,X*1.24,F.getZ(K)*Q)}return P.computeVertexNormals(),P.toNonIndexed()},drop:()=>d(new an(1,10,8)),feather:()=>p(P=>[.28*Math.sin(P*2.4),-1.05+2.2*P],P=>.3*Math.pow(Math.sin(Math.PI*Math.min(.999,.06+P*.94)),.7)+.01,P=>.07*(1-P)+.012,18,10),petal:()=>u(new an(1,12,8),(P,F,K)=>[P*.6*(.8+.3*F),F,K*.08+.3*P*P+.18*F*F])},x=[()=>r(new jt({color:16777215,metalness:.25,roughness:.36,emissive:16777215,emissiveIntensity:0})),()=>new ct({color:16777215}),()=>new ct({color:16777215,transparent:!0,depthWrite:!1,side:Ht,blending:wn})],h={},M=new Nt,T=new Hn,y=new Di(0,0,0,"YXZ"),b=new W,E=new W,m=new De,S={},L=(P,F)=>h[P+F]||(h[P+F]=(()=>{let K=l("fxg"+P,_[P]),X=(le,be,ee)=>{let ue=new dr(le,be,wf);return ue.instanceMatrix.setUsage(gh),ue.frustumCulled=!1,ue.count=0,ue.castShadow=ee,n.add(ue),ue},Q=X(K,l("fxm"+F,x[F]),F===0);Q.setColorAt(0,m.set(16777215)),Q.instanceColor.setUsage(gh);let oe=F===0?X(l("fxi"+P,()=>a(K)),l("fxInk",()=>{let le=new ct({color:329226,side:Pn});return le.onBeforeCompile=be=>{be.vertexShader=be.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position;").replace("#include <project_vertex>","vec4 mvPosition = vec4(transformed, 1.); mat4 im = instanceMatrix; vec3 nn = normalize(mat3(modelViewMatrix) * (mat3(im) * normal)); mvPosition = modelViewMatrix * (im * mvPosition); mvPosition.xyz += nn * .05; gl_Position = projectionMatrix * mvPosition;")},le}),!1):null;return{I:Q,K:oe,n:0}})()),C=90,U=Array.from({length:C},()=>[Math.random(),Math.random(),Math.random(),Math.random()]),D=0,I={rain:["drop",2,10476799,.016,.5,.016,-30,3],data:["drop",1,3528959,.05,.1,.02,-6,0],sand:["drop",2,14070904,.24,.02,.02,-1.2,13],ember:["rock",1,16742954,.055,.055,.055,3.4,.8],ash:["rock",1,16722517,.055,.055,.055,2.6,.8],gold:["drop",1,16576010,.06,.06,.012,1.5,.5],petal:["petal",0,16751334,.15,.17,.15,-1.7,1.4],spore:["ball",1,11560703,.06,.06,.06,1.2,.6]};function O(P,F,K,X){let Q=I[P]||I.spore;D+=X;let oe=L(Q[0],Q[1]),le=24,be=13,ee=30;for(let ue=0;ue<C&&oe.n<wf;ue++){let _e=U[ue],Ie=.6+.8*_e[3],Ce=(Z,k)=>(Z%k+k)%k,ke=F-le/2+Ce(_e[0]*le+D*Q[7]*Ie-F,le),ht=Ce(_e[1]*be+D*Q[6]*Ie,be)-.4,$=K-ee/2+Ce(_e[2]*ee-K,ee),Y=Q[1]===2?0:D*(1+3*_e[3])+ue,ce=.7+.6*_e[3],j=Math.min(1,Math.min(ht+.4,be-.4-ht)*1.2);b.set(ke+(Q[1]===2?0:Math.sin(D*1.3+ue)*.4),ht,$),y.set(Y*.7,Y,P==="rain"?.1:Y*.5),Q[1]===2&&P!=="rain"&&y.set(0,0,0),T.setFromEuler(y),E.set(Q[3]*ce,Q[4]*ce,Q[5]*ce).multiplyScalar(Math.max(.01,j)),M.compose(b,T,E),G(oe,M,m.set(Q[2]).multiplyScalar(Q[1]===1?1.7:Q[1]===2?.55:1))}}function G(P,F,K){P.I.setMatrixAt(P.n,F),P.I.setColorAt(P.n,K),P.K&&P.K.setMatrixAt(P.n,F),P.n++}return{draw(P,F,K,X,Q){for(let oe in h)h[oe].n=0;for(let oe of P){let le=L(oe[0],oe[1]);if(le.n>=wf)continue;b.set(t(oe[3]),e(oe[5])+s(oe[3],oe[4]),i(oe[4])),y.set(oe[10]||0,oe[9]||0,oe[11]||0),T.setFromEuler(y),E.set(Math.max(.001,e(oe[6])),Math.max(.001,e(oe[7])),Math.max(.001,e(oe[8]))),M.compose(b,T,E),m.copy(S[oe[2]]||(S[oe[2]]=new De(oe[2])));let be=oe[12]==null?1:oe[12];m.multiplyScalar(oe[1]===1?1.45:oe[1]===2?.8*be:1),G(le,M,m)}F&&O(F,K,X,Q);for(let oe in h){let{I:le,K:be,n:ee}=h[oe];for(let ue of be?[le,be]:[le])ue.count=ee,ue.visible=ee>0,ee&&(ue.instanceMatrix.needsUpdate=!0,ue.instanceColor&&(ue.instanceColor.needsUpdate=!0))}}}}var Ln=Math.PI*2,Ue=(n,e,t)=>new W(n,e,t);function c0({paint:n,neon:e,inkMat:t,inkOf:i,cvTex:s,once:r,cel:a}){let o=$=>{$=$.index?$.toNonIndexed():$;for(let Y of Object.keys($.attributes))["position","normal","uv"].includes(Y)||$.deleteAttribute(Y);return $.computeVertexNormals(),$},l=$=>($=$.index?$.toNonIndexed():$,$),c=($,Y,ce,j=0,Z=0,k=0,se=.07)=>{let J=new gn,re=$/2-se,he=Y/2-se,Me=Math.min(re,he)*.35;return[[-re+Me,-he],[re-Me,-he],[re,-he+Me],[re,he-Me],[re-Me,he],[-re+Me,he],[-re,he-Me],[-re,-he+Me]].forEach((Be,rt)=>J[rt?"lineTo":"moveTo"](...Be)),J.closePath(),o(new En(J,{depth:ce-2*se,bevelEnabled:!0,bevelSize:se,bevelThickness:se,bevelSegments:1}).translate(j,Z,k-ce/2+se))},f=($,Y,ce,j,Z=18)=>l(new an($,Z,Z>>1).translate(Y,ce,j)),d=($,Y)=>new gr($.map(ce=>new Se(...ce)),Y),u=($,Y,ce)=>$.applyQuaternion(new Hn().setFromUnitVectors(Ue(0,1,0),Y.clone().normalize())).translate(ce.x,ce.y,ce.z),p=($,Y,ce,j=ce,Z=8)=>{let k=Y.clone().sub($);return o(u(new Vt(j,ce,k.length(),Z),k,$.clone().add(Y).multiplyScalar(.5)))},g=($,Y,ce,j,Z=14)=>o(u(new Vt($*.86,$,Y,Z),ce,j));function _($,Y,ce,j=10,Z=7,k=1){let se=new Ui($),J=new Vn(se,j,1,Math.max(Z,10)),re=J.attributes.position,he=J.attributes.uv,Me=Ue(0,0,0);for(let Be=0;Be<re.count;Be++){let rt=he.getX(Be),ae=Y+(ce-Y)*Math.pow(rt,.9);se.getPointAt(Math.min(1,rt),Me),re.setXYZ(Be,Me.x+(re.getX(Be)-Me.x)*ae*k,Me.y+(re.getY(Be)-Me.y)*ae,Me.z+(re.getZ(Be)-Me.z)*ae)}return J.computeVertexNormals(),l(J)}let x=()=>n(8558260,{metalness:.32,roughness:.34}),h=()=>n(12899044,{metalness:.5,roughness:.26}),M=()=>n(2898e3,{metalness:.5,roughness:.4}),T=()=>n(16569866,{metalness:.2,roughness:.4}),y=()=>r("mR",()=>e(16719685,1.35)),b=()=>r("mC",()=>e(3528959,1.7)),E=()=>r("mH",()=>new ct({color:new De(3,3,3)})),m=($,Y)=>r("mb"+$,()=>{let ce=new Map,j=[];for(let[k,se,J]of Y())ce.has(se)||ce.set(se,[]),ce.get(se).push(k),J||j.push(k);let Z=[...ce].map(([k,se])=>({g:Tt(se),m:k}));return Z.ink=j.length?i(Tt(j)):null,Z});function S($,Y,ce=0,j=0,Z=0){let k=new Ve;k.position.set(ce,j,Z);for(let se of $){let J=new ze(se.g,se.m);J.castShadow=!se.m.isMeshBasicMaterial,J.receiveShadow=J.castShadow,J.userData.m=se.m,k.add(J)}return $.ink&&k.add(new ze($.ink,t)),Y.add(k),k}let L={};L[0]=()=>{let $=new Ve,Y=new Ve;$.add(Y);let ce=(k,se,J,re)=>{let he=new an(1,9,7,0,Ln,0,Math.PI*.5);return he.scale(1.5*J,.98*J,1.3*J).translate(0,re,0),he};S(m("crab",()=>{let k=[],se=(J,re,he,Me)=>{let Be=o(ce(0,0,J,re)),rt=Be.attributes.position;for(let ae=0;ae<rt.count;ae++)rt.setX(ae,Math.max(he,Math.min(Me,rt.getX(ae))));return o(Be)};k.push([se(.95,1.32,-9,9),M()],[se(1.03,1.32,-.36,.36),x()],[se(1,1.32,.46,9),x()],[se(1,1.32,-9,-.46),x()]),k.push([o(d([[0,.78],[.75,.8],[1.26,1.08],[1.32,1.3],[0,1.34]],12).scale(1.12,1,1)),M()]),k.push([c(.62,.16,.5,0,2.3,.1),h()],[c(.4,.06,.12,0,2.4,.2,.02),b(),1],[c(.4,.06,.12,0,2.4,-.02,.02),b(),1]);for(let J of[-1,1])k.push([c(.66,.78,1.1,J*1.5,1.62,.1,.12),x()],[c(.2,.5,.72,J*1.86,1.62,.12,.06),h()],[f(.17,J*1.5,1.66,.68),y(),1],[g(.25,.1,Ue(0,0,1),Ue(J*1.5,1.66,.65)),M()],[c(.34,.07,.5,J*.92,2.13,.05,.02).rotateZ(0),T()]);for(let[J,re,he]of[[0,1.66,.19],[-.4,1.4,.23],[.4,1.4,.23]])k.push([g(he+.09,.2,Ue(J*.35,.25,1),Ue(J,re,1.18-(re-1.4)*.5)),M()],[f(he,J*1.03,re+.02,1.25-(re-1.4)*.5),y(),1]);for(let J of[-1,1])k.push([_([Ue(J*.26,1.06,1.12),Ue(J*.36,.84,1.42),Ue(J*.1,.6,1.5)],.13,.03,6,6),h()]);return k}),Y);let j=[];for(let k of[-1,1])for(let se of[0,1,2]){let J=[.55,-.15,-.8][se],re=S(m("leg"+k+se,()=>{let he=Ue(0,0,0),Me=Ue(k*.82,.42,[.32,0,-.35][se]),Be=Ue(k*1.24,-1.12,[.55,0,-.6][se]),rt=[[p(he,Me,.2,.17),M()],[f(.25,Me.x,Me.y,Me.z,10),h()]];return rt.push([_([Me,Me.clone().lerp(Be,.42).add(Ue(k*.26,.1,0)),Be],.3,.03,8,6,.8),x()],[c(.1,.42,.14,Me.x+k*.32,Me.y-.42,Me.z,.03),T()]),rt}),$,k*1.18,1.14,J);re.userData.s=k,re.userData.p=(se+(k>0?1:0))%2,j.push(re)}let Z=[-1,1].map(k=>{let se=S(m("arm"+k,()=>[[p(Ue(0,0,0),Ue(k*.34,.05,.62),.19,.17),M()],[f(.24,k*.34,.05,.62,10),h()],[_([Ue(k*.34,.05,.6),Ue(k*.42,.02,1),Ue(k*.16,0,1.3)],.34,.24,6,7),x()],[_([Ue(k*.3,0,1.2),Ue(k*.38,0,1.62),Ue(k*-.1,0,2.02)],.26,.03,8,6),h()]]),$,k*.86,.98,.75),J=S(m("jaw"+k,()=>[[_([Ue(0,0,0),Ue(k*-.34,0,.34),Ue(k*-.22,0,.82)],.2,.03,8,6),h()]]),se,k*.12,0,1.18);return{A:se,J,s:k}});return{root:$,step(k,se){let J=Math.min(1,se.v/60),re=k*(6+J*9);Y.position.y=.05*Math.sin(re*2)*(.4+J),Y.rotation.z=.05*Math.sin(re)*J,j.forEach(he=>{let Me=Math.sin(re+he.userData.p*Math.PI);he.rotation.z=he.userData.s*Math.max(0,Me)*.3*(.18+J),he.rotation.y=Math.cos(re+he.userData.p*Math.PI)*.26*J});for(let he of Z){let Me=Math.pow(Math.max(0,Math.sin(k*3.2+he.s)),6);he.J.rotation.y=he.s*(-.34+.42*Me),he.A.rotation.y=he.s*.12*Math.sin(k*1.6),he.A.rotation.x=-.12-.1*Math.sin(k*2.1+he.s)}}}},L[2]=()=>{let $=new Ve,Y=new Ve;$.add(Y);let ce=1.62,j=ce+.34,Z=J=>J.rotateZ(-Math.PI/2),k=S(m("wheel",()=>{let J=[];J.push([o(Z(d([[1.1,-.62],[1.42,-.62],[ce,-.42],[ce,.42],[1.42,.62],[1.1,.62],[1.1,-.62]].reverse(),22))),M()]);for(let re=0;re<22;re++)J.push([c(1.02,.12,.26,0,ce+.02,0,.03).rotateX(re/22*Ln),x()]);for(let re of[-1,1]){let he=[[0,re*.5],[.55,re*.62],[.98,re*.5],[1.14,re*.46],[1.14,re*.3],[0,re*.3]];J.push([o(Z(d(re>0?he.reverse():he,18))),x()]),J.push([Z(new xn(1.2,.085,6,30).rotateX(Math.PI/2).translate(0,re*.58,0)).toNonIndexed(),h()]);for(let Me=0;Me<6;Me++)J.push([c(.08,.34,.2,re*.6,.8,0,.02).rotateX(Me/6*Ln),Me%2?y():T(),Me%2]),J.push([g(.07,.1,Ue(re,0,0),Ue(re*.6,.86,0),6).rotateX((Me+.5)/6*Ln),h()])}for(let[re,he,Me]of[[-.36,0,11],[0,.5,11],[.36,0,11]])for(let Be=0;Be<Me;Be++)J.push([o(new Hs(.17,.46,7).translate(re,ce+.26,0).rotateX((Be+he)/Me*Ln)),h()]);return J}),Y,0,j,0);S(m("pods",()=>{let J=[[p(Ue(-1.05,0,0),Ue(1.05,0,0),.2,.2,10),M()]];for(let re of[-1,1])J.push([c(.5,.56,1.1,re*1.18,0,.1,.1),x()],[c(.08,.26,.5,re*1.45,.04,0,.02),y(),1],[c(.3,.08,.6,re*1.18,.3,.1,.03),T()]),J.push([p(Ue(re*1.18,0,.6),Ue(re*1.18,0,1.16),.2,.2,8),h()],[g(.13,.03,Ue(0,0,1),Ue(re*1.18,0,1.18),8),y(),1]);return J}),Y,0,j,0);let se=0;return{root:$,step(J,re,he){se+=he*(re.v>25?re.v/22.8/ce:2.2),k.rotation.x=se;let Me=re.v>60?0:1;Y.rotation.z=.07*Math.sin(J*2.3)*Me,Y.position.y=Math.abs(Math.sin(J*17))*.05}}};let C=()=>r("veins",()=>s(512,256,$=>{let Y=$.createLinearGradient(0,0,0,256);Y.addColorStop(0,"#2a6fd0"),Y.addColorStop(.3,"#2b2f8c"),Y.addColorStop(1,"#3a1f78"),$.fillStyle=Y,$.fillRect(0,0,512,256),$.lineCap=$.lineJoin="round";for(let[ce,j]of[[24,"rgba(53,216,255,.28)"],[12,"#35d8ff"],[4,"#eaffff"]]){$.lineWidth=ce,$.strokeStyle=j;for(let Z=0;Z<8;Z++){let k=Z*64+32;$.beginPath(),$.moveTo(k,70),$.bezierCurveTo(k+26,96,k-24,118,k+6,150),$.stroke(),$.beginPath(),$.moveTo(k+32,118),$.lineTo(k+32+(Z%2?9:-9),146),$.stroke()}$.beginPath();for(let Z=0;Z<=32;Z++)$[Z?"lineTo":"moveTo"](Z*16,200+(Z%2?10:-10));$.stroke()}})),U={value:0},D=$=>{let Y=$.clone(),ce=$.onBeforeCompile;return Y.onBeforeCompile=j=>{ce&&ce(j),j.uniforms.sw=U,j.vertexShader=`uniform float sw;
`+j.vertexShader.replace(/#include <begin_vertex>|vec3 transformed = position \+ normal \* iw;/,Z=>Z+`
{ float k = max(0., -position.y), a = atan(position.z, position.x); transformed.x += sin(sw * 3.2 + position.y * 2.1 + a * 2.) * k * .16; transformed.z += cos(sw * 2.7 + position.y * 2.4 + a * 3.) * k * .16; }`)},Y.customProgramCacheKey=()=>"sway"+($===t),Y};L[5]=()=>{let $=new Ve,Y=new Ve;$.add(Y);let ce=S(r("mbbell",()=>{let k=d([[1.42,-.06],[1.62,.02],[1.66,.2],[1.55,.62],[1.24,1.06],[.78,1.36],[.36,1.48],[0,1.5]],32),se=r("bellM",()=>a(new jt({map:C(),emissive:16777215,emissiveMap:C(),emissiveIntensity:.55,metalness:.25,roughness:.16,envMapIntensity:1.5}))),J=[{g:k,m:se}];return J.ink=i(k),J}),Y);S(m("jelly",()=>{let k=[[o(d([[0,-.34],[.8,-.34],[1.3,-.2],[1.5,.02],[0,.04]],18)),M()],[f(.42,0,1.44,0).scale(1,1,1),b(),1],[new xn(.48,.09,8,24).rotateX(Math.PI/2).translate(0,1.47,0).toNonIndexed(),h()]];for(let se=0;se<6;se++){let J=se/6*Ln+Math.PI/2,re=Ue(Math.cos(J),-.12,Math.sin(J));k.push([g(.33,.36,re,re.clone().multiplyScalar(1.56),12),x()],[f(.22,re.x*1.72,re.y*1.7,re.z*1.72),y(),1])}return k}),Y);let j=r("mbcables",()=>{let k=[[],[],[]],se=[];for(let re=0;re<9;re++){let he=re/9*Ln+.2,Me=re%3?.95:.5,Be=1.5+re*7%4*.22,rt=Math.cos(he),ae=Math.sin(he),en=Ue(rt*Me*1.55,-Be,ae*Me*1.55);k[re%3].push(_([Ue(rt*Me,-.25,ae*Me),Ue(rt*Me*1.05,-Be*.5,ae*Me*1.05),en],.12,.06,9,6)),se.push(_([en,en.clone().add(Ue(rt*.05,-.36,ae*.05))],.15,.02,3,6))}let J=[[k[0],D(h())],[k[1],D(T())],[k[2],D(x())],[se,D(y())]].map(([re,he])=>({g:Tt(re),m:he}));return J.ink=i(Tt([...k.flat(),...se])),J.inkM=D(t),J}),Z=S(j,Y);return Z.children[Z.children.length-1].material=j.inkM,{root:$,step(k,se){U.value=k;let J=Math.sin(k*3.4);Y.position.y=2.45+.16*Math.sin(k*1.9),ce.scale.set(1-.05*J,1+.07*J,1-.05*J),Y.rotation.x=Math.min(.35,se.v/900),Y.rotation.z=.06*Math.sin(k*1.3)}}};let I=()=>n(8677082,{metalness:.45,roughness:.22}),O=()=>n(4404606,{metalness:.4,roughness:.3}),G=()=>n(15655622,{metalness:.05,roughness:.5}),P=()=>n(3124882,{metalness:.15,roughness:.32}),F=()=>n(1333327,{metalness:.2,roughness:.4}),K=()=>n(5857418,{metalness:.1,roughness:.7}),X=()=>n(2961748,{metalness:.1,roughness:.75}),Q=()=>r("mV",()=>e(12078591,1.7)),oe=()=>r("mT",()=>e(3014600,1.35)),le=()=>r("mP",()=>e(16734400,1.6)),be=($,Y,ce,j,Z,k,se,J=14)=>l(new an($,J,J>>1).scale(Y,ce,j).translate(Z,k,se)),ee=($,Y,ce,j,Z,k,se)=>Tt([o(new Vt(0,$,Y*.35,6).translate(0,Y*.82,0)),o(new Vt($,$*.7,Y*.65,6).translate(0,Y*.325,0))]).rotateX(ce).rotateZ(j).translate(Z,k,se),ue=($,Y,ce,j,Z,k)=>()=>m($,()=>[[_(Y.slice(0,2).concat([Y[1].clone().lerp(Y[2],.1)]),ce,ce*.8,6,6),k()],[f(ce*1.15,Y[1].x,Y[1].y,Y[1].z,8),Z()],[_([Y[1],Y[1].clone().lerp(Y[2],.5).add(Ue(Math.sign(Y[1].x)*.12,.05,0)),Y[2]],ce*.95,j,7,6),Z()]]),_e=($,Y,ce,j)=>$.forEach(Z=>{let k=Math.sin(Y+Z.userData.p*Math.PI);Z.rotation.z=Z.userData.s*Math.max(0,k)*.34*ce,Z.rotation.y=Z.userData.s*Math.cos(Y+Z.userData.p*Math.PI)*.36*j}),Ie=($,Y,ce,j,Z,k,se,J)=>{let re=new mr($,1),he=re.attributes.position;for(let Me=0;Me<he.count;Me++){let Be=he.getX(Me),rt=he.getY(Me),ae=he.getZ(Me),en=1+.13*Math.sin(Be*5.1+J)*Math.cos(rt*4.3+ae*3.7+J);he.setXYZ(Me,Be*en,rt*en,ae*en)}return o(re.scale(Z,k,se).translate(Y,ce,j))},Ce=()=>r("iris",()=>s(512,256,$=>{$.fillStyle="#efe6ff",$.fillRect(0,0,512,256);let Y=128,ce=128;$.strokeStyle="rgba(190,80,255,.55)",$.lineWidth=3;for(let Z=0;Z<26;Z++){let k=Z/26*Ln;$.beginPath(),$.moveTo(Y+Math.cos(k)*62,ce+Math.sin(k)*62),$.quadraticCurveTo(Y+Math.cos(k+.2)*90,ce+Math.sin(k+.2)*90,Y+Math.cos(k-.1)*(105+Z%3*14),ce+Math.sin(k-.1)*(105+Z%3*14)),$.stroke()}let j=$.createRadialGradient(Y,ce,8,Y,ce,64);j.addColorStop(0,"#ffffff"),j.addColorStop(.3,"#ff8be0"),j.addColorStop(.62,"#a63dff"),j.addColorStop(1,"#2a1260"),$.fillStyle=j,$.beginPath(),$.arc(Y,ce,64,0,Ln),$.fill(),$.strokeStyle="#160a34",$.lineWidth=7,$.stroke(),$.lineWidth=2,$.strokeStyle="rgba(255,255,255,.5)";for(let Z=0;Z<30;Z++){let k=Z/30*Ln;$.beginPath(),$.moveTo(Y+Math.cos(k)*26,ce+Math.sin(k)*26),$.lineTo(Y+Math.cos(k)*56,ce+Math.sin(k)*56),$.stroke()}$.fillStyle="#0a0416",$.beginPath(),$.ellipse(Y,ce,11,38,0,0,Ln),$.fill(),$.fillStyle="#fff",$.beginPath(),$.arc(Y-20,ce-24,9,0,Ln),$.fill()})),ke=()=>r("mbeye",()=>{let $=new an(1.16,28,18),Y=r("eyeM",()=>a(new jt({map:Ce(),emissive:16777215,emissiveMap:Ce(),emissiveIntensity:.38,roughness:.08,metalness:0,envMapIntensity:1.4}))),ce=[{g:$,m:Y}];return ce.ink=i($),ce});L[1]=()=>{let $=new Ve,Y=new Ve;$.add(Y);let ce=S(ke(),Y),j=re=>S(m("lid"+re,()=>{let he=new an(1.27,20,6,0,Ln,0,Math.PI*.42);re<0&&he.rotateX(Math.PI);let Me=[[o(he),I()]];for(let Be=0;Be<5;Be++){let rt=(Be-2)*.5,ae=1.16;Me.push([_([Ue(Math.sin(rt)*ae*.7,re*.86,Math.cos(rt)*ae*.55-.25),Ue(Math.sin(rt)*ae*1,re*1.3,-.35),Ue(Math.sin(rt)*ae*1.25,re*(1.7-Math.abs(rt)*.35),-.95)],.17,.02,6,6),Be%2?G():O()])}return Me}),Y),Z=j(1),k=j(-1);S(m("eyeback",()=>{let re=[[be(1.22,1,1,.8,0,0,-.36),O()]];for(let he of[-1,1])re.push([_([Ue(he*1,0,-.3),Ue(he*1.6,.25,-.5),Ue(he*2.05,.05,.1)],.24,.03,8,6),I()],[f(.13,he*1.24,.1,.02,8),Q(),1]);return re}),Y);let se=r("mbeyet",()=>{let re=[[],[]];for(let Me=0;Me<6;Me++){let Be=Me/6*Ln,rt=Math.cos(Be)*.5,ae=Math.sin(Be)*.4-.4;re[Me%2].push(_([Ue(rt,-.9,ae),Ue(rt*1.3,-1.5,ae*1.2),Ue(rt*1.6,-2.1-Me%3*.16,ae*1.5)],.13,.02,8,6))}let he=[[re[0],D(I())],[re[1],D(Q())]].map(([Me,Be])=>({g:Tt(Me),m:Be}));return he.ink=i(Tt(re.flat())),he.inkM=D(t),he}),J=S(se,Y);return J.children[J.children.length-1].material=se.inkM,{root:$,step(re,he){U.value=re,Y.position.y=2.5+.18*Math.sin(re*2);let Me=Math.pow(Math.max(0,Math.sin(re*1.35)),40),Be=Math.min(1,he.v/260);Z.rotation.x=-.5+Me*.75+Be*.3,k.rotation.x=.5-Me*.75-Be*.3;let rt=Math.floor(re*.8);ce.rotation.y=.28*Math.sin(rt*12.9)*(1-Be),ce.rotation.x=-.24+.14*Math.sin(rt*7.7),Y.rotation.z=.08*Math.sin(re*1.4)}}},L[3]=()=>{let $=new Ve,Y=[],ce=Z=>m("lar"+Z,()=>{let k=[.98,1.08,1,.84,.62][Z],se=[[be(k,1.08,.86,.74,0,0,0,18),Z%2?P():F()]];for(let J of[-1,1])se.push([f(.15*k+.04,J*k*.98,.12,.12,8),oe(),1],[_([Ue(J*k*.8,-.35,0),Ue(J*k*1.2,-.5,.05),Ue(J*k*1.3,-.82*k,.1)],.15,.04,5,5),F()]);return se.push([_([Ue(0,k*.7,.1),Ue(0,k*1.15,-.12),Ue(0,k*1.42,-.5)],.24,.02,6,6),le(),0]),se}),j=m("larf",()=>{let Z=[];for(let[k,se]of[[-.62,.95],[-.22,1.25],[.22,1.25],[.62,.95]])Z.push([_([Ue(k*.7,.4,.5),Ue(k,se*.8,.75),Ue(k*1.25,se,1)],.1,.07,6,6),P()],[f(.21,k*1.28,se+.08,1.05,10),oe(),1]);return Z.push([be(.34,1.5,.6,.6,0,-.1,.72),F()],[c(.5,.09,.1,0,-.1,.93,.03),le(),1]),Z});for(let Z=0;Z<5;Z++){let k=S(ce(Z),$,0,.95,1.1-Z*.78);Z||S(j,k),Y.push(k)}return{root:$,step(Z,k){let se=.5+Math.min(1,k.v/80)*.9;Y.forEach((J,re)=>{let he=Math.sin(Z*5.5+re*1.15);J.position.y=.9-re*.05+.13*se*he,J.position.x=.12*se*Math.sin(Z*2.6+re*.9),J.scale.set(1-.05*he*se,1+.09*he*se,1+.12*se*Math.cos(Z*5.5+re*1.15))})}}},L[4]=()=>{let $=new Ve,Y=new Ve;$.add(Y),S(m("btl",()=>{let se=[[be(1,1.18,.62,1.35,0,1,-.35,18),O()],[be(.82,1.15,.72,.7,0,1.12,.92,16),I()],[g(.5,.34,Ue(0,.12,1),Ue(0,1.18,1.46),9),G()]];for(let J of[-1,1])se.push([f(.2,J*.66,1.32,1.3,10),le(),1],[_([Ue(J*.5,.95,1.35),Ue(J*1,.8,1.8),Ue(J*.62,.72,2.3)],.2,.03,8,6),G()],[be(.5,1.2,.06,2,J*.55,1.5,-.5,10),Q(),1]);return se}),Y);let ce=S(m("drl",()=>{let se=[[o(new Hs(.42,1.7,9).rotateX(Math.PI/2).translate(0,0,.85)),G()]],J=[];for(let re=0;re<=26;re++){let he=re/26,Me=he*Ln*2.6,Be=.46*(1-he)+.02;J.push(Ue(Math.cos(Me)*Be,Math.sin(Me)*Be,.05+he*1.6))}return se.push([_(J,.1,.03,48,5),le()]),se}),Y,0,1.2,1.55);ce.rotation.order="YXZ",ce.rotation.x=-.12;let j=[-1,1].map(se=>{let J=S(m("ely"+se,()=>{let re=new an(1,14,8,se>0?Math.PI*.5:-Math.PI*.5,Math.PI,0,Math.PI*.55).scale(1.3,.86,1.55).translate(0,0,-.95),he=[[o(re),I()]];for(let Me of[-.25,-.95,-1.6])he.push([be(.17,1,.45,1,se*.66,.68-Math.abs(Me+.9)*.16,Me,8),oe(),1]);return he}),Y,se*.05,.98,.55);return J.userData.x=se,J}),Z=[];for(let se of[-1,1])for(let J of[0,1,2]){let re=S(ue("btleg"+se+J,[Ue(0,0,0),Ue(se*.75,.32,[.4,0,-.4][J]),Ue(se*1.2,-.92,[.7,.05,-.75][J])],.17,.03,I,O)(),$,se*.95,.92,[.75,-.1,-.9][J]);re.userData.s=se,re.userData.p=(J+(se>0?1:0))%2,Z.push(re)}let k=0;return{root:$,step(se,J,re){let he=Math.min(1,J.v/160);k+=re*(4+he*26),ce.rotation.z=k;let Me=se*(7+he*12);_e(Z,Me,.25+he,he),Y.position.y=.05*Math.sin(Me*2)+he*.12;for(let Be of j)Be.rotation.z=-Be.userData.x*(.03+he*.42+he*.1*Math.sin(se*46)),Be.rotation.y=Be.userData.x*he*-.3}}},L[6]=()=>{let $=new Ve;S(m("podroot",()=>{let Z=[[o(d([[0,.98],[.62,.95],[.92,.62],[.72,.2],[0,.12]].reverse(),9)),F()]];for(let k=0;k<7;k++){let se=k/7*Ln+.2,J=1.75+k*5%3*.24,re=Math.cos(se),he=Math.sin(se);Z.push([_([Ue(re*.5,.62,he*.5),Ue(re*1.15,.6,he*1.15),Ue(Math.cos(se+.24)*J,.08,Math.sin(se+.24)*J)],.3,.04,8,6),k%2?P():F()]),k%2&&Z.push([f(.13,re*1.12,.8,he*1.12,8),le(),1])}return Z}),$);let Y=new Ve;Y.position.y=1.15,$.add(Y),S(m("podneck",()=>[[_([Ue(0,-.35,0),Ue(0,.2,-.12),Ue(0,.6,.1)],.55,.46,6,9),P()],[be(.78,1,.86,1,0,.82,.12,14),F()]]),Y);let ce=S(m("podseed",()=>[[be(.52,1,1,1,0,0,0,14),le(),1]]),Y,0,1.2,.5),j=[];for(let Z=0;Z<6;Z++){let k=new Ve;k.position.set(0,1,.32),k.rotation.set(.72,0,0),Y.add(k);let se=new Ve;se.rotation.y=Z/6*Ln,k.add(se);let J=S(m("petal"+Z%2,()=>{let re=new gn;re.moveTo(-.3,0),re.quadraticCurveTo(-.62,.75,0,1.62),re.quadraticCurveTo(.62,.75,.3,0);let he=new En(re,{depth:.1,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1,curveSegments:6}),Me=he.attributes.position;for(let Be=0;Be<Me.count;Be++)Me.setZ(Be,Me.getZ(Be)+.42*Math.sin(Math.min(1,Me.getY(Be)/1.62)*Math.PI)-Math.abs(Me.getX(Be))*.4);return[[o(he),Z%2?I():P()],[_([Ue(0,.15,-.04),Ue(0,.8,.36),Ue(0,1.4,.06)],.06,.03,6,5),oe(),1]]}),se,0,0,.5);j.push(J)}return{root:$,step(Z){let k=.5+.5*Math.sin(Z*2.2),se=.12+.62*k*k;j.forEach((re,he)=>{re.rotation.x=se+.05*Math.sin(Z*5+he)});let J=.75+.35*k;ce.scale.setScalar(J),Y.rotation.x=.1+.08*Math.sin(Z*2.2+1),Y.rotation.z=.1*Math.sin(Z*1.2)}}},L[7]=()=>{let $=new Ve,Y=new Ve;$.add(Y),S(m("hnd",()=>{let se=[[_([Ue(0,1.35,1),Ue(0,1.62,.2),Ue(0,1.42,-.7),Ue(0,1.3,-1.45)],.74,.34,12,9,.9),O()],[be(.8,1.02,.9,.85,0,1.45,.62,14),I()]];for(let J=0;J<6;J++){let re=.95-J*.45,he=[.62,.95,1.05,.85,.62,.42][J],Me=1.95-Math.abs(J-1.5)*.09;se.push([_([Ue(0,Me-.2,re),Ue(0,Me+he*.55,re-.22),Ue(0,Me+he,re-.72)],.2,.02,6,5),J%2?G():Q(),J%2?0:1])}for(let J of[-1,1])for(let re of[.55,.1,-.35])se.push([c(.06,.34,.12,J*.78-J*Math.abs(re-.4)*.16,1.5,re,.02),oe(),1]);return se}),Y);let ce=S(m("hhd",()=>{let se=[[_([Ue(0,0,-.1),Ue(0,.16,.5),Ue(0,-.06,1.35)],.5,.2,9,8,1.1),I()],[_([Ue(0,.32,.05),Ue(0,.42,.55),Ue(0,.16,1.36)],.26,.1,8,6,1.5),G()]];for(let J of[-1,1])se.push([_([Ue(J*.36,.3,.1),Ue(J*.7,.62,-.3),Ue(J*.62,.95,-.95)],.17,.02,8,6),G()],[be(.13,.7,.8,1.7,J*.4,.2,.55,8),le(),1],[be(.09,.7,.8,1.6,J*.34,.14,.95,8),le(),1]);return se}),Y,0,1.5,1.05),j=S(m("hjw",()=>[[_([Ue(0,0,0),Ue(0,-.08,.5),Ue(0,.02,1.1)],.28,.08,7,6,1.3),O()]]),ce,0,-.26,.15),Z=S(m("htl",()=>[[_([Ue(0,0,0),Ue(0,.4,-.7),Ue(0,1,-1.1),Ue(0,1.5,-.95)],.24,.05,12,6),I()],[_([Ue(0,1.4,-1),Ue(0,1.8,-.75),Ue(0,1.86,-.3)],.2,.02,6,5),le(),1]]),Y,0,1.32,-1.4),k=[];for(let se of[-1,1])for(let J of[0,1,2]){let re=S(ue("hleg"+se+J,[Ue(0,0,0),Ue(se*.62,.25,[.5,-.1,-.5][J]),Ue(se*.95,-1.38,[.55,.05,-.35][J])],.22,.05,I,O)(),$,se*.52,1.38,[.8,-.1,-1.05][J]);re.userData.s=se,re.userData.p=(J+(se>0?1:0))%2,k.push(re)}return{root:$,step(se,J){let re=Math.min(1,J.v/150),he=se*(5+re*13);_e(k,he,.2+re,.15+re*1.2),Y.position.y=.07*Math.sin(he*2)*(.4+re),Y.rotation.x=.05*Math.sin(he)*re,ce.rotation.x=.08*Math.sin(se*2.3)+re*.16,j.rotation.x=.1+.2*Math.max(0,Math.sin(se*2.8))+re*.18,Z.rotation.y=.45*Math.sin(se*3.1)}}},L[8]=()=>{let $=new Ve,Y=new Ve;$.add(Y),S(m("rck",()=>{let Z=[[Ie(1.25,0,1.28,-.15,1.28,.78,1.16,1),K()],[Ie(.9,0,.92,-.1,1.5,.66,1.4,4),X()]];for(let k of[-1,1])Z.push([Ie(.62,k*1.38,1.42,.35,1,.9,1.1,k+3),K()],[_([Ue(k*1,.98,1.1),Ue(k*1.2,.9,1.6),Ue(k*.8,.7,2)],.27,.04,7,5),G()]);return[[0,1.5,0,-.12,0,-.1,.36],[.55,1.15,.45,.02,.5,.1,.27],[-.55,1.25,-.45,.02,-.5,.12,.29],[.3,.95,.2,-.65,.3,-.7,.24],[-.32,1,-.25,-.7,-.3,-.72,.25],[.05,.75,0,.6,0,.6,.2],[.98,.7,.85,.1,.95,-.2,.18],[-.98,.75,-.85,.1,-.95,-.2,.18]].forEach(([k,se,J,re,,he,Me],Be)=>Z.push([ee(Me,se,re*.9,-J*.75,k,1.85-Math.abs(k)*.18,he),Be%3===1?oe():Be%3?Q():le()])),Z}),Y);let ce=S(m("rckh",()=>[[Ie(.62,0,0,.1,1.15,.82,1,7),K()],[c(.86,.13,.14,0,.08,.7,.04),le(),1],[c(1.02,.3,.3,0,.3,.5,.08),X()]]),Y,0,1,1.25),j=[];for(let Z of[-1,1])for(let k of[0,1]){let se=S(m("rckl"+Z+k,()=>[[Ie(.44,Z*.2,-.3,0,1,1.25,1,Z+k),X()],[Ie(.42,Z*.28,-.74,.08,1.2,.62,1.3,Z+k+2),K()]]),$,Z*1.05,1,k?-.95:.8);se.userData.s=Z,se.userData.p=(k+(Z>0?1:0))%2,j.push(se)}return{root:$,step(Z,k){let se=Math.min(1,k.v/60),J=Z*(3+se*5);j.forEach(re=>{let he=Math.sin(J+re.userData.p*Math.PI);re.position.y=1+Math.max(0,he)*.3*(.12+se),re.rotation.x=-.3*Math.cos(J+re.userData.p*Math.PI)*se}),Y.position.y=.05*Math.sin(J*2)*(.5+se)+.02*Math.sin(Z*2),Y.rotation.z=.06*Math.sin(J)*se,ce.rotation.y=.25*Math.sin(Z*1.1)}}};let ht={};return{kit:{horn:_,gem:ee,rough:Ie,ball:f,bake:m,put:S,eyeB:ke},has:$=>!!L[$],take($){let Y=(ht[$]||(ht[$]=[])).pop()||L[$]();return Y.all||(Y.all=[],Y.root.traverse(ce=>{ce.isMesh&&ce.userData.m&&(ce.userData.m=ce.material,Y.all.push(ce))})),Y.yaw=null,Y},give($,Y){ht[$].push(Y)},step($,Y,ce,j){$.yaw==null&&($.yaw=j.dir||0);let Z=(j.dir==null?0:j.dir-$.yaw)%Ln;if(Z>Math.PI&&(Z-=Ln),Z<-Math.PI&&(Z+=Ln),$.yaw+=Z*(1-Math.exp(-ce*9)),$.root.rotation.y=$.yaw,$.step(Y+($.ph||($.ph=Math.random()*9)),j,ce),$.hot!==j.flash){$.hot=j.flash;for(let k of $.all)k.material=j.flash?E():k.userData.m}}}}var Ks=Math.PI*2,$n=(n,e,t)=>new W(n,e,t),zi=(n,e,t)=>$n(Math.cos(e)*n,t,Math.sin(e)*n),Ph=n=>()=>(n=(n*16807+11)%2147483647)/2147483647,Lh=n=>{let e=7;for(let t of n)e=(e*31+t.charCodeAt(0))%999983;return e+1};function h0({paint:n,neon:e,once:t,kit:i}){let{horn:s,gem:r,rough:a,ball:o,bake:l,put:c,eyeB:f}=i,d=()=>n(15655622,{metalness:.05,roughness:.5}),u=()=>n(4864658,{metalness:.75,roughness:.16}),p=()=>n(4143724,{metalness:.15,roughness:.7}),g=()=>n(3877490,{metalness:.3,roughness:.3}),_=()=>n(2064240,{metalness:.2,roughness:.35}),x=(U,D=1.6)=>t("bg"+U+D,()=>e(U,D)),h={hunter:[6,.72,.42,.13,.55,0],guardian:[5,.5,.2,.3,.3,1],mechcat:[5,.7,.3,.17,.75,0],cactus:[12,.62,.5,.1,.05,0],erin:[4,.55,.22,.34,.25,1],jack:[7,.62,.3,.14,.7,0]};function M(U,D,I){return l("wild"+U+(I?"B":""),()=>{let[O,G,P,F,K,X]=h[U]||[7,.6,.34,.15,.5,0],Q=Ph(Lh(U)),oe=[],le=n(new De(I?9049136:D).lerp(new De(I?2752528:1862226),.45).getHex(),{metalness:.25,roughness:.28}),be=x(I?16719685:6160296,1.35);for(let ue=0;ue<O;ue++){let _e=(ue+Q()*.35)/O*Ks,Ie=.78+Q()*.4,Ce=G*Ie,ke=K*Ie;oe.push([s([zi(.86,_e,1.52),zi(1.12+Ce*.35,_e-ke*.28,1.6+P*Ie),zi(1.12+Ce,_e-ke,1.62+P*Ie*.55)],F*(.85+Q()*.3),.02,9,X?5:7,1),ue%3===1?d():le]);let ht=_e+Math.PI/O,$=.98+Q()*.12;oe.push([o(.07+Q()*.045,Math.cos(ht)*$,1.66,Math.sin(ht)*$,8),be,1])}let ee=[];for(let ue=0;ue<=40;ue++){let _e=ue/40*Ks;ee.push(zi(.8+.07*Math.sin(_e*O),_e,1.64+.05*Math.cos(_e*O*1.5)))}return oe.push([s(ee,.06,.06,60,5),n(3121012,{metalness:.1,roughness:.4})]),oe})}function T(U,D){return l("void"+U+(D?"B":""),()=>{let I=Ph(Lh(U)+77),O=4+Math.floor(I()*3),G=[],P=x(D?16719685:[12999935,16734400,7321343][Lh(U)%3],1.7);for(let F=0;F<O;F++){let K=(F+I()*.4)/O*Ks,X=1.36+I()*.22,Q=.62+I()*.5,oe=1.78+I()*.25,le=.15+I()*.08,be=1.15+I()*.3,ee=new Nt().makeRotationY(-K).multiply(new Nt().makeTranslation(X,oe,0)).multiply(new Nt().makeRotationX(be)),ue=(_e,Ie)=>G.push([_e.applyMatrix4(ee),Ie,Ie===P?1:0]);ue(s([$n(0,Q*.42,0),$n(le*.55,Q*.02,le*.3),$n(le*.3,-Q*.5,le*.2),$n(-le*.5,-Q*.95,0)],le*1.05,.012,14,12),u()),ue(o(le*1.03,0,Q*.42,0),u()),ue(s([$n(le*.5,Q*.36,le*.5),$n(le*1.1,-Q*.05,le*.5),$n(le*.6,-Q*.5,le*.3)],le*.5,.01,10,10),n(9268202,{metalness:.5,roughness:.15})),ue(new Vt(.02,.035,Q*.5,8).toNonIndexed().translate(le*.9,0,0),P),ue(o(.05,0,-Q*.62,0,6),P)}return G})}function y(U,D){if(U.fac==="wild"){let I=c(M(U.c,U.color,U.boss),D.cg);I.children[0].onBeforeRender=()=>{let O=Math.sin(performance.now()/420),G=1+.035*O;I.scale.set(G,1,G),I.position.y=.02*O}}if(U.fac==="void"){let I=c(T(U.c,U.boss),D.pg),O=c(f(),D.pic,0,.02,.92),G=Lh(U.c),P=()=>{let K=performance.now()/1e3+G%9;I.rotation.y=-K*.8,I.position.y=.05*Math.sin(K*2.1);let X=Math.floor(K*.9),Q=Math.pow(Math.max(0,Math.sin(K*1.7)),60);O.rotation.set(-.8+.16*Math.sin(X*7.3),.5*Math.sin(X*12.9),0),O.scale.set(.3,.3*(1-.85*Q),.3)};P(),I.children[0].onBeforeRender=P;let F=new ze(t("eyerim",()=>new xn(.345,.06,7,20).rotateX(-.8)),n(U.boss?5900834:3877490,{metalness:.6,roughness:.2}));F.position.copy(O.position),D.pic.add(F)}}let b=(U,D,I,O,G)=>{let P=c(f(),U,D,I,O);P.scale.setScalar(G);let F=$n(),K=Math.abs(D*7+O);return P.children.forEach(X=>{X.castShadow=X.receiveShadow=!1}),P.children[0].onBeforeRender=(X,Q,oe)=>{let le=performance.now()/1e3+K,be=Math.floor(le*.5);F.copy(oe.position),F.x+=6*Math.sin(be*5.1),F.y-=9,P.lookAt(F),P.scale.y=G*(1-.92*Math.pow(Math.max(0,Math.sin(le*.8)),90))},P},E=(U,D,I,O,G,P)=>{U.push([s([D,I,O],G,.03,10,6),P%3===2?_():g()]);let F=.13*G/.3+.06,K=D.clone().multiplyScalar(.25).add(I.clone().multiplyScalar(.5)).add(O.clone().multiplyScalar(.25));U.push([o(F+.07,K.x,K.y+G*.85,K.z,8),x(P%2?3014600:16734400,1.4),1])},m=(U,D)=>{let I=new Map;for(let[G,P,F]of U){let K=P.uuid+(F?1:0);I.has(K)||I.set(K,[P,[]]),I.get(K)[1].push(G)}let O=new Ve;for(let[G,P]of I.values()){let F=new ze(Tt(P),G);F.receiveShadow=!G.isMeshBasicMaterial,O.add(F)}return D.add(O),O},S=(U,D,I,O,G,P)=>{if(U.push([a(P,I,O,G,1.2,.8,1,D()*9),p()]),D()<.55)for(let F=0;F<2;F++)U.push([r(P*.22,P*(.9+D()*.6),(D()-.5)*.8,(D()-.5)*.9,I+(F-.5)*P*.6,O+P*.5,G),x([12999935,16734400,7321343][Math.floor(D()*3)],1.3),1])};function L(U,D,I){let O=I.R,G=Ph(I.seed||5),P=[],F=K=>I.gates.some(X=>Math.abs(((K-X.a)%Ks+Ks*1.5)%Ks-Math.PI)<X.half+.14);if(D.k===1){let K=Math.round(9+D.n*13);for(let X=0;X<K;X++){let Q=(X+G()*.6)/K*Ks,oe=Math.sin(Q)>.35;if(F(Q)||I.road&&oe)continue;let le=oe?I.WH+.25:I.WH*1.5+.3+G()*.7;E(P,zi(O+2.9,Q+.1,-1.9),zi(O+1.75,Q,le),zi(O+.3,Q-.12-G()*.12,le*.5),.2+.16*D.n,X)}m(P,U)}if(D.k===2){for(let K=0;K<10;K++){let X=.3-K*.415,Q=Math.sin(X);Q<-.72||F(X)||I.road&&Q>.35||P.push([s([zi(O+1.7,X,-.8),zi(O+3.5,X,2),zi(O+2.9,X,4.4),zi(O+1.2,X,5.8)],.42,.04,14,7),d()])}for(let K=0;K<26;K++){let X=G()*Ks,Q=Math.sin(X)>.2,oe=15.5+G()*13;I.road&&Q||S(P,G,Math.cos(X)*oe,Q?-5-G()*3:-5+G()*11,Math.sin(X)*oe,.5+G()*1.5)}m(P,U),I.gates.some(K=>K.goal)?(b(U,-9.5,1.6,-19,2.7),b(U,9.5,.4,-18,1.8)):(b(U,-17,.5,-14,2.4),b(U,17.5,-.5,-13,2)),I.road||b(U,-7.5,-4.6,13,1.5)}}function C(U,D,I){let O=Ph(I.seed||9),G=I.w+.5,P=I.z0-I.z1,F=D.k===2?5.5:11-5*D.n,K=[],X=0,Q=()=>{K.length&&m(K,U),K=[]};for(let oe=5,le=0;oe<P-4;oe+=F,le++){let be=I.z0-oe,ee=le%2?1:-1;if(Math.floor(oe/90)!==X&&(X=Math.floor(oe/90),Q()),D.k===1)for(let ue of O()<D.n?[-1,1]:[ee]){let _e=be+(O()-.5)*3;E(K,$n(ue*(G+1.9),-2.6,_e+.8),$n(ue*(G+.7),3+O()*.9,_e),$n(ue*(G-1.5),1.5,_e-1.6),.26+.16*D.n,le)}else{if(S(K,O,ee*(G+1.9+O()*3.4),-2+O()*5,be,.6+O()*1.4),le%3===0)for(let ue of[-1,1])K.push([s([$n(ue*(G+.5),-1.4,be),$n(ue*(G+1.5),1.6,be),$n(ue*(G+1),3.7,be-.3),$n(ue*(G-.9),5,be-.7)],.36,.04,12,6),d()]);le%9===5&&b(U,ee*(G+1.9),2.6,be-2.7,1.5)}}Q()}return{dressTop:y,arena:L,road:C}}var si=Math.PI*2,Af=(n,e,t)=>Math.max(e,Math.min(t,n)),jo=40,on=26;function u0({bowl:n,gridFloor:e,scene:t,U:i,paint:s,steel:r,neon:a,inkMat:o,inkOf:l,cvTex:c,add:f,glowTex:d,colOf:u,once:p,cel:g,CYAN:_,PINK:x}){let h=w=>w/i,M=270,T=470,y=w=>(w-M)/i,b=w=>(w-T)/i,E=w=>{w=w.index?w.toNonIndexed():w;for(let z of Object.keys(w.attributes))["position","normal","uv"].includes(z)||w.deleteAttribute(z);return w.morphAttributes={},w},m=(w,z,q,ie=0,fe=0,v=0)=>new Rn(h(w),h(z),h(q)).translate(h(ie),h(fe),h(v)),S=(w,z,q,ie=20,fe=0)=>new Vt(h(w),h(z),h(q),ie).translate(0,h(fe+q/2),0),L=(w,z,q=0,ie=36)=>new xn(h(w),h(z),8,ie).rotateX(Math.PI/2).translate(0,h(q),0),C=(w,z,q=.5)=>new Yt(h(w),h(z)).rotateX(-Math.PI/2).translate(0,h(q),0),U=(w,z=.5,q=40)=>new ys(h(w),q).rotateX(-Math.PI/2).translate(0,h(z),0);function D(w,z,q,ie,fe=[0,0,1,0,1,1,0,1]){let v=new _t,A=[w,z,q,w,q,ie],H=[0,1,2,0,2,3];return v.setAttribute("position",new nt(A.flat(),3)),v.setAttribute("uv",new nt(H.flatMap(N=>[fe[N*2],fe[N*2+1]]),2)),v.computeVertexNormals(),v}function I(w,z,q){let ie=new W(...w),fe=new W(...z),v=ie.distanceTo(fe),A=new Vt(q,q,v,6);return A.applyQuaternion(new Hn().setFromUnitVectors(new W(0,1,0),fe.clone().sub(ie).normalize())),A.translate((ie.x+fe.x)/2,(ie.y+fe.y)/2,(ie.z+fe.z)/2)}let O=w=>(w.wrapS=w.wrapT=qi,w.anisotropy=8,w),G=w=>O(Object.assign(new An(w),{colorSpace:mn,needsUpdate:!0})),P=(w,z)=>n(Math.hypot(y(w),b(z))),F=(w,z,q=24)=>Math.max(P(w,z),P(w-q,z),P(w+q,z),P(w,z-q),P(w,z+q)),K=()=>p("hazT",()=>O(c(64,64,w=>{w.fillStyle="#fcee0a",w.fillRect(0,0,64,64),w.fillStyle="#0b0b0f";for(let z of[-64,0,64])w.beginPath(),w.moveTo(z,64),w.lineTo(z+32,64),w.lineTo(z+96,0),w.lineTo(z+64,0),w.fill()}))),X=(w=16777215)=>p("hazM"+w,()=>g(new jt({map:K(),color:w,metalness:.35,roughness:.42}))),Q=p("ledT",()=>O(c(128,8,w=>{w.fillStyle="#000",w.fillRect(0,0,128,8),w.fillStyle="#fff",w.fillRect(0,0,26,8)}))),oe=p("chevT2",()=>O(c(64,64,w=>{let z=w.createLinearGradient(0,64,0,0);z.addColorStop(0,"#123a6a"),z.addColorStop(1,"#5a1f6e"),w.fillStyle=z,w.fillRect(0,0,64,64),w.lineWidth=11,w.lineJoin="round",w.strokeStyle="#dff8ff",w.beginPath(),w.moveTo(8,48),w.lineTo(32,20),w.lineTo(56,48),w.stroke()}))),le=p("windT",()=>O(c(128,256,w=>{w.lineCap="round";for(let z=0;z<9;z++){let q=8+z*14,ie=z*97%256,fe=50+z*31%60;for(let v of[0,256,-256]){let A=w.createLinearGradient(0,ie+v+fe,0,ie+v);A.addColorStop(0,"rgba(210,255,246,0)"),A.addColorStop(1,"rgba(230,255,250,.95)"),w.strokeStyle=A,w.lineWidth=4,w.beginPath(),w.moveTo(q,ie+v+fe),w.lineTo(q,ie+v),w.moveTo(q-6,ie+v+9),w.lineTo(q,ie+v),w.lineTo(q+6,ie+v+9),w.stroke()}}}))),be=p("swirlT",()=>c(256,256,w=>{w.translate(128,128);let z=w.createRadialGradient(0,0,8,0,0,126);z.addColorStop(0,"#fff"),z.addColorStop(.25,"rgba(255,255,255,.55)"),z.addColorStop(1,"rgba(255,255,255,.12)"),w.fillStyle=z,w.beginPath(),w.arc(0,0,126,0,si),w.fill(),w.strokeStyle="#fff",w.lineCap="round";for(let q=0;q<5;q++){w.beginPath();for(let ie=0;ie<=30;ie++){let fe=q*si/5+ie*.12,v=14+ie*3.6;w[ie?"lineTo":"moveTo"](Math.cos(fe)*v,Math.sin(fe)*v)}w.lineWidth=9,w.stroke()}})),ee=p("hexT",()=>O(c(128,111,w=>{w.fillStyle="rgba(255,255,255,.22)",w.fillRect(0,0,128,111),w.strokeStyle="#fff",w.lineWidth=5;let z=(q,ie)=>{w.beginPath();for(let fe=0;fe<6;fe++)w[fe?"lineTo":"moveTo"](q+Math.cos(fe*si/6)*37,ie+Math.sin(fe*si/6)*37);w.closePath(),w.stroke()};for(let[q,ie]of[[0,0],[128,0],[0,111],[128,111],[64,55]])z(q,ie)}))),ue=()=>p("flameT",()=>c(96,160,w=>{for(let[z,q,ie]of[[44,156,"255,70,10"],[32,122,"255,140,20"],[20,84,"255,225,110"],[10,46,"255,255,240"]]){let fe=w.createLinearGradient(0,160,0,160-q);fe.addColorStop(0,`rgba(${ie},.95)`),fe.addColorStop(.6,`rgba(${ie},.8)`),fe.addColorStop(1,`rgba(${ie},0)`),w.fillStyle=fe,w.beginPath(),w.moveTo(48-z*.6,160),w.bezierCurveTo(48-z*1.3,160-q*.35,48-z*.2,160-q*.55,50,160-q),w.bezierCurveTo(48+z*.5,160-q*.6,48+z*1.25,160-q*.4,48+z*.6,160),w.fill()}})),_e=()=>p("iceT",()=>c(512,384,w=>{let z=w.createLinearGradient(0,0,512,384);z.addColorStop(0,"#2f6f9c"),z.addColorStop(.5,"#4d9cc4"),z.addColorStop(1,"#2a5f8e"),w.fillStyle=z,w.fillRect(0,0,512,384);let q=5,ie=()=>(q=q*16807%2147483647)/2147483647;for(let fe=0;fe<26;fe++){let v=ie()*512,A=ie()*384,H=ie()*6.3;w.fillStyle=`rgba(${fe%2?"200,240,255":"20,60,110"},${.08+ie()*.12})`,w.beginPath();for(let N=0;N<4;N++){let V=H+N*1.5+ie()*.6,ge=30+ie()*80;w.lineTo(v+Math.cos(V)*ge,A+Math.sin(V)*ge)}w.fill()}w.lineCap="round";for(let fe=0;fe<9;fe++){let v=ie()*512,A=ie()*384,H=ie()*6.3;w.beginPath(),w.moveTo(v,A);for(let N=0;N<7;N++)H+=(ie()-.5)*1.1,v+=Math.cos(H)*38,A+=Math.sin(H)*38,w.lineTo(v,A);w.strokeStyle="rgba(255,255,255,.75)",w.lineWidth=2.5,w.stroke(),w.strokeStyle="rgba(190,240,255,.25)",w.lineWidth=8,w.stroke()}w.strokeStyle="rgba(235,250,255,.5)",w.lineWidth=26,w.strokeRect(0,0,512,384)})),Ie={},Ce=(w,z,q=256,ie=64,fe="#0a0d18")=>Ie[w+z+q]||(Ie[w+z+q]=c(q,ie,v=>{v.fillStyle=fe,v.beginPath(),v.moveTo(14,2),v.lineTo(q-2,2),v.lineTo(q-14,ie-2),v.lineTo(2,ie-2),v.closePath(),v.fill(),v.lineWidth=5,v.strokeStyle=z,v.stroke();let A=ie*.72;do v.font=`italic 900 ${A}px Rajdhani, "Noto Sans TC", "Microsoft JhengHei", sans-serif`,A-=2;while(v.measureText(w).width>q-44&&A>10);v.textAlign="center",v.textBaseline="middle",v.fillStyle=z,v.fillText(w,q/2,ie/2+3)})),ke=(w,z,q,ie)=>new ct({map:Ce(w,z,q,ie),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-3,color:new De(1.15,1.15,1.15)}),ht=(w,z=.5)=>f(null,w,z),$=s,Y=(w,z,q,ie=0)=>{let fe=new ze(w,z);return fe.castShadow=!!(ie&1),fe.receiveShadow=!!(ie&2),q.add(fe),fe},ce=[],j=null,Z={},k=new Map,se=0,J=[],re=null,he=null,Me=null,Be=null,rt=null,ae=null,en=[];function Rt(){j&&(t.remove(j),j.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose()}),ce.forEach(w=>w.dispose()),ce=[],j=null,J=[],re=null,he=null)}function tn(w){Rt(),Me=w,M=w.CX,T=w.CY,Z=w.img,j=new Ve,t.add(j);let z=w.HW,q=M-z,ie=M+z,fe=w.y0,v=w.len-w.fun,A=w.top,H=fe-v,N=te=>fe-te,V=new De(w.floorCol).lerp(new De(16777215),.62).multiplyScalar(1.25),ge=(te,ve,xe=.5)=>{let $e=G(te);return ce.push($e),g(new jt({map:$e,color:ve,roughness:.42,metalness:.25,envMapIntensity:.7,emissive:ve,emissiveMap:$e,emissiveIntensity:xe,side:Ht}))},Re={road:e(ge(Z.floor,V),h(z*2)/8,h(z),.6,1),deck:e(ge(Z.floor,V.clone().lerp(new De(9425151),.6).multiplyScalar(1.45),.8),h(z*2)/8,h(z),.6,1.5),side:ge(Z.side,new De(11187408),.12),ramp:ge(Z.top,new De(14212848),.12),wall:$(4148592,{metalness:.6,roughness:.36}),dark:$(1514540,{metalness:.7,roughness:.5}),steel:$(6977164,{metalness:.8,roughness:.3}),yel:$(16576010,{roughness:.4}),haz:X(),nc:a(_,2.2),np:a(x,2),nr:a(16722517,2.4),ny:a(16576010,1.5),white:new ct({color:11450584,transparent:!0,opacity:.34,depthWrite:!1}),seam:new ct({color:329226,transparent:!0,opacity:.35,depthWrite:!1}),black:new ct({color:197642})},pe={},we=900,Pe=(te,ve,xe,$e=!1)=>{let et=Math.floor(xe/we),ot=pe[et]||(pe[et]={m:{},ink:[]});ve=E(ve),(ot.m[te]||(ot.m[te]=[])).push(ve),$e&&ot.ink.push(ve)},it=(te,ve,xe,$e)=>{let et=z*2;return[(te-q)/et,-$e/et,(ve-q)/et,-$e/et,(ve-q)/et,-xe/et,(te-q)/et,-xe/et]},yt=(te,ve,xe,$e,et,ot=0)=>{for(let pt=$e;pt<et-.01;){let vt=Math.min(et,(Math.floor(pt/we)+1)*we);Pe(te,D([y(ve),h(ot),b(vt)],[y(xe),h(ot),b(vt)],[y(xe),h(ot),b(pt)],[y(ve),h(ot),b(pt)],it(ve,xe,pt,vt)),(pt+vt)/2),pt=vt+1e-6}},Ke=[[H,fe]],bt=(te,ve)=>{Ke=Ke.flatMap(([xe,$e])=>ve<=xe||te>=$e?[[xe,$e]]:[[xe,te],[ve,$e]].filter(et=>et[1]-et[0]>.5))};for(let te of w.chasms)bt(N(te.y+te.l),N(te.y));let Ut={};for(let te of w.cells){let ve=te.grp,xe=Ut[ve]||(Ut[ve]=[1e9,-1e9,1e9,-1e9]);xe[0]=Math.min(xe[0],te.x-te.sw/2),xe[1]=Math.max(xe[1],te.x+te.sw/2),xe[2]=Math.min(xe[2],te.y-te.sl/2),xe[3]=Math.max(xe[3],te.y+te.sl/2)}for(let te in Ut)bt(Ut[te][2],Ut[te][3]);for(let[te,ve]of Ke){yt("road",q,ie,te,ve);for(let[xe,$e]of[[ve,1],[te,-1]])xe>H+1&&xe<fe-1&&(Pe("side",D([y(q),h(-34),b(xe)],[y(ie),h(-34),b(xe)],[y(ie),0,b(xe)],[y(q),0,b(xe)],[0,0,5,0,5,1,0,1]),xe),Pe("haz",m(z*2,5,9,0,1,0).translate(0,0,b(xe-$e*5)),xe,!1),Pe("nr",m(z*2,3,3,0,-5,0).translate(0,0,b(xe+$e*2)),xe))}for(let te in Ut){let ve=Ut[te];yt("road",q,ve[0],ve[2],ve[3]),yt("road",ve[1],ie,ve[2],ve[3])}{let te=D([y(q),0,b(H)],[y(ie),0,b(H)],[y(M+w.gw),0,b(A)],[y(M-w.gw),0,b(A)],[0,0,1,0,.66,.7,.34,.7]);Pe("road",te,H)}for(let[te,ve]of Ke){for(let xe of[-1,1])for(let $e=te;$e<ve;$e+=we){let et=Math.min(ve,$e+we);for(let ot=$e+30;ot<et;ot+=60)Pe(xe<0?"nc":"np",new Vt(h(2.5),h(6),h(4),4).rotateY(Math.PI/4).scale(1,1,2.1).translate(y(M+xe*(z-20)),h(2),b(ot)),ot);Pe("white",C(4,et-$e,.9).translate(y(M+xe*(z-56)),0,b(($e+et)/2)),($e+et)/2)}for(let xe=Math.ceil(te/60)*60;xe+28<ve;xe+=60)Pe("ny",C(5,26,.9).translate(0,0,b(xe+14)),xe);for(let xe=Math.ceil(te/240)*240;xe<ve;xe+=240)Pe("seam",C(z*2,3,.7).translate(0,0,b(xe)),xe)}for(let te=0;te<10;te++)for(let ve=0;ve<2;ve++)Pe((te+ve)%2?"black":"white",C(z/5,11,1.1).translate(y(q+(te+.5)*z/5),0,b(N(150)+5+ve*11)),N(150));if(w.noBoss)for(let te=-4;te<4;te++)for(let ve=0;ve<2;ve++)Pe(te+ve&1?"black":"yel",C(w.gw/4,10,1.2).translate(y(M+(te+.5)*w.gw/4),0,b(A+14+ve*10)),A);for(let te=H;te<fe+24;te+=we){let ve=Math.min(fe+24,te+we),xe=(te+ve)/2;for(let $e of[-1,1])Pe("dark",m(26,42,ve-te,0,-22,0).translate(y(M+$e*(z+12)),0,b(xe)),xe)}for(let te=60;te<v;te+=320)for(let ve of[-1,1])Pe("dark",m(30,340,30,0,-190,0).translate(y(M+ve*(z+4)),0,b(N(te))),N(te)),Pe(ve<0?"nc":"np",m(3,300,3,ve*17,-190,14).translate(y(M+ve*(z+4)),0,b(N(te))),N(te));let Wt=te=>{let ve=new gn;return[[0,0],[0,on-6],[5,on],[21,on],[25,on-5],[25,-12],[0,-12]].forEach(([xe,$e],et)=>ve[et?"lineTo":"moveTo"](h(xe)*te,h($e))),ve},Lt=[];for(let te of[-1,1]){let ve=[[0,v]];for(let ot of w.gaps)ot.side===te&&(ve=ve.flatMap(([pt,vt])=>ot.to<=pt||ot.from>=vt?[[pt,vt]]:[[pt,ot.from],[ot.to,vt]].filter(st=>st[1]-st[0]>1)));let xe=Wt(te),$e=te<0?"nc":"np",et=y(M+te*z);for(let[ot,pt]of ve){let vt=Math.max(1,Math.round((pt-ot)/118)),st=(pt-ot)/vt;for(let Ft=0;Ft<vt;Ft++){let Bt=N(ot+(Ft+.5)*st);Pe(Ft%6===3?"yel":"wall",new En(xe,{depth:h(st-3),bevelEnabled:!1}).translate(et,0,b(Bt)-h(st-3)/2),Bt,!0),Pe($e,m(2.5,2.5,st).translate(et-te*h(1),h(16),b(Bt)),Bt);{let Ct=(Mt,Dt,Dn)=>{let sn=new gn;return Mt.forEach(([zt,ti],Nn)=>sn[Nn?"lineTo":"moveTo"](h(zt)*te,h(ti))),new En(sn,{depth:h(Dt),bevelEnabled:!1}).translate(et,0,b(Dn)-h(Dt)/2)},Zt=Ft%3===1;Pe("steel",Ct([[-7,0],[0,8],[0,0]],st*.8,Bt),Bt),Ft%2?Pe(Zt?"yel":"wall",Ct(Zt?[[18,-12],[18,on+9],[27,on+16],[35,on+2],[44,-12]]:[[20,-12],[20,on-4],[33,on-12],[38,-12]],13,Bt),Bt,!0):Pe("dark",Ct([[4,on-1],[7,on+5],[19,on+5],[23,on-2]],st*.42,Bt),Bt,!0)}Pe($e,m(2,2,st).translate(et+te*h(24),h(on-2),b(Bt)),Bt),Lt.push(E(D([et-te*h(1.5),h(6),b(Bt+st/2)],[et-te*h(1.5),h(6),b(Bt-st/2)],[et-te*h(1.5),h(9),b(Bt-st/2)],[et-te*h(1.5),h(9),b(Bt+st/2)],[0,0,st/90,0,st/90,1,0,1])))}}{let ot=[et,b(H)],pt=[y(M+te*w.gw),b(A)],vt=h(on),st=.8;for(let Ft=0;Ft<3;Ft++){let Bt=Nn=>[ot[0]+(pt[0]-ot[0])*Nn,ot[1]+(pt[1]-ot[1])*Nn],Ct=Bt(Ft/3+.01),Zt=Bt((Ft+1)/3-.01),Mt=vt+(st-vt)*Ft/3,Dt=vt+(st-vt)*(Ft+1)/3,Dn=te*h(25),sn=[[Ct[0],0,Ct[1]],[Zt[0],0,Zt[1]],[Zt[0],Dt,Zt[1]],[Ct[0],Mt,Ct[1]]],zt=sn.map(Nn=>[Nn[0]+Dn,Nn[1],Nn[2]]),ti=(Nn,sr,us,Ds)=>te<0?D(Nn,sr,us,Ds):D(sr,Nn,Ds,us);Pe("wall",Tt([ti(sn[0],sn[1],sn[2],sn[3]),ti(zt[1],zt[0],zt[3],zt[2]),ti(sn[3],sn[2],zt[2],zt[3]),ti(zt[0],sn[0],sn[3],zt[3]),ti(sn[1],zt[1],zt[2],sn[2])]),H-1,!0),Pe($e,I([Ct[0],Mt,Ct[1]],[Zt[0],Dt,Zt[1]],.05),H-1)}}}Pe("dark",m(z*2+50,on+14,24,0,(on-14)/2,0).translate(0,0,b(fe+12)),fe,!0),Pe("haz",D([y(q),h(4),b(fe)],[y(ie),h(4),b(fe)],[y(ie),h(20),b(fe)],[y(q),h(20),b(fe)],[0,0,14,0,14,1,0,1]),fe);for(let te of w.gaps){let ve=M+te.side*z,xe=N((te.from+te.to)/2),$e=te.to-te.from;Pe("nr",m(5,4,$e,0,1,0).translate(y(ve),0,b(xe)),xe),Pe("haz",m(12,3,$e,0,.6,0).translate(y(ve-te.side*8),0,b(xe)),xe);let et=Y(new Yt(h($e),h(46)).rotateY(Math.PI/2).translate(y(ve),h(20),b(xe)),new ct({map:He(),color:16722517,transparent:!0,opacity:.4,depthWrite:!1,side:Ht,blending:wn}),j);J.push(pt=>{et.material.opacity=.3+.2*Math.sin(pt*5)});let ot=Y(C(64,20,1.6).translate(y(ve-te.side*50),0,b(N(te.to)-14)),ke("OUT","#ff2a55",192,60),j)}for(let te of w.signs)Y(C(170,40,1.4).translate(0,0,b(N(te.y))),ke(te.txt,te.col||"#fcee0a",256,60),j);for(let te=500;te<v;te+=500)if(!w.chasms.some(ve=>te>ve.y-60&&te<ve.y+ve.l+60)){let ve=Y(C(150,56,1).translate(0,0,b(N(te)-60)),new ct({map:Ie["n"+te]||(Ie["n"+te]=c(192,72,xe=>{xe.font="italic 900 70px Rajdhani, sans-serif",xe.textAlign="center",xe.textBaseline="middle",xe.fillStyle="#fcee0a",xe.fillText(te,96,38)})),transparent:!0,opacity:.22,depthWrite:!1}),j)}for(let te of w.chasms)for(let ve of te.planks){let xe=te.l+14,$e=(vt,st)=>{let Ft=[],Bt=Math.round(xe/27);for(let Ct=0;Ct<Bt;Ct++)Ft.push(m(ve.w-8,7,23,0,-4,-xe/2+(Ct+.5)*xe/Bt));return Ft},et=N(te.y+te.l/2),ot=new Ve;ot.position.set(y(ve.x),0,b(et)),j.add(ot);let pt=Tt($e().map(E));Y(pt,ve.sway?$(11041605,{metalness:.1,roughness:.7}):Re.steel,ot,3),Y(l(pt),o,ot);for(let vt of[-1,1])Y(m(5,9,xe,vt*(ve.w/2-2),-1,0),Re.yel,ot,1);ve.sway&&J.push(vt=>{ot.position.x=y(ve.x+Math.sin((vt+ve.ph)*1.6)*ve.sway),ot.rotation.z=Math.cos((vt+ve.ph)*1.6)*.06})}let vn=(te,ve,xe,$e,et)=>{let ot=te.cx-te.w/2,pt=te.cx+te.w/2,vt=N(te.y),st=N(te.y+te.l),Ft=(Mt,Dt,Dn,sn)=>{let zt=te.w;return[0,-sn/zt,1,-sn/zt,1,-Dn/zt,0,-Dn/zt]},Bt=$e-xe,Ct=te.l;for(let Mt=st;Mt<vt-.01;){let Dt=Math.min(vt,(Math.floor(Mt/we)+1)*we),Dn=(Mt+Dt)/2;ve("deck",D([y(ot),h($e),b(Dt)],[y(pt),h($e),b(Dt)],[y(pt),h($e),b(Mt)],[y(ot),h($e),b(Mt)],Ft(ot,pt,Mt,Dt)),Dn);for(let sn of[-1,1]){let zt=y(sn<0?ot:pt),ti=[zt,h(xe),b(Mt)],Nn=[zt,h(xe),b(Dt)],sr=[zt,h($e),b(Dt)],us=[zt,h($e),b(Mt)],Ds=[0,0,(Dt-Mt)/80,0,(Dt-Mt)/80,1,0,1];ve("side",sn<0?D(ti,Nn,sr,us,Ds):D(Nn,ti,us,sr,Ds),Dn),ve("haz",m(6,5,Dt-Mt,0,0,0).translate(zt-sn*h(3),h($e-1),b(Dn)),Dn,!0),ve(sn<0?"nc":"np",m(2.5,2.5,Dt-Mt).translate(zt+sn*h(1),h($e-9),b(Dn)),Dn)}Mt=Dt+1e-6}for(let[Mt,Dt]of[[vt,1],[st,-1]]){let Dn=[y(ot),h(xe),b(Mt)],sn=[y(pt),h(xe),b(Mt)],zt=[y(pt),h($e),b(Mt)],ti=[y(ot),h($e),b(Mt)],Nn=[0,0,te.w/80,0,te.w/80,1,0,1];ve("side",Dt>0?D(Dn,sn,zt,ti,Nn):D(sn,Dn,ti,zt,Nn),Mt),(Dt>0?!te.up:!te.down)&&ve("haz",m(te.w,5,6).translate(y(te.cx),h($e-1),b(Mt-Dt*3)),Mt,!0)}let Zt=(Mt,Dt,Dn)=>{ve(Dn,Dn==="ramp"?D([y(ot),h(xe),b(Mt)],[y(pt),h(xe),b(Mt)],[y(pt),h($e),b(Dt)],[y(ot),h($e),b(Dt)],[0,0,1,0,1,1,0,1]):D([y(pt),h(xe),b(Mt)],[y(ot),h(xe),b(Mt)],[y(ot),h($e),b(Dt)],[y(pt),h($e),b(Dt)],[0,0,1,0,1,1.3,0,1.3]),(Mt+Dt)/2);for(let sn of[-1,1]){let zt=y(sn<0?ot:pt),ti=D([zt,h(xe),b(Mt)],[zt,h(xe),b(Dt)],[zt,h($e),b(Dt)],[zt,h($e),b(Dt)],[0,0,1.6,0,1.6,1,1.6,1]);ve("side",ti,Dt);let Nn=[zt,h(xe+6),b(Mt)],sr=[zt,h($e+12),b(Dt)];ve("yel",I(Nn,sr,h(2.6)),Dt,!0);for(let us of[0,.5,1]){let Ds=Mt+(Dt-Mt)*us,Bf=xe+Bt*us;ve("steel",I([zt,h(Bf),b(Ds)],[zt,h(Bf+6+6*us),b(Ds)],h(2)),Dt)}}};te.up&&Zt(vt+te.up,vt,"ramp"),te.down&&Zt(st-te.down,st,"deck")};for(let te of w.decks)if(te.lift){let ve=new Ve,xe={};j.add(ve),vn(te,(et,ot,pt,vt)=>(xe[et]||(xe[et]=[])).push(E(ot)),-14,0);for(let et in xe)Y(Tt(xe[et]),Re[et],ve,3);let $e=[-1,1].flatMap(et=>[-1,1].map(ot=>Y(S(7,7,100,10,-100),Re.steel,ve,1).position.set(y(te.cx+et*te.w*.36),0,b(N(te.y+te.l/2)+ot*te.l*.38))));Y(C(80,26,1).translate(y(te.cx),0,b(N(te.y)-24)),ke("LIFT","#fcee0a",192,60),ve),J.push((et,ot)=>{ve.position.y=h(ot.lv(te.i)*jo)})}else vn(te,Pe,te.b*jo,te.h*jo),Y(C(56,22,1).translate(y(te.cx),h(te.h*jo),b(N(te.y)-20)),ke(`${te.h+1}F`,"#fcee0a",160,60),j);for(let te=700;te<v-250;te+=900){let ve=N(te),xe=134,$e=new Ve,et={},ot=[],pt=(vt,st,Ft,Bt)=>{st=E(st),(et[vt]||(et[vt]=[])).push(st),Bt&&ot.push(st)};j.add($e);for(let vt of[-1,1]){let st=y(M+vt*(z+12));pt("dark",m(18,xe-on,18,0,(xe+on)/2,0).translate(st,0,b(ve)),ve,!0),pt("steel",m(28,7,26,0,on+3,0).translate(st,0,b(ve)),ve,!0),pt(vt<0?"nc":"np",m(3,xe-on-14,3,-vt*10,(xe+on)/2,0).translate(st,0,b(ve)),ve)}pt("dark",m(z*2+60,18,20,0,xe+8,0).translate(0,0,b(ve)),ve,!0),pt("haz",D([y(q-24),h(xe+2),b(ve+11)],[y(ie+24),h(xe+2),b(ve+11)],[y(ie+24),h(xe+9),b(ve+11)],[y(q-24),h(xe+9),b(ve+11)],[0,0,20,0,20,.6,0,.6]),ve),pt("nc",m(z*2,2.5,2.5,0,xe+14,0).translate(0,0,b(ve+11)),ve),pt("dark",m(164,38,6,0,xe-25,0).translate(0,0,b(ve)),ve,!0),Y(new Yt(h(154),h(32)).translate(0,h(xe-25),b(ve+4)),new ct({map:Ce(`GOAL ${Math.max(0,Math.round((v-te)/10))}M`,"#fcee0a",256,54),color:new De(1.3,1.3,1.3)}),$e);for(let vt in et)Y(Tt(et[vt]),Re[vt],$e,1);Y(l(Tt(ot)),o,$e),J.push((vt,st)=>{$e.visible=st.py>ve+30})}for(let te of[-1,1])for(let ve=200+(te>0?225:0);ve<v-60;ve+=450){let xe=N(ve);if(w.gaps.some(et=>et.side===te&&ve>et.from-20&&ve<et.to+20))continue;let $e=y(M+te*(z+13));Pe("steel",S(2.6,4,84,8,on).translate($e,0,b(xe)),xe,!0),Pe("steel",I([$e,h(on+82),b(xe)],[$e-te*h(40),h(on+92),b(xe)],h(2.4)),xe),Pe("dark",m(26,6,12,0,on+92,0).translate($e-te*h(44),0,b(xe)),xe,!0),Pe("lamp",m(20,3,9,0,on+88,0).translate($e-te*h(44),0,b(xe)),xe),Pe("poolL",C(120,120,1.2).translate(y(M+te*(z-40)),0,b(xe)),xe)}Re.lamp=a(16771520,2.2),Re.poolL=f(d(),16767392,.16);for(let te in pe){let ve=pe[te];for(let xe in ve.m)Y(Tt(ve.m[xe]),Re[xe],j,["road","deck","ramp","side","wall","yel","haz","steel","dark"].includes(xe)?xe==="road"?2:3:0);ve.ink.length&&Y(l(Tt(ve.ink)),o,j)}if(Lt.length){let te=Y(Tt(Lt),new ct({map:Q,blending:wn,transparent:!0,depthWrite:!1,side:Ht,color:new De(1.6,1.6,1.6)}),j)}for(let te of w.lowg)Y(new Rn(h(z*2),h(120),h(te.to-te.from)).translate(0,h(60),b(N((te.from+te.to)/2))),ht(8015871,.07),j);if(w.cells.length){let te=w.cells.length,ve=new Rn(1,1,1);re=new dr(ve,g(new jt({color:16777215,metalness:.4,roughness:.5})),te),re.receiveShadow=!0,re.frustumCulled=!1,re.userData.y=new Float32Array(te),j.add(re)}if(w.chase){he=new Ve,j.add(he);let te=h(1400),ve=h(170);Y(new Yt(te,ve,60,1).translate(0,ve/2,0),p("virus",()=>new Qt({transparent:!0,side:Ht,depthWrite:!1,uniforms:{t:{value:0}},vertexShader:"varying vec2 v; uniform float t; void main(){ v = uv; vec3 p = position; p.y += step(.5,uv.y)*(sin(p.x*7.+t*20.)*.35+sin(p.x*2.3-t*9.)*.4); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }",fragmentShader:"varying vec2 v; uniform float t; float h(vec2 p){ return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5); } void main(){ vec2 g = floor(vec2(v.x*150., v.y*18.-t*8.)); float n = h(g+floor(t*12.)); float s = step(.5, fract(v.y*9.-t*2.)); vec3 c = mix(vec3(.55,0.,.1), vec3(1.6,.16,.35), n*.7+s*.3); c += step(.955,n)*1.4 + smoothstep(.9,1.,v.y)*vec3(2.,1.4,1.6); gl_FragColor = vec4(c, .86); }"})),he),Y(C(1400,2600,3).translate(0,0,h(1300)),ht(16715840,.5),he);for(let xe=-1;xe<2;xe+=2)Y(new Yt(h(150),h(44)).translate(h(xe*100),h(92),.1),ke("VIRUS","#ffffff",256,64),he)}w.theme&&Ye.road(j,w.theme,{w:h(z),z0:b(fe),z1:b(H),seed:Math.round(w.len)})}let He=()=>p("beam2",()=>c(8,64,w=>{let z=w.createLinearGradient(0,64,0,0);z.addColorStop(0,"rgba(255,255,255,.95)"),z.addColorStop(1,"rgba(255,255,255,0)"),w.fillStyle=z,w.fillRect(0,0,8,64)})),hn={},Qe=(w,z)=>hn[w]||(hn[w]=(()=>{let q=z().map(([v,A,H=1])=>({g:E(v),m:A,ink:H})),ie=new Map;q.forEach(v=>ie.set(v.m,(ie.get(v.m)||[]).concat(v.g)));let fe=q.filter(v=>v.ink).map(v=>v.g);return{parts:[...ie].map(([v,A])=>[Tt(A),v]),ink:fe.length?l(Tt(fe)):null}})()),je=(w,z)=>{let q=new Ve;for(let[ie,fe]of w.parts)Y(ie,fe,q,3);return w.ink&&Y(w.ink,o,q),z.add(q),q},B=()=>$(2304828,{metalness:.75,roughness:.35}),R=()=>r(11451596,.24),de=()=>$(16576010,{roughness:.36}),Fe=()=>$(14688572,{roughness:.34}),me=(w,z,q)=>{let ie=Y(w,z,q);return ie.userData.own=1,ie},We=(w,z=.8)=>w.r?U(w.r,z):C(w.w,w.l,z),qe=(w,z,q,ie=2)=>me(w.r?L(w.r,ie,1.5):Tt([[w.w,ie*2,0,w.l/2],[w.w,ie*2,0,-w.l/2],[ie*2,w.l,w.w/2,0],[ie*2,w.l,-w.w/2,0]].map(([fe,v,A,H])=>E(m(fe,ie*2,v,A,1,H)))),z,q),Ee=w=>(w=w.clone(),w.userData={cp:1},w),Ae=w=>(w-3)/12*si,Xe={boost(w,z){je(Qe(`boost${w.w}${w.l}`,()=>[[m(w.w+10,5,w.l+10,0,1.5,0),B()],[m(5,7,w.l+6,-w.w/2-3,3,0),de()],[m(5,7,w.l+6,w.w/2+3,3,0),de()]]),z);let q=Ee(oe);return q.repeat.set(1,w.l/w.w*.9),q.needsUpdate=!0,me(C(w.w,w.l,4.6),new ct({map:q,color:new De(1.7,1.7,1.7)}),z),z.rotation.y=-Math.atan2(w.dy,w.dx)-Math.PI/2,(ie,fe)=>{q.offset.y=-fe.time*1.8}},bumper(w,z){let q=w.r,ie=je(Qe("bump"+q,()=>[[S(q+3,q+6,6,24),B()],[S(q*.78,q*.86,24,24,5),R()],[S(q,q,9,28,27),$(16732120,{roughness:.3})],[S(q*.55,q*.95,7,24,36),B()],[new an(h(q*.4),16,10).translate(0,h(43),0),de()]]),z),fe=me(L(q*.86,2.6,16),a(x,2.4),z);return(v,A)=>{let H=Af(1-(A.time-v.hitAt)/.22,0,1);z.scale.set(1+H*.28,1-H*.2,1+H*.28),fe.material.color.set(H?16777215:x).multiplyScalar(2+H*3)}},barrel(w,z){let q=w.r;je(Qe("barrel"+q,()=>[[S(q,q,38,22),Fe()],[S(q+1.8,q+1.8,4,22,1),B()],[S(q+1.8,q+1.8,4,22,33),B()],[S(q+.8,q+.8,10,22,14),X()],[S(q*.3,q*.3,4,12,38),R()]]),z);let ie=me(new an(h(4),10,8).translate(0,h(44),0),a(16752688,2),z);return(fe,v)=>{ie.material.color.set(16752688).multiplyScalar(1+2*(Math.sin(v.time*7+fe.x)>0))}},spikes(w,z){let q=w.r,ie=w.skin==="fire",fe=me(U(q,1.2),f(d(),ie?12601864:16722517,.7),z);if(ie){me(L(q,2,1.5),a(16742938,1.6),z);let V=Array.from({length:5},(ge,Re)=>{let pe=Re*si/4,we=Re?q*.5:0,Pe=new ze(p("flG",()=>Tt([0,1,2].map(it=>E(new Yt(h(46),h(74)).translate(0,h(37),0).rotateY(it*Math.PI/3))))),p("flM",()=>new ct({map:ue(),transparent:!0,depthWrite:!1,side:Ht,blending:wn,color:new De(.42,.42,.42)})));return z.add(Pe),Pe.position.set(h(Math.cos(pe)*we),0,h(Math.sin(pe)*we)),Pe});return(ge,Re)=>{let pe=Re.spikesOn(ge);fe.material.opacity=pe?.95:.3,V.forEach((we,Pe)=>{we.visible=pe,we.scale.set(.85+.2*Math.sin(Re.time*17+Pe),.75+.4*Math.abs(Math.sin(Re.time*11+Pe*2)),.85+.2*Math.sin(Re.time*17+Pe)),we.rotation.y=Math.sin(Re.time*5+Pe)*.5})}}let v=Qe("spkb"+q,()=>[[S(q,q+4,4,32,-1),B()],[L(q-2,3,3),de()]]);je(v,z);let A=je(Qe("spk"+q,()=>{let V=[];for(let ge=-q;ge<=q;ge+=19)for(let Re=-q+(Math.round(ge/19)&1?9:0);Re<=q;Re+=19)Math.hypot(Re,ge)<q-9&&V.push([new Hs(h(6.4),h(30),6).translate(h(Re),h(15),h(ge)),r(14673904,.18)]);return V}),z),H=me(L(q+1,2,4),a(16722517,2),z),N=0;return(V,ge)=>{let Re=ge.spikesOn(V),pe=V.on+V.off,we=!Re&&V.on&&((ge.time-(V.t0||0))%pe+pe)%pe>pe-.7;N+=((Re?1:.06)-N)*.35,A.scale.y=Math.max(.03,N),H.material.color.set(we&&Math.sin(ge.time*30)>0?16576010:16722517).multiplyScalar(Re?2.6:1.3),fe.material.opacity=Re?.9:.25}},laser(w,z){let q=Qe("lpost",()=>[[S(9,12,6,8),B()],[S(6.5,6.5,30,8,5),R()],[S(9,7,8,8,33),B()],[S(3,3,5,8,41),Fe()]]),ie=je(q,z),fe=je(q,z),v=me(new Vt(h(2.6),h(2.6),1,8).rotateZ(Math.PI/2),a(16722517,3.6),z),A=me(new Vt(h(9),h(9),1,10).rotateZ(Math.PI/2),f(null,16722517,.3),z);return v.position.y=A.position.y=h(24),(H,N)=>{let V=N.seg(H,0),ge=h(Math.hypot(V.x2-V.x1,V.y2-V.y1)),Re=N.laserOn(H,N.time),pe=!Re&&N.laserOn(H,N.time+.5);z.rotation.y=-Math.atan2(V.y2-V.y1,V.x2-V.x1),z.position.x=y((V.x1+V.x2)/2),z.position.z=b((V.y1+V.y2)/2),ie.position.x=-ge/2,fe.position.x=ge/2,v.scale.x=A.scale.x=ge;let we=Re?1:.16;v.scale.y=v.scale.z=we,A.visible=Re,A.scale.y=A.scale.z=1+.15*Math.sin(N.time*40),v.material.color.set(pe&&Math.sin(N.time*40)>0?16576010:16722517).multiplyScalar(Re?4:1.6)}},magnet(w,z){let q=w.power>0,ie=q?16732120:61695,fe=()=>new xn(h(17),h(7),10,20,Math.PI),v=Qe("mag"+q,()=>[[S(28,32,6,24),B()],[fe().translate(0,h(26),0),$(q?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(h(17),0,0),$(q?14688572:2064352,{roughness:.3})],[S(7,7,14,12,12).translate(h(-17),0,0),$(q?14688572:2064352,{roughness:.3})],[S(7.6,7.6,7,12,6).translate(h(17),0,0),R()],[S(7.6,7.6,7,12,6).translate(h(-17),0,0),R()]]),A=je(v,z);me(U(w.r,1),f(d(),ie,.35),z),me(L(w.r,1.4,1.5,64),a(ie,1.2),z);let H=[0,1,2].map(()=>me(new Fi(.93,1,56).rotateX(-Math.PI/2).translate(0,h(2),0),f(null,ie,.6),z));return(N,V)=>{A.rotation.y=V.time*.9,H.forEach((ge,Re)=>{let pe=(((q?-V.time:V.time)*.7+Re/3)%1+1)%1,we=Math.max(.02,h(N.r)*pe);ge.scale.set(we,1,we),ge.material.opacity=.8*Math.sin(pe*Math.PI)})}},mover(w,z){let q=w.len,ie=w.skin==="door"||w.lock;if(w.skin==="popup"){let v=p("ad",()=>c(256,160,A=>{A.fillStyle="#f2f6fb",A.fillRect(0,0,256,160),A.fillStyle="#2b6cff",A.fillRect(0,0,256,40),A.fillStyle="#ff2a55",A.fillRect(214,5,34,30),A.fillStyle="#fff",A.font="900 30px sans-serif",A.textAlign="center",A.fillText("\xD7",231,31),A.fillStyle="#05060a",A.font="900 60px sans-serif",A.fillText("\u5EE3\u544A\uFF01",128,122)}));je(Qe("pop"+q,()=>[[m(q,44,8,0,24,0),$(9413563)]]),z);for(let A of[1,-1]){let H=me(new Yt(h(q-4),h(40)).translate(0,h(24),h(4.6)),new ct({map:v}),z);H.rotation.y=A>0?0:Math.PI}}else if(w.hp!=null){je(Qe("fwf"+q,()=>{let N=Math.max(1,Math.round(q/95)),V=[[m(q+8,8,16,0,3,0),B()],[m(q+4,5,10,0,55,0),B()]];for(let ge=0;ge<=N;ge++)V.push([m(9,58,14,-q/2+q*ge/N,52/2+3,0),R()]);return V}),z);let A=Ee(ee);A.repeat.set(q/46,1.3),A.needsUpdate=!0;let H=me(new Yt(h(q),h(52)).translate(0,h(52/2+4),0),new ct({map:A,transparent:!0,opacity:.85,side:Ht,depthWrite:!1}),z);z.userData.fw=H}else if(ie)je(Qe("door"+q,()=>{let v=Math.max(1,Math.round(q/110)),A=[[m(q+14,9,20,0,58,0),B()],[m(q,8,22,0,2,0),B()]];for(let H=0;H<v;H++){let N=q/v,V=-q/2+N*(H+.5),ge=new Rn(h(N-5),h(50),h(12)).translate(h(V),h(30),0),Re=ge.attributes.uv;for(let pe=0;pe<Re.count;pe++)Re.setXY(pe,Re.getX(pe)*N/44,Re.getY(pe));A.push([ge,X()],[m(N*.5,13,15,V,30,0),B()])}for(let H of[-1,1])A.push([m(13,66,22,H*(q/2+3),33,0),R()]);return A}),z);else{let v=w.skin==="sweep",A=v?34:18,H=v?30:17,N=!w.speed&&w.move==="spin";if(je(Qe("mv"+q+v+N,()=>{let V=new Rn(h(q),h(H),h(A)).translate(0,h(H/2+(N?3:8)),0),ge=V.attributes.uv;for(let pe=0;pe<ge.count;pe++)ge.setXY(pe,ge.getX(pe)*q/40,ge.getY(pe));let Re=[[V,v?X(16728160):X()]];for(let pe of[-1,1])Re.push([m(13,H+5,A+5,pe*(q/2-5),H/2+(N?3:8),0),R()]);return N?Re.push([m(q+6,7,A+10,0,2,0),B()]):w.move==="spin"&&Re.push([S(v?24:17,v?30:21,H+13,20),B()],[S(v?13:9,v?17:12,7,16,H+13),de()]),Re}),z),!N){let V=[-1,1].map(ge=>me(new an(h(4.5),10,8).translate(h(ge*(q/2-5)),h(H+13),0),a(16722517,2),z));z.userData.l=V}}let fe=new De;return(v,A)=>{let H=A.seg(v,A.time),N=Af(1-(A.time-v.hitAt)/.2,0,1);z.position.x=y((H.x1+H.x2)/2),z.position.z=b((H.y1+H.y2)/2),z.rotation.y=-Math.atan2(H.y2-H.y1,H.x2-H.x1),z.position.y+=N*.12,z.userData.l&&z.userData.l.forEach(ge=>ge.material.color.set(16722517).multiplyScalar(1+2.2*(.5+.5*Math.sin(A.time*9))));let V=z.userData.fw;if(V){let ge=Af(v.hp/v.hp0,0,1),Re=v.flash>0;Re&&(v.flash-=1/60),fe.set(Re?16777215:ge>.5?4182271:16726634),V.material.color.copy(fe).multiplyScalar(Re?3:1.5+.25*Math.sin(A.time*5)),V.material.opacity=ge<.5&&Math.sin(A.time*31)>.6?.3:.85,V.material.map.offset.y=A.time*.12}}},ice(w,z){me(We(w,1.4),p("iceM"+!!w.r,()=>{let fe=_e();return new jt({map:fe,color:10476799,emissive:7325951,emissiveMap:fe,emissiveIntensity:.3,metalness:.2,roughness:.06,envMapIntensity:1.6,transparent:!0,opacity:.8})}),z).receiveShadow=!0,qe(w,a(11074559,1.3),z,1.6);let q=w.r?w.r*1.5:w.w,ie=w.r?w.r*1.5:w.l;return je(Qe(`icec${q}${ie}`,()=>{let fe=[],v=Math.round(q*ie/9e3)+3;for(let A=0;A<v;A++){let H=5+A*7%8,N=(A*.618%1-.5)*q*.96,V=((A*.377+.2)%1-.5)*ie*.96;Math.abs(N)<q*.42&&Math.abs(V)<ie*.42||fe.push([new xr(h(H)).scale(.7,1.3,.7).translate(h(N),h(H*.4),h(V)),$(13169407,{metalness:.1,roughness:.08})])}return fe.push([new xr(h(6)).translate(h(-q*.48),h(3),h(-ie*.48)),$(13169407,{metalness:.1,roughness:.08})]),fe}),z),()=>{}},wind(w,z){let q=Ae(w.dir),ie=Ee(le),fe=w.r?w.r*2:w.w,v=w.r?w.r*2:w.l,A=me(We(w,6),new ct({map:ie,transparent:!0,depthWrite:!1,opacity:.9}),z);ie.center.set(.5,.5);let H=Math.abs(Math.cos(q))>.7;ie.repeat.set(H?v/150:fe/150,H?fe/260:v/260),w.r&&ie.repeat.set(1.4,1.1);let N=A.geometry.attributes.uv;for(let pe=0;pe<N.count;pe++){let we=N.getX(pe)-.5,Pe=N.getY(pe)-.5,it=-q-Math.PI/2;N.setXY(pe,.5+we*Math.cos(it)-Pe*Math.sin(it),.5+we*Math.sin(it)+Pe*Math.cos(it))}ie.needsUpdate=!0,me(We(w,1),ht(8388576,.08),z),qe(w,a(14221302,.8),z,1);let V=Qe("fan",()=>[[S(22,26,9,20),B()],[L(20,3,10),R()]]),ge=Qe("fanb",()=>[0,1,2,3].map(pe=>[m(30,3,9).rotateX(.5).translate(h(0),h(11),0).rotateY(pe*Math.PI/4),de()])),Re=[-1,1].map(pe=>{let we=new Ve;return z.add(we),we.position.set(-Math.cos(q)*h(H?fe/2-26:0)+(H?0:pe*h(fe/2-34)),0,-Math.sin(q)*h(H?0:v/2-26)+(H?pe*h(v/2-34):0)),je(V,we),je(ge,we)});return(pe,we)=>{ie.offset.y=-we.time*1.3*pe.power,Re.forEach(Pe=>{Pe.rotation.y=we.time*14})}},portal(w,z){let q=!!w.dst,ie=q?3520767:16735432,fe=w.r;je(Qe("port"+fe+q,()=>[[L(fe+5,6,4),B()],...[0,1,2,3].map(N=>[m(15,14,11,fe+6,7,0).rotateY(N*si/4+.4),$(q?2064352:13645978)])]),z);let v=me(new Yt(h(fe*2),h(fe*2)).rotateX(-Math.PI/2).translate(0,h(5),0),new ct({map:be,color:ie,transparent:!0,depthWrite:!1}),z),A=me(new Vt(h(fe*1.05),h(fe*.9),h(70),28,1,!0).translate(0,h(38),0),f(He(),ie,.5),z),H=me(L(fe,2.4,9),a(ie,2.4),z);return(N,V)=>{let ge=V.time-N.hitAt<.3;v.rotation.y=V.time*(q?4:-4),v.material.color.set(ie).multiplyScalar(ge?4:1.5),A.material.opacity=.4+.2*Math.sin(V.time*5)+(ge?.5:0),H.position.y=h(4+4*Math.sin(V.time*3))}},rail(w,z){let q=w.x2-w.x,ie=w.y2-w.y,fe=Math.hypot(q,ie);je(Qe("rail"+Math.round(fe),()=>{let A=[],H=Math.max(2,Math.round(fe/40));for(let N of[-10,10])A.push([I([0,h(16),h(N)],[h(fe),h(16),h(N)],h(3.8)),de()]);for(let N=0;N<=H;N++){A.push([m(7,5,34,fe*N/H,10,0),B()]);for(let V of[-13,13])A.push([m(5,10,5,fe*N/H,5,V),R()])}for(let N of[0,fe])A.push([S(18,21,15,20).translate(h(N),0,0),B()]);return A}),z);for(let A of[0,fe])me(L(11,2.6,16).translate(h(A),0,0),a(_,2.4),z);let v=[0,1,2,3].map(()=>me(new an(h(5),8,6).scale(2.6,.8,.8),a(15400959,2.4),z));return z.rotation.y=-Math.atan2(ie,q),(A,H)=>v.forEach((N,V)=>N.position.set(h(fe)*((H.time*.55+V/4)%1),h(20),h(V%2?10:-10)))},ramp(w,z){let q=w.w,ie=w.l,fe=34,v=h(q/2),A=h(ie/2),H=h(fe);je(Qe(`ramp${q}${ie}`,()=>[[Tt([D([v,0,A],[v,0,-A],[v,H,-A],[v,H,-A]),D([-v,0,-A],[-v,0,A],[-v,H,-A],[-v,H,-A]),D([v,0,-A],[-v,0,-A],[-v,H,-A],[v,H,-A])]),B()],[I([-v-.1,h(7),A],[-v-.1,H+h(12),-A],h(3)),de()],[I([v+.1,h(7),A],[v+.1,H+h(12),-A],h(3)),de()],...[-1,1].flatMap(V=>[0,.5,1].map(ge=>[I([V*(v+.1),H*ge,A-2*A*ge],[V*(v+.1),H*ge+h(7+5*ge),A-2*A*ge],h(2.2)),R()]))]),z),me(D([-v,.03,A],[v,.03,A],[v,H+.03,-A],[-v,H+.03,-A]),Me&&Me.rampM||at(),z);let N=me(I([-v,H,-A],[v,H,-A],h(2.6)),a(x,2.6),z);return(V,ge)=>N.material.color.set(x).multiplyScalar(1.8+Math.sin(ge.time*6))},belt(w,z){let q=Ae(w.dir),ie=Math.abs(Math.cos(q))>.7,fe=ie?w.l:w.w,v=ie?w.w:w.l,A=G(Z.belt);A.userData.cp=1,A.repeat.set(1,v/(fe*Z.belt.height/Z.belt.width)),me(C(fe-10,v,5),g(new jt({map:A,metalness:.3,roughness:.5,emissive:16777215,emissiveMap:A,emissiveIntensity:.25})),z).receiveShadow=!0,je(Qe(`belt${fe}|${v}`,()=>[[m(9,11,v+6,-fe/2,4,0),B()],[m(9,11,v+6,fe/2,4,0),B()],[new Vt(h(7),h(7),h(fe),12).rotateZ(Math.PI/2).translate(0,h(1),h(v/2)),R()],[new Vt(h(7),h(7),h(fe),12).rotateZ(Math.PI/2).translate(0,h(1),h(-v/2)),R()]]),z);for(let H of[-1,1])me(m(2.5,2.5,v,H*fe/2,10.5,0),a(16576010,1.5),z);return z.rotation.y=-q-Math.PI/2,(H,N)=>{A.offset.y=-N.time*120*(H.power||1)/(fe*Z.belt.height/Z.belt.width)}},turn(w,z){let q=w.r;je(Qe("turnb"+q,()=>[[S(q+7,q+10,5,48),B()],[L(q+5,3,5,56),de()]]),z);let ie=new Ve;return z.add(ie),je(Qe("turn"+q,()=>[[S(q,q,8,48,1),$(3819112)],[S(15,19,9,16,8),R()],...[0,1,2,3,4,5].map(fe=>[m(q*.62,4,13,q*.6,10,0).rotateY(fe*si/6),fe%2?$(3520767,{roughness:.3}):$(16735432,{roughness:.3})])]),ie),me(L(q-3,2,9.5,56),a(_,1.8),ie),(fe,v)=>{ie.rotation.y=-v.time*(fe.speed||.5)*si}},switch(w,z){let q=w.r;je(Qe("swb"+q,()=>[[S(q+7,q+11,6,28),B()],[L(q+4,3,6),R()]]),z);let ie=je(Qe("swc"+q,()=>[[S(q-2,q,12,28),de()],[S(q*.5,q*.62,3,20,12),B()]]),z),fe=me(L(q+13,2,2,48),a(16576010,2),z);return(v,A)=>{ie.position.y=h(v.on?-4:5),fe.visible=!v.on;let H=1+.14*Math.sin(A.time*6);fe.scale.set(H,1,H)}},oneway(w,z){let q=w.w||380,ie=Ee(oe);ie.repeat.set(Math.round(q/40),1),ie.needsUpdate=!0,me(C(q,40,1.6),new ct({map:ie,blending:wn,transparent:!0,depthWrite:!1}),z);let fe=me(new Yt(h(q),h(30)).translate(0,h(15),0),new ct({map:He(),color:_,transparent:!0,opacity:.4,side:Ht,depthWrite:!1,blending:wn}),z);return me(m(q,4,5,0,2,0),a(_,2.2),z),je(Qe("ow"+q,()=>[-1,1].map(v=>[m(12,34,14,v*(q/2-6),17,0),B()])),z),(v,A)=>{ie.offset.y=-A.time*1.2}},chip(w,z){let q=new Ve;z.add(q);let ie=me(new xr(h(17)).scale(1,1.25,.6),w.had?$(4879492,{transparent:!0,opacity:.5}):g(new jt({color:55551,emissive:51455,emissiveIntensity:.7,metalness:.4,roughness:.12})),q);Y(l(ie.geometry),o,q).userData.own=1;let fe=me(L(24,1.8,0),a(w.had?3828346:_,w.had?.8:2.2),q);return me(U(30,1),f(d(),_,w.had?.15:.6),z),w.had||me(new Vt(h(9),h(14),h(110),16,1,!0).translate(0,h(56),0),f(He(),_,.35),z),(v,A)=>{q.position.y=h(30+Math.sin(A.time*4+(v.idx||0))*5),q.rotation.y=A.time*2,fe.rotation.x=Math.sin(A.time*2)*.5}},pit(w,z){return me(U(w.r,1.2),new ct({color:131848}),z),me(L(w.r,4,1.5),a(16722517,1.8),z),je(Qe("pit"+w.r,()=>[[L(w.r+8,5,2),X()]]),z),()=>{}},tube(w,z){let ie=Array.from({length:41},(Ut,Wt)=>{let Lt=Me.tubePt(w,Wt/40);return new W(h(Lt.x-w.x),h(Lt.z),h(Lt.y-w.y))}),fe=new W(0,h(4),0),v=new W(h(w.ex-w.x),h(4),h(w.ey-w.y)),A=new Ui([fe,...ie,v]),H=h(26);me(new Vn(A,90,H,16),p("tubeGl",()=>new jt({color:10476799,transparent:!0,opacity:.2,roughness:.04,metalness:.2,envMapIntensity:2.6,depthWrite:!1,side:Ht})),z);let N=[],V=new W,ge=new W,Re=new W(0,0,1),pe=Math.max(6,Math.round(A.getLength()/2.6));for(let Ut=0;Ut<=pe;Ut++)A.getPointAt(Ut/pe,V),A.getTangentAt(Ut/pe,ge),N.push(E(new xn(H*1.05,h(3.4),6,24).applyQuaternion(new Hn().setFromUnitVectors(Re,ge)).translate(V.x,V.y,V.z)));let we=Tt(N),Pe=me(we,R(),z);Pe.castShadow=!0,me(l(we),o,z);let it=[0,1,2,3].map(()=>me(new xn(H*.8,h(3),6,24),a(x,2.6),z)),yt=Qe("tbm"+w.r,()=>[[S(w.r+10,w.r+15,7,32),B()],[L(w.r+6,5,8),$(16732120,{roughness:.3})]]);je(yt,z);let Ke=new Ve;Ke.position.set(v.x,0,v.z),z.add(Ke),je(yt,Ke);let bt=me(new Yt(h(w.r*2),h(w.r*2)).rotateX(-Math.PI/2).translate(0,h(9),0),new ct({map:be,color:x,transparent:!0,depthWrite:!1}),z);return(Ut,Wt)=>{let Lt=Wt.tubeOpen(Ut);bt.rotation.y=Wt.time*4,bt.material.color.set(Lt?x:3752014).multiplyScalar(Lt?1.6:1),it.forEach((vn,te)=>{let ve=(Wt.time*.5+te/4)%1;A.getPointAt(ve,vn.position),A.getTangentAt(ve,ge),vn.quaternion.setFromUnitVectors(Re,ge),vn.visible=Lt})}}},at=()=>p("rampM",()=>{let w=G(Z.top);return g(new jt({map:w,emissive:16777215,emissiveMap:w,emissiveIntensity:.12,metalness:.3,roughness:.4,side:Ht}))});function ne(w,z){t.remove(z.G),z.G.traverse(q=>{if(q.userData.own){q.geometry.dispose();let ie=q.material.map;ie&&ie.userData.cp&&ie.dispose()}}),k.delete(w)}function Te(w){se++;let z=b(w.camy),q=w.tr;q.time=w.time;for(let ie of q.props){if(ie.dead||!Xe[ie.type]||ie.type==="tube"&&!Me)continue;let fe=ie.type==="rail"?Math.max(ie.y,ie.y2):ie.type==="tube"?Math.max(ie.y,ie.ey):ie.y,v=ie.type==="rail"?Math.min(ie.y,ie.y2):ie.type==="tube"?Math.min(ie.y,ie.ey):ie.y,A=k.get(ie);if(!(b(fe)>z-78&&b(v)<z+26)){A&&(A.G.visible=!1,A.s=se);continue}if(!A){if(ie.type==="belt"&&!Z.belt||ie.type==="ramp"&&!Z.top)continue;let N=new Ve;t.add(N),A={G:N,up:Xe[ie.type](ie,N)},k.set(ie,A)}A.s=se,A.G.visible=!0,A.G.position.set(y(ie.x),ie.deck?h(q.lv(ie.deck.i)*jo):F(ie.x,ie.y),b(ie.y)),A.up(ie,q)}for(let[ie,fe]of k)fe.s!==se&&ne(ie,fe)}let Le=c0({paint:s,neon:a,inkMat:o,inkOf:l,cvTex:c,once:p,cel:g}),Oe=new Map,Ye=h0({paint:s,neon:a,once:p,kit:Le.kit}),Ze=0;function gt(w,z,q,ie,fe){Ze++;for(let v of w){let A=Oe.get(v.id);if(!A){let V=new Ve;A={G:V,sk:v.sk,M:Le.take(v.sk)},V.add(A.M.root),Y(U(34,1.5),p("mobSh",()=>new ct({map:d(),color:0,transparent:!0,opacity:.6,depthWrite:!1})),V),Y(L(40,2,2,40),p("mobRg",()=>a(16722517,1.6)),V),t.add(V),Oe.set(v.id,A)}A.n=Ze,A.G.position.set(y(v.x),h(v.z)+P(v.x,v.y),b(v.y)),A.G.scale.setScalar((v.k||1)*.76);let H=Math.hypot(v.vx,v.vy),N=v.sk===2;Le.step(A.M,z,q,{v:H,flash:v.flash,dir:N&&H>40?Math.atan2(v.vx,v.vy):Math.atan2(fe-v.x,ie-v.y)})}for(let[v,A]of Oe)A.n!==Ze&&(t.remove(A.G),A.G.remove(A.M.root),A.G.traverse(H=>{H.geometry&&H.geometry.dispose()}),Le.give(A.sk,A.M),Oe.delete(v))}let Ne=[];function wt(w,z,q){w.forEach((ie,fe)=>{let v=Ne[fe];if(!v){let N=new Ve;v=Ne[fe]={G:N,c:Y(new Yt(1,1).translate(0,.5,0),new ct({transparent:!0,alphaTest:.35,side:Ht}),N),b:Array.from({length:6},(V,ge)=>Y(new Yt(1,1).translate(0,.5,0),new ct({transparent:!1,alphaTest:.35,side:Ht,color:ge>4?329226:4016760}),N)),s:Y(U(34,1.5),new ct({map:d(),color:0,transparent:!0,opacity:.6,depthWrite:!1}),N),r:Y(L(31,2,2,40),a(16722517,1.6),N)},t.add(N)}v.G.visible=!0;let A=p("mobT"+ie.img.src,()=>{let N=new An(ie.img);return N.colorSpace=mn,N.needsUpdate=!0,N});v.c.material.map!==A&&(v.c.material.map=A,v.c.material.needsUpdate=!0);let H=h(80)*(ie.k||1);v.c.scale.set(H*ie.face,H*ie.img.height/ie.img.width,1),v.c.position.y=h(4+Math.sin(q*7+ie.x*.05)*3),v.G.position.set(y(ie.x),h(ie.z)+P(ie.x,ie.y),b(ie.y)),v.G.rotation.y=z,v.c.rotation.x=-.5,v.c.material.color.setScalar(ie.flash?2.6:1.35),v.c.rotation.y=Math.sin(q*1.7+fe*2)*.32,v.b.forEach((N,V)=>{N.material.map!==A&&(N.material.map=A,N.material.onBeforeCompile=Re=>{Re.fragmentShader=Re.fragmentShader.replace("#include <map_fragment>","diffuseColor.a = texture2D(map, vMapUv).a;")},N.material.needsUpdate=!0),N.scale.copy(v.c.scale),N.rotation.copy(v.c.rotation),N.position.copy(v.c.position);let ge=-(V+1)*h(2.1);N.translateZ(ge)})});for(let ie=w.length;ie<Ne.length;ie++)Ne[ie].G.visible=!1}let lt=()=>p("rock",()=>new mr(h(16),0)),Je=[],At=(w,z)=>Je[w]||(Je[w]=z()),pn=[],jn=[],li=null;function Da(w,z){let q=w?w.shots:[];for(let A=0;A<Math.max(q.length,Je.length);A++){let H=At(A,()=>{let N=new Ve;return Y(lt(),$(9081244,{metalness:.1,roughness:.8}),N,1),Y(p("rockI",()=>l(lt())),o,N),t.add(N),N});H.visible=A<q.length,H.visible&&(H.position.set(y(q[A].x),h(22),b(q[A].y)),H.rotation.set(z*9,z*7,0))}let ie=w?w.rings:[];for(let A=0;A<Math.max(ie.length,pn.length);A++){let H=pn[A]||(pn[A]=Y(new Vt(1,1,h(26),64,1,!0).translate(0,h(13),0),f(He(),x,.95),t));if(H.visible=A<ie.length,H.visible){H.position.set(y(ie[A].x),0,b(ie[A].y));let N=Math.max(.01,h(ie[A].r));H.scale.set(N,1,N),H.material.color.copy(u(ie[A].col||"#ff4fd8")).multiplyScalar(2)}}let fe=w?w.bolts.filter(A=>A.t<=0):[];for(let A=0;A<Math.max(fe.length,jn.length);A++){let H=jn[A]||(jn[A]=(()=>{let N=new Ve;for(let V=0;V<3;V++){let ge=[0,0,0],Re=[];for(let pe=1;pe<10;pe++){let we=[(Math.random()-.5)*1.5,pe*2,(Math.random()-.5)*1.5];Re.push(E(I(ge,we,.13-V*.03))),ge=we}Y(Tt(Re),a(V?8380415:16777215,4),N)}return t.add(N),N})());H.visible=A<fe.length&&fe[A].fx>0,H.visible&&(H.position.set(y(fe[A].x),0,b(fe[A].y)),H.rotation.y=Math.floor(z*30)*1.7,H.children.forEach((N,V)=>{N.visible=(Math.floor(z*30)+V)%2===0}))}let v=w&&w.shield;if(v&&!li){li=new Ve;let A=new Vt(1,1,h(46),28,1,!0,Math.PI/2-1.13,2.26).translate(0,h(27),0);Y(A,new ct({map:ee,color:16576010,transparent:!0,opacity:.85,side:Ht,depthWrite:!1}),li),t.add(li)}if(li&&(li.visible=!!v,v)){let A=h(v.r);li.position.set(y(v.x),0,b(v.y)),li.scale.set(A,1,A),li.rotation.y=-v.a;let H=li.children[0].material;H.opacity=v.off?.2:.85,H.color.set(v.hit?16777215:16576010).multiplyScalar(v.hit?3:1.5)}}let Hh=()=>p("zoneT",()=>c(256,256,w=>{let z=w.createRadialGradient(128,128,20,128,128,127);z.addColorStop(0,"rgba(255,255,255,.10)"),z.addColorStop(.7,"rgba(255,255,255,.22)"),z.addColorStop(1,"rgba(255,255,255,.6)"),w.fillStyle=z,w.beginPath(),w.arc(128,128,127,0,si),w.fill(),w.globalCompositeOperation="destination-out";for(let q=0;q<256;q+=14)for(let ie=(q/14&1)*7;ie<256;ie+=14)w.beginPath(),w.arc(ie,q,2.6,0,si),w.fill()})),Na=()=>p("ringG",()=>new Fi(.962,1,72).rotateX(-Math.PI/2)),Ua=()=>p("dashG",()=>Tt(Array.from({length:16},(w,z)=>new Fi(.95,1,4,1,z*si/16,si/16*.62).rotateX(-Math.PI/2)))),ei=w=>new ct({transparent:!0,depthWrite:!1,side:Ht,...w}),Lr={zone(){let w=new Ve,z=new Vt(1,1,1,64,1,!0).translate(0,.5,0);return w.userData={f:Y(new ys(1,56).rotateX(-Math.PI/2).translate(0,.07,0),ei({map:Hh()}),w),d:Y(Ua(),ei({}),w),p:Y(Na(),ei({}),w),c:Y(z,f(He(),16777215,.5),w)},w.userData.d.position.y=.12,w.userData.p.position.y=.14,w},box(){let w=new Ve;return w.userData={f:Y(new Yt(2,2).rotateX(-Math.PI/2).translate(0,.08,0),ei({map:ee}),w),c:Y(new Vt(Math.SQRT2,Math.SQRT2,1,4,1,!0).rotateY(Math.PI/4).translate(0,.5,0),f(He(),16777215,.8),w),n:Y(Tt([[2,0,1],[2,0,-1]].flatMap(([z,,q])=>[new Rn(z,.06,.05).translate(0,.09,q),new Rn(.05,.06,z).translate(q,.09,0)])),a(16777215,2),w)},w},dome(){let w=new Ve,z=Ee(ee);return z.repeat.set(9,4),z.needsUpdate=!0,w.userData={s:Y(new an(1,36,14,0,si,0,Math.PI/2),ei({map:z,blending:wn}),w),r:Y(Na(),ei({}),w),t:z},w.userData.r.position.y=.14,w},beam(){let w=new Ve,z=new Vt(1,1,1,8).rotateZ(Math.PI/2).translate(.5,0,0);return w.userData={a:Y(z,a(16777215,3),w),b:Y(z,f(null,16777215,.28),w)},w},cloud(){let w=new Ve;for(let z=0;z<12;z++){let q=new lo(new oa({map:d(),transparent:!0,depthWrite:!1}));w.add(q)}return w.userData={},w},arm(){let w=new Ve,z=p("armG",()=>new an(1,12,9)),q=p("armI",()=>l(z));for(let ie=0;ie<16;ie++){let fe=new Ve;Y(z,$(12079103,{roughness:.25}),fe,1),Y(q,o,fe),w.add(fe)}return w},cross(){let w=new Ve;return w.userData={m:Y(Tt([Ua().clone(),...[0,1,2,3].map(z=>new Yt(.44,.07).rotateX(-Math.PI/2).translate(1,0,0).rotateY(z*si/4))]),ei({color:16722517}),w)},w}},Fa={};function ul(w,z,q){for(let ie in Lr){let fe=Fa[ie]||(Fa[ie]=[]),v=w.filter(A=>A.k===ie);for(let A=0;A<Math.max(v.length,fe.length);A++){let H=fe[A],N=v[A];if(!N){H.visible=!1;continue}H||(H=fe[A]=Lr[ie](),t.add(H)),H.visible=!0;let V=H.userData,ge=u(N.col||"#fff"),Re=N.a==null?1:N.a;if(H.position.set(y(N.x),h(N.z||0)+P(N.x,N.y),b(N.y)),ie==="zone"){let pe=Math.max(.01,h(N.r));for(let we of[V.f,V.d,V.p,V.c])we.material.color.copy(ge);if(V.f.scale.set(pe,1,pe),V.d.scale.set(pe,1,pe),V.d.rotation.y=-z*.7,V.c.scale.set(pe,h(N.h||40),pe),V.f.material.opacity=(N.fill==null?.5:N.fill)*Re*.55,V.f.visible=N.fill!==0,V.c.material.opacity=(N.r<14?.5:.14+.2*(N.pr||0))*Re,V.d.material.color.multiplyScalar(1.7),V.p.visible=N.pr!=null,V.p.visible){let we=Math.max(.01,pe*(N.inn?1-N.pr:N.pr));V.p.scale.set(we,1,we),V.p.material.color.multiplyScalar(2.2)}}else if(ie==="box"){let pe=h(N.r);H.scale.set(pe,1,pe),V.c.scale.y=h(N.on?60:16),V.f.material.color.copy(ge),V.c.material.color.copy(ge),V.n.material.color.copy(ge).multiplyScalar(N.on?2.4:1),V.f.material.opacity=N.on?.5:.18,V.c.material.opacity=N.on?.6+.3*Math.sin(z*18):.3}else if(ie==="dome"){let pe=h(N.r);V.s.scale.set(pe,pe*.92,pe),V.r.scale.set(pe,1,pe),V.s.material.color.copy(ge),V.s.material.opacity=Re*(.32+.12*Math.sin(z*10)),V.r.material.color.copy(ge).multiplyScalar(2),V.t.offset.x=z*.06}else if(ie==="beam"){let pe=h(N.x2-N.x),we=h(N.y2-N.y),Pe=Math.max(.01,Math.hypot(pe,we)),it=h(N.w||3);H.position.y=h((N.z||0)+(N.h||24)),H.rotation.y=-Math.atan2(we,pe),V.a.scale.set(Pe,it,it),V.b.scale.set(Pe,it*3.2,it*3.2),V.a.material.color.copy(ge).multiplyScalar(2.6),V.b.material.color.copy(ge),V.a.visible=!N.dash||Math.sin(z*30)>-.3}else if(ie==="cloud"){let pe=h(N.r);H.children.forEach((we,Pe)=>{let it=Pe*2.4+z*(.25+Pe%3*.1),yt=pe*(Pe%4?.72:.3),Ke=.5+Pe%3*.5+.2*Math.sin(z*2+Pe);we.position.set(Math.cos(it)*yt,Ke,Math.sin(it)*yt),we.scale.setScalar(pe*1.15),we.material.color.set(Pe%2?16751334:13127640),we.material.opacity=.42*Re})}else if(ie==="arm"){let pe=h(N.x2-N.x),we=h(N.y2-N.y),Pe=Math.hypot(pe,we)||1;H.children.forEach((it,yt)=>{let Ke=yt/15,bt=Math.sin(z*12-Ke*7)*.5*Math.sin(Ke*Math.PI);it.position.set(pe*Ke-we/Pe*bt,.8+Math.sin(Ke*Math.PI)*1.7,we*Ke+pe/Pe*bt),it.scale.setScalar(.42-Ke*.17)})}else{let pe=h(N.r);H.position.y+=.35,H.rotation.y=-z,H.scale.set(pe,1,pe),V.m.material.color.copy(ge).multiplyScalar(2)}}}}let Dr=l0({scene:t,u:h,X:y,Z:b,dipAt:P,cel:g,inkOf:l,inkMat:o,once:p}),fl=new Nt,Ba=new W,Ls=new W,zh=new Hn,dl=new De;return{mobs:Le,dress:Ye,set(w){w?tn(w):Rt();for(let[z,q]of k)ne(z,q)},frame(w){let z=w.tr,q=!!(j&&z&&z.road);j&&(j.visible=q),Te({...w,tr:z||{props:[]}});{let ie=z?z.mobs:[];gt(ie.filter(fe=>Le.has(fe.sk)),w.time,w.dt||.016,z?z.py:0,z?z.px:0),wt(ie.filter(fe=>!Le.has(fe.sk)),w.yaw||0,w.time)}if(Da(z&&z.boss,w.time),ul(z&&z.fx||[],w.time),Dr.draw(z&&z.show||[],z&&z.wx,y(w.camx),b(w.camy)-3,w.dt||.016),!!q){Q.offset.x=-w.time*3.4;for(let ie of J)ie(w.time,z);if(re){let ie=re.userData.y;Me.cells.forEach((fe,v)=>{ie[v]=fe.st===2?ie[v]-.5*Math.min(1,w.dt*60):0;let A=fe.st===1?Math.sin(w.time*70+v)*.05:0;Ba.set(y(fe.x)+A,h(-7)+Math.max(-26,ie[v]),b(fe.y)),Ls.set(h(fe.sw-4),h(14),h(fe.sl-4)),re.setMatrixAt(v,fl.compose(Ba,zh,Ls)),re.setColorAt(v,dl.set(fe.st===1?14696540:5924756))}),re.instanceMatrix.needsUpdate=!0,re.instanceColor&&(re.instanceColor.needsUpdate=!0)}he&&(he.visible=!!z.chase,z.chase&&(he.position.z=b(z.chase.y),p("virus").uniforms.t.value=w.time))}}}}var Cs=Math.PI*2,nr=(n,e,t)=>Math.max(e,Math.min(t,n)),y0=(n,e)=>n+Math.random()*(e-n),al=(n,e,t)=>n+(e-n)*t,nn=22.8,dt=10,wr=6.2,Bh=.82,py=329226,On=3520767,Qn=16735432,my=.68,Ar=-8,as=wr-1.25,os=n=>n<as?-Bh+.1*(n/as)**2:n<wr?al(-Bh+.1,0,Hi.smoothstep(n,as,wr)*.55+(n-as)/(wr-as)*.45):0,qt,dn,Wn,oi,Rf,er,gi=0,Aa=0,ls=270,cs=470,Is=1,Ia=!1,tr,Kn,tl,ir,Xn,nl,il,Ra,f0;var Pf,Lf,Rr,ol,Tn,Fh,Ti,Cr,gy,rs,M0=[],Qs=[On,Qn],Oh=[],S0={value:2},xy={value:.054};function Ps(n){return n.onBeforeCompile=e=>{e.uniforms.toon=S0,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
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
  #include <opaque_fragment>`)},n}function d0(n,e,t,i,s,r=0){let a=n.onBeforeCompile,o=Object.prototype.hasOwnProperty.call(n,"onBeforeCompile"),l=c=>c.toFixed(4);return n.customProgramCacheKey=()=>["gf",e,t,i,s,o,r].join(),n.onBeforeCompile=c=>{o&&a(c),c.uniforms.gT=Tn.t,c.uniforms.gK=Tn.k,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 gW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gW = (modelMatrix * vec4(transformed, 1.)).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 gW; uniform float gT, gK;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  { float mx = max(max(diffuseColor.r, diffuseColor.g), diffuseColor.b), mn = min(min(diffuseColor.r, diffuseColor.g), diffuseColor.b), sat = smoothstep(.12, .4, mx - mn) * ${l(i)}; vec3 dk = mix(vec3(.34,.27,.80), vec3(1.), sat); diffuseColor.rgb *= dk; totalEmissiveRadiance *= dk;
    vec2 p = gW.xz / ${l(e)}, f = fwidth(p) * 1.1, d = abs(fract(p - .5) - .5), w = vec2(.016), l = smoothstep(w + f, w, d) * min(vec2(1.), (w * 2. + f) / max(f * 2., vec2(1e-4))); float run = pow(1. - fract(gW.z / 26. + gT * .5), 10.), g = max(l.x, l.y);
    vec3 c = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), smoothstep(-${l(t)}, ${l(t)}, gW.x)); totalEmissiveRadiance += c * (g * (.36 + .9 * run) + (exp(-d.x * 11.) + exp(-d.y * 11.)) * .055) * ${l(s)} * gK * (1. - sat * .8); ${r?`{ float q = length(gW.xz), sl = smoothstep(${l(as-.15)}, ${l(as+.1)}, q) * (1. - smoothstep(${l(wr-.12)}, ${l(wr)}, q)), fr = .5 - .5 * gW.z / max(q, .01), sh = mix(1., mix(.30, .62, fr), sl) * mix(.80, 1., smoothstep(${l(as-2.2)}, ${l(as+.4)}, q)); diffuseColor.rgb *= sh; totalEmissiveRadiance *= sh; // the slope falls into shade, darkest on the near side; ribs of light run down it
    float an = atan(gW.z, gW.x) * 5.7296, rb = abs(fract(an) - .5), rw = fwidth(an) * .9; if (rw < .4) totalEmissiveRadiance += c * sl * smoothstep(.045 + rw, .045, rb) * .55; }`:""} }`)},n}var p0={},Bn=(n,e)=>p0[n]||(p0[n]=e()),zn=(n,e={})=>Bn("p"+n+JSON.stringify(e),()=>Ps(new jt(Object.assign({color:n,metalness:.45,roughness:.34},e)))),Df=(n=12175060,e=.2)=>zn(n,{metalness:.95,roughness:e}),wi=(n,e=2.4)=>new ct({color:new De(n).multiplyScalar(e)}),Ir=Bn("ink",()=>{let n=new ct({color:py,side:Pn});return n.onBeforeCompile=e=>{e.uniforms.iw=xy,e.vertexShader=`uniform float iw;
`+e.vertexShader.replace("#include <begin_vertex>","vec3 transformed = position + normal * iw;")},n}),Pa=n=>{let e=n.clone();for(let t of Object.keys(e.attributes))t!=="position"&&e.deleteAttribute(t);return e=Ah(e,.001),e.computeVertexNormals(),e};function cn(n,e,t,i=!0){let s=new ze(n,e);return s.castShadow=i,s.receiveShadow=!0,t.add(s),s.add(new ze(Pa(n),Ir)),s}var Tr=(n,e=48)=>new gr(n.map(t=>new Se(t[0],t[1])),e);function hs(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"),n,e);let s=new _s(i);return s.colorSpace=mn,s}var La=()=>Bn("gt",()=>hs(128,128,n=>{let e=n.createRadialGradient(64,64,4,64,64,64);e.addColorStop(0,"rgba(255,255,255,.9)"),e.addColorStop(.35,"rgba(255,255,255,.35)"),e.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=e,n.fillRect(0,0,128,128)})),_y=()=>Bn("bt",()=>hs(256,256,n=>{n.translate(128,128);for(let e=0;e<26;e++){n.strokeStyle=`rgba(255,255,255,${.15+Math.random()*.6})`,n.lineWidth=1+Math.random()*3;let t=74+Math.random()*52,i=Math.random()*Cs;n.beginPath(),n.arc(0,0,t,i,i+.5+Math.random()*1.5),n.stroke()}})),ki=(n,e,t=1)=>new ct({map:n,color:e,transparent:!0,opacity:t,depthWrite:!1,side:Ht,blending:wn}),Cf={},Pr=n=>{if(Cf[n])return Cf[n];let e=new De(16777215);try{let t=/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(n);t?e.setRGB(t[1]/255,t[2]/255,t[3]/255,mn):e.set(n)}catch{}return Cf[n]=e},m0={};function sl(n,e){return m0[n+e]||(m0[n+e]=(()=>{let t=n==="crown"?vf("crown",e,1.24,1.36,.2,.2):vf("ring",e,1.66,1.12,.2,0);return t.capM=Ps(new jt({map:t.map,metalness:.3,roughness:.36,envMapIntensity:.9,emissive:16777215,emissiveMap:t.map,emissiveIntensity:.1})),t.sideM=Ps(new jt({vertexColors:!0,metalness:.55,roughness:.3})),t.neonM=new ct({vertexColors:!0,color:new De(1.2,1.2,1.2)}),t})())}var g0=(n,e,t)=>Bn("boss"+n+t,()=>{let i=e.clone();return i.onBeforeCompile=e.onBeforeCompile,i.color=new De(1,.36,.4),i.emissive=new De(9043992),i.emissiveMap=null,i.emissiveIntensity=.55,i});function x0(n,e,t){for(let[i,s,r]of[[n.cap,t?g0(t,n.capM,0):n.capM,!0],[n.side,t?g0(t,n.sideM,1):n.sideM,!0],[n.neon,n.neonM,!1]])if(i){let a=new ze(i,s);a.castShadow=r,a.receiveShadow=r,e.add(a)}e.add(new ze(n.ink,Ir))}var Nf=(n,e,t,i)=>{let s=n.attributes.position;for(let r=0;r<s.count;r++){let a=s.getX(r),o=s.getY(r),l=s.getZ(r),c=Math.hypot(a,l),f=Math.atan2(l,a),d=Math.cos(f*e+i*(o-.5)),u=1+t*(d>0?d:d*.55)*Math.min(1,Math.max(0,(c-.44)*3));s.setX(r,a*u),s.setZ(r,l*u)}return n.computeVertexNormals(),n},vy=()=>Bn("base",()=>({tip:Tr([[0,0],[.09,.03],[.16,.16],[.2,.42],[.42,.5],[.42,.6],[0,.6]],20),hull:Nf(Tr([[.42,.5],[.56,.51],[.74,.56],[.92,.64],[1.06,.74],[1.13,.84],[1.1,.92],[.98,.97],[.4,.98]],84),7,.13,5),core:new xn(1.1,.07,8,28).rotateX(Math.PI/2).translate(0,.93,0),neck:Nf(Tr([[.3,.96],[1.04,.96],[1.07,1.04],[1.02,1.16],[.96,1.26],[.94,1.34],[.86,1.38],[.3,1.39]],84),9,.07,4),collar:Tr([[.43,1.5],[.61,1.5],[.61,1.88],[.55,1.96],[.45,1.94],[.43,1.84]],40),pic:new ys(.44,40).rotateX(-Math.PI/2),glass:new an(.47,28,10,0,Cs,0,Math.PI/2).scale(1,.42,1),pool:new Yt(6.8,6.8).rotateX(-Math.PI/2),blur:new Fi(1.4,2.3,64,1).rotateX(-Math.PI/2),shield:new an(2.55,32,20)})),ss={},Dh=0;function ll(n,e=dn){let t=vy(),i=new Ve,s=new Ve,r=new Ve,a=new Ve,o=new Ve,l=new Ve,c=new Ve;i.add(s),s.add(r,c),r.add(l,o,a);let f=n.side?16722517:61695;cn(t.tip,Df(14674160,.14),l),cn(t.hull,zn(2304568,{metalness:.8,roughness:.3}),l),l.add(new ze(t.core,wi(n.glow,2.4))),cn(t.neck,Df(5858679,.28),l),cn(t.collar,zn(new De(n.color).getHex(),{metalness:.75,roughness:.2}),a),x0(sl("ring",n.w),o);{let C=Bn("bl"+n.w,()=>{let D=Tf(n.w);return D.ink=Pa(D.body),D.edgeM=new ct({color:new De(D.col).multiplyScalar(1.5),side:Ht}),D}),U=new ze(C.body,Bn("bladeM",()=>Ps(new jt({vertexColors:!0,metalness:.45,roughness:.28}))));U.castShadow=U.receiveShadow=!0,o.add(U,new ze(C.ink,Ir),new ze(C.edge,C.edgeM))}x0(sl("crown",n.c),a,n.boss&&n.c);let d=new An(n.img);d.colorSpace=mn,d.needsUpdate=!0,d.anisotropy=4;let[u,p,g]=n.face;d.repeat.set(2*g/256,2*g/256),d.offset.set((u-g)/256,1-(p+g)/256);let _=new ze(t.pic,new ct({map:d,toneMapped:!1}));_.position.y=1.9,c.add(_);let x=new ze(t.glass,Bn("glass",()=>new jt({color:16777215,transparent:!0,opacity:.16,roughness:.02,metalness:.2,envMapIntensity:2.4,depthWrite:!1})));x.position.y=1.92,c.add(x);let h=Bn("plainb"+n.kin+n.color+!!n.boss,()=>{let C=Tf("_"+(n.kin||"iron"),1.2,1.42,2.62,n.boss?"#8a1430":n.color);return C.ink=Pa(C.body),C.edgeM=new ct({color:new De(C.col).multiplyScalar(1.5),side:Ht}),C}),M=new Ve;M.visible=!1,M.add(new ze(h.body,Bn("bladeM")),new ze(h.ink,Ir),new ze(h.edge,h.edgeM)),cn(Bn("plainh",()=>Nf(Tr([[.3,1.08],[1.26,1.08],[1.38,1.13],[1.42,1.2],[1.36,1.29],[1.2,1.36],[.3,1.38]],96),8,.05,6)),zn(3819112,{metalness:.6,roughness:.3}),M),r.add(M),Cr&&n.fac&&Cr.dress.dressTop(n,{cg:a,pg:c,pic:_});let T=new ze(t.pool,ki(La(),f,.42)),y=new ze(t.blur,ki(_y(),f,.3));i.add(T),y.position.y=1.32,s.add(y);let b=new ze(t.shield,new Qt({transparent:!0,depthWrite:!1,side:Ht,blending:wn,uniforms:{t:{value:0}},vertexShader:"varying vec3 n, v, p; void main(){ vec4 q = modelViewMatrix * vec4(position,1.); n = normalMatrix * normal; v = -q.xyz; p = position; gl_Position = projectionMatrix * q; }",fragmentShader:"uniform float t; varying vec3 n, v, p; void main(){ float f = pow(1. - abs(dot(normalize(n), normalize(v))), 2.); float h = step(.92, fract(p.y * 2.2 - t * 1.4)); gl_FragColor = vec4(vec3(.35,.72,1.) * (f * 1.1 + h * .18 + .03), 1.); }"}));b.position.y=1,b.visible=!1,i.add(b);let E=16,m=new _t;m.setAttribute("position",new Kt(new Float32Array(E*6),3)),m.setAttribute("color",new Kt(new Float32Array(E*6),3));let S=[];for(let C=0;C<E-1;C++)S.push(C*2,C*2+1,C*2+2,C*2+1,C*2+3,C*2+2);m.setIndex(S);let L=new ze(m,Bn("tr",()=>new ct({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ht,blending:wn})));return L.frustumCulled=!1,e.add(L),e.add(i),{root:i,tilt:s,spin:r,cg:a,rg:o,bg:l,pg:c,plain:M,pic:_,pool:T,blur:y,shield:b,trail:L,lx:0,lz:0,img:n.img,f:d}}function yy(n){let e=ss[n];dn.remove(e.root,e.trail),e.f.dispose(),e.trail.geometry.dispose(),delete ss[n]}function My(n){Dh++;let e=n.time;for(let t of n.tops){let i=ss[t.key];if(i||(i=ss[t.key]=ll(t)),i.stamp=Dh,i.img!==t.img&&t.img.complete&&(i.img=i.f.image=t.img,i.f.needsUpdate=!0),i.root.visible=!t.hide,i.trail.visible=!t.hide,t.hide)continue;let s=(t.x-ls)/nn,r=(t.y-cs)/nn,a=Math.hypot(s,r),o=a>dt?0:os(a),l=o+t.h,c=t.vx/nn,f=t.vy/nn;i.root.position.set(s,l,r);let d=nr(t.spin,0,1),u=t.stop?0:.02+(1-d)*.2+t.wob,p=e*(9-4*d)+t.side*2,g=1-Math.exp(-9*n.dt);i.lx=al(i.lx,nr(f*.018,-.3,.3)+Math.sin(p)*u,g),i.lz=al(i.lz,nr(-c*.018,-.3,.3)+Math.cos(p)*u,g),i.pic.rotation.y=n.yaw||0,i.tilt.rotation.set(i.lx+t.tumble*.8,0,i.lz+t.tumble),i.spin.rotation.y=-t.ang,i.blur.rotation.y=t.ang*.31,i.blur.material.opacity=.42*d;let _=t.h-(t.fz||0);i.pool.position.y=.06-_,i.pool.material.opacity=.42*nr(1-_/5,0,1),i.pool.visible=a<dt+1||!!t.road,i.root.scale.setScalar((t.s||1)*my);{let b=t.burst||0,E=(m,S,L,C,U,D)=>{if(!b){m.userData.b&&(m.position.set(0,0,0),m.rotation.set(0,0,0),m.userData.b=0);return}m.userData.b=1,m.position.set(S*b,Math.max(-1.1,L*b-7*b*b),C*b),m.rotation.set(U*b,0,D*b)};E(i.cg,2.6,8.5,.8,5,7),E(i.pg,.4,9.5,-.6,.6,.4),E(i.rg,-3.2,5.5,1.6,4,-6),E(i.bg,.8,3,-2.4,-7,3),b?(i.blur.visible=i.pool.visible=!1,i.trail.visible=!1):i.blur.visible=!0}i.shield.visible=!!t.shield&&!t.burst,i.shield.material.uniforms.t.value=e;let x=i.trail.geometry.attributes.position,h=i.trail.geometry.attributes.color,M=t.trail,T=M.length,y=Pr(t.trailCol);if(i.trail.visible=T>2,t.burst&&(i.trail.visible=!1),T>2){for(let b=0;b<16;b++){let E=Math.min(b,T-1),m=M[Math.max(0,E-1)],S=M[Math.min(T-1,E+1)],L=Math.hypot(S.x-m.x,S.y-m.y)||1,C=E/T,U=(3+17*C*C)/nn,D=-(S.y-m.y)/L*U,I=(S.x-m.x)/L*U,O=(M[E].x-ls)/nn,G=(M[E].y-cs)/nn,P=os(Math.min(dt,Math.hypot(O,G)))+.12+(t.fz||0);x.setXYZ(b*2,O+D,P,G+I),x.setXYZ(b*2+1,O-D,P,G-I);let F=.75*C;h.setXYZ(b*2,y.r*F,y.g*F,y.b*F),h.setXYZ(b*2+1,y.r*F,y.g*F,y.b*F)}x.needsUpdate=h.needsUpdate=!0}}for(let t in ss)ss[t].stamp!==Dh&&(ss[t].root.visible=ss[t].trail.visible=!1,Dh-ss[t].stamp>1200&&yy(t))}var _0=n=>{for(;n.children.length;)n.children.pop().traverse(t=>{t.geometry&&t.geometry.dispose()})},Nh=(n,e,t,i,s,r,a=.05)=>{let o=new gn,l=Math.max(2,Math.ceil((i-t)/.09));for(let c=0;c<=l;c++){let f=t+(i-t)*c/l;o[c?"lineTo":"moveTo"](Math.cos(f)*e,Math.sin(f)*e)}for(let c=l;c>=0;c--){let f=t+(i-t)*c/l;o.lineTo(Math.cos(f)*n,Math.sin(f)*n)}return new En(o,{depth:s,bevelEnabled:a>0,bevelSize:a,bevelThickness:a,bevelSegments:1}).rotateX(Math.PI/2).translate(0,r+s,0)};function Sy(n,e,t,i,s){let r=[],a=Math.max(4,Math.ceil((i-t)/.06));for(let o=0;o<=a;o++){let l=t+(i-t)*o/a;r.push(new W(Math.cos(l)*n,e,Math.sin(l)*n))}return new Vn(new Ui(r),a,s,6)}function by(n,e,t){let i=[],s=[],r=[],a=0;n.forEach((l,c)=>{let f=n[Math.max(0,c-1)],d=n[Math.min(n.length-1,c+1)],u=Math.hypot(d.x-f.x,d.z-f.z)||1,p=-(d.z-f.z)/u*e,g=(d.x-f.x)/u*e;c&&(a+=Math.hypot(l.x-n[c-1].x,l.z-n[c-1].z));let _=os(Math.hypot(l.x,l.z))+t;i.push(l.x+p,_,l.z+g,l.x-p,_,l.z-g),s.push(a,0,a,1),c&&r.push(c*2-2,c*2,c*2-1,c*2-1,c*2,c*2+1)});let o=new _t;return o.setAttribute("position",new nt(i,3)),o.setAttribute("uv",new nt(s,2)),o.setIndex(r),o.computeVertexNormals(),o}var cl=(n,e,t,i)=>new En(n.reduce((s,[r,a],o)=>(s[o?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r),s),new gn),{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:1}).rotateX(Math.PI/2).translate(0,t+e,0),hl=(n,e)=>{let t=n.attributes.position;for(let i=0;i<t.count;i++){let s=e(t.getX(i),t.getY(i),t.getZ(i));t.setXYZ(i,s[0],s[1],s[2])}return n.computeVertexNormals(),n};function Ey(n,e,t,i){let s=(e-n)/2,r=dt/Math.cos(s)+.05,a=(e-n)*.2;return hl(cl([[r,n],[r,e],[dt+.85,e],[dt+1.3,e-a],[dt+1.3,n+a],[dt+.85,n]],t,i,.05),(o,l,c)=>{let f=Math.hypot(o,c),d=Math.max(0,l-i)*.2+f,u=d/f;return[o*u,l-Math.max(0,f-dt-.45)*.42*(l>i+t*.5?1:0),c*u]})}function v0(n,e,t,i,s,r){let a=n+(i-.12)*.2,o=1/Math.cos((t-e)/2),l=c=>new W(Math.cos(c)*a*o,i,Math.sin(c)*a*o);return new Vn(new vi(l(e),l(t)),1,r,5)}function Ty(n,e,t){let i=e-n,s=dt+1.32,r=[[s,n],[s,e],[s+t*.34,e],[s+t*.5,n+i*.8],[s+t,n+i*.2],[s+t*.62,n-.01]],a=(u,p)=>p-Math.max(0,u-s)*.3-(p<-.1?-.25*Math.max(0,u-s)/t:0),o=hl(cl(r,.42,-.36,.05),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]),l=r.slice(2).map(([u,p])=>new W(Math.cos(p)*(u+.03),a(u,.06)+.03,Math.sin(p)*(u+.03))),c=[],f=[[s+.14,n+i*.14],[s+.14,e-i*.14],[s+t*.28,e-i*.14],[s+t*.4,n+i*.68],[s+t*.72,n+i*.24],[s+t*.5,n+i*.12]],d=hl(cl(f,.1,.06,.03),(u,p,g)=>[u,a(Math.hypot(u,g),p),g]);for(let u=0;u+1<l.length;u++)c.push(new Vn(new vi(l[u],l[u+1]),1,.06,5));return{body:o,inlay:d,edge:Tt(c)}}function wy(n,e,t){let i=(e-n)*.22;return hl(cl([[dt+.22,n],[dt+.22,e],[dt+.62,e],[dt+.9,e-i],[dt+.9,n+i],[dt+.62,n]],.07,.12+t+.03,.03),(s,r,a)=>{let o=Math.hypot(s,a),l=(o+t*.2)/o;return[s*l,r-Math.max(0,o-dt-.45+0)*.42,a*l]})}function Ay(n,e,t){return hl(cl([[dt+1.24,n],[dt+1.24,e],[dt+1.42,e-.02],[dt+1.42,n+.02]],t*.3,.12+t*.08,.03),(i,s,r)=>[i,s,r])}function Ry(n,e){let t=new gn;return[[0,0],[1.1,0],[1.75,e],[.75,e*.62],[.62,e*.34]].forEach(([i,s],r)=>t[r?"lineTo":"moveTo"](i,s)),new En(t,{depth:.16,bevelEnabled:!0,bevelSize:.06,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.08).rotateY(-n).translate(Math.cos(n)*(dt+1.35),-.1,Math.sin(n)*(dt+1.35))}function Cy(n){let e=new gn;return[[-.42,0],[.5,0],[.62,n*.55],[.34,n*1.12],[-.2,n*.92]].forEach(([t,i],s)=>e[s?"lineTo":"moveTo"](t,i)),new En(e,{depth:.34,bevelEnabled:!0,bevelSize:.08,bevelThickness:.1,bevelSegments:1}).translate(0,0,-.17)}var js;function Iy(n){let e=nr((n.wallH||24)/24,.45,2.2)*.8;rs=null,Qs=n.lit||[On,Qn],M0.forEach(m=>{m.visible=!n.road}),nl.color.set(Qs[0]),il.color.set(Qs[1]),_0(Kn),_0(tl),tr.map&&tr.map.dispose();let t=new _s(n.floor);t.colorSpace=mn,t.anisotropy=8,tr.map=tr.emissiveMap=t,tr.needsUpdate=!0;let i=n.gates.slice().sort((m,S)=>m.a-S.a),s=[],r=[],a=i.length?i.map((m,S)=>[m.a+m.half,S+1<i.length?i[S+1].a-i[S+1].half:i[0].a-i[0].half+Cs]):[[0,Cs]],o=[],l=[],c=[],f=[],d=[],u=[],p=[],g=[],_=[],x=[],h=[1,1.28,.92,1.12,1.42,.98,1.2],M=m=>Math.sin(m)>.35,T=m=>Math.sin(m)<-.72,y=0;for(let[m,S]of a){let L=Math.max(1,Math.round((S-m)/.3)),C=(S-m)/L,U=.012;for(let D=0;D<L;D++,y++){let I=m+C*D,O=I+C,G=I+C/2,P=e*(M(G)?.86+.14*(y%2):h[y%7]);(y%5===2?r:s).push(Ey(I+U,O-U,P,.12)),(Math.cos(G)<0?o:l).push(v0(dt-.07,I+.04,O-.04,.12+P*.86,P,.05),v0(dt+1.4,I+.09,O-.09,.12+P*.36,P,.05)),g.push(wy(I+.045,O-.045,P)),y%2&&_.push(Ay(I+.1,O-.1,P))}Kn.add(new ze(Nh(dt+.06,dt+1.1,m,S,.4,-.2,0),zn(1053727,{})));for(let D=m+.02,I=y;D<S-.1;I++){let O=Math.min([.42,.26,.52,.32,.38][I%5],S-.02-D),G=D+O/2;if(!(n.road&&M(G))&&O>.12){let P=T(G)?1.1:[2.9,1.5,3.6,1.9,2.4][I%5]*Math.min(1,O/.3),F=Ty(D,D+O-.03,P);(I%2?c:f).push(F.body),(Math.cos(G)<0?d:u).push(F.edge),x.push(F.inlay),!M(G)&&!T(G)&&I%2&&p.push(Ry(G,1.5+e*.7))}D+=O}}let b=n.theme,E=b&&b.k===2?[3418206,13220072,2366536,4010098,9271496,5916569,1183016,6968752]:[4872830,16576010,3819112,5662092,10466002,8886717,2305095,8228790];b&&Cr.dress.arena(Kn,b,{R:dt,WH:e,road:!!n.road,gates:i,seed:b.s}),cn(Tt(s),zn(E[0],{metalness:.6,roughness:.36}),Kn),r.length&&cn(Tt(r),zn(E[1],{roughness:.4}),Kn);for(let[m,S,L]of[[o,Qs[0],2.4],[l,Qs[1],2.4],[d,Qs[0],1.7],[u,Qs[1],1.7]])m.length&&Kn.add(new ze(Tt(m),wi(S,L)));for(let[m,S]of[[c,E[2]],[f,E[3]],[p,E[4]],[g,E[5]],[_,E[6]],[x,E[7]]])m.length&&cn(Tt(m),zn(S,{metalness:.55,roughness:.34,flatShading:!0}),Kn);for(let m of i){let S=Pr(m.col);for(let D of[-1,1]){let I=m.a+D*(m.half+.035),O=m.goal?2.6:1.9,G=Cy(O),P=new Ve;P.position.set(Math.cos(I)*(dt+.62),0,Math.sin(I)*(dt+.62)),P.rotation.y=-I,cn(G,zn(2831698,{metalness:.6,flatShading:!0}),P);let F=new ze(new Rn(.1,O*.62,.16).rotateZ(-.16).translate(-.36+O*.03,O*.5,0),new ct({color:S.clone().multiplyScalar(2.6)}));P.add(F);let K=F.clone();K.position.set(.98+O*.06,0,0),P.add(K),Kn.add(P)}if(m.goal){rs=new Ve;let D=3;for(let I=0;I<D;I++){let O=2*m.half/D,G=Nh(dt+.15,dt+.75,m.a-m.half+O*I+.004,m.a-m.half+O*(I+1)-.004,2,0,.05),P=G.attributes.uv,F=G.attributes.position;for(let K=0;K<F.count;K++)P.setXY(K,(F.getX(K)+F.getY(K))*.8,0);cn(G,Ps(new jt({map:Bn("hzG",()=>{let K=hs(64,4,X=>{X.fillStyle="#fcee0a",X.fillRect(0,0,64,4),X.fillStyle="#0b0b0f",X.fillRect(0,0,30,4)});return K.wrapS=qi,K}),metalness:.35,roughness:.4,emissive:16719936,emissiveIntensity:0})),rs)}Kn.add(rs)}if((m.door||m.goal)&&(Kn.add(new ze(Nh(dt-.1,dt+1.3,m.a-m.half,m.a+m.half,.04,-.02,0),zn(2765648))),m.door))continue;let L=new ze(Nh(dt,dt+1.5,m.a-m.half,m.a+m.half,.05,-.7,0),new ct({color:S.clone().multiplyScalar(.9)}));Kn.add(L);let C=new ze(Sy(dt-.02,.05,m.a-m.half,m.a+m.half,.08),new ct({color:S.clone().multiplyScalar(2.6)}));Kn.add(C);let U=new ze(new Yt(m.half*dt*2.6,3.2).translate(0,1.2,0),ki(Bn("beam",()=>hs(8,64,D=>{let I=D.createLinearGradient(0,64,0,0);I.addColorStop(0,"rgba(255,255,255,.9)"),I.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=I,D.fillRect(0,0,8,64)})),S.clone(),.4));U.position.set(Math.cos(m.a)*(dt+.9),-.5,Math.sin(m.a)*(dt+.9)),U.rotation.y=Math.PI/2-m.a,U.userData.beam=1,Kn.add(U)}n.rails.length&&!js&&(js=hs(64,64,m=>{m.fillStyle="#0f3d47",m.fillRect(0,0,64,64),m.strokeStyle="#00f0ff",m.lineWidth=9,m.beginPath(),m.moveTo(16,8),m.lineTo(44,32),m.lineTo(16,56),m.stroke()}),js.wrapS=qi,js.repeat.x=1);for(let m of n.rails){let S=m.filter((C,U)=>U%4===0||U===m.length-1).map(C=>({x:(C.x-ls)/nn,z:(C.y-cs)/nn})),L=by(S,.5,.1);tl.add(new ze(L,Bn("chev",()=>new jt({map:js,emissive:16777215,emissiveMap:js,emissiveIntensity:.85,roughness:.4,side:Ht}))));for(let C of[-1,1]){let U=S.map((D,I)=>{let O=S[Math.max(0,I-1)],G=S[Math.min(S.length-1,I+1)],P=Math.hypot(G.x-O.x,G.z-O.z)||1,F=D.x-(G.z-O.z)/P*.5*C,K=D.z+(G.x-O.x)/P*.5*C;return new W(F,os(Math.hypot(F,K))+.17,K)});cn(new Vn(new Ui(U),U.length*2,.085,6),zn(16576010,{roughness:.3}),tl)}}n.goalOnly&&(ir.visible=!1),ir.visible=n.core>0,ir.scale.set((n.core||.3)*dt,1,(n.core||.3)*dt)}var Uf=420,Ca,b0=[],E0=[],Vb=new W;function Py(n){let e=0,t=Ca.geometry.attributes.position,i=Ca.geometry.attributes.color;for(let s of n.particles){if(e>=Uf)break;s.z3==null&&(s.f3=n.zAt?n.zAt(s.x,s.y)/nn:0,s.z3=.9,s.vz3=y0(1,7.5),s.at3=n.time);let r=Math.min(.05,Math.max(0,n.time-s.at3));s.at3=n.time,s.vz3-=16*r,s.z3+=s.vz3*r,s.z3<.06&&(s.z3=.06,s.vz3=Math.abs(s.vz3)*.4);let a=(s.x-ls)/nn,o=(s.y-cs)/nn,l=os(Math.min(dt,Math.hypot(a,o)))+s.f3,c=Math.min(1,s.t*2.5)*1.9,f=Pr(s.color),d=s.streak?.055:.03,u=(s.vx||0)/nn,p=(s.vy||0)/nn,g=s.streak?0:.08;t.setXYZ(e*2,a,l+s.z3,o),t.setXYZ(e*2+1,a-u*d-g,l+s.z3-s.vz3*d*.6-g,o-p*d),i.setXYZ(e*2,f.r*c,f.g*c,f.b*c),i.setXYZ(e*2+1,f.r*c*.2,f.g*c*.2,f.b*c*.2),e++}Ca.geometry.setDrawRange(0,e*2),t.needsUpdate=i.needsUpdate=!0,b0.forEach((s,r)=>{let a=n.waves[r];if(s.visible=!!a,!a)return;let o=a.t/a.max,l=(8+(1-o)*a.R1)/nn,c=(a.x-ls)/nn,f=(a.y-cs)/nn;s.position.set(c,os(Math.min(dt,Math.hypot(c,f)))+.3+(n.zAt?n.zAt(a.x,a.y)/nn:0),f),s.scale.set(l,1,l),s.material.color.copy(Pr(a.col)),s.material.opacity=o*.9}),E0.forEach((s,r)=>{let a=n.decals[r];if(s.visible=!!a,!a)return;let o=(a.x-ls)/nn,l=(a.y-cs)/nn;s.position.set(o,os(Math.min(dt,Math.hypot(o,l)))+.03+r*.001,l),s.rotation.y=-a.a,s.scale.setScalar(a.r/nn*1.1),s.material.opacity=Math.min(1,a.life/2)*.8})}function Ly(n){qt=new Sh({canvas:n,alpha:!0,antialias:!1,powerPreference:"high-performance"}),qt.toneMapping=Mr,qt.toneMappingExposure=.98,qt.shadowMap.enabled=!0,qt.shadowMap.type=vr,dn=new ui,Wn=new yn(46,1,1,400),Wn.matrixAutoUpdate=!0,Ti=new Ve,dn.add(Ti),dn.fog=new ao(2888816,60,170);{let s=new ui,r=(o,l,c,f,d,u,p,g)=>{let _=new ze(new Rn(o,l,c),new ct({color:new De(p).multiplyScalar(g)}));_.position.set(f,d,u),s.add(_)};s.background=new De(789024),r(16,.5,5,0,12,0,16777215,7),r(1,10,14,-14,5,0,On,5),r(1,10,14,14,5,0,Qn,5),r(12,2,1,0,3,14,10479871,4),r(12,2,1,0,3,-14,16748508,4),r(30,1,30,0,-8,0,1709632,1);let a=new Ma(qt);dn.environment=a.fromScene(s,.03).texture,dn.environmentIntensity=.55,a.dispose()}{let s=[];for(let c=0;c<=60;c++){let f=c/60*dt;s.push([Math.max(f,1e-4),os(f)])}let r=Tr(s,96),a=r.attributes.position,o=r.attributes.uv;for(let c=0;c<a.count;c++)o.setXY(c,.5+a.getX(c)/dt*.5,.5-a.getZ(c)/dt*.5);r.computeVertexNormals(),tr=new jt({color:16777215,roughness:.4,metalness:.2,envMapIntensity:.8,side:Ht,emissive:16777215,emissiveIntensity:.42}),d0(tr,dt/6,dt,1,.8,1);let l=new ze(r,tr);l.receiveShadow=!0,Ti.add(l),Ti.add(gy=new ze(new xn(wr+.02,.05,6,96).rotateX(Math.PI/2).translate(0,.03,0),wi(Qn,2.2))),Ti.add(new ze(new xn(as,.026,6,96).rotateX(Math.PI/2).translate(0,-Bh+.13,0),wi(On,1.5)))}Kn=new Ve,tl=new Ve,Ti.add(Kn,tl);{let r=[0,.7,-.4,.5,-.7,.3,.9,-.2,.6,-.5,.2,.8,-.6,.4],a=[[dt+.35,-.12,0],[dt+1.2,-.62,.35],[dt-1.6,-1.9,1],[4.6,-3.6,1],[.01,-6.4,0]],o=[],l=(u,p)=>{let[g,_,x]=a[u],h=(p%14+u%2*.5)*Cs/14,M=g+x*r[(p+u*5)%14];return[Math.cos(h)*M,_-x*.25*r[(p*3+u)%14],Math.sin(h)*M]};for(let u=0;u<4;u++)for(let p=0;p<14;p++){let g=l(u,p),_=l(u,p+1),x=l(u+1,p),h=l(u+1,p+1);u%2?o.push(...g,...h,...x,...g,..._,...h):o.push(...g,..._,...x,..._,...h,...x)}let c=new _t;c.setAttribute("position",new nt(o,3)),c.computeVertexNormals(),Ti.add(new ze(c,zn(2765398,{side:Ht,metalness:.5,roughness:.4,flatShading:!0})));let f=[],d=(u,p)=>new W(...l(u,p));for(let u=0;u<14;u+=2)f.push(new Vn(new vi(d(1,u),d(2,u+1)),1,.04,5));Ti.add(new ze(Tt(f),wi(Qn,1.5)))}ir=new ze(new Fi(.955,1,72).rotateX(-Math.PI/2),wi(16576010,1.6)),ir.material.transparent=!0,ir.position.y=-Bh+.06,Ti.add(ir);{Pf=wi(On,1.2),Lf=wi(Qn,1.2);let s=[[14.4,-1.4,.07],[18.4,-3.4,.09],[23.4,-5.6,.11]];for(let r of[0,1])for(let a of[0,1]){let o=[];for(let[c,f,d]of s)for(let u=0;u<8;u++){let p=(u+.5)*Cs/8,g=Math.abs(p-Math.PI/2)<.8?1:0,_=Math.cos(p)<0?1:0;if(!(g!==r||_!==a)){let x=.1+.05*((u*3+(c|0))%3),h=f+.5*((u*5+(c|0))%3-1),M=(T,y)=>new W(Math.cos(T)*(c+y),h,Math.sin(T)*(c+y));o.push(new Vn(new vi(M(p-x,.9),M(p+x*.6,0)),1,d,5),new Vn(new vi(M(p+x*.6,0),M(p+x,1.1)),1,d,5))}}let l=new ze(Tt(o),a?Pf:Lf);Ti.add(l),r&&M0.push(l)}}Tn={t:{value:0},k:{value:1},c:{value:new Se},tint:{value:new De(Qn)},far:{value:72},hz:{value:0},off:{value:new Se}},Rr=new ze(new an(190,32,20),new Qt({side:Pn,fog:!1,depthWrite:!1,uniforms:Tn,vertexShader:"varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`varying vec3 v; uniform float t, k, hz;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    float stars(vec2 q, float n, float cut){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i); vec2 o = vec2(h1(i + 7.3), h1(i + 3.1)) * .7 - .35; float w = max(fwidth(q.y), .04), d = length(f - o); return step(cut, a) * smoothstep(w * (1. + 1.6 * h1(i + 1.7)), 0., d) * (.6 + .4 * sin(t * (1. + 3. * a) + a * 90.)); }
    float soft(vec2 q, float n){ q *= n; vec2 i = floor(q), f = fract(q) - .5; float a = h1(i + 9.); vec2 o = vec2(h1(i + 1.3), h1(i + 5.1)) * .4 - .2; float d = length(f - o); return step(.8, a) * smoothstep(.15, .02, d) * .055; } // far lights out of focus
    void main(){ vec3 d = normalize(v); float h = d.y - hz; vec3 c = mix(vec3(.10,.035,.46), vec3(.004,.003,.022), smoothstep(0., .20, h)); c += vec3(.40,.10,.56) * exp(-abs(h) * 34.) * k + vec3(.9,.5,.9) * exp(-abs(h) * 260.); vec2 q = vec2(atan(d.x, -d.z) * 1.6, h * 2.); c += vec3(1.,.9,.95) * (stars(q, 16., .72) + .65 * stars(q + 4.7, 34., .7) + soft(q + 2.1, 7.)) * smoothstep(.0, .06, h) * 1.4; gl_FragColor = vec4(c, 1.); }`})),Rr.renderOrder=-2,dn.add(Rr),ol=new ze(new ys(72,64).rotateX(-Math.PI/2).translate(0,Ar,0),new Qt({fog:!1,uniforms:Tn,vertexShader:"varying vec3 w; void main(){ vec4 q = modelMatrix * vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",fragmentShader:`varying vec3 w; uniform float t, k, far; uniform vec2 c, off; uniform vec3 tint;
    float ln(float x, float wd, float f){ float d = abs(fract(x - .5) - .5); return smoothstep(wd + f, wd, d) * min(1., .5 * (wd * 2. + f) / max(f, 1e-4)); }
    void main(){ vec2 p = (w.xz + off) / vec2(6., 6.); float r = length(w.xz - c); vec2 f = fwidth(p) * (1.2 + 2.6 * smoothstep(18., 60., r)); float fade = 1. - pow(clamp((r - 24.) / (far - 24.), 0., 1.), 1.8);
      vec2 d = abs(fract(p - .5) - .5); float a = ln(p.x, .012, f.x), b = ln(p.y, .007, f.y), ha = exp(-d.x * 13.), hb = exp(-d.y * 17.);
      float run = pow(max(0., 1. - fract(w.z / 90. + t * .16) * 1.0), 14.); // a pulse of light runs toward the horizon
      vec3 base = mix(vec3(.006,.004,.040), vec3(.030,.020,.26), .6 * (1. - d.x * 2.) * (1. - d.y)), pk = mix(vec3(1.,.30,.78), tint, .3);
      vec3 col = base + pk * (ha * .13 + hb * .05) * (.8 + 1.1 * run) + (mix(pk, vec3(1.), .3) * a * .85 + pk * b * .5) * (.75 + 1.1 * run) * k;
      col = mix(vec3(.40,.10,.56) * k + vec3(.10,.035,.46), col, clamp(fade, 0., 1.)); gl_FragColor = vec4(col, 1.); }`})),dn.add(ol);{let r=new _t,a=new Float32Array(420*3),o=new Float32Array(420);for(let l=0;l<420;l++)a[l*3]=Math.random(),a[l*3+1]=Math.random(),a[l*3+2]=Math.random(),o[l]=Math.random();r.setAttribute("position",new Kt(a,3)),r.setAttribute("s",new Kt(o,1)),Fh=new ua(r,new Qt({transparent:!0,depthWrite:!1,blending:wn,uniforms:{...Tn,px:{value:900}},vertexShader:`attribute float s; uniform float t, px; uniform vec2 c; varying float o; void main(){ vec3 b = vec3(80., 6.5, 80.), q = position * b; q.y = mod(q.y + t * (.15 + .35 * s), b.y); q.xz = mod(q.xz - c, b.xz) - b.xz * .5 + c; vec4 e = viewMatrix * vec4(q.x, ${Ar.toFixed(1)} + q.y, q.z, 1.); o = (.35 + .65 * s) * sin(3.14159 * q.y / b.y) * (.65 + .35 * sin(t * (1. + 2. * s) + s * 50.)); gl_PointSize = clamp((.08 + .22 * s * s * s) * px / -e.z, 1.8, 11.); gl_Position = projectionMatrix * e; }`,fragmentShader:"varying float o; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(1.,.82,.95) * o * (smoothstep(1., 0., d) + smoothstep(.45, .1, d)), 1.); }"})),Fh.frustumCulled=!1,dn.add(Fh)}Oh=[0,1].map(s=>{let r=new Ve,a=hs(512,288,()=>{}),o=new ze(new Yt(7.6,4.28),new ct({map:a}));return cn(new Rn(8.2,4.9,.5).translate(0,0,-.32),zn(2765640,{metalness:.8}),r,!1),r.add(o),r.position.set(s?5.2:-5.2,1.5,-13.4),r.lookAt(s?1:-1,24,14),Ti.add(r),a.userData={G0:r},a}),Xn=new Ki(16773856,2.5),Xn.position.set(-7,17,7),Xn.castShadow=!0,Object.assign(Xn.shadow.camera,{left:-12,right:12,top:12,bottom:-12,near:4,far:40}),Xn.shadow.bias=-6e-4,Xn.shadow.normalBias=.03,dn.add(Xn,Xn.target),nl=new Zn(On,95,30),il=new Zn(Qn,95,30),nl.position.set(-11,6,-3),il.position.set(11,6,-3),f0=new Ms(11122431,3810656,.9),Ra=new Zn(16769162,0,16),dn.add(nl,il,f0,Ra);{let s=new _t;s.setAttribute("position",new Kt(new Float32Array(Uf*6),3)),s.setAttribute("color",new Kt(new Float32Array(Uf*6),3)),Ca=new ho(s,new ha({vertexColors:!0,transparent:!0,blending:wn,depthWrite:!1})),Ca.frustumCulled=!1,dn.add(Ca)}let e=new Fi(.88,1,56).rotateX(-Math.PI/2);b0=Array.from({length:8},()=>{let s=new ze(e,ki(null,16777215));return s.visible=!1,dn.add(s),s});let t=hs(128,128,s=>{let r=s.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,"rgba(6,5,10,.95)"),r.addColorStop(1,"rgba(6,5,10,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),s.strokeStyle="#05060a",s.lineWidth=3;for(let a=0;a<9;a++){let o=a/9*Cs,l=6;for(s.beginPath(),s.moveTo(64,64);l<56;)l+=14,o+=y0(-.25,.25),s.lineTo(64+Math.cos(o)*l,64+Math.sin(o)*l);s.stroke()}s.strokeStyle="rgba(255,160,60,.8)",s.lineWidth=3;for(let a of[54,66,76])s.beginPath(),s.moveTo(20,a),s.lineTo(108,a+4),s.stroke()}),i=new Yt(2,2).rotateX(-Math.PI/2);E0=Array.from({length:24},()=>{let s=new ze(i,new ct({map:t,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return s.visible=!1,dn.add(s),s}),Cr=u0({bowl:os,gridFloor:d0,scene:dn,U:nn,paint:zn,steel:Df,neon:wi,inkMat:Ir,inkOf:Pa,cvTex:hs,add:ki,glowTex:La,colOf:Pr,once:Bn,cel:Ps,CYAN:On,PINK:Qn}),oi=null}function Dy(n,e,t){gi=n,Aa=e;let i=Math.min(t,[1,1.5,2][Is]);qt.setPixelRatio(i),qt.setSize(n,e,!1),Wn.aspect=n/e,oi&&(oi.renderTarget1.dispose(),oi.renderTarget2.dispose(),oi.passes.forEach(r=>r.dispose&&r.dispose()));let s=[512,1024,1536][Is];Xn.shadow.mapSize.x!==s&&(Xn.shadow.mapSize.set(s,s),Xn.shadow.map&&(Xn.shadow.map.dispose(),Xn.shadow.map=null)),oi=new wa(qt,new bn(4,4,{type:Cn,samples:[0,2,4][Is]})),oi.addPass(new Rs(dn,Wn)),Rf=new Ys(new Se(n,e),.3,.35,1.05),oi.addPass(Rf),Ai=Ai||yf(),el=new Rs(Ai.sc,Ai.cam),el.clear=!1,el.clearDepth=!0,oi.addPass(el),oi.addPass(Ff()),er=new Ta({uniforms:{tDiffuse:{value:null},inv:{value:0},sh:{value:0},dim:{value:0},foc:{value:new Se(.5,.5)},asp:{value:1}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:"uniform sampler2D tDiffuse; uniform float inv, sh, dim, asp; uniform vec2 foc; varying vec2 u; void main(){ vec3 c = vec3(texture2D(tDiffuse, u + vec2(sh,0.)).r, texture2D(tDiffuse, u).g, texture2D(tDiffuse, u - vec2(sh,0.)).b); c = mix(c, 1. - c, inv); float d = length((u - foc) * vec2(1., asp)); c *= 1. - dim * smoothstep(.16, .42, d); gl_FragColor = vec4(c, 1.); }"}),oi.addPass(er),oi.setPixelRatio(i),oi.setSize(n,e),Rf.setSize(n*i/2,e*i/2),er.uniforms.asp.value=e/n}var T0=n=>[Math.sin(n*.71)*.5+Math.sin(n*1.37+1.3)*.3+Math.sin(n*2.9+.4)*.09,Math.sin(n*.83+2.1)*.5+Math.sin(n*1.61+.2)*.28+Math.sin(n*3.3)*.08,Math.sin(n*.47+.7)*.6+Math.sin(n*1.1)*.25],rl=typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function w0(){let n=new Ve,e=[[66,5.5,0,2823284],[58,3.4,1.9,1575500]],t=5,i=()=>(t=t*16807%2147483647)/2147483647;n.userData.rid=e.map(([d,u,p,g],_)=>{let h=[],M=[],T=[];for(let E=0;E<=180;E++){let m=E/180*Cs,S=u*(.35+.65*Math.abs(Math.sin(m*9+p)*.55+Math.sin(m*23+p*3)*.3+Math.sin(m*47+p)*.15));h.push(Math.cos(m)*d,0,Math.sin(m)*d,Math.cos(m)*d,S,Math.sin(m)*d),M.push(0,1),E<180&&T.push(E*2,E*2+1,E*2+2,E*2+1,E*2+3,E*2+2)}let y=new _t;y.setAttribute("position",new nt(h,3)),y.setAttribute("e",new nt(M,1)),y.setIndex(T);let b=new ze(y,new Qt({transparent:!0,depthWrite:!1,side:Ht,uniforms:{c:{value:new De(g)}},vertexShader:"attribute float e; varying float v; void main(){ v = e; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform vec3 c; varying float v; void main(){ gl_FragColor = vec4(mix(vec3(.62,.2,.72), c, smoothstep(0., .5, v)) + vec3(.55,.2,.6) * smoothstep(.7, 1., v) * .35, smoothstep(1., ${_?".86":".7"}, v) * ${_?".95":".8"}); }`}));return b.position.y=Ar,b.renderOrder=-1,n.add(b),b});let s=[],r=[];for(let d=0;d<26;d++){let u=d/26*Cs+i()*.2,p=27+i()*25,g=1.4+i()*4.2,_=.6+i()*.9,x=Math.round(Math.cos(u)*p/6)*6+3,h=Math.round(Math.sin(u)*p/6)*6+3;if(Math.hypot(x,h)<24)continue;let M=new Vt(_*.55,_,g,6).translate(x,Ar+g/2,h),T=new xn(_*.62,.05+p*.0012,4,6).rotateX(Math.PI/2).translate(x,Ar+g,h);s.push(M),r.push(T)}n.add(new ze(Tt(s.map(d=>d.toNonIndexed())),new ct({color:1707090})),new ze(Tt(r),wi(16743128,.95)));let a=16,o=new _t,l=new Float32Array(a*3),c=new Float32Array(a);for(let d=0;d<a;d++)l[d*3]=i(),l[d*3+1]=i(),l[d*3+2]=i(),c[d]=i();o.setAttribute("position",new Kt(l,3)),o.setAttribute("s",new Kt(c,1));let f=n.userData.bk=new ua(o,new Qt({transparent:!0,depthWrite:!1,depthTest:!1,blending:wn,uniforms:{t:Tn.t,sh:{value:new Se},px:{value:60}},vertexShader:"attribute float s; uniform float t, px; uniform vec2 sh; varying float o; varying vec3 c; void main(){ vec2 q = fract(position.xy + vec2(.004, .011) * t * (.5 + s) + sh * (.4 + s)) * 2.4 - 1.2; gl_Position = vec4(q, 0., 1.); gl_PointSize = px * (.45 + .9 * s); float e = max(abs(q.x), abs(q.y)); o = (.028 + .04 * position.z) * smoothstep(.15, .8, e) * (.7 + .3 * sin(t * .7 + s * 40.)); c = mix(vec3(.35,.7,1.), vec3(1.,.4,.8), step(.5, position.z)); }",fragmentShader:"varying float o; varying vec3 c; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(c * o * (smoothstep(1., .82, d) + .6 * smoothstep(1., .9, d) * smoothstep(.74, .9, d)), 1.); }"}));return f.frustumCulled=!1,f.renderOrder=9,n.add(f),n}function A0(n,e,t,i,s,r){n.position.set(e+i[0]*s*.5,i[1]*s*.16,t),n.userData.rid.forEach((a,o)=>{a.position.x=-i[0]*s*(.5+.5*o)}),n.userData.bk.material.uniforms.sh.value.set(i[0]*.02*s,i[1]*.02*s),n.userData.bk.material.uniforms.px.value=r}var Uh=null,If=["",""],Ai=null,el=null;function Ny(n){n.forEach((e,t)=>{let i=e.name+e.score+(e.tag||"")+e.img.src.length+"|"+(e.live?e.ln:"");if(i===If[t])return;if(If[t]=i,!e.img.complete||!e.img.naturalWidth){If[t]="";return}let s=Oh[t].image.getContext("2d"),r=t?"#ff5c9a":"#35d6ff";s.setTransform(1,0,0,1,0,0),s.fillStyle="#0a0d1c",s.fillRect(0,0,512,288),s.fillStyle=r,s.globalAlpha=.3;for(let o=-200;o<512;o+=60)s.beginPath(),s.moveTo(o,288),s.lineTo(o+160,0),s.lineTo(o+190,0),s.lineTo(o+30,288),s.fill();s.globalAlpha=1,s.drawImage(e.live||e.img,t?226:10,6,276,276);let a=t?16:496;s.textAlign=t?"left":"right",s.lineJoin="round",s.strokeStyle="#05060a",s.lineWidth=12,s.font='italic 900 46px Rajdhani, "Arial Black", sans-serif',s.strokeText(e.tag||(t?"RIVAL":"YOU"),a,76),s.fillStyle=r,s.fillText(e.tag||(t?"RIVAL":"YOU"),a,76),s.lineWidth=20,s.font='italic 900 150px Rajdhani, "Arial Black", sans-serif',e.score!==""&&(s.strokeText(e.score,a,220),s.fillStyle="#fcee0a",s.fillText(e.score,a,220)),Oh[t].needsUpdate=!0})}function Uy(n){if(Ia)return;ls=n.CX,cs=n.CY,(n.vw!==gi||n.vh!==Aa)&&Dy(n.vw,n.vh,n.dpr);let e=Math.min(.97,n.K),t=Math.sqrt(1-e*e),i=t/n.P/nn,s=n.zs*nn*i,r=(n.camx-ls)/nn,a=(n.camy-cs)/nn,o=n.yaw||0;Wn.position.set(r+Math.sin(o)*t*i,e*i,a+Math.cos(o)*t*i),Wn.up.set(0,1,0),Wn.lookAt(r,0,a),Wn.fov=2*Math.atan(Aa/2/s)*180/Math.PI,Wn.near=Math.max(i*.25,i-33),Wn.far=i+260,Wn.updateProjectionMatrix();{let u=Wn.projectionMatrix.elements;u[8]=-(n.cx-gi/2)/(gi/2),u[9]=(n.cy-Aa/2)/(Aa/2),Wn.projectionMatrixInverse.copy(Wn.projectionMatrix).invert()}My(n),Py(n);{let u=.9+n.cheer*1.6*(.6+.4*Math.sin(n.time*18));Pf.color.set(On).multiplyScalar(u),Lf.color.set(Qn).multiplyScalar(u)}let l=n.tr&&n.tr.road,c=l&&a>62;Ti.visible=!c,!c&&!n.noScreens&&Ny(n.board),Oh.forEach(u=>{u.userData.G0.visible=!n.noScreens});{let u=l?r:0,p=l?Math.round((a-4)*4)/4:0,g=l?17:12;Rr.position.copy(Wn.position),Tn.hz.value=-Math.sin(Math.atan2(Wn.position.y-Ar,72+t*i)),ol.position.set(r,0,a);{Uh||(Uh=w0(),dn.add(Uh));let x=rl?[0,0,0]:T0(n.time),h=l?.6:1;A0(Uh,r,a,x,h,gi*.17*Math.min(n.dpr,[1,1.5,2][Is])),Tn.off.value.set(x[0]*.55*h,x[1]*.45*h),Rr.rotation.set(x[1]*.004,x[0]*.007,0)}Xn.position.set(u-7,17,p+7),Xn.target.position.set(u,0,p),Xn.target.updateMatrixWorld();let _=Xn.shadow.camera;_.right!==g&&(_.left=_.bottom=-g,_.right=_.top=g,_.updateProjectionMatrix()),Tn.c.value.set(r,a),Tn.t.value=n.time%1e3,Tn.k.value=1+n.cheer*.9*(.6+.4*Math.sin(n.time*18)),Tn.tint.value.set(Qs[1]),Fh.material.uniforms.px.value=s*Math.min(n.dpr,[1,1.5,2][Is]),nl.position.set(-11,6,p-3),il.position.set(11,6,p-3)}if(Cr.frame(n),rs&&n.gate){let u=n.gate;rs.userData.y=al(rs.userData.y||0,u.open?-2.3:0,.18),rs.position.y=rs.userData.y,rs.children.forEach((p,g)=>{p.material.emissive&&(p.material.emissiveIntensity=u.flash>0?2.2:(1-u.f)*.55*(.7+.3*Math.sin(n.time*8)),p.position.y=Math.sin(g*7+1)*(1-u.f)*.18,p.rotation.x=Math.sin(g*5)*(1-u.f)*.1)})}dn.fog.near=i+8,dn.fog.far=i+120,js&&(js.offset.x=-n.time*1.4);let f=.5+.5*Math.sin(n.time*4);for(let u of Kn.children)u.userData.beam&&(u.material.opacity=.28+.25*f);ir.material.color.copy(Pr(n.coreCol)).multiplyScalar(n.coreOn?2.6+f:1.1),n.hit?(Ra.position.set((n.hit.x-ls)/nn,2.6,(n.hit.y-cs)/nn),Ra.intensity=Math.max(Ra.intensity,75*n.hit.k)):Ra.intensity*=Math.exp(-14*n.dt);let d=er.uniforms.dim;d.value=al(d.value,n.focus?.72:0,1-Math.exp(-14*n.dt)),n.focus&&er.uniforms.foc.value.set(n.focus.x,1-n.focus.y),er.uniforms.inv.value=n.inv?1:0,er.uniforms.sh.value=n.rgb*.012,er.enabled=n.inv||n.rgb>0||d.value>.01;{let u=(n.shout||[]).slice(0,6);el.enabled=u.length>0,u.length&&Ai.draw(u,gi,Aa)}oi.render(n.dt)}function Ff(){let n=new wh;return n.material.fragmentShader=n.material.fragmentShader.replace(/\}\s*$/,"gl_FragColor.a = 1.; }"),n}function R0(n,e){n.cg.visible=n.pg.visible=!e||e==="c",n.rg.visible=!e||e==="w",n.bg.visible=e!=="w",n.plain.visible=e==="c";let t=e==="a"?1.7:1.08;n.root.scale.setScalar(t)}var _n=null;function Fy(n,e){if(Ia||!n.length)return!1;let t=n.length;if(!_n){let s=new ui;s.environment=dn.environment,s.environmentIntensity=.7;let r=new Ki(16773856,2.4),a=new Zn(On,30,20),o=new Zn(Qn,30,20);r.position.set(-4,8,6),a.position.set(-5,2,1),o.position.set(5,2,1),s.add(r,a,o,new Ms(12635391,4862064,1));let l=new yn(24,1,1,60);_n={sc:s,cam:l,m:new Map,w:0,h:0}}(gi!==-3||_n.w!==t*e||_n.h!==e)&&(gi=-3,_n.w=t*e,_n.h=e,qt.setPixelRatio(1),qt.setSize(_n.w,_n.h,!1));for(let s of _n.m.values())s.root.visible=!1;qt.setRenderTarget(null),qt.setClearColor(0,0),qt.setScissorTest(!1),qt.setViewport(0,0,_n.w,_n.h),qt.clear(),qt.setScissorTest(!0);let i=qt.autoClear;return qt.autoClear=!1,n.forEach((s,r)=>{let a=s.top.key+(s.mode||""),o=_n.m.get(a);if(!o){if(_n.m.size>9){let[l,c]=_n.m.entries().next().value;_n.sc.remove(c.root,c.trail),c.f.dispose(),c.trail.geometry.dispose(),_n.m.delete(l)}o=ll(s.top,_n.sc),_n.m.set(a,o),o.pool.visible=o.blur.visible=o.trail.visible=o.shield.visible=!1,R0(o,s.mode)}o.img!==s.top.img&&s.top.img.complete&&(o.img=o.f.image=s.top.img,o.f.needsUpdate=!0),o.root.visible=!0,o.root.rotation.y=-s.ang,_n.cam.position.set(0,10.6,9.4),_n.cam.lookAt(0,.85,0),qt.setViewport(r*e,0,e,e),qt.setScissor(r*e,0,e,e),qt.clearDepth(),qt.render(_n.sc,_n.cam),o.root.visible=!1}),qt.autoClear=i,qt.setScissorTest(!1),qt.setClearColor(0,1),qt.setViewport(0,0,_n.w,_n.h),!0}function C0(n){let e=Tr([[0,-.8],[3.15,-.8],[3.15,-.5],[2.85,-.42],[2.85,-.12],[2.75,-.02],[0,-.02]],72);cn(e,zn(3424362,{metalness:.35,roughness:.5}),n);for(let[t,i,s]of[[2.6,0,On],[2.9,-.27,Qn],[3.18,-.66,On]])n.add(new ze(new xn(t,.022,6,96).rotateX(Math.PI/2).translate(0,i,0),wi(s,2.2)))}var Gt=null;function By(n){if(Ia)return!1;let e=Math.min(n.dpr,2),t=Math.max(2,Math.round(n.w)),i=Math.max(2,Math.round(n.h));if(!Gt){let d=new ui;d.environment=dn.environment,d.environmentIntensity=.6,d.background=new De(263694),Gt={sc:d,cam:new yn(30,1,.5,60),key:"",w:0,h:0};let u=new Ki(16773856,2.1),p=new Zn(On,38,20),g=new Zn(Qn,38,20);u.position.set(-4,8,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:20}),u.shadow.bias=-6e-4,u.shadow.normalBias=.02,p.position.set(-5,2.4,-2),g.position.set(5,2.4,-2),d.add(u,p,g,new Ms(11122431,3810656,.8)),C0(d);let _=new ze(new Yt(13,13).rotateX(-Math.PI/2).translate(0,-.82,0),ki(La(),4865279,.5));d.add(_)}let s=n.top,r=s.key+(n.mode||"");if(Gt.key!==r){Gt.t&&(Gt.sc.remove(Gt.t.root,Gt.t.trail),Gt.t.f.dispose(),Gt.t.trail.geometry.dispose());let d=Gt.t=ll(s,Gt.sc);Gt.key=r,d.pool.visible=d.blur.visible=d.trail.visible=d.shield.visible=!1,R0(d,n.mode)}let a=Gt.t;if(a.img!==s.img&&s.img.complete&&(a.img=a.f.image=s.img,a.f.needsUpdate=!0),Gt.w!==t||Gt.h!==i||Gt.pr!==e||gi!==-1){Gt.w=t,Gt.h=i,Gt.pr=e,gi=-1,qt.setPixelRatio(e),qt.setSize(t,i,!1),Gt.comp&&(Gt.comp.renderTarget1.dispose(),Gt.comp.renderTarget2.dispose(),Gt.comp.passes.forEach(u=>u.dispose&&u.dispose())),Gt.comp=new wa(qt,new bn(4,4,{type:Cn,samples:4})),Gt.comp.addPass(new Rs(Gt.sc,Gt.cam));let d=new Ys(new Se(t,i),.3,.35,1.05);Gt.comp.addPass(d),Gt.comp.addPass(Ff()),Gt.comp.setPixelRatio(e),Gt.comp.setSize(t,i),d.setSize(t*e/2,i*e/2),Gt.cam.aspect=t/i}a.root.rotation.y=-n.ang,a.root.position.y=n.mode==="w"?.1+.08*Math.sin(n.time*2):0;let o=nr(n.tilt,.12,.985),l=12.8*Math.max(1,i/t>1.25?1.12:.8*i/t+.12)/n.zoom,c=l*(t<i?Math.max(1,i/t*.82):1),f=.55;return Gt.cam.position.set(0,f+o*c,Math.sqrt(1-o*o)*c),Gt.cam.lookAt(0,f,0),Gt.cam.updateProjectionMatrix(),Gt.comp.render(.016),!0}function Oy(){let n=new Ve,e=4.5,t=3.1,i=(M,T,y)=>{let b=new gn;return[[-M+y,-T],[M-y,-T],[M,-T+y],[M,T-y],[M-y,T],[-M+y,T],[-M,T-y],[-M,-T+y]].forEach(([E,m],S)=>b[S?"lineTo":"moveTo"](E,m)),b.closePath(),b},s=(M,T,y,b,E,m)=>new En(i(M/2-m,T/2-m,y),{depth:b-2*m,bevelEnabled:!0,bevelSize:m,bevelThickness:m,bevelSegments:1}).rotateX(-Math.PI/2).translate(0,E+m,0),r=(M,T,y,b,E,m)=>new Rn(M,T,y).translate(b,E,m),a=zn(8884902,{metalness:.35,roughness:.5}),o=zn(2304828,{metalness:.7,roughness:.4}),l=zn(9675965,{metalness:.75,roughness:.3}),c=Bn("hzC",()=>{let M=hs(64,64,T=>{T.fillStyle="#fcee0a",T.fillRect(0,0,64,64),T.fillStyle="#0b0b0f";for(let y=-1;y<3;y++)T.beginPath(),T.moveTo(y*32,64),T.lineTo(y*32+16,64),T.lineTo(y*32+80,0),T.lineTo(y*32+64,0),T.fill()});return M.wrapS=M.wrapT=qi,Ps(new jt({map:M,metalness:.2,roughness:.45,emissive:16777215,emissiveMap:M,emissiveIntensity:.12}))}),f=new ct({color:On}),d=1.95;cn(s(e,t,.42,d,0,.09),a,n),n.add(new ze(s(e+.02,t+.02,.42,.13,d-.03,.02),f));for(let M of[-1,1])cn(r(.62,1.35,.1,M*1.62,.95,t/2),c,n),cn(r(.1,1.3,1.5,M*e/2,.95,0),o,n),cn(new xn(.34,.07,8,16,Math.PI).rotateZ(Math.PI).rotateY(Math.PI/2).translate(M*(e/2+.1),1.15,0),l,n);cn(r(2.2,.5,.1,0,.42,t/2),o,n),cn(new Vt(.36,.36,.1,6).rotateX(Math.PI/2).translate(0,1.02,t/2+.03),l,n);let u=new ze(new Yt(e-.5,t-.5).rotateX(-Math.PI/2).translate(0,d+.11,0),f);n.add(u);let p=new Ve;p.position.set(0,d+.1,-t/2+.1),n.add(p);let g=new Ve;g.position.z=t/2-.1,p.add(g),cn(s(e,t,.42,.86,0,.2),a,g),cn(r(e-.9,.1,t-1,0,.87,0),o,g);for(let M of[-1,1])cn(r(.5,.1,t-1.1,M*1.72,.94,0),c,g);g.add(new ze(Tt([r(2.5,.05,.07,0,.94,.8),r(2.5,.05,.07,0,.94,-.8),r(.07,.05,1.6,-1.25,.94,0),r(.07,.05,1.6,1.25,.94,0)]),f));let _=[-.95,0,.95].map(M=>{cn(r(.4,.42,.2,M,d-.35,t/2+.05),l,n);let T=new Ve;T.position.set(M,d-.25,t/2+.2),cn(r(.32,.92,.14,0,.4,0),l,T),cn(new Vt(.11,.11,.46,10).rotateZ(Math.PI/2),o,T),cn(r(.44,.16,.22,0,.84,0),o,T),n.add(T);let y=new ze(new Yt(1.7,1.7),ki(La(),On,0));return y.position.set(M,d+.05,t/2+.36),n.add(y),{g:T,f:y,k:0}}),x=new ze(new Vt(4.6,1.5,9,24,1,!0).translate(0,d+4.5,0),ki(Bn("beam",()=>hs(8,64,M=>{let T=M.createLinearGradient(0,64,0,0);T.addColorStop(0,"rgba(255,255,255,.9)"),T.addColorStop(1,"rgba(255,255,255,0)"),M.fillStyle=T,M.fillRect(0,0,8,64)})),On,0));n.add(x);let h=new Zn(On,0,14);return h.position.set(0,d+1.2,.3),n.add(h),{C:n,lid:p,cl:_,seam:f,beam:x,lp:h,col:new De(On),a:0}}var ye=null;function Hy(n){if(Ia)return!1;let e=Math.round(n.w),t=Math.round(n.h),i=Math.min(n.dpr,[1,1.5,2][Is]);if(!ye){let u=new ui;u.environment=dn.environment,u.environmentIntensity=.6,ye={sc:u,cam:new yn(30,1,1,400),key:"",w:0,h:0},ye.sky=new ze(Rr.geometry,Rr.material),ye.sky.renderOrder=-2,ye.gr=new ze(ol.geometry,ol.material),u.add(ye.sky,ye.gr);let p=new Ki(16773856,2.2),g=new Zn(On,45,22),_=new Zn(Qn,45,22);p.position.set(-4,8,7),p.castShadow=!0,p.shadow.mapSize.set(1024,1024),Object.assign(p.shadow.camera,{left:-4,right:4,top:4,bottom:-4,near:1,far:22}),p.shadow.bias=-6e-4,p.shadow.normalBias=.02,g.position.set(-5,2.6,1),_.position.set(5,2.6,1),ye.la=g,ye.lb=_,u.add(p,g,_,new Ms(11122431,3810656,.8)),ye.pod=new Ve,u.add(ye.pod),C0(ye.pod),ye.cr=Oy(),ye.pod.add(ye.cr.C),ye.ring=new ze(new xn(1,.03,6,72).rotateX(Math.PI/2),ki(null,16777215,0)),ye.ring.position.y=.06,u.add(ye.ring);let x=new Yt(5.7,5.7,24,1),h=x.attributes.position;for(let y=0;y<h.count;y++)h.setZ(y,h.getX(y)**2*.075);ye.hm=new Qt({transparent:!0,depthWrite:!1,side:Ht,uniforms:{map:{value:null},t:Tn.t,red:{value:0},card:{value:0}},vertexShader:"varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }",fragmentShader:`uniform sampler2D map; uniform float t, red, card; varying vec2 u;
      void main(){ if (card > .5) { vec4 k = texture2D(map, u); if (k.a < .01) discard; vec3 c = pow(k.rgb, vec3(2.2)); gl_FragColor = vec4(c * (1. + .5 * smoothstep(.55, 1., max(c.r, max(c.g, c.b)))), k.a); return; } vec2 q = abs(u - .5); float cut = max(max(q.x, q.y) - .5, (q.x + q.y - .93) * .7071), e = -cut; if (e < 0.) discard; vec3 c = texture2D(map, clamp((u - .5) * .97 + .5, 0., 1.)).rgb; float lum = dot(c, vec3(.3,.6,.1)); vec3 n = mix(vec3(.16,.62,1.), vec3(1.,.27,.74), u.x); n = mix(n, vec3(1.,.05,.12), red); c = mix(c, vec3(lum * 1.1, lum * .28, lum * .34), red * .6);
        float sw = fract(u.y * .8 - t * .12), scan = .93 + .07 * sin(u.y * 620.); c = c * scan + n * (smoothstep(.97, 1., sw) * .35 + smoothstep(.10, 0., e) * .22); float ln = smoothstep(.013, .007, e); c = mix(c, n * 2.2, ln); float a = mix(.95, 1., lum) * smoothstep(-.02, .20, u.y); gl_FragColor = vec4(c, max(a, ln * smoothstep(0., .1, u.y))); }`}),ye.holo=new ze(x,ye.hm),ye.holo.position.set(0,3.95,-1.9),u.add(ye.holo);let M=ye.gw=new ze(new Yt(11,11),ki(La(),8011007,.5));M.position.set(0,3.9,-2.6),M.renderOrder=-1,u.add(M);let T=new _t;T.setAttribute("position",new nt([-.9,0,-1.3,.9,0,-1.3,-2.8,2.4,-1.75,2.8,2.4,-1.75],3)),T.setAttribute("color",new nt([.25,.55,1,1,.35,.8,0,0,0,0,0,0],3)),T.setIndex([0,1,2,1,3,2]),ye.beam=new ze(T,new ct({vertexColors:!0,transparent:!0,opacity:.6,depthWrite:!1,side:Ht,blending:wn})),u.add(ye.beam)}{let u=n.duel,p=u?u.a.key+"|"+u.b.key:"";if(ye.pod.scale.set(u?1.62:1,1,u?1.25:1),u&&ye.dk!==p){for(let g of ye.d||[])ye.sc.remove(g.root,g.trail),g.f.dispose(),g.trail.geometry.dispose();ye.d=[u.a,u.b].map(g=>{let _=ll(g,ye.sc);return _.trail.visible=_.shield.visible=!1,_}),ye.dk=p}ye.d&&ye.d.forEach((g,_)=>{if(g.root.visible=!!u,!u)return;let x=_?u.b:u.a;g.img!==x.img&&x.img.complete&&(g.img=g.f.image=x.img,g.f.needsUpdate=!0);let h=u.t%1.6/1.6,M=E=>1-(1-E)**3,T=h<.55?(1-M(h/.55))*3.1:h<.7?0:M((h-.7)/.3)*1.5,y=_?1:-1,b=h>.53&&h<.8?1-(h-.53)/.27:0;g.root.position.set(y*(2.05+T),.12+(b?Math.sin((1-b)*Math.PI)*.35:0),_?-.25:.25),g.root.rotation.y=-y*u.t*14,g.tilt.rotation.z=-y*.1-y*b*.28,g.pool.position.y=.02-g.root.position.y,g.blur.material.opacity=.2,_&&(ye.hitK=b)})}let s=n.top,r=n.crate,a=n.fit||{w:6.9,h:8.3,ty:2.85};if(ye.cr.C.visible=!!r,s&&ye.key!==s.key){ye.t&&(ye.sc.remove(ye.t.root,ye.t.trail),ye.t.f.dispose(),ye.t.trail.geometry.dispose());let u=ye.t=ll(s,ye.sc);ye.key=s.key,u.trail.visible=u.shield.visible=!1,u.root.scale.setScalar(.86),u.root.position.z=.75}let o=ye.t;if(o&&(o.root.visible=!!s),s&&o.img!==s.img&&s.img.complete&&(o.img=o.f.image=s.img,o.f.needsUpdate=!0),ye.hm.uniforms.card.value=n.card?1:0,ye.holo.scale.setScalar(n.card?1.16:1),n.card)ye.ct||(ye.ct=new _s(n.card),ye.ct.generateMipmaps=!1,ye.ct.minFilter=kn),ye.ct.needsUpdate=!0,ye.hm.uniforms.map.value!==ye.ct&&(ye.hm.uniforms.map.value&&ye.hm.uniforms.map.value.dispose(),ye.hm.uniforms.map.value=ye.ct),ye.src=n.card;else if(n.face&&ye.src!==n.face&&n.face.complete&&n.face.naturalWidth){ye.src=n.face,ye.hm.uniforms.map.value&&ye.hm.uniforms.map.value!==ye.ct&&ye.hm.uniforms.map.value.dispose();let u=new An(n.face);u.colorSpace=mn,u.anisotropy=4,u.needsUpdate=!0,ye.hm.uniforms.map.value=u}ye.holo.visible=ye.gw.visible=ye.beam.visible=!!n.face&&!!ye.src;{let u=n.red?1:0;ye.hm.uniforms.red.value=u,ye.la.color.set(u?16722517:On),ye.lb.color.set(u?16722517:Qn),ye.la.intensity=ye.lb.intensity=r?16:45}if(ye.w!==e||ye.h!==t||ye.pr!==i||gi!==-2){if(ye.w=e,ye.h=t,ye.pr=i,gi=-2,qt.setPixelRatio(i),qt.setSize(e,t,!1),ye.comp&&(ye.comp.renderTarget1.dispose(),ye.comp.renderTarget2.dispose(),ye.comp.passes.forEach(p=>p.dispose&&p.dispose())),ye.comp=new wa(qt,new bn(4,4,{type:Cn,samples:[0,2,4][Is]})),ye.comp.addPass(new Rs(ye.sc,ye.cam)),!ye.lg){let p=new ui,g=a0({cel:Ps,inkOf:Pa,inkMat:Ir,neon:wi,glowTex:La,add:ki}),_=new Ki(16774884,2.3),x=new Zn(10479871,900,90),h=new Zn(16735432,500,90);p.environment=dn.environment,p.environmentIntensity=.55,_.position.set(-14,26,40),x.position.set(-30,8,16),h.position.set(30,-12,14),p.add(g.root,_,x,h,new Ms(16777215,6961792,.9)),ye.lg={sc:p,L:g,a:x,W:i0({cel:Ps,inkOf:Pa,inkMat:Ir}),cam:new yn(26,1,1,400)}}ye.lp=new Rs(ye.lg.sc,ye.lg.cam),ye.lp.clear=!1,ye.lp.clearDepth=!0,ye.comp.addPass(ye.lp);let u=new Ys(new Se(e,t),.3,.35,1.05);ye.comp.addPass(u),Ai=Ai||yf(),ye.sp=new Rs(Ai.sc,Ai.cam),ye.sp.clear=!1,ye.sp.clearDepth=!0,ye.comp.addPass(ye.sp),ye.comp.addPass(Ff()),ye.comp.setPixelRatio(i),ye.comp.setSize(e,t),u.setSize(e*i/2,t*i/2),ye.cam.aspect=e/t}let l=17,c=a.ty,f=Math.min(n.box.w/a.w,n.box.h/a.h)*(.82+.18*n.in),d=ye.cam;H1=rl?[0,0,0]:T0(n.time),d.position.set(n.px*2.6+H1[0]*.55,c+l*.22+n.py*1.4+H1[1]*.34,l*.975+H1[2]*.25),d.up.set(H1[2]*.006,1,0),d.lookAt(H1[1]*.03,c+H1[0]*.03,0),d.fov=2*Math.atan(t/2/(f*l))*180/Math.PI,d.updateProjectionMatrix();{let u=d.projectionMatrix.elements;u[8]=-(n.box.x+n.box.w*(a.cx||.5)-e/2)/(e/2),u[9]=(n.box.y+n.box.h/2-t/2)/(t/2),d.projectionMatrixInverse.copy(d.projectionMatrix).invert()}if(ye.sky.position.copy(d.position),ye.gr.position.set(0,0,0),ye.sky.rotation.set(0,0,0),Tn.off.value.set(0,0),ye.deep||(ye.deep=w0(),ye.sc.add(ye.deep)),A0(ye.deep,0,0,H1,.7,e*.17*i),Tn.c.value.set(0,0),Tn.t.value=n.time%1e3,Tn.k.value=1+.8*(1-n.in),Tn.tint.value.set(n.red?16722517:Qn),Tn.hz.value=-Math.sin(Math.atan2(d.position.y-Ar,72+l)),ye.pod.position.y=0,ye.ring.material.opacity=0,ye.ring.position.y=.06,n.duel&&ye.hitK>0&&(ye.ring.position.y=1.2,ye.ring.scale.setScalar(.4+(1-ye.hitK)*6),ye.ring.material.color.set(16774048),ye.ring.material.opacity=ye.hitK,Tn.k.value+=ye.hitK*.9),s){let u=n.fall?1:0,p=n.drop==null?1:nr(n.drop/.42,0,1),g=(1-p*p)*9,_=n.drop==null?1:nr((n.drop-.42)/.7,0,1);o.root.rotation.y=u?.5:-n.ang,o.tilt.rotation.z=u*.95,o.root.position.set(u*-.3,u?.9+g:.12+.09*Math.sin(n.time*1.8)+g,.75-.75*(n.face?0:1)),o.pool.position.y=.02-o.root.position.y,o.pool.visible=!u,o.blur.visible=!u,o.blur.material.opacity=.12,_>0&&_<1&&(ye.ring.scale.setScalar(1.5+_*5),ye.ring.material.color.set(n.red?16722517:16761072),ye.ring.material.opacity=(1-_)*.9)}if(r){let u=ye.cr,p=1-Math.exp(-14*n.dt),g=Pr("rgb("+r.glow+")");u.col.lerp(g,1-Math.exp(-9*n.dt)),u.a+=(r.lid-u.a)*(r.lid<u.a?1:1-Math.exp(-11*n.dt)),u.lid.rotation.x=-u.a*1.95-(r.rattle?Math.random()*.06*r.rattle:0),u.cl.forEach((x,h)=>{let M=h<r.open?1:0;x.k=M?x.k+(M-x.k)*p:0,x.g.rotation.x=x.k*2.3,x.f.material.color.copy(u.col),x.f.material.opacity=x.k*(.65+.2*Math.sin(n.time*9+h))*(1-u.a)});let _=.5+.16*Math.sin(n.time*3)+r.open*.5+u.a*1.6;u.seam.color.copy(u.col).multiplyScalar(1+_),u.beam.material.color.copy(u.col),u.beam.material.opacity=Math.min(1,u.a*1.2)*.85,u.beam.visible=u.a>.02,u.lp.color.copy(u.col),u.lp.intensity=u.a*260+r.open*3,u.C.position.set(r.shake*(Math.random()-.5)*.5,r.y+(r.y>.01?0:.04+.04*Math.sin(n.time*2)),r.shake*(Math.random()-.5)*.3),u.C.rotation.set(r.shake*(Math.random()-.5)*.08,-.52+.1*Math.sin(n.time*.7)+r.y*.12,r.shake*(Math.random()-.5)*.08),ye.pod.position.y=-r.sink,ye.pod.visible=r.sink<13,Tn.tint.value.copy(u.col),Tn.k.value=1+u.a*.7+r.open*.08}else ye.pod.visible=!0;ye.holo.position.y=3.95+.06*Math.sin(n.time*1.1+1),ye.beam.material.opacity=.5+.1*Math.sin(n.time*7);{let u=n.logo||n.word;if(ye.lp.enabled=!!u,u){let{L:p,W:g,cam:_,a:x}=ye.lg,h=96,M=n.word?g.get(n.word.key):null;p.root.visible=!M,ye.wd!==M&&(ye.wd&&ye.lg.sc.remove(ye.wd.root),M&&ye.lg.sc.add(M.root),ye.wd=M);let T=M?Math.min(u.w/M.w,u.h/M.h):Math.min(u.w/46,u.h/31);M?g.step(M,u.t,rl):p.step(u.t,rl,n.px,n.py),x.position.x=Math.sin(n.time*.9)*34,_.position.set(0,M?3:5,h),_.lookAt(0,0,0),_.aspect=e/t,_.fov=2*Math.atan(t/2/(T*h))*180/Math.PI,_.updateProjectionMatrix();let y=_.projectionMatrix.elements;y[8]=-(u.x+u.w/2-e/2)/(e/2),y[9]=(u.y+u.h/2-t/2)/(t/2),_.projectionMatrixInverse.copy(_.projectionMatrix).invert()}}{let u=n.shout||[];ye.sp.enabled=u.length>0,u.length&&Ai.draw(u,e,t)}return ye.comp.render(.016),!0}window.SPIN3D={init(n,e){try{Ly(n)}catch(t){return console.warn("3D off:",t.message),Ia=!0,!1}return n.addEventListener("webglcontextlost",t=>{t.preventDefault(),Ia=!0,e()}),!0},arena(n){ls=n.CX,cs=n.CY,Iy(n)},view:By,stage:Hy,minis:Fy,canShout:n=>!!Ai&&Ai.ok(n),toon(n){S0.value=n},calm(n){rl=n},track(n){Cr.set(n)},frame:Uy,quality(n){n!==Is&&(Is=n,gi=0)},warm(n){for(let e of n)sl("ring",e.w),sl("crown",e.c)},part:sl,dbg:()=>({trk:Cr,THREE:{Scene:ui,PerspectiveCamera:yn,DirectionalLight:Ki},scene:dn,cam:Wn,renderer:qt,tops:ss,bowl:os,U:nn})};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
